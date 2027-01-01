"""Maps for the view from outside the home (3D plan): asked of open services once and kept here.

Nothing needs an account or a key:
- streets, parks and water from OpenFreeMap (OpenStreetMap);
- buildings from Overture Maps, one huge file read a slice at a time;
- pictures from space from Sentinel-2 cloudless 2016 and Black Marble, served by EOX.

What is around the marked home is written to /config/homedeck/maps, so every tablet reads it from
here and it goes on working without internet. The rest (looking for the home on the map) stays in
memory only.
"""

import asyncio
import gzip
import json
import math
import re
import time
from collections import OrderedDict
from collections.abc import Awaitable, Callable
from pathlib import Path
from typing import Any
from urllib.parse import quote

# (address, headers) -> (status, body)
Fetch = Callable[[str, dict[str, str]], Awaitable[tuple[int, bytes]]]

MAPS_DIR = ("homedeck", "maps")

_EOX = "https://tiles.maps.eox.at/wmts/1.0.0"
_PICTURES = {
    "photo": (14, _EOX + "/s2cloudless_3857/default/GoogleMapsCompatible/{z}/{y}/{x}.jpg"),
    "lights": (8, _EOX + "/blackmarble_3857/default/g/{z}/{y}/{x}.jpg"),
    # The whole Earth, two squares wide.
    "earth": (3, _EOX + "/s2cloudless/default/WGS84/{z}/{y}/{x}.jpg"),
    "earthlights": (3, _EOX + "/blackmarble/default/WGS84/{z}/{y}/{x}.jpg"),
}
_WORLD = ("earth", "earthlights")
_VECTOR_ZOOM = 14
_STREETS = "https://tiles.openfreemap.org/planet"
_RELEASES = "https://stac.overturemaps.org/catalog.json"
_BUILDINGS = "https://overturemaps-extras-us-west-2.s3.us-west-2.amazonaws.com/tiles/{release}/buildings.pmtiles"
_SEARCH = "https://nominatim.openstreetmap.org/search?format=jsonv2&limit=5&q={words}&accept-language={language}"
# How far from the home, in tiles, something is worth keeping.
_NEAR = 4
_IN_MEMORY = 400
# The picture service drops the line when hundreds are asked at once.
_AT_ONCE = 16
_TRIES = 4


class MapError(Exception):
    """A map that didn't come."""


def valid_tile(kind: str, z: int, x: int, y: int) -> bool:
    """Only the maps the panel uses, inside the world."""
    if kind in ("streets", "houses"):
        if z != _VECTOR_ZOOM:
            return False
    elif kind not in _PICTURES or not 0 <= z <= _PICTURES[kind][0]:
        return False
    wide = 2 ** (z + 1) if kind in _WORLD else 2**z
    return 0 <= x < wide and 0 <= y < 2**z


def picture_type(data: bytes) -> str | None:
    """What a picture is, whatever its address says (the city lights come as PNG)."""
    return "image/jpeg" if data.startswith(b"\xff\xd8") else "image/png" if data.startswith(b"\x89PNG") else None


def tile_of(lat: float, lon: float, z: int) -> tuple[float, float]:
    """Where a point falls on the web map, in tiles."""
    lat = max(-85.0, min(85.0, lat))
    n = 2**z
    return (lon + 180) / 360 * n, (1 - math.asinh(math.tan(math.radians(lat))) / math.pi) / 2 * n


def _numbers(data: bytes) -> Callable[[], int]:
    at = 0

    def one() -> int:
        nonlocal at
        value = shift = 0
        while True:
            byte = data[at]
            at += 1
            value |= (byte & 127) << shift
            if byte < 128:
                return value
            shift += 7

    return one


def _directory(data: bytes) -> list[tuple[int, int, int, int]]:
    """A list of a PMTiles file: (first tile, how many it stands for, length, offset)."""
    one = _numbers(data)
    count = one()
    ids: list[int] = []
    last = 0
    for _ in range(count):
        last += one()
        ids.append(last)
    runs = [one() for _ in range(count)]
    lengths = [one() for _ in range(count)]
    offsets: list[int] = []
    for i in range(count):
        value = one()
        offsets.append(offsets[i - 1] + lengths[i - 1] if value == 0 and i else value - 1)
    return list(zip(ids, runs, lengths, offsets, strict=True))


def _tile_number(z: int, x: int, y: int) -> int:
    """The place of a tile in a PMTiles file (along a Hilbert curve)."""
    number = (4**z - 1) // 3
    n = 2**z
    s = n // 2
    while s >= 1:
        rx = 1 if x & s else 0
        ry = 1 if y & s else 0
        number += s * s * ((3 * rx) ^ ry)
        if ry == 0:
            if rx:
                x, y = n - 1 - x, n - 1 - y
            x, y = y, x
        s //= 2
    return number


class MapStore:
    """Brings maps, keeps the ones around the home on disk and the others in memory."""

    def __init__(self, folder: Path, fetch: Fetch, agent: str, run: Callable[..., Awaitable[Any]]) -> None:
        self._folder = folder
        self._fetch = fetch
        self._agent = agent
        # Runs something that touches the disk away from the event loop.
        self._run = run
        self._memory: OrderedDict[str, bytes] = OrderedDict()
        self._coming: dict[str, asyncio.Task[bytes]] = {}
        self._gate = asyncio.Semaphore(_AT_ONCE)
        self._streets: tuple[float, str] | None = None
        self._buildings: tuple[float, str, dict[str, Any]] | None = None
        self._leaves: OrderedDict[int, list[tuple[int, int, int, int]]] = OrderedDict()
        self._opening = asyncio.Lock()
        self._cleaned_for: tuple[float, float] | None = None

    async def tile(self, kind: str, z: int, x: int, y: int, home: tuple[float, float] | None) -> bytes:
        """One map tile; empty when there is nothing there."""
        name = f"{kind}-{z}-{x}-{y}"
        keep = self._worth_keeping(kind, z, x, y, home)
        if home and home != self._cleaned_for:
            self._cleaned_for = home
            await self._run(self._forget_far, home)
        path = self._folder / name
        if name in self._memory:
            self._memory.move_to_end(name)
            data = self._memory[name]
            if keep:
                await self._run(self._write, path, data)
                self._memory.pop(name, None)
            return data
        kept = await self._run(self._read, path)
        if kept is not None:
            return kept
        # Two tablets asking for the same one wait for a single answer.
        task = self._coming.get(name)
        if task is None:
            task = asyncio.ensure_future(self._bring(kind, z, x, y))
            self._coming[name] = task
            task.add_done_callback(lambda _: self._coming.pop(name, None))
        data = await asyncio.shield(task)
        if keep:
            await self._run(self._write, path, data)
        else:
            self._memory[name] = data
            while len(self._memory) > _IN_MEMORY:
                self._memory.popitem(last=False)
        return data

    async def search(self, words: str, language: str) -> list[dict[str, Any]]:
        """Addresses by name, asked only when somebody searches."""
        body = await self._get(_SEARCH.format(words=quote(words), language=quote(language)), tries=1)
        found = json.loads(body)
        return [
            {"name": str(one["display_name"]), "lat": float(one["lat"]), "lon": float(one["lon"])}
            for one in found
            if isinstance(one, dict) and {"display_name", "lat", "lon"} <= one.keys()
        ]

    # ---------- the disk ----------

    def _worth_keeping(self, kind: str, z: int, x: int, y: int, home: tuple[float, float] | None) -> bool:
        if kind in _WORLD:
            return True
        if home is None:
            return False
        mx, my = tile_of(*home, z)
        aside = abs(x + 0.5 - mx)
        return min(aside, 2**z - aside) <= _NEAR and abs(y + 0.5 - my) <= _NEAR

    def _read(self, path: Path) -> bytes | None:
        try:
            return path.read_bytes()
        except OSError:
            return None

    def _write(self, path: Path, data: bytes) -> None:
        # A full disk only means the map is asked for again.
        try:
            self._folder.mkdir(parents=True, exist_ok=True)
            half = path.with_suffix(".part")
            half.write_bytes(data)
            half.replace(path)
        except OSError:
            pass

    def _forget_far(self, home: tuple[float, float]) -> None:
        """After the home is marked somewhere else, what was around the old place goes."""
        try:
            files = list(self._folder.iterdir())
        except OSError:
            return
        for path in files:
            match = re.fullmatch(r"([a-z]+)-(\d+)-(\d+)-(\d+)", path.name)
            if match and not self._worth_keeping(match[1], int(match[2]), int(match[3]), int(match[4]), home):
                path.unlink(missing_ok=True)

    # ---------- the services ----------

    async def _get(self, url: str, span: tuple[int, int] | None = None, tries: int = _TRIES) -> bytes:
        headers = {"User-Agent": self._agent}
        if span:
            headers["Range"] = f"bytes={span[0]}-{span[0] + span[1] - 1}"
        problem = "no answer"
        for attempt in range(tries):
            if attempt:
                await asyncio.sleep(0.6 * attempt)
            try:
                async with self._gate:
                    status, body = await self._fetch(url, headers)
            except (OSError, asyncio.TimeoutError) as err:
                problem = type(err).__name__
                continue
            if status == (206 if span else 200):
                return body
            problem = str(status)
            if status in (204, 404):
                return b""
        raise MapError(problem)

    async def _bring(self, kind: str, z: int, x: int, y: int) -> bytes:
        try:
            if kind == "streets":
                return await self._get((await self._streets_url()).format(z=z, x=x, y=y))
            if kind == "houses":
                return await self._houses(z, x, y)
            data = await self._get(_PICTURES[kind][1].format(z=z, x=x, y=y))
        except (KeyError, IndexError, TypeError, ValueError, EOFError, gzip.BadGzipFile) as err:
            raise MapError(type(err).__name__) from err
        if data and not picture_type(data):
            raise MapError("not a picture")
        return data

    async def _streets_url(self) -> str:
        if not self._streets or time.monotonic() - self._streets[0] > 86400:
            url = str(json.loads(await self._get(_STREETS))["tiles"][0])
            if not url.startswith("https://tiles.openfreemap.org/"):
                raise MapError("unexpected address")
            self._streets = (time.monotonic(), url)
        return self._streets[1]

    async def _houses(self, z: int, x: int, y: int) -> bytes:
        async with self._opening:
            if not self._buildings or time.monotonic() - self._buildings[0] > 86400:
                links = json.loads(await self._get(_RELEASES))["links"]
                found = [re.search(r"\d{4}-\d\d-\d\d\.\d+", str(link.get("href"))) for link in links]
                url = _BUILDINGS.format(release=max(match[0] for match in found if match))
                head = await self._get(url, (0, 16384))
                if not head.startswith(b"PMTiles\x03"):
                    raise MapError("not a map")
                place = lambda i: int.from_bytes(head[i : i + 8], "little")  # noqa: E731
                root = head[place(8) : place(8) + place(16)]
                packed = head[97] == 2
                self._leaves.clear()
                self._buildings = (
                    time.monotonic(),
                    url,
                    {
                        "leaf": place(40),
                        "data": place(56),
                        "packed": packed,
                        "tile": head[98] == 2,
                        "list": _directory(gzip.decompress(root) if packed else root),
                    },
                )
        _, url, info = self._buildings
        number = _tile_number(z, x, y)
        entries = info["list"]
        for _ in range(4):
            low, high = 0, len(entries) - 1
            best = None
            while low <= high:
                middle = (low + high) // 2
                if entries[middle][0] <= number:
                    best = entries[middle]
                    low = middle + 1
                else:
                    high = middle - 1
            if best is None:
                return b""
            first, run, length, offset = best
            if run > 0:
                if number >= first + run:
                    return b""
                data = await self._get(url, (info["data"] + offset, length))
                return gzip.decompress(data) if info["tile"] else data
            if offset not in self._leaves:
                leaf = await self._get(url, (info["leaf"] + offset, length))
                self._leaves[offset] = _directory(gzip.decompress(leaf) if info["packed"] else leaf)
                while len(self._leaves) > 8:
                    self._leaves.popitem(last=False)
            entries = self._leaves[offset]
        return b""

"""The renders of the 3D plan: photographs a browser made, kept so every device shows them."""

import asyncio
import json
from pathlib import Path
import re
from typing import Any

from aiohttp import web

from homeassistant.components.http import HomeAssistantView
from homeassistant.core import HomeAssistant

from .const import DOMAIN
from .license import async_is_pro

RENDERS_DIR = ("homedeck", "renders")
_VIEW_REGISTERED = "renders_view_registered"
# Home Assistant takes 16 MB in one request.
_MOST = 15_000_000
_MOST_HEAD = 300_000
_FLOOR = re.compile(r"^[A-Za-z0-9_-]{1,64}$")
_KEY = re.compile(r"^[a-z0-9]{1,64}$")
# How far things are goes squeezed (gzip) beside the pictures.
_PICTURES = (b"\xff\xd8\xff", b"RIFF", b"\x1f\x8b\x08")
# A side of the house, and with an "o" its view from outside.
_SIDE = re.compile(r"^[0-3]o?$")


def render_head(data: bytes) -> dict[str, Any] | None:
    """What a render says about itself, when it is whole: 4 bytes with the length of a JSON, the JSON and its pictures."""
    if len(data) < 8:
        return None
    size = int.from_bytes(data[:4], "little")
    if not 2 <= size <= _MOST_HEAD or len(data) < 4 + size:
        return None
    try:
        head = json.loads(data[4 : 4 + size])
        key, layers = head["key"], head["layers"]
        if not isinstance(key, str) or not _KEY.match(key) or not isinstance(layers, list) or not 1 <= len(layers) <= 80:
            return None
        at = 4 + size
        for layer in layers:
            long = layer["long"]
            if type(long) is not int or long < 12 or not data[at : at + long].startswith(_PICTURES):
                return None
            at += long
    except (ValueError, KeyError, TypeError, RecursionError):
        return None
    return head if at == len(data) else None


def _name(floor: str, side: str) -> str | None:
    return f"{floor}.{side}.render" if _FLOOR.match(floor) and _SIDE.match(side) else None


def _read_head(path: Path) -> dict[str, Any] | None:
    with path.open("rb") as file:
        size = int.from_bytes(file.read(4), "little")
        if not 2 <= size <= _MOST_HEAD:
            return None
        try:
            return json.loads(file.read(size))
        except ValueError:
            return None


def list_renders(folder: Path) -> list[dict[str, Any]]:
    """Every render kept: floor, side, whether it is the outside, what it was made of (key) and when."""
    found = []
    for path in sorted(folder.glob("*.render")) if folder.is_dir() else []:
        floor, _, side = path.name.removesuffix(".render").rpartition(".")
        if not _SIDE.match(side):
            continue
        try:
            head, stat = _read_head(path), path.stat()
        except OSError:
            continue
        if head and isinstance(head.get("key"), str):
            found.append({"floor": floor, "side": int(side[0]), "out": side.endswith("o"), "key": head["key"], "at": int(stat.st_mtime * 1000), "size": stat.st_size})
    return found


def write_render(folder: Path, name: str, data: bytes) -> None:
    """Keep a render: whole, or the one before stays."""
    folder.mkdir(parents=True, exist_ok=True)
    draft = folder / f"{name}.new"
    draft.write_bytes(data)
    draft.replace(folder / name)


class _RenderBase(HomeAssistantView):
    requires_auth = True

    def __init__(self, hass: HomeAssistant) -> None:
        self._hass = hass
        self._folder = Path(hass.config.path(*RENDERS_DIR))

    async def _refused(self, request: web.Request) -> web.Response | None:
        if not request["hass_user"].is_admin:
            return web.Response(status=403, text="Only administrators can change the renders")
        if not await async_is_pro(self._hass):
            return web.Response(status=402, text="The renders are a Pro feature")
        return None


class RendersView(_RenderBase):
    """The list of renders."""

    url = "/api/homedeck/renders"
    name = "api:homedeck:renders"

    async def get(self, request: web.Request) -> web.Response:
        """Send the list."""
        return self.json(await self._hass.async_add_executor_job(list_renders, self._folder))


class RenderView(_RenderBase):
    """One side of one floor."""

    url = "/api/homedeck/render/{floor}/{side}"
    name = "api:homedeck:render"

    async def get(self, request: web.Request, floor: str, side: str) -> web.StreamResponse:
        """Send a render."""
        name = _name(floor, side)
        path = self._folder / name if name else None
        if path is None or not await self._hass.async_add_executor_job(path.is_file):
            return web.Response(status=404)
        # The panel asks with the moment it was made, so an old one is never shown for a new one.
        return web.FileResponse(path, headers={"Cache-Control": "private, max-age=2592000", "X-Content-Type-Options": "nosniff"})

    async def post(self, request: web.Request, floor: str, side: str) -> web.Response:
        """Keep a render made by an administrator's browser."""
        if refused := await self._refused(request):
            return refused
        name = _name(floor, side)
        if name is None or (request.content_length or 0) > _MOST:
            return web.Response(status=400)
        try:
            data = await request.read()
        except (web.HTTPRequestEntityTooLarge, asyncio.IncompleteReadError):
            return web.Response(status=413)
        if len(data) > _MOST or await self._hass.async_add_executor_job(render_head, data) is None:
            return web.Response(status=400, text="Not a render")
        await self._hass.async_add_executor_job(write_render, self._folder, name, data)
        return self.json({"ok": True})


def async_register_renders(hass: HomeAssistant) -> None:
    """Register the views once per Home Assistant process."""
    domain_data = hass.data.setdefault(DOMAIN, {})
    if domain_data.get(_VIEW_REGISTERED):
        return
    hass.http.register_view(RendersView(hass))
    hass.http.register_view(RenderView(hass))
    domain_data[_VIEW_REGISTERED] = True

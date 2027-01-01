"""The maps of the 3D plan, for the panel: only for people signed in to Home Assistant."""

import asyncio
from pathlib import Path

import aiohttp
from aiohttp import web

from homeassistant.components.http import HomeAssistantView
from homeassistant.core import HomeAssistant
from homeassistant.helpers.aiohttp_client import async_get_clientsession

from .const import DOMAIN, VERSION
from .maps import MAPS_DIR, MapError, MapStore, picture_type, valid_tile
from .storage import async_load_config

_STORE = "maps"
_VIEW_REGISTERED = "maps_view_registered"
_TIMEOUT = aiohttp.ClientTimeout(total=25)
_MOST = 12_000_000


def map_store(hass: HomeAssistant) -> MapStore:
    """The one place that asks for maps."""
    domain_data = hass.data.setdefault(DOMAIN, {})
    if _STORE not in domain_data:

        async def fetch(url: str, headers: dict[str, str]) -> tuple[int, bytes]:
            try:
                async with async_get_clientsession(hass).get(url, headers=headers, timeout=_TIMEOUT) as response:
                    if (response.content_length or 0) > _MOST:
                        raise MapError("too large")
                    return response.status, await response.read()
            except aiohttp.ClientError as err:
                raise OSError(str(err)) from err

        domain_data[_STORE] = MapStore(
            Path(hass.config.path(*MAPS_DIR)),
            fetch,
            f"HomeDeck/{VERSION} (Home Assistant integration)",
            hass.async_add_executor_job,
        )
    return domain_data[_STORE]


class MapView(HomeAssistantView):
    """One map tile."""

    url = "/api/homedeck/map/{kind}/{z}/{x}/{y}"
    name = "api:homedeck:map"
    requires_auth = True

    def __init__(self, hass: HomeAssistant) -> None:
        self._hass = hass

    async def get(self, request: web.Request, kind: str, z: str, x: str, y: str) -> web.Response:
        """Send a tile: from the disk when it is kept, or from its service."""
        numbers = [z, x, y]
        if not all(part.isascii() and part.isdigit() and len(part) < 8 for part in numbers):
            return web.Response(status=400)
        tile = tuple(int(part) for part in numbers)
        if not valid_tile(kind, *tile):
            return web.Response(status=404)
        place = (await async_load_config(self._hass)).get("plan3d_place")
        home = (place["lat"], place["lon"]) if place else None
        try:
            data = await map_store(self._hass).tile(kind, *tile, home)
        except (MapError, asyncio.TimeoutError) as err:
            return web.Response(status=502, text=str(err))
        headers = {"Cache-Control": "private, max-age=2592000"}
        if not data:
            return web.Response(status=204, headers=headers)
        return web.Response(body=data, content_type=picture_type(data) or "application/octet-stream", headers=headers)


def async_register_maps(hass: HomeAssistant) -> None:
    """Register the view once per Home Assistant process."""
    domain_data = hass.data.setdefault(DOMAIN, {})
    if domain_data.get(_VIEW_REGISTERED):
        return
    hass.http.register_view(MapView(hass))
    domain_data[_VIEW_REGISTERED] = True

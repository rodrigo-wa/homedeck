"""The Recap's memory (Pro): a small summary of each day, kept after Home Assistant's recorder forgets it.

The recorder keeps the detailed history for 10 days by default. Once a day HomeDeck reads the days it has
not summarized yet (while the recorder still has them) and keeps, per entity, how long it was on, how many
times it switched on and at which hours, songs played, automation runs and so on: a few numbers per
entity per day, in Home Assistant's own storage, one file per year. Nothing leaves the house.
"""

from __future__ import annotations

import asyncio
import logging
from datetime import date, datetime, timedelta
from functools import partial
from collections.abc import Callable
from typing import Any

from homeassistant.core import HomeAssistant, State, callback
from homeassistant.helpers.event import async_call_later, async_track_time_change
from homeassistant.helpers.storage import Store
from homeassistant.util import dt as dt_util

from .const import DOMAIN

_LOGGER = logging.getLogger(__name__)

_STORE_VERSION = 1
_META_KEY = f"{DOMAIN}_recap"
_YEAR_KEY = f"{DOMAIN}_recap_{{year}}"
_DATA = "recap"

_ON_DOMAINS = {"light", "switch", "fan", "humidifier", "water_heater"}
_DOOR = {"door", "window", "garage_door", "opening"}
_MOTION = {"motion", "occupancy", "presence"}
_OFF = {"unavailable", "unknown"}
_ATTRIBUTE_DOMAINS = {"media_player", "automation", "script"}
_DOMAINS = _ON_DOMAINS | {"cover", "lock", "alarm_control_panel", "media_player", "climate", "vacuum", "person", "scene", "binary_sensor", "automation", "script"}
_MAX_SONGS = 60


def _data(hass: HomeAssistant) -> dict[str, Any]:
    return hass.data.setdefault(DOMAIN, {}).setdefault(_DATA, {"stores": {}, "lock": asyncio.Lock()})


def _year_store(hass: HomeAssistant, year: int) -> Store[dict[str, Any]]:
    stores = _data(hass)["stores"]
    if year not in stores:
        stores[year] = Store(hass, _STORE_VERSION, _YEAR_KEY.format(year=year))
    return stores[year]


def _meta_store(hass: HomeAssistant) -> Store[dict[str, Any]]:
    stores = _data(hass)["stores"]
    if "meta" not in stores:
        stores["meta"] = Store(hass, _STORE_VERSION, _META_KEY)
    return stores["meta"]


def _counted(state: State | None, entity_id: str) -> bool:
    domain = entity_id.split(".")[0]
    if domain not in _DOMAINS:
        return False
    if domain == "binary_sensor":
        kind = (state.attributes.get("device_class") if state else None) or ""
        return kind in _DOOR or kind in _MOTION
    return True


def _is_on(domain: str, value: str) -> bool:
    if domain == "water_heater":
        return value not in ("off", *_OFF)
    if domain in _ON_DOMAINS or domain == "binary_sensor":
        return value == "on"
    if domain == "cover":
        return value in ("open", "opening")
    if domain == "lock":
        return value in ("unlocked", "open")
    if domain == "alarm_control_panel":
        return value.startswith("armed") or value in ("triggered", "pending")
    if domain == "climate":
        return value not in ("off", *_OFF)
    if domain == "vacuum":
        return value == "cleaning"
    if domain == "media_player":
        return value == "playing"
    if domain == "person":
        return value == "home"
    return False


def _summarize(entity_id: str, rows: list[State], start: datetime, end: datetime) -> dict[str, Any] | None:
    """One entity's day in a few numbers (keys kept short: there are hundreds of them per day)."""
    domain = entity_id.split(".")[0]
    points = sorted(((max(start, row.last_updated), row) for row in rows), key=lambda item: item[0])
    if not points:
        return None
    out: dict[str, Any] = {}
    hours: dict[str, int] = {}

    def hit(when: datetime) -> None:
        key = str(dt_util.as_local(when).hour)
        hours[key] = hours.get(key, 0) + 1

    changes = sum(1 for index in range(1, len(points)) if points[index][1].state != points[index - 1][1].state)
    drops = sum(1 for index in range(1, len(points)) if points[index][1].state == "unavailable" and points[index - 1][1].state != "unavailable")

    if domain in ("automation", "script"):
        runs = 0
        seen: set[str] = set()
        for _, row in points:
            value = row.attributes.get("last_triggered")
            if not value or str(value) in seen:
                continue
            seen.add(str(value))
            when = value if isinstance(value, datetime) else dt_util.parse_datetime(str(value))
            if when and start <= when < end:
                runs += 1
                hit(when)
        if runs:
            out["n"] = runs
    elif domain == "scene":
        runs = 0
        for index in range(1, len(points)):
            if points[index][1].state != points[index - 1][1].state and points[index][1].state not in _OFF:
                runs += 1
                hit(points[index][0])
        if runs:
            out["n"] = runs
    else:
        on_seconds = 0.0
        away_seconds = 0.0
        starts = 0
        sessions = 0
        longest = 0.0
        longest_at = 0.0
        moves = 0
        triggers: list[float] = []
        songs: dict[str, list[float]] = {}
        current = ""
        since: datetime | None = None
        run_start: datetime | None = None
        for index, (when, row) in enumerate(points):
            until = points[index + 1][0] if index + 1 < len(points) else end
            length = max(0.0, (until - when).total_seconds())
            prev = points[index - 1][1].state if index else None
            on = _is_on(domain, row.state)
            if on:
                on_seconds += length
                if prev is None or not _is_on(domain, prev):
                    sessions += 1
                    run_start = when
                stretch = (until - run_start).total_seconds() if run_start else length
                if stretch > longest:
                    longest, longest_at = stretch, (run_start or when).timestamp()
                if prev is not None and not _is_on(domain, prev) and prev not in _OFF and domain != "person":
                    starts += 1
                    if domain != "cover":
                        hit(when)
            elif domain == "person" and row.state not in _OFF:
                away_seconds += length
                if prev is not None and _is_on(domain, prev):
                    starts += 1
            if domain == "cover" and prev is not None and prev != row.state and prev not in _OFF and row.state not in _OFF:
                if row.state in ("opening", "closing") or (row.state == "open" and prev == "closed") or (row.state == "closed" and prev == "open"):
                    moves += 1
                    hit(when)
            if domain == "alarm_control_panel" and row.state == "triggered" and prev != "triggered" and prev is not None:
                triggers.append(round(when.timestamp()))
            if domain == "media_player":
                title = row.attributes.get("media_title") or ""
                artist = row.attributes.get("media_artist") or ""
                key = f"{title}\u0001{artist}" if row.state == "playing" and title else ""
                if key != current:
                    if current and since:
                        songs.setdefault(current, [0, 0.0])[1] += max(0.0, (when - since).total_seconds()) / 60
                    if key:
                        songs.setdefault(key, [0, 0.0])[0] += 1
                    current, since = key, when
        if domain == "media_player" and current and since:
            songs.setdefault(current, [0, 0.0])[1] += max(0.0, (end - since).total_seconds()) / 60
        if on_seconds:
            out["o"] = round(on_seconds)
        if away_seconds:
            out["a"] = round(away_seconds)
        if starts:
            out["n"] = starts
        if sessions and domain in _ON_DOMAINS:
            out["s"] = sessions
        if longest and domain == "light":
            out["l"], out["lt"] = round(longest), round(longest_at)
        if moves:
            out["m"] = moves
        if triggers:
            out["t"] = triggers
        if songs:
            best = sorted(songs.items(), key=lambda item: (-item[1][0], -item[1][1]))[:_MAX_SONGS]
            out["g"] = {key: [int(value[0]), round(value[1], 1)] for key, value in best}
    if hours:
        out["h"] = hours
    if changes:
        out["e"] = changes
    if drops:
        out["u"] = drops
    return out or None


async def _history(hass: HomeAssistant, start: datetime, end: datetime, entity_ids: list[str], attributes: bool) -> dict[str, list[State]]:
    from homeassistant.components.recorder import get_instance, history  # noqa: PLC0415 (the recorder is optional)

    if not entity_ids:
        return {}
    job = partial(
        history.get_significant_states,
        hass,
        start,
        end,
        entity_ids=entity_ids,
        include_start_time_state=True,
        significant_changes_only=False,
        minimal_response=False,
        no_attributes=not attributes,
    )
    return await get_instance(hass).async_add_executor_job(job)


async def _summarize_day(hass: HomeAssistant, day: date) -> tuple[dict[str, Any], dict[str, str]]:
    start = dt_util.start_of_local_day(day)
    end = dt_util.start_of_local_day(day + timedelta(days=1))
    ids = [entity_id for entity_id, state in ((s.entity_id, s) for s in hass.states.async_all()) if _counted(state, entity_id)]
    plain = [entity_id for entity_id in ids if entity_id.split(".")[0] not in _ATTRIBUTE_DOMAINS]
    rich = [entity_id for entity_id in ids if entity_id.split(".")[0] in _ATTRIBUTE_DOMAINS]
    rows: dict[str, list[State]] = {}
    for index in range(0, len(plain), 60):
        rows.update(await _history(hass, start, end, plain[index : index + 60], False))
    for index in range(0, len(rich), 20):
        rows.update(await _history(hass, start, end, rich[index : index + 20], True))
    summary: dict[str, Any] = {}
    names: dict[str, str] = {}
    for entity_id, items in rows.items():
        result = _summarize(entity_id, items, start, end)
        if result:
            summary[entity_id] = result
            state = hass.states.get(entity_id)
            if state:
                names[entity_id] = str(state.attributes.get("friendly_name") or entity_id)
    return summary, names


async def _plan(hass: HomeAssistant) -> tuple[bool, bool]:
    """Whether the license is Pro, and whether keeping the days is on (it is unless turned off)."""
    from .license import async_is_pro  # noqa: PLC0415
    from .storage import async_load_config  # noqa: PLC0415

    config = await async_load_config(hass)
    keep = (config.get("recap") or {}).get("keep") is not False
    try:
        pro = await async_is_pro(hass)
    except Exception:  # noqa: BLE001 (a license check that fails keeps nothing new today)
        pro = False
    return pro, keep


async def _keeping(hass: HomeAssistant) -> bool:
    pro, keep = await _plan(hass)
    return pro and keep


def _keep_days(hass: HomeAssistant) -> int:
    try:
        from homeassistant.components.recorder import get_instance  # noqa: PLC0415

        return int(get_instance(hass).keep_days)
    except Exception:  # noqa: BLE001
        return 10


async def async_catch_up(hass: HomeAssistant) -> None:
    """Summarize every day the recorder still has and HomeDeck has not kept yet, up to yesterday."""
    if "recorder" not in hass.config.components:
        return
    lock: asyncio.Lock = _data(hass)["lock"]
    if lock.locked():
        return
    async with lock:
        if not await _keeping(hass):
            return
        meta = await _meta_store(hass).async_load() or {}
        today = dt_util.now().date()
        yesterday = today - timedelta(days=1)
        oldest = today - timedelta(days=max(1, _keep_days(hass)) - 1)
        last = date.fromisoformat(meta["last"]) if meta.get("last") else None
        day = max(oldest, last + timedelta(days=1)) if last else oldest
        years: dict[int, dict[str, Any]] = {}
        while day <= yesterday:
            try:
                summary, names = await _summarize_day(hass, day)
            except Exception:  # noqa: BLE001
                _LOGGER.exception("HomeDeck could not summarize %s for the Recap", day)
                break
            if day.year not in years:
                years[day.year] = await _year_store(hass, day.year).async_load() or {"days": {}, "names": {}}
            years[day.year]["days"][day.isoformat()] = summary
            years[day.year]["names"].update(names)
            meta["last"] = day.isoformat()
            meta.setdefault("first", day.isoformat())
            counts = meta.setdefault("years", {})
            counts[str(day.year)] = len(years[day.year]["days"])
            day += timedelta(days=1)
            await asyncio.sleep(0)
        for year, content in years.items():
            await _year_store(hass, year).async_save(content)
        if years:
            await _meta_store(hass).async_save(meta)


async def async_recap_days(hass: HomeAssistant, start: str | None, end: str | None) -> dict[str, Any]:
    """The kept days between two dates (inclusive), with the names of their entities and where the memory stands."""
    pro, keep = await _plan(hass)
    keeping = pro and keep
    meta = await _meta_store(hass).async_load() or {}
    result: dict[str, Any] = {
        "pro": pro,
        "keep": keep,
        "keeping": keeping,
        "keep_days": _keep_days(hass),
        "first": meta.get("first"),
        "last": meta.get("last"),
        "years": meta.get("years", {}),
        "days": {},
        "names": {},
    }
    if not keeping or not start or not end:
        return result
    first, last = date.fromisoformat(start), date.fromisoformat(end)
    for year in range(first.year, last.year + 1):
        content = await _year_store(hass, year).async_load() or {}
        for key, value in (content.get("days") or {}).items():
            if start <= key <= end:
                result["days"][key] = value
        result["names"].update(content.get("names") or {})
    return result


@callback
def async_start_recap(hass: HomeAssistant) -> Callable[[], None]:
    """Catch up shortly after start and every night at 00:20; returns the function that stops it."""

    async def _run(_now: Any = None) -> None:
        await async_catch_up(hass)

    def _later(_now: Any) -> None:
        hass.async_create_background_task(_run(), "homedeck recap catch up")

    stop_first = async_call_later(hass, 120, _later)
    stop_nightly = async_track_time_change(hass, _later, hour=0, minute=20, second=0)

    def _stop() -> None:
        stop_first()
        stop_nightly()

    return _stop

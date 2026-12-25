import type { CSSProperties, KeyboardEvent, MouseEvent, PointerEvent, ReactNode } from "react";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { AgendaButtons } from "../../components/Agenda";
import { ContextHeader, HeaderNotices } from "../../components/ContextHeader";
import { EditableGrid } from "../../components/EditableGrid";
import { displayState, EntityCard } from "../../components/EntityCard";
import { EntityModal } from "../../components/EntityModal";
import { useFloorNames } from "../../components/FloorPlan";
import { EntityIcon, HDIcon, RoomIcon, type IconName } from "../../components/HDIcon";
import { useHomeLights } from "../../components/HomeStatus";
import { SceneStrip } from "../../components/SceneStrip";
import { hourOptions } from "../../clock";
import { childLocked, childLockNote, editingLocked, motionPrefs, useDevicePref } from "../../devicePrefs";
import { coverMove, mediaArt } from "../../devices";
import { homeStatusText } from "../../homeStatus";
import { hvacLabel } from "../../i18n";
import { isSectionKey, keyId, roomKey, withSections } from "../../layout";
import { conditionMet, isRoomLight, roomTemperature, useCustomize, useMinute } from "../../personalize";
import { usePlan } from "../../plan";
import { plan3dText } from "../../plan3d-i18n";
import { clamp, lampCan, lampNow } from "../../plan3d/Controls";
import { hangs } from "../../plan3d/covers";
import { coverOpen, useSend } from "../../plan3d/Panes";
import { prismaText } from "../../prisma-i18n";
import { defaultYear } from "../../recap";
import { recapText } from "../../recap-i18n";
import { stageText } from "../../stage-i18n";
import type { DiscoveredEntity, Room } from "../../types/discovery";
import type { HassEntity } from "../../types/home-assistant";
import { useEscape } from "../../useEscape";
import { HomeGrid } from "../HomeScreen";
import { pageId, usePageContent, type PageRef } from "../pages";
import { entityIndex, type ScreenProps } from "../types";
import { detachSidebar, RoomDevices, useSidebarRoomList } from "./RoomDevices";
import { roomItems, roomLights, setRoomLights, tapEntity } from "./shared";
import type { NavLink } from "./SidebarLayout";

// The Prisma layout (Pro): no cards on the first screen. Every room is a band of light as tall as the screen;
// dragging it changes its light, a tap opens the room among the others. What can be adjusted in a room is a band
// too, and everything else keeps HomeDeck's own cards, so every option of a card works here as anywhere.

interface PrismaLayoutProps extends ScreenProps {
  activePage: string;
  roomId: string | null;
  links: NavLink[];
  onGo: (page: string, roomId?: string | null) => void;
  onRecap?: () => void;
  page: PageRef | null;
  plan?: ReactNode;
}

type Lens = "light" | "climate" | "cover" | "media";
type Look = "dark" | "light" | "sun";
const LENSES: Array<{ id: Lens; icon: IconName }> = [{ id: "light", icon: "light" }, { id: "climate", icon: "thermometer" }, { id: "cover", icon: "blinds" }, { id: "media", icon: "note" }];
const LOOK_KEY = "homedeck-prisma-look";
const LOOSE = "__unassigned__";
const NO_FLOOR = "__none__";
const HOUSE = "@house";
const VIOLET = "#9b7bff";
const recallLook = (): Look => { try { const look = window.localStorage.getItem(LOOK_KEY); return look === "light" || look === "sun" ? look : "dark"; } catch { return "dark"; } };
const num = (value: unknown): number | undefined => (typeof value === "number" && Number.isFinite(value) ? value : undefined);
const dead = (state?: { state: string }) => !state || ["unavailable", "unknown"].includes(state.state);

/** The color of a temperature, from cold to hot (in °C). */
const HEAT: Array<[number, string]> = [[19, "#4f9dff"], [21.2, "#6db4ff"], [22.6, "#55cdb4"], [23.8, "#f0bb62"], [99, "#ff8652"]];
const heatColor = (value: number, fahrenheit: boolean) => HEAT.find(([top]) => (fahrenheit ? ((value - 32) * 5) / 9 : value) < top)![1];
const MODE_COLOR: Record<string, string> = { cool: "#5aa9ff", heat: "#ff8652", dry: "#f0bb62", fan_only: "#55cdb4", auto: "#55cdb4", heat_cool: "#55cdb4" };

/* ---------- a band ---------- */

interface BandProps {
  children: (shown: number, held: boolean) => ReactNode;
  className?: string;
  color?: string;
  /** Lies down (phones): it fills from the left. */
  flat: boolean;
  /** How much of the band is always filled, so what is written on it can be read. */
  floor?: number;
  label: string;
  onHold?: () => void;
  onSet?: (value: number, done: boolean) => void;
  onStart?: () => void;
  onTap?: () => void;
  style?: CSSProperties;
  value: number;
}

/** Drag to set, tap to act, hold for more. It shows the value being set until the device reports it. */
function Band({ children, className = "", color, flat, floor = 0, label, onHold, onSet, onStart, onTap, style, value }: BandProps) {
  const [draft, setDraft] = useState<number | null>(null);
  const [held, setHeld] = useState(false);
  const settle = useRef<number | undefined>(undefined);
  const touch = useRef<{ id: number; x: number; y: number; from: number; size: number; mode: "" | "drag"; timer: number } | null>(null);
  useEffect(() => () => { window.clearTimeout(settle.current); if (touch.current) window.clearTimeout(touch.current.timer); }, []);
  const shown = draft ?? value;
  const settled = (next: number) => { setDraft(next); window.clearTimeout(settle.current); settle.current = window.setTimeout(() => setDraft(null), 3500); };

  const down = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0 || !event.isPrimary || (event.target as HTMLElement).closest("button")) return;
    const box = event.currentTarget.getBoundingClientRect();
    const timer = window.setTimeout(() => { if (onHold && touch.current && !touch.current.mode) { touch.current = null; onHold(); } }, 520);
    touch.current = { id: event.pointerId, x: event.clientX, y: event.clientY, from: shown, size: flat ? box.width : box.height, mode: "", timer };
    try { event.currentTarget.setPointerCapture(event.pointerId); } catch { /* works without */ }
  };
  const at = (event: PointerEvent) => { const g = touch.current!; return clamp(g.from + ((flat ? event.clientX - g.x : g.y - event.clientY) / g.size) * 1.12); };
  const move = (event: PointerEvent<HTMLDivElement>) => {
    const g = touch.current;
    if (!g || g.id !== event.pointerId) return;
    if (!g.mode) {
      const dx = Math.abs(event.clientX - g.x); const dy = Math.abs(event.clientY - g.y);
      if (Math.hypot(dx, dy) < 7) return;
      window.clearTimeout(g.timer);
      if (!onSet || (flat ? dy > dx : dx > dy)) { touch.current = null; return; }
      g.mode = "drag"; setHeld(true); window.clearTimeout(settle.current); onStart?.();
    }
    const next = at(event);
    setDraft(next); onSet?.(next, false);
  };
  const up = (event: PointerEvent<HTMLDivElement>) => {
    const g = touch.current; touch.current = null;
    if (!g) return;
    window.clearTimeout(g.timer);
    if (g.mode === "drag") { touch.current = g; const next = at(event); touch.current = null; setHeld(false); settled(next); onSet?.(next, true); return; }
    if (event.type === "pointerup") onTap?.();
  };
  const key = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget) return;
    if (event.key === "Enter" || event.key === " ") { event.preventDefault(); onTap?.(); return; }
    const by = { ArrowUp: 0.05, ArrowRight: 0.05, ArrowDown: -0.05, ArrowLeft: -0.05 }[event.key];
    if (by && onSet) { event.preventDefault(); onStart?.(); const next = clamp(shown + by); settled(next); onSet(next, true); }
  };
  return <div aria-label={label} className={`pz-b${flat ? " pz-b--flat" : ""}${held ? " pz-b--held" : ""}${onSet ? "" : " pz-b--still"} ${className}`} onContextMenu={(event) => { event.preventDefault(); }} onKeyDown={key}
    onPointerCancel={up} onPointerDown={down} onPointerMove={move} onPointerUp={up} role="button" style={{ ...style, ...(color ? { "--c": color } : {}), "--f": floor + shown * (1 - floor), "--v": shown } as CSSProperties} tabIndex={0}>{children(shown, held)}</div>;
}

const Fill = () => <><i className="pz-g" /><i className="pz-f"><b className="pz-h" /></i></>;
const Words = ({ acts, name, sub, unit, value }: { acts?: ReactNode; name: string; sub?: string; unit?: string; value?: string }) => <div className="pz-words">
  {value != null && value !== "" && <p className="pz-num">{value}{unit && <small>{unit}</small>}</p>}
  <b className="pz-name">{name}</b>{sub && <span className="pz-sub">{sub}</span>}
  {acts && <div className="pz-acts">{acts}</div>}
</div>;
const Act = ({ icon, label, main, off, run, turn }: { icon: IconName; label: string; main?: boolean; off?: boolean; run: () => void; turn?: "up" | "down" }) => <button aria-label={label} className={`pz-act${main ? " pz-act--main" : ""}${turn ? ` pz-act--${turn}` : ""}`} disabled={off} onClick={run} type="button"><HDIcon name={icon} size={20} /></button>;

/* ---------- the layout ---------- */

function useShape(root: React.RefObject<HTMLElement | null>) {
  const [shape, setShape] = useState({ unit: 0, flat: false, short: false });
  useLayoutEffect(() => {
    const element = root.current;
    if (!element) return;
    const measure = () => {
      const w = element.clientWidth; const h = element.clientHeight;
      if (!w || !h) return;
      const flat = w <= 720 ? h > w * 0.8 : w <= 1000 && h > w;
      const unit = flat ? clamp(Math.min(w / 390, h / 760), 0.82, 1.5) : clamp(Math.min(w / 1280, h / 800), 0.72, 2);
      const next = { unit, flat, short: !flat && h / unit < 700 };
      setShape((now) => (now.flat === next.flat && now.short === next.short && Math.abs(now.unit - unit) < 0.004 ? now : next));
    };
    measure();
    const watcher = new ResizeObserver(measure);
    watcher.observe(element);
    return () => watcher.disconnect();
  }, [root]);
  return shape;
}

export function PrismaLayout(props: PrismaLayoutProps) {
  const { activePage, allRooms, config, data, editing, hass, language, links, onGo, onRecap, page, plan: planPage, roomId, t } = props;
  const p = useMemo(() => plan3dText(language), [language]);
  const say = useMemo(() => prismaText(language), [language]);
  const { pro } = usePlan();
  const customize = useCustomize();
  const locked = useDevicePref(editingLocked) || useDevicePref(childLocked);
  const motion = useDevicePref(motionPrefs);
  const { byId, roomName } = useMemo(() => entityIndex(allRooms), [allRooms]);
  const root = useRef<HTMLElement>(null);
  const main = useRef<HTMLDivElement>(null);
  const { flat, short, unit } = useShape(root);
  // The switch at the top says its names while there is room for them beside everything else.
  const spare = useRef<HTMLSpanElement>(null);
  const [tight, setTight] = useState(true);
  useEffect(() => {
    const gap = spare.current;
    if (!gap || flat) return;
    const watcher = new ResizeObserver(() => { const width = gap.offsetWidth / (unit || 1); setTight((now) => (now ? width < 290 : width < 14)); });
    watcher.observe(gap);
    return () => watcher.disconnect();
  }, [flat, unit]);
  const send = useSend(hass);
  const minute = useMinute(); const now = new Date(minute || Date.now());
  const fahrenheit = hass.config?.unit_system?.temperature === "°F";
  const degrees = (value: number) => new Intl.NumberFormat(language, { maximumFractionDigits: 1 }).format(value);

  const [lens, setLens] = useState<Lens>("light");
  const [open, setOpen] = useState<string | null>(null);
  const [menu, setMenu] = useState(false);
  const [modal, setModal] = useState<DiscoveredEntity | null>(null);
  const [look, setLook] = useState<Look>(recallLook);
  const day = !editing && (look === "light" || (look === "sun" && hass.states["sun.sun"]?.state === "above_horizon"));

  const roomList = useSidebarRoomList(props);
  const floorNames = useFloorNames(hass);
  const floors = useMemo(() => [...new Set(roomList.rooms.map((room) => (room.id === LOOSE ? NO_FLOOR : room.floor_id ?? NO_FLOOR)))].filter((id) => id !== NO_FLOOR).sort((a, b) => (floorNames[a]?.level ?? 500) - (floorNames[b]?.level ?? 500)), [roomList.rooms, floorNames]);
  const [floorId, setFloorId] = useState<string | null>(null);
  const level = floorId && floors.includes(floorId) ? floorId : null;
  const paged = Boolean(planPage || page);
  const opened = paged ? null : open === HOUSE || roomList.rooms.some((room) => room.id === open) ? open : null;
  const rooms = editing ? roomList.rooms : roomList.rooms.filter((room) => !level || room.floor_id === level || room.id === opened);
  const inside = paged || Boolean(opened);
  const name = (room: Room) => (room.id === LOOSE ? t("unassigned") : room.name);

  const openDetails = (entity: DiscoveredEntity) => { if (entity.child_lock && childLocked()) { childLockNote("blocked"); return; } setModal(entity); };
  const go = (id: string | null) => { setMenu(false); setOpen(id); if (activePage !== "home") onGo("home"); };
  const goPage = (target: string) => { setMenu(false); setOpen(null); onGo(target); };
  // A room opened from somewhere else (a link, the plan, the screen to start on) opens here.
  useEffect(() => { if (activePage === "rooms" && roomId) setOpen(roomId); }, [activePage, roomId]);
  useEscape(() => { if (menu) setMenu(false); else go(null); }, !modal && (menu || inside));

  // What was opened comes into view once it has its width.
  useEffect(() => {
    const box = main.current;
    if (!box || flat || !inside) return;
    const timer = window.setTimeout(() => {
      const slot = box.querySelector<HTMLElement>(":scope > .pz-slot--open");
      if (slot && box.scrollWidth > box.clientWidth + 2) box.scrollTo({ left: slot.offsetLeft - (box.clientWidth - slot.offsetWidth) / 2, behavior: "smooth" });
    }, motion.ui ? 560 : 0);
    return () => window.clearTimeout(timer);
  }, [opened, paged, flat]); // eslint-disable-line react-hooks/exhaustive-deps

  /* ---------- what each room has, as arranged in Edit mode ---------- */

  const contents = useMemo(() => new Map(roomList.rooms.map((room) => {
    const { byKey, layout, visible } = roomItems(config, room, allRooms);
    return [room.id, { byKey, layout, visible, entities: visible.map((key) => byKey.get(key)!) }];
  })), [roomList.rooms, config, allRooms]);
  const ofKind = (room: Room, domain: string) => contents.get(room.id)!.entities.filter((entity) => entity.domain === domain && !dead(hass.states[entity.entity_id]));
  const lampsOf = (room: Room) => { const own = room.entities.filter(isRoomLight); return (own.length > 0 ? own : contents.get(room.id)!.entities.filter((entity) => entity.domain === "light")).filter((entity) => !dead(hass.states[entity.entity_id])); };
  const free = (list: DiscoveredEntity[]) => list.filter((entity) => !entity.confirm && !(entity.child_lock && childLocked()));

  /* ---------- acting ---------- */

  const call = (domain: string, service: string, entity_id: string | string[], more = {}) => void hass.callService(domain, service, { entity_id, ...more }).catch(() => undefined);
  const snap = useRef<Array<{ id: string; on: boolean; level: number; dim: boolean }>>([]);
  const remember = (list: DiscoveredEntity[]) => { snap.current = free(list).map((entity) => { const state = hass.states[entity.entity_id]; const lamp = lampNow(state); return { id: entity.entity_id, on: lamp.on, level: lamp.level, dim: lampCan(state).dim }; }); };
  /** The lamps that are on keep their proportions; with none on, all of them turn on. */
  const setLamps = (key: string, value: number, done: boolean) => {
    const lamps = snap.current;
    if (lamps.length === 0) { if (done) childLockNote("blocked"); return; }
    if (!done && lamps.length > 3) return; // Many lamps at once would flood the network while dragging.
    const lit = lamps.filter((lamp) => lamp.on); const mean = lit.reduce((sum, lamp) => sum + lamp.level, 0) / (lit.length || 1);
    const groups = new Map<number | "on" | "off", string[]>();
    const put = (what: number | "on" | "off", id: string) => groups.set(what, [...(groups.get(what) ?? []), id]);
    for (const lamp of lamps) {
      if (value <= 0.02) { put("off", lamp.id); continue; }
      if (lit.length > 0 && !lamp.on) continue;
      if (!lamp.dim) { put("on", lamp.id); continue; }
      const next = lit.length === 0 ? value : value <= mean ? (lamp.level * value) / mean : lamp.level + ((1 - lamp.level) * (value - mean)) / (1 - mean || 1);
      put(Math.max(1, Math.round(next * 100)), lamp.id);
    }
    send(`lamps:${key}`, (latest) => { for (const [what, ids] of groups) void latest.callService("light", what === "off" ? "turn_off" : "turn_on", { entity_id: ids, ...(typeof what === "number" ? { brightness_pct: what } : {}) }).catch(() => undefined); });
  };
  const setVolume = (entity: DiscoveredEntity, value: number) => send(`volume:${entity.entity_id}`, (latest) => void latest.callService("media_player", "volume_set", { entity_id: entity.entity_id, volume_level: Math.round(value * 100) / 100 }).catch(() => undefined));
  const setCovers = (list: DiscoveredEntity[], value: number) => {
    const shown = Math.round(value * 100); const able = free(list);
    if (able.length === 0) { childLockNote("blocked"); return; }
    for (const invert of [false, true]) { const ids = able.filter((entity) => Boolean(entity.cover_invert_position) === invert).map((entity) => entity.entity_id); if (ids.length > 0) call("cover", "set_cover_position", ids, { position: invert ? 100 - shown : shown }); }
  };
  const moveCovers = (list: DiscoveredEntity[], way: "up" | "down" | "stop") => {
    // A curtain that asks before moving does it in its own window.
    if (list.length === 1 && list[0].confirm) { openDetails(list[0]); return; }
    const able = free(list);
    if (able.length === 0) { childLockNote("blocked"); return; }
    for (const entity of able) call("cover", way === "stop" ? "stop_cover" : coverMove(entity, way), entity.entity_id);
  };
  const placed = (entity: DiscoveredEntity) => { const attrs = hass.states[entity.entity_id]?.attributes; return num(attrs?.current_position) != null && Boolean(Number(attrs?.supported_features) & 4) && entity.cover_control !== "buttons"; };
  // Nothing to resume: choosing what to play (and where, on Spotify) is in the player's own window.
  const play = (entity: DiscoveredEntity) => { if (entity.confirm || !["playing", "paused"].includes(hass.states[entity.entity_id]?.state ?? "")) openDetails(entity); else call("media_player", "media_play_pause", entity.entity_id); };
  const thermostat = (entity: DiscoveredEntity) => {
    const state = hass.states[entity.entity_id]; const attrs = state?.attributes;
    const min = num(attrs?.min_temp) ?? (fahrenheit ? 60 : 16); const max = num(attrs?.max_temp) ?? (fahrenheit ? 86 : 30); const step = num(attrs?.target_temp_step) || (fahrenheit ? 1 : 0.5);
    const target = num(attrs?.temperature); const running = !dead(state) && state.state !== "off";
    const round = (value: number) => Math.round(clamp(Math.round(value / step) * step, min, max) * 100) / 100;
    return { state, min, max, step, target, running, now: num(attrs?.current_temperature), from: (value: number) => round(min + value * (max - min)), to: (value: number) => clamp((value - min) / Math.max(1, max - min)),
      aim: (value: number) => send(`climate:${entity.entity_id}`, (latest) => void latest.callService("climate", "set_temperature", { entity_id: entity.entity_id, temperature: round(value) }).catch(() => undefined)) };
  };
  // The next + or − counts from the last one, before the thermostat has reported it.
  const [aims, setAims] = useState<Record<string, number>>({});
  const aimTimer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(aimTimer.current), []);
  const aimAt = (entity: DiscoveredEntity, value: number) => {
    if (entity.confirm || (entity.child_lock && childLocked())) { openDetails(entity); return; }
    const device = thermostat(entity); const next = Math.round(clamp(value, device.min, device.max) * 100) / 100;
    setAims((all) => ({ ...all, [entity.entity_id]: next })); device.aim(next);
    window.clearTimeout(aimTimer.current); aimTimer.current = window.setTimeout(() => setAims({}), 4000);
  };
  const climateActs = (entity: DiscoveredEntity) => {
    const { step, target } = thermostat(entity); const aim = aims[entity.entity_id] ?? target;
    return aim == null ? undefined : <><Act icon="minus" label={p("cooler")} main run={() => aimAt(entity, aim - step)} /><Act icon="plus" label={p("warmer")} main run={() => aimAt(entity, aim + step)} /></>;
  };
  const coverActs = (list: DiscoveredEntity[], stop: boolean) => <><Act icon="chevron" turn="up" label={t("openCover")} run={() => moveCovers(list, "up")} />{stop && <Act icon="stop" label={t("stopCover")} run={() => moveCovers(list, "stop")} />}<Act icon="chevron" turn="down" label={t("closeCover")} run={() => moveCovers(list, "down")} /></>;

  /* ---------- the bands of the rooms ---------- */

  const lastLit = useRef(new Map<string, string[]>());
  const togglesRoom = (room: Room) => {
    const lit = lampsOf(room).filter((lamp) => hass.states[lamp.entity_id]?.state === "on").map((lamp) => lamp.entity_id);
    if (lit.length > 0) { lastLit.current.set(room.id, lit); if (roomLights(hass, room).on.length > 0) setRoomLights(hass, room, false); else call("light", "turn_off", lit); return; }
    const back = lastLit.current.get(room.id);
    if (back) call("light", "turn_on", back); else call("light", "turn_on", lampsOf(room).map((lamp) => lamp.entity_id));
  };
  /** The room's icon acts on what the bands show; in a sliver it only says which room it is. */
  const badge = (room: Room, label: string, run?: () => void) => <span className="pz-top">{run && !inside && !editing ? <button aria-label={`${name(room)}: ${label}`} className="pz-ic pz-ic--on" onClick={run} type="button"><RoomIcon room={room} size={24} /></button> : <span className="pz-ic"><RoomIcon room={room} size={24} /></span>}</span>;
  const side = (room: Room) => <span className="pz-side">{name(room)}</span>;

  const roomBand = (room: Room): { wide: number; node: ReactNode } => {
    const tap = editing ? undefined : () => go(room.id);
    const common = { flat, label: name(room), onTap: tap, onHold: editing || locked ? undefined : props.onToggleEdit };
    const idle = !inside && !editing;
    const empty = { wide: 0, node: <Band {...common} key={lens} className="pz-thin" value={0}>{() => <>{badge(room, "")}{side(room)}</>}</Band> };
    const floor = flat ? 0.46 : 0.3;
    if (lens === "light" || editing) {
      const lamps = lampsOf(room); const lit = lamps.map((lamp) => lampNow(hass.states[lamp.entity_id])).filter((lamp) => lamp.on);
      if (lamps.length === 0) return empty;
      const value = lit.length > 0 ? lit.reduce((sum, lamp) => sum + lamp.level, 0) / lit.length : 0;
      const color = (lit.find((lamp) => lamp.mode === "color") ?? lit.find((lamp) => lamp.mode === "temp") ?? lit[0])?.light;
      const player = ofKind(room, "media_player").find((entity) => hass.states[entity.entity_id].state === "playing");
      const warm = roomTemperature(hass, room)?.split(" · ")[0];
      return { wide: lit.length > 0 ? 1 + Math.min(lamps.length, 4) * 0.12 : 0, node: <Band {...common} key={lens} className={`pz-lit${lit.length > 0 && !(inside) ? "" : " pz-thin"}`} color={color} floor={lit.length > 0 ? floor : 0} onSet={idle && free(lamps).length > 0 ? (next, done) => setLamps(room.id, next, done) : undefined} onStart={() => remember(lamps)} value={value}>
        {(shown) => <span className={`pz-in${shown > 0.02 ? " pz-on" : ""}${shown > (flat ? 0.8 : 0.88) ? " pz-full" : ""}`}><Fill />{badge(room, lit.length > 0 ? t("turnOff") : t("turnOn"), () => togglesRoom(room))}{warm && <em className="pz-warm">{warm}</em>}
          {!flat && player && value > 0.5 && <span className="pz-now"><i style={{ backgroundImage: mediaArt(hass.states[player.entity_id]) ?? undefined }} /><span>{String(hass.states[player.entity_id].attributes.media_title ?? player.name)}</span></span>}
          <Words name={name(room)} sub={t("roomLitOf").replace("{on}", String(lit.length)).replace("{total}", String(lamps.length))} unit="%" value={String(Math.round(shown * 100))} />{side(room)}</span>}</Band> };
    }
    if (lens === "climate") {
      const device = ofKind(room, "climate")[0]; const sensor = room.entities.find((entity) => entity.domain === "sensor" && entity.device_class === "temperature" && Number.isFinite(Number.parseFloat(hass.states[entity.entity_id]?.state ?? "")));
      const read = roomTemperature(hass, room) ?? (sensor && hass.states[sensor.entity_id].state);
      const warm = read ? Number.parseFloat(read.replace(",", ".")) : undefined;
      const { from, running, state, target, to } = device ? thermostat(device) : { from: undefined, running: false, state: undefined, target: undefined, to: undefined };
      const temperature = Number.isFinite(warm) ? warm! : device ? thermostat(device).now ?? target : undefined;
      if (temperature == null) return empty;
      const [low, high] = fahrenheit ? [57, 86] : [14, 30];
      const canSet = idle && device && running && target != null && !device.confirm && free([device]).length > 0;
      const aim = device ? aims[device.entity_id] ?? target : undefined;
      return { wide: device ? 1.25 : 0.95, node: <Band {...common} key={lens} className={`pz-lit pz-heat${inside ? " pz-thin" : ""}`} color={heatColor(temperature, fahrenheit)} floor={flat ? 0.3 : 0.24} onSet={canSet ? (next, done) => { if (done) aimAt(device, from!(next)); } : undefined} value={canSet ? to!(aim!) : clamp((temperature - low) / (high - low))}>
        {(shown, held) => <span className="pz-in pz-on"><Fill />{badge(room, "")}<Words acts={idle && device && running ? climateActs(device) : undefined} name={name(room)} sub={device ? running ? [hvacLabel(state!.state, language), aim != null ? `${degrees(held ? from!(shown) : aim)}°` : ""].filter(Boolean).join(" · ") : t("stateOff") : undefined} unit="°" value={degrees(held ? from!(shown) : temperature)} />{side(room)}</span>}</Band> };
    }
    if (lens === "cover") {
      const covers = ofKind(room, "cover").filter(hangs);
      if (covers.length === 0) return empty;
      const value = covers.reduce((sum, entity) => sum + coverOpen(entity, hass.states[entity.entity_id]), 0) / covers.length; const able = covers.filter(placed);
      return { wide: 1.15, node: <Band {...common} key={lens} className={`pz-sky${inside ? " pz-thin" : ""}`} onSet={idle && free(able).length > 0 ? (next, done) => { if (done) setCovers(able, next); } : undefined} value={value}>
        {(shown) => <span className="pz-in"><i className="pz-fab"><b className="pz-h" /></i>{badge(room, "")}<Words acts={idle ? coverActs(covers, false) : undefined} name={name(room)} sub={shown <= 0.005 ? t("closed") : shown >= 0.995 ? t("open") : covers.length > 1 ? p("opened").replace("{on}", String(covers.filter((entity) => coverOpen(entity, hass.states[entity.entity_id]) > 0).length)).replace("{total}", String(covers.length)) : t("open")} unit="%" value={String(Math.round(shown * 100))} />{side(room)}</span>}</Band> };
    }
    const players = ofKind(room, "media_player"); const player = players.find((entity) => hass.states[entity.entity_id].state === "playing") ?? players.find((entity) => hass.states[entity.entity_id].state === "paused") ?? players[0];
    if (!player) return empty;
    const state = hass.states[player.entity_id]; const live = ["playing", "paused"].includes(state.state); const volume = num(state.attributes.volume_level);
    return { wide: live ? 1.5 : 0.8, node: <Band {...common} key={lens} className={`pz-art${live ? "" : " pz-art--off"}${inside ? " pz-thin" : ""}`} onSet={idle && live && volume != null && free([player]).length > 0 ? (next) => setVolume(player, next) : undefined} style={art(state)} value={live ? volume ?? 0 : 0}>
      {(shown, held) => <span className="pz-in"><i className="pz-vol" />{badge(room, "")}<Words acts={idle ? <Act icon={state.state === "playing" ? "pause" : "play"} label={state.state === "playing" ? p("pause") : p("play")} main run={() => play(player)} /> : undefined} name={name(room)} sub={live ? String(state.attributes.media_title ?? player.name) : t("nothingPlaying")} unit={held ? "%" : undefined} value={held ? String(Math.round(shown * 100)) : undefined} />{side(room)}</span>}</Band> };
  };

  /* ---------- the bands inside a room ---------- */

  const deviceBand = (entity: DiscoveredEntity): Lens | "fan" | null => {
    const state = hass.states[entity.entity_id];
    if (!state) return null;
    if (entity.domain === "light") return "light";
    if (entity.domain === "fan") return Number(state.attributes.supported_features) & 1 ? "fan" : null;
    // A thermostat with two temperatures keeps its card, which sets both.
    if (entity.domain === "climate") return num(state.attributes.target_temp_low) != null && num(state.attributes.temperature) == null ? null : "climate";
    if (entity.domain === "cover") return hangs(entity) ? "cover" : null;
    // A player that shows as a radio keeps its card.
    if (entity.domain === "media_player") return entity.player_radio ? null : "media";
    return null;
  };
  const deviceNode = (entity: DiscoveredEntity, wide: boolean) => {
    const kind = deviceBand(entity)!; const state = hass.states[entity.entity_id]; const gone = dead(state);
    const lies = flat && kind !== "light"; const open_ = () => openDetails(entity);
    const allowed = !gone && free([entity]).length > 0;
    const common = { flat: lies, label: `${entity.name}, ${displayState(state, entity, t, language)}`, onHold: open_ };
    const cls = `pz-d pz-d--${kind}${wide ? " pz-d--wide" : ""}${gone ? " pz-d--gone" : ""}`;
    const top = (run: () => void, label: string, note?: string) => <span className="pz-top"><button aria-label={`${entity.name}: ${label}`} className="pz-ic pz-ic--on" disabled={gone} onClick={run} type="button"><EntityIcon entity={entity} size={22} /></button>{note && <em>{note}</em>}</span>;
    const status = displayState(state, entity, t, language);
    if (kind === "light" || kind === "fan") {
      const lamp = kind === "light" ? lampNow(state) : null; const on = state.state === "on"; const dim = kind === "fan" || lampCan(state).dim;
      const value = !on ? 0 : lamp ? (dim ? lamp.level : 1) : (num(state.attributes.percentage) ?? 100) / 100;
      const tap = () => tapEntity(hass, entity, openDetails);
      const set = (next: number, done: boolean) => {
        if (kind === "fan") { if (done) { if (next <= 0.02) call("fan", "turn_off", entity.entity_id); else call("fan", "set_percentage", entity.entity_id, { percentage: Math.round(next * 100) }); } } else setLamps(entity.entity_id, next, done);
      };
      return <Band {...common} key={entity.entity_id} className={`pz-lit ${cls}`} color={lamp ? lamp.light : "#55cdb4"} floor={on ? (lies ? 0.46 : flat ? 0.52 : 0.28) : 0} onSet={allowed && dim ? set : undefined} onStart={() => remember([entity])} onTap={tap} value={value}>
        {(shown) => <span className={`pz-in${on || shown > 0.02 ? " pz-on" : ""}${shown > (flat && !lies ? 0.66 : 0.87) ? " pz-full" : ""}`}><Fill />{top(tap, on ? t("turnOff") : t("turnOn"))}<Words name={entity.name} sub={on && dim ? undefined : status} unit="%" value={dim && (on || shown > 0.02) ? String(Math.round(shown * 100)) : undefined} /></span>}</Band>;
    }
    if (kind === "climate") {
      const device = thermostat(entity); const aim = aims[entity.entity_id] ?? device.target;
      const power = () => { if (entity.confirm || (entity.child_lock && childLocked())) open_(); else call("climate", device.running ? "turn_off" : "turn_on", entity.entity_id); };
      return <Band {...common} key={entity.entity_id} className={`pz-lit pz-heat ${cls}`} color={MODE_COLOR[state.state] ?? "#5aa9ff"} floor={device.running ? (lies ? 0.46 : 0.36) : 0} onSet={allowed && device.running && aim != null ? (next, done) => { if (done) aimAt(entity, device.from(next)); } : undefined} onTap={open_} value={device.running && aim != null ? device.to(aim) : 0}>
        {(shown, held) => <span className={`pz-in${device.running ? " pz-on" : ""}${device.running && shown > (lies ? 0.8 : 0.85) ? " pz-full" : ""}`}><Fill />{top(power, device.running ? t("turnOff") : t("turnOn"), device.running && !flat ? hvacLabel(state.state, language) : undefined)}<Words acts={device.running && !gone ? climateActs(entity) : undefined} name={entity.name} sub={gone ? t("unavailable") : device.now != null ? `${p("nowHere")} ${degrees(device.now)}°` : status} unit="°" value={device.running && aim != null ? degrees(held ? device.from(shown) : aim) : undefined} /></span>}</Band>;
    }
    if (kind === "cover") {
      const slats = ["blind", "shutter", "shade"].includes(entity.device_class ?? "");
      return <Band {...common} key={entity.entity_id} className={`pz-sky${slats ? " pz-slats" : ""} ${cls}`} onSet={allowed && placed(entity) ? (next, done) => { if (done) setCovers([entity], next); } : undefined} onTap={entity.cover_no_tap ? undefined : () => tapEntity(hass, entity, openDetails)} value={coverOpen(entity, state)}>
        {(shown) => <span className="pz-in"><i className="pz-fab"><b className="pz-h" /></i>{top(open_, p("details"))}<Words acts={entity.cover_control === "slider" || gone ? undefined : coverActs([entity], true)} name={entity.name} sub={entity.cover_no_status ? undefined : status} unit="%" value={placed(entity) ? String(Math.round(shown * 100)) : undefined} /></span>}</Band>;
    }
    const live = ["playing", "paused"].includes(state.state); const playing = state.state === "playing"; const volume = num(state.attributes.volume_level);
    return <Band {...common} key={entity.entity_id} className={`pz-art${live ? "" : " pz-art--off"} ${cls}`} onSet={allowed && live && volume != null ? (next) => setVolume(entity, next) : undefined} onTap={open_} style={art(state)} value={live ? volume ?? 0 : 0}>
      {(shown, held) => <span className="pz-in"><i className="pz-vol" />{top(open_, p("details"), held ? `${Math.round(shown * 100)}%` : live ? entity.name : undefined)}<Words acts={gone ? undefined : <>
        <Act icon="prev" label={p("previous")} off={!live} run={() => call("media_player", "media_previous_track", entity.entity_id)} /><Act icon={playing ? "pause" : "play"} label={playing ? p("pause") : p("play")} main run={() => play(entity)} /><Act icon="next" label={p("next")} off={!live} run={() => call("media_player", "media_next_track", entity.entity_id)} /></>}
        name={live ? String(state.attributes.media_title ?? entity.name) : entity.name} sub={live ? String(state.attributes.media_artist ?? state.attributes.app_name ?? "") : gone ? t("unavailable") : t("nothingPlaying")} /></span>}</Band>;
  };

  const card = (entity: DiscoveredEntity) => <EntityCard entity={entity} hass={hass} language={language} onLongPress={openDetails} t={t} />;

  const roomPage = (room: Room) => {
    if (editing) return <div className="pz-scroll"><p className="edit-hint">{say("editRoom")} {t("editHint")}</p><RoomDevices className="sb-grid pz-grid" props={props} render={card} room={room} sizable /></div>;
    const { byKey, layout, visible } = contents.get(room.id)!;
    const extras = pro ? [layout.lists, layout.folders, layout.vehicles, layout.appliances].reduce((sum, group) => sum + Object.keys(group ?? {}).length, 0) : 0;
    const listed = new Set(Object.values(pro ? layout.lists ?? {} : {}).filter((list) => list.hide_cards).flatMap((list) => list.entities.map((id) => `entity:${id}`)));
    const small = new Set(layout.small ?? []);
    const seen = (key: string) => !listed.has(key) && (!pro || conditionMet(customize?.lookup(keyId(key))?.visible_when, hass.states, now));
    const bands = new Set(visible.filter((key) => !small.has(key) && deviceBand(byKey.get(key)!)));
    const nodes: ReactNode[] = []; let title = ""; let told = "";
    for (const key of withSections(visible, { ...layout, lists: {}, folders: {}, vehicles: {}, appliances: {} })) {
      if (isSectionKey(key)) { title = layout.sections?.[key] ?? ""; continue; }
      if (!bands.has(key) || !seen(key)) continue;
      if (title !== told) { told = title; nodes.push(<h3 className="pz-sep" key={`sep:${key}`}><span>{title}</span></h3>); }
      nodes.push(deviceNode(byKey.get(key)!, layout.wide.includes(key)));
    }
    const rest = visible.some((key) => !bands.has(key) && seen(key)) || extras > 0 || (config.room_scenes && room.entities.some((entity) => entity.domain === "scene")) || (config.room_sensors && room.entities.some((entity) => entity.domain === "sensor"));
    if (nodes.length === 0 && !rest) return <p className="pz-none">{t("noVisibleEntities")}</p>;
    return <div className={`pz-row${rest ? "" : " pz-row--all"}`}>{nodes}{rest && <div className="pz-rest"><RoomDevices className="sb-grid pz-grid" props={props} render={card} room={room} sizable skip={bands} /></div>}</div>;
  };

  /* ---------- top, foot and menu ---------- */

  const lights = useHomeLights(config, data, hass);
  const today = new Intl.DateTimeFormat(language, { weekday: "short", month: "short", day: "numeric" }).format(now);
  const time = new Intl.DateTimeFormat(language, { ...hourOptions(), hour: "2-digit", minute: "2-digit" }).format(now);
  const lensName = (id: Lens) => (id === "light" ? p("lights") : id === "climate" ? p("climate") : id === "cover" ? p("covers") : say("sound"));
  const lenses = LENSES.filter((item) => item.id === "light" || roomList.rooms.some((room) => contents.get(room.id)!.entities.some((entity) => entity.domain === (item.id === "media" ? "media_player" : item.id) && (item.id !== "cover" || hangs(entity)))));
  const lensBar = lenses.length > 1 && !editing && <div aria-label={say("lens")} className="pz-lens" role="group">{lenses.map((item) => <button aria-label={lensName(item.id)} aria-pressed={!inside && lens === item.id} key={item.id} onClick={() => { setLens(item.id); if (inside) go(null); }} type="button"><HDIcon name={item.icon} size={19} /><span>{lensName(item.id)}</span></button>)}</div>;
  const floorBar = floors.length > 1 && !editing && !inside && <div aria-label={p("floor")} className="pz-lens pz-floors" role="group">{[null, ...floors].map((id) => <button aria-pressed={level === id} key={id ?? "all"} onClick={() => setFloorId(id)} type="button">{id ? floorNames[id]?.name ?? id : stageText(language)("everything")}</button>)}</div>;
  const editButton = !locked && <button aria-label={editing ? t("doneEditing") : t("editScreen")} aria-pressed={editing} className={editing ? "pz-round pz-round--on" : "pz-round"} onClick={props.onToggleEdit} type="button"><HDIcon name={editing ? "check" : "pencil"} size={20} /></button>;
  const menuButton = <button aria-expanded={menu} aria-label={p("pages")} className="pz-round" onClick={() => setMenu(!menu)} type="button"><HDIcon name="grid" size={21} /></button>;
  const agenda = <AgendaButtons config={config} hass={hass} language={language} t={t} />;
  const scenes = config.visibility.home_cards.scenes;
  const title = (text: string, note?: ReactNode, acts?: ReactNode) => <header className="pz-title"><h2>{text}</h2>{note}<span className="pz-gap" />{acts}<button aria-label={t("close")} className="pz-round" onClick={() => { if (editing && planPage) props.onToggleEdit(); go(null); }} type="button"><HDIcon name="close" size={20} /></button></header>;
  const roomTitle = (room: Room) => {
    const lit = lampsOf(room).some((lamp) => hass.states[lamp.entity_id].state === "on"); const warm = roomTemperature(hass, room);
    return title(name(room), warm && !flat && <span className="pz-note"><HDIcon name="thermometer" size={17} />{warm}</span>, !editing && lampsOf(room).length > 0 && <button aria-label={lit ? t("turnAllOff") : t("turnAllOn")} className={flat ? "pz-round" : "pz-pill"} onClick={() => togglesRoom(room)} type="button"><HDIcon name="power" size={19} />{!flat && <span>{lit ? t("turnAllOff") : t("turnAllOn")}</span>}</button>);
  };
  const pages: Array<{ id: string; label: string; icon: IconName; run: () => void; here: boolean }> = [
    { id: "bands", label: t("rooms").replace(/^./, (letter) => letter.toLocaleUpperCase(language)), icon: "light", run: () => go(null), here: !inside },
    { id: "house", label: p("house"), icon: "home", run: () => go(HOUSE), here: opened === HOUSE },
    ...links.map((link) => ({ id: link.id, label: link.label, icon: link.icon, run: () => goPage(link.id), here: Boolean(page && pageId(page) === link.id) || (Boolean(planPage) && link.id === "plan") })),
  ];
  const chooseLook = (next: Look) => { setLook(next); try { window.localStorage.setItem(LOOK_KEY, next); } catch { /* lasts this visit */ } };

  const slot = (id: string, isOpen: boolean, wide: number, node: ReactNode) => <section className={`pz-slot${isOpen ? " pz-slot--open" : inside ? " pz-slot--sliver" : wide > 0 ? "" : " pz-slot--thin"}`} key={id} style={{ "--w": wide } as CSSProperties}>{node}</section>;
  const arranging = editing && !inside;

  return <>
    <main className={`screen pz${flat ? " pz--flat" : ""}${tight ? " pz--tight" : ""}${short ? " pz--short" : ""}${day ? " pz--day" : ""}${editing ? " screen--editing" : ""}${inside ? " pz--inside" : ""}`} ref={root} style={{ "--px": `${unit || 0.8}px` } as CSSProperties}>
      <header className="pz-head">
        <h1>{config.home.show_clock ? time : today}</h1>
        {config.visibility.home_cards.status && <p className="pz-say"><b>{homeStatusText(config, hass, lights.on, t)}</b>{config.home.show_clock && <span>{today}</span>}</p>}
        <span className="pz-gap" ref={spare} />
        {!flat && lensBar}
        {!flat && agenda}
        <div className="pz-status">{flat && agenda}<ContextHeader config={config} hass={hass} language={language} notices={false} onSettings={props.onSettings} part="status" t={t} /></div>
        {flat ? editButton : menuButton}
      </header>
      {!editing && <div className="pz-notices"><HeaderNotices config={config} hass={hass} language={language} t={t} /></div>}
      {flat && floorBar}
      {arranging && <div className="pz-hint"><p className="edit-hint">{say("editHint")}</p><button className="pz-pill" onClick={() => go(HOUSE)} type="button"><HDIcon name="home" size={19} /><span>{p("cards")}</span></button></div>}
      {arranging ? <div className="pz-arrange" onClickCapture={(event: MouseEvent) => { const target = event.target as HTMLElement; const key = target.closest("button") ? undefined : target.closest<HTMLElement>("[data-hd-key]")?.dataset.hdKey; if (key?.startsWith("room:")) go(key.slice("room:".length)); }}>
        <EditableGrid className="pz-bands" editing hiddenItems={roomList.hiddenItems} items={rooms.map((room) => ({ key: roomKey(room.id), label: name(room), node: <div className="pz-hold">{roomBand(room).node}</div> }))} layout={roomList.layout} onLayout={roomList.onLayout} sizable={false} t={t} />
      </div> : <div className="pz-main" ref={main}>
        {slot(HOUSE, opened === HOUSE, 0, opened === HOUSE ? <div className="pz-open">{title(p("house"))}<div className="pz-scroll">
          {editing && <p className="edit-hint">{t("editHint")}</p>}{flat && scenes && <SceneStrip props={props} />}
          <HomeGrid {...props} className="sb-grid pz-grid" onLayout={detachSidebar(props)} onOpenRoom={go} /></div></div>
          : <Band className="pz-thin" flat={flat} label={p("house")} onTap={() => go(HOUSE)} value={0}>{() => <><span className="pz-top"><span className="pz-ic"><HDIcon name="home" size={24} /></span></span><span className="pz-side">{p("house")}</span></>}</Band>)}
        {paged && slot(page ? `page:${pageId(page)}` : "page:plan", true, 0, <div className="pz-open">{page ? <PageBody editing={editing} onOpen={openDetails} page={page} props={props} title={title} /> : <>{title(links.find((link) => link.id === "plan")?.label ?? t("floorplan"))}<div className="pz-plan">{planPage}</div></>}</div>)}
        {rooms.map((room) => { if (room.id === opened) return slot(room.id, true, 0, <div className="pz-open">{roomTitle(room)}{roomPage(room)}</div>); const { node, wide } = roomBand(room); return slot(room.id, false, wide, node); })}
      </div>}
      <footer className="pz-foot">
        {flat ? <>{lensBar || <span className="pz-gap" />}{menuButton}</> : <>
          <div className="pz-scenes">{scenes && <SceneStrip props={props} />}</div>{floorBar}{editButton}
          {!editing && config.global_actions.lights_off && lights.ids.length > 0 && <button className="pz-pill" disabled={lights.busy || lights.on === 0} onClick={() => void lights.set("turn_off")} type="button"><HDIcon name="power" size={19} /><span>{t("turnAllOff")}</span></button>}</>}
      </footer>
      {menu && <><button aria-label={t("close")} className="pz-veil" onClick={() => setMenu(false)} type="button" /><aside aria-label={p("pages")} className="pz-menu">
        <header><h2>{p("pages")}</h2><button aria-label={t("close")} className="pz-round" onClick={() => setMenu(false)} type="button"><HDIcon name="close" size={20} /></button></header>
        <nav>{pages.map((item) => <button aria-current={item.here} key={item.id} onClick={item.run} type="button"><HDIcon name={item.icon} size={21} />{item.label}</button>)}
          {onRecap && <button onClick={() => { setMenu(false); onRecap(); }} type="button"><HDIcon name="star" size={21} />{recapText(language)("open", { year: defaultYear() })}</button>}
          <button onClick={() => { setMenu(false); props.onSettings(); }} type="button"><HDIcon name="settings" size={21} />{t("settings")}</button></nav>
        <h3>{say("look")}</h3>
        <div aria-label={say("look")} className="pz-lens" role="group">{(["dark", "light", "sun"] as const).map((id) => <button aria-pressed={look === id} key={id} onClick={() => chooseLook(id)} type="button">{say(id)}</button>)}</div>
        {flat && config.global_actions.lights_off && lights.ids.length > 0 && <button className="pz-pill" disabled={lights.busy || lights.on === 0} onClick={() => void lights.set("turn_off")} type="button"><HDIcon name="power" size={19} /><span>{t("turnAllOff")}</span></button>}
      </aside></>}
    </main>
    {modal && <EntityModal entity={modal} hass={hass} language={language} onClose={() => setModal(null)} roomName={roomName(modal)} t={t} />}
  </>;
}

function art(state: HassEntity): CSSProperties {
  const picture = mediaArt(state);
  return { "--c": VIOLET, ...(picture ? { "--art": picture } : {}) } as CSSProperties;
}

function PageBody({ editing, onOpen, page, props, title }: { editing: boolean; onOpen: (entity: DiscoveredEntity) => void; page: PageRef; props: ScreenProps; title: (text: string) => ReactNode }) {
  const { hass, language, t } = props;
  const content = usePageContent(props, page);
  return <>{title(content.title)}<div className="pz-scroll">{editing && <p className="edit-hint">{t("editHint")}</p>}
    {content.body({ className: "sb-grid pz-grid", open: onOpen, render: (entity) => <EntityCard entity={entity} hass={hass} language={language} onLongPress={onOpen} t={t} />, sizable: true })}</div></>;
}

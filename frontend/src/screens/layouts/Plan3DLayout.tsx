import type { CSSProperties, ReactNode } from "react";
import { useCallback, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { AgendaButtons } from "../../components/Agenda";
import { ContextHeader, HeaderNotices } from "../../components/ContextHeader";
import { PaletteContext } from "../../components/DynamicShell";
import { EntityCard } from "../../components/EntityCard";
import { EntityModal } from "../../components/EntityModal";
import { FloorPlan, autoLayout, roomShown, useFloorNames } from "../../components/FloorPlan";
import { EntityIcon, HDIcon, type IconName } from "../../components/HDIcon";
import { HDSegmented } from "../../components/HDSelect";
import { HomeStatus } from "../../components/HomeStatus";
import { SceneStrip } from "../../components/SceneStrip";
import { hourOptions } from "../../clock";
import { childLocked, childLockNote, devicePlanQuality, editingLocked, motionPrefs, planPace, setDevicePlanQuality, setPlanPace, useDevicePref } from "../../devicePrefs";
import { isRoomLight, roomTemperature, useMinute } from "../../personalize";
import { plan3dText } from "../../plan3d-i18n";
import { houseText } from "../../plan3d-house-i18n";
import { qualityText } from "../../plan3d-quality-i18n";
import { recapText } from "../../recap-i18n";
import { defaultYear } from "../../recap";
import { clamp, Icon, lampCan, lampNow, type LampPatch, type PlanIcon } from "../../plan3d/Controls";
import { HouseEditor, PieceTools, useHouseDraft, useHouseEditor } from "../../plan3d/Editor";
import { buildHouse, spotAt, spread } from "../../plan3d/house";
import { HouseLine, HousePane } from "../../plan3d/HousePane";
import { dress, hangs, hangsAs, roomsBy, type PlanCover } from "../../plan3d/covers";
import { LitePlan } from "../../plan3d/lite";
import { MANY_FALLS, planFalls, planUp } from "../../planFalls";
import { ClimatePane, CoverPane, coverOpen, LightPane, MediaPane, useSend } from "../../plan3d/Panes";
import type { Drop, PlanScene } from "../../plan3d/scene";
import { betweenTints, planTint, type PlanTint } from "../../plan3d/tint";
import type { House3DRoom, Insets, LightSource } from "../../plan3d/types";
import type { HomeDeckHouse } from "../../types/config";
import type { DiscoveredEntity, Room } from "../../types/discovery";
import { useEscape } from "../../useEscape";
import { HomeGrid } from "../HomeScreen";
import { pageId, usePageContent, type PageRef } from "../pages";
import { entityIndex, type ScreenProps } from "../types";
import { RoomDevices } from "./RoomDevices";
import type { NavLink } from "./SidebarLayout";
import { isOn, roomLights, tapEntity, useHold } from "./shared";

// The 3D plan layout (Pro): the house of the floor plan built in 3D, lit by its own lamps, with a rail that
// chooses what it shows and a glass panel with the controls of the room. The other screens of HomeDeck
// take its place. The 3D engine is a file of its own that loads only here; a device that can't
// draw it gets the flat plan in the same place.

interface Plan3DLayoutProps extends ScreenProps {
  activePage: string;
  roomId: string | null;
  links: NavLink[];
  /** Opens a page (and a room, on "rooms"); "home" goes back to the plan. */
  onGo: (page: string, roomId?: string | null) => void;
  /** Only the house, in the place of the simple plan of another layout (HousePlan). */
  embed?: boolean;
  /** Opens the Recap, when its button is on. */
  onRecap?: () => void;
  page: PageRef | null;
  plan?: ReactNode;
}

type Filter = "light" | "climate" | "cover" | "media" | "all";
const FILTERS: Array<{ id: Filter; icon: PlanIcon; text: "lights" | "climate" | "covers" | "media" | "all"; domain?: string }> = [
  { id: "light", icon: "lamp", text: "lights", domain: "light" }, { id: "climate", icon: "wind", text: "climate", domain: "climate" }, { id: "cover", icon: "blind", text: "covers", domain: "cover" },
  { id: "media", icon: "music", text: "media", domain: "media_player" }, { id: "all", icon: "grid", text: "all" },
];
const OTHERS = new Set(["switch", "fan", "input_boolean", "lock", "vacuum", "camera", "alarm_control_panel"]);
const OPENINGS = new Set(["door", "window", "garage_door", "opening"]);
const NO_FLOOR = "__none__";
const LOOSE = "__unassigned__";
const ROOM_KEY = "homedeck-plan3d-room";
/** Written while the house opens: still there next time, the device froze or somebody gave up waiting. */
const TRY_KEY = "homedeck-plan3d-try";
const INVITE_KEY = "homedeck-plan3d-invite";
const CLOSED_KEY = "homedeck-plan3d-notes-closed";
const remember = (key: string, value: string | null) => { try { if (value == null) window.localStorage.removeItem(key); else window.localStorage.setItem(key, value); } catch { /* lasts this visit */ } };
const recall = (key: string) => { try { return window.localStorage.getItem(key); } catch { return null; } };

interface Pin { key: string; entity: DiscoveredEntity; room: string; kind: Filter; x: number; z: number; alert: boolean; low?: boolean }

/** The sizes follow the picture this screen was drawn from; small screens drop part of its margins. */
interface Bleed { left: number; right: number; bottom: number; round: string }
const NO_BLEED: Bleed = { left: 0, right: 0, bottom: 0, round: "0" };

/** How far the house may go past its place, to the edges of the screen (of the dark stage, in Stage): what is zoomed
 * in is never cut in the middle of the page. Offsets leave out the opening animation, which moves everything. */
function useBleed(root: React.RefObject<HTMLElement | null>, embed = false) {
  const [bleed, setBleed] = useState(NO_BLEED);
  useLayoutEffect(() => {
    const element = root.current;
    if (!element || !embed) return;
    const at = (node: HTMLElement) => {
      let x = 0; let y = 0;
      for (let now: HTMLElement | null = node; now; now = now.offsetParent as HTMLElement | null) { x += now.offsetLeft; y += now.offsetTop; }
      return { x, y };
    };
    const measure = () => {
      const inStage = element.closest(".p3-sheet")?.parentElement?.querySelector<HTMLElement>(":scope > .p3-stage");
      const host = inStage ?? element.closest<HTMLElement>(".app-shell");
      if (!host || !element.clientWidth) return;
      const from = at(element); const to = at(host);
      const high = inStage ? host.offsetHeight : Math.min(host.offsetHeight, window.innerHeight);
      const left = from.x - to.x;
      const next: Bleed = {
        // Beside a side bar the house stays on its side.
        left: inStage || left < 60 ? Math.max(0, left) : 0,
        right: Math.max(0, to.x + host.offsetWidth - from.x - element.offsetWidth),
        bottom: Math.max(0, to.y + high - from.y - element.offsetHeight),
        round: inStage ? getComputedStyle(host).borderBottomRightRadius : "0",
      };
      setBleed((now) => (JSON.stringify(now) === JSON.stringify(next) ? now : next));
    };
    measure();
    const watcher = new ResizeObserver(measure);
    watcher.observe(element);
    return () => watcher.disconnect();
  }, [root, embed]);
  return bleed;
}

export function useSizes(root: React.RefObject<HTMLElement | null>, embed = false) {
  const [sizes, setSizes] = useState<{ unit: number; shape: "full" | "compact" | "phone"; short: boolean }>({ unit: 0, shape: "compact", short: false });
  useLayoutEffect(() => {
    const element = root.current;
    if (!element) return;
    const measure = () => {
      const w = element.clientWidth; const h = element.clientHeight;
      if (!w || !h) return;
      if (embed) {
        // The house alone in a page of another layout: no bars around it to make room for.
        const narrow = w < 620 || w / h < 0.8;
        const unit = narrow ? clamp(Math.min(w / 390, h / 560), 0.8, 1.4) : clamp(Math.min(w / 1000, h / 640), 0.75, 1.3);
        setSizes((now) => (now.shape === (narrow ? "phone" : "compact") && Math.abs(now.unit - unit) < 0.004 ? now : { unit, shape: narrow ? "phone" : "compact", short: false }));
        return;
      }
      const full = Math.min(w / 1398, h / 1030);
      const next = w < 620 || w / h < 0.95 ? { unit: clamp(Math.min(w / 390, h / 760), 0.8, 1.6), shape: "phone" as const }
        : full >= 1 ? { unit: full, shape: "full" as const } : { unit: clamp(Math.min(w / 1250, h / 824), 0.62, 1), shape: "compact" as const };
      // A phone on its side: the same drawing, with less of everything that stacks.
      const short = next.shape === "compact" && h / next.unit < 735;
      setSizes((now) => (now.shape === next.shape && now.short === short && Math.abs(now.unit - next.unit) < 0.004 ? now : { ...next, short }));
    };
    measure();
    const watcher = new ResizeObserver(measure);
    watcher.observe(element);
    return () => watcher.disconnect();
  }, [root, embed]);
  return sizes;
}

/** The floor's background image stretches the grid of the plan: this is how much. */
function useGridAspect(src?: string) {
  const [aspect, setAspect] = useState(1);
  useEffect(() => {
    setAspect(1);
    if (!src) return;
    const image = new Image();
    image.onload = () => { if (image.naturalWidth > 0 && image.naturalHeight > 0) setAspect(image.naturalWidth / image.naturalHeight / 1.5); };
    image.src = src;
    return () => { image.onload = null; };
  }, [src]);
  return aspect;
}

export function Plan3DLayout(props: Plan3DLayoutProps) {
  const { activePage, allRooms, config, data, editing, hass, language, embed, links, onGo, onRecap, page, plan: planPage, roomId, t } = props;
  const p = useMemo(() => plan3dText(language), [language]);
  const h = useMemo(() => houseText(language), [language]);
  const { roomName } = useMemo(() => entityIndex(allRooms), [allRooms]);
  const motion = useDevicePref(motionPrefs);
  const locked = useDevicePref(editingLocked) || useDevicePref(childLocked);
  const still = !motion.ui || (typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches);

  // The whole layout takes the color of the background: the panel's, or this device's own.
  const { palette, preset } = useContext(PaletteContext);
  const paletteKey = palette.join();
  const latest = useMemo(() => planTint(palette, preset === "fixed_lilac"), [paletteKey, preset]); // eslint-disable-line react-hooks/exhaustive-deps
  const tint = useMemo(() => latest, [latest.key]); // eslint-disable-line react-hooks/exhaustive-deps
  const tintRef = useRef(tint);
  tintRef.current = tint;
  const painted = useRef<PlanTint | null>(null);

  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const panel = useRef<HTMLElement>(null);
  const rail = useRef<HTMLElement>(null);
  const scene = useRef<PlanScene | LitePlan | null>(null);
  const eye = useRef<SVGGElement>(null);
  const pinNodes = useRef(new Map<string, HTMLElement>());
  const { unit, shape, short } = useSizes(root, embed);
  const bleed = useBleed(root, embed);
  const hello = useRef<HTMLElement>(null);
  const [under, setUnder] = useState(0);
  // The buttons at the top change in number and wrap; the drawing starts where they end.
  useLayoutEffect(() => {
    const header = hello.current;
    if (!header || !unit) return;
    const measure = () => {
      const end = Math.ceil(header.offsetTop + header.offsetHeight + unit * 14);
      root.current?.style.setProperty("--p3-under", `${end}px`);
      setUnder(end);
    };
    measure();
    const watcher = new ResizeObserver(measure);
    watcher.observe(header);
    return () => watcher.disconnect();
  }, [unit, shape, short]);

  const [filter, setFilter] = useState<Filter>("light");
  const [picked, setPicked] = useState<string | null>(null);
  const [roomMenu, setRoomMenu] = useState(false);
  const [pageMenu, setPageMenu] = useState(false);
  const [cards, setCards] = useState(false);
  // The Home button lets go of the room: the panel shows the whole house until a room or a device is chosen.
  const [whole, setWhole] = useState(false);
  const [modal, setModal] = useState<DiscoveredEntity | null>(null);
  const [index, setIndex] = useState<Record<string, number>>({});
  // Which engine is up (0 = none): a new one gets everything again, from the house to the lamps.
  const [ready, setReady] = useState(0);
  const engines = useRef(0);
  // What this device was told to do, or else everybody; "auto" goes by what it found out about itself.
  const q = useMemo(() => qualityText(language), [language]);
  const ownQuality = useDevicePref(devicePlanQuality);
  const pace = useDevicePref(planPace);
  const quality = ownQuality || config.plan3d_quality || "auto";
  // What failed on this visit only, such as a file that didn't arrive: the next visit tries again.
  const [failed, setFailed] = useState<"" | "lite" | "none">("");
  const flat = pace === "none" || failed === "none";
  const light = failed === "lite" || quality === "lite" || (quality !== "full" && pace === "lite");
  const [busy, setBusy] = useState(false);
  const [slowNote, setSlowNote] = useState<"switched" | "struggling" | null>(null);
  // A note closed in Full stays closed on this device, and the plan goes on as it is. (In Automatic the change to Light is told once anyway.)
  const closedNotes = useRef(recall(CLOSED_KEY) ?? "");
  const tellSlow = (note: "switched" | "struggling") => { if (!closedNotes.current.includes(note)) setSlowNote((now) => now ?? note); };
  const closeSlow = () => {
    if (slowNote && quality === "full") { closedNotes.current = `${closedNotes.current} ${slowNote}`.trim(); remember(CLOSED_KEY, closedNotes.current); }
    setSlowNote(null);
  };
  const hold = useHold();

  /* ---------- the house ---------- */

  const planned = data.rooms.filter((room) => room.id !== LOOSE);
  const saved = config.floorplan;
  const floorNames = useFloorNames(hass);
  const floors = useMemo(() => {
    const groups = new Map<string, Room[]>();
    for (const room of planned) groups.set(room.floor_id ?? NO_FLOOR, [...(groups.get(room.floor_id ?? NO_FLOOR) ?? []), room]);
    return [...groups.entries()].map(([id, rooms]) => ({ id, rooms, level: id === NO_FLOOR ? 999 : floorNames[id]?.level ?? 500 })).sort((a, b) => a.level - b.level);
  }, [data.rooms, floorNames]); // eslint-disable-line react-hooks/exhaustive-deps
  const [floorId, setFloorId] = useState<string | null>(null);
  const [lastRoom, setLastRoom] = useState(() => recall(ROOM_KEY));
  const open = activePage === "rooms" ? data.rooms.find((room) => room.id === roomId) : undefined;
  const wanted = open && open.id !== LOOSE ? open.floor_id ?? NO_FLOOR : floorId;
  const floor = floors.find((item) => item.id === wanted) ?? floors.find((item) => item.id === saved?.first_floor) ?? floors[0];
  // The panel always has a room: the open one, the last one open on this floor, or the first with lamps.
  const onFloor = floor?.rooms ?? [];
  // While changing the house, the room of the piece in hand.
  const [touchedRoom, setTouchedRoom] = useState<string | null>(null);
  useEffect(() => { setTouchedRoom(null); }, [editing, open?.id, floor?.id]);
  const room = (touchedRoom ? onFloor.find((item) => item.id === touchedRoom) : undefined) ?? open ?? onFloor.find((item) => item.id === lastRoom) ?? onFloor.find((item) => item.entities.some(isRoomLight)) ?? onFloor[0] ?? data.rooms[0];
  useEffect(() => { if (open) { setWhole(false); setLastRoom(open.id); remember(ROOM_KEY, open.id); setFloorId(open.id === LOOSE ? null : open.floor_id ?? NO_FLOOR); } }, [open?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  const aspect = useGridAspect(floor ? saved?.images?.[floor.id]?.src : undefined);
  const drawn = useMemo(() => {
    const auto = autoLayout(onFloor);
    return onFloor.map((item) => ({ id: item.id, name: item.name, icon: item.display_icon, covers: item.entities.filter(hangs).length, rects: [saved?.rooms[item.id] ?? auto[item.id], ...(saved?.parts?.[item.id] ?? [])].filter(Boolean) }));
  }, [floor, saved?.rooms, saved?.parts]); // eslint-disable-line react-hooks/exhaustive-deps
  // Home Assistant sends news all the time: the house is only built again when the drawing changes.
  const keepHouse = (floorKey: string, next: HomeDeckHouse) => {
    const auto = autoLayout(onFloor);
    props.onConfig((current) => {
      const now = current.floorplan ?? { rooms: {}, devices: {}, hidden: [] };
      const all = { ...now.house };
      if (Object.keys(next).length > 0) all[floorKey] = next; else delete all[floorKey];
      const { house: _, ...rest } = now;
      // The doors and walls were put on these rooms, so the rooms stop moving on their own.
      const rects = Object.fromEntries((floors.find((item) => item.id === floorKey)?.rooms ?? []).map((item) => [item.id, now.rooms[item.id] ?? auto[item.id]]).filter(([, rect]) => rect));
      return { ...current, floorplan: { ...rest, rooms: { ...now.rooms, ...rects }, ...(Object.keys(all).length > 0 ? { house: all } : {}) } };
    });
  };
  const { own, change, undo, canUndo } = useHouseDraft(floor?.id, floor && saved?.house?.[floor.id], keepHouse);
  const drawnKey = `${aspect.toFixed(3)}${JSON.stringify([drawn, own])}`;
  const house = useMemo(() => buildHouse(drawn, aspect, own), [drawnKey]); // eslint-disable-line react-hooks/exhaustive-deps

  // Editing has two sides: the rooms drawn flat, and the house in 3D with its doors and furniture.
  const [side, setSide] = useState<"house" | "rooms">("house");
  useEffect(() => { if (editing) setSide(Object.keys(saved?.rooms ?? {}).length > 0 ? "house" : "rooms"); }, [editing]); // eslint-disable-line react-hooks/exhaustive-deps
  // Nobody drew this floor yet: the house is made up, so it says so and helps to draw the real one.
  const undrawn = onFloor.length > 0 && !onFloor.some((item) => saved?.rooms[item.id]);
  const [invite, setInvite] = useState(() => recall(INVITE_KEY) !== "off");
  const [guide, setGuide] = useState(false);
  useEffect(() => { setGuide(editing && undrawn); }, [editing]); // eslint-disable-line react-hooks/exhaustive-deps
  const both = editing && !flat && !planPage && !page && house.rooms.length > 0;
  const building = both && !cards && side === "house";
  const editor = useHouseEditor({ active: building, change, house, onRoom: setTouchedRoom, own, roomId: room?.id, undo });
  const hands = useRef(editor);
  hands.current = editor;

  /* ---------- devices on the plan ---------- */

  const hidden = useMemo(() => new Set(saved?.hidden ?? []), [saved?.hidden]);
  const pins: Pin[] = [];
  // Curtains and blinds hang in the windows.
  const planCovers: PlanCover[] = house.rooms.flatMap((place) => {
    const list = onFloor.find((item) => item.id === place.id)?.entities.filter(hangs) ?? [];
    const free = spread(place, list.length);
    return list.map((entity, i) => { const spot = saved?.devices[`${place.id}|${entity.entity_id}`] ?? saved?.devices[entity.entity_id]; return { entity, room: place.id, placed: Boolean(spot), ...(spot ? spotAt(place, spot) : free[i]) }; });
  });
  const dressed = dress(house, planCovers);
  const lampSpots: Array<{ entity: DiscoveredEntity; room: House3DRoom; x: number; z: number }> = [];
  for (const place of house.rooms) {
    const source = onFloor.find((item) => item.id === place.id);
    if (!source) continue;
    const seen = new Set<string>();
    const shown = [...roomShown(config, source, allRooms), ...source.entities.filter(isRoomLight)].filter((entity) => !seen.has(entity.entity_id) && seen.add(entity.entity_id));
    const alerting = (entity: DiscoveredEntity) => { const state = hass.states[entity.entity_id]?.state; return entity.domain === "binary_sensor" ? OPENINGS.has(entity.device_class ?? "") && state === "on" : entity.domain === "lock" && ["unlocked", "open", "jammed"].includes(state ?? ""); };
    for (const kind of FILTERS) {
      const group = shown.filter((entity) => (kind.domain ? entity.domain === kind.domain : OTHERS.has(entity.domain) || (entity.domain === "binary_sensor" && OPENINGS.has(entity.device_class ?? ""))));
      const spotOf = (entity: DiscoveredEntity) => saved?.devices[`${place.id}|${entity.entity_id}`] ?? saved?.devices[entity.entity_id];
      const loose = group.filter((entity) => !spotOf(entity));
      const free = spread(place, loose.length);
      for (const entity of group) {
        const spot = spotOf(entity);
        const hung = !spot && kind.id === "cover" ? dressed.find((item) => item.cover.entity.entity_id === entity.entity_id) : undefined;
        const at = spot ? spotAt(place, spot) : hung ? { x: hung.part.x + (hung.part.along === "z" ? hung.side * 0.8 : 0), z: hung.part.z + (hung.part.along === "x" ? hung.side * 0.8 : 0) } : free[loose.indexOf(entity)];
        if (kind.id === "light" && isRoomLight(entity)) lampSpots.push({ entity, room: place, ...at });
        if (hidden.has(`${place.id}|${entity.entity_id}`) || hidden.has(entity.entity_id) || entity.hidden) continue;
        pins.push({ key: `${place.id}|${entity.entity_id}`, entity, room: place.id, kind: kind.id, ...at, alert: alerting(entity), low: Boolean(hung) });
      }
    }
  }
  const pinsRef = useRef(pins);
  pinsRef.current = pins;

  // The lamps of a room light it from one point, or from a few in a big room: each point costs shadows.
  const lampKey = JSON.stringify(lampSpots.map((item) => [item.entity.entity_id, item.room.id, Math.round(item.x * 20), Math.round(item.z * 20)]));
  const sources = useMemo(() => {
    const groups = house.rooms.map((place) => ({ place, lamps: lampSpots.filter((item) => item.room.id === place.id), parts: 1 })).filter((item) => item.lamps.length > 0);
    const area = (place: House3DRoom) => place.floor.reduce((sum, part) => sum + part.w * part.d, 0);
    for (let left = 10 - groups.length; left > 0; left -= 1) {
      const next = groups.filter((item) => item.parts < Math.min(3, item.lamps.length)).sort((a, b) => area(b.place) / b.parts - area(a.place) / a.parts)[0];
      if (!next) break;
      next.parts += 1;
    }
    return groups.flatMap(({ place, lamps, parts }) => {
      const along = place.main.w >= place.main.d ? "x" : "z";
      const sorted = [...lamps].sort((a, b) => a[along] - b[along]);
      const reach = clamp(Math.sqrt(area(place) / parts / 16), 0.75, 1.5);
      return Array.from({ length: parts }, (_, i) => {
        const some = sorted.slice(Math.round((i * sorted.length) / parts), Math.round(((i + 1) * sorted.length) / parts));
        const source: LightSource = { id: `${place.id}:${i}`, room: place.id, reach, x: some.reduce((sum, item) => sum + item.x, 0) / some.length, z: some.reduce((sum, item) => sum + item.z, 0) / some.length };
        return { source, lamps: some.map((item) => item.entity.entity_id) };
      });
    }).sort((a, b) => b.source.reach - a.source.reach);
  }, [house, lampKey]); // eslint-disable-line react-hooks/exhaustive-deps

  /* ---------- lamps ---------- */

  // What was changed here shows at once, on the panel and in the house, until the lamps report it.
  const [drafts, setDrafts] = useState<Record<string, LampPatch>>({});
  const settle = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(settle.current), []);
  const send = useSend(hass);
  const patchOf = (id: string) => drafts[id];
  const setLamps = (patch: LampPatch, lamps: DiscoveredEntity[]) => {
    // Lamps that ask first open their details; in a room's group they are left alone.
    if (lamps.length === 1 && lamps[0].confirm) { openDetails(lamps[0]); return; }
    const free = lamps.filter((lamp) => !lamp.confirm && !(lamp.child_lock && childLocked()));
    if (free.length === 0) { childLockNote("blocked"); return; }
    const ids = free.map((lamp) => lamp.entity_id);
    setDrafts((now) => ({ ...now, ...Object.fromEntries(ids.map((id) => {
      const before = { ...now[id] };
      if (patch.hue != null) delete before.kelvin;
      if (patch.kelvin != null) delete before.hue;
      return [id, { ...before, ...patch }];
    })) }));
    window.clearTimeout(settle.current);
    settle.current = window.setTimeout(() => setDrafts({}), 3500);
    const values = { ...(patch.level != null ? { brightness_pct: Math.max(1, Math.round(patch.level * 100)) } : {}), ...(patch.kelvin != null ? { color_temp_kelvin: patch.kelvin } : {}), ...(patch.hue != null ? { hs_color: [Math.round(patch.hue), 92] } : {}) };
    const kind = patch.hue != null ? "hue" : patch.kelvin != null ? "kelvin" : patch.level != null ? "level" : "on";
    send(`${kind}:${ids.join()}`, (latest) => void latest.callService("light", patch.on === false ? "turn_off" : "turn_on", { entity_id: ids, ...(patch.on === false ? {} : values) }).catch(() => setDrafts({})));
  };
  const openDetails = (entity: DiscoveredEntity) => { if (entity.child_lock && childLocked()) { childLockNote("blocked"); return; } setModal(entity); };

  /* ---------- the 3D engine ---------- */

  const tapped = useRef<(spot: { x: number; z: number } | null, cover?: string) => void>(() => undefined);
  tapped.current = (spot, cover) => {
    setPageMenu(false); setRoomMenu(false);
    // A tap closes what is open first; then it goes to the room under it, or back to the whole house.
    if (picked) { setPicked(null); return; }
    const hung = cover && dressed.find((item) => item.cover.entity.entity_id === cover)?.cover;
    if (hung && embed) { openDetails(hung.entity); return; }
    if (hung) { setFilter("cover"); showIn("cover", hung.entity, hung.room); return; }
    const hit = spot && house.roomAt(spot.x, spot.z);
    if (embed && building) { if (hit) setTouchedRoom(hit.id); return; }
    if (hit && hit.id !== open?.id) onGo("rooms", hit.id); else if (open) onGo("home");
  };
  const inviting = invite && undrawn && !editing && !locked && hass.user?.is_admin !== false && !planPage && !page && !cards && !flat && house.rooms.length > 0;
  const houseRef = useRef(house);
  houseRef.current = house;
  const toolsTop = useRef(0);
  toolsTop.current = 64 * (unit || 1);
  const placePins = useCallback(() => {
    const made = scene.current;
    if (!made) return;
    for (const pin of pinsRef.current) {
      const node = pinNodes.current.get(pin.key);
      if (!node) continue;
      const at = made.project(pin.x, pin.kind === "light" ? 1.05 : pin.low ? 0.1 : 0.9, pin.z);
      node.style.transform = `translate(${at.x.toFixed(1)}px, ${at.y.toFixed(1)}px)`;
    }
    for (const place of houseRef.current.rooms) {
      const node = pinNodes.current.get(`::name|${place.id}`);
      if (!node) continue;
      const at = made.project(place.main.x + place.main.w / 2, 0.1, place.main.z + place.main.d * 0.6);
      node.style.transform = `translate(${at.x.toFixed(1)}px, ${at.y.toFixed(1)}px) translate(-50%, -50%)`;
    }
    const tools = pinNodes.current.get("::tools");
    const held = tools && made.selectedAt();
    if (tools && held) tools.style.transform = `translate(${held.x.toFixed(1)}px, ${Math.max(toolsTop.current, held.y).toFixed(1)}px)`;
    const { x, z, az } = made.center;
    eye.current?.setAttribute("transform", `translate(${x.toFixed(2)} ${z.toFixed(2)}) rotate(${((-az * 180) / Math.PI).toFixed(1)})`);
  }, []);
  const insets = useCallback((): Insets => {
    const box = stage.current; const side = panel.current; const bar = rail.current;
    if (embed) {
      const phone = shape === "phone"; const edge = (phone ? 8 : 22) * unit;
      // In Stage there is no dock under the house: its nearest corner keeps off the edge.
      const inStage = bleed.round !== "0";
      // While the house is changed, its panel takes one side (the bottom on a phone).
      return { left: edge + bleed.left, top: (building ? 66 : phone ? 52 : 34) * unit, right: edge + bleed.right + (side && !phone ? side.offsetWidth : 0), bottom: edge * (inStage ? 2.4 : 1) + bleed.bottom + (side && phone ? (root.current?.clientHeight ?? 0) - side.offsetTop : 0) };
    }
    if (!box || !side || !bar) return { left: 0, right: 0, top: 0, bottom: 0 };
    // offset sizes leave out the opening animation, which moves both.
    const left = box.offsetLeft; const top = box.offsetTop; const w = box.offsetWidth; const h = box.offsetHeight;
    const edge = unit;
    if (shape === "phone") return { left: 8 * edge, right: 8 * edge, top: Math.max(122 * edge, under) + (inviting || (guide && building) ? 60 * edge : 0), bottom: h - ((bar.offsetHeight > 0 ? bar : side).offsetTop - top) + 4 * edge };
    return { left: bar.offsetLeft + bar.offsetWidth - left + 26 * edge, right: w - (side.offsetLeft - left) + 14 * edge, top: (!building ? 58 : shape === "compact" ? 128 : 150) * edge, bottom: 46 * edge };
  }, [bleed, shape, short, unit, building, inviting, guide, shape === "phone" ? under : 0]); // eslint-disable-line react-hooks/exhaustive-deps
  const insetsRef = useRef(insets);
  insetsRef.current = insets;
  // The house is changed in the full 3D, whatever this device normally shows.
  const pictures = light && !building;

  useEffect(() => {
    if (flat) return;
    let gone = false;
    let made: PlanScene | LitePlan | null = null;
    // Closing the page is fine; only a page that died leaves its mark.
    const tries = Number(recall(TRY_KEY)) || 0;
    const calm = () => { remember(TRY_KEY, null); planUp(false); };
    if (!building) {
      const falls = planFalls(tries > 0);
      if (quality === "auto" && !light && (tries > 0 || falls >= MANY_FALLS)) { calm(); setPlanPace("lite"); setSlowNote("switched"); return; }
      // Full was asked for and stays the choice, but a page that keeps dying can't be used: light on this visit.
      if (quality === "full" && !light && falls >= MANY_FALLS) { calm(); setFailed("lite"); tellSlow("switched"); return; }
      remember(TRY_KEY, String(tries + 1));
    }
    // Once it opened well, the mark moves to this tab: the 3D can still run out of memory later on.
    let opened = false;
    const away = () => { if (document.hidden) calm(); else if (opened) planUp(true); };
    window.addEventListener("pagehide", calm);
    document.addEventListener("visibilitychange", away);
    const over = building || pictures ? undefined : window.setTimeout(() => { calm(); opened = true; if (!document.hidden) planUp(true); }, 12000);
    const leave = () => { gone = true; window.clearTimeout(over); window.removeEventListener("pagehide", calm); document.removeEventListener("visibilitychange", away); if (!building) calm(); setReady(0); setBusy(false); made?.dispose(); scene.current = null; };
    if (pictures) {
      if (tries > 2 || !canvas.current) { calm(); setPlanPace("none"); return leave; }
      made = new LitePlan(canvas.current, {
        bare: embed, still, tint: tintRef.current.hex, onFrame: placePins, onTap: (spot) => tapped.current(spot),
        onBusy: (now) => { if (!now) calm(); setBusy(now); }, onGiveUp: () => setFailed("none"),
      });
      scene.current = made;
      made.setInsets(insetsRef.current());
      setBusy(true); setReady(engines.current += 1);
      return leave;
    }
    void import("../../plan3d/scene").then(({ PlanScene }) => {
      if (gone || !canvas.current) return;
      made = new PlanScene(canvas.current, {
        bare: embed, still, quality: quality === "full" ? 0 : light ? 2 : clamp(Number(planPace()) || 0, 0, 2), tint: tintRef.current.hex, onFrame: placePins, onTap: (spot, cover) => tapped.current(spot, cover),
        onQuality: (now) => setPlanPace(String(now)), onGiveUp: () => { if (light) { setFailed("none"); return; } if (quality === "full") { setFailed("lite"); setSlowNote(null); tellSlow("switched"); } else { setPlanPace("lite"); setSlowNote("switched"); } },
        onStruggle: light || quality === "full" ? () => { if (!light) tellSlow("struggling"); } : undefined,
        onPick: (id) => hands.current.pick(id), onDrop: (id: string, at: Drop) => hands.current.drop(id, at),
      });
      scene.current = made;
      made.setInsets(insetsRef.current());
      setReady(engines.current += 1);
    }).catch(() => { if (!gone) setFailed(light ? "none" : "lite"); });
    return leave;
  }, [flat, pictures, quality]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { scene.current?.setStill(still); }, [still, ready]);
  // The colors flow to the new background in half a second. They are written straight on the page, without React.
  useLayoutEffect(() => {
    const paint = (next: PlanTint) => {
      painted.current = next;
      for (const [name, value] of Object.entries(next.vars)) root.current?.style.setProperty(name, value);
      scene.current?.setTint(next.hex);
    };
    const from = painted.current;
    if (!from || still || from.key === tint.key) { paint(tint); return; }
    const began = performance.now();
    let frame = 0;
    const step = (now: number) => {
      const at = Math.min(1, Math.max(0, (now - began) / 500));
      paint(at < 1 ? { ...betweenTints(from, tint, at * at * (3 - 2 * at)), key: "" } : tint);
      if (at < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [tint, ready, still]);

  useEffect(() => { if (ready && house.rooms.length > 0) scene.current?.load(house, sources.map((item) => item.source), floor?.id ?? ""); }, [ready, house, sources]); // eslint-disable-line react-hooks/exhaustive-deps
  const handling = building ? (editor.section === "parts" ? "parts" : "pieces") : null;
  useEffect(() => { if (ready) scene.current?.setEdit(handling); }, [ready, handling]);
  useEffect(() => { if (ready) scene.current?.select(editor.chosen); }, [ready, handling, editor.chosen, house]);
  // After the house: a new floor starts whole and then goes to the open room.
  const framed = open ? house.rooms.find((item) => item.id === open.id) ?? null : null;
  const framedKey = framed ? JSON.stringify(framed.box) : "";
  useEffect(() => { if (ready) scene.current?.focus(framed?.box ?? null, framed?.id); }, [ready, framedKey, framed?.id]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (ready && unit) scene.current?.setInsets(insets()); }, [ready, insets, unit]);
  // Every render may bring news from the lamps; the scene ignores what didn't change.
  useEffect(() => {
    if (!ready) return;
    for (const { source, lamps } of sources) {
      const on = lamps.map((id) => lampNow(hass.states[id], drafts[id])).filter((lamp) => lamp.on);
      if (on.length === 0) { scene.current?.setLamp(source.id, { color: "#ffd9a8", power: 0 }); continue; }
      const total = on.reduce((sum, lamp) => sum + lamp.level, 0);
      const bright = clamp(total / Math.sqrt(lamps.length), 0.05, 1.25);
      // Lamps of several colors light the room with their mix, the brightest counting most.
      const color = on.length === 1 ? on[0].light : mix(on.map((lamp) => [lamp.light, lamp.level / total]));
      scene.current?.setLamp(source.id, { color, power: (1.2 + bright * 10) * source.reach ** 1.4 });
    }
  });
  useEffect(() => { if (ready) scene.current?.setCovers(dressed.map(({ cover, layer, part, side: face }) => ({ id: cover.entity.entity_id, part: part.id, side: face, layer, kind: hangsAs(cover.entity, own?.covers?.[cover.entity.entity_id]), open: clamp(coverOpen(cover.entity, hass.states[cover.entity.entity_id])) }))); });
  useEffect(() => { placePins(); });

  /* ---------- moving around ---------- */

  const sheet = Boolean(planPage || page || cards);
  // Another screen takes the place of the plan and its panel. It stays a moment after it is closed, to leave in its turn.
  const opened = useRef<{ key: string; body: ReactNode } | null>(null);
  const [, setGone] = useState(0);
  useEffect(() => {
    if (sheet || !opened.current) return;
    const timer = window.setTimeout(() => { opened.current = null; setGone((n) => n + 1); }, 320);
    return () => window.clearTimeout(timer);
  }, [sheet]);
  // Nobody sees the house: it isn't drawn until it comes back.
  useEffect(() => { if (ready) scene.current?.setAway(sheet); }, [ready, sheet]);
  const goPage = (target: string) => { setPageMenu(false); setPicked(null); setCards(false); onGo(target); };
  const goRoom = (id: string) => { if (embed && building) { setRoomMenu(false); setTouchedRoom(id); return; } setTouchedRoom(null); setRoomMenu(false); setPicked(null); setCards(false); onGo("rooms", id); };
  const goFloor = (id: string) => { setPicked(null); setFloorId(id); if (open) onGo("home"); };
  const goHouse = () => { setPageMenu(false); setRoomMenu(false); setPicked(null); setCards(false); onGo("home"); };
  /** The Home button: back to the plan, and the panel to the whole house; already there, the view is put back too. */
  const showHouse = () => { if (!sheet && !open) scene.current?.focus(null); goHouse(); setWhole(true); };
  const atHome = whole && !open && !editing;
  useEffect(() => { if (activePage !== "home" && activePage !== "rooms") setCards(false); }, [activePage]);
  useEffect(() => { setPicked(null); }, [room?.id, editing]);
  useEscape(() => { if (pageMenu) setPageMenu(false); else if (roomMenu) setRoomMenu(false); else if (picked) setPicked(null); else if (sheet || open) goHouse(); }, !modal && !editing && (pageMenu || roomMenu || Boolean(picked) || sheet || Boolean(open)));

  const name = (item: Room) => (item.id === LOOSE ? t("unassigned") : item.name);
  const here = room?.entities.filter((entity) => !entity.hidden) ?? [];
  const exists = (domain?: string) => !domain || planned.some((item) => item.entities.some((entity) => entity.domain === domain && !entity.hidden));
  const filters = FILTERS.filter((item) => exists(item.domain));
  const shown = filters.some((item) => item.id === filter) ? filter : filters[0].id;
  const pickFilter = (next: Filter) => {
    setFilter(next); setPicked(null); setCards(false);
    if (sheet) onGo("home");
    if (atHome || embed) return;
    // The room has nothing of that: the panel goes to one that does, on this floor when possible.
    const domain = FILTERS.find((item) => item.id === next)?.domain;
    const has = (item: Room) => item.entities.some((entity) => entity.domain === domain && !entity.hidden);
    if (!domain || !room || has(room)) return;
    const other = onFloor.find(has) ?? planned.find(has);
    if (!other) return;
    if (open) onGo("rooms", other.id); else { setLastRoom(other.id); setFloorId(other.floor_id ?? NO_FLOOR); }
  };
  const toRoom = (id: string) => { setWhole(false); if (id === room?.id) return; if (open) onGo("rooms", id); else { setLastRoom(id); remember(ROOM_KEY, id); } };
  /** Brings a device to the panel, with its room. */
  const showIn = (kind: Filter, entity: DiscoveredEntity, id: string) => {
    toRoom(id);
    const list = onFloor.find((item) => item.id === id)?.entities.filter((one) => !one.hidden && one.domain === entity.domain) ?? [];
    setIndex((now) => ({ ...now, [`${kind}:${id}`]: Math.max(0, list.findIndex((one) => one.entity_id === entity.entity_id)) }));
  };

  const domainHere = (domain: string) => here.filter((entity) => entity.domain === domain);
  const lampsHere = here.filter(isRoomLight);
  const openPin = pins.find((pin) => pin.key === picked);
  const control = { lamps: openPin ? [openPin.entity] : lampsHere, patch: patchOf, set: (patch: LampPatch, lamps?: DiscoveredEntity[]) => setLamps(patch, lamps ?? (openPin ? [openPin.entity] : lampsHere)) };
  const pager = (kind: Filter, list: DiscoveredEntity[]) => {
    const key = `${kind}:${room?.id}`;
    return { list, index: Math.min(index[key] ?? 0, Math.max(0, list.length - 1)), onIndex: (value: number) => setIndex((now) => ({ ...now, [key]: value })) };
  };
  const pane = { hass, language, onOpen: openDetails, p, t };
  const view: Filter = editing && !sheet ? "all" : shown;

  useMinute(); const now = new Date();
  const today = new Intl.DateTimeFormat(language, { weekday: "short", month: "short", day: "numeric" }).format(now);
  const time = new Intl.DateTimeFormat(language, { ...hourOptions(), hour: "2-digit", minute: "2-digit" }).format(now);
  const floorName = (id: string) => (id === NO_FLOOR ? t("floorplanNoFloor") : floorNames[id]?.name ?? t("floorplan"));
  // The small plan at the bottom holds the button to change it; without it (phone, editing, plain plan) the button is at the top.
  const corner = shape !== "phone" && !flat && !editing && house.rooms.length > 0;
  const sides = both && !cards && <div className="p3-floors p3-sides" role="group">{(["house", "rooms"] as const).map((id) => <button aria-pressed={side === id} key={id} onClick={() => setSide(id)} type="button">{h(id === "house" ? "tabHouse" : "tabRooms")}</button>)}</div>;
  const editAs = (label: string) => !locked && <button aria-pressed={editing} className={`p3-edit${editing ? " p3-edit--on" : ""}`} onClick={props.onToggleEdit} type="button"><i><Icon name={editing ? "check" : "pencil"} size={17} /></i>{editing ? t("doneEditing") : label}</button>;
  const editButton = editAs(p("editPlan"));
  const pages: Array<{ id: string; label: string; icon: IconName; run: () => void; here: boolean }> = [
    { id: "house", label: p("house"), icon: "plan", run: showHouse, here: !sheet },
    { id: "cards", label: p("cards"), icon: "home", run: () => { goHouse(); setCards(true); }, here: cards },
    ...links.filter((link) => link.id !== "plan").map((link) => ({ id: link.id, label: link.label, icon: link.icon, run: () => goPage(link.id), here: Boolean(page && pageId(page) === link.id) })),
  ];
  const { bounds } = house;

  if (sheet) opened.current = { key: cards ? "cards" : page ? pageId(page) : "plan", body: <>
      <div className="p3-sheet__bar">{editAs(t("editScreen"))}<button aria-label={t("close")} className="p3-round" onClick={goHouse} type="button"><Icon name="close" size={22} /></button></div>
      <div className={`p3-scroll${planPage ? " p3-scroll--plan" : ""}`}>
        {planPage ?? (page ? <SheetPage onOpen={setModal} page={page} props={props} /> : <>
          <header className="p3-sheet__head"><h2>{p("cards")}</h2></header>
          {editing && <p className="edit-hint">{t("editHint")}</p>}
          {config.visibility.home_cards.scenes && <SceneStrip props={props} />}
          <HomeGrid {...props} className="sb-grid p3-grid" onOpenRoom={goRoom} />
        </>)}
      </div>
  </> };

  const drawing = <>
      {!flat && <div aria-hidden={editing && !building} className={`p3-view${editing && !building ? " p3-view--away" : ""}${building ? " p3-view--building" : ""}`}>
        <canvas aria-label={p("plan")} key={pictures ? "pictures" : "3d"} ref={canvas} />
        {(!ready || (pictures && busy)) && <p className="p3-failed">{p("loading")}</p>}
        {ready > 0 && building && <div className="p3-pins">
          {house.rooms.map((place) => <PinName id={place.id} key={place.id} name={place.name} nodes={pinNodes.current} />)}
          <PieceTools editor={editor} h={h} hold={(node) => { if (node) { pinNodes.current.set("::tools", node); placePins(); } else pinNodes.current.delete("::tools"); }} />
        </div>}
        {ready > 0 && !building && <div className="p3-pins">{pins.filter((pin) => pin.kind === "light").map((pin, i) => {
          const now = lampNow(hass.states[pin.entity.entity_id], drafts[pin.entity.entity_id]);
          const isOpen = pin.key === picked;
          const can = lampCan(hass.states[pin.entity.entity_id]);
          const lone = [pin.entity];
          const actions: Array<{ icon: PlanIcon; label: string; run: () => void }> = [
            ...(can.dim ? [{ icon: "sun" as const, label: p("bright"), run: () => setLamps({ on: true, level: 1 }, lone) }, { icon: "moon" as const, label: p("night"), run: () => setLamps({ on: true, level: 0.08, ...(can.temp ? { kelvin: Number(hass.states[pin.entity.entity_id]?.attributes.min_color_temp_kelvin) || 2400 } : {}) }, lone) }] : []),
            ...(can.color ? [{ icon: "drop" as const, label: p("nextColor"), run: () => setLamps({ on: true, hue: (Math.round(now.hue) + 55) % 360 }, lone) }] : []),
            { icon: "more", label: p("details"), run: () => openDetails(pin.entity) },
            { icon: "power", label: now.on ? t("turnOff") : t("turnOn"), run: () => setLamps({ on: !now.on }, lone) },
          ];
          return <div className={`p3-pin${isOpen ? " p3-pin--open" : ""}${now.on ? " p3-pin--on" : ""}${view === "light" ? "" : " p3-pin--gone"}`} key={pin.key} ref={(node) => { if (node) pinNodes.current.set(pin.key, node); else pinNodes.current.delete(pin.key); }} style={{ "--i": Math.min(i, 14), "--c": now.color } as CSSProperties}>
            <button aria-expanded={isOpen} aria-label={`${pin.entity.name}: ${now.on ? (can.dim ? `${Math.round(now.level * 100)}%` : t("stateOn")) : t("stateOff")}`} className="p3-pin__dot" {...hold(() => { if (embed) { tapEntity(hass, pin.entity, openDetails); return; } toRoom(pin.room); window.setTimeout(() => setPicked(isOpen ? null : pin.key)); }, () => openDetails(pin.entity))} type="button"><Icon name="bulb" size={isOpen ? 30 : 15} /></button>
            {isOpen && <div className="p3-arc"><svg aria-hidden="true" viewBox="0 0 200 200"><path d="M100 27a73 73 0 0 1 0 146" /></svg>
              {actions.map((item, k) => <button aria-label={item.label} className={item.icon === "power" ? "p3-arc__power" : ""} key={item.icon} onClick={item.run} style={{ "--k": k, "--a": `${(k * 180) / (actions.length - 1)}deg` } as CSSProperties} title={item.label} type="button"><Icon name={item.icon} size={17} /></button>)}
            </div>}
          </div>;
        })}
        {pins.filter((pin) => pin.kind !== "light").map((pin, i) => {
          const state = hass.states[pin.entity.entity_id];
          const on = isOn(hass, pin.entity);
          const playing = pin.kind === "media" && state?.state === "playing";
          // A door left open or an unlocked lock shows whatever the plan is showing.
          const away = view !== pin.kind && !pin.alert;
          const reading = pin.kind === "climate" ? (typeof state?.attributes.current_temperature === "number" ? `${Math.round(state.attributes.current_temperature * 10) / 10}°` : pin.entity.name)
            : pin.kind === "cover" ? `${Math.round(coverOpen(pin.entity, state) * 100)}%` : pin.kind === "media" ? (playing ? String(state?.attributes.media_title ?? pin.entity.name) : t("stateOff")) : null;
          const look = `p3-pin${reading ? " p3-pin--chip" : " p3-pin--dot"}${on ? " p3-pin--on" : ""}${playing ? " p3-pin--beat" : ""}${away ? " p3-pin--gone" : ""}${pin.alert ? " p3-pin--alert" : ""}${reading && !atHome && !embed && pin.room === room?.id && view === pin.kind ? " p3-pin--here" : ""}`;
          const press = () => {
            if (!reading) { if (pin.alert && view !== "all") openDetails(pin.entity); else tapEntity(hass, pin.entity, openDetails); return; }
            if (embed) openDetails(pin.entity); else showIn(pin.kind, pin.entity, pin.room);
          };
          return <div className={look} key={pin.key} ref={(node) => { if (node) pinNodes.current.set(pin.key, node); else pinNodes.current.delete(pin.key); }} style={{ "--i": Math.min(i, 14) } as CSSProperties}>
            <button aria-label={`${pin.entity.name}: ${reading ?? (pin.entity.domain === "binary_sensor" ? t(on ? "open" : "closed") : pin.entity.domain === "lock" ? t(state?.state === "locked" ? "lock" : "unlock") : t(on ? "stateOn" : "stateOff"))}`} className={reading ? undefined : "p3-pin__dot"} title={pin.entity.name} {...hold(press, () => openDetails(pin.entity))} type="button">
              {reading ? <><Icon name={FILTERS.find((item) => item.id === pin.kind)!.icon} size={16} /><span>{reading}</span></> : <EntityIcon entity={pin.entity} size={16} />}</button>
          </div>;
        })}
        {saved?.show_names && house.rooms.map((place) => <PinName id={place.id} key={place.id} name={place.name} nodes={pinNodes.current} />)}
        </div>}
      </div>}
      {(flat || (editing && !building)) && !sheet && <div className={`p3-flat${editing ? " p3-flat--editing" : ""}`}>
        {flat && !editing && <p className="p3-note">{p("flat")}<button onClick={() => { setFailed(""); setPlanPace(""); }} type="button">{p("retry")}</button></p>}
        {guide && both && <div className="p3-note p3-note--guide"><b>1</b><p>{h("guideRooms")}</p><button onClick={() => setSide("house")} type="button">{h("see3d")}</button></div>}
        <FloorPlan {...props} embedded floor={floor?.id} onFloor={goFloor} onOpenRoom={goRoom} />
      </div>}
      {house.rooms.length === 0 && !editing && <div className="p3-failed p3-failed--empty"><p>{t("floorplanEmpty")}</p><button onClick={props.onSettings} type="button">{t("settings")}</button></div>}
      {inviting && !slowNote && <section className="p3-invite"><div><b>{h("invite")}</b><p>{h("inviteText")}</p></div><button className="p3-invite__go" onClick={props.onToggleEdit} type="button">{h("inviteGo")}</button><button aria-label={t("close")} className="p3-invite__close" onClick={() => { remember(INVITE_KEY, "off"); setInvite(false); }} type="button"><Icon name="close" size={18} /></button></section>}
      {slowNote && !editing && !flat && <section className="p3-invite p3-invite--slow" role="status"><div><p>{q(slowNote)}</p></div>
        {slowNote === "struggling" ? <button className="p3-invite__go" onClick={() => { setSlowNote(null); setDevicePlanQuality("lite"); }} type="button">{q("useLite")}</button> : <button className="p3-invite__go" onClick={() => { setSlowNote(null); props.onSettings(); }} type="button">{q("options")}</button>}
        <button aria-label={t("close")} className="p3-invite__close" onClick={closeSlow} type="button"><Icon name="close" size={18} /></button></section>}
      {guide && building && !editor.chosen && <section className="p3-invite p3-invite--step"><b>2</b><div><p>{h("guideHouse")}</p></div><button aria-label={t("close")} className="p3-invite__close" onClick={() => setGuide(false)} type="button"><Icon name="close" size={18} /></button></section>}
  </>;
  const panelHead = (
      <div className="p3-panel__head">
        <button aria-expanded={roomMenu} className="p3-panel__room" onClick={() => setRoomMenu(!roomMenu)} type="button"><span key={atHome ? "house" : room?.id}>{atHome ? p("house") : room && name(room)}</span><Icon name="chevron" size={22} /></button>
        {building ? <button aria-label={h("undo")} className="p3-panel__gear p3-panel__undo" disabled={!canUndo} onClick={editor.undo} title={h("undo")} type="button"><Icon name="undo" size={21} /></button> : <button aria-label={t("settings")} className="p3-panel__gear" onClick={props.onSettings} type="button"><Icon name="gear" size={20} /></button>}
        {roomMenu && <div className="p3-menu">{floors.map((item) => <div key={item.id}>
          {floors.length > 1 && <p>{floorName(item.id)}</p>}
          <ul>{item.rooms.map((one, i) => { const { lights, on } = roomLights(hass, one); return <li key={one.id} style={{ "--i": i } as CSSProperties}><button aria-current={!atHome && one.id === room?.id} onClick={() => goRoom(one.id)} type="button">{name(one)}{lights.length > 0 && <small className={on.length > 0 ? "p3-lit" : undefined}>{on.length > 0 ? on.length : ""}<Icon name="bulb" size={14} /></small>}</button></li>; })}</ul>
        </div>)}
        {data.rooms.some((item) => item.id === LOOSE) && <ul><li><button aria-current={!atHome && room?.id === LOOSE} onClick={() => goRoom(LOOSE)} type="button">{t("unassigned")}</button></li></ul>}</div>}
      </div>
  );
  const builder = building && <div className="p3-panel__body" key="building"><HouseEditor change={change} covers={(part) => { const near = roomsBy(house, part); return { list: [...planCovers].sort((a, b) => Number(near.includes(b.room)) - Number(near.includes(a.room))).map((item) => ({ id: item.entity.entity_id, name: item.entity.name })), hung: dressed.filter((item) => item.part.id === part.id).map((item) => ({ id: item.cover.entity.entity_id, name: item.cover.entity.name })) }; }} editor={editor} h={h} house={house} language={language} look={tint.key} own={own} root={root.current} roomId={room?.id} scene={ready && !pictures ? scene.current as PlanScene | null : null} /></div>;
  const zoomButtons = (
        <div className="p3-zoom">{pictures && <button aria-label={q("turn")} className="p3-zoom__turn" onClick={() => { const made = scene.current; if (made && "turn" in made) made.turn(); }} title={q("turn")} type="button"><Icon name="turn" size={28} /></button>}<button aria-label={p("zoomIn")} onClick={() => scene.current?.zoom(0.8)} type="button"><Icon name="zoomIn" size={30} /></button><button aria-label={p("zoomOut")} onClick={() => scene.current?.zoom(1.25)} type="button"><Icon name="zoomOut" size={30} /></button></div>
  );

  if (embed) return <div className={`fp fp--house${!editing && !flat ? " fp--over" : ""}`}>
    <div className="fp-bar">
      {!editing && !flat && filters.length > 1 && <div aria-label={p("shows")} className="fp-shows" role="group">{filters.map((item) => <button aria-label={p(item.text)} aria-pressed={item.id === view} className={`hd-pill${item.id === view ? " hd-pill--on" : ""}`} key={item.id} onClick={() => pickFilter(item.id)} title={p(item.text)} type="button"><Icon name={item.icon} size={20} /></button>)}</div>}
      {both && <HDSegmented ariaLabel={p("editPlan")} onChange={(next) => setSide(next as "house" | "rooms")} options={[{ value: "house", label: h("tabHouse") }, { value: "rooms", label: h("tabRooms") }]} value={side} />}
      {!flat && (!editing || building) && floors.length > 1 && <HDSegmented ariaLabel={p("floor")} onChange={goFloor} options={floors.map((item) => ({ value: item.id, label: floorName(item.id) }))} value={floor?.id ?? ""} />}
    </div>
    <div className={`p3 p3--embed p3--${shape}${pictures ? " p3--lite" : ""}${building ? " p3--building" : ""}${bleed.left ? "" : " p3--beside"}`} ref={root as React.RefObject<HTMLDivElement>} style={{ "--p": `${unit || 0.8}px`, ...(flat || (editing && !building) ? {} : { "--bl": `${bleed.left}px`, "--br": `${bleed.right}px`, "--bb": `${bleed.bottom}px`, "--round": bleed.round }) } as CSSProperties}>
      <div className="p3-stage" ref={stage}>
        {drawing}
        {!flat && (!editing || building) && house.rooms.length > 0 && zoomButtons}
      </div>
      {building && <aside aria-label={room && name(room)} className="p3-panel" hidden={!room} ref={panel}>{panelHead}{builder}</aside>}
    </div>
    {modal && <EntityModal entity={modal} hass={hass} language={language} onClose={() => setModal(null)} roomName={roomName(modal)} t={t} />}
  </div>;

  return <main className={`screen p3 p3--${shape}${short ? " p3--short" : ""}${editing ? " screen--editing" : ""}${pictures ? " p3--lite" : ""}${sheet ? " p3--sheet" : ""}${guide && both && !building ? " p3--drawing" : ""}${floors.length > 1 ? " p3--floors" : ""}`} ref={root} style={{ "--p": `${unit || 0.8}px` } as CSSProperties}>
    <div className="p3-stage" ref={stage}>
      {drawing}

      <i className="p3-shade" />
      <header className="p3-hello" ref={hello}>
        {/* The clock, or the day when the clock is off in Settings → Home. */}
        <div className="p3-clock"><h1>{config.home.show_clock ? time : today}</h1>{shape !== "phone" && <AgendaButtons config={config} hass={hass} language={language} t={t} />}</div>
        <div className="p3-tools">
          {/* On a phone the people take the place beside the clock. */}
          {shape === "phone" && !editing && <AgendaButtons config={config} hass={hass} language={language} t={t} />}
          {!corner && !inviting && editButton}{sides}
          {(!editing || building) && floors.length > 1 && <div aria-label={p("floor")} className="p3-floors" role="group">{floors.map((item) => <button aria-pressed={item.id === floor?.id} key={item.id} onClick={() => goFloor(item.id)} type="button">{floorName(item.id)}</button>)}</div>}
          {!editing && !(inviting && shape === "phone") && config.visibility.home_cards.status && <HomeStatus config={config} data={data} hass={hass} t={t} />}
        </div>
        {shape === "phone" && !editing && <HeaderNotices config={config} hass={hass} language={language} t={t} />}
      </header>
      <div className="p3-sky"><ContextHeader config={config} hass={hass} language={language} notices={shape !== "phone"} onSettings={props.onSettings} part="status" t={t} />{config.home.show_clock && <><i /><b>{today}</b></>}</div>
      {!flat && (!editing || building) && house.rooms.length > 0 && <>
        <div className="p3-corner"><button aria-label={p("house")} className="p3-mini" onClick={showHouse} type="button"><svg viewBox={`${bounds.x - 0.6} ${bounds.z - 0.6} ${bounds.w + 1.2} ${bounds.d + 1.2}`}>
          {house.rooms.flatMap((place) => place.floor.map((part, i) => <rect className={!atHome && place.id === room?.id ? "p3-on" : ""} height={part.d} key={`${place.id}${i}`} width={part.w} x={part.x} y={part.z} />))}
          {house.walls.filter((wall) => !wall.door).map((wall, i) => <line key={i} x1={wall.x1} x2={wall.x2} y1={wall.z1} y2={wall.z2} />)}
          <g ref={eye}><path d="M0 0 L-1.500 -3 A3.350 3.350 0 0 1 1.500 -3z" /><circle r=".3" /></g>
        </svg></button>{corner && !inviting && editButton}</div>
        {zoomButtons}
      </>}
    </div>

    <aside aria-label={atHome ? p("house") : room && name(room)} className="p3-panel" hidden={!room} ref={panel}>
      {panelHead}
      {atHome && <HouseLine p={p} props={props} />}
      {room && !building && !atHome && <RoomLine hass={hass} language={language} openLamp={view === "light" ? openPin?.entity : undefined} p={p} patch={patchOf} room={room} t={t} />}
      {builder}
      {atHome && <div className="p3-panel__body" key="house"><HousePane current={view} onSecurity={links.some((link) => link.id === "security") ? () => goPage("security") : undefined} onShow={pickFilter} p={p} props={props} /></div>}
      {!building && !atHome && <div className={`p3-panel__body p3-panel__body--${view}`} key={view}>
        {view === "light" && <LightPane {...pane} control={control} />}
        {view === "climate" && <ClimatePane {...pane} {...pager("climate", domainHere("climate"))} />}
        {view === "cover" && <CoverPane {...pane} {...pager("cover", domainHere("cover"))} />}
        {view === "media" && <MediaPane {...pane} {...pager("media", domainHere("media_player"))} />}
        {view === "all" && room && <div className="p3-scroll">
          {editing && <p className="edit-hint">{t("editHint")}</p>}
          <RoomDevices className="sb-grid p3-grid" key={room.id} props={props} render={(entity) => <EntityCard entity={entity} hass={hass} language={language} onLongPress={setModal} t={t} />} room={room} sizable />
        </div>}
      </div>}
    </aside>

    {opened.current && (sheet || !still) && <section aria-hidden={!sheet} className={`p3-sheet${sheet ? "" : " p3-sheet--out"}`} key={opened.current.key}>{opened.current.body}</section>}

    <nav aria-label={p("shows")} className="p3-rail" ref={rail}>
      <button aria-expanded={pageMenu} aria-label={p("pages")} className="p3-rail__menu" onClick={() => setPageMenu(!pageMenu)} type="button"><Icon name={pageMenu ? "close" : "menu"} size={30} /></button>
      <div className={`p3-rail__list${sheet ? " p3-rail__list--none" : ""}`} style={{ "--at": Math.max(0, filters.findIndex((item) => item.id === view)) } as CSSProperties}><i className="p3-rail__mark" />
        {filters.map((item) => <button aria-label={p(item.text)} aria-pressed={!sheet && item.id === view} key={item.id} onClick={() => pickFilter(item.id)} title={p(item.text)} type="button"><Icon name={item.icon} size={28} /></button>)}
      </div>
      <div className="p3-rail__foot">
        {/* Back to the plan; already there, the view goes back to the whole house. */}
        <button aria-label={p("house")} className="p3-rail__home" onClick={showHouse} title={p("house")} type="button"><Icon name="home" size={28} /></button>
      </div>
    </nav>
    {pageMenu && <div className="p3-menu p3-menu--pages"><ul>
      {pages.map((item, i) => <li key={item.id} style={{ "--i": i } as CSSProperties}><button aria-current={item.here} onClick={() => { setPageMenu(false); item.run(); }} type="button"><span><HDIcon name={item.icon} size={18} />{item.label}</span></button></li>)}
      {onRecap && <li style={{ "--i": pages.length } as CSSProperties}><button onClick={() => { setPageMenu(false); onRecap(); }} type="button"><span><HDIcon name="star" size={18} />{recapText(language)("open", { year: defaultYear() })}</span></button></li>}
      <li style={{ "--i": pages.length } as CSSProperties}><button onClick={() => { setPageMenu(false); props.onSettings(); }} type="button"><span><HDIcon name="settings" size={18} />{t("settings")}</span></button></li>
    </ul></div>}
    {modal && <EntityModal entity={modal} hass={hass} language={language} onClose={() => setModal(null)} roomName={roomName(modal)} t={t} />}
  </main>;
}

/** The floor plan page with the house in 3D: the same place, floors and taps as the simple plan (FloorPlan). */
export function HousePlan({ embedded, onOpenRoom, ...props }: ScreenProps & { embedded?: boolean; onOpenRoom: (roomId: string) => void }) {
  const body = <Plan3DLayout {...props} activePage="home" embed links={[]} onGo={(target, id) => { if (target === "rooms" && id) onOpenRoom(id); }} page={null} roomId={null} />;
  if (embedded) return body;
  return <main className={`screen fp-screen ${props.editing ? "screen--editing" : ""}`}>
    <ContextHeader config={props.config} hass={props.hass} language={props.language} onSettings={props.onSettings} t={props.t} />
    {body}
  </main>;
}

/** Colors of light added up, each with its share. */
function mix(colors: Array<[string, number]>): string {
  const total = [0, 0, 0];
  for (const [color, share] of colors) {
    const numbers = (color.match(/[\d.]+/g) ?? []).map(Number);
    const [r, g, b] = color.startsWith("hsl") ? fromHsl(numbers[0], numbers[1] / 100, numbers[2] / 100) : numbers;
    total[0] += r * share; total[1] += g * share; total[2] += b * share;
  }
  return `rgb(${total.map(Math.round).join(",")})`;
}
function fromHsl(h: number, s: number, l: number): [number, number, number] {
  const f = (n: number) => { const k = (n + h / 30) % 12; return 255 * (l - s * Math.min(l, 1 - l) * Math.max(-1, Math.min(k - 3, 9 - k, 1))); };
  return [f(0), f(8), f(4)];
}

/** A room's name on the plan (Edit → Names); placePins keeps it over its room. */
function PinName({ id, name, nodes }: { id: string; name: string; nodes: Map<string, HTMLElement> }) {
  return <span className="p3-name" ref={(node) => { if (node) nodes.set(`::name|${id}`, node); else nodes.delete(`::name|${id}`); }}>{name}</span>;
}

/** The line under the room's name: the open lamp, the power the room uses, its temperature or its lights. */
export function RoomLine({ hass, language, openLamp, p, patch, room, t }: { hass: ScreenProps["hass"]; language?: string; openLamp?: DiscoveredEntity; p: ReturnType<typeof plan3dText>; patch: (id: string) => LampPatch | undefined; room: Room; t: ScreenProps["t"] }) {
  const line = (icon: PlanIcon, value: string, label: string) => <p className="p3-panel__power" key={label + icon}><Icon name={icon} size={26} /><span><b>{value}</b><small>{label}</small></span></p>;
  if (openLamp) {
    const state = hass.states[openLamp.entity_id];
    const now = lampNow(state, patch(openLamp.entity_id));
    return <div className="p3-lines">{line("bulb", openLamp.name, now.on ? (lampCan(state).dim ? `${Math.round(now.level * 100)}%` : t("stateOn")) : t("stateOff"))}</div>;
  }
  const watts = room.entities.filter((entity) => entity.domain === "sensor" && entity.device_class === "power" && !entity.hidden).map((entity) => {
    const state = hass.states[entity.entity_id];
    const value = Number.parseFloat(state?.state ?? "");
    const unit = String(state?.attributes.unit_of_measurement ?? "W");
    return unit === "kW" ? value * 1000 : unit === "W" ? value : Number.NaN;
  }).filter(Number.isFinite);
  const power = watts.reduce((sum, value) => sum + value, 0);
  const number = (value: number, digits: number) => new Intl.NumberFormat(language, { maximumFractionDigits: digits }).format(value);
  const { lights, on } = roomLights(hass, room);
  const temperature = roomTemperature(hass, room) ?? sensorTemperature(hass, room, language);
  return <div className="p3-lines">
    {watts.length > 0 && line("bolt", power >= 1000 ? `${number(power / 1000, 1)} kW` : `${number(power, 0)} W`, p("power"))}
    {temperature && line("heat", temperature, p("nowHere"))}
    {lights.length > 0 && !(watts.length > 0 && temperature) && line("bulb", on.length === 0 ? t("allOff") : t("roomLitOf").replace("{on}", String(on.length)).replace("{total}", String(lights.length)), p("lights"))}
  </div>;
}

function sensorTemperature(hass: ScreenProps["hass"], room: Room, language?: string): string | null {
  const sensor = room.entities.find((entity) => entity.domain === "sensor" && entity.device_class === "temperature" && !entity.hidden);
  const value = Number.parseFloat(sensor ? hass.states[sensor.entity_id]?.state ?? "" : "");
  return Number.isFinite(value) ? `${new Intl.NumberFormat(language, { maximumFractionDigits: 1 }).format(value)}°` : null;
}

/** Another screen of HomeDeck on the sheet: its title, how many devices, and its cards. */
export function SheetPage({ onOpen, page, props }: { onOpen: (entity: DiscoveredEntity) => void; page: PageRef; props: ScreenProps }) {
  const { editing, hass, language, t } = props;
  const content = usePageContent(props, page);
  return <>
    <header className="p3-sheet__head"><h2>{content.title}</h2><p>{content.count} {t("entities")}</p></header>
    {editing && <p className="edit-hint">{t("editHint")}</p>}
    {content.body({ className: "sb-grid p3-grid", open: onOpen, render: (entity) => <EntityCard entity={entity} hass={hass} language={language} onLongPress={onOpen} t={t} />, sizable: true })}
  </>;
}

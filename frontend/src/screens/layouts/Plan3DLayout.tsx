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
import { formatPower, power } from "../../components/ExtraWidgets";
import { useWeather } from "../../weather";
import { isRoomLight, roomTemperature, useMinute } from "../../personalize";
import { plan3dText } from "../../plan3d-i18n";
import { worldText } from "../../plan3d-world-i18n";
import { houseText } from "../../plan3d-house-i18n";
import { qualityText } from "../../plan3d-quality-i18n";
import { renderText } from "../../plan3d-render-i18n";
import { skyWeather } from "../../sky";
import { recapText } from "../../recap-i18n";
import { defaultYear } from "../../recap";
import { clamp, Icon, lampCan, lampNow, type LampPatch, type PlanIcon } from "../../plan3d/Controls";
import { HouseEditor, PieceTools, useHouseDraft, useHouseEditor } from "../../plan3d/Editor";
import { carCards } from "../../plan3d/car-list";
import { buildHouse, spotAt, spread } from "../../plan3d/house";
import { WHOLE } from "../../plan3d/paint";
import { HouseLine, HousePane } from "../../plan3d/HousePane";
import { dress, hangs, hangsAs, roomsBy, type PlanCover } from "../../plan3d/covers";
import { LitePlan } from "../../plan3d/lite";
import type { RenderLamp } from "../../plan3d/render/files";
import { startRender, stopRender, useRenderJob, useRendersMade } from "../../plan3d/render/job";
import { RenderPlan } from "../../plan3d/render/plan";
import { RenderCard } from "../../plan3d/render/RenderCard";
import { listRenders, floorSlug, isRaised, outsideRenderKey, renderKey, type SavedRender } from "../../plan3d/render/store";
import { MAP_CREDIT, mapsOf } from "../../plan3d/maps";
import { planIn3d } from "../../plan-view";
import { duringRender, MANY_FALLS, planFalls, planUp } from "../../planFalls";
import { ClimatePane, CoverPane, coverOpen, LightPane, MediaPane, useSend } from "../../plan3d/Panes";
import type { Drop, PlanScene } from "../../plan3d/scene";
import { betweenTints, planTint, type PlanTint } from "../../plan3d/tint";
import type { House3D, House3DRoom, Insets, LightSource } from "../../plan3d/types";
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

/** In a render, how many lamps have a light of their own. */
const MOST_LIGHTS = 24;
/** A lamp under water that says nothing about its color is white. */
const POOL = /pool|piscin|zwembad|basen|havuz/;
/** What a lamp's name gives away about where it is. */
const STRIP = /strip|\bled\b|_led|fita|tira|backlight|\btv\b|_tv|cabinet|arm[aá]rio|listwa|ruban|striscia|şerit|slinga/;
const CEILING = /ceiling|teto|techo|decke|sufit|plafo|soffitto|\btak|tavan|garage|garagem|garaje|spot|downlight/;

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
interface Bleed { left: number; top: number; right: number; bottom: number; round: string }
const NO_BLEED: Bleed = { left: 0, top: 0, right: 0, bottom: 0, round: "0" };

/** What the device keeps free at its edges, where Home Assistant leaves an empty strip beside the panel. */
function safeEdges(shell: HTMLElement) {
  const probe = document.createElement("i");
  const side = (name: string) => `var(--safe-area-inset-${name}, env(safe-area-inset-${name}, 0px))`;
  probe.style.cssText = `position:fixed;visibility:hidden;pointer-events:none;padding:${["top", "right", "bottom", "left"].map(side).join(" ")}`;
  shell.append(probe);
  const { paddingLeft, paddingRight, paddingTop } = getComputedStyle(probe);
  probe.remove();
  return { left: parseFloat(paddingLeft) || 0, top: parseFloat(paddingTop) || 0, right: parseFloat(paddingRight) || 0 };
}

/** How far the house goes past its place, to the edges of the screen (of the dark stage, in Stage): under the header,
 * the side bar and the dock, as in the 3D plan layout. Offsets leave out the opening animation, which moves everything. */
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
      const next: Bleed = {
        left: Math.max(0, from.x - to.x),
        top: Math.max(0, from.y - to.y),
        right: Math.max(0, to.x + host.offsetWidth - from.x - element.offsetWidth),
        bottom: Math.max(0, to.y + high - from.y - element.offsetHeight),
        round: inStage ? getComputedStyle(host).borderBottomRightRadius : "0",
      };
      if (!inStage) {
        // The strip a phone or tablet keeps free is part of the screen too; Home Assistant's own side bar is not.
        const box = host.getBoundingClientRect(); const safe = safeEdges(host); const same = (one: number, other: number) => other > 1 && Math.abs(one - other) < 2;
        const past = { left: same(box.left, safe.left) ? box.left : 0, right: same(document.documentElement.clientWidth - box.right, safe.right) ? safe.right : 0, top: window.scrollY < 1 && same(box.top, safe.top) ? box.top : 0 };
        next.left += past.left; next.right += past.right; next.top += past.top;
        host.toggleAttribute("data-plan-past", past.left + past.right + past.top > 0);
      }
      setBleed((now) => (JSON.stringify(now) === JSON.stringify(next) ? now : next));
    };
    measure();
    const watcher = new ResizeObserver(measure);
    watcher.observe(element);
    return () => watcher.disconnect();
  }, [root, embed]);
  useEffect(() => { const shell = root.current?.closest(".app-shell"); return () => shell?.removeAttribute("data-plan-past"); }, [root]);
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

/** The same for the other floors of the house, seen only from outside. */
function useAspects(sources: string[]) {
  const [aspects, setAspects] = useState<Record<string, number>>({});
  const key = sources.join("|");
  useEffect(() => {
    let gone = false;
    for (const src of sources) {
      const image = new Image();
      image.onload = () => { if (!gone && image.naturalWidth > 0 && image.naturalHeight > 0) setAspects((now) => ({ ...now, [src]: image.naturalWidth / image.naturalHeight / 1.5 })); };
      image.src = src;
    }
    return () => { gone = true; };
  }, [key]); // eslint-disable-line react-hooks/exhaustive-deps
  return aspects;
}

export function Plan3DLayout(props: Plan3DLayoutProps) {
  const { activePage, allRooms, config, data, editing, hass, language, embed, links, onGo, onRecap, page, roomId, t } = props;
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
  // Somebody prefers the simple plan: it takes the place of the 3D one.
  const simple = !embed && !planIn3d(config.navigation.plan_view, "plan3d");
  const flat = simple || pace === "none" || failed === "none";
  /** Times the pictures were started again because a render being made took the graphics card from them. */
  const [again, setAgain] = useState(0);
  const light = failed === "lite" || quality === "lite" || quality === "render" || (quality !== "full" && pace === "lite");
  const [busy, setBusy] = useState(false);
  const [seen, setSeen] = useState<{ side: number; shown: SavedRender | null; outside: SavedRender | null } | null>(null);
  const [slowNote, setSlowNote] = useState<"switched" | "struggling" | null>(null);
  // The change to Light is only suggested, once: whoever keeps the plan as it is isn't asked again on this device.
  const closedNotes = useRef(recall(CLOSED_KEY) ?? "");
  const tellSlow = (note: "switched" | "struggling") => { if (!duringRender() && !closedNotes.current.includes(note)) setSlowNote((now) => now ?? note); };
  const answerSlow = (lite: boolean) => {
    closedNotes.current = `${closedNotes.current} ${slowNote}`.trim();
    remember(CLOSED_KEY, closedNotes.current);
    if (lite) setDevicePlanQuality("lite"); else if (slowNote === "switched") { setPlanPace(""); setFailed(""); }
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
  const drawRooms = (rooms: Room[]) => {
    const auto = autoLayout(rooms);
    return rooms.map((item) => ({ id: item.id, name: item.name, icon: item.display_icon, covers: item.entities.filter(hangs).length, rects: [saved?.rooms[item.id] ?? auto[item.id], ...(saved?.parts?.[item.id] ?? [])].filter(Boolean) }));
  };
  const drawn = useMemo(() => drawRooms(onFloor), [floor, saved?.rooms, saved?.parts]); // eslint-disable-line react-hooks/exhaustive-deps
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
  // The garage shows the car of the vehicle card.
  const garage = useMemo(() => carCards(config.layouts), [config.layouts]);
  const drawnKey = `${aspect.toFixed(3)}${JSON.stringify([drawn, own, garage.map(({ id, vehicle }) => [id, vehicle.car, vehicle.color])])}`;
  const houses = saved?.house; const outerKey = JSON.stringify(Object.values(houses ?? {}).map((one) => one.paint?.[WHOLE]));
  const house = useMemo(() => buildHouse(drawn, aspect, own, garage, floors.map((item) => houses?.[item.id])), [drawnKey, outerKey]); // eslint-disable-line react-hooks/exhaustive-deps

  /* ---------- seen from outside ---------- */

  const w = useMemo(() => worldText(language), [language]);
  const place = config.plan3d_place;
  const renders = quality === "render" && failed !== "lite";
  const placed = Boolean(place?.on) && !flat && (!light || renders) && !editing && Boolean(hass.fetchWithAuth) && house.rooms.length > 0;
  const [inStreet, setInStreet] = useState(false);
  /** In the render the way out is there once its outside was made and is open. */
  const reachable = placed && (!light || inStreet);
  /** The floors over and under this one that somebody drew; an apartment has its own on every floor. */
  const stacked = placed && !place?.flat && floor ? floors.filter((item) => item.id === floor.id || (item.id !== NO_FLOOR && item.level >= 0 && item.rooms.some((one) => saved?.rooms[one.id]))) : [];
  const aspects = useAspects(stacked.filter((item) => item.id !== floor?.id).map((item) => saved?.images?.[item.id]?.src ?? "").filter(Boolean));
  const outsideKey = placed && place ? JSON.stringify([place.lat, place.lon, place.flat, floor?.id, Boolean(config.energy?.solar), stacked.map((item) => [item.id, item.id === floor?.id ? 0 : [drawRooms(item.rooms), saved?.house?.[item.id], aspects[saved?.images?.[item.id]?.src ?? ""]]]), own?.paint?.[WHOLE], outerKey]) : "";
  /** What is known of the building, for the view from outside. */
  const outPlace = useMemo(() => {
    if (!outsideKey || !place) return null;
    const here = stacked.findIndex((item) => item.id === floor?.id);
    const others = stacked.flatMap((item, i): Array<{ house: House3D; at: number }> => (i === here ? [] : [{ house: buildHouse(drawRooms(item.rooms), aspects[saved?.images?.[item.id]?.src ?? ""] ?? 1, saved?.house?.[item.id], garage, [own, ...floors.map((one) => houses?.[one.id])]), at: i - here }]));
    return { lat: place.lat, lon: place.lon, flat: place.flat, others, solar: Boolean(config.energy?.solar) };
  }, [outsideKey]); // eslint-disable-line react-hooks/exhaustive-deps
  const hassRef = useRef(hass);
  hassRef.current = hass;
  const [stop, setStop] = useState(1);
  const [going, setGoing] = useState<"" | "loading" | "failed">("");
  const outside = stop > 1 && reachable;
  /** The open house stands in its street: what is written over it needs some shade. */
  const around = inStreet && reachable;
  useEffect(() => { if (going !== "failed") return; const timer = window.setTimeout(() => setGoing(""), 6000); return () => window.clearTimeout(timer); }, [going]);
  const left = useRef(() => undefined as void);
  left.current = () => { setPicked(null); setRoomMenu(false); setPageMenu(false); if (open) onGo("home"); };
  const travel = (to: number) => { const made = scene.current; if (made && "travel" in made) made.travel(to); };
  const energyOf = (id?: string) => (id ? power(hass.states[id]) : null);
  const { solar, consumption, grid_import: gridIn, grid_export: gridOut, battery } = config.energy ?? {};
  const imported = energyOf(gridIn); const exported = energyOf(gridOut);
  const grid = imported == null && exported == null ? null : (imported ?? 0) - Math.max(0, exported ?? 0);
  const charge = battery ? Number.parseFloat(hass.states[battery]?.state ?? "") : Number.NaN;
  const sun = energyOf(solar);
  const flows = !reachable || place?.flat ? [] : ([
    { id: "solar", value: sun, label: t("energySolar"), color: "#ffcb57", back: false }, { id: "house", value: energyOf(consumption), label: t("energyHome"), color: "", back: false },
    { id: "battery", value: Number.isFinite(charge) ? charge : null, label: t("energyBattery"), color: "", back: false }, { id: "grid", value: grid, label: t((grid ?? 0) < 0 ? "energyExporting" : "energyImporting"), color: "#7db4ff", back: (grid ?? 0) < 0 },
  ] as const).filter((item) => item.value != null);

  // Editing has two sides: the rooms drawn flat, and the house in 3D with its doors and furniture.
  const [side, setSide] = useState<"house" | "rooms">("house");
  useEffect(() => { if (editing) setSide(Object.keys(saved?.rooms ?? {}).length > 0 ? "house" : "rooms"); }, [editing]); // eslint-disable-line react-hooks/exhaustive-deps
  // Nobody drew this floor yet: the house is made up, so it says so and helps to draw the real one.
  const undrawn = onFloor.length > 0 && !onFloor.some((item) => saved?.rooms[item.id]);
  const [invite, setInvite] = useState(() => recall(INVITE_KEY) !== "off");
  const [guide, setGuide] = useState(false);
  useEffect(() => { setGuide(editing && undrawn); }, [editing]); // eslint-disable-line react-hooks/exhaustive-deps
  const both = editing && !flat && !page && house.rooms.length > 0;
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

  // In a render each lamp has a light of its own; the closest ones of a room share it when there are too many.
  const renderLamps = useMemo(() => {
    const groups = lampSpots.map((item) => { const text = `${item.entity.entity_id} ${item.entity.name}`.toLowerCase(); const hint: RenderLamp["hint"] = STRIP.test(text) ? "strip" : CEILING.test(text) ? "ceiling" : undefined; return { source: item.entity.entity_id, room: item.room.id, x: item.x, z: item.z, hint, lamps: [item.entity.entity_id] }; });
    while (groups.length > MOST_LIGHTS) {
      let best: [number, number, number] | null = null;
      groups.forEach((a, i) => groups.forEach((b, k) => { const far = Math.hypot(a.x - b.x, a.z - b.z); if (k > i && a.room === b.room && (!best || far < best[2])) best = [i, k, far]; }));
      if (!best) break;
      const [i, k] = best as [number, number, number]; const [gone] = groups.splice(k, 1); const into = groups[i]; const all = into.lamps.length + gone.lamps.length;
      Object.assign(into, { x: (into.x * into.lamps.length + gone.x * gone.lamps.length) / all, z: (into.z * into.lamps.length + gone.z * gone.lamps.length) / all, lamps: [...into.lamps, ...gone.lamps] });
    }
    return groups;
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
  const inviting = invite && undrawn && !editing && !locked && hass.user?.is_admin !== false && !page && !cards && !flat && house.rooms.length > 0;
  /** The label of an apartment stays over its floor, not on it. */
  const tallRef = useRef(false);
  tallRef.current = Boolean(place?.flat);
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
    const marks = "marksOutside" in made ? made.marksOutside() : null;
    const put = (key: string, spot: { x: number; y: number }, show: number, align: string) => {
      const node = pinNodes.current.get(key);
      if (!node) return;
      node.style.opacity = show.toFixed(2); node.style.visibility = show > 0.02 ? "visible" : "hidden";
      if (show > 0.02) node.style.transform = `translate(${spot.x.toFixed(1)}px, ${spot.y.toFixed(1)}px) ${align}`;
    };
    const pinsBox = pinNodes.current.get("::pins");
    if (pinsBox) pinsBox.classList.toggle("p3-pins--shut", Boolean(marks?.closed));
    const none = { x: 0, y: 0 };
    put("::here", marks?.here ?? none, marks?.here.show ?? 0, tallRef.current ? "translate(-50%, -190%)" : "translate(-50%, -120%)");
    put("::globe", marks?.pin ?? none, marks?.pin.show ?? 0, "translate(-50%, -130%)");
    for (const id of ["solar", "house", "battery", "grid"] as const) {
      // On a narrow screen what is beside the house would fall out of it.
      const spot = marks?.spots[id]; const wide = canvas.current?.clientWidth ?? 0;
      put(`::flow|${id}`, spot ? { x: clamp(spot.x, 74, Math.max(74, wide - 74)), y: spot.y } : none, marks?.energy ?? 0, "translate(-50%, -50%)");
      const line = pinNodes.current.get(`::line|${id}`);
      if (!line) continue;
      line.style.opacity = (marks?.energy ?? 0).toFixed(2);
      if (marks) { const a = marks.spots[id]; const b = marks.spots.house; line.setAttribute("d", `M${a.x.toFixed(1)} ${a.y.toFixed(1)}Q${((a.x + b.x) / 2).toFixed(1)} ${(Math.min(a.y, b.y) - 24).toFixed(1)} ${b.x.toFixed(1)} ${b.y.toFixed(1)}`); }
    }
    const { x, z, az } = made.center;
    eye.current?.setAttribute("transform", `translate(${x.toFixed(2)} ${z.toFixed(2)}) rotate(${((-az * 180) / Math.PI).toFixed(1)})`);
  }, []);
  const insets = useCallback((): Insets => {
    const box = stage.current; const side = panel.current; const bar = rail.current;
    if (embed) {
      const phone = shape === "phone"; const edge = (phone ? 8 : 22) * unit;
      // In Stage there is no dock under the house: its nearest corner keeps off the edge.
      const inStage = bleed.round !== "0";
      if (outside) return { left: edge + bleed.left, top: 34 * unit + bleed.top, right: edge + bleed.right, bottom: 30 * unit + bleed.bottom };
      // While the house is changed, its panel takes one side (the bottom on a phone).
      return { left: edge + bleed.left, top: (building ? 66 : phone ? 52 : 34) * unit + bleed.top, right: edge + bleed.right + (side && !phone ? side.offsetWidth : 0), bottom: edge * (inStage ? 2.4 : 1) + bleed.bottom + (side && phone ? (root.current?.clientHeight ?? 0) - side.offsetTop : 0) };
    }
    if (!box || !side || !bar) return { left: 0, right: 0, top: 0, bottom: 0 };
    // offset sizes leave out the opening animation, which moves both.
    const left = box.offsetLeft; const top = box.offsetTop; const w = box.offsetWidth; const h = box.offsetHeight;
    const edge = unit;
    // From outside there is no panel: the whole stage is free.
    if (outside) return shape === "phone" ? { left: 8 * edge, right: 8 * edge, top: 170 * edge, bottom: 40 * edge } : { left: bar.offsetLeft + bar.offsetWidth - left + 10 * edge, right: 34 * edge, top: 40 * edge, bottom: 30 * edge };
    if (shape === "phone") return { left: 8 * edge, right: 8 * edge, top: Math.max(122 * edge, under) + (inviting || (guide && building) ? 60 * edge : 0), bottom: h - ((bar.offsetHeight > 0 ? bar : side).offsetTop - top) + 4 * edge };
    return { left: bar.offsetLeft + bar.offsetWidth - left + 26 * edge, right: w - (side.offsetLeft - left) + 14 * edge, top: (!building ? 58 : shape === "compact" ? 128 : 150) * edge, bottom: 46 * edge };
  }, [bleed, shape, short, unit, building, inviting, guide, outside, shape === "phone" ? under : 0]); // eslint-disable-line react-hooks/exhaustive-deps
  const insetsRef = useRef(insets);
  insetsRef.current = insets;
  // The house is changed in the full 3D, whatever this device normally shows.
  const pictures = light && !building;

  useEffect(() => {
    if (flat) return;
    let gone = false;
    let made: PlanScene | LitePlan | null = null;
    // Closing the page is fine; only a page that died leaves its mark.
    const tries = duringRender() ? 0 : Number(recall(TRY_KEY)) || 0;
    const calm = () => { remember(TRY_KEY, null); planUp(false); };
    if (!building) {
      const falls = planFalls(tries > 0);
      // The choice stays, but a page that keeps dying can't be used: light on this visit.
      if (!light && (tries >= MANY_FALLS || falls >= MANY_FALLS)) { calm(); setFailed("lite"); tellSlow("switched"); return; }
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
      const options = {
        bare: embed, still, tint: tintRef.current.hex, onFrame: placePins, onTap: (spot: { x: number; z: number } | null) => tapped.current(spot),
        onBusy: (now: boolean) => { if (!now) calm(); setBusy(now); },
        onGiveUp: () => { if (duringRender() && again < 40) window.setTimeout(() => { if (!gone) setAgain(again + 1); }, 8000); else setFailed("none"); },
      };
      made = renders ? new RenderPlan(canvas.current, { ...options, hass: () => hassRef.current, onSide: (side, shown, out) => setSeen({ side, shown, outside: out }), onStop: (now) => { setStop(now); if (now > 1) left.current(); }, onGoing: setGoing, onAround: setInStreet }) : new LitePlan(canvas.current, options);
      scene.current = made;
      made.setInsets(insetsRef.current());
      setBusy(true); setReady(engines.current += 1);
      return leave;
    }
    void import("../../plan3d/scene").then(({ PlanScene }) => {
      if (gone || !canvas.current) return;
      made = new PlanScene(canvas.current, {
        bare: embed, still, quality: quality === "full" ? 0 : light ? 2 : clamp(Number(planPace()) || 0, 0, 2), tint: tintRef.current.hex, onFrame: placePins, onTap: (spot, cover) => tapped.current(spot, cover),
        onQuality: (now) => { if (!duringRender()) setPlanPace(String(now)); }, onGiveUp: () => { if (duringRender()) { setFailed(light ? "none" : "lite"); return; } if (light) { setFailed("none"); return; } setFailed("lite"); setSlowNote(null); tellSlow("switched"); },
        fixed: light || quality === "full", onStruggle: () => { if (!light) tellSlow("struggling"); },
        onStop: (now) => { setStop(now); if (now > 1) left.current(); }, onGoing: setGoing, onAround: setInStreet,
        onPick: (id) => hands.current.pick(id), onDrop: (id: string, at: Drop) => hands.current.drop(id, at),
      });
      scene.current = made;
      made.setInsets(insetsRef.current());
      setReady(engines.current += 1);
    }).catch(() => { if (!gone) setFailed(light ? "none" : "lite"); });
    return leave;
  }, [again, flat, pictures, quality]); // eslint-disable-line react-hooks/exhaustive-deps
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
  useEffect(() => {
    const made = scene.current;
    if (!ready || !made || !("setWorld" in made)) return;
    if (!outsideKey || !place) { made.setWorld(null, ""); setGoing(""); return; }
    made.setWorld({ ...outPlace!, maps: mapsOf(() => hassRef.current) }, outsideKey);
  }, [ready, outsideKey]); // eslint-disable-line react-hooks/exhaustive-deps
  const { now: weather } = useWeather(hass, config);
  useEffect(() => {
    const made = scene.current;
    if (!placed || !made || !("setSky" in made)) return;
    made.setSky({ condition: weather?.condition ?? "", lit: new Set((stacked.length > 0 ? stacked.flatMap((item) => item.rooms) : onFloor).filter((item) => roomLights(hass, item).on.length > 0).map((item) => item.id)) });
  });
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

  /* ---------- the render ---------- */

  const r = useMemo(() => renderText(language), [language]);
  const job = useRenderJob(); const made = useRendersMade();
  const [saved3d, setSaved3d] = useState<SavedRender[] | null>(null);
  const [asking, setAsking] = useState(false);
  const [closed, setClosed] = useState("");
  const maker = renders && hass.user?.is_admin !== false && Boolean(hass.fetchWithAuth) && house.rooms.length > 0;
  useEffect(() => {
    if (!renders) return;
    let gone = false;
    const look = () => { if (!document.hidden) void listRenders(hassRef.current).catch(() => null).then((list) => { if (!gone) setSaved3d((now) => list ?? now ?? []); }); };
    look(); document.addEventListener("visibilitychange", look);
    return () => { gone = true; document.removeEventListener("visibilitychange", look); };
  }, [renders, made]);
  useEffect(() => { const plan = scene.current; if (ready && saved3d && plan instanceof RenderPlan) plan.setRenders(saved3d, maker); }, [ready, saved3d, maker]);
  useEffect(() => {
    const plan = scene.current;
    if (!ready || !(plan instanceof RenderPlan)) return;
    plan.setGlows(new Map(renderLamps.flatMap(({ lamps, source }): Array<[string, { color: string; level: number }]> => {
      const on = lamps.map((lamp) => { const now = lampNow(hass.states[lamp], drafts[lamp]); return now.mode === "plain" && POOL.test(lamp) ? { ...now, light: "#ffffff" } : now; }).filter((lamp) => lamp.on);
      const total = on.reduce((sum, lamp) => sum + lamp.level, 0);
      return on.length === 0 ? [] : [[source, { color: on.length === 1 ? on[0].light : mix(on.map((lamp) => [lamp.light, lamp.level / total])), level: clamp(total / lamps.length, 0.03, 1) }]];
    })));
    // Without the sun of Home Assistant, a day like any other.
    const height = Number(hass.states["sun.sun"]?.attributes.elevation ?? NaN); const now = new Date(); const sky = skyWeather(weather?.condition);
    plan.setDaylight({ elevation: Number.isFinite(height) ? height : 55 * Math.sin(((now.getHours() + now.getMinutes() / 60 - 6) / 12) * Math.PI), cloud: sky === "clear" ? 0 : sky === "partly" ? 0.35 : 1 });
  });
  const nowKey = useMemo(() => (maker ? renderKey(house, renderLamps, isRaised(outPlace)) : ""), [maker, house, renderLamps, outPlace]);
  const streetKey = useMemo(() => (maker && outPlace ? outsideRenderKey(house, renderLamps, outPlace) : ""), [maker, house, renderLamps, outPlace]);
  const state3d = !seen?.shown ? "none" as const : seen.shown.key !== nowKey ? "changed" as const : !streetKey || seen.outside?.key === streetKey ? "fresh" as const : seen.outside ? "changed" as const : "street" as const;
  const keptKey = (side: number, out: boolean) => saved3d?.find((one) => one.floor === floorSlug(floor?.id ?? "") && one.side === side && Boolean(one.out) === out)?.key;
  const all3d = [0, 1, 2, 3].every((side) => keptKey(side, false) === nowKey && (!streetKey || keptKey(side, true) === streetKey));
  const shut = `${floor?.id}|${seen?.side}|${state3d}`;
  const renderCard = maker && seen && saved3d && pictures && !editing && !flat && (job || asking || (state3d !== "fresh" && closed !== shut)) ? <RenderCard close={t("close")} floorName={job && job.floor !== floor?.id && floors.length > 1 ? floorNames[job.floor]?.name : undefined} full={all3d} job={job} language={language} onClose={() => { if (job) stopRender(); setAsking(false); setClosed(shut); }} onMake={(all) => { setAsking(false); void startRender(() => hassRef.current, floor?.id ?? "", house, renderLamps, all ? [0, 1, 2, 3].map((by) => (seen.side + by) % 4) : [seen.side], outPlace, keptKey); }} outside={Boolean(outPlace)} state={state3d} /> : null;

  /* ---------- moving around ---------- */

  const sheet = Boolean(page || cards);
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
  const showHouse = () => { if (outside) travel(1); if (!sheet && !open) scene.current?.focus(null); goHouse(); setWhole(true); };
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
    setFilter(next); setPicked(null); setCards(false); if (outside) travel(1);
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
  /** The panel holds the cards of a room: it is wider, and the house makes room for it. */
  const wide = view === "all" && !atHome && !building && shape !== "phone" && !embed;
  useEffect(() => { scene.current?.setInsets(insetsRef.current()); }, [wide]);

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
      <div className="p3-scroll">
        {(page ? <SheetPage onOpen={setModal} page={page} props={props} /> : <>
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
        {ready > 0 && !building && <div className="p3-pins" ref={hold3d(pinNodes.current, "::pins")}>{pins.filter((pin) => pin.kind === "light").map((pin, i) => {
          const now = lampNow(hass.states[pin.entity.entity_id], drafts[pin.entity.entity_id]);
          const isOpen = pin.key === picked;
          const can = lampCan(hass.states[pin.entity.entity_id]);
          return <div className={`p3-pin${isOpen ? " p3-pin--open" : ""}${now.on ? " p3-pin--on" : ""}${view === "light" ? "" : " p3-pin--gone"}`} key={pin.key} ref={(node) => { if (node) pinNodes.current.set(pin.key, node); else pinNodes.current.delete(pin.key); }} style={{ "--i": Math.min(i, 14), "--c": now.color } as CSSProperties}>
            <button aria-pressed={isOpen} aria-label={`${pin.entity.name}: ${now.on ? (can.dim ? `${Math.round(now.level * 100)}%` : t("stateOn")) : t("stateOff")}`} className="p3-pin__dot" {...hold(() => { /* With a panel beside the plan, the light opens there; without one, a tap turns it on and off. */ if (embed) { tapEntity(hass, pin.entity, openDetails); return; } toRoom(pin.room); window.setTimeout(() => setPicked(isOpen ? null : pin.key)); }, () => openDetails(pin.entity))} type="button"><Icon name="bulb" size={isOpen ? 19 : 15} /></button>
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
        {flat && !simple && !editing && <p className="p3-note">{p("flat")}<button onClick={() => { setFailed(""); setPlanPace(""); }} type="button">{p("retry")}</button></p>}
        {guide && both && <div className="p3-note p3-note--guide"><b>1</b><p>{h("guideRooms")}</p><button onClick={() => setSide("house")} type="button">{h("see3d")}</button></div>}
        <FloorPlan {...props} embedded floor={floor?.id} onFloor={goFloor} onOpenRoom={goRoom} />
      </div>}
      {house.rooms.length === 0 && !editing && <div className="p3-failed p3-failed--empty"><p>{t("floorplanEmpty")}</p><button onClick={props.onSettings} type="button">{t("settings")}</button></div>}
      {!slowNote && renderCard}
      {inviting && !slowNote && !renderCard && <section className="p3-invite"><div><b>{h("invite")}</b><p>{h("inviteText")}</p></div><button className="p3-invite__go" onClick={props.onToggleEdit} type="button">{h("inviteGo")}</button><button aria-label={t("close")} className="p3-invite__close" onClick={() => { remember(INVITE_KEY, "off"); setInvite(false); }} type="button"><Icon name="close" size={18} /></button></section>}
      {slowNote && !editing && !flat && <section className="p3-invite p3-invite--slow" role="status"><div><p>{q(slowNote)}</p>
        {/* After the 3D closed by itself the plan is in Light already: what is kept is that. */}
        <div className="p3-invite__two">{slowNote === "struggling"
          ? <><button className="p3-invite__soft" onClick={() => answerSlow(false)} type="button">{q("keep")}</button><button className="p3-invite__go" onClick={() => answerSlow(true)} type="button">{q("useLite")}</button></>
          : <><button className="p3-invite__soft" onClick={() => answerSlow(true)} type="button">{q("keep")}</button><button className="p3-invite__go" onClick={() => answerSlow(false)} type="button">{q("back")}</button></>}</div></div></section>}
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
  const builder = building && <div className="p3-panel__body" key="building"><HouseEditor cards={garage} change={change} covers={(part) => { const near = roomsBy(house, part); return { list: [...planCovers].sort((a, b) => Number(near.includes(b.room)) - Number(near.includes(a.room))).map((item) => ({ id: item.entity.entity_id, name: item.entity.name })), hung: dressed.filter((item) => item.part.id === part.id).map((item) => ({ id: item.cover.entity.entity_id, name: item.cover.entity.name })) }; }} editor={editor} h={h} house={house} language={language} look={tint.key} outside={place?.on ? (place.flat ? "flat" : "house") : undefined} own={own} root={root.current} roomId={room?.id} scene={ready && !pictures ? scene.current as PlanScene | null : null} /></div>;
  const zoomButtons = (
        <div className="p3-zoom">{maker && pictures && !job && <button aria-label={r(state3d === "fresh" ? "again" : "make")} className="p3-zoom__turn" onClick={() => setAsking(!asking)} title={r(state3d === "fresh" ? "again" : "make")} type="button"><Icon name="camera" size={28} /></button>}{pictures && !outside && <button aria-label={q("turn")} className="p3-zoom__turn" onClick={() => { const made = scene.current; if (made && "turn" in made) made.turn(); }} title={q("turn")} type="button"><Icon name="turn" size={28} /></button>}<button aria-label={p("zoomIn")} onClick={() => scene.current?.zoom(0.8)} type="button"><Icon name="zoomIn" size={30} /></button><button aria-label={p("zoomOut")} onClick={() => scene.current?.zoom(1.25)} type="button"><Icon name="zoomOut" size={30} /></button></div>
  );

  const beyond = reachable && ready > 0 && <>
        <div className="p3-marks">
          <svg aria-hidden="true">{flows.filter((item) => item.color && Math.abs(item.value ?? 0) > 5).map((item) => <path className={item.back ? "p3-flow--back" : undefined} key={item.id} ref={hold3d(pinNodes.current, `::line|${item.id}`)} stroke={item.color} style={{ opacity: 0 }} />)}</svg>
          {flows.map((item) => <span className="p3-watt" key={item.id} ref={hold3d(pinNodes.current, `::flow|${item.id}`)}>{item.id === "battery" ? `${Math.round(item.value ?? 0)}%` : formatPower(Math.abs(item.value ?? 0), language)}<small>{item.label}</small></span>)}
          <button className="p3-mark" onClick={() => travel(1)} ref={hold3d(pinNodes.current, "::here")} type="button">{w(place?.flat ? "yourFlat" : "yourHouse")}{place?.flat && <small>{place.flat.mine ? w("floorN", place.flat.mine) : w("ground")}</small>}</button>
          <button className="p3-mark p3-mark--pin" onClick={() => travel(3)} ref={hold3d(pinNodes.current, "::globe")} type="button"><i />{w(place?.flat ? "yourFlat" : "yourHouse")}</button>
        </div>
        <small className="p3-credit">{MAP_CREDIT}</small>
        {going && <p className="p3-news" role="status">{w(going === "loading" ? "bringing" : "didntCome")}</p>}
      </>;

  // The page around the house makes room for it (theme-world.ts): "in" the house alone, "out" with the street behind the header.
  const reaches = embed && !flat && (!editing || building) ? (outside || around ? "out" : "in") : null;
  useLayoutEffect(() => {
    const shell = root.current?.closest<HTMLElement>(".app-shell");
    if (!shell || !reaches) return;
    shell.dataset.plan = reaches;
    return () => { delete shell.dataset.plan; };
  }, [reaches]);

  if (embed) return <div className={`fp fp--house${!editing && !flat ? " fp--over" : ""}`}>
    <div className="fp-bar">
      {!editing && !flat && filters.length > 1 && <div aria-label={p("shows")} className="fp-shows" role="group">{filters.map((item) => <button aria-label={p(item.text)} aria-pressed={item.id === view} className={`hd-pill${item.id === view ? " hd-pill--on" : ""}`} key={item.id} onClick={() => pickFilter(item.id)} title={p(item.text)} type="button"><Icon name={item.icon} size={20} /></button>)}</div>}
      {both && <HDSegmented ariaLabel={p("editPlan")} onChange={(next) => setSide(next as "house" | "rooms")} options={[{ value: "house", label: h("tabHouse") }, { value: "rooms", label: h("tabRooms") }]} value={side} />}
      {!flat && (!editing || building) && floors.length > 1 && <HDSegmented ariaLabel={p("floor")} onChange={goFloor} options={floors.map((item) => ({ value: item.id, label: floorName(item.id) }))} value={floor?.id ?? ""} />}
    </div>
    <div className={`p3 p3--embed p3--${shape}${pictures ? " p3--lite" : ""}${building ? " p3--building" : ""}${reachable ? " p3--reach" : ""}${outside ? " p3--outside" : ""}${around ? " p3--around" : ""}`} ref={root as React.RefObject<HTMLDivElement>} style={{ "--p": `${unit || 0.8}px`, ...(flat || (editing && !building) ? {} : { "--bl": `${bleed.left}px`, "--bt": `${bleed.top}px`, "--br": `${bleed.right}px`, "--bb": `${bleed.bottom}px`, "--round": bleed.round }) } as CSSProperties}>
      <div className="p3-stage" ref={stage}>
        {drawing}
        {!flat && (!editing || building) && house.rooms.length > 0 && zoomButtons}
        {beyond}
      </div>
      {building && <aside aria-label={room && name(room)} className="p3-panel" hidden={!room} ref={panel}>{panelHead}{builder}</aside>}
    </div>
    {modal && <EntityModal entity={modal} hass={hass} language={language} onClose={() => setModal(null)} roomName={roomName(modal)} t={t} />}
  </div>;

  return <main className={`screen p3 p3--${shape}${wide ? " p3--cards" : ""}${short ? " p3--short" : ""}${editing ? " screen--editing" : ""}${pictures ? " p3--lite" : ""}${sheet ? " p3--sheet" : ""}${guide && both && !building ? " p3--drawing" : ""}${floors.length > 1 ? " p3--floors" : ""}${reachable ? " p3--reach" : ""}${outside ? " p3--outside" : ""}${around ? " p3--around" : ""}`} ref={root} style={{ "--p": `${unit || 0.8}px` } as CSSProperties}>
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
      {beyond}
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

/** Keeps a mark of the view from outside where placePins finds it. */
const hold3d = (nodes: Map<string, HTMLElement>, key: string) => (node: HTMLElement | SVGElement | null) => { if (node) nodes.set(key, node as HTMLElement); else nodes.delete(key); };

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

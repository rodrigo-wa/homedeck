import type { CSSProperties, MouseEvent, PointerEvent, ReactNode } from "react";
import { useCallback, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { AgendaButtons } from "../../components/Agenda";
import { ContextHeader, HeaderNotices } from "../../components/ContextHeader";
import { PaletteContext } from "../../components/DynamicShell";
import { EditableGrid } from "../../components/EditableGrid";
import { displayState, EntityCard, TOGGLES } from "../../components/EntityCard";
import { EntityModal } from "../../components/EntityModal";
import { EntityIcon, HDIcon, RoomIcon, type IconName } from "../../components/HDIcon";
import { useFloorNames } from "../../components/FloorPlan";
import { HomeStatus } from "../../components/HomeStatus";
import { SceneStrip } from "../../components/SceneStrip";
import { hourOptions } from "../../clock";
import { duringRender } from "../../planFalls";
import { childLocked, childLockNote, devicePlanQuality, editingLocked, motionPrefs, setStageSlow, stageSlow, useDevicePref } from "../../devicePrefs";
import { roomKey } from "../../layout";
import { conditionMet, isRoomLight, roomTemperature, useCustomize, useMinute } from "../../personalize";
import { usePlan } from "../../plan";
import { plan3dText } from "../../plan3d-i18n";
import { Dial, Icon, type LampPatch, type PlanIcon } from "../../plan3d/Controls";
import { HouseLine, HousePane } from "../../plan3d/HousePane";
import { ClimatePane, CoverPane, LightPane, MediaPane, useSend } from "../../plan3d/Panes";
import { planTint } from "../../plan3d/tint";
import { defaultYear } from "../../recap";
import { recapText } from "../../recap-i18n";
import { stageText } from "../../stage-i18n";
import type { DiscoveredEntity, Room } from "../../types/discovery";
import { useEscape } from "../../useEscape";
import { HomeGrid } from "../HomeScreen";
import { pageId, type PageRef } from "../pages";
import { entityIndex, type ScreenProps } from "../types";
import type { NavLink } from "./SidebarLayout";
import { RoomLine, SheetPage, useSizes } from "./Plan3DLayout";
import { detachSidebar, RoomDevices, useSidebarRoomList } from "./RoomDevices";
import { isOn, roomItems, roomLights, setRoomLights, tapEntity, useHold } from "./shared";

// The Stage layout (Pro): HomeDeck's own cards (or rows), by room, on the dark stage of the 3D plan, with its
// rail and its glass panel. Everything acts with one tap; the panel follows what was touched.

interface StageLayoutProps extends ScreenProps {
  activePage: string;
  roomId: string | null;
  links: NavLink[];
  onGo: (page: string, roomId?: string | null) => void;
  onRecap?: () => void;
  page: PageRef | null;
  plan?: ReactNode;
}

type Kind = "light" | "climate" | "cover" | "media";
type Filter = Kind | "all";
const DOMAIN: Record<Kind, string> = { light: "light", climate: "climate", cover: "cover", media: "media_player" };
const FILTERS: Array<{ id: Filter; icon: PlanIcon; text: "lights" | "climate" | "covers" | "media" | "all" }> = [
  { id: "all", icon: "grid", text: "all" }, { id: "light", icon: "lamp", text: "lights" }, { id: "climate", icon: "wind", text: "climate" },
  { id: "cover", icon: "blind", text: "covers" }, { id: "media", icon: "music", text: "media" },
];
const KINDS = FILTERS.slice(1) as Array<{ id: Kind; icon: PlanIcon; text: "lights" | "climate" | "covers" | "media" }>;
const kindOf = (entity?: DiscoveredEntity): Kind | null => (entity ? (Object.keys(DOMAIN) as Kind[]).find((kind) => DOMAIN[kind] === entity.domain) ?? null : null);
const SOFT = "cubic-bezier(.2,.8,.2,1)";
const LOOSE = "__unassigned__";
/** Which cards gain from being double when a line has room left. */
const STRETCH = ["climate", "media_player", "light", "cover", "vacuum", "fan", "sensor"];

const NO_FLOOR = "__none__";
const LOOK_KEY = "homedeck-stage-look";
const keep = (key: string, value: string) => { try { window.localStorage.setItem(key, value); } catch { /* lasts this visit */ } };
const recall = (key: string) => { try { return window.localStorage.getItem(key); } catch { return null; } };

interface Group { room: Room; cards: Array<{ key: string; units: number }>; /** Arranged by hand: its cards keep their sizes. */ fixed: boolean; /** Has separators: a line of its own. */ whole: boolean; least: number }
interface Place { span: number; stretch: Set<string> }

/** Rooms side by side in their order, with no holes: what is left of a line makes some of its cards double. */
function pack(groups: Group[], columns: number): Map<string, Place> {
  const places = new Map<string, Place>();
  const of = (group: Group) => places.get(group.room.id)!;
  const units = (group: Group) => Math.max(group.least, group.cards.reduce((sum, card) => sum + card.units, 0) + of(group).stretch.size);
  const rank = (key: string) => STRETCH.indexOf(key.slice("entity:".length).split(".")[0]);
  const fill = (line: Group[], left: number) => {
    const free = line.filter((group) => !group.fixed && !group.whole).flatMap((group) => group.cards.filter((card) => card.units === 1 && rank(card.key) >= 0).map((card) => ({ group, key: card.key })))
      .sort((a, b) => rank(a.key) - rank(b.key));
    for (const { group, key } of free) { if (left <= 0) break; of(group).stretch.add(key); left -= 1; }
    return left;
  };
  let line: Group[] = []; let used = 0;
  const close = () => {
    if (line.length === 0) return;
    const left = fill(line, columns - used);
    for (const group of line) of(group).span = units(group);
    of(line[line.length - 1]).span += left;
    line = []; used = 0;
  };
  for (const group of groups) {
    places.set(group.room.id, { span: columns, stretch: new Set() });
    const size = units(group);
    if (group.whole || size > columns) { close(); if (size % columns) fill([group], columns - (size % columns)); continue; }
    if (used + size > columns) close();
    line.push(group); used += size;
  }
  close();
  return places;
}

export function StageLayout(props: StageLayoutProps) {
  const { activePage, allRooms, config, data, editing, hass, language, links, onGo, onRecap, page, plan: planPage, roomId, t } = props;
  const p = useMemo(() => plan3dText(language), [language]);
  const say = useMemo(() => stageText(language), [language]);
  const { pro } = usePlan();
  const customize = useCustomize();
  const locked = useDevicePref(editingLocked) || useDevicePref(childLocked);
  const { byId, roomName } = useMemo(() => entityIndex(allRooms), [allRooms]);
  const motion = useDevicePref(motionPrefs);
  const still = !motion.ui || (typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches);
  const { palette, preset } = useContext(PaletteContext);
  const tint = useMemo(() => planTint(palette, preset === "fixed_lilac"), [palette.join(), preset]); // eslint-disable-line react-hooks/exhaustive-deps

  const root = useRef<HTMLElement>(null);
  const hello = useRef<HTMLElement>(null);
  const scroll = useRef<HTMLDivElement>(null);
  const floor = useRef<HTMLDivElement>(null);
  const plate = useRef<HTMLElement>(null);
  const { unit, shape, short } = useSizes(root);
  const phone = shape === "phone";

  // Automatic: a device that can't keep up with the entrance goes on without what costs it.
  const own = useDevicePref(devicePlanQuality);
  const asked = own || config.plan3d_quality || "auto";
  // A render is about the house only: the effects of the Stage go by themselves.
  const quality = asked === "render" ? "auto" : asked;
  const slow = useDevicePref(stageSlow);
  const lite = quality === "lite" || (quality === "auto" && slow);
  useEffect(() => {
    if (quality !== "auto" || still || slow) return;
    let last = 0; let frame = 0; const gaps: number[] = [];
    const step = (now: number) => { if (last) gaps.push(now - last); last = now; if (gaps.length < 70) frame = requestAnimationFrame(step); else if (!document.hidden && !duringRender() && gaps.sort((a, b) => a - b)[35] > 36) setStageSlow(true); };
    const timer = window.setTimeout(() => { frame = requestAnimationFrame(step); }, 300);
    return () => { window.clearTimeout(timer); cancelAnimationFrame(frame); };
  }, [quality, still]); // eslint-disable-line react-hooks/exhaustive-deps
  const lively = !still && !lite;

  const [columns, setColumns] = useState(4);
  useLayoutEffect(() => {
    const header = hello.current; const box = scroll.current;
    if (!header || !box || !unit) return;
    const measure = () => {
      root.current?.style.setProperty("--p3-under", `${Math.ceil(header.offsetTop + header.offsetHeight + unit * (phone ? 10 : 14))}px`);
      // As many as fit with the cards of Grid (20 units wide there; a hair less here keeps one more column).
      const style = getComputedStyle(box); const card = (parseFloat(style.scrollPaddingTop) || unit * 7.1) * 19; const gap = unit * 13;
      setColumns(Math.max(2, Math.floor((box.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight) + gap) / (card + gap))));
    };
    measure();
    const watcher = new ResizeObserver(measure);
    watcher.observe(header); watcher.observe(box);
    return () => watcher.disconnect();
  }, [unit, shape, short, phone]);
  useLayoutEffect(() => { for (const [name, value] of Object.entries(tint.vars)) root.current?.style.setProperty(name, value); }, [tint]);

  /* ---------- what is on the stage ---------- */

  const [chosenFilter, setFilter] = useState<Filter>("all");
  const filter: Filter = editing ? "all" : chosenFilter;
  const [look, setLook] = useState<"cards" | "list">(() => (recall(LOOK_KEY) === "list" ? "list" : "cards"));
  const roomList = useSidebarRoomList(props);
  const rooms = roomList.rooms;
  const floorNames = useFloorNames(hass);
  const floors = useMemo(() => [...new Set(rooms.map((item) => (item.id === LOOSE ? NO_FLOOR : item.floor_id ?? NO_FLOOR)))].filter((id) => id !== NO_FLOOR).sort((a, b) => (floorNames[a]?.level ?? 500) - (floorNames[b]?.level ?? 500)), [rooms, floorNames]);
  const [floorId, setFloorId] = useState<string | null>(null);
  const level = floorId && floors.includes(floorId) ? floorId : null;
  // The room chosen for the panel is the only one on the stage; none is the whole house. A card touched in the
  // whole house takes the panel to it (the spot) and leaves the other rooms where they are.
  const [chosen, setScope] = useState<string | null>(null);
  const scope = chosen && rooms.some((item) => item.id === chosen) ? chosen : null;
  const firstRoom = rooms.find((item) => item.entities.some(isRoomLight)) ?? rooms[0];
  const [spot, setSpot] = useState<{ room: string | null; id?: string; kind?: Kind }>({ room: null });
  const alone = editing ? spot.room ?? scope ?? firstRoom?.id ?? null : scope;
  const only = filter === "all" ? undefined : (entity: DiscoveredEntity) => entity.domain === DOMAIN[filter as Kind];
  const minute = useMinute(); const now = new Date(minute || Date.now());
  const groups: Group[] = rooms.filter((item) => (alone ? item.id === alone : !level || item.floor_id === level)).map((item) => {
    const { layout, byKey, visible } = roomItems(config, item, allRooms);
    const lists = pro ? layout.lists ?? {} : {};
    const listed = new Set(Object.values(lists).filter((list) => list.hide_cards).flatMap((list) => list.entities.map((id) => `entity:${id}`)));
    const extras = pro && !only ? [lists, layout.folders ?? {}, layout.vehicles ?? {}, layout.appliances ?? {}].flatMap((cards) => Object.keys(cards)) : [];
    const own = visible.filter((key) => (!only || only(byKey.get(key)!)) && (editing || (!listed.has(key) && (!pro || conditionMet(customize?.lookup(key.slice("entity:".length))?.visible_when, hass.states, now)))));
    const strips = !only && ((config.room_scenes && item.entities.some((entity) => entity.domain === "scene")) || (config.room_sensors && item.entities.some((entity) => entity.domain === "sensor")));
    const wide = (key: string) => layout.wide.includes(key);
    return { room: item, cards: [...own, ...extras].map((key) => ({ key, units: wide(key) ? (layout.tall ?? []).includes(key) ? 4 : 2 : 1 })),
      fixed: (layout.small ?? []).length > 0 || (layout.tall ?? []).length > 0 || Object.keys(layout.cells ?? {}).length > 0,
      whole: !only && Object.keys(layout.sections ?? {}).length > 0, least: strips || [...own, ...extras].some(wide) ? 2 : 1 };
  }).filter((group) => alone || group.cards.length > 0 || group.least > 1);
  // What each room has on the stage, with the devices added to it from other rooms (or from none) in Edit mode.
  const shown = useMemo(() => new Map(rooms.map((item) => { const { byKey, visible } = roomItems(config, item, allRooms); return [item.id, visible.map((key) => byKey.get(key)!)]; })), [rooms, config, allRooms]);
  const kindsIn = (room?: Room) => KINDS.filter((kind) => room && shown.get(room.id)?.some((entity) => entity.domain === DOMAIN[kind.id]));
  // The whole house counts them too; its lights stay the ones every other screen counts.
  const houseProps = useMemo(() => ({ ...props, data: { ...data, rooms: data.rooms.map((item) => ({ ...item, entities: [...item.entities, ...(shown.get(item.id) ?? []).filter((entity) => entity.domain !== "light" && !item.entities.some((one) => one.entity_id === entity.entity_id))] })) } }), [props, data, shown]);
  const filters = FILTERS.filter((item) => item.id === "all" || rooms.some((room) => kindsIn(room).some((kind) => kind.id === item.id)));
  const places = pack(groups, columns);

  /* ---------- what the panel follows: the house, a room or a device ---------- */

  const [sheetUp, setSheetUp] = useState(false);
  const room = rooms.find((item) => item.id === spot.room) ?? null;
  const entity = room && spot.id ? byId.get(spot.id) : undefined;
  const titled = scope || editing ? room : null;
  const here = kindsIn(room ?? undefined);
  const kind: Kind | null = kindOf(entity) ?? (entity ? null : spot.kind ?? (filter !== "all" && here.some((item) => item.id === filter) ? filter : here[0]?.id ?? null));
  const [modal, setModal] = useState<DiscoveredEntity | null>(null);
  const [roomMenu, setRoomMenu] = useState(false);
  const [pageMenu, setPageMenu] = useState(false);
  const [cards, setCards] = useState(false);

  const openDetails = (target: DiscoveredEntity) => { if (target.child_lock && childLocked()) { childLockNote("blocked"); return; } setModal(target); };
  const inPanel = (target: DiscoveredEntity) => kindOf(target) !== null || TOGGLES.has(target.domain);
  /** The panel goes to the device; what the panel has no controls for keeps its own window. */
  const follow = (target: DiscoveredEntity, roomId: string) => { if (inPanel(target)) setSpot({ room: roomId, id: target.entity_id }); else setSpot({ room: scope }); };
  const bring = (target: DiscoveredEntity, roomId: string) => { follow(target, roomId); if (inPanel(target)) setSheetUp(true); else openDetails(target); };
  const goRoom = (id: string | null) => {
    setRoomMenu(false); setSpot({ room: id });
    if (editing || id === scope) return;
    remember(); setScope(id);
    const target = rooms.find((item) => item.id === id);
    if (target && level && target.floor_id !== level) setFloorId(null);
    if (target && filter !== "all" && !kindsIn(target).some((item) => item.id === filter)) setFilter("all");
  };
  // A room starts at its top; the whole house comes back where that room is.
  const left = useRef<string | null>(null);
  useLayoutEffect(() => {
    const box = scroll.current; const from = left.current; left.current = scope;
    if (!box || from === scope) return;
    box.scrollTop = 0;
    const block = from && !scope ? floor.current?.querySelector<HTMLElement>(`[data-room="${CSS.escape(from)}"]`) : null;
    if (block) box.scrollTop = Math.max(0, block.getBoundingClientRect().top - box.getBoundingClientRect().top - unit * 60);
  }, [scope]); // eslint-disable-line react-hooks/exhaustive-deps
  // A room opened from somewhere else (a link, the screensaver) is the room of the panel.
  useEffect(() => { if (activePage === "rooms" && roomId && rooms.some((item) => item.id === roomId)) { goRoom(roomId); } }, [activePage, roomId]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (editing) { setSheetUp(false); setPageMenu(false); setSpot({ room: spot.room ?? firstRoom?.id ?? null }); } else setSpot({ room: scope }); }, [editing]); // eslint-disable-line react-hooks/exhaustive-deps

  /* ---------- lamps: what is changed here shows at once ---------- */

  const [drafts, setDrafts] = useState<Record<string, LampPatch>>({});
  const settle = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(settle.current), []);
  const send = useSend(hass);
  const patchOf = (id: string) => drafts[id];
  const setLamps = (patch: LampPatch, lamps: DiscoveredEntity[]) => {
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
    const what = patch.hue != null ? "hue" : patch.kelvin != null ? "kelvin" : patch.level != null ? "level" : "on";
    send(`${what}:${ids.join()}`, (latest) => void latest.callService("light", patch.on === false ? "turn_off" : "turn_on", { entity_id: ids, ...(patch.on === false ? {} : values) }).catch(() => setDrafts({})));
  };

  /* ---------- movement ---------- */

  // Cards glide from where they were to where they go when what is shown changes.
  const before = useRef<Map<string, DOMRect> | null>(null);
  // Cards are known by their room and their place in its grid; rows move with their room.
  const things = () => [...(floor.current?.querySelectorAll<HTMLElement>(look === "cards" ? ".stg-head, .stg-cards > .hd-item" : ".stg-group") ?? [])]
    .map((node) => ({ node, key: `${node.closest<HTMLElement>("[data-room]")?.dataset.room}:${node.dataset.hdKey ?? ""}` }));
  const remember = () => { before.current = lively ? new Map(things().map(({ node, key }) => [key, node.getBoundingClientRect()])) : null; };
  const entered = useRef(false);
  useLayoutEffect(() => {
    if (!unit) return;
    const all = things();
    all.forEach(({ node }, i) => node.style.setProperty("--i", String(Math.min(i, 24))));
    const from = before.current; before.current = null;
    const first = !entered.current; entered.current = true;
    if (!lively || editing || (!from && !first)) return;
    const box = scroll.current!.getBoundingClientRect();
    let fresh = 0;
    for (const { node, key } of all) {
      const to = node.getBoundingClientRect(); const was = from?.get(key);
      if (to.top > box.bottom + 80) continue;
      if (was && was.bottom > box.top - 200) node.animate([{ transform: `translate(${was.left - to.left}px,${was.top - to.top}px)` }, { transform: "none" }], { duration: 560, easing: SOFT });
      else {
        // Each card waits its turn inside the animation itself: with a delay, Safari shows the card, hides it and shows it again.
        const out = { opacity: 0, transform: first ? "translateY(30px) scale(.95)" : "translateY(18px) scale(.94)" };
        const wait = (first ? 450 : 60) + Math.min(fresh++, 16) * (first ? 38 : 24); const length = first ? 700 : 420;
        node.animate([out, { ...out, offset: wait / (wait + length), easing: SOFT }, { opacity: 1, transform: "none" }], { duration: wait + length });
      }
    }
  }, [filter, look, level, scope, editing, columns, Boolean(unit)]); // eslint-disable-line react-hooks/exhaustive-deps
  // The card the panel is about stands out a little. The grid draws the cards, so it is marked on the page.
  useLayoutEffect(() => {
    const now = spot.id && !editing ? floor.current?.querySelector<HTMLElement>(`[data-room="${CSS.escape(spot.room ?? "")}"] [data-hd-key="${CSS.escape(`entity:${spot.id}`)}"]`) : null;
    for (const node of floor.current?.querySelectorAll("[data-here]") ?? []) if (node !== now) node.removeAttribute("data-here");
    now?.setAttribute("data-here", "");
  });

  // The light plate slides behind the room the panel is about.
  const placed = useRef(false);
  const placePlate = useCallback((jump = false) => {
    const node = plate.current; const block = spot.room && !alone ? floor.current?.querySelector<HTMLElement>(`[data-room="${CSS.escape(spot.room)}"]`) : null;
    if (!node) return;
    if (!block) { node.style.opacity = "0"; placed.current = false; return; }
    if (jump || !placed.current) { node.style.transition = "opacity .4s"; }
    node.style.transform = `translate(${block.offsetLeft}px,${block.offsetTop}px)`;
    node.style.width = `${block.offsetWidth}px`; node.style.height = `${block.offsetHeight}px`; node.style.opacity = "1";
    void node.offsetWidth; node.style.transition = ""; placed.current = true;
  }, [spot.room, alone]);
  useLayoutEffect(() => { placePlate(); }, [placePlate, filter, look, columns, level, editing]);
  useEffect(() => {
    if (!floor.current) return;
    const watcher = new ResizeObserver(() => placePlate(true));
    watcher.observe(floor.current);
    return () => watcher.disconnect();
  }, [placePlate]);

  // Light spreads over a card from the finger that turned it on.
  const bloom = (event: MouseEvent<HTMLElement>, card: HTMLElement, target: DiscoveredEntity) => {
    if (!lively || isOn(hass, target) || !(TOGGLES.has(target.domain) || target.domain === "scene") || (event.target as HTMLElement).closest("input,button")) return;
    const box = card.getBoundingClientRect();
    const light = document.createElement("i");
    light.className = "stg-bloom";
    const side = Math.hypot(box.width, box.height) * 2;
    light.style.cssText = `left:${event.clientX - box.left - side / 2}px;top:${event.clientY - box.top - side / 2}px;width:${side}px;height:${side}px`;
    const mask = document.createElement("span"); mask.className = "stg-bloom__mask"; mask.append(light);
    card.append(mask);
    light.animate([{ transform: "scale(.05)", opacity: .95 }, { transform: "scale(1)", opacity: 0 }], { duration: 760, easing: "cubic-bezier(.25,.7,.3,1)" }).finished.catch(() => undefined).finally(() => mask.remove());
  };

  /** Any tap on a card or row: it acts by itself, and the panel follows. */
  const touched = (event: MouseEvent<HTMLElement>, item: Room) => {
    if (editing) return;
    const card = (event.target as HTMLElement).closest<HTMLElement>("[data-hd-key]");
    const target = card?.dataset.hdKey?.startsWith("entity:") ? byId.get(card.dataset.hdKey.slice("entity:".length)) : undefined;
    if (!card || !target) return;
    follow(target, item.id); bloom(event, card, target);
  };

  // Many devices changing together (a scene, everything off) cross the stage as a wave.
  const lit = rooms.flatMap((item) => item.entities).filter((item) => isRoomLight(item));
  const litOn = lit.filter((item) => hass.states[item.entity_id]?.state === "on").length;
  const lastLit = useRef(litOn); const wave = useRef(0);
  if (Math.abs(lastLit.current - litOn) >= 3) wave.current = Date.now() + 1400;
  lastLit.current = litOn;
  const waving = lively && wave.current > Date.now();

  /* ---------- screens ---------- */

  const sheet = Boolean(planPage || page || cards);
  const opened = useRef<{ key: string; body: ReactNode } | null>(null);
  const [, setGone] = useState(0);
  useEffect(() => {
    if (sheet || !opened.current) return;
    const timer = window.setTimeout(() => { opened.current = null; setGone((n) => n + 1); }, 320);
    return () => window.clearTimeout(timer);
  }, [sheet]);
  const goHome = () => { setPageMenu(false); setRoomMenu(false); setCards(false); if (activePage !== "home") onGo("home"); };
  useEffect(() => { if (activePage !== "home" && activePage !== "rooms") setCards(false); }, [activePage]);
  const goPage = (target: string) => { setPageMenu(false); setCards(false); setSheetUp(false); onGo(target); };
  const pickFilter = (next: Filter) => {
    if (editing) props.onToggleEdit();
    if (next !== filter) remember();
    setFilter(next); if (sheet) goHome();
    // A room without this kind of device gives way to the whole house.
    const target = next === "all" || kindsIn(rooms.find((item) => item.id === scope)).some((item) => item.id === next) ? scope : null;
    if (target !== scope) { remember(); setScope(target); }
    setSpot({ room: target, kind: target && next !== "all" ? next : undefined });
  };
  useEscape(() => { if (pageMenu) setPageMenu(false); else if (roomMenu) setRoomMenu(false); else if (sheet) goHome(); else if (spot.room) goRoom(null); }, !modal && (pageMenu || roomMenu || sheet || Boolean(spot.room)));

  const name = (item: Room) => (item.id === LOOSE ? t("unassigned") : item.name);
  const pager = (domain: string) => {
    const list = (room && shown.get(room.id)?.filter((item) => item.domain === domain)) || [];
    return { list, index: Math.max(0, list.findIndex((item) => item.entity_id === entity?.entity_id)), onIndex: (value: number) => setSpot({ room: room!.id, id: list[value]?.entity_id }) };
  };
  const pane = { hass, language, onOpen: openDetails, p, t };
  const roomLamps = room?.entities.filter(isRoomLight) ?? [];
  const lamps = entity?.domain === "light" ? [entity] : roomLamps.length > 0 ? roomLamps : (room && shown.get(room.id)?.filter((item) => item.domain === "light")) || [];
  const hold = useHold();

  const today = new Intl.DateTimeFormat(language, { weekday: "short", month: "short", day: "numeric" }).format(now);
  const time = new Intl.DateTimeFormat(language, { ...hourOptions(), hour: "2-digit", minute: "2-digit" }).format(now);

  const head = (item: Room) => {
    const { lights, on } = roomLights(hass, item);
    const warm = roomTemperature(hass, item);
    const words = [lights.length > 0 ? (on.length === 0 ? t("roomLightsOff") : t("roomLitOf").replace("{on}", String(on.length)).replace("{total}", String(lights.length))) : "", warm ?? ""].filter(Boolean).join(" · ");
    return <header className={`stg-head${on.length > 0 ? " stg-head--lit" : ""}`}>
      <button aria-pressed={scope === item.id} className="stg-head__room" onClick={() => { if (editing || scope !== item.id) goRoom(item.id); else if (phone) { setSpot({ room: item.id }); setSheetUp(true); } else goRoom(null); }} type="button"><i><RoomIcon room={item} size={17} /></i><span><b>{name(item)}</b>{words && <small>{words}</small>}</span></button>
      {lights.length > 0 && (filter === "all" || filter === "light") && <button aria-label={`${name(item)}: ${on.length > 0 ? t("turnAllOff") : t("turnAllOn")}`} aria-pressed={on.length > 0} className={on.length > 0 ? "ls-switch ls-switch--on" : "ls-switch"} onClick={() => { setRoomLights(hass, item, on.length === 0); if (scope) setSpot({ room: scope }); }} type="button"><i /></button>}
    </header>;
  };

  const card = (item: Room) => (one: DiscoveredEntity) => <EntityCard entity={one} hass={hass} language={language} onLongPress={(target) => bring(target, item.id)} t={t} />;
  const row = (item: Room) => (one: DiscoveredEntity) => {
    const on = isOn(hass, one); const state = hass.states[one.entity_id];
    return <div className={`ls-row${on ? " ls-row--on" : ""}${!state || state.state === "unavailable" ? " ls-row--off" : ""}`} role="button" tabIndex={0} {...hold(() => tapEntity(hass, one, (target) => bring(target, item.id)), () => bring(one, item.id))}>
      <span className="ls-row__icon"><EntityIcon entity={one} size={18} /></span>
      <span className="ls-row__copy"><b>{one.name}</b>{one.domain !== "scene" && <small>{displayState(state, one, t, language)}</small>}</span>
      {editing ? <span className="ls-row__grip"><HDIcon name="grip" size={18} /></span> : TOGGLES.has(one.domain) ? <span aria-hidden="true" className={on ? "ls-switch ls-switch--on" : "ls-switch"}><i /></span> : <span className="ls-row__more"><HDIcon name="chevron" size={16} /></span>}
    </div>;
  };
  const floorButtons = floors.length > 1 && !editing && <div aria-label={p("floor")} className="p3-floors" role="group">{[null, ...floors].map((id) => <button aria-pressed={!scope && level === id} key={id ?? "all"} onClick={() => { if (id !== level || scope) { goRoom(null); remember(); setFloorId(id); } }} type="button">{id ? floorNames[id]?.name ?? t("floorplan") : say("everything")}</button>)}</div>;
  const editAs = (label: string) => !locked && <button aria-label={editing ? t("doneEditing") : label} aria-pressed={editing} className={`p3-edit${editing ? " p3-edit--on" : ""}`} onClick={props.onToggleEdit} type="button"><i><Icon name={editing ? "check" : "pencil"} size={17} /></i>{editing ? t("doneEditing") : label}</button>;
  const pages: Array<{ id: string; label: string; icon: IconName; run: () => void; here: boolean }> = [
    { id: "stage", label: p("house"), icon: "grid", run: goHome, here: !sheet },
    { id: "cards", label: p("cards"), icon: "home", run: () => { goHome(); setCards(true); }, here: cards },
    ...links.map((link) => ({ id: link.id, label: link.label, icon: link.icon, run: () => goPage(link.id), here: Boolean(page && pageId(page) === link.id) })),
  ];
  if (sheet) opened.current = { key: cards ? "cards" : page ? pageId(page) : "plan", body: <>
    <div className="p3-sheet__bar">{editAs(t("editScreen"))}<button aria-label={t("close")} className="p3-round" onClick={() => { if (planPage && editing) props.onToggleEdit(); goHome(); }} type="button"><Icon name="close" size={22} /></button></div>
    <div className={`p3-scroll${planPage ? " p3-scroll--plan" : ""}`}>{planPage ?? (page ? <SheetPage onOpen={setModal} page={page} props={props} /> : <>
      <header className="p3-sheet__head"><h2>{p("cards")}</h2></header>
      {editing && <p className="edit-hint">{t("editHint")}</p>}
      {config.visibility.home_cards.scenes && <SceneStrip props={props} />}
      <HomeGrid {...props} className="sb-grid p3-grid" onLayout={detachSidebar(props)} onOpenRoom={(id) => { goHome(); goRoom(id); }} /></>)}</div>
  </> };

  // On a phone the panel is pulled down to close it.
  const pullable = phone ? { onPointerDown: (event: PointerEvent) => {
    const from = event.clientY;
    window.addEventListener("pointerup", (up) => { if (up.clientY - from > 40) { setRoomMenu(false); setSheetUp(false); } }, { once: true });
  } } : {};

  return <main className={`screen p3 stg p3--${shape}${short ? " p3--short" : ""}${lite ? " p3--lite" : ""}${sheet ? " p3--sheet" : ""}${editing ? " screen--editing" : ""}${phone && sheetUp && !sheet ? " stg--up" : ""}${waving ? " stg--wave" : ""}`} ref={root} style={{ "--p": `${unit || 0.8}px`, "--lit": lit.length ? litOn / lit.length : 0 } as CSSProperties}>
    <div className="p3-stage">
      <i className="stg-glow" />
      <div className="stg-scroll" ref={scroll}>
        {editing && <p className="edit-hint">{say("editHint")} {t("editHint")}</p>}
        {editing && <div onClickCapture={(event) => { const key = (event.target as HTMLElement).closest("button") ? undefined : (event.target as HTMLElement).closest<HTMLElement>("[data-hd-key]")?.dataset.hdKey; if (key?.startsWith("room:")) goRoom(key.slice("room:".length)); }}>
          <EditableGrid className="stg-order" editing hiddenItems={roomList.hiddenItems} items={rooms.map((item) => ({ key: roomKey(item.id), label: name(item), node: <span className={`stg-chip${item.id === spot.room ? " stg-chip--here" : ""}`}><RoomIcon room={item} size={16} />{name(item)}</span> }))} layout={roomList.layout} onLayout={roomList.onLayout} sizable={false} t={t} />
        </div>}
        {config.visibility.home_cards.scenes && filter === "all" && !scope && <SceneStrip props={props} />}
        <div className={`stg-floor stg-floor--${look}${alone ? " stg-floor--one" : ""}`} ref={floor} style={{ "--n": columns } as CSSProperties}>
          <i className="stg-plate" ref={plate as React.RefObject<HTMLElement>} />
          {groups.map(({ room: item }) => {
            const changing = editing && item.id === spot.room;
            const shared = { only, props: changing ? props : editing ? { ...props, editing: false } : props, room: item };
            return look === "cards"
              ? <section className={`stg-room${changing ? " stg-room--edit" : ""}`} data-room={item.id} key={item.id} onClickCapture={(event) => touched(event, item)} style={{ "--span": changing ? columns : places.get(item.id)?.span ?? columns } as CSSProperties}>
                {head(item)}<RoomDevices {...shared} className="stg-cards" render={card(item)} sizable stretch={places.get(item.id)?.stretch} /></section>
              : <section className={`ls-group stg-group${changing ? " stg-room--edit" : ""}`} data-room={item.id} key={item.id} onClickCapture={(event) => touched(event, item)}>
                {head(item)}<RoomDevices {...shared} className="ls-rows" render={row(item)} /></section>;
          })}
        </div>
      </div>
      <header className="p3-hello" ref={hello}>
        <div className="p3-clock"><h1>{config.home.show_clock ? time : today}</h1>{!phone && <AgendaButtons config={config} hass={hass} language={language} t={t} />}</div>
        <div className="p3-tools stg-tools">
          <div aria-label={say("look")} className="p3-floors stg-look" role="group">{(["cards", "list"] as const).map((id) => <button aria-label={t(id === "cards" ? "viewGrid" : "viewList")} aria-pressed={look === id} key={id} onClick={() => { if (look !== id) { remember(); setLook(id); keep(LOOK_KEY, id); } }} type="button"><HDIcon name={id === "cards" ? "grid" : "list"} size={18} /></button>)}</div>
          {floorButtons}{editAs(t("editScreen"))}
          {phone && !editing && <AgendaButtons config={config} hass={hass} language={language} t={t} />}
          {!editing && config.visibility.home_cards.status && <HomeStatus config={config} data={data} hass={hass} t={t} />}
        </div>
        {phone && !editing && <HeaderNotices config={config} hass={hass} language={language} t={t} />}
      </header>
      <div className="p3-sky"><ContextHeader config={config} hass={hass} language={language} notices={!phone} onSettings={props.onSettings} part="status" t={t} />{config.home.show_clock && <><i /><b>{today}</b></>}</div>
    </div>

    <aside aria-label={titled ? name(titled) : p("house")} className="p3-panel">
      {phone && <i className="stg-pull" />}
      <div className="p3-panel__head" {...pullable}>
        <button aria-expanded={roomMenu} className="p3-panel__room" onClick={() => setRoomMenu(!roomMenu)} type="button"><span key={titled?.id ?? "house"}>{titled ? name(titled) : p("house")}</span><Icon name="chevron" size={22} /></button>
        {phone ? <button aria-label={t("close")} className="p3-panel__gear" onClick={() => setSheetUp(false)} type="button"><Icon name="close" size={20} /></button> : <button aria-label={t("settings")} className="p3-panel__gear" onClick={props.onSettings} type="button"><Icon name="gear" size={20} /></button>}
        {roomMenu && <div className="p3-menu"><ul>{!editing && <li><button aria-current={!scope} onClick={() => goRoom(null)} type="button">{p("house")}</button></li>}{rooms.map((one, i) => { const { lights, on } = roomLights(hass, one); return <li key={one.id} style={{ "--i": i } as CSSProperties}><button aria-current={one.id === titled?.id} onClick={() => goRoom(one.id)} type="button">{name(one)}{lights.length > 0 && <small className={on.length > 0 ? "p3-lit" : undefined}>{on.length > 0 ? on.length : ""}<Icon name="bulb" size={14} /></small>}</button></li>; })}</ul></div>}
      </div>
      {room ? <div className="stg-line"><RoomLine hass={hass} language={language} openLamp={entity?.domain === "light" ? entity : undefined} p={p} patch={patchOf} room={room} t={t} />
        {!titled && <button className="stg-where" onClick={() => goRoom(room.id)} type="button"><RoomIcon room={room} size={15} /><span>{name(room)}</span><HDIcon name="chevron" size={13} /></button>}
        {titled && here.length > 1 && <div className="stg-kinds" role="group">{here.map((item) => <button aria-label={p(item.text)} aria-pressed={kind === item.id} key={item.id} onClick={() => setSpot({ room: room.id, kind: item.id })} title={p(item.text)} type="button"><Icon name={item.icon} size={20} /></button>)}</div>}
      </div> : <HouseLine p={p} props={props} />}
      {!room && <div className="p3-panel__body" key="house"><HousePane current={filter} onSecurity={links.some((link) => link.id === "security") ? () => goPage("security") : undefined} onShow={pickFilter} p={p} props={houseProps} /></div>}
      {room && <div className="p3-panel__body" key={`${room.id}:${kind ?? entity?.entity_id}:${entity?.domain === "light" ? entity.entity_id : ""}`}>
        {kind === "light" && <LightPane {...pane} control={{ lamps, patch: patchOf, set: (patch, some) => setLamps(patch, some ?? lamps) }} />}
        {kind === "climate" && <ClimatePane {...pane} {...pager("climate")} />}
        {kind === "cover" && <CoverPane {...pane} {...pager("cover")} />}
        {kind === "media" && <MediaPane {...pane} {...pager("media_player")} />}
        {!kind && entity && <SwitchPane entity={entity} onOpen={openDetails} p={p} props={props} />}
        {!kind && !entity && <p className="p3-none">{p("none")}</p>}
      </div>}
    </aside>

    {opened.current && (sheet || !still) && <section aria-hidden={!sheet} className={`p3-sheet${sheet ? "" : " p3-sheet--out"}${opened.current.key === "plan" ? " p3-sheet--plan" : ""}`} key={opened.current.key}>{opened.current.body}</section>}

    <nav aria-label={p("shows")} className="p3-rail">
      <button aria-expanded={pageMenu} aria-label={p("pages")} className="p3-rail__menu" onClick={() => setPageMenu(!pageMenu)} type="button"><Icon name={pageMenu ? "close" : "menu"} size={30} /></button>
      <div className={`p3-rail__list${sheet ? " p3-rail__list--none" : ""}`} style={{ "--at": Math.max(0, filters.findIndex((item) => item.id === filter)) } as CSSProperties}><i className="p3-rail__mark" />
        {filters.map((item) => <button aria-label={p(item.text)} aria-pressed={!sheet && item.id === filter} key={item.id} onClick={() => pickFilter(item.id)} title={p(item.text)} type="button"><Icon name={item.icon} size={28} /></button>)}
      </div>
      <div className="p3-rail__foot"><button aria-label={p("house")} className="p3-rail__home" onClick={() => { if (phone && !sheet && !scope && filter === "all") setSheetUp(true);
        remember(); goHome(); setFloorId(null); setFilter("all"); goRoom(null); }} title={p("house")} type="button"><Icon name="home" size={28} /></button></div>
    </nav>
    {pageMenu && <div className="p3-menu p3-menu--pages"><ul>
      {pages.map((item, i) => <li key={item.id} style={{ "--i": i } as CSSProperties}><button aria-current={item.here} onClick={() => { setPageMenu(false); item.run(); }} type="button"><span><HDIcon name={item.icon} size={18} />{item.label}</span></button></li>)}
      {onRecap && <li style={{ "--i": pages.length } as CSSProperties}><button onClick={() => { setPageMenu(false); onRecap(); }} type="button"><span><HDIcon name="star" size={18} />{recapText(language)("open", { year: defaultYear() })}</span></button></li>}
      <li style={{ "--i": pages.length } as CSSProperties}><button onClick={() => { setPageMenu(false); props.onSettings(); }} type="button"><span><HDIcon name="settings" size={18} />{t("settings")}</span></button></li>
    </ul></div>}
    {modal && <EntityModal entity={modal} hass={hass} language={language} onClose={() => setModal(null)} roomName={roomName(modal)} t={t} />}
  </main>;
}

/** A switch, a fan, a helper: the same round button, with nothing to turn around it. */
function SwitchPane({ entity, onOpen, p, props }: { entity: DiscoveredEntity; onOpen: (entity: DiscoveredEntity) => void; p: ReturnType<typeof plan3dText>; props: ScreenProps }) {
  const { hass, language, t } = props;
  const state = hass.states[entity.entity_id];
  const on = isOn(hass, entity);
  return <div className="p3-card p3-card--tall" style={{ "--c": "#ffd48a" } as CSSProperties}>
    <div className="p3-head"><p className="p3-card__name"><b>{entity.name}</b><small>{displayState(state, entity, t, language)}</small></p><button aria-label={p("details")} className="p3-head__more" onClick={() => onOpen(entity)} type="button"><Icon name="more" size={20} /></button></div>
    <Dial kind="plain" label={entity.name} off={!on}><button aria-label={on ? t("turnOff") : t("turnOn")} aria-pressed={on} className="p3-dial__core" disabled={!state || state.state === "unavailable"} onClick={() => tapEntity(hass, entity, onOpen)} type="button"><Icon name="power" size={64} /></button></Dial>
  </div>;
}

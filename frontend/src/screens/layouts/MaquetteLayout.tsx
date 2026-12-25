import type { CSSProperties, KeyboardEvent, PointerEvent, ReactNode } from "react";
import { useContext, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { AgendaButtons } from "../../components/Agenda";
import { CardLinks } from "../../components/CardLinks";
import { ContextHeader, HeaderNotices } from "../../components/ContextHeader";
import { useWideTile } from "../../components/EditableGrid";
import { EntityCard } from "../../components/EntityCard";
import { EntityModal } from "../../components/EntityModal";
import { autoLayout } from "../../components/FloorPlan";
import { HDIcon, RoomIcon, type IconName } from "../../components/HDIcon";
import { HDSelect } from "../../components/HDSelect";
import { useHomeLights } from "../../components/HomeStatus";
import { SceneStrip } from "../../components/SceneStrip";
import { OccasionContext } from "../../components/SeasonLayer";
import { hourOptions } from "../../clock";
import { childLocked, childLockNote, devicePlanQuality, motionPrefs, planPace, roomBarHidden, useDevicePref } from "../../devicePrefs";
import { coverOn } from "../../devices";
import { useRoomPower } from "../../history";
import { homeStatusText } from "../../homeStatus";
import { arrange, getLayout, HOME_SCREEN, keyId, roomKey } from "../../layout";
import { maquetteText } from "../../maquette-i18n";
import { isRoomLight, roomTemperature, useCustomize, useMinute } from "../../personalize";
import { houseText } from "../../plan3d-house-i18n";
import { clamp, lampCan, lampNow } from "../../plan3d/Controls";
import { hangs } from "../../plan3d/covers";
import { buildHouse, ROOM_KINDS, roomKind } from "../../plan3d/house";
import type { MaquetteStage } from "../../plan3d/maquette";
import { planModel, readyModel, type MaquetteModel } from "../../plan3d/maquetteRooms";
import { modelKey, useMiniature } from "../../plan3d/maquetteShots";
import { useSend } from "../../plan3d/Panes";
import type { House3D, RoomKind } from "../../plan3d/types";
import { prismaText } from "../../prisma-i18n";
import type { HomeDeckConfig, ScreenLayout } from "../../types/config";
import type { DiscoveredEntity, Room } from "../../types/discovery";
import type { HomeAssistant } from "../../types/home-assistant";
import { useEscape } from "../../useEscape";
import { HomeGrid, useFitToScreen } from "../HomeScreen";
import { usePageContent, type PageRef } from "../pages";
import { entityIndex, type ScreenProps } from "../types";
import { detachSidebar, RoomDevices } from "./RoomDevices";
import { ACTIVE, orderedRooms } from "./shared";
import type { NavLink } from "./SidebarLayout";

// The Maquette layout (Pro): the Grid with every room as a small 3D model that stands out of its card and is lit
// like the real one. On the first screen the models are pictures taken once (plan3d/maquetteShots.ts); opening a
// room makes its model grow into the screen, where it is drawn for real and can be turned by hand.

export interface MaquetteLayoutProps extends ScreenProps {
  links: NavLink[];
  onGo: (page: string, roomId?: string | null) => void;
  page: PageRef | null;
  plan?: ReactNode;
  room?: Room;
}

export type Look = "dark" | "light" | "sun";
const LOOKS: Look[] = ["sun", "light", "dark"];
const LOOK_ICON: Record<Look, IconName> = { sun: "partly", light: "sun", dark: "moon" };
const LOOK_KEY = "homedeck-maquette-look";
const SLOW_KEY = "homedeck-maquette-still";
/** The sizes of the cards on this layout's first screen: its rooms are taller than the Grid's. Order, hidden cards and separators are Home's. */
const SIZES = "maquette";
export const LOOSE = "__unassigned__";
export const EASE = "cubic-bezier(.22,.9,.25,1)";
const read = (key: string) => { try { return window.localStorage.getItem(key); } catch { return null; } };
const write = (key: string, value: string) => { try { window.localStorage.setItem(key, value); } catch { /* lasts this visit */ } };
const recallLook = (key = LOOK_KEY): Look => { const look = read(key); return look === "dark" || look === "light" ? look : "sun"; };

/* ---------- the models ---------- */

/** Entrances the 3D plan doesn't tell from other rooms (changing it there would refurnish somebody's plan). */
const HALL = /eingang|diele|\bentr|ingresso|recibidor|\bhol\b|przedpok|wejście|entré|giriş|antre|foyer|vestib/i;

export interface RoomModel { model: MaquetteModel; name: string }

/** How wide a cell of a floor's grid is for its height, where a picture of the real plan stretches it. */
function useAspects(images: Record<string, { src: string }> | undefined): Record<string, number> {
  const [aspects, setAspects] = useState<Record<string, number>>({});
  const key = Object.entries(images ?? {}).map(([id, image]) => `${id}:${image.src.length}`).join();
  useEffect(() => {
    let gone = false;
    for (const [id, { src }] of Object.entries(images ?? {})) {
      const picture = new Image();
      picture.onload = () => { if (!gone && picture.naturalHeight > 0) setAspects((now) => ({ ...now, [id]: (picture.naturalWidth / picture.naturalHeight) * (32 / 48) })); };
      picture.src = src;
    }
    return () => { gone = true; };
  }, [key]); // eslint-disable-line react-hooks/exhaustive-deps
  return aspects;
}

/** Whether somebody furnished this room in the 3D plan. */
function furnished(config: HomeDeckConfig, room: Room): boolean {
  const plan = config.floorplan;
  return Boolean(plan?.rooms[room.id] && (plan.house?.[room.floor_id ?? "__none__"]?.pieces?.[room.id]?.length ?? 0) > 0);
}

export function useModels(config: HomeDeckConfig, rooms: Room[]): Map<string, RoomModel> {
  const plan = config.floorplan;
  const aspects = useAspects(plan?.images);
  const key = JSON.stringify([rooms.map((room) => [room.id, room.name, room.display_icon, room.floor_id, config.rooms?.[room.id]?.model]), aspects]);
  return useMemo(() => {
    const houses = new Map<string, House3D>();
    const seen: Partial<Record<RoomKind, number>> = {};
    return new Map(rooms.map((room) => {
      const floor = room.floor_id ?? "__none__";
      const own = plan?.house?.[floor];
      const chosen = config.rooms?.[room.id]?.model;
      const named = roomKind(room.name, room.display_icon);
      const natural = (own?.kinds?.[room.id] as RoomKind | undefined) ?? (named === "other" && HALL.test(room.name) ? "hall" : named);
      const kind = ROOM_KINDS.includes(chosen as RoomKind) ? chosen as RoomKind : ROOM_KINDS.includes(natural) ? natural : "other";
      const turn = seen[kind] ?? 0; seen[kind] = turn + 1;
      let model: MaquetteModel | null = null;
      if ((!chosen || chosen === "plan") && furnished(config, room)) {
        let house = houses.get(floor);
        if (!house) {
          const there = rooms.filter((item) => (item.floor_id ?? "__none__") === floor && item.id !== LOOSE);
          const auto = autoLayout(there);
          house = buildHouse(there.map((item) => ({ id: item.id, name: item.name, icon: item.display_icon, covers: item.entities.filter(hangs).length, rects: [plan!.rooms[item.id] ?? auto[item.id], ...(plan!.parts?.[item.id] ?? [])].filter(Boolean) })), aspects[floor] ?? 1, own);
          houses.set(floor, house);
        }
        model = planModel(house, room.id, kind, turn);
      }
      model ??= readyModel(kind, turn);
      return [room.id, { model, name: modelKey(model) }];
    }));
  }, [key, plan]); // eslint-disable-line react-hooks/exhaustive-deps
}

/* ---------- a miniature ---------- */

// The edge of the light moves through the room when the lamps turn on; a browser without this only fades it.
try { CSS.registerProperty({ name: "--mq-reach", syntax: "<percentage>", inherits: true, initialValue: "0%" }); } catch { /* registered already, or not supported */ }

interface Glow { level: number; color?: string; raw: string }

export function MiniatureView({ big = false, children, day, glow, id, room, still }: { big?: boolean; children?: ReactNode; day: boolean; glow: Glow; id?: string; room: RoomModel; still?: ReactNode }) {
  const shot = useMiniature(room.model, room.name, day, big);
  // A picture that was already made is simply there: only one that was waited for appears little by little.
  const [ready] = useState(Boolean(shot)); const decoding = ready ? "sync" : "async";
  const lit = glow.level > 0;
  // The light spreads from the lamp only when it changes; the mask that draws it goes away afterwards.
  const was = useRef(lit); const [, done] = useState(0); const until = useRef(0);
  if (was.current !== lit) { was.current = lit; until.current = performance.now() + 1250; }
  const spread = performance.now() < until.current;
  useEffect(() => { if (!until.current) return; const timer = window.setTimeout(() => done((count) => count + 1), 1300); return () => window.clearTimeout(timer); }, [lit]);
  const style = shot ? { "--ar": shot.shape, "--lx": `${shot.spot[0] * 100}%`, "--ly": `${shot.spot[1] * 100}%`, "--lit": lit ? 0.5 + 0.5 * glow.level : 0, "--tint": glow.color } as CSSProperties : { "--ar": 1.14 } as CSSProperties;
  return <div className="mq-well"><div className={`mq-mini${lit ? " mq-mini--lit" : ""}${spread ? " mq-mini--spread" : ""}${shot ? "" : " mq-mini--wait"}`} data-mq={id} style={style}>
    <div className="mq-turn">
      <i className="mq-shade" />
      {shot && <><img alt="" className={`mq-off${ready ? "" : " mq-off--new"}`} decoding={decoding} draggable={false} src={shot.off} />
        <span className="mq-light"><img alt="" decoding={decoding} draggable={false} src={shot.on} />{glow.color && <i style={{ WebkitMaskImage: `url(${shot.on})`, maskImage: `url(${shot.on})` }} />}</span></>}
      {!shot && still}
      {children}
    </div>
  </div></div>;
}

/** The lamps of a room, as one light. */
export function glowOf(hass: HomeAssistant, lamps: DiscoveredEntity[]): Glow {
  const lit = lamps.map((lamp) => lampNow(hass.states[lamp.entity_id])).filter((lamp) => lamp.on);
  if (lit.length === 0) return { level: 0, raw: "#ffbf7a" };
  const level = lit.reduce((sum, lamp) => sum + lamp.level, 0) / lit.length;
  // A color shows when at least half of the lamps have one: a strip behind the TV doesn't paint the whole room.
  const most = (list: typeof lit) => (list.length * 2 >= lit.length ? list[0] : undefined);
  const colored = most(lit.filter((lamp) => lamp.mode === "color" && lamp.saturation > 25));
  const cool = most(lit.filter((lamp) => lamp.mode === "temp" && lamp.kelvin > 4300));
  return { level, color: colored?.light ?? (cool ? "#dfe9ff" : undefined), raw: colored?.light ?? (cool ? "#e9efff" : "#ffbf7a") };
}

const dead = (hass: HomeAssistant, id: string) => ["unavailable", "unknown", undefined].includes(hass.states[id]?.state);
export const lampsOf = (room: Room) => room.entities.filter(isRoomLight);
const free = (list: DiscoveredEntity[]) => list.filter((entity) => !entity.confirm && !(entity.child_lock && childLocked()));

export function useRoom(hass: HomeAssistant, room: Room, t: ScreenProps["t"]) {
  const lamps = lampsOf(room); const alive = lamps.filter((lamp) => !dead(hass, lamp.entity_id));
  const on = alive.filter((lamp) => hass.states[lamp.entity_id].state === "on");
  // What was asked for shows at once; the lamps confirm it later.
  const [asked, setAsked] = useState<{ level: number; was: string } | null>(null);
  const now = on.map((lamp) => `${lamp.entity_id}${hass.states[lamp.entity_id].attributes.brightness ?? ""}`).join();
  useEffect(() => { if (asked && asked.was !== now) setAsked(null); }, [now]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (!asked) return; const timer = window.setTimeout(() => setAsked(null), 3000); return () => window.clearTimeout(timer); }, [asked]);
  const real = glowOf(hass, alive);
  const glow = asked ? { ...real, level: asked.level } : real;
  const toggle = () => {
    const able = free(alive);
    if (able.length === 0) { childLockNote("blocked"); return; }
    const off = glow.level > 0;
    setAsked({ level: off ? 0 : 1, was: now });
    void hass.callService("light", off ? "turn_off" : "turn_on", { entity_id: able.map((lamp) => lamp.entity_id) }).catch(() => setAsked(null));
  };
  const temperature = roomTemperature(hass, room);
  const active = room.entities.filter((entity) => !entity.hidden && (entity.domain === "cover" ? coverOn(entity, hass.states[entity.entity_id]?.state) : ACTIVE.has(hass.states[entity.entity_id]?.state ?? ""))).length;
  const playing = room.entities.find((entity) => entity.domain === "media_player" && hass.states[entity.entity_id]?.state === "playing");
  const line = [lamps.length === 0 ? `${active} ${t("active")}` : glow.level === 0 ? t("roomLightsOff") : on.length === 0 ? t("turnOn") : t("roomLitOf").replace("{on}", String(on.length)).replace("{total}", String(lamps.length)),
    glow.level > 0 && alive.some((lamp) => lampCan(hass.states[lamp.entity_id]).dim) ? `${Math.round(glow.level * 100)}%` : ""].filter(Boolean).join(" · ");
  return { alive, glow, lamps, line, playing, temperature, toggle, setAsked: (level: number) => setAsked({ level, was: now }) };
}

export const Switch = ({ label, off, on, run }: { label: string; off?: boolean; on: boolean; run: () => void }) => <button aria-checked={on} aria-label={label} className="mq-switch" disabled={off} onClick={run} role="switch" type="button"><i /></button>;

/* ---------- the card of a room ---------- */

function MaquetteCard({ big, day, hass, model, onOpen, room, t }: { big: boolean; day: boolean; hass: HomeAssistant; model?: RoomModel; onOpen: () => void; room: Room; t: ScreenProps["t"] }) {
  const card = useRef<HTMLElement>(null);
  const showPower = useRoomPower();
  const wide = useWideTile();
  const { alive, glow, lamps, line, playing, temperature, toggle } = useRoom(hass, room, t);
  const name = room.id === LOOSE ? t("unassigned") : room.name;
  const unavailable = room.entities.length > 0 && room.entities.every((entity) => dead(hass, entity.entity_id));
  // The model leans toward the finger.
  const lean = (event: PointerEvent<HTMLElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    card.current?.style.setProperty("--tx", (((event.clientX - box.left) / box.width) * 2 - 1).toFixed(3));
    card.current?.style.setProperty("--ty", (((event.clientY - box.top) / box.height) * 2 - 1).toFixed(3));
  };
  const rest = () => { card.current?.style.setProperty("--tx", "0"); card.current?.style.setProperty("--ty", "0"); };
  return <article className={`mq-card${glow.level > 0 ? " mq-card--lit" : ""}${big ? " mq-card--big" : ""}${unavailable ? " mq-card--gone" : ""}`} onPointerCancel={rest} onPointerDown={lean} onPointerLeave={rest} onPointerMove={(event) => { if (event.pointerType === "mouse") lean(event); }} onPointerUp={(event) => { if (event.pointerType !== "mouse") rest(); }} ref={card}>
    {model && <MiniatureView big={big} day={day} glow={glow} id={room.id} room={model} still={<span className="mq-still"><RoomIcon room={room} size={54} /></span>} />}
    <button aria-label={`${t("openRoom")} ${name}`} className="mq-card__open" onClick={onOpen} type="button" />
    {playing && <span aria-hidden="true" className="mq-eq"><i /><i /><i /></span>}
    {(wide || big) && <div className="mq-card__links"><CardLinks hass={hass} itemKey={`room:${room.id}`} t={t} /></div>}
    <div className="mq-card__foot">
      <div><strong>{name}</strong><span>{[line, temperature].filter(Boolean).join(" · ")}</span></div>
      {lamps.length > 0 && showPower && <Switch label={`${name}: ${glow.level > 0 ? t("turnAllOff") : t("turnAllOn")}`} off={alive.length === 0} on={glow.level > 0} run={toggle} />}
    </div>
  </article>;
}

/* ---------- the open room ---------- */

/** The model drawn for real over its picture, where the device can; it turns under the finger. */
function LiveModel({ day, glow, motion, onReady, room }: { day: boolean; glow: Glow; motion: boolean; onReady: (ready: boolean) => void; room: RoomModel }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const stage = useRef<MaquetteStage | null>(null);
  const hand = useRef<{ id: number; x: number; y: number } | null>(null);
  const latest = useRef({ day, glow });
  latest.current = { day, glow };
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let gone = false; let watcher: ResizeObserver | undefined;
    const giveUp = () => { write(SLOW_KEY, "1"); setReady(false); onReady(false); stage.current?.dispose(); stage.current = null; };
    // It starts once the room has grown into place, so the animation has the device for itself.
    const timer = window.setTimeout(() => void import("../../plan3d/scene").then(({ MaquetteStage }) => {
      if (gone || !canvas.current) return;
      const now = latest.current;
      try {
        stage.current = new MaquetteStage(canvas.current, room.model, { onFirst: () => undefined, onGiveUp: giveUp }, { sun: now.day ? 1 : 0, lit: now.glow.level > 0 ? 0.5 + 0.5 * now.glow.level : 0, color: now.glow.raw });
        setReady(true); onReady(true);
        watcher = new ResizeObserver(() => stage.current?.size());
        watcher.observe(canvas.current);
      } catch { giveUp(); }
    }).catch(() => undefined), motion ? 680 : 30);
    return () => { gone = true; window.clearTimeout(timer); watcher?.disconnect(); stage.current?.dispose(); stage.current = null; onReady(false); };
  }, [room.name]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { stage.current?.light(day ? 1 : 0, glow.level > 0 ? 0.5 + 0.5 * glow.level : 0, glow.raw); }, [day, glow.level, glow.raw, ready]);

  const move = (event: PointerEvent<HTMLCanvasElement>) => {
    const g = hand.current;
    if (!g || g.id !== event.pointerId) return;
    const size = event.currentTarget.clientWidth || 1;
    stage.current?.turn({ az: ((g.x - event.clientX) / size) * 1.9, pitch: ((event.clientY - g.y) / size) * 1.1 });
  };
  const up = () => { if (hand.current) { hand.current = null; stage.current?.turn(null); } };
  return <canvas aria-hidden="true" className={ready ? "mq-live mq-live--on" : "mq-live"} onPointerCancel={up} onPointerDown={(event) => { if (event.button !== 0) return; hand.current = { id: event.pointerId, x: event.clientX, y: event.clientY }; try { event.currentTarget.setPointerCapture(event.pointerId); } catch { /* works without */ } }} onPointerMove={move} onPointerUp={up} ref={canvas} />;
}

/** All the lamps of the room together: they keep their proportions. */
export function useDim(hass: HomeAssistant, label: string, lamps: DiscoveredEntity[], level: number, onLevel: (level: number) => void) {
  const send = useSend(hass);
  const [draft, setDraft] = useState<number | null>(null);
  const start = useRef<Array<{ id: string; on: boolean; level: number; dim: boolean }>>([]);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const begin = () => { window.clearTimeout(timer.current); start.current = free(lamps).map((lamp) => { const state = hass.states[lamp.entity_id]; const now = lampNow(state); return { id: lamp.entity_id, on: now.on, level: now.level, dim: lampCan(state).dim }; }); };
  const set = (value: number, done: boolean) => {
    const all = start.current;
    if (all.length === 0) { if (done) childLockNote("blocked"); return; }
    setDraft(value); onLevel(value);
    if (done) { window.clearTimeout(timer.current); timer.current = window.setTimeout(() => setDraft(null), 2500); }
    if (!done && all.length > 3) return; // Many lamps at once would flood the network while dragging.
    const lit = all.filter((lamp) => lamp.on); const mean = lit.reduce((sum, lamp) => sum + lamp.level, 0) / (lit.length || 1);
    const groups = new Map<number | "on" | "off", string[]>();
    for (const lamp of all) {
      if (value > 0.02 && lit.length > 0 && !lamp.on) continue;
      const next = lit.length === 0 ? value : value <= mean ? (lamp.level * value) / mean : lamp.level + ((1 - lamp.level) * (value - mean)) / (1 - mean || 1);
      const what = value <= 0.02 ? "off" : lamp.dim ? Math.max(1, Math.round(next * 100)) : "on";
      groups.set(what, [...(groups.get(what) ?? []), lamp.id]);
    }
    send(`room:${label}`, (latest) => { for (const [what, ids] of groups) void latest.callService("light", what === "off" ? "turn_off" : "turn_on", { entity_id: ids, ...(typeof what === "number" ? { brightness_pct: what } : {}) }).catch(() => undefined); });
  };
  return { begin, set, shown: draft ?? level };
}

export function Dimmer({ hass, label, lamps, level, onLevel, upright = false }: { hass: HomeAssistant; label: string; lamps: DiscoveredEntity[]; level: number; onLevel: (level: number) => void; /** A column, filled from below. */ upright?: boolean }) {
  const { begin, set, shown } = useDim(hass, label, lamps, level, onLevel);
  const at = (event: PointerEvent<HTMLElement>) => { const box = event.currentTarget.getBoundingClientRect(); return upright ? clamp(1 - (event.clientY - box.top) / box.height) : clamp((event.clientX - box.left) / box.width); };
  const held = useRef(false);
  const key = (event: KeyboardEvent) => { const by = { ArrowRight: 0.05, ArrowUp: 0.05, ArrowLeft: -0.05, ArrowDown: -0.05 }[event.key]; if (by) { event.preventDefault(); begin(); set(clamp(shown + by), true); } };
  return <div aria-label={label} aria-valuemax={100} aria-valuemin={0} aria-valuenow={Math.round(shown * 100)} aria-orientation={upright ? "vertical" : undefined} className={upright ? "mq-dim mq-dim--up" : "mq-dim"} onKeyDown={key}
    onPointerCancel={() => { held.current = false; }} onPointerDown={(event) => { if (event.button !== 0) return; held.current = true; try { event.currentTarget.setPointerCapture(event.pointerId); } catch { /* works without */ } begin(); set(at(event), false); }}
    onPointerMove={(event) => { if (held.current) set(at(event), false); }} onPointerUp={(event) => { if (held.current) { held.current = false; set(at(event), true); } }} role="slider" style={{ "--v": shown } as CSSProperties} tabIndex={0}>
    <i /><HDIcon name="light" size={20} /><b>{Math.round(shown * 100)}%</b></div>;
}

export function RoomView({ day, model, models, motion, onLeave, onOpen, props, room, rooms, stageRef, top }: { day: boolean; model?: RoomModel; models: Map<string, RoomModel>; motion: boolean; onLeave: (id: string, box: DOMRect, stage: DOMRect) => void; onOpen: (entity: DiscoveredEntity) => void; props: MaquetteLayoutProps; room: Room; rooms: Room[]; stageRef: React.RefObject<HTMLDivElement | null>; top: (title: ReactNode, sub?: ReactNode) => ReactNode }) {
  const { config, editing, hass, language, onGo, t } = props;
  const say = maquetteText(language); const words = houseText(language);
  const customize = useCustomize();
  const { alive, glow, line, setAsked, temperature, toggle, lamps } = useRoom(hass, room, t);
  const [live, setLive] = useState(false);
  const barHidden = useDevicePref(roomBarHidden);
  const strip = useRef<HTMLDivElement>(null);
  useEffect(() => { const chosen = strip.current?.querySelector<HTMLElement>("[aria-current=true]"); if (chosen && strip.current) strip.current.scrollTo({ left: chosen.offsetLeft - strip.current.clientWidth / 2 + chosen.offsetWidth / 2, behavior: motion ? "smooth" : "auto" }); }, [room.id]); // eslint-disable-line react-hooks/exhaustive-deps
  // Where its model is right before the room closes; from here the screen is still there to be measured.
  const leave = useRef(onLeave); leave.current = onLeave;
  const id = useRef(room.id); id.current = room.id;
  useLayoutEffect(() => () => { const element = stageRef.current?.querySelector(".mq-mini"); if (element) leave.current(id.current, element.getBoundingClientRect(), stageRef.current!.getBoundingClientRect()); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const canLive = read(SLOW_KEY) !== "1" && !["lite", "none"].includes(planPace()) && (devicePlanQuality() || config.plan3d_quality) !== "lite";
  const chosen = config.rooms?.[room.id]?.model ?? "";
  const dims = alive.some((lamp) => lampCan(hass.states[lamp.entity_id]).dim);
  const name = room.id === LOOSE ? t("unassigned") : room.name;
  return <>
    {top(name, [line, temperature].filter(Boolean).join(" · "))}
    <div className="mq-room">
      <section className="mq-room__side">
        <div className={`mq-stage${live ? " mq-stage--live" : ""}${glow.level > 0 ? " mq-stage--lit" : ""}`} ref={stageRef}>
          {model && <MiniatureView big day={day} glow={glow} key={model.name} room={model} still={<span className="mq-still"><RoomIcon room={room} size={90} /></span>}>
            {canLive && <LiveModel day={day} glow={glow} key={model.name} motion={motion} onReady={setLive} room={model} />}
          </MiniatureView>}
        </div>
        {editing
          ? room.id !== LOOSE && customize && <div className="mq-model"><label><b>{say("miniature")}</b><HDSelect ariaLabel={say("miniature")} onChange={(next) => customize.setRoom(room.id, { model: next })} options={[{ label: say("auto"), value: "" }, ...(furnished(config, room) ? [{ label: say("plan"), value: "plan" }] : []), ...ROOM_KINDS.map((kind) => ({ label: words(`k_${kind}` as Parameters<typeof words>[0]), value: kind }))]} value={chosen} /></label><p>{say("modelNote")}</p></div>
          : lamps.length > 0 && <div className="mq-power">{dims && <Dimmer hass={hass} key={room.id} label={say("brightness")} lamps={alive} level={glow.level} onLevel={setAsked} />}<Switch label={`${name}: ${glow.level > 0 ? t("turnAllOff") : t("turnAllOn")}`} off={alive.length === 0} on={glow.level > 0} run={toggle} /></div>}
        {!barHidden && rooms.length > 1 && <div aria-label={t("roomsNavigation")} className="mq-strip" ref={strip} role="group">
          {rooms.map((item) => <button aria-current={item.id === room.id} key={item.id} onClick={() => onGo("rooms", item.id)} type="button">{models.has(item.id) && <MiniatureView day={day} glow={glowOf(hass, lampsOf(item))} room={models.get(item.id)!} still={<RoomIcon room={item} size={24} />} />}<span>{item.id === LOOSE ? t("unassigned") : item.name}</span></button>)}
        </div>}
      </section>
      <section className="mq-room__main" key={room.id}>
        {editing && <p className="edit-hint">{t("editHint")}</p>}
        <RoomDevices className="sb-grid mq-grid" props={props} render={(entity) => <EntityCard entity={entity} hass={hass} language={language} onLongPress={onOpen} t={t} />} room={room} sizable />
      </section>
    </div>
  </>;
}

/* ---------- the layout ---------- */

const SIZE_KEYS = ["wide", "tall", "small", "cells"] as const;
export const isRoomKey = (key: string) => key.startsWith("room:");

/** Home as this layout shows it, with sizes of its own: until they are chosen, the first room is the large one. */
export function sizedHome(config: HomeDeckConfig, rooms: Room[], screen = SIZES): ScreenLayout {
  const home = getLayout(config, HOME_SCREEN);
  const own = config.layouts?.[screen];
  if (own) return { ...home, wide: own.wide, tall: own.tall, small: own.small, cells: own.cells };
  const first = arrange(rooms.map((room) => roomKey(room.id)), home).visible.find((key) => keyId(key) !== LOOSE);
  const others = (list?: string[]) => (list ?? []).filter((key) => !isRoomKey(key));
  return { ...home, wide: [...others(home.wide), ...(first ? [first] : [])], tall: [...others(home.tall), ...(first ? [first] : [])], small: others(home.small) };
}

/** Home with sizes of its own, kept on their own screen; the order, the hidden cards and the separators stay Home's. */
export function withOwnSizes(props: ScreenProps, screen: string, sized: ScreenLayout): ScreenProps {
  const { config } = props;
  return {
    ...props,
    config: { ...config, layouts: { ...config.layouts, [HOME_SCREEN]: sized } },
    onLayout: (target, next) => {
      if (target !== HOME_SCREEN) { props.onLayout(target, next); return; }
      const saved = getLayout(config, HOME_SCREEN);
      const { cells: _c, small: _s, tall: _t, wide: _w, ...rest } = next;
      if (JSON.stringify(SIZE_KEYS.map((key) => next[key] ?? null)) !== JSON.stringify(SIZE_KEYS.map((key) => sized[key] ?? null)) || config.layouts?.[screen]) props.onLayout(screen, { order: [], hidden: [], wide: next.wide, tall: next.tall ?? [], ...(next.small ? { small: next.small } : {}), ...(next.cells ? { cells: next.cells } : {}) });
      detachSidebar(props)(HOME_SCREEN, { ...rest, wide: saved.wide, ...(saved.tall ? { tall: saved.tall } : {}), ...(saved.small ? { small: saved.small } : {}), ...(saved.cells ? { cells: saved.cells } : {}) });
    },
  };
}

/** What the top of the Maquette, Showcase, Horizon and Minimalist layouts share: the look (dark, light or by the sun), the clock, the
 * people and the buttons on the first screen, and the title with its way back on the others. */
export function useMaquetteTop(props: MaquetteLayoutProps, screen: React.RefObject<HTMLElement | null>, /** A layout that keeps its own choice of look. */ own?: string, /** Its cards are dark at any hour, and only its background follows the look. */ dark = Boolean(own)) {
  const { config, data, editing, hass, language, onGo, plan, t } = props;
  const look_ = prismaText(language);
  const occasion = useContext(OccasionContext);
  const [look, setLook] = useState<Look>(() => recallLook(own));
  const day = !dark && (look === "light" || (look === "sun" && hass.states["sun.sun"]?.state === "above_horizon"));
  const minute = useMinute(); const now = new Date(minute || Date.now());
  const lights = useHomeLights(config, data, hass);
  // The dock and the Edit button are outside this screen: they follow its look through the shell.
  useLayoutEffect(() => {
    const shell = screen.current?.closest<HTMLElement>(".app-shell");
    if (!shell) return;
    shell.dataset.mq = day ? "day" : "night";
    return () => { delete shell.dataset.mq; };
  }, [day]);
  const today = new Intl.DateTimeFormat(language, { weekday: "long", day: "numeric", month: "long" }).format(now);
  const time = new Intl.DateTimeFormat(language, { ...hourOptions(), hour: "2-digit", minute: "2-digit" }).format(now);
  const nextLook = LOOKS[(LOOKS.indexOf(look) + 1) % LOOKS.length];
  const status = <div className="mq-status">
    <AgendaButtons config={config} hass={hass} language={language} t={t} />
    <button aria-label={`${look_("look")}: ${look_(look)}`} className="round-action mq-look" key={look} onClick={() => { setLook(nextLook); write(own ?? LOOK_KEY, nextLook); }} title={`${look_("look")}: ${look_(look)}`} type="button"><HDIcon name={LOOK_ICON[look]} size={19} /></button>
    <ContextHeader config={config} hass={hass} language={language} notices={false} onSettings={props.onSettings} part="status" t={t} />
  </div>;
  const top = (title: ReactNode, sub?: ReactNode) => <header className="mq-head mq-head--in">
    <button aria-label={t("back")} className="mq-back" onClick={() => { if (editing && plan) props.onToggleEdit(); onGo("home"); }} type="button"><HDIcon name="chevron" size={22} /></button>
    <div className="mq-title"><h1>{title}</h1>{sub && <span>{sub}</span>}</div>{status}</header>;

  const cards = config.visibility.home_cards;
  const actions = cards.status && !editing && lights.ids.length > 0 ? <>
    {config.global_actions.lights_on && <button className="mq-pill" disabled={lights.busy || lights.on === lights.total} onClick={() => void lights.set("turn_on")} type="button"><HDIcon name="light" size={18} />{t("turnAllOn")}</button>}
    {config.global_actions.lights_off && <button className="mq-pill" disabled={lights.busy || lights.on === 0} onClick={() => void lights.set("turn_off")} type="button"><HDIcon name="power" size={18} />{t("turnAllOff")}</button>}
  </> : null;
  const hello = <><header className="mq-head">
      <h1>{config.home.show_clock ? time : today}</h1>
      <p className="mq-say">{cards.status && <b>{homeStatusText(config, hass, lights.on, t)}</b>}{config.home.show_clock && <span>{today}</span>}{occasion && <em className="hd-season-badge">{occasion.badge}</em>}</p>
      {status}
    </header>
    {!editing && <div className="mq-notices"><HeaderNotices config={config} hass={hass} language={language} t={t} /></div>}</>;
  const row = (cards.scenes || actions) && <div className="mq-row">{cards.scenes && <div className="mq-scenes"><SceneStrip props={props} /></div>}{actions}</div>;
  return { day, hello, look, now, occasion, row, status, time, today, text: cards.status ? homeStatusText(config, hass, lights.on, t) : "", top };
}

export function MaquetteLayout(props: MaquetteLayoutProps) {
  const { allRooms, config, data, editing, hass, language, links, onGo, page, plan, room, t } = props;
  const motion = useDevicePref(motionPrefs).ui && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const { roomName } = useMemo(() => entityIndex(allRooms), [allRooms]);
  const [modal, setModal] = useState<DiscoveredEntity | null>(null);
  const screen = useRef<HTMLElement>(null);
  const { day, hello, row, top } = useMaquetteTop(props, screen);
  const models = useModels(config, data.rooms);
  const rooms = useMemo(() => orderedRooms(config, data.rooms), [config, data.rooms]);
  const stage = useRef<HTMLDivElement>(null);

  const openDetails = (entity: DiscoveredEntity) => { if (entity.child_lock && childLocked()) { childLockNote("blocked"); return; } setModal(entity); };
  const home = !room && !page && !plan;
  useEscape(() => onGo("home"), !modal && !home && !editing);

  /* ---------- a room grows out of its card, and goes back to it ---------- */
  const from = useRef<{ id: string; box: DOMRect } | null>(null);
  const seen = useRef<string | null>(null);
  const mini = (root: ParentNode | null | undefined, id?: string) => root?.querySelector<HTMLElement>(id ? `[data-mq="${CSS.escape(id)}"]` : ".mq-mini");
  const openRoom = (id: string) => { const element = mini(screen.current, id); from.current = element ? { id, box: element.getBoundingClientRect() } : null; onGo("rooms", id); };
  const fly = (element: HTMLElement, box: DOMRect) => {
    const here = element.getBoundingClientRect();
    if (!here.width || !box.width) return;
    const lift = element.closest<HTMLElement>(".hd-item, .mq-room__side");
    lift?.classList.add("mq-fly");
    if (lift) lift.dataset.flown = ""; // It came in its own way: the entrance of the other cards is not for it.
    const run = element.animate([{ transform: `translate(${box.left + box.width / 2 - here.left - here.width / 2}px, ${box.top + box.height / 2 - here.top - here.height / 2}px) scale(${box.width / here.width})` }, { transform: "none" }], { duration: 640, easing: EASE });
    run.onfinish = run.oncancel = () => lift?.classList.remove("mq-fly");
  };
  useLayoutEffect(() => {
    const before = seen.current; seen.current = room?.id ?? null;
    if (room) {
      const start = from.current; from.current = null;
      const element = mini(stage.current);
      if (motion && element && start?.id === room.id) fly(element, start.box);
      else if (motion && element && before) element.animate([{ transform: "translateY(4%) scale(.9)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 460, easing: EASE });
      return;
    }
    const back = from.current; from.current = null;
    if (back && home && motion) { const element = mini(screen.current, back.id); if (element) fly(element, back.box); }
  }, [room?.id, home]); // eslint-disable-line react-hooks/exhaustive-deps

  /* ---------- the sizes of this layout ---------- */
  const sized = useMemo(() => sizedHome(config, data.rooms), [config, data.rooms]);
  const homeProps = withOwnSizes(props, SIZES, sized);
  const large = new Set(sized.wide.filter((key) => sized.tall?.includes(key)));

  let body: ReactNode;
  if (room) body = <RoomView day={day} model={models.get(room.id)} models={models} motion={motion} onLeave={(id, box) => { from.current = { id, box }; }} onOpen={openDetails} props={props} room={room} rooms={rooms.some((item) => item.id === room.id) ? rooms : [room, ...rooms]} stageRef={stage} top={top} />;
  else if (page) body = <PageBody onOpen={openDetails} page={page} props={props} top={top} />;
  else if (plan) body = <>{top(links.find((link) => link.id === "plan")?.label ?? t("floorplan"))}<div className="mq-plan">{plan}</div></>;
  else body = <>
    {hello}{row}
    {editing && <p className="edit-hint">{t("editHint")}</p>}
    <HomeGrid {...homeProps} className="home-grid mq-home" onOpenRoom={openRoom} renderRoom={(item) => <MaquetteCard big={large.has(roomKey(item.id))} day={day} hass={hass} model={models.get(item.id)} onOpen={() => openRoom(item.id)} room={item} t={t} />} />
  </>;

  return <>
    <Screen className={`screen mq${day ? " mq--day" : ""}${home ? " mq--home" : ""}${room ? " mq--room" : ""}${editing ? " screen--editing" : ""}`} fit={home} key={room ? "room" : home ? "home" : "page"} root={screen}>{body}</Screen>
    {modal && <EntityModal entity={modal} hass={hass} language={language} onClose={() => setModal(null)} roomName={roomName(modal)} t={t} />}
  </>;
}

export function Screen({ children, className, fit, root }: { children: ReactNode; className: string; fit: boolean; root: React.RefObject<HTMLElement | null> }) {
  const nothing = useRef<HTMLElement>(null);
  useFitToScreen(fit ? root : nothing);
  return <main className={className} ref={root}>{children}</main>;
}

export function PageBody({ onOpen, page, props, top }: { onOpen: (entity: DiscoveredEntity) => void; page: PageRef; props: ScreenProps; top: (title: ReactNode, sub?: ReactNode) => ReactNode }) {
  const { editing, hass, language, t } = props;
  const content = usePageContent(props, page);
  return <>{top(content.title)}{editing && <p className="edit-hint">{t("editHint")}</p>}
    {content.body({ className: "sb-grid mq-grid", open: onOpen, render: (entity) => <EntityCard entity={entity} hass={hass} language={language} onLongPress={onOpen} t={t} />, sizable: true })}</>;
}

import type { KeyboardEvent, PointerEvent, ReactNode } from "react";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { CardLinks } from "../../components/CardLinks";
import { EntityModal } from "../../components/EntityModal";
import { HDIcon, RoomIcon } from "../../components/HDIcon";
import { childLocked, childLockNote, motionPrefs, useDevicePref } from "../../devicePrefs";
import { useRoomPower } from "../../history";
import { getLayout, HOME_SCREEN, isApplianceKey, isListKey, isVehicleKey } from "../../layout";
import type { HomeDeckConfig, ScreenLayout } from "../../types/config";
import type { DiscoveredEntity, Room } from "../../types/discovery";
import type { HomeAssistant } from "../../types/home-assistant";
import { useEscape } from "../../useEscape";
import { HomeGrid } from "../HomeScreen";
import { entityIndex, type ScreenProps } from "../types";
import { EASE, glowOf, lampsOf, LOOSE, MiniatureView, PageBody, RoomView, Screen, Switch, useMaquetteTop, useModels, useRoom, withOwnSizes, type MaquetteLayoutProps, type RoomModel } from "./MaquetteLayout";
import { orderedRooms } from "./shared";

// The Showcase layout (Pro): the rooms as tall 3D scenes in a carousel, the one in front lit and ready to be
// switched, and everything else of Home as small capsules under it. A tap on the scene in front opens the room, which
// grows out of its card. The miniatures, the open room, the top and the looks are the Maquette's.

/** The sizes of this layout's cards: everything is a capsule until somebody makes it larger here. */
const SIZES = "showcase";
/** The room in front, while other screens are open. */
let inFront: string | null = null;

const clamp = (value: number, low = 0, high = 1) => Math.min(high, Math.max(low, value));
const mod = (value: number, size: number) => ((value % size) + size) % size;

/** Home as this layout shows it: capsules, and cards for what a capsule can't show. */
export function capsuleHome(config: HomeDeckConfig, screen = SIZES, more: string[] = []): ScreenLayout {
  const home = getLayout(config, HOME_SCREEN);
  const own = config.layouts?.[screen];
  if (own) return { ...home, wide: own.wide, tall: own.tall, small: own.small, cells: own.cells };
  const large = (key: string) => isListKey(key) || isVehicleKey(key) || isApplianceKey(key) || key === "widget:recent" || key.startsWith("entity:camera.");
  const cameras = config.visibility.visible_home_entities.filter((id) => id.startsWith("camera.")).map((id) => `entity:${id}`);
  return { ...home, wide: [...new Set([...home.wide.filter(large), ...cameras, ...more, "widget:recent"])], tall: (home.tall ?? []).filter((key) => large(key) && !key.startsWith("entity:camera.")), small: [], cells: {} };
}

/* ---------- a scene ---------- */

function Scene({ big, day, front, hass, model, onTap, room, t }: { big: boolean; day: boolean; front: boolean; hass: HomeAssistant; model?: RoomModel; onTap: () => void; room: Room; t: ScreenProps["t"] }) {
  const showPower = useRoomPower();
  const { alive, glow, lamps, line, playing, temperature, toggle } = useRoom(hass, room, t);
  const name = room.id === LOOSE ? t("unassigned") : room.name;
  return <article aria-current={front || undefined} className={`vt-card${glow.level > 0 ? " vt-card--lit" : ""}${front ? " vt-card--front" : ""}`} data-room={room.id}>
    <div className="vt-in">
      <div className="vt-slide">{model && <MiniatureView big={big} day={day} glow={glow} room={model} still={<span className="mq-still"><RoomIcon room={room} size={64} /></span>} />}</div>
      <i className="vt-floor" />
      <button aria-label={front ? `${t("openRoom")} ${name}` : name} className="vt-open" onClick={onTap} type="button" />
      {playing && <span aria-hidden="true" className="mq-eq"><i /><i /><i /></span>}
      <div className="vt-name"><strong>{name}</strong><span>{[line, temperature].filter(Boolean).join(" · ")}</span></div>
      <div className="vt-acts">{lamps.length > 0 && showPower && <Switch label={`${name}: ${glow.level > 0 ? t("turnAllOff") : t("turnAllOn")}`} off={!front || alive.length === 0} on={glow.level > 0} run={toggle} />}</div>
      {front && <div className="vt-links"><CardLinks hass={hass} itemKey={`room:${room.id}`} t={t} /></div>}
      <i className="vt-dim" />
    </div>
  </article>;
}

/* ---------- the carousel ---------- */

interface Motion { pos: number; target: number; speed: number; fan: number; leave: number; frame: number; last: number; width: number; step: number; tight: boolean; names: number[] }

const FAN_MS = 720; const LEAVE_MS = 190;
const easeOut = (value: number) => 1 - (1 - value) ** 4;

function Carousel({ day, hass, models, motion, onOpen, rooms, t }: { day: boolean; hass: HomeAssistant; models: Map<string, RoomModel>; motion: boolean; onOpen: (id: string, card: DOMRect, mini?: DOMRect) => void; rooms: Room[]; t: ScreenProps["t"] }) {
  const count = rooms.length;
  // With three rooms or more it goes round; with fewer it has two ends.
  const round = count > 2;
  const stage = useRef<HTMLDivElement>(null);
  const first = useRef(Math.max(0, rooms.findIndex((room) => room.id === inFront)));
  const [front, setFront] = useState(first.current);
  const m = useRef<Motion>({ pos: first.current, target: first.current, speed: 0, fan: motion ? 0 : 1, leave: 0, frame: 0, last: 0, width: 0, step: 1, tight: false, names: [] }).current;
  const hand = useRef<{ id: number; x: number; from: number; moved: boolean; at: number; was: number } | null>(null);
  const dragged = useRef(0);
  const shown = useRef(front);
  const dots = useRef<HTMLDivElement>(null);
  const away = (index: number, pos = m.pos) => (round ? mod(index - pos + count / 2, count) - count / 2 : index - pos);
  const cards = () => [...(stage.current?.children ?? [])] as HTMLElement[];

  // Safari redraws a whole scene when its order or visibility is written, even with the same value.
  const placed = useRef(new WeakMap<HTMLElement, string>()).current;
  const place = (card: HTMLElement, shown: boolean, order: number) => {
    const next = shown ? String(order) : "-";
    if (placed.get(card) === next) return;
    placed.set(card, next);
    card.style.visibility = shown ? "visible" : "hidden";
    if (shown) card.style.zIndex = String(20 - order);
  };
  /** Puts every scene in its place for the position now. Only transform and opacity change. */
  const paint = () => {
    const fan = easeOut(m.fan); const gone = m.leave;
    const reach = Math.min(round ? count / 2 : 9, 3.6);
    cards().forEach((card, index) => {
      const d = away(index); const a = Math.abs(d); const side = Math.sign(d); const near = Math.min(a, 1);
      const seen = clamp((reach - a) / 0.5) * (a < 0.02 ? 1 : clamp(fan * 1.6 - near * 0.3)) * (1 - gone * near);
      place(card, seen > 0.01, Math.round(a));
      if (seen <= 0.01) return;
      const x = side * (near * 0.72 + Math.max(0, a - 1) * 0.47) * m.width * fan * (1 + gone * 0.5);
      const z = ((1 - near) * 0.07 - a * 0.42) * m.width;
      card.style.transform = `translate(-50%, -50%) translate3d(${x.toFixed(2)}px, 0, ${z.toFixed(2)}px) rotateY(${(-side * near * 36 * fan).toFixed(2)}deg)`;
      card.style.opacity = seen.toFixed(3);
      const [slide, , , ...rest] = card.firstElementChild!.children as unknown as HTMLElement[];
      slide.style.transform = `translateX(${(-d * 7).toFixed(2)}%)`;
      const name = rest.find((item) => item.className === "vt-name")!; const acts = rest.find((item) => item.className === "vt-acts")!; const dim = rest[rest.length - 1];
      // On the right a scene hides its left side behind the one before it: its name slides to where it can be read.
      name.style.transform = `translateX(${(clamp(d) * (m.names[index] ?? 0)).toFixed(2)}px)`;
      name.style.opacity = clamp(m.tight ? 1 - a * 1.5 : 1.9 - a).toFixed(3);
      acts.style.opacity = clamp(1 - a * 2.4).toFixed(3);
      dim.style.opacity = clamp(a * 0.2, 0, 0.66).toFixed(3);
    });
  };
  const settle = () => {
    const index = round ? mod(Math.round(m.pos), count) : clamp(Math.round(m.pos), 0, count - 1);
    inFront = rooms[index]?.id ?? null;
    if (index === shown.current) return;
    shown.current = index;
    dots.current?.childNodes.forEach((dot, at) => { (dot as HTMLElement).className = at === index ? "vt-dot--on" : ""; });
  };
  /** The scene that stays in front becomes the one that can be switched and opened; until then nothing is drawn again. */
  const arrive = () => { settle(); setFront(shown.current); };
  const tick = (now: number) => {
    m.frame = 0;
    const dt = Math.min(0.034, (now - (m.last || now)) / 1000); m.last = now;
    if (m.fan < 1) m.fan = Math.min(1, m.fan + (dt * 1000) / FAN_MS);
    if (!hand.current?.moved) {
      m.speed += (140 * (m.target - m.pos) - 21 * m.speed) * dt;
      m.pos += m.speed * dt;
      if (Math.abs(m.target - m.pos) < 0.0006 && Math.abs(m.speed) < 0.01) { m.pos = m.target; m.speed = 0; }
    }
    paint();
    if (!hand.current?.moved && Math.abs(m.target - m.pos) < 0.04 && Math.abs(m.speed) < 1) arrive(); else settle();
    if (m.fan < 1 || (m.pos !== m.target && !hand.current?.moved)) run(); else m.last = 0;
  };
  // The loop always calls the newest tick, so a change of rooms while it moves is seen.
  const latest = useRef(tick); latest.current = tick;
  const run = () => { if (!m.frame) m.frame = requestAnimationFrame((now) => latest.current(now)); };
  const go = (target: number) => {
    m.target = round ? target : clamp(target, 0, count - 1);
    if (motion) run(); else { m.pos = m.target; paint(); arrive(); }
  };

  const measure = () => {
    const element = stage.current;
    if (!element || !element.clientWidth) return;
    const { clientHeight: height, clientWidth: width } = element;
    const shape = clamp(height / (width * 0.28), 1.18, 1.46);
    m.width = Math.min((height * 0.97) / shape, width * 0.7);
    m.step = m.width * 0.72;
    element.style.setProperty("--w", `${m.width.toFixed(1)}px`);
    element.style.setProperty("--h", `${Math.min(height * 0.97, m.width * 1.46).toFixed(1)}px`);
    m.names = cards().map((card) => { const name = card.querySelector<HTMLElement>(".vt-name")!; const spare = parseFloat(getComputedStyle(name.lastElementChild!).paddingRight) || 0; const text = Math.max(...[...name.children].map((line, index) => (line as HTMLElement).offsetWidth - (index ? spare : 0))); return Math.max(0, m.width - Math.min(text, name.offsetWidth) - 2 * name.offsetLeft); });
    // Where only the edges of the others show, there is no room for their names.
    m.tight = width < m.width * 1.95;
    paint();
  };
  useLayoutEffect(measure);
  useLayoutEffect(() => {
    // Rooms hidden, added or moved: the same one stays in front.
    const index = rooms.findIndex((room) => room.id === inFront);
    m.pos = m.target = index < 0 ? clamp(mod(Math.round(m.pos), Math.max(1, count)), 0, Math.max(0, count - 1)) : index; m.speed = 0;
    paint(); arrive();
  }, [rooms.map((room) => room.id).join()]); // eslint-disable-line react-hooks/exhaustive-deps
  const newest = useRef(measure); newest.current = measure;
  useEffect(() => {
    const element = stage.current;
    if (!element) return;
    const watcher = new ResizeObserver(() => newest.current());
    watcher.observe(element);
    if (m.fan < 1) run();
    return () => { watcher.disconnect(); cancelAnimationFrame(m.frame); m.frame = 0; };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  /* ---------- fingers, mouse, wheel and keys ---------- */
  const down = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0 || !event.isPrimary || count < 2 || (event.target as HTMLElement).closest(".hd-links")) return;
    hand.current = { id: event.pointerId, x: event.clientX, from: m.pos, moved: false, at: event.timeStamp, was: m.pos };
  };
  const lean = (event: PointerEvent<HTMLDivElement>) => {
    const card = (event.target as HTMLElement).closest<HTMLElement>(".vt-card--front");
    if (!card) return;
    const box = card.getBoundingClientRect();
    card.style.setProperty("--tx", (((event.clientX - box.left) / box.width) * 2 - 1).toFixed(3));
    card.style.setProperty("--ty", (((event.clientY - box.top) / box.height) * 2 - 1).toFixed(3));
  };
  const rest = () => { for (const card of cards()) { card.style.removeProperty("--tx"); card.style.removeProperty("--ty"); } };
  const move = (event: PointerEvent<HTMLDivElement>) => {
    const g = hand.current;
    if (!g) { if (event.pointerType === "mouse" && motion) lean(event); return; }
    if (g.id !== event.pointerId) return;
    const dx = event.clientX - g.x;
    if (!g.moved) {
      if (Math.abs(dx) < 8) return;
      g.moved = true; g.x = event.clientX; g.from = m.pos; m.speed = 0; rest();
      try { event.currentTarget.setPointerCapture(event.pointerId); } catch { /* works without */ }
      return;
    }
    let next = g.from - dx / m.step;
    if (!round) next = next < 0 ? next * 0.3 : next > count - 1 ? count - 1 + (next - count + 1) * 0.3 : next;
    const dt = (event.timeStamp - g.at) / 1000;
    if (dt > 0) m.speed = m.speed * 0.6 + ((next - g.was) / dt) * 0.4;
    g.at = event.timeStamp; g.was = next; m.pos = next;
    run();
  };
  const up = (event: PointerEvent<HTMLDivElement>) => {
    const g = hand.current;
    if (!g || g.id !== event.pointerId) return;
    hand.current = null;
    if (!g.moved) return;
    dragged.current = performance.now();
    if (event.timeStamp - g.at > 90) m.speed = 0; // It was held still before letting go.
    const near = Math.round(m.pos);
    m.speed = clamp(m.speed, -14, 14);
    go(clamp(Math.round(m.pos + m.speed * 0.17), near - 3, near + 3));
  };
  const step = (by: number) => go(Math.round(m.target) + by);
  const wheel = useRef<(event: WheelEvent) => void>(() => undefined);
  const wheelEnd = useRef<number | undefined>(undefined);
  wheel.current = (event) => {
    if (Math.abs(event.deltaX) <= Math.abs(event.deltaY) || count < 2) return;
    event.preventDefault();
    m.speed = 0; m.pos += event.deltaX / m.step / 1.4; m.target = m.pos;
    if (!round) m.pos = m.target = clamp(m.pos, 0, count - 1);
    paint(); settle();
    window.clearTimeout(wheelEnd.current);
    wheelEnd.current = window.setTimeout(() => go(Math.round(m.pos)), 110);
  };
  useEffect(() => {
    const element = stage.current; const turn = (event: WheelEvent) => wheel.current(event);
    element?.addEventListener("wheel", turn, { passive: false });
    return () => { element?.removeEventListener("wheel", turn); window.clearTimeout(wheelEnd.current); window.clearTimeout(leaving.current); };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const key = (event: KeyboardEvent<HTMLDivElement>) => {
    const by = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!by || (event.target as HTMLElement).closest(".hd-links") || count < 2) return;
    event.preventDefault(); step(by);
    const index = round ? mod(m.target, count) : m.target;
    const card = cards()[index]; if (card) { place(card, true, 1); card.querySelector<HTMLElement>(".vt-open")?.focus({ preventScroll: true }); }
  };

  /* ---------- opening the one in front ---------- */
  const leaving = useRef<number | undefined>(undefined);
  const open = (card: HTMLElement, id: string) => onOpen(id, card.firstElementChild!.getBoundingClientRect(), card.querySelector(".mq-mini")?.getBoundingClientRect());
  const tap = (index: number) => {
    if (performance.now() - dragged.current < 60 || leaving.current) return;
    const by = Math.round(away(index, m.target));
    if (by !== 0) { go(Math.round(m.target) + by); return; }
    const card = cards()[index]; const id = rooms[index].id;
    if (!motion) { open(card, id); return; }
    // The others step aside first, and it grows as they go.
    const start = performance.now();
    const aside = (now: number) => { m.leave = clamp((now - start) / LEAVE_MS); paint(); if (m.leave < 1 && stage.current) requestAnimationFrame(aside); };
    requestAnimationFrame(aside);
    leaving.current = window.setTimeout(() => open(card, id), LEAVE_MS);
  };

  const glow = rooms[front] ? glowOf(hass, lampsOf(rooms[front])) : { level: 0, raw: "" };
  return <section aria-label={t("roomsNavigation")} className="vt-show">
    <i aria-hidden="true" className="vt-aura" style={{ background: `radial-gradient(closest-side, ${glow.raw || "transparent"}, transparent)`, opacity: glow.level > 0 ? (0.12 + 0.16 * glow.level) * (day ? 1.5 : 1) : 0 }} />
    <div className="vt-stage" onKeyDown={key} onPointerCancel={up} onPointerDown={down} onPointerLeave={rest} onPointerMove={move} onPointerUp={up} ref={stage}>
      {rooms.map((room, index) => <Scene big={Math.abs(away(index, front)) <= 1} day={day} front={index === front} hass={hass} key={room.id} model={models.get(room.id)} onTap={() => tap(index)} room={room} t={t} />)}
    </div>
    {count > 1 && count < 25 && <div aria-hidden="true" className="vt-dots" ref={dots}>{rooms.map((room, index) => <i className={index === front ? "vt-dot--on" : ""} key={room.id} />)}</div>}
  </section>;
}

/** A room while Home is being arranged: its card in the grid, to be moved, hidden or opened for its options. */
function Tile({ day, hass, model, room, t }: { day: boolean; hass: HomeAssistant; model?: RoomModel; room: Room; t: ScreenProps["t"] }) {
  const glow = glowOf(hass, lampsOf(room));
  return <div className={`vt-tile${glow.level > 0 ? " vt-card--lit" : ""}`}>{model && <MiniatureView day={day} glow={glow} room={model} still={<span className="mq-still"><RoomIcon room={room} size={44} /></span>} />}<strong>{room.id === LOOSE ? t("unassigned") : room.name}</strong></div>;
}

/* ---------- the layout ---------- */

export function ShowcaseLayout(props: MaquetteLayoutProps) {
  const { allRooms, config, data, editing, hass, language, links, onGo, page, plan, room, t } = props;
  const motion = useDevicePref(motionPrefs).ui && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const { roomName } = useMemo(() => entityIndex(allRooms), [allRooms]);
  const [modal, setModal] = useState<DiscoveredEntity | null>(null);
  const screen = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const { day, hello, row, top } = useMaquetteTop(props, screen);
  const models = useModels(config, data.rooms);
  const rooms = useMemo(() => orderedRooms(config, data.rooms), [config, data.rooms]);
  const openDetails = (entity: DiscoveredEntity) => { if (entity.child_lock && childLocked()) { childLockNote("blocked"); return; } setModal(entity); };
  const home = !room && !page && !plan;
  useEscape(() => onGo("home"), !modal && !home && !editing);

  /* ---------- a scene grows into its room, and goes back ---------- */
  const from = useRef<{ id: string; card: DOMRect; mini?: DOMRect } | null>(null);
  const seen = useRef<string | null>(null);
  const grow = (element: HTMLElement, start: { card: DOMRect; mini?: DOMRect }) => {
    const here = element.getBoundingClientRect(); const mini = element.querySelector<HTMLElement>(".mq-mini"); const inside = mini?.getBoundingClientRect();
    if (!here.width || !here.height || !start.card.width) return;
    // The card in front is a little nearer than the screen: its own pixels are larger.
    const near = here.width / element.offsetWidth;
    const lift = element.closest<HTMLElement>(".vt-card, .mq-room__side");
    lift?.classList.add("mq-fly");
    // The card changes shape on the way and its scene must not: each step says how the scene undoes the card's
    // stretch. Written as transforms alone, the device moves both without drawing them again.
    const steps = 24; const shell: Keyframe[] = []; const scene: Keyframe[] = [];
    const between = (from: DOMRect, to: DOMRect, at: number) => { const mix = (x: number, y: number) => x + (y - x) * at; return { h: mix(from.height, to.height), w: mix(from.width, to.width), x: mix(from.left + from.width / 2, to.left + to.width / 2), y: mix(from.top + from.height / 2, to.top + to.height / 2) }; };
    const end = between(here, here, 1);
    for (let index = 0; index <= steps; index++) {
      const at = easeOut(index / steps); const card = between(start.card, here, at);
      const sx = card.w / here.width; const sy = card.h / here.height;
      shell.push({ transform: `translate(${(card.x - end.x) / near}px, ${(card.y - end.y) / near}px) scale(${sx}, ${sy})` });
      if (!inside?.width || !start.mini?.width) continue;
      const now = between(start.mini, inside, at); const last = between(inside, inside, 1);
      scene.push({ transform: `translate(${((now.x - card.x) / sx - (last.x - end.x)) / near}px, ${((now.y - card.y) / sy - (last.y - end.y)) / near}px) scale(${now.w / inside.width / sx}, ${now.h / inside.height / sy})` });
    }
    const run = element.animate(shell, { duration: 640 });
    run.onfinish = run.oncancel = () => lift?.classList.remove("mq-fly");
    if (scene.length > 0) mini?.animate(scene, { duration: 640 });
    for (const text of element.querySelectorAll(".vt-name, .vt-acts")) text.animate([{ opacity: 0 }, { opacity: 0, offset: 0.45 }, { opacity: 1 }], { duration: 640 });
  };
  useLayoutEffect(() => {
    const before = seen.current; seen.current = room?.id ?? null;
    const start = from.current; from.current = null;
    if (!motion) return;
    if (room) {
      if (stage.current && start?.id === room.id) grow(stage.current, start);
      else if (before) stage.current?.querySelector(".mq-mini")?.animate([{ transform: "translateX(9%) scale(.92)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 460, easing: EASE });
    } else if (home && start) { const card = screen.current?.querySelector<HTMLElement>(".vt-card--front .vt-in"); if (card?.parentElement?.dataset.room === start.id) grow(card, start); }
  }, [room?.id, home]); // eslint-disable-line react-hooks/exhaustive-deps
  // The room that was open is the one in front when the carousel comes back.
  if (room) inFront = room.id;

  const sized = useMemo(() => capsuleHome(config), [config]);
  const homeProps = withOwnSizes(props, SIZES, sized);
  const openRoom = (id: string, card?: DOMRect, mini?: DOMRect) => { from.current = card ? { id, card, mini } : null; onGo("rooms", id); };

  let body: ReactNode;
  if (room) body = <RoomView day={day} model={models.get(room.id)} models={models} motion={motion} onLeave={(id, mini, card) => { from.current = { id, card, mini }; }} onOpen={openDetails} props={props} room={room} rooms={rooms.some((item) => item.id === room.id) ? rooms : [room, ...rooms]} stageRef={stage} top={top} />;
  else if (page) body = <PageBody onOpen={openDetails} page={page} props={props} top={top} />;
  else if (plan) body = <>{top(links.find((link) => link.id === "plan")?.label ?? t("floorplan"))}<div className="mq-plan">{plan}</div></>;
  else body = <>
    {hello}
    {editing ? <p className="edit-hint">{t("editHint")}</p>
      : rooms.length > 0 ? <Carousel day={day} hass={hass} models={models} motion={motion} onOpen={openRoom} rooms={rooms} t={t} />
      : data.rooms.length === 0 && <section className="empty-state"><span className="empty-state__icon"><HDIcon name="home" size={30} /></span><h2>{t("noRooms")}</h2><p>{t("noRoomsDescription")}</p></section>}
    {row}
    <HomeGrid {...homeProps} className="vt-pills" onOpenRoom={openRoom} renderRoom={(item) => <Tile day={day} hass={hass} model={models.get(item.id)} room={item} t={t} />} skipRooms />
  </>;

  return <>
    <Screen className={`screen mq vt${day ? " mq--day" : ""}${home ? " mq--home" : ""}${room ? " mq--room" : ""}${editing ? " screen--editing" : ""}`} fit={home} key={room ? "room" : home ? "home" : "page"} root={screen}>{body}</Screen>
    {modal && <EntityModal entity={modal} hass={hass} language={language} onClose={() => setModal(null)} roomName={roomName(modal)} t={t} />}
  </>;
}

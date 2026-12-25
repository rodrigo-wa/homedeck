import type { CSSProperties, KeyboardEvent, PointerEvent, ReactNode } from "react";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { CardLinks } from "../../components/CardLinks";
import { HeaderNotices } from "../../components/ContextHeader";
import { EntityCard } from "../../components/EntityCard";
import { EntityModal } from "../../components/EntityModal";
import { HDIcon, RoomIcon } from "../../components/HDIcon";
import { childLocked, childLockNote, motionPrefs, roomBarHidden, useDevicePref } from "../../devicePrefs";
import { useRoomPower } from "../../history";
import { roomKey } from "../../layout";
import { maquetteText } from "../../maquette-i18n";
import { clamp, lampCan } from "../../plan3d/Controls";
import type { DiscoveredEntity, Room } from "../../types/discovery";
import type { HomeAssistant } from "../../types/home-assistant";
import { useEscape } from "../../useEscape";
import { HomeGrid } from "../HomeScreen";
import { entityIndex, type ScreenProps } from "../types";
import { Count } from "./HorizonLayout";
import { EASE, glowOf, lampsOf, LOOSE, PageBody, Screen, useDim, useMaquetteTop, useRoom, withOwnSizes, type MaquetteLayoutProps } from "./MaquetteLayout";
import { greeting } from "./MobileLayout";
import { RoomDevices } from "./RoomDevices";
import { capsuleHome } from "./ShowcaseLayout";
import { orderedRooms } from "./shared";

// The Minimalist layout (Pro): paper, ink and nothing else. A very large clock, what the house says as plain numbers,
// and each room as a capsule that fills with ink as its lamps get brighter: dragging it changes them, a tap opens the
// room, whose capsule grows. What is written on a capsule turns from ink to paper exactly where the ink reaches it.

/** The sizes of what is on this layout's first screen: plain numbers until somebody makes one larger here. */
const SIZES = "minimal";
const LOOK_KEY = "homedeck-minimal-look";
const AWAY_MS = 210;
const nameOf = (room: Room, t: ScreenProps["t"]) => (room.id === LOOSE ? t("unassigned") : room.name);
/** On a phone the capsules lie down, and fill to the side: dragging one never fights with scrolling the page. */
const lying = () => window.matchMedia("(max-width: 720px)").matches;

/* ---------- a capsule ---------- */

interface CapsuleProps { hass: HomeAssistant; hero?: boolean; language?: string; motion: boolean; onOpen?: (card: HTMLElement) => void; room: Room; t: ScreenProps["t"]; wide?: boolean }

function Capsule({ hass, hero = false, language, motion, onOpen, room, t, wide = false }: CapsuleProps) {
  const card = useRef<HTMLElement>(null);
  const showPower = useRoomPower();
  const { alive, glow, lamps, line, playing, setAsked, temperature, toggle } = useRoom(hass, room, t);
  const name = nameOf(room, t);
  const dims = alive.some((lamp) => lampCan(hass.states[lamp.entity_id]).dim);
  const { begin, set, shown } = useDim(hass, `${name}: ${maquetteText(language)("brightness")}`, alive, glow.level, setAsked);
  const level = lamps.length > 0 ? shown : 0; const lit = level > 0;
  const gone = room.entities.length > 0 && room.entities.every((entity) => ["unavailable", "unknown", undefined].includes(hass.states[entity.entity_id]?.state));

  /* A drag starts from the light there is, so touching a capsule never makes it jump. */
  const hand = useRef<{ id: number; from: number; at: number; long: boolean; cross: number; moved: boolean } | null>(null);
  const [held, setHeld] = useState(false);
  const dragged = useRef(0);
  const down = (event: PointerEvent<HTMLElement>) => { if (event.button !== 0 || !dims) return; const long = !hero && lying(); hand.current = { id: event.pointerId, from: long ? event.clientX : event.clientY, cross: long ? event.clientY : event.clientX, at: shown, long, moved: false }; };
  const value = (event: PointerEvent<HTMLElement>, g: NonNullable<typeof hand.current>) => { const box = card.current!.getBoundingClientRect(); return clamp(g.at + (g.long ? (event.clientX - g.from) / box.width : (g.from - event.clientY) / box.height)); };
  const move = (event: PointerEvent<HTMLElement>) => {
    const g = hand.current;
    if (!g || g.id !== event.pointerId) return;
    if (!g.moved) {
      const along = Math.abs((g.long ? event.clientX : event.clientY) - g.from); const cross = Math.abs((g.long ? event.clientY : event.clientX) - g.cross);
      if (cross > 10 && cross > along) { hand.current = null; return; }
      if (along < 7) return;
      // From here on: what was crossed before the drag was sure doesn't count.
      g.moved = true; g.from = g.long ? event.clientX : event.clientY; begin(); setHeld(true);
      try { card.current?.setPointerCapture(event.pointerId); } catch { /* works without */ }
    }
    set(value(event, g), false);
  };
  const up = (event: PointerEvent<HTMLElement>) => { const g = hand.current; hand.current = null; if (!g?.moved) return; dragged.current = performance.now(); setHeld(false); set(event.type === "pointercancel" ? shown : value(event, g), true); };
  const free = (run: () => void) => () => { if (performance.now() - dragged.current > 80) run(); };
  const key = (event: KeyboardEvent) => { const by = { ArrowUp: 0.05, ArrowRight: 0.05, ArrowDown: -0.05, ArrowLeft: -0.05 }[event.key]; if (by && dims) { event.preventDefault(); begin(); set(clamp(shown + by), true); } };

  // Written twice, in ink and in paper; the ink of the capsule uncovers the second one as it rises.
  const face = <div className="mn-face">
    <span className="mn-icon"><RoomIcon room={room} size={24} /></span>
    {playing && <span className="mq-eq"><i /><i /><i /></span>}
    <div className="mn-words"><b>{lit ? <Count motion={motion && !held} value={level * 100} /> : lamps.length === 0 && temperature ? temperature : "–"}</b>
      <strong>{hero ? line.replace(/ · \d+%$/, "") : name}</strong>
      <small>{lamps.length === 0 ? (hero ? "" : line) : temperature}</small></div>
  </div>;
  return <article className={`mn-cap${lit ? " mn-cap--lit" : ""}${held ? " mn-cap--held" : ""}${hero ? " mn-cap--hero" : ""}${wide ? " mn-cap--wide" : ""}${gone ? " mn-cap--gone" : ""}${dims ? " mn-cap--dims" : ""}`} data-room={room.id} onPointerCancel={up} onPointerDown={down} onPointerMove={move} onPointerUp={up} ref={card} style={{ "--v": level } as CSSProperties}>
    <div className="mn-body">{face}<div aria-hidden="true" className="mn-ink"><div className="mn-dry">{face}</div></div></div>
    {onOpen ? <button aria-label={`${t("openRoom")} ${name}`} className="mn-open" onClick={free(() => onOpen(card.current!))} onKeyDown={key} type="button" />
      : dims && <div aria-label={maquetteText(language)("brightness")} aria-orientation="vertical" aria-valuemax={100} aria-valuemin={0} aria-valuenow={Math.round(level * 100)} className="mn-open" onKeyDown={key} role="slider" tabIndex={0} />}
    {lamps.length > 0 && showPower && <button aria-label={`${name}: ${lit ? t("turnAllOff") : t("turnAllOn")}`} aria-pressed={lit} className="mn-lamp" disabled={alive.length === 0} onClick={free(toggle)} type="button" />}
    {wide && <div className="mn-links"><CardLinks hass={hass} itemKey={`room:${room.id}`} t={t} /></div>}
  </article>;
}

/** The capsule of a room while Home is being arranged. */
function Tile({ hass, room, t }: { hass: HomeAssistant; room: Room; t: ScreenProps["t"] }) {
  return <div className={`mn-tile${glowOf(hass, lampsOf(room)).level > 0 ? " mn-tile--lit" : ""}`}><RoomIcon room={room} size={24} /><strong>{nameOf(room, t)}</strong></div>;
}

/* ---------- the clock ---------- */

/** Each figure is its own, so only the one that changes rolls. */
function Clock({ time }: { time: string }) {
  const [, digits, suffix] = /^(\D*[\d:.]+)\s*(.*)$/.exec(time) ?? [null, time, ""];
  return <h1 aria-label={time} className={`mn-clock${suffix ? " mn-clock--12" : ""}`}><span aria-hidden="true">{[...digits].map((sign, index) => <span className={/\d/.test(sign) ? "mn-digit" : "mn-colon"} key={index}><b key={sign}>{sign}</b></span>)}{suffix && <small>{suffix}</small>}</span></h1>;
}

/* ---------- the open room ---------- */

function RoomScreen({ hero, motion, onLeave, onOpen, props, room, rooms, top }: { hero: React.RefObject<HTMLDivElement | null>; motion: boolean; onLeave: (id: string, box: DOMRect) => void; onOpen: (entity: DiscoveredEntity) => void; props: MaquetteLayoutProps; room: Room; rooms: Room[]; top: (title: ReactNode, sub?: ReactNode) => ReactNode }) {
  const { editing, hass, language, onGo, t } = props;
  const barHidden = useDevicePref(roomBarHidden);
  const strip = useRef<HTMLDivElement>(null);
  useEffect(() => { const chosen = strip.current?.querySelector<HTMLElement>("[aria-current=true]"); if (chosen && strip.current) strip.current.scrollTo({ left: chosen.offsetLeft - strip.current.clientWidth / 2 + chosen.offsetWidth / 2, behavior: motion ? "smooth" : "auto" }); }, [room.id]); // eslint-disable-line react-hooks/exhaustive-deps
  // Where the capsule is right before the room closes; from here the screen is still there to be measured.
  const leave = useRef(onLeave); leave.current = onLeave;
  const id = useRef(room.id); id.current = room.id;
  useLayoutEffect(() => () => { if (hero.current?.firstElementChild) leave.current(id.current, hero.current.firstElementChild.getBoundingClientRect()); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return <>
    {top(nameOf(room, t))}
    {!barHidden && rooms.length > 1 && <div aria-label={t("roomsNavigation")} className="mn-strip" ref={strip} role="group">
      {rooms.map((item) => <button aria-current={item.id === room.id} className={glowOf(hass, lampsOf(item)).level > 0 ? "mn-strip--lit" : undefined} key={item.id} onClick={() => onGo("rooms", item.id)} type="button">{nameOf(item, t)}</button>)}
    </div>}
    <div className="mn-room">
      <div className="mn-hero" ref={hero}><Capsule hass={hass} hero key={room.id} language={language} motion={motion} room={room} t={t} /></div>
      <section className="mq-room__main" key={room.id}>
        {editing && <p className="edit-hint">{t("editHint")}</p>}
        <RoomDevices className="sb-grid mq-grid" props={props} render={(entity) => <EntityCard entity={entity} hass={hass} language={language} onLongPress={onOpen} t={t} />} room={room} sizable />
      </section>
    </div>
  </>;
}

/* ---------- the layout ---------- */

export function MinimalLayout(props: MaquetteLayoutProps) {
  const { allRooms, config, data, editing, hass, language, links, onGo, page, plan, room, t } = props;
  const motion = useDevicePref(motionPrefs).ui && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const { roomName } = useMemo(() => entityIndex(allRooms), [allRooms]);
  const [modal, setModal] = useState<DiscoveredEntity | null>(null);
  const screen = useRef<HTMLElement>(null);
  const hero = useRef<HTMLDivElement>(null);
  const { day, now, occasion, row, status, text, time, today, top } = useMaquetteTop(props, screen, LOOK_KEY, false);
  const rooms = useMemo(() => orderedRooms(config, data.rooms), [config, data.rooms]);
  const openDetails = (entity: DiscoveredEntity) => { if (entity.child_lock && childLocked()) { childLockNote("blocked"); return; } setModal(entity); };
  const home = !room && !page && !plan;
  useEscape(() => onGo("home"), !modal && !home && !editing);

  /* ---------- a capsule grows into its room, and goes back ---------- */
  const from = useRef<{ id: string; box: DOMRect } | null>(null);
  const seen = useRef<string | null>(null);
  const leaving = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(leaving.current), []);
  const openRoom = (id: string, card?: HTMLElement) => {
    if (leaving.current) return;
    const go = () => { leaving.current = undefined; from.current = card?.isConnected ? { id, box: card.getBoundingClientRect() } : null; onGo("rooms", id); };
    if (!motion || !card || !screen.current) { go(); return; }
    // The other capsules sink first, and this one grows as they go.
    card.classList.add("mn-chosen"); screen.current.classList.add("mn--away");
    leaving.current = window.setTimeout(go, AWAY_MS);
  };
  const fly = (element: HTMLElement, box: DOMRect) => {
    element.dataset.flown = ""; // First, or it would be measured where its entrance starts.
    const here = element.getBoundingClientRect();
    if (!here.width || !here.height || !box.width) return;
    element.classList.add("mq-fly");
    const run = element.animate([{ transform: `translate(${box.left + box.width / 2 - here.left - here.width / 2}px, ${box.top + box.height / 2 - here.top - here.height / 2}px) scale(${box.width / here.width}, ${box.height / here.height})` }, { transform: "none" }], { duration: 600, easing: EASE });
    run.onfinish = run.oncancel = () => element.classList.remove("mq-fly");
    // What is written on it would be stretched on the way: it comes when the capsule has nearly arrived.
    for (const part of element.querySelectorAll(".mn-face, .mn-links")) part.animate([{ opacity: 0 }, { opacity: 0, offset: 0.4 }, { opacity: 1 }], { duration: 600 });
  };
  useLayoutEffect(() => {
    const before = seen.current; seen.current = room?.id ?? null;
    const start = from.current; from.current = null;
    if (!motion) return;
    const capsule = hero.current?.firstElementChild as HTMLElement | null | undefined;
    if (room && capsule) {
      if (start?.id === room.id) fly(capsule, start.box);
      else if (before) capsule.dataset.flown = ""; // The next room: only its ink moves.
    } else if (home && start) {
      const card = screen.current?.querySelector<HTMLElement>(`.mn-cap[data-room="${CSS.escape(start.id)}"]`);
      // Only sideways: the capsules that are still coming up make their row look taller than it is.
      const line = card?.parentElement;
      if (card && line) line.scrollLeft = Math.max(0, card.offsetLeft - (line.clientWidth - card.offsetWidth) / 2);
      if (card) fly(card, start.box);
    }
  }, [room?.id, home]); // eslint-disable-line react-hooks/exhaustive-deps

  const sized = useMemo(() => capsuleHome(config, SIZES, ["widget:plan", "widget:today"]), [config]);
  const homeProps = withOwnSizes(props, SIZES, sized);
  // Beside the clock there is room for the numbers and one card; the rest stands under the capsules, so that however much
  // is on Home the capsules are always in sight. Someone who made sections finds them together, in their order.
  const beside = (keys: string[]) => {
    if (Object.keys(sized.sections ?? {}).length > 0) return [];
    let left = 12; let cards = 0;
    return keys.filter((key) => {
      if ((sized.cells?.[key] ?? 0) > 4) return false;
      const large = sized.wide.includes(key) || (sized.tall ?? []).includes(key);
      const cells = large ? ((sized.tall ?? []).includes(key) ? 8 : 4) : key === "widget:media" ? 2 : 1;
      if (cells > left || (large && cards > 0)) return false;
      left -= cells; if (large) cards += 1;
      return true;
    });
  };
  const grid = (className: string, pick?: (keys: string[]) => string[]) => <HomeGrid {...homeProps} className={className} onOpenRoom={openRoom} pick={pick} renderRoom={(item) => <Tile hass={hass} room={item} t={t} />} skipRooms />;
  const firstName = String(hass.user?.name ?? "").trim().split(/\s+/)[0] ?? "";

  // A value that is a sentence ("Sunset 10:42 PM") gets smaller instead of being cut.
  const fitted = useRef(new WeakMap<HTMLElement, string>());
  useLayoutEffect(() => {
    if (!home || editing) return undefined;
    const fit = () => screen.current?.querySelectorAll<HTMLElement>(".mn-figs .hd-item:not(.hd-item--wide) > .widget-card:not(.spotify-card) > strong, .mn-figs .hd-item:not(.hd-item--wide) .device-tile__copy span").forEach((value) => {
      const now = `${value.textContent}|${value.clientWidth}`;
      if (fitted.current.get(value) === now) return;
      value.style.fontSize = "";
      if (value.scrollWidth > value.clientWidth) value.style.fontSize = `${Math.max(0.55, value.clientWidth / value.scrollWidth * 0.98) * parseFloat(getComputedStyle(value).fontSize)}px`;
      fitted.current.set(value, `${value.textContent}|${value.clientWidth}`);
    });
    fit();
    const watch = new ResizeObserver(fit);
    for (const place of screen.current?.querySelectorAll(".mn-facts, .mn-more") ?? []) watch.observe(place);
    void document.fonts?.ready.then(() => { fitted.current = new WeakMap(); fit(); });
    return () => watch.disconnect();
  }, [hass, home, editing, config]);

  let body: ReactNode;
  if (room) body = <RoomScreen hero={hero} motion={motion} onLeave={(id, box) => { from.current = { id, box }; }} onOpen={openDetails} props={props} room={room} rooms={rooms.some((item) => item.id === room.id) ? rooms : [room, ...rooms]} top={top} />;
  else if (page) body = <PageBody onOpen={openDetails} page={page} props={props} top={top} />;
  else if (plan) body = <>{top(links.find((link) => link.id === "plan")?.label ?? t("floorplan"))}<div className="mq-plan">{plan}</div></>;
  else body = <div className={`mn-home${editing ? " mn-home--edit" : ""}`}>
    <section className="mn-say">
      {config.home.show_clock ? <Clock time={time} /> : <h1 className="mn-clock mn-clock--date">{today}</h1>}
      <p className="mn-line"><b>{greeting(now.getHours(), t)}{firstName && `, ${firstName}`}.</b>{text && <span>{text}.</span>}</p>
      {(config.home.show_clock || occasion) && <p className="mn-date">{config.home.show_clock && today}{occasion && <em className="hd-season-badge">{occasion.badge}</em>}</p>}
      {!editing && <div className="mq-notices"><HeaderNotices config={config} hass={hass} language={language} t={t} /></div>}
      {row}
    </section>
    <div className="mn-side"><div className="mn-status">{status}</div>
    <div className="mn-facts">
      {editing && <p className="edit-hint">{t("editHint")}</p>}
      {grid(editing ? "home-grid mn-edit" : "mn-figs", beside)}
    </div></div>
    {!editing && (rooms.length > 0
      ? <section aria-label={t("roomsNavigation")} className="mn-caps">{rooms.map((item) => <Capsule hass={hass} key={item.id} language={language} motion={motion} onOpen={(card) => openRoom(item.id, card)} room={item} t={t} wide={sized.wide.includes(roomKey(item.id))} />)}</section>
      : data.rooms.length === 0 && <section className="empty-state"><span className="empty-state__icon"><HDIcon name="home" size={30} /></span><h2>{t("noRooms")}</h2><p>{t("noRoomsDescription")}</p></section>)}
    {!editing && <div className="mn-more" data-below="">{grid("mn-figs", (keys) => { const there = new Set(beside(keys)); return keys.filter((key) => !there.has(key)); })}</div>}
  </div>;

  return <>
    <Screen className={`screen mq mn${day ? " mq--day mn--day" : ""}${home ? " mq--home" : ""}${room ? " mq--room" : ""}${editing ? " screen--editing" : ""}`} fit={home} key={room ? "room" : home ? "home" : "page"} root={screen}>{body}</Screen>
    {modal && <EntityModal entity={modal} hass={hass} language={language} onClose={() => setModal(null)} roomName={roomName(modal)} t={t} />}
  </>;
}

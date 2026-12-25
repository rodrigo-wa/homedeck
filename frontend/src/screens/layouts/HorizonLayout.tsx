import type { ReactNode } from "react";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { CardLinks } from "../../components/CardLinks";
import { useWideTile } from "../../components/EditableGrid";
import { EntityCard } from "../../components/EntityCard";
import { EntityModal } from "../../components/EntityModal";
import { RoomIcon } from "../../components/HDIcon";
import { childLocked, childLockNote, motionPrefs, roomBarHidden, useDevicePref } from "../../devicePrefs";
import { useRoomPower } from "../../history";
import { Landscape } from "../../horizon/Landscape";
import { roomKey } from "../../layout";
import { maquetteText } from "../../maquette-i18n";
import { lampCan } from "../../plan3d/Controls";
import type { DiscoveredEntity, Room } from "../../types/discovery";
import type { HomeAssistant } from "../../types/home-assistant";
import { useEscape } from "../../useEscape";
import { HomeGrid } from "../HomeScreen";
import { entityIndex, type ScreenProps } from "../types";
import { Dimmer, EASE, glowOf, lampsOf, LOOSE, PageBody, Screen, sizedHome, useMaquetteTop, useRoom, withOwnSizes, type MaquetteLayoutProps } from "./MaquetteLayout";
import { RoomDevices } from "./RoomDevices";
import { orderedRooms } from "./shared";

// The Horizon layout (Pro): the Grid in frosted glass over a landscape that lives with the house, its sun where the
// sun is and its weather that of the window. A lit room is a pane of light. The landscape and the glass are in
// horizon/; the top, the pages and the sizes are shared with the Maquette.

/** The sizes of the cards on this layout's first screen. Order, hidden cards and separators are Home's. */
const SIZES = "horizon";
const LOOK_KEY = "homedeck-horizon-look";
const AWAY_MS = 170;

/** A number that runs to its new value. */
export function Count({ motion, value }: { motion: boolean; value: number }) {
  const text = useRef<HTMLSpanElement>(null); const shown = useRef(value);
  useEffect(() => {
    const from = shown.current; const put = (next: number) => { shown.current = next; if (text.current) text.current.textContent = String(Math.round(next)); };
    if (!motion || Math.abs(from - value) < 2) { put(value); return; }
    const start = performance.now(); let frame = requestAnimationFrame(function step(now) { const at = Math.min(1, (now - start) / 520); put(from + (value - from) * (1 - (1 - at) ** 3)); if (at < 1) frame = requestAnimationFrame(step); });
    return () => cancelAnimationFrame(frame);
  }, [motion, value]);
  return <span ref={text}>{Math.round(shown.current)}</span>;
}

const nameOf = (room: Room, t: ScreenProps["t"]) => (room.id === LOOSE ? t("unassigned") : room.name);

/** What the card of a room and its large pane share: the light that fills it, its lamp button, its number and its column. */
function Pane({ big, children, hass, language, motion, room, state, t }: { big: boolean; children?: ReactNode; hass: HomeAssistant; language?: string; motion: boolean; room: Room; state: ReturnType<typeof useRoom>; t: ScreenProps["t"] }) {
  const showPower = useRoomPower();
  const { alive, glow, lamps, playing, setAsked, temperature, toggle } = state;
  const lit = glow.level > 0; const name = nameOf(room, t);
  const dims = big && alive.some((lamp) => lampCan(hass.states[lamp.entity_id]).dim);
  const icon = <RoomIcon room={room} size={24} />;
  return <>
    <i className="hz-light" />
    {lamps.length > 0 && showPower
      ? <button aria-label={`${name}: ${lit ? t("turnAllOff") : t("turnAllOn")}`} aria-pressed={lit} className="hz-lamp" disabled={alive.length === 0} onClick={toggle} type="button">{icon}</button>
      : <span className="hz-lamp">{icon}</span>}
    {playing && <span aria-hidden="true" className="mq-eq"><i /><i /><i /></span>}
    {children}
    {big && (dims ? <div className="hz-num"><Count motion={motion} value={glow.level * 100} /><small>%</small></div> : temperature && <div className="hz-num hz-num--temp">{temperature}</div>)}
    {dims && <Dimmer hass={hass} key={room.id} label={`${name}: ${maquetteText(language)("brightness")}`} lamps={alive} level={glow.level} onLevel={setAsked} upright />}
  </>;
}

function RoomPane({ big, hass, language, motion, onOpen, room, t }: { big: boolean; hass: HomeAssistant; language?: string; motion: boolean; onOpen: (card: HTMLElement) => void; room: Room; t: ScreenProps["t"] }) {
  const card = useRef<HTMLElement>(null);
  const wide = useWideTile();
  const state = useRoom(hass, room, t);
  const { glow, line, temperature } = state;
  const gone = room.entities.length > 0 && room.entities.every((entity) => ["unavailable", "unknown", undefined].includes(hass.states[entity.entity_id]?.state));
  // The large one already says how bright it is in its number.
  const words = big ? line.replace(/ · \d+%$/, "") : line;
  return <article className={`hz-room${glow.level > 0 ? " hz-room--lit" : ""}${big ? " hz-room--big" : ""}${gone ? " hz-room--gone" : ""}`} data-room={room.id} ref={card}>
    <Pane big={big} hass={hass} language={language} motion={motion} room={room} state={state} t={t}>
      <button aria-label={`${t("openRoom")} ${nameOf(room, t)}`} className="hz-open" onClick={() => onOpen(card.current!)} type="button" />
      {(wide || big) && <div className="hz-links"><CardLinks hass={hass} itemKey={`room:${room.id}`} t={t} /></div>}
    </Pane>
    <strong>{nameOf(room, t)}</strong><span>{[words, temperature].filter(Boolean).join(" · ")}</span>
  </article>;
}

function RoomScreen({ motion, onLeave, onOpen, pane, props, room, rooms, top }: { motion: boolean; onLeave: (id: string, box: DOMRect) => void; onOpen: (entity: DiscoveredEntity) => void; pane: React.RefObject<HTMLDivElement | null>; props: MaquetteLayoutProps; room: Room; rooms: Room[]; top: (title: ReactNode, sub?: ReactNode) => ReactNode }) {
  const { editing, hass, language, onGo, t } = props;
  const state = useRoom(hass, room, t);
  const { glow, line, temperature } = state;
  const barHidden = useDevicePref(roomBarHidden);
  const strip = useRef<HTMLDivElement>(null);
  useEffect(() => { const chosen = strip.current?.querySelector<HTMLElement>("[aria-current=true]"); if (chosen && strip.current) strip.current.scrollTo({ left: chosen.offsetLeft - strip.current.clientWidth / 2 + chosen.offsetWidth / 2, behavior: motion ? "smooth" : "auto" }); }, [room.id]); // eslint-disable-line react-hooks/exhaustive-deps
  // Where the pane is right before the room closes; from here the screen is still there to be measured.
  const leave = useRef(onLeave); leave.current = onLeave;
  const id = useRef(room.id); id.current = room.id;
  useLayoutEffect(() => () => { if (pane.current) leave.current(id.current, pane.current.getBoundingClientRect()); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return <>
    {top(nameOf(room, t))}
    <div className="mq-room">
      <section className="mq-room__side">
        <div className={`hz-room hz-hero hz-glass${glow.level > 0 ? " hz-room--lit" : ""}`} ref={pane}>
          <Pane big hass={hass} key={room.id} language={language} motion={motion} room={room} state={state} t={t} />
          <strong>{line.replace(/ · \d+%$/, "")}</strong>{temperature && <span>{temperature}</span>}
        </div>
        {!barHidden && rooms.length > 1 && <div aria-label={t("roomsNavigation")} className="mq-strip hz-strip" ref={strip} role="group">
          {rooms.map((item) => <button aria-current={item.id === room.id} className={glowOf(hass, lampsOf(item)).level > 0 ? "hz-strip--lit" : undefined} key={item.id} onClick={() => onGo("rooms", item.id)} type="button"><RoomIcon room={item} size={22} /><span>{nameOf(item, t)}</span></button>)}
        </div>}
      </section>
      <section className="mq-room__main" key={room.id}>
        {editing && <p className="edit-hint">{t("editHint")}</p>}
        <RoomDevices className="sb-grid mq-grid" props={props} render={(entity) => <EntityCard entity={entity} hass={hass} language={language} onLongPress={onOpen} t={t} />} room={room} sizable />
      </section>
    </div>
  </>;
}

export function HorizonLayout(props: MaquetteLayoutProps) {
  const { allRooms, config, data, editing, hass, language, links, onGo, page, plan, room, t } = props;
  const motion = useDevicePref(motionPrefs).ui && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const { roomName } = useMemo(() => entityIndex(allRooms), [allRooms]);
  const [modal, setModal] = useState<DiscoveredEntity | null>(null);
  const screen = useRef<HTMLElement>(null);
  const pane = useRef<HTMLDivElement>(null);
  const { hello, look, row, top } = useMaquetteTop(props, screen, LOOK_KEY);
  const rooms = useMemo(() => orderedRooms(config, data.rooms), [config, data.rooms]);
  const openDetails = (entity: DiscoveredEntity) => { if (entity.child_lock && childLocked()) { childLockNote("blocked"); return; } setModal(entity); };
  const home = !room && !page && !plan;
  useEscape(() => onGo("home"), !modal && !home && !editing);

  /* ---------- a card grows into its room, and goes back ---------- */
  const from = useRef<{ id: string; box: DOMRect } | null>(null);
  const seen = useRef<string | null>(null);
  const leaving = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(leaving.current), []);
  const openRoom = (id: string, card?: HTMLElement) => {
    if (leaving.current) return;
    const go = () => { leaving.current = undefined; from.current = card?.isConnected ? { id, box: card.getBoundingClientRect() } : null; onGo("rooms", id); };
    if (!motion || !card || !screen.current) { go(); return; }
    // The other cards step back first, and this one grows as they go.
    card.closest(".hd-item")?.classList.add("hz-chosen"); screen.current.classList.add("hz--away");
    leaving.current = window.setTimeout(go, AWAY_MS);
  };
  const fly = (element: HTMLElement, box: DOMRect) => {
    const here = element.getBoundingClientRect();
    if (!here.width || !here.height || !box.width) return;
    const lift = element.closest<HTMLElement>(".hd-item, .mq-room__side");
    lift?.classList.add("mq-fly"); if (lift) lift.dataset.flown = "";
    const run = element.animate([{ transform: `translate(${box.left + box.width / 2 - here.left - here.width / 2}px, ${box.top + box.height / 2 - here.top - here.height / 2}px) scale(${box.width / here.width}, ${box.height / here.height})` }, { transform: "none" }], { duration: 560, easing: EASE });
    run.onfinish = run.oncancel = () => lift?.classList.remove("mq-fly");
    // What is written on it would be stretched on the way: it comes when the pane has nearly arrived.
    for (const child of element.children) if (!child.matches(".hz-light, .hz-open")) child.animate([{ opacity: 0 }, { opacity: 0, offset: 0.35 }, { opacity: 1 }], { duration: 560 });
  };
  useLayoutEffect(() => {
    const before = seen.current; seen.current = room?.id ?? null;
    const start = from.current; from.current = null;
    if (!motion) return;
    if (room) {
      if (pane.current && start?.id === room.id) fly(pane.current, start.box);
      else if (before && pane.current) for (const child of pane.current.children) if (!child.matches(".hz-light")) child.animate([{ opacity: 0, transform: "translateY(12px)" }, { opacity: 1, transform: "none" }], { duration: 420, easing: EASE });
    } else if (home && start) { const card = screen.current?.querySelector<HTMLElement>(`.hz-room[data-room="${CSS.escape(start.id)}"]`); if (card) fly(card, start.box); }
  }, [room?.id, home]); // eslint-disable-line react-hooks/exhaustive-deps

  const sized = useMemo(() => sizedHome(config, data.rooms, SIZES), [config, data.rooms]);
  const homeProps = withOwnSizes(props, SIZES, sized);
  const large = new Set(sized.wide.filter((key) => sized.tall?.includes(key)));

  let body: ReactNode;
  if (room) body = <RoomScreen motion={motion} onLeave={(id, box) => { from.current = { id, box }; }} onOpen={openDetails} pane={pane} props={props} room={room} rooms={rooms.some((item) => item.id === room.id) ? rooms : [room, ...rooms]} top={top} />;
  else if (page) body = <PageBody onOpen={openDetails} page={page} props={props} top={top} />;
  else if (plan) body = <>{top(links.find((link) => link.id === "plan")?.label ?? t("floorplan"))}<div className="mq-plan hz-glass hz-plan">{plan}</div></>;
  else body = <>
    {hello}{row}
    {editing && <p className="edit-hint">{t("editHint")}</p>}
    <HomeGrid {...homeProps} className="home-grid hz-home" onOpenRoom={openRoom} renderRoom={(item) => <RoomPane big={large.has(roomKey(item.id))} hass={hass} language={language} motion={motion} onOpen={(card) => openRoom(item.id, card)} room={item} t={t} />} />
  </>;

  const at = room ? rooms.findIndex((item) => item.id === room.id) : -1;
  return <>
    <Screen className={`screen mq hz${home ? " mq--home" : ""}${room ? " mq--room" : ""}${editing ? " screen--editing" : ""}`} fit={home} key={room ? "room" : home ? "home" : "page"} root={screen}>{body}</Screen>
    {/* After the screen, so that it finds the cards already in their places. */}
    <Landscape config={config} hass={hass} look={look} motion={motion} screen={screen} shift={room ? ((at % 3) - 1) || 0.4 : 0} />
    {modal && <EntityModal entity={modal} hass={hass} language={language} onClose={() => setModal(null)} roomName={roomName(modal)} t={t} />}
  </>;
}

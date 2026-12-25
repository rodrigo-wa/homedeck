import type { CSSProperties, PointerEvent as ReactPointerEvent, ReactNode } from "react";
import { useEffect, useMemo, useRef, useState } from "react";
import { hourOptions } from "../../clock";
import { ContextHeader } from "../../components/ContextHeader";
import { EntityCard } from "../../components/EntityCard";
import { EntityModal } from "../../components/EntityModal";
import { EntityIcon, HDIcon, RoomIcon, type IconName } from "../../components/HDIcon";
import { SceneStrip } from "../../components/SceneStrip";
import { entityKey, getLayout, keyId, NOW_KEY, NOW_SCREEN } from "../../layout";
import { childLocked, editingLocked, useDevicePref } from "../../devicePrefs";
import { VACUUM_BUSY } from "../../devices";
import { homeStatusText } from "../../homeStatus";
import { isRoomLight, roomTemperature } from "../../personalize";
import { isSecurityAlert } from "../../security";
import { useEscape } from "../../useEscape";
import type { DiscoveredEntity, Room } from "../../types/discovery";
import type { HomeAssistant } from "../../types/home-assistant";
import { HomeGrid } from "../HomeScreen";
import { pageId, usePageContent, type PageRef } from "../pages";
import { entityIndex, type ScreenProps } from "../types";
import { RoomDevices, useBubbleRooms } from "./RoomDevices";
import { roomLights, setRoomLights } from "./shared";
import type { NavLink } from "./SidebarLayout";

// The Mobile layout (Pro), made for a phone in the hand: a big clock and greeting at the top, the rooms
// as a row of round bubbles that glow while a light is on, "Now" with what is on in the house, and a
// floating tab island at the thumb. A room opens as a sheet over Home (drag it down to close, sideways
// for the next room). On a wider screen it stays a phone-wide column in the middle.

interface MobileLayoutProps extends ScreenProps {
  activePage: string;
  roomId: string | null;
  links: NavLink[];
  /** Opens a page (and a room, on "rooms"); "home" goes back to Home. */
  onGo: (page: string, roomId?: string | null) => void;
  page: PageRef | null;
  plan?: ReactNode;
}

/** A short tap of the phone's vibration (Android); silently nothing elsewhere. */
function tick() {
  try { navigator.vibrate?.(8); } catch { /* not allowed here */ }
}

function useNow(every: number) {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), every);
    return () => window.clearInterval(timer);
  }, [every]);
  return now;
}

/** True once the page has scrolled past the big header, for the small bar at the top. */
function useScrolledPast(limit: number) {
  const [past, setPast] = useState(false);
  useEffect(() => {
    const check = () => setPast(window.scrollY > limit);
    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, [limit]);
  return past;
}

const TOGGLES = new Set(["light", "switch", "fan", "input_boolean"]);

/** What is on in the house right now: lights, switches and fans on, media playing, heating or cooling,
 * a vacuum at work, and doors, gates and locks that need attention. */
const NOW_QUIET = new Set(["motion", "occupancy", "presence", "vibration"]);

function activeNow(hass: HomeAssistant, rooms: Room[], left: string[]): DiscoveredEntity[] {
  const seen = new Set<string>();
  const found: Array<{ entity: DiscoveredEntity; rank: number }> = [];
  for (const room of rooms) for (const entity of room.entities) {
    if (entity.hidden || seen.has(entity.entity_id) || left.includes(entityKey(entity.entity_id))) continue;
    const state = hass.states[entity.entity_id];
    if (!state) continue;
    let rank = -1;
    // Alerts are what needs a look (a door open, a lock unlocked, smoke): not motion or presence (someone
    // in bed is not an alarm), and not a sensor left out of Security.
    if (isSecurityAlert(state, entity) && !entity.not_security && !NOW_QUIET.has(String(state.attributes.device_class ?? ""))) rank = 0;
    else if (entity.domain === "media_player" && state.state === "playing") rank = 1;
    else if (entity.domain === "climate" && ["heating", "cooling", "drying"].includes(String(state.attributes.hvac_action ?? ""))) rank = 2;
    else if (entity.domain === "vacuum" && VACUUM_BUSY.has(state.state)) rank = 2;
    else if (TOGGLES.has(entity.domain) && state.state === "on") rank = entity.domain === "light" ? 3 : 4;
    if (rank < 0) continue;
    seen.add(entity.entity_id);
    found.push({ entity, rank });
  }
  return found.sort((a, b) => a.rank - b.rank).slice(0, 16).map((item) => item.entity);
}

export function greeting(hour: number, t: ScreenProps["t"]): string {
  if (hour >= 5 && hour < 12) return t("mbMorning");
  if (hour >= 12 && hour < 18) return t("mbAfternoon");
  return t("mbEvening");
}

export function MobileLayout(props: MobileLayoutProps) {
  const { activePage, allRooms, config, data, editing, hass, language, links, onGo, page, plan, roomId, t } = props;
  const [modalEntity, setModalEntity] = useState<DiscoveredEntity | null>(null);
  const bubbles = useBubbleRooms(props);
  const bubbleRooms = bubbles.rooms;
  const { roomName } = useMemo(() => entityIndex(allRooms), [allRooms]);
  const room = activePage === "rooms" && roomId ? data.rooms.find((item) => item.id === roomId) : undefined;
  const current = plan ? "plan" : page ? pageId(page) : "home";
  const name = (item: Room) => (item.id === "__unassigned__" ? t("unassigned") : item.name);
  const now = useNow(15_000);
  const past = useScrolledPast(150);
  const editLock = useDevicePref(editingLocked);
  const childLock = useDevicePref(childLocked);
  const locked = editLock || childLock;

  const houseLights = data.rooms.flatMap((item) => item.entities.filter(isRoomLight));
  const houseOn = new Set(houseLights.filter((entity) => hass.states[entity.entity_id]?.state === "on").map((entity) => entity.entity_id)).size;
  const time = new Intl.DateTimeFormat(language, { hour: "2-digit", minute: "2-digit", ...hourOptions() }).format(now);
  const date = new Intl.DateTimeFormat(language, { weekday: "long", day: "numeric", month: "long" }).format(now);
  const capital = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);
  const firstName = String(hass.user?.name ?? "").trim().split(/\s+/)[0] ?? "";

  const tabs: Array<{ id: string; label: string; icon: IconName }> = [{ id: "home", label: t("home"), icon: "home" }, ...links];
  const go = (target: string, id?: string | null) => { tick(); onGo(target, id); };

  let title = "";
  let body: ReactNode;
  if (plan) {
    title = links.find((link) => link.id === "plan")?.label ?? "";
    body = <div className="mb-plan">{plan}</div>;
  } else if (page) {
    body = <MobilePage onOpen={setModalEntity} page={page} props={props} />;
    title = links.find((link) => link.id === current)?.label ?? "";
  } else {
    body = <MobileHome onHomeLayout={bubbles.onHomeLayout} props={props} />;
  }

  const editButton = !locked && <button aria-label={editing ? t("doneEditing") : t("editScreen")} aria-pressed={editing} className={editing ? "mb-round mb-round--on" : "mb-round"} onClick={() => { tick(); props.onToggleEdit(); }} type="button"><HDIcon name={editing ? "check" : "pencil"} size={18} /></button>;

  return <main className={`screen mb${editing ? " screen--editing" : ""}${room ? " mb--sheet" : ""}`}>
    <div className={`mb-bar${past ? " mb-bar--on" : ""}`} aria-hidden={!past}>
      <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} tabIndex={past ? 0 : -1} type="button"><b>{current === "home" ? time : title}</b>{current === "home" && <small>{homeStatusText(config, hass, houseOn, t)}</small>}</button>
    </div>

    <div className="mb-stage" style={{ transformOrigin: `50% ${Math.round(window.scrollY + window.innerHeight * 0.4)}px` }}>
      <div className="mb-top">
        {editButton}
        <ContextHeader config={config} hass={hass} language={language} onSettings={props.onSettings} part="status" t={t} />
      </div>

      {current === "home" ? <header className="mb-hero">
        <span className="mb-hero__hello">{greeting(now.getHours(), t)}{firstName && `, ${firstName}`}</span>
        {config.home.show_clock && <strong className="mb-hero__time">{time}</strong>}
        <p className="mb-hero__line">{capital(date)}<i />{homeStatusText(config, hass, houseOn, t)}</p>
      </header> : <header className="mb-title">
        <span>{capital(date)}</span>
        <h1>{title}</h1>
      </header>}

      {!editing && bubbleRooms.length > 0 && <nav aria-label={t("roomsPage")} className="mb-bubbles">
        {bubbleRooms.map((item, index) => {
          const { lights, on } = roomLights(hass, item);
          const lit = on.length > 0;
          return <button className={`mb-bubble${lit ? " mb-bubble--lit" : ""}${room?.id === item.id ? " mb-bubble--open" : ""}`} key={item.id} onClick={() => go("rooms", item.id)} style={{ "--i": index } as CSSProperties} type="button">
            <span className="mb-bubble__ring"><span className="mb-bubble__face"><RoomIcon room={item} size={26} /></span>{lit && lights.length > 0 && <em>{on.length}</em>}</span>
            <span className="mb-bubble__name">{name(item)}</span>
          </button>;
        })}
      </nav>}

      {editing && current === "home" && <nav aria-label={t("roomsPage")} className="mb-bubbles mb-bubbles--editing">
        {bubbles.all.map((item, index) => {
          const off = bubbles.isHidden(item);
          return <button aria-label={`${t(off ? "addItem" : "hideItem")}: ${name(item)}`} className={`mb-bubble${off ? " mb-bubble--off" : ""}`} key={item.id} onClick={() => { tick(); bubbles.toggle(item); }} style={{ "--i": index } as CSSProperties} type="button">
            <span className="mb-bubble__ring"><span className="mb-bubble__face"><RoomIcon room={item} size={26} /></span><em><HDIcon name={off ? "plus" : "minus"} size={13} /></em></span>
            <span className="mb-bubble__name">{name(item)}</span>
          </button>;
        })}
      </nav>}

      {editing && <p className="edit-hint">{t("editHint")}</p>}
      <div className="mb-body" key={current}>{body}</div>
    </div>

    {tabs.length > 1 && <nav aria-label={t("navigation")} className="mb-island">
      {tabs.map((tab) => {
        const on = tab.id === current;
        return <button aria-current={on ? "page" : undefined} className={on ? "mb-tab mb-tab--on" : "mb-tab"} key={tab.id} onClick={() => { if (on) window.scrollTo({ top: 0, behavior: "smooth" }); else go(tab.id); }} type="button">
          <HDIcon name={tab.icon} size={20} /><span>{tab.label}</span>
        </button>;
      })}
    </nav>}

    {room && <RoomSheet editButton={editButton} onClose={() => onGo("home")} onLongPress={setModalEntity} onRoom={(id) => go("rooms", id)} props={props} room={room} rooms={bubbleRooms} />}
    {modalEntity && <EntityModal entity={modalEntity} hass={hass} language={language} onClose={() => setModalEntity(null)} roomName={roomName(modalEntity)} t={t} />}
  </main>;
}

/** Home: what is on now, the scenes and the Home cards. */
function MobileHome({ onHomeLayout, props }: { onHomeLayout: ScreenProps["onLayout"]; props: MobileLayoutProps }) {
  const { config, data, editing, hass, onGo, t } = props;
  const [modalEntity, setModalEntity] = useState<DiscoveredEntity | null>(null);
  const { roomName } = useMemo(() => entityIndex(props.allRooms), [props.allRooms]);
  const left = getLayout(config, NOW_SCREEN).hidden;
  const off = left.includes(NOW_KEY);
  const setLeft = (hidden: string[]) => { tick(); props.onLayout(NOW_SCREEN, { order: [], hidden, wide: [] }); };
  const active = activeNow(hass, data.rooms, left);
  // The cards pop in with the screen only: later, one that comes or changes place would look like a flash.
  const [entering, setEntering] = useState(true);
  useEffect(() => { const timer = window.setTimeout(() => setEntering(false), 1700); return () => window.clearTimeout(timer); }, []);
  const nameOf = (key: string) => {
    if (key === NOW_KEY) return t("mbNow");
    const id = keyId(key);
    return props.allRooms.flatMap((room) => room.entities).find((entity) => entity.entity_id === id)?.name ?? String(hass.states[id]?.attributes.friendly_name ?? id);
  };
  return <>
    {!editing && !off && config.visibility.home_cards.status && <section className={`mb-now${entering ? " mb-now--enter" : ""}`} aria-label={t("mbNow")}>
      <h2 className="mb-label">{t("mbNow")}{active.length > 0 && <b>{active.length}</b>}</h2>
      {active.length === 0
        ? <p className="mb-calm"><HDIcon name="moon" size={18} />{t("mbCalm")}</p>
        : <div className="mb-now__row">{active.map((entity, index) => <NowCard entity={entity} hass={hass} index={index} key={entity.entity_id} onOpen={setModalEntity} room={roomName(entity)} t={t} />)}</div>}
    </section>}
    {editing && config.visibility.home_cards.status && <section className="mb-now mb-now--editing" aria-label={t("mbNow")}>
      {!off && <h2 className="mb-label">{t("mbNow")}<button aria-label={`${t("hideItem")}: ${t("mbNow")}`} className="mb-now__hide" onClick={() => setLeft([...left, NOW_KEY])} type="button"><HDIcon name="minus" size={13} /></button></h2>}
      {!off && active.length > 0 && <div className="mb-now__row">{active.map((entity, index) => <NowCard entity={entity} hass={hass} index={index} key={entity.entity_id} onHide={() => setLeft([...left, entityKey(entity.entity_id)])} onOpen={setModalEntity} room={roomName(entity)} t={t} />)}</div>}
      {left.length > 0 && <div className="hd-hidden-tray"><span className="eyebrow">{t("hiddenItems")}</span>
        <div>{(off ? [NOW_KEY] : left).map((key) => <button key={key} onClick={() => setLeft(left.filter((item) => item !== key))} type="button"><HDIcon name="plus" size={14} />{nameOf(key)}</button>)}</div>
      </div>}
    </section>}
    {config.visibility.home_cards.scenes && <SceneStrip props={props} />}
    <HomeGrid {...props} className="home-grid mb-grid" onLayout={onHomeLayout} onOpenRoom={(id) => onGo("rooms", id)} />
    {modalEntity && <EntityModal entity={modalEntity} hass={hass} language={props.language} onClose={() => setModalEntity(null)} roomName={roomName(modalEntity)} t={t} />}
  </>;
}

/** A picture that replaces the one before only once it is loaded, so a new address doesn't blank the card. */
function useLoadedPicture(url: string | null): string | null {
  const [shown, setShown] = useState(url);
  useEffect(() => {
    if (!url) { setShown(null); return; }
    const image = new Image();
    image.onload = image.onerror = () => setShown(url);
    image.src = url;
    return () => { image.onload = image.onerror = null; };
  }, [url]);
  return url ? shown : null;
}

/** One thing that is on: a tap switches it (lights, switches, fans, a player), a hold opens it. */
function NowCard({ entity, hass, index, onHide, onOpen, room, t }: { entity: DiscoveredEntity; hass: HomeAssistant; index: number; onHide?: () => void; onOpen: (entity: DiscoveredEntity) => void; room?: string; t: ScreenProps["t"] }) {
  const state = hass.states[entity.entity_id];
  const held = useRef(false);
  const timer = useRef<number | undefined>(undefined);
  const alert = isSecurityAlert(state, entity);
  const guarded = entity.confirm || entity.child_lock;
  const canTap = !guarded && (TOGGLES.has(entity.domain) || entity.domain === "media_player");
  let detail = t("on");
  const brightness = Number(state?.attributes.brightness);
  if (entity.domain === "light" && Number.isFinite(brightness) && brightness > 0) detail = `${Math.round((brightness / 255) * 100)}%`;
  else if (entity.domain === "media_player") detail = String(state?.attributes.media_title ?? t("on"));
  else if (entity.domain === "climate") detail = state?.attributes.current_temperature != null ? `${Math.round(Number(state.attributes.current_temperature))}°` : t("on");
  else if (alert) detail = state?.state === "unlocked" ? t("vehicleUnlocked") : t("open");
  const art = useLoadedPicture(entity.domain === "media_player" && typeof state?.attributes.entity_picture === "string" ? state.attributes.entity_picture : null);
  if (onHide) return <button aria-label={`${t("hideItem")}: ${entity.name}`} className={`mb-nowcard${alert ? " mb-nowcard--alert" : ""}`} onClick={onHide} style={{ "--i": index } as CSSProperties} type="button">
    <span className="mb-nowcard__icon"><EntityIcon entity={entity} /></span>
    <span className="mb-nowcard__copy"><b>{entity.name}</b><small>{[room, detail].filter(Boolean).join(" · ")}</small></span>
    <span aria-hidden="true" className="mb-now__hide"><HDIcon name="minus" size={13} /></span>
  </button>;
  const press = () => {
    if (held.current) return;
    if (!canTap) { onOpen(entity); return; }
    tick();
    if (entity.domain === "media_player") void hass.callService("media_player", "media_play_pause", { entity_id: entity.entity_id });
    else void hass.callService("homeassistant", "toggle", { entity_id: entity.entity_id });
  };
  return <button className={`mb-nowcard${alert ? " mb-nowcard--alert" : ""}`} onClick={press} onContextMenu={(event) => event.preventDefault()}
    onPointerDown={() => { held.current = false; timer.current = window.setTimeout(() => { held.current = true; tick(); onOpen(entity); }, 480); }}
    onPointerLeave={() => window.clearTimeout(timer.current)} onPointerUp={() => window.clearTimeout(timer.current)} style={{ "--i": index } as CSSProperties} type="button">
    {art && <span className="mb-nowcard__art" style={{ backgroundImage: `url("${art}")` }} />}
    <span className="mb-nowcard__icon"><EntityIcon entity={entity} /></span>
    <span className="mb-nowcard__copy"><b>{entity.name}</b><small>{[room, detail].filter(Boolean).join(" · ")}</small></span>
    {canTap && <span aria-hidden="true" className="mb-nowcard__power"><HDIcon name={entity.domain === "media_player" ? "pause" : "power"} size={14} /></span>}
  </button>;
}

/** A dock page: its cards under the big title. */
function MobilePage({ onOpen, page, props }: { onOpen: (entity: DiscoveredEntity) => void; page: PageRef; props: ScreenProps }) {
  const { hass, language, t } = props;
  const content = usePageContent(props, page);
  return <>
    {content.body({ className: "home-grid mb-grid", open: onOpen, render: (entity) => <EntityCard entity={entity} hass={hass} language={language} onLongPress={onOpen} t={t} />, sizable: true })}
  </>;
}

/** A room as a sheet over Home: drag it down to close it, sideways for the room next to it. */
function RoomSheet({ editButton, onClose, onLongPress, onRoom, props, room, rooms }: {
  editButton: ReactNode; onClose: () => void; onLongPress: (entity: DiscoveredEntity) => void; onRoom: (id: string) => void;
  props: ScreenProps; room: Room; rooms: Room[];
}) {
  const { editing, hass, language, t } = props;
  const [closing, setClosing] = useState(false);
  const [drag, setDrag] = useState<{ x: number; y: number } | null>(null);
  const [enter, setEnter] = useState<"up" | "left" | "right">("up");
  const start = useRef<{ x: number; y: number; axis: "x" | "y" | null } | null>(null);
  const card = useRef<HTMLElement>(null);
  const index = rooms.findIndex((item) => item.id === room.id);
  const { lights, on } = roomLights(hass, room);
  const lit = on.length > 0;
  const temperature = roomTemperature(hass, room);
  const sub = [lights.length === 0 ? "" : on.length === 0 ? t("allOff") : t("roomLitOf").replace("{on}", String(on.length)).replace("{total}", String(lights.length)), temperature].filter(Boolean).join(" · ");

  const close = () => { if (closing) return; tick(); setClosing(true); window.setTimeout(onClose, 260); };
  useEscape(close);
  const step = (by: number) => {
    const next = rooms[index + by];
    if (!next) return false;
    setEnter(by > 0 ? "right" : "left");
    onRoom(next.id);
    return true;
  };
  // Nothing behind the sheet scrolls while it is open.
  useEffect(() => {
    const html = document.documentElement;
    const before = html.style.overflow;
    html.style.overflow = "hidden";
    return () => { html.style.overflow = before; };
  }, []);

  const down = (event: ReactPointerEvent) => {
    if ((event.target as HTMLElement).closest("button, input, a")) return;
    start.current = { x: event.clientX, y: event.clientY, axis: null };
    (event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
  };
  const move = (event: ReactPointerEvent) => {
    const from = start.current;
    if (!from) return;
    const dx = event.clientX - from.x;
    const dy = event.clientY - from.y;
    if (!from.axis && Math.hypot(dx, dy) > 8) from.axis = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
    if (from.axis === "y") setDrag({ x: 0, y: Math.max(0, dy) });
    else if (from.axis === "x") setDrag({ x: dx * 0.5, y: 0 });
  };
  const up = () => {
    const moved = drag;
    start.current = null;
    setDrag(null);
    if (!moved) return;
    if (moved.y > 110) close();
    else if (Math.abs(moved.x) > 45) { if (step(moved.x < 0 ? 1 : -1)) tick(); }
  };
  const style = drag ? ({ transform: `translate(${drag.x}px, ${drag.y}px)`, transition: "none", opacity: 1 - Math.min(0.35, Math.abs(drag.x) / 500) } as CSSProperties) : undefined;

  return <div aria-label={room.name} aria-modal="true" className={`mb-sheet${closing ? " mb-sheet--closing" : ""}`} role="dialog">
    <i className="mb-sheet__scrim" onClick={close} />
    <section className={`mb-sheet__card${lit ? " mb-sheet__card--lit" : ""}`} ref={card} style={style}>
      <header className="mb-sheet__head" onPointerCancel={up} onPointerDown={down} onPointerMove={move} onPointerUp={up}>
        <i className="mb-sheet__grab" />
        <div className="mb-sheet__top">
          {editButton}
          {rooms.length > 1 && <span className="mb-sheet__dots" aria-hidden="true">{rooms.map((item) => <i className={item.id === room.id ? "mb-on" : ""} key={item.id} />)}</span>}
          <button aria-label={t("close")} className="mb-round" onClick={close} type="button"><HDIcon name="close" size={18} /></button>
        </div>
        <div className="mb-sheet__hero" key={room.id} data-enter={enter}>
          <span className="mb-sheet__icon"><RoomIcon room={room} size={34} /></span>
          <div><h2 className={(room.id === "__unassigned__" ? t("unassigned") : room.name).length > 8 ? "mb-long" : undefined}>{room.id === "__unassigned__" ? t("unassigned") : room.name}</h2>{sub && <p>{sub}</p>}</div>
          {lights.length > 0 && !editing && <button aria-label={lit ? t("turnOff") : t("turnOn")} aria-pressed={lit} className={`mb-switch${lit ? " mb-switch--on" : ""}`} onClick={() => { tick(); setRoomLights(hass, room, !lit); }} type="button"><i><HDIcon name="light" size={16} /></i></button>}
        </div>
      </header>
      <div className="mb-sheet__body" data-enter={enter} key={room.id}>
        {editing && <p className="edit-hint">{t("editHint")}</p>}
        <RoomDevices className="home-grid mb-grid" props={props} render={(entity) => <EntityCard entity={entity} hass={hass} language={language} onLongPress={onLongPress} t={t} />} room={room} sizable />
      </div>
    </section>
  </div>;
}

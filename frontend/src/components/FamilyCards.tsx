import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { CSSProperties, FormEvent, ReactNode } from "react";
import { familyText, type FamilyKey } from "../family-i18n";
import { useCustomize } from "../personalize";
import { childLocked, childLockNote, useDevicePref } from "../devicePrefs";
import type { DiscoveredEntity } from "../types/discovery";
import type { HassEntity, HomeAssistant } from "../types/home-assistant";
import { calendarColors, fallbackColor, fetchEvents, type CalendarEvent } from "./Agenda";
import { useTallTile, useWideTile } from "./EditableGrid";
import { EntityIcon, HDIcon, type IconName } from "./HDIcon";
import { HDSegmented } from "./HDSelect";

// The family cards: points (a counter or a number helper) with +/− and stars toward a goal, tasks (a
// to-do list) checked off with a tap that can earn points, and a calendar of the next days. Made to
// be fun on a kid's page: the number pops, stars burst, and the card celebrates a goal or a list done.
// A number helper with a unit (a temperature, minutes, %) is no score: it gets a plain card instead.

export const FAMILY_DOMAINS = new Set(["counter", "input_number", "todo", "calendar"]);
/** Cards that show only where someone adds them: the family cards and people. */
export const ADDED_ONLY_DOMAINS = new Set([...FAMILY_DOMAINS, "person"]);
export type FamilyOptions = NonNullable<DiscoveredEntity["family"]>;

type F = (key: FamilyKey, vars?: Record<string, string | number>) => string;
interface CardProps { entity: DiscoveredEntity; hass: HomeAssistant; language?: string; onOpen: (entity: DiscoveredEntity) => void }

const reduced = () => typeof window !== "undefined" && Boolean(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches);
const num = (value: unknown, fallback = 0) => { const n = Number(value); return Number.isFinite(n) ? n : fallback; };

export function FamilyCard(props: CardProps) {
  const domain = props.entity.domain;
  if (domain === "todo") return <TasksCard {...props} />;
  if (domain === "calendar") return <CalendarCard {...props} />;
  return showsNumber(props.entity, props.hass.states[props.entity.entity_id]) ? <NumberCard {...props} /> : <PointsCard {...props} />;
}

/** The family card's own part of the details sheet: the points with big buttons, the whole list with
 * adding, or the calendar's next two weeks. */
export function FamilyDetails({ entity, hass, language }: { entity: DiscoveredEntity; hass: HomeAssistant; language?: string }) {
  const f = useMemo(() => familyText(language), [language]);
  const own = useCustomize()?.lookup(entity.entity_id) ?? entity;
  if (entity.domain === "todo") return <TaskList entity={own} f={f} full hass={hass} language={language} />;
  if (entity.domain === "calendar") return <EventList days={Math.max(own.family?.days ?? 7, 14)} entity={own} f={f} hass={hass} language={language} limit={60} />;
  return showsNumber(own, hass.states[own.entity_id]) ? <NumberBody big entity={own} f={f} hass={hass} language={language} /> : <PointsBody big entity={own} f={f} hass={hass} />;
}

/* ---------- effects ---------- */

interface Burst { id: number; kind: "stars" | "confetti"; x: number; y: number }
interface Floater { id: number; text: string; x: number; y: number; bad?: boolean }

/** Stars and confetti thrown from a point of the card, and "+1" floating up; they clear themselves. */
function useEffects() {
  const [bursts, setBursts] = useState<Burst[]>([]);
  const [floaters, setFloaters] = useState<Floater[]>([]);
  const seq = useRef(0);
  const burst = useCallback((kind: Burst["kind"], x = 50, y = 50) => {
    if (reduced()) return;
    const id = ++seq.current;
    setBursts((list) => [...list, { id, kind, x, y }]);
    window.setTimeout(() => setBursts((list) => list.filter((item) => item.id !== id)), kind === "confetti" ? 2200 : 1000);
  }, []);
  const float = useCallback((text: string, x = 50, y = 40, bad = false) => {
    const id = ++seq.current;
    setFloaters((list) => [...list, { id, text, x, y, bad }]);
    window.setTimeout(() => setFloaters((list) => list.filter((item) => item.id !== id)), 1100);
  }, []);
  const layer = <span aria-hidden="true" className="fam-fx">
    {bursts.map((b) => <span className={`fam-burst fam-burst--${b.kind}`} key={b.id} style={{ left: `${b.x}%`, top: `${b.y}%` }}>
      {Array.from({ length: b.kind === "confetti" ? 36 : 12 }, (_, i) => <i key={i} style={{ "--a": `${(i / (b.kind === "confetti" ? 36 : 12)) * 360 + (i % 3) * 7}deg`, "--d": `${b.kind === "confetti" ? 60 + (i * 37) % 70 : 34 + (i * 13) % 26}px`, "--c": i % 5, "--r": `${(i * 47) % 360}deg` } as CSSProperties} />)}
    </span>)}
    {floaters.map((fl) => <b className={fl.bad ? "fam-float fam-float--bad" : "fam-float"} key={fl.id} style={{ left: `${fl.x}%`, top: `${fl.y}%` }}>{fl.text}</b>)}
  </span>;
  return { burst, float, layer };
}

/** A tap that the child lock may stop, like the other cards. */
function useGuard(entity: DiscoveredEntity) {
  const childOn = useDevicePref(childLocked);
  return (action: () => void) => { if (childOn && entity.child_lock) { childLockNote("blocked"); return; } action(); };
}

/* ---------- points ---------- */

function pointsOf(state?: HassEntity) {
  const value = num(state?.state, 0);
  const attrs = state?.attributes ?? {};
  const step = Math.max(1, num(attrs.step, 1));
  const min = attrs.minimum != null ? num(attrs.minimum, 0) : attrs.min != null ? num(attrs.min, 0) : 0;
  const max = attrs.maximum != null ? num(attrs.maximum, Infinity) : attrs.max != null ? num(attrs.max, Infinity) : Infinity;
  return { value, step, min, max };
}

/** Milestones: the goal in four steps, or 10, 25, 50 and 100 without one. */
function milestones(goal?: number) {
  return goal && goal > 0 ? [0.25, 0.5, 0.75, 1].map((share) => Math.round(goal * share)) : [10, 25, 50, 100];
}

/** Adds (or takes away) points: set_value keeps any amount exact; counters without it step one by one. */
export async function addPoints(hass: HomeAssistant, entityId: string, amount: number): Promise<void> {
  const state = hass.states[entityId];
  if (!state || !amount) return;
  const { value, min, max } = pointsOf(state);
  const next = Math.min(max, Math.max(min, value + amount));
  const domain = entityId.split(".")[0];
  try {
    await hass.callService(domain, "set_value", { entity_id: entityId, value: next });
  } catch {
    const service = amount > 0 ? "increment" : "decrement";
    for (let index = 0; index < Math.abs(next - value); index += 1) await hass.callService(domain, service, { entity_id: entityId });
  }
}

function PointsCard({ entity, hass, language, onOpen }: CardProps) {
  const f = useMemo(() => familyText(language), [language]);
  const wide = useWideTile();
  const tall = useTallTile();
  return <div className={`device-tile fam fam--points ${wide ? "fam--wide" : ""} ${tall ? "fam--tall" : ""}`} onClick={(event) => { if (!(event.target as HTMLElement).closest("button")) onOpen(entity); }} role="group" aria-label={entity.name}>
    <PointsBody entity={entity} f={f} hass={hass} wide={wide} tall={tall} />
  </div>;
}

function PointsBody({ big = false, entity, f, hass, tall = false, wide = false }: { big?: boolean; entity: DiscoveredEntity; f: F; hass: HomeAssistant; tall?: boolean; wide?: boolean }) {
  const state = hass.states[entity.entity_id];
  const { value, step, min, max } = pointsOf(state);
  const goal = entity.family?.goal;
  const marks = milestones(goal);
  const target = goal && goal > 0 ? goal : marks.find((mark) => mark > value) ?? marks[marks.length - 1];
  const share = Math.max(0, Math.min(1, value / Math.max(1, target)));
  const reached = Boolean(goal && value >= goal);
  const level = 1 + marks.filter((mark) => value >= mark).length;
  const { burst, float, layer } = useEffects();
  const guard = useGuard(entity);
  const last = useRef(value);
  const [bump, setBump] = useState(0);
  // Any change (here, another screen or an automation) pops the number; going up throws stars, and
  // crossing a milestone or the goal throws confetti.
  useEffect(() => {
    const before = last.current;
    last.current = value;
    if (before === value) return;
    setBump((n) => n + 1);
    if (value > before) {
      burst("stars", 50, 42);
      if (marks.some((mark) => before < mark && value >= mark)) burst("confetti", 50, 30);
    }
  }, [value]); // eslint-disable-line react-hooks/exhaustive-deps
  const change = (amount: number) => guard(() => {
    float(`${amount > 0 ? "+" : "−"}${Math.abs(amount)}`, amount > 0 ? 70 : 30, 30, amount < 0);
    void addPoints(hass, entity.entity_id, amount);
  });
  const unavailable = !state || ["unavailable", "unknown"].includes(state.state);
  const R = 46; const C = 2 * Math.PI * R;
  return <div className={`fam-points ${big ? "fam-points--big" : ""} ${reached ? "fam-points--reached" : ""}`}>
    <div className="fam-head"><span className="fam-icon"><EntityIcon entity={entity} size={18} /></span><strong>{entity.name}</strong>{(wide || big) && <em>{f("level", { n: level })}</em>}</div>
    <div className="fam-points__main">
      <div className="fam-ring">
        <svg aria-hidden="true" viewBox="0 0 108 108"><circle className="fam-ring__track" cx="54" cy="54" r={R} /><circle className="fam-ring__bar" cx="54" cy="54" r={R} style={{ strokeDasharray: C, strokeDashoffset: C * (1 - share) }} /></svg>
        <span className="fam-ring__value"><b key={bump}>{unavailable ? "–" : Number.isInteger(value) ? value : value.toFixed(1)}</b><small>{f("points")}</small></span>
      </div>
      {(wide || big || tall) && <div className="fam-points__side">
        <div className="fam-stars">{marks.map((mark) => <span className={value >= mark ? "fam-star fam-star--on" : "fam-star"} key={mark} title={String(mark)}><HDIcon name="star" size={wide && !tall && !big ? 18 : 24} /><small>{mark}</small></span>)}</div>
        <p className="fam-points__goal">{reached ? f("goalReached") : goal ? `${f("goal", { n: goal })} · ${f("toGo", { n: Math.max(0, goal - value) })}` : f("toGo", { n: Math.max(0, target - value) })}</p>
      </div>}
    </div>
    <div className="fam-points__buttons">
      <button aria-label={f("remove")} disabled={unavailable || value <= min} onClick={() => change(-step)} type="button"><HDIcon name="minus" size={big ? 26 : 18} /></button>
      <button aria-label={f("add")} className="fam-plus" disabled={unavailable || value >= max} onClick={() => change(step)} type="button"><HDIcon name="plus" size={big ? 26 : 18} /></button>
      {big && <button className="fam-reset" disabled={unavailable || value === min} onClick={() => guard(() => void addPoints(hass, entity.entity_id, min - value))} type="button"><HDIcon name="refresh" size={16} />{f("reset")}</button>}
    </div>
    {layer}
  </div>;
}

/* ---------- plain numbers ---------- */

const POINT_UNITS = /^(pts?|points?|pontos?|puntos?|punkte?|punkty|punti|punten|po[aä]ng|puan|stars?|estrelas?|estrellas?|sterne?|⭐|★|x)\.?$/i;

/** Whether a counter or number helper shows as a plain number: as chosen in its details, else when it
 * has a unit that is not points (and no points goal). */
function showsNumber(entity: DiscoveredEntity, state?: HassEntity): boolean {
  if (entity.family?.style) return entity.family.style === "number";
  const unit = String(state?.attributes.unit_of_measurement ?? "").trim();
  return entity.domain === "input_number" && unit !== "" && !POINT_UNITS.test(unit) && !entity.family?.goal;
}

/** The icon of a plain number by its unit; null for points. */
export function numberIcon(entity: DiscoveredEntity, state?: HassEntity): IconName | null {
  if (!["counter", "input_number"].includes(entity.domain) || !showsNumber(entity, state)) return null;
  return /°|^k$/i.test(String(state?.attributes.unit_of_measurement ?? "").trim()) ? "thermometer" : "gauge";
}

const SETTLE = 600;

/** A number being changed: quick taps add up and go out as one call; the new value shows at once. */
function useNumber(entity: DiscoveredEntity, hass: HomeAssistant) {
  const state = hass.states[entity.entity_id];
  const attrs = state?.attributes ?? {};
  const step = num(attrs.step, 1) > 0 ? num(attrs.step, 1) : 1;
  const min = num(attrs.min ?? attrs.minimum ?? undefined, -Infinity);
  const max = num(attrs.max ?? attrs.maximum ?? undefined, Infinity);
  const real = Number(state?.state);
  const digits = Math.min(3, (String(step).split(".")[1] ?? "").length);
  const [draft, setDraft] = useState<number | null>(null);
  const timer = useRef<number | undefined>(undefined);
  const send = useRef<(() => void) | null>(null);
  // Home Assistant answered (or someone else changed it): its value is the one that counts.
  useEffect(() => { if (!send.current) setDraft(null); }, [state?.state]);
  useEffect(() => () => { window.clearTimeout(timer.current); send.current?.(); }, []);
  const value = draft ?? (Number.isFinite(real) ? real : 0);
  const set = (target: number) => {
    const next = Number(Math.min(max, Math.max(min, target)).toFixed(Math.max(digits, 3)));
    setDraft(next);
    window.clearTimeout(timer.current);
    send.current = () => {
      send.current = null;
      void hass.callService(entity.domain, "set_value", { entity_id: entity.entity_id, value: next }).catch(() => undefined);
      // The value went nowhere (refused, or already that): back to what Home Assistant says.
      timer.current = window.setTimeout(() => setDraft(null), 4000);
    };
    timer.current = window.setTimeout(() => send.current?.(), SETTLE);
  };
  return { attrs, digits, max, min, set, step, unavailable: !Number.isFinite(real), value };
}

function NumberCard({ entity, hass, language, onOpen }: CardProps) {
  const f = useMemo(() => familyText(language), [language]);
  const wide = useWideTile();
  const tall = useTallTile();
  return <div aria-label={entity.name} className={`device-tile fam fam--number ${wide ? "fam--wide" : ""} ${tall ? "fam--tall" : ""}`} onClick={(event) => { if (!(event.target as HTMLElement).closest("button, input")) onOpen(entity); }} role="group">
    <NumberBody entity={entity} f={f} hass={hass} language={language} />
  </div>;
}

function NumberBody({ big = false, entity, f, hass, language }: { big?: boolean; entity: DiscoveredEntity; f: F; hass: HomeAssistant; language?: string }) {
  const { attrs, digits, max, min, set, step, unavailable, value } = useNumber(entity, hass);
  const guard = useGuard(entity);
  const unit = String(attrs.unit_of_measurement ?? "");
  const shown = unavailable ? "–" : new Intl.NumberFormat(language, { minimumFractionDigits: digits, maximumFractionDigits: Math.max(digits, 2) }).format(value);
  const ranged = Number.isFinite(min) && Number.isFinite(max) && max > min;
  return <div className={`fam-number${big ? " fam-number--big" : ""}`}>
    {!big && <div className="fam-head"><span className="fam-icon">{entity.display_icon ? <EntityIcon entity={entity} size={18} /> : <HDIcon name={numberIcon(entity, hass.states[entity.entity_id]) ?? "gauge"} size={18} />}</span><strong>{entity.name}</strong></div>}
    <div className="fam-number__main">
      <button aria-label={f("less")} disabled={unavailable || value <= min} onClick={() => guard(() => set(value - step))} type="button"><HDIcon name="minus" size={big ? 26 : 18} /></button>
      <span className="fam-number__value"><b>{shown}</b>{unit && <small>{unit}</small>}</span>
      <button aria-label={f("more")} disabled={unavailable || value >= max} onClick={() => guard(() => set(value + step))} type="button"><HDIcon name="plus" size={big ? 26 : 18} /></button>
    </div>
    {big && ranged && <input aria-label={entity.name} className="fam-number__range" disabled={unavailable} max={max} min={min} onChange={(event) => { const next = Number(event.target.value); guard(() => set(next)); }} step={step} style={{ "--at": `${((value - min) / (max - min)) * 100}%` } as CSSProperties} type="range" value={value} />}
  </div>;
}

/* ---------- tasks ---------- */

interface TodoItem { uid: string; summary: string; status: string; due?: string; description?: string }

/** A list's items, live: Home Assistant sends every change; older versions are read again when the list's count changes. */
function useTodoItems(hass: HomeAssistant, entityId: string) {
  const [items, setItems] = useState<TodoItem[] | null>(null);
  const [live, setLive] = useState(false);
  const count = hass.states[entityId]?.state;
  const read = useCallback(() => {
    void hass.connection.sendMessagePromise<{ items?: TodoItem[] }>({ type: "todo/item/list", entity_id: entityId })
      .then((result) => setItems([...(result?.items ?? [])])).catch(() => setItems((current) => current ?? []));
  }, [entityId, hass.connection]);
  useEffect(() => {
    let cancelled = false;
    let stop: (() => void) | undefined;
    if (!hass.connection.subscribeMessage) { read(); return; }
    hass.connection.subscribeMessage<{ items?: TodoItem[] }>((message) => { if (!cancelled) { setItems([...(message?.items ?? [])]); setLive(true); } }, { type: "todo/item/subscribe", entity_id: entityId })
      .then((unsubscribe) => { if (cancelled) unsubscribe(); else stop = unsubscribe; })
      .catch(() => read());
    return () => { cancelled = true; stop?.(); };
  }, [entityId, hass.connection, read]);
  useEffect(() => { if (!live) read(); }, [count]); // eslint-disable-line react-hooks/exhaustive-deps
  return { items, read };
}

function TasksCard({ entity, hass, language, onOpen }: CardProps) {
  const f = useMemo(() => familyText(language), [language]);
  const wide = useWideTile();
  const tall = useTallTile();
  if (wide || tall) return <div className={`device-tile fam fam--tasks fam--wide ${tall ? "fam--tall" : ""}`} role="group" aria-label={entity.name}>
    <TaskList addable={tall} entity={entity} f={f} hass={hass} language={language} limit={tall ? 7 : 4} onOpen={() => onOpen(entity)} />
  </div>;
  return <TasksSmall entity={entity} f={f} hass={hass} onOpen={onOpen} />;
}

/** At 1×: the progress ring and the next task; a tap opens the whole list. */
function TasksSmall({ entity, f, hass, onOpen }: { entity: DiscoveredEntity; f: F; hass: HomeAssistant; onOpen: (entity: DiscoveredEntity) => void }) {
  const { items } = useTodoItems(hass, entity.entity_id);
  const open = (items ?? []).filter((item) => item.status !== "completed");
  const done = (items ?? []).length - open.length;
  const total = (items ?? []).length;
  const share = total ? done / total : 0;
  const R = 46; const C = 2 * Math.PI * R;
  return <button className={`device-tile fam fam--tasks ${total && !open.length ? "fam--done" : ""}`} onClick={() => onOpen(entity)} type="button">
    <div className="fam-head"><span className="fam-icon"><EntityIcon entity={entity} size={18} /></span><strong>{entity.name}</strong></div>
    <div className="fam-tasks__small">
      <div className="fam-ring fam-ring--small">
        <svg aria-hidden="true" viewBox="0 0 108 108"><circle className="fam-ring__track" cx="54" cy="54" r={R} /><circle className="fam-ring__bar" cx="54" cy="54" r={R} style={{ strokeDasharray: C, strokeDashoffset: C * (1 - share) }} /></svg>
        <span className="fam-ring__value">{total && !open.length ? <HDIcon name="check" size={26} /> : <b>{open.length}</b>}</span>
      </div>
      <span className="fam-tasks__next"><b>{items == null ? "" : total && !open.length ? f("allDone") : open[0]?.summary ?? f("nothingToDo")}</b>{total > 0 && <small>{f("tasksDone", { done, total })}</small>}</span>
    </div>
  </button>;
}

function TaskList({ addable = false, entity, f, full = false, hass, language, limit = 50, onOpen }: { addable?: boolean; entity: DiscoveredEntity; f: F; full?: boolean; hass: HomeAssistant; language?: string; limit?: number; onOpen?: () => void }) {
  const { items } = useTodoItems(hass, entity.entity_id);
  const { burst, float, layer } = useEffects();
  const guard = useGuard(entity);
  // Taps show at once (and animate) while Home Assistant catches up.
  const [local, setLocal] = useState<Record<string, string>>({});
  const [leaving, setLeaving] = useState<Set<string>>(new Set());
  const [text, setText] = useState("");
  const [celebrate, setCelebrate] = useState(false);
  const statusOf = (item: TodoItem) => local[item.uid] ?? item.status;
  useEffect(() => { setLocal((current) => Object.fromEntries(Object.entries(current).filter(([uid, status]) => (items ?? []).some((item) => item.uid === uid && item.status !== status)))); }, [items]);
  const list = items ?? [];
  const open = list.filter((item) => statusOf(item) !== "completed" || leaving.has(item.uid));
  const done = list.filter((item) => statusOf(item) === "completed" && !leaving.has(item.uid));
  const total = list.length;
  const doneCount = list.filter((item) => statusOf(item) === "completed").length;
  const pointsTo = entity.family?.points && hass.states[entity.family.points] ? entity.family.points : undefined;
  const each = Math.max(1, entity.family?.each ?? 1);
  const box = useRef<HTMLDivElement>(null);
  const where = (element: HTMLElement | null) => {
    const outer = box.current?.getBoundingClientRect(); const inner = element?.getBoundingClientRect();
    if (!outer || !inner) return { x: 50, y: 50 };
    return { x: ((inner.left + inner.width / 2 - outer.left) / outer.width) * 100, y: ((inner.top + inner.height / 2 - outer.top) / outer.height) * 100 };
  };
  const toggle = (item: TodoItem, element: HTMLElement | null) => guard(() => {
    const completing = statusOf(item) !== "completed";
    setLocal((current) => ({ ...current, [item.uid]: completing ? "completed" : "needs_action" }));
    void hass.callService("todo", "update_item", { entity_id: entity.entity_id, item: item.uid, status: completing ? "completed" : "needs_action" });
    const spot = where(element);
    if (completing) {
      burst("stars", spot.x, spot.y);
      setLeaving((current) => new Set(current).add(item.uid));
      window.setTimeout(() => setLeaving((current) => { const next = new Set(current); next.delete(item.uid); return next; }), 900);
      if (doneCount + 1 === total) { window.setTimeout(() => { burst("confetti", 50, 35); setCelebrate(true); window.setTimeout(() => setCelebrate(false), 2600); }, 450); }
    }
    if (pointsTo) { float(`${completing ? "+" : "−"}${each}`, Math.min(85, spot.x + 18), spot.y - 6, !completing); void addPoints(hass, pointsTo, completing ? each : -each); }
  });
  const add = (event: FormEvent) => {
    event.preventDefault();
    const summary = text.trim();
    if (!summary) return;
    guard(() => { void hass.callService("todo", "add_item", { entity_id: entity.entity_id, item: summary }); setText(""); });
  };
  const shown = open.slice(0, limit);
  const more = open.length - shown.length;
  const share = total ? doneCount / total : 0;
  const dueText = (item: TodoItem) => {
    if (!item.due) return "";
    const date = new Date(item.due.length <= 10 ? `${item.due}T00:00:00` : item.due);
    if (Number.isNaN(+date)) return "";
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const days = Math.round((new Date(date).setHours(0, 0, 0, 0) - +today) / 86_400_000);
    return days === 0 ? f("today") : days === 1 ? f("tomorrow") : new Intl.DateTimeFormat(language || undefined, { day: "numeric", month: "short" }).format(date);
  };
  return <div className={`fam-tasks ${full ? "fam-tasks--full" : ""}`} ref={box}>
    <div className="fam-head">
      <span className="fam-icon"><EntityIcon entity={entity} size={18} /></span>
      {onOpen ? <button className="fam-head__name" onClick={onOpen} type="button"><strong>{entity.name}</strong></button> : <strong>{entity.name}</strong>}
      {total > 0 && <em>{f("tasksDone", { done: doneCount, total })}</em>}
    </div>
    {total > 0 && <div className="fam-progress"><i style={{ width: `${share * 100}%` }} /></div>}
    {items == null ? <span className="mini-spinner" />
      : open.length === 0 ? <div className={total ? "fam-empty fam-empty--done" : "fam-empty"}><HDIcon name={total ? "check" : "list"} size={28} /><b>{total ? f("allDone") : f("nothingToDo")}</b>{total > 0 && <small>{f("allDoneSub")}</small>}</div>
        : <ul className="fam-items">{shown.map((item) => {
          const checked = statusOf(item) === "completed";
          return <li className={`${checked ? "fam-item fam-item--done" : "fam-item"} ${leaving.has(item.uid) ? "fam-item--leaving" : ""}`} key={item.uid}>
            <button aria-pressed={checked} className="fam-check" onClick={(event) => toggle(item, event.currentTarget)} type="button">
              <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 12.5l4.2 4.2L19 7" /></svg>
            </button>
            <span className="fam-item__text">{item.summary}{(item.due || pointsTo) && <small>{dueText(item)}{item.due && pointsTo ? " · " : ""}{pointsTo ? `+${each}` : ""}</small>}</span>
          </li>;
        })}</ul>}
    {more > 0 && onOpen && <button className="fam-more" onClick={onOpen} type="button">+{more}</button>}
    {(full || addable) && <form className={full ? "fam-add" : "fam-add fam-add--card"} onSubmit={add}><input aria-label={f("addTask")} onChange={(event) => setText(event.target.value)} placeholder={f("newTask")} value={text} /><button aria-label={f("addTask")} disabled={!text.trim()} type="submit"><HDIcon name="plus" size={20} /></button></form>}
    {full && done.length > 0 && <details className="fam-done">
      <summary>{f("completed", { n: done.length })}</summary>
      <ul className="fam-items">{done.map((item) => <li className="fam-item fam-item--done" key={item.uid}>
        <button aria-pressed className="fam-check" onClick={(event) => toggle(item, event.currentTarget)} type="button"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 12.5l4.2 4.2L19 7" /></svg></button>
        <span className="fam-item__text">{item.summary}</span>
      </li>)}</ul>
      <button className="fam-clear" onClick={() => guard(() => void hass.callService("todo", "remove_completed_items", { entity_id: entity.entity_id }))} type="button"><HDIcon name="trash" size={15} />{f("clearDone")}</button>
    </details>}
    {celebrate && <div className="fam-cheer" role="status"><HDIcon name="star" size={30} /><b>{f("allDone")}</b></div>}
    {layer}
  </div>;
}

/* ---------- calendar ---------- */

function useEvents(hass: HomeAssistant, entityId: string, days: number) {
  const [events, setEvents] = useState<CalendarEvent[] | null>(null);
  const [color, setColor] = useState(() => fallbackColor(entityId));
  useEffect(() => {
    if (!hass.callApi) { setEvents([]); return; }
    let cancelled = false;
    const load = () => {
      const start = new Date(); start.setHours(0, 0, 0, 0);
      const end = new Date(start.getTime() + days * 86_400_000);
      void fetchEvents(hass, [{ id: entityId, name: "", color: "" }], start, end).then((list) => { if (!cancelled) setEvents(list.filter((event) => event.end > new Date() || event.allDay && event.end > start)); });
    };
    load();
    void calendarColors(hass, [entityId]).then((colors) => { if (!cancelled && colors[entityId]) setColor(colors[entityId]); });
    const timer = window.setInterval(load, 5 * 60_000);
    return () => { cancelled = true; window.clearInterval(timer); };
  }, [entityId, days, hass.connection]); // eslint-disable-line react-hooks/exhaustive-deps
  return { events, color };
}

function useNow(ms = 30_000) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => { const timer = window.setInterval(() => setNow(Date.now()), ms); return () => window.clearInterval(timer); }, [ms]);
  return now;
}

function CalendarCard({ entity, hass, language, onOpen }: CardProps) {
  const f = useMemo(() => familyText(language), [language]);
  const wide = useWideTile();
  const tall = useTallTile();
  const days = entity.family?.days ?? 7;
  if (wide || tall) return <div className={`device-tile fam fam--calendar fam--wide ${tall ? "fam--tall" : ""}`} onClick={(event) => { if (!(event.target as HTMLElement).closest("button")) onOpen(entity); }} role="group" aria-label={entity.name}>
    <EventList days={days} entity={entity} f={f} hass={hass} language={language} limit={tall ? 8 : 3} />
  </div>;
  return <CalendarSmall days={days} entity={entity} f={f} hass={hass} language={language} onOpen={onOpen} />;
}

const timeFormat = (language?: string) => new Intl.DateTimeFormat(language || undefined, { hour: "numeric", minute: "2-digit" });
function untilText(ms: number, f: F) {
  const minutes = Math.max(1, Math.round(ms / 60_000));
  return f("inTime", { t: minutes < 60 ? `${minutes} min` : minutes < 48 * 60 ? `${Math.round(minutes / 60)} h` : `${Math.round(minutes / 1440)} d` });
}

/** At 1×: what is on now, or the next event, with how long until it. */
function CalendarSmall({ days, entity, f, hass, language, onOpen }: { days: number; entity: DiscoveredEntity; f: F; hass: HomeAssistant; language?: string; onOpen: (entity: DiscoveredEntity) => void }) {
  const { events, color } = useEvents(hass, entity.entity_id, days);
  const now = useNow();
  const next = (events ?? []).find((event) => !event.allDay && +event.end > now) ?? (events ?? [])[0];
  const live = next && !next.allDay && +next.start <= now && +next.end > now;
  const time = timeFormat(language);
  const day = new Date(now); day.setHours(0, 0, 0, 0);
  const when = !next ? "" : next.allDay ? f("allDay") : live ? f("untilTime", { t: time.format(next.end) }) : +next.start - now < 12 * 3_600_000 ? untilText(+next.start - now, f) : dayLabel(next.start, +day, f, language) + " · " + time.format(next.start);
  return <button className={`device-tile fam fam--calendar ${live ? "fam--live" : ""}`} onClick={() => onOpen(entity)} style={{ "--cal": color } as CSSProperties} type="button">
    <div className="fam-head"><span className="fam-icon"><EntityIcon entity={entity} size={18} /></span><strong>{entity.name}</strong></div>
    <div className="fam-cal__next">
      {events == null ? <span className="mini-spinner" /> : next ? <>
        {live && <em className="fam-live"><i />{f("now")}</em>}
        <b>{next.title}</b><small>{when}</small>
      </> : <small>{f("noEvents")}</small>}
    </div>
  </button>;
}

function dayLabel(date: Date, today: number, f: F, language?: string) {
  const start = new Date(date); start.setHours(0, 0, 0, 0);
  const days = Math.round((+start - today) / 86_400_000);
  if (days <= 0) return f("today");
  if (days === 1) return f("tomorrow");
  return new Intl.DateTimeFormat(language || undefined, { weekday: "short", day: "numeric", month: "short" }).format(date);
}

function EventList({ days, entity, f, hass, language, limit }: { days: number; entity: DiscoveredEntity; f: F; hass: HomeAssistant; language?: string; limit: number }) {
  const { events, color } = useEvents(hass, entity.entity_id, days);
  const now = useNow();
  const time = timeFormat(language);
  const today = new Date(now); today.setHours(0, 0, 0, 0);
  const shown = (events ?? []).slice(0, limit);
  const groups: { label: string; items: CalendarEvent[] }[] = [];
  for (const event of shown) {
    const label = dayLabel(event.allDay || +event.start < +today ? new Date(Math.max(+event.start, +today)) : event.start, +today, f, language);
    const group = groups[groups.length - 1];
    if (group && group.label === label) group.items.push(event); else groups.push({ label, items: [event] });
  }
  const rows: ReactNode[] = groups.map((group, index) => <div className="fam-day" key={group.label} style={{ "--i": index } as CSSProperties}>
    <span className="fam-day__label">{group.label}</span>
    {group.items.map((event, at) => {
      const live = !event.allDay && +event.start <= now && +event.end > now;
      const share = live ? (now - +event.start) / Math.max(1, +event.end - +event.start) : 0;
      return <div className={live ? "fam-event fam-event--live" : "fam-event"} key={`${event.title}${+event.start}${at}`}>
        <i className="fam-event__bar" />
        <span className="fam-event__time">{event.allDay ? f("allDay") : time.format(event.start)}</span>
        <span className="fam-event__title">{event.title}{event.location && <small>{event.location}</small>}{live && <span className="fam-event__progress"><b style={{ width: `${share * 100}%` }} /></span>}</span>
        {live && <em className="fam-live"><i />{f("now")}</em>}
      </div>;
    })}
  </div>);
  return <div className="fam-cal" style={{ "--cal": color } as CSSProperties}>
    <div className="fam-head"><span className="fam-icon"><EntityIcon entity={entity} size={18} /></span><strong>{entity.name}</strong></div>
    {events == null ? <span className="mini-spinner" /> : rows.length ? <div className="fam-days">{rows}</div> : <div className="fam-empty"><HDIcon name="calendar" size={28} /><b>{f("noEvents")}</b></div>}
  </div>;
}

/* ---------- options ---------- */

/** In the details' options: the points goal, the counter that earns points from tasks, and the days a calendar shows. */
export function FamilyOptionsRows({ entity, hass, language }: { entity: DiscoveredEntity; hass: HomeAssistant; language?: string }) {
  const f = useMemo(() => familyText(language), [language]);
  const customize = useCustomize();
  if (!customize || !FAMILY_DOMAINS.has(entity.domain)) return null;
  const own: FamilyOptions = customize.lookup(entity.entity_id)?.family ?? {};
  const set = (patch: Partial<FamilyOptions>) => {
    const next = Object.fromEntries(Object.entries({ ...own, ...patch }).filter(([, value]) => value !== undefined && value !== "" && value !== 0)) as FamilyOptions;
    customize.setEntity(entity.entity_id, { family: Object.keys(next).length ? next : undefined });
  };
  const counters = Object.keys(hass.states).filter((id) => id.startsWith("counter.") || id.startsWith("input_number.")).sort();
  const label = (id: string) => String(hass.states[id]?.attributes.friendly_name ?? id);
  const numberField = (value: number | undefined, onChange: (value: number | undefined) => void, aria: string, max: number) =>
    <input aria-label={aria} className="st-input st-input--framed fam-opt__num" inputMode="numeric" max={max} min={1} onChange={(event) => { const n = Math.round(Number(event.target.value)); onChange(Number.isFinite(n) && n > 0 ? Math.min(max, n) : undefined); }} placeholder="–" type="number" value={value ?? ""} />;
  if (entity.domain === "counter" || entity.domain === "input_number") {
    const plain = showsNumber({ ...entity, family: own }, hass.states[entity.entity_id]);
    return <>
      <div className="hd-detail__confirm hd-detail__choice"><span><b>{f("optStyle")}</b><small>{f("optStyleHint")}</small></span><HDSegmented ariaLabel={f("optStyle")} onChange={(style) => set({ style: style as "points" | "number" })} options={[{ value: "number", label: f("styleNumber") }, { value: "points", label: f("stylePoints") }]} value={plain ? "number" : "points"} /></div>
      {!plain && <div className="hd-detail__confirm hd-detail__choice"><span><b>{f("optGoal")}</b><small>{f("optGoalHint")}</small></span>{numberField(own.goal, (goal) => set({ goal }), f("optGoal"), 100000)}</div>}
    </>;
  }
  if (entity.domain === "calendar") return <div className="hd-detail__confirm hd-detail__choice"><span><b>{f("optDays")}</b><small>{f("optDaysHint")}</small></span>{numberField(own.days, (days) => set({ days }), f("optDays"), 30)}</div>;
  return <div className="hd-detail__confirm hd-detail__choice"><span><b>{f("optTaskPoints")}</b><small>{f("optTaskPointsHint")}</small></span>
    <div className="fam-opt__row">
      <select aria-label={f("optTaskPoints")} className="st-input st-input--framed" onChange={(event) => set({ points: event.target.value || undefined })} value={own.points ?? ""}>
        <option value="">{f("optTaskPointsNone")}</option>
        {counters.map((id) => <option key={id} value={id}>{label(id)}</option>)}
      </select>
      {own.points && <label className="fam-opt__each"><small>{f("optTaskPointsEach")}</small>{numberField(own.each, (each) => set({ each }), f("optTaskPointsEach"), 1000)}</label>}
    </div>
  </div>;
}

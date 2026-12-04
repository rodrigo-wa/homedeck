import { Children, isValidElement, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import type { CSSProperties, PointerEvent as ReactPointerEvent, ReactNode } from "react";
import { HDIcon, type IconName } from "./HDIcon";
import { defaultYear, homedeckEntities, loadRecap, RECAP_SECTIONS, recapKind, recapScope, type Bucket, type RecapData, type RecapPeriod, type Ranked, type RecapSection } from "../recap";
import type { HomeDeckConfig } from "../types/config";
import type { DiscoveryResponse } from "../types/discovery";
import { recapText, type RecapKey } from "../recap-i18n";
import type { HomeAssistant } from "../types/home-assistant";
import { useEscape } from "../useEscape";

// The Recap: a story of the year that plays like a set of stories (tap to go on, hold to pause), then a
// dashboard of everything Home Assistant remembers, with a button to play the story again.

type R = (key: RecapKey, vars?: Record<string, string | number>) => string;

const SEEN = (year: number) => `hd-recap-story-${year}`;
const seen = (year: number) => { try { return localStorage.getItem(SEEN(year)) === "1"; } catch { return false; } };
const markSeen = (year: number) => { try { localStorage.setItem(SEEN(year), "1"); } catch { /* private window */ } };

/** The floating button that opens the Recap; it glows until this year's story has been seen. */
export function RecapButton({ language, onOpen }: { language?: string; onOpen: () => void }) {
  const r = useMemo(() => recapText(language), [language]);
  const year = defaultYear();
  const fresh = !seen(year);
  return <button aria-label={r("open", { year })} className={fresh ? "rc-fab rc-fab--new" : "rc-fab"} onClick={onOpen} title={r("open", { year })} type="button">
    <span className="rc-fab__ring" aria-hidden="true" />
    <Spark size={20} />
    {fresh && <span className="rc-fab__dot" aria-hidden="true" />}
  </button>;
}

function Spark({ size = 22 }: { size?: number }) {
  return <svg aria-hidden="true" fill="none" height={size} viewBox="0 0 24 24" width={size}>
    <path d="M12 2.5c.6 4.6 2.9 6.9 7.5 7.5-4.6.6-6.9 2.9-7.5 7.5-.6-4.6-2.9-6.9-7.5-7.5 4.6-.6 6.9-2.9 7.5-7.5Z" fill="currentColor" />
    <path d="M19 15.5c.3 2 1.2 2.9 3.2 3.2-2 .3-2.9 1.2-3.2 3.2-.3-2-1.2-2.9-3.2-3.2 2-.3 2.9-1.2 3.2-3.2Z" fill="currentColor" opacity=".75" />
  </svg>;
}

type RecapChoices = NonNullable<HomeDeckConfig["recap"]>;

/** The panel's own box on screen, so the Recap sits beside Home Assistant's sidebar instead of under it. */
function usePanelBox(ref: React.RefObject<HTMLDivElement | null>): CSSProperties {
  const [box, setBox] = useState<CSSProperties>({});
  useLayoutEffect(() => {
    const root = ref.current?.getRootNode();
    const host = root instanceof ShadowRoot ? (root.host as HTMLElement) : null;
    if (!host) return;
    const measure = () => {
      const rect = host.getBoundingClientRect();
      setBox({ left: Math.max(0, Math.round(rect.left)), right: Math.max(0, Math.round(window.innerWidth - rect.right)) });
    };
    measure();
    const observer = typeof ResizeObserver === "function" ? new ResizeObserver(measure) : null;
    observer?.observe(host);
    window.addEventListener("resize", measure);
    return () => { observer?.disconnect(); window.removeEventListener("resize", measure); };
  }, [ref]);
  return box;
}

export function Recap({ config, hass, language, onChoices, onClose, rooms }: { config: HomeDeckConfig; hass: HomeAssistant; language?: string; onChoices: (choices: RecapChoices) => void; onClose: () => void; rooms: DiscoveryResponse["rooms"] }) {
  const r = useMemo(() => recapText(language), [language]);
  const year = defaultYear();
  const [period, setPeriod] = useState<RecapPeriod>({ kind: "year", year });
  const [data, setData] = useState<RecapData | null>(null);
  const [busy, setBusy] = useState(true);
  const [progress, setProgress] = useState(0);
  const [failed, setFailed] = useState(false);
  const [mode, setMode] = useState<"story" | "board">(() => (seen(year) ? "board" : "story"));
  const [replay, setReplay] = useState(0);
  const [customizing, setCustomizing] = useState(false);
  const fmt = useFormat(language);
  const stage = useRef<HTMLDivElement>(null);
  const box = usePanelBox(stage);
  const scope = useMemo(() => recapScope(config, rooms, hass), [config, rooms, hass.states]); // eslint-disable-line react-hooks/exhaustive-deps
  const scopeRef = useRef(scope);
  scopeRef.current = scope;
  const hidden = useMemo(() => new Set(config.recap?.hidden ?? []), [config.recap?.hidden]);

  // Changing the period or what counts keeps the dashboard on screen while the new numbers load.
  useEffect(() => {
    let cancelled = false;
    setBusy(true); setFailed(false); setProgress(0);
    loadRecap(hass, period, scopeRef.current, (share) => { if (!cancelled) setProgress(share); })
      .then((result) => { if (!cancelled) { setData(result); setBusy(false); } })
      .catch(() => { if (!cancelled) { setFailed(true); setBusy(false); } });
    return () => { cancelled = true; };
  }, [hass.connection, period, scope.key]);

  useEffect(() => {
    const root = document.documentElement;
    const before = root.style.overflow;
    root.style.overflow = "hidden";
    return () => { root.style.overflow = before; };
  }, []);

  useEscape(() => { if (customizing) setCustomizing(false); else onClose(); });
  const title = period.kind === "year" ? r("title", { year: period.year }) : r(period.days === 7 ? "last7" : "last30");
  const finishStory = () => { if (period.kind === "year") markSeen(period.year); setMode("board"); };

  return <div className="rc" ref={stage} role="dialog" aria-modal="true" aria-label={title} style={box}>
    {!data || (failed && !data) ? <Loading failed={failed} onClose={onClose} progress={progress} r={r} />
      : mode === "story" && !busy ? <Story data={data} fmt={fmt} hidden={hidden} key={replay} onBoard={finishStory} onLast={() => { if (period.kind === "year") markSeen(period.year); }} onClose={() => { finishStory(); onClose(); }} period={period} r={r} title={title} />
        : mode === "story" ? <Loading failed={failed} onClose={onClose} progress={progress} r={r} />
          : <Board busy={busy} data={data} fmt={fmt} hidden={hidden} onClose={onClose} onCustomize={() => setCustomizing(true)} onPeriod={setPeriod} onReplay={() => { setReplay((n) => n + 1); setMode("story"); }} period={period} progress={progress} r={r} title={title} year={year} />}
    {customizing && <Customize base={homedeckEntities(config, rooms, hass)} choices={config.recap ?? { include: [], exclude: [], hidden: [] }} hass={hass} onClose={() => setCustomizing(false)} onSave={(choices) => { onChoices(choices); setCustomizing(false); }} r={r} />}
  </div>;
}

const SECTION_LABEL: Record<RecapSection, RecapKey> = {
  activity: "secActivity", energy: "secEnergy", lights: "lightsTitle", automations: "autoTitle", appliances: "appliancesTitle", doors: "doorsTitle", motion: "motionTitle", covers: "coversTitle",
  climate: "climateTitle", scenes: "scenesTitle", security: "securityTitle", media: "mediaTitle", temperature: "tempTitle", people: "peopleTitle", records: "recordsTitle", offline: "offlineTitle",
};
const KIND_ORDER: RecapSection[] = ["lights", "appliances", "doors", "motion", "covers", "security", "climate", "media", "scenes", "automations", "temperature", "people"];

/** What the Recap shows: its sections, and each entity it counts (HomeDeck's by default), added or left out. */
function Customize({ base, choices, hass, onClose, onSave, r }: { base: Set<string>; choices: RecapChoices; hass: HomeAssistant; onClose: () => void; onSave: (choices: RecapChoices) => void; r: R }) {
  const [hiddenSections, setHiddenSections] = useState(() => new Set(choices.hidden));
  const [include, setInclude] = useState(() => new Set(choices.include));
  const [exclude, setExclude] = useState(() => new Set(choices.exclude));
  const [query, setQuery] = useState("");
  const [all, setAll] = useState(false);
  const byDefault = (id: string) => base.has(id) || (id.startsWith("automation.") && hass.states[id]?.state === "on");
  const counted = (id: string) => (byDefault(id) || include.has(id)) && !exclude.has(id);
  const toggle = (id: string, on: boolean) => {
    const nextInclude = new Set(include); const nextExclude = new Set(exclude);
    nextInclude.delete(id); nextExclude.delete(id);
    if (on && !byDefault(id)) nextInclude.add(id);
    if (!on && byDefault(id)) nextExclude.add(id);
    setInclude(nextInclude); setExclude(nextExclude);
  };
  const groups = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const map = new Map<string, { id: string; name: string }[]>();
    for (const id of Object.keys(hass.states)) {
      const kind = recapKind(hass, id);
      if (!kind) continue;
      if (!all && !needle && !counted(id) && !base.has(id)) continue;
      const name = String(hass.states[id].attributes.friendly_name ?? id);
      if (needle && !`${name} ${id}`.toLowerCase().includes(needle)) continue;
      map.set(kind, [...(map.get(kind) ?? []), { id, name }]);
    }
    for (const list of map.values()) list.sort((a, b) => a.name.localeCompare(b.name));
    return KIND_ORDER.filter((kind) => map.has(kind)).map((kind) => ({ kind, items: map.get(kind) ?? [] }));
  }, [hass.states, query, all, include, exclude]); // eslint-disable-line react-hooks/exhaustive-deps

  return <div className="rc-custom" role="dialog" aria-modal="true" aria-label={r("customize")}>
    <div className="rc-custom__card">
      <header className="rc-custom__head">
        <h2>{r("customize")}</h2>
        <button className="rc-chip" onClick={onClose} type="button">{r("cancel")}</button>
        <button className="rc-chip rc-chip--play" onClick={() => onSave({ include: [...include], exclude: [...exclude], hidden: [...hiddenSections] })} type="button"><HDIcon name="check" size={16} />{r("done")}</button>
      </header>
      <div className="rc-custom__body">
        <h4>{r("sections")}</h4>
        <div className="rc-custom__sections">{RECAP_SECTIONS.map((section) => {
          const on = !hiddenSections.has(section);
          return <button aria-pressed={on} key={section} onClick={() => { const next = new Set(hiddenSections); if (on) next.add(section); else next.delete(section); setHiddenSections(next); }} type="button">
            {on && <HDIcon name="check" size={14} />}{r(SECTION_LABEL[section])}
          </button>;
        })}</div>
        <h4>{r("items")}</h4>
        <p className="rc-custom__note">{r("scopeNote")}</p>
        <div className="rc-custom__tools">
          <input aria-label={r("search")} onChange={(event) => setQuery(event.target.value)} placeholder={r("search")} type="search" value={query} />
          <div className="rc-seg" role="group">
            <button aria-pressed={!all} onClick={() => setAll(false)} type="button">{r("inHomeDeck")}</button>
            <button aria-pressed={all} onClick={() => setAll(true)} type="button">{r("allItems")}</button>
          </div>
        </div>
        {groups.length === 0 && <p className="rc-custom__note">{r("nothingFound")}</p>}
        {groups.map((group) => <section className="rc-custom__group" key={group.kind}>
          <h5>{r(SECTION_LABEL[group.kind as RecapSection])}<em>{group.items.filter((item) => counted(item.id)).length}/{group.items.length}</em></h5>
          {group.items.map((item) => {
            const on = counted(item.id);
            const changed = on !== byDefault(item.id);
            return <label className="rc-custom__item" key={item.id}>
              <span><strong>{item.name}</strong><small>{item.id}{changed && <b>{on ? r("added") : r("leftOut")}</b>}</small></span>
              <input checked={on} onChange={(event) => toggle(item.id, event.target.checked)} type="checkbox" />
              <i aria-hidden="true" />
            </label>;
          })}
        </section>)}
        {(include.size > 0 || exclude.size > 0 || hiddenSections.size > 0) && <button className="rc-chip rc-custom__reset" onClick={() => { setInclude(new Set()); setExclude(new Set()); setHiddenSections(new Set()); }} type="button"><HDIcon name="refresh" size={16} />{r("reset")}</button>}
      </div>
    </div>
  </div>;
}

function Loading({ failed, onClose, progress, r }: { failed: boolean; onClose: () => void; progress: number; r: R }) {
  return <div className="rc-loading">
    <button aria-label={r("close")} className="rc-close" onClick={onClose} type="button"><HDIcon name="close" size={20} /></button>
    <div className="rc-orb" aria-hidden="true"><i /><i /><i /></div>
    <p>{failed ? r("failed") : r("loading")}</p>
    {!failed && <div className="rc-loading__bar"><span style={{ width: `${Math.round(progress * 100)}%` }} /></div>}
  </div>;
}

/* ---------- formatting ---------- */

type Fmt = ReturnType<typeof useFormat>;

function useFormat(language?: string) {
  return useMemo(() => {
    const lang = language || undefined;
    const int = new Intl.NumberFormat(lang, { maximumFractionDigits: 0 });
    const one = new Intl.NumberFormat(lang, { maximumFractionDigits: 1 });
    const compact = new Intl.NumberFormat(lang, { notation: "compact", maximumFractionDigits: 1 });
    const day = new Intl.DateTimeFormat(lang, { day: "numeric", month: "long" });
    const dayShort = new Intl.DateTimeFormat(lang, { day: "numeric", month: "short" });
    const month = new Intl.DateTimeFormat(lang, { month: "short" });
    const monthLong = new Intl.DateTimeFormat(lang, { month: "long" });
    const weekday = new Intl.DateTimeFormat(lang, { weekday: "short" });
    const weekdayLong = new Intl.DateTimeFormat(lang, { weekday: "long" });
    const n = (value: number) => (Math.abs(value) >= 100 ? int.format(value) : one.format(value));
    return {
      n, int: (value: number) => int.format(value), compact: (value: number) => (Math.abs(value) >= 10_000 ? compact.format(value) : int.format(value)),
      day: (t: number) => day.format(t), dayShort: (t: number) => dayShort.format(t), month: (t: number) => month.format(t).replace(".", ""), monthLong: (t: number) => monthLong.format(t),
      weekday: (index: number) => weekday.format(new Date(2024, 0, 7 + index)), weekdayLong: (t: number) => weekdayLong.format(t),
      hour: (h: number) => `${String(h).padStart(2, "0")}h`,
    };
  }, [language]);
}

/** Hours read as hours, or minutes under one. */
function duration(hours: number, fmt: Fmt, r: R) {
  if (hours < 1) return r("minutes", { n: fmt.int(hours * 60) });
  return r("hours", { n: fmt.n(hours) });
}

function useCount(target: number, run: boolean, ms = 1500) {
  const [value, setValue] = useState(run ? 0 : target);
  useEffect(() => {
    if (!run || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) { setValue(target); return; }
    let frame = 0; const begin = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - begin) / ms);
      setValue(target * (1 - Math.pow(1 - p, 4)));
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, run, ms]);
  return value;
}

function Count({ value, fmt, run = true }: { value: number; fmt: Fmt; run?: boolean }) {
  const current = useCount(value, run);
  return <>{value >= 100 || Number.isInteger(value) ? fmt.int(current) : fmt.n(current)}</>;
}

/* ---------- the story ---------- */

interface Slide { id: string; section?: RecapSection; hue: [string, string, string]; body: ReactNode }

const SLIDE_MS = 7000;

function Story({ data, fmt, hidden, onBoard, onClose, onLast, period, r, title }: { data: RecapData; fmt: Fmt; hidden: Set<string>; onBoard: () => void; onClose: () => void; onLast: () => void; period: RecapPeriod; r: R; title: string }) {
  const slides = useMemo(() => buildSlides(data, fmt, r, period, title, onBoard).filter((slide) => !slide.section || !hidden.has(slide.section)), [data, fmt, r, period, title, onBoard, hidden]);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const hold = useRef<{ timer: number; held: boolean } | null>(null);
  const last = index === slides.length - 1;
  useEffect(() => { if (last) onLast(); }, [last]); // eslint-disable-line react-hooks/exhaustive-deps
  const go = useCallback((step: number) => setIndex((current) => Math.max(0, Math.min(slides.length - 1, current + step))), [slides.length]);

  useEffect(() => {
    const key = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") go(1);
      else if (event.key === "ArrowLeft") go(-1);
      else if (event.key === " ") { event.preventDefault(); setPaused((p) => !p); }
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [go]);

  const down = (event: ReactPointerEvent) => {
    if ((event.target as HTMLElement).closest("button")) return;
    const timer = window.setTimeout(() => { if (hold.current) { hold.current.held = true; setPaused(true); } }, 220);
    hold.current = { timer, held: false };
  };
  const up = (event: ReactPointerEvent) => {
    const state = hold.current; hold.current = null;
    if (!state) return;
    window.clearTimeout(state.timer);
    if (state.held) { setPaused(false); return; }
    const box = (event.currentTarget as HTMLElement).getBoundingClientRect();
    go(event.clientX - box.left < box.width * 0.3 ? -1 : 1);
  };

  const slide = slides[index];
  return <div className={paused ? "rc-story rc-story--paused" : "rc-story"} onPointerCancel={() => { hold.current = null; setPaused(false); }} onPointerDown={down} onPointerUp={up}
    style={{ "--h1": slide.hue[0], "--h2": slide.hue[1], "--h3": slide.hue[2] } as CSSProperties}>
    <div className="rc-sky" aria-hidden="true"><i /><i /><i /><b /></div>
    <div className="rc-bars">
      {slides.map((item, at) => <span key={item.id}><i className={at < index ? "rc-bars--done" : at === index && !last ? "rc-bars--run" : at === index ? "rc-bars--done" : ""}
        onAnimationEnd={at === index ? () => go(1) : undefined} style={{ animationDuration: `${SLIDE_MS}ms` }} /></span>)}
    </div>
    <div className="rc-story__top">
      <span className="rc-brand"><Spark size={16} />{title}</span>
      <span className="rc-story__actions">
        <button className="rc-chip" onClick={onBoard} type="button">{r("skip")}</button>
        <button aria-label={r("close")} className="rc-close rc-close--inline" onClick={onClose} type="button"><HDIcon name="close" size={20} /></button>
      </span>
    </div>
    <section aria-live="polite" className="rc-slide" key={slide.id}>
      {slide.section && HISTORY_SECTIONS.has(slide.section) && isPartial(data) && <span className="rc-range rc-in" style={d(0)}><HDIcon name="calendar" size={14} />{rangeText(data, fmt, r)}</span>}
      {slide.body}
    </section>
  </div>;
}

const d = (n: number) => ({ "--d": n } as CSSProperties);
const DAY_MS = 86_400_000;
/** The stats that come from the detailed history (not energy or temperatures, which cover the whole period). */
const HISTORY_SECTIONS = new Set<RecapSection>(["activity", "lights", "automations", "appliances", "doors", "motion", "covers", "climate", "scenes", "security", "media", "people", "offline"]);
const isPartial = (data: RecapData) => data.historyDays < (data.end - data.start) / DAY_MS - 1.5;
function rangeText(data: RecapData, fmt: Fmt, r: R): string {
  return data.memory.savedDays > 0 && data.historyFrom != null ? r("sinceDate", { date: fmt.day(data.historyFrom) }) : r("rangeDays", { n: fmt.int(Math.max(1, Math.round(data.historyDays))) });
}
/** What the Recap says about its memory: kept by HomeDeck, turned off, or a Pro feature. */
function memoryText(data: RecapData, fmt: Fmt, r: R): string {
  const memory = data.memory;
  if (memory.keeping) return memory.first ? r("memKeeping", { date: fmt.day(memory.first) }) : r("memKeepingSoon");
  return memory.pro ? r("memOff") : r("memFree");
}

/** The year as a bar: what HomeDeck kept, what Home Assistant still has, and what is still to come. */
function Coverage({ data, fmt, r }: { data: RecapData; fmt: Fmt; r: R }) {
  const year = new Date(data.start).getFullYear();
  const begin = new Date(year, 0, 1).getTime(); const finish = new Date(year + 1, 0, 1).getTime();
  const pos = (t: number) => Math.max(0, Math.min(100, ((t - begin) / (finish - begin)) * 100));
  const from = data.historyFrom ?? data.end;
  const recorder = Math.max(from, data.memory.recorderFrom);
  const now = Math.min(data.end, finish);
  const segment = (a: number, b: number, kind: string) => (b > a ? <i className={`rc-cover__${kind}`} style={{ left: `${pos(a)}%`, width: `${pos(b) - pos(a)}%` }} /> : null);
  return <div className="rc-cover rc-in" style={d(4)}>
    <div className="rc-cover__bar">
      {segment(from, Math.min(recorder, now), "saved")}
      {segment(recorder, now, "ha")}
      {segment(now, finish, "ahead")}
      <b style={{ left: `${pos(now)}%` }} />
    </div>
    <div className="rc-cover__months">{Array.from({ length: 12 }, (_, m) => <em key={m}>{fmt.month(new Date(year, m, 15).getTime()).slice(0, 1).toUpperCase()}</em>)}</div>
    <div className="rc-cover__legend">
      {data.memory.savedDays > 0 && <span><i className="rc-cover__saved" />{r("memLegendSaved")}</span>}
      <span><i className="rc-cover__ha" />{r("memLegendHa")}</span>
      <span><i className="rc-cover__ahead" />{r("memLegendAhead")}</span>
    </div>
  </div>;
}

function buildSlides(data: RecapData, fmt: Fmt, r: R, period: RecapPeriod, title: string, onBoard: () => void): Slide[] {
  const slides: Slide[] = [];
  const span = (data.end - data.start) / 86_400_000;
  const partial = data.historyDays > 0 && data.historyDays < span - 1.5;

  slides.push({
    id: "intro", hue: ["#7c5cff", "#ff5ca8", "#ffb35c"],
    body: <div className="rc-intro">
      <p className="rc-in rc-kicker" style={d(0)}>{r("introKicker")}</p>
      <h1 className="rc-in rc-mega" style={d(1)}>{period.kind === "year" ? <>{String(period.year).split("").map((c, i) => <span className="rc-digit" key={i} style={d(i + 1)}>{c}</span>)}</> : title}</h1>
      <p className="rc-in rc-lead" style={d(5)}>{r("introLead", { n: fmt.int(data.totalEvents) })}</p>
      {partial && <p className="rc-in rc-note" style={d(7)}>{r("introPartial", { n: fmt.int(Math.max(1, Math.round(data.historyDays))) })}</p>}
      <p className="rc-in rc-hint" style={d(9)}>{r("tapHint")}</p>
    </div>,
  });

  if (data.lights.hours > 0) {
    const top = data.lights.top[0];
    slides.push({
      id: "lights", section: "lights", hue: ["#ffb400", "#ff6a3d", "#ffe08a"],
      body: <div className="rc-stack">
        <HDIconBadge name="light" />
        <p className="rc-in rc-kicker" style={d(0)}>{r("lightsKicker")}</p>
        <h2 className="rc-in rc-huge" style={d(1)}><Count fmt={fmt} value={Math.round(data.lights.hours)} /><small>{r("hoursUnit")}</small></h2>
        <p className="rc-in rc-lead" style={d(3)}>{r("lightsOns", { n: fmt.int(data.lights.ons) })}</p>
        {top && <div className="rc-in rc-podium" style={d(5)}><span>{r("champion")}</span><strong>{top.name}</strong><em>{duration(top.value, fmt, r)}</em></div>}
        <Glow hours={data.heat} />
      </div>,
    });
    if (data.lights.avgMinutes > 0 || data.lights.longest) slides.push({
      id: "lights2", section: "lights", hue: ["#ff8a00", "#e8467c", "#ffd36e"],
      body: <div className="rc-stack">
        <p className="rc-in rc-kicker" style={d(0)}>{r("avgKicker")}</p>
        <h2 className="rc-in rc-huge" style={d(1)}><Count fmt={fmt} value={Math.round(data.lights.avgMinutes)} /><small>{r("minUnit")}</small></h2>
        <p className="rc-in rc-lead" style={d(3)}>{r("avgLead")}</p>
        {data.lights.longest && <div className="rc-in rc-card" style={d(5)}><span className="rc-card__eyebrow">{r("marathon")}</span><strong>{data.lights.longest.name}</strong><p>{r("marathonText", { h: fmt.n(data.lights.longest.hours), date: fmt.day(data.lights.longest.t) })}</p></div>}
        {data.lights.nightOwl != null && <p className="rc-in rc-note" style={d(7)}>{r("lightHour", { h: fmt.hour(data.lights.nightOwl) })}</p>}
      </div>,
    });
  }

  if (data.busiestHour != null) {
    const hours = Array.from({ length: 24 }, (_, h) => data.heat.reduce((a, day) => a + day[h], 0));
    slides.push({
      id: "rhythm", section: "activity", hue: ["#00b4d8", "#7c5cff", "#90e0ef"],
      body: <div className="rc-stack">
        <p className="rc-in rc-kicker" style={d(0)}>{r("rhythmKicker")}</p>
        <Clock hours={hours} peak={data.busiestHour} />
        <h2 className="rc-in rc-big" style={d(3)}>{r("rhythmPeak", { h: fmt.hour(data.busiestHour) })}</h2>
        {data.busiestDay && <p className="rc-in rc-lead" style={d(5)}>{r("busiestDay", { date: fmt.day(data.busiestDay.t), day: fmt.weekdayLong(data.busiestDay.t), n: fmt.int(data.busiestDay.count) })}</p>}
      </div>,
    });
  }

  const energy = data.energy;
  if (energy && energy.total > 0) {
    const delta = energy.prevTotal ? (energy.total - energy.prevTotal) / energy.prevTotal : null;
    slides.push({
      id: "energy", section: "energy", hue: ["#00c896", "#0077b6", "#b7f5c8"],
      body: <div className="rc-stack">
        <HDIconBadge name="bolt" />
        <p className="rc-in rc-kicker" style={d(0)}>{r("energyKicker")}</p>
        <h2 className="rc-in rc-huge" style={d(1)}><Count fmt={fmt} value={Math.round(energy.total)} /><small>kWh</small></h2>
        {delta != null && Number.isFinite(delta) && <p className={delta <= 0 ? "rc-in rc-delta rc-delta--good" : "rc-in rc-delta"} style={d(3)}>{r(delta <= 0 ? "energyLess" : "energyMore", { p: fmt.int(Math.abs(delta) * 100), period: period.kind === "year" ? String(period.year - 1) : r("prevPeriod") })}</p>}
        {energy.solar > 0 && <p className="rc-in rc-lead" style={d(4)}>{r("solarLead", { n: fmt.int(energy.solar) })}</p>}
        <Rise buckets={energy.buckets} fmt={fmt} monthly={period.kind === "year"} />
        {energy.devices[0] && <p className="rc-in rc-note" style={d(8)}>{r("energyDevice", { name: energy.devices[0].name, n: fmt.int(energy.devices[0].value) })}</p>}
      </div>,
    });
  }

  if (data.temperature) {
    const temp = data.temperature;
    slides.push({
      id: "temp", section: "temperature", hue: ["#ff4d4d", "#4d8dff", "#ffd1a8"],
      body: <div className="rc-split">
        <div className="rc-split__hot rc-in" style={d(1)}><span>{r("hottest")}</span><strong>{fmt.n(temp.hottest.value)}{temp.unit}</strong><em>{fmt.day(temp.hottest.t)}</em><small>{temp.hottest.name}</small></div>
        <div className="rc-split__cold rc-in" style={d(3)}><span>{r("coldest")}</span><strong>{fmt.n(temp.coldest.value)}{temp.unit}</strong><em>{fmt.day(temp.coldest.t)}</em><small>{temp.coldest.name}</small></div>
        <p className="rc-in rc-split__note" style={d(5)}>{r("tempRange", { n: fmt.n(temp.hottest.value - temp.coldest.value), unit: temp.unit })}</p>
      </div>,
    });
  }

  if (data.automations.runs > 0) {
    slides.push({
      id: "auto", section: "automations", hue: ["#9b5cff", "#00d4ff", "#e0c3ff"],
      body: <div className="rc-stack">
        <HDIconBadge name="robot" />
        <p className="rc-in rc-kicker" style={d(0)}>{r("autoKicker")}</p>
        <h2 className="rc-in rc-huge" style={d(1)}><Count fmt={fmt} value={data.automations.runs} /></h2>
        <p className="rc-in rc-lead" style={d(3)}>{r("autoLead")}</p>
        <ol className="rc-top3">{data.automations.top.slice(0, 3).map((item, at) => <li className="rc-in" key={item.id} style={d(5 + at)}><b>{at + 1}</b><span>{item.name}</span><em>{fmt.int(item.count ?? item.value)}×</em></li>)}</ol>
        {data.scenes.runs > 0 && <p className="rc-in rc-note" style={d(9)}>{r("scenesLead", { n: fmt.int(data.scenes.runs) })}</p>}
      </div>,
    });
  }

  const door = data.doors.top[0];
  if (data.doors.opens + data.locks.unlocks + data.alarm.arms + data.motion.detections > 0) {
    slides.push({
      id: "home", section: "doors", hue: ["#ff5c8a", "#5c6cff", "#ffc2d4"],
      body: <div className="rc-stack">
        <p className="rc-in rc-kicker" style={d(0)}>{r("homeKicker")}</p>
        <div className="rc-trio">
          {data.doors.opens > 0 && <div className="rc-in" style={d(1)}><HDIcon name="door" size={26} /><strong><Count fmt={fmt} value={data.doors.opens} /></strong><span>{r("doorsOpened")}</span></div>}
          {data.motion.detections > 0 && <div className="rc-in" style={d(2)}><HDIcon name="eye" size={26} /><strong><Count fmt={fmt} value={data.motion.detections} /></strong><span>{r("motionSeen")}</span></div>}
          {data.locks.unlocks > 0 && <div className="rc-in" style={d(3)}><HDIcon name="unlock" size={26} /><strong><Count fmt={fmt} value={data.locks.unlocks} /></strong><span>{r("unlocks")}</span></div>}
          {data.alarm.arms > 0 && <div className="rc-in" style={d(4)}><HDIcon name="shield" size={26} /><strong><Count fmt={fmt} value={data.alarm.arms} /></strong><span>{r("alarmArms")}</span></div>}
        </div>
        {door && <div className="rc-in rc-podium" style={d(6)}><span>{r("busiestDoor")}</span><strong>{door.name}</strong><em>{r("times", { n: fmt.int(door.value) })}</em></div>}
        {data.alarm.present && <p className="rc-in rc-note" style={d(8)}>{data.alarm.triggers.length ? r("alarmTriggered", { n: data.alarm.triggers.length }) : r("alarmCalm")}</p>}
      </div>,
    });
  }

  if (data.covers.moves > 0 || data.climate.hours > 0 || data.vacuum.runs > 0) {
    slides.push({
      id: "comfort", section: "covers", hue: ["#2ec4b6", "#ff9f1c", "#cbf3f0"],
      body: <div className="rc-stack">
        <p className="rc-in rc-kicker" style={d(0)}>{r("comfortKicker")}</p>
        <div className="rc-trio">
          {data.covers.moves > 0 && <div className="rc-in" style={d(1)}><HDIcon name="blinds" size={26} /><strong><Count fmt={fmt} value={data.covers.moves} /></strong><span>{r("coverMoves")}</span></div>}
          {data.climate.hours > 0 && <div className="rc-in" style={d(2)}><HDIcon name="climate" size={26} /><strong><Count fmt={fmt} value={Math.round(data.climate.hours)} /></strong><span>{r("climateHours")}</span></div>}
          {data.vacuum.runs > 0 && <div className="rc-in" style={d(3)}><HDIcon name="vacuum" size={26} /><strong><Count fmt={fmt} value={data.vacuum.runs} /></strong><span>{r("vacuumRuns", { h: fmt.n(data.vacuum.hours) })}</span></div>}
        </div>
        {data.covers.top[0] && <div className="rc-in rc-podium" style={d(5)}><span>{r("busiestCover")}</span><strong>{data.covers.top[0].name}</strong><em>{r("times", { n: fmt.int(data.covers.top[0].value) })}</em></div>}
      </div>,
    });
  }

  if (data.media.hours > 0.05) {
    const song = data.media.songs[0];
    slides.push({
      id: "media", section: "media", hue: ["#1db954", "#7c3aed", "#b9f6ca"],
      body: <div className="rc-stack">
        <div className="rc-eq" aria-hidden="true">{Array.from({ length: 14 }, (_, i) => <i key={i} style={d(i)} />)}</div>
        <p className="rc-in rc-kicker" style={d(0)}>{r("mediaKicker")}</p>
        <h2 className="rc-in rc-huge" style={d(1)}><Count fmt={fmt} value={Math.round(data.media.hours)} /><small>{r("hoursUnit")}</small></h2>
        {data.media.tracks > 0 && <p className="rc-in rc-lead" style={d(3)}>{r("tracksLead", { n: fmt.int(data.media.tracks) })}</p>}
        {song && <div className="rc-in rc-card rc-card--song" style={d(5)}><span className="rc-card__eyebrow">{r("topSong")}</span><strong>{song.name}</strong>{song.id && <p>{song.id}</p>}<em>{r("plays", { n: fmt.int(song.count ?? 0) })}</em></div>}
        {data.media.artists[0] && <p className="rc-in rc-note" style={d(7)}>{r("topArtist", { name: data.media.artists[0].name })}</p>}
      </div>,
    });
  }

  const traveler = data.people.find((p) => p.trips > 0);
  if (traveler) {
    slides.push({
      id: "people", section: "people", hue: ["#ff7a59", "#ffc145", "#ffd8cc"],
      body: <div className="rc-stack">
        <HDIconBadge name="people" />
        <p className="rc-in rc-kicker" style={d(0)}>{r("peopleKicker")}</p>
        <h2 className="rc-in rc-big" style={d(1)}>{traveler.name}</h2>
        <p className="rc-in rc-lead" style={d(3)}>{r("peopleTrips", { n: fmt.int(traveler.trips) })}</p>
        <div className="rc-people">{data.people.slice(0, 4).map((p, at) => {
          const share = p.homeHours + p.awayHours > 0 ? p.homeHours / (p.homeHours + p.awayHours) : 0;
          return <div className="rc-in" key={p.id} style={d(5 + at)}><span>{p.name}</span><i><b style={{ width: `${share * 100}%` }} /></i><em>{r("atHome", { p: fmt.int(share * 100) })}</em></div>;
        })}</div>
      </div>,
    });
  }

  const tiles: { icon: IconName; value: string; label: string }[] = [
    { icon: "star" as IconName, value: fmt.compact(data.totalEvents), label: r("events") },
    ...(data.lights.hours > 0 ? [{ icon: "light" as IconName, value: fmt.compact(Math.round(data.lights.hours)), label: r("lightHours") }] : []),
    ...(energy && energy.total > 0 ? [{ icon: "bolt" as IconName, value: `${fmt.compact(Math.round(energy.total))}`, label: "kWh" }] : []),
    ...(data.automations.runs > 0 ? [{ icon: "robot" as IconName, value: fmt.compact(data.automations.runs), label: r("autoRuns") }] : []),
    ...(data.doors.opens > 0 ? [{ icon: "door" as IconName, value: fmt.compact(data.doors.opens), label: r("doorsOpened") }] : []),
    ...(data.media.hours > 0.05 ? [{ icon: "media" as IconName, value: fmt.n(data.media.hours), label: r("musicHours") }] : []),
    ...(data.temperature ? [{ icon: "thermometer" as IconName, value: `${fmt.n(data.temperature.hottest.value)}${data.temperature.unit}`, label: r("hottest") }] : []),
    ...(data.covers.moves > 0 ? [{ icon: "blinds" as IconName, value: fmt.compact(data.covers.moves), label: r("coverMoves") }] : []),
  ].slice(0, 6);
  if (period.kind === "year" && isPartial(data)) {
    slides.push({
      id: "memory", hue: ["#5c7cff", "#c45cff", "#9fe7ff"],
      body: <div className="rc-stack">
        <p className="rc-in rc-kicker" style={d(0)}>{r("memKicker")}</p>
        <h2 className="rc-in rc-huge" style={d(1)}><Count fmt={fmt} value={Math.max(1, Math.round(data.historyDays))} /><small>{r("daysUnit")}</small></h2>
        <p className="rc-in rc-lead" style={d(2)}>{r(data.memory.savedDays > 0 ? "memLeadSaved" : "memLead", { k: fmt.int(data.memory.keepDays) })}</p>
        <Coverage data={data} fmt={fmt} r={r} />
        <div className="rc-in rc-card rc-card--memory" style={d(6)}><span className="rc-card__eyebrow">{r("memTitle")}</span><p>{memoryText(data, fmt, r)}</p></div>
      </div>,
    });
  }

  slides.push({
    id: "end", hue: ["#7c5cff", "#00c2ff", "#ff5ca8"],
    body: <div className="rc-stack rc-end">
      <p className="rc-in rc-kicker" style={d(0)}>{r("endKicker")}</p>
      <h2 className="rc-in rc-big" style={d(1)}>{title}</h2>
      <div className="rc-tiles">{tiles.map((tile, at) => <div className="rc-in" key={tile.label} style={d(2 + at)}><HDIcon name={tile.icon} size={20} /><strong>{tile.value}</strong><span>{tile.label}</span></div>)}</div>
      <p className="rc-in rc-lead" style={d(9)}>{r("endLead")}</p>
      <button className="rc-in rc-cta" onClick={onBoard} style={d(10)} type="button">{r("openBoard")}<svg aria-hidden="true" fill="none" height="18" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.4" viewBox="0 0 24 24" width="18"><path d="M5 12h14M13 6l6 6-6 6" /></svg></button>
    </div>,
  });
  return slides;
}

function HDIconBadge({ name }: { name: IconName }) {
  return <span className="rc-in rc-badge" style={d(0)}><HDIcon name={name} size={28} /></span>;
}

/** Activity through the day, as a row of glowing bars. */
function Glow({ hours }: { hours: number[][] }) {
  const totals = Array.from({ length: 24 }, (_, h) => hours.reduce((a, day) => a + day[h], 0));
  const max = Math.max(1, ...totals);
  return <div className="rc-glow" aria-hidden="true">{totals.map((value, h) => <i key={h} style={{ ...d(h * 0.3 + 4), "--v": value / max } as CSSProperties} />)}</div>;
}

/** The 24 hours as a ring, each ray as long as the activity in that hour; the busiest one lit. */
function Clock({ hours, peak }: { hours: number[]; peak: number }) {
  const max = Math.max(1, ...hours);
  return <svg aria-hidden="true" className="rc-clock rc-in" style={d(1)} viewBox="-122 -122 244 244">
    <circle className="rc-clock__face" r="44" />
    {hours.map((value, h) => {
      const angle = (h / 24) * Math.PI * 2 - Math.PI / 2;
      const length = 52 + Math.max(4, (value / max) * 66);
      return <line className={h === peak ? "rc-clock__ray rc-clock__ray--peak" : "rc-clock__ray"} key={h} style={d(h * 0.25 + 1)}
        x1={Math.cos(angle) * 52} x2={Math.cos(angle) * length} y1={Math.sin(angle) * 52} y2={Math.sin(angle) * length} />;
    })}
    {[0, 6, 12, 18].map((h) => { const angle = (h / 24) * Math.PI * 2 - Math.PI / 2; return <text className="rc-clock__label" key={h} textAnchor="middle" x={Math.cos(angle) * 32} y={Math.sin(angle) * 32 + 4}>{h}h</text>; })}
  </svg>;
}

/** Energy per month (or day), bars rising one after another. */
function Rise({ buckets, fmt, monthly }: { buckets: Bucket[]; fmt: Fmt; monthly: boolean }) {
  const max = Math.max(1, ...buckets.map((b) => b.value));
  const peak = buckets.reduce((best, b, at) => (b.value > buckets[best].value ? at : best), 0);
  return <div className="rc-rise" aria-hidden="true">{buckets.map((bucket, at) => <span className={at === peak ? "rc-rise--peak" : ""} key={bucket.t} style={{ ...d(at * 0.35 + 5), "--v": bucket.value / max } as CSSProperties}>
    <i />{(monthly || buckets.length <= 10) && <em>{monthly ? fmt.month(bucket.t).slice(0, 1).toUpperCase() : fmt.weekday(new Date(bucket.t).getDay()).slice(0, 1)}</em>}
  </span>)}</div>;
}

/* ---------- the dashboard ---------- */

function Board({ busy, data, fmt, hidden, onClose, onCustomize, onPeriod, onReplay, period, progress, r, title, year }: { busy: boolean; data: RecapData; fmt: Fmt; hidden: Set<string>; onClose: () => void; onCustomize: () => void; onPeriod: (period: RecapPeriod) => void; onReplay: () => void; period: RecapPeriod; progress: number; r: R; title: string; year: number }) {
  const show = (section: RecapSection) => !hidden.has(section);
  const [tip, setTip] = useState<{ x: number; y: number; text: string } | null>(null);
  const move = (event: ReactPointerEvent) => {
    const target = (event.target as HTMLElement).closest<HTMLElement>("[data-tip]");
    setTip(target ? { x: event.clientX, y: event.clientY, text: target.dataset.tip ?? "" } : null);
  };
  // Past years show up once HomeDeck has kept a good part of them (Pro), so a year is never a near-empty page.
  const pastYears = Object.entries(data.memory.years).map(([key, count]) => [Number(key), count] as const).filter(([key, count]) => key < year && count >= 60).map(([key]) => key).sort((a, b) => b - a);
  const periods: { id: string; label: string; value: RecapPeriod }[] = [
    { id: `y${year}`, label: r("thisYear"), value: { kind: "year", year } },
    { id: "d30", label: r("days30"), value: { kind: "days", days: 30 } },
    { id: "d7", label: r("days7"), value: { kind: "days", days: 7 } },
    ...pastYears.map((past) => ({ id: `y${past}`, label: String(past), value: { kind: "year", year: past } as RecapPeriod })),
  ];
  const current = period.kind === "year" ? `y${period.year}` : `d${period.days}`;
  const energy = data.energy;
  const delta = energy?.prevTotal ? (energy.total - energy.prevTotal) / energy.prevTotal : null;
  const span = (data.end - data.start) / 86_400_000;
  const nothing = data.totalEvents === 0 && !energy && !data.temperature;

  return <div className={busy ? "rc-board rc-board--busy" : "rc-board"} onPointerLeave={() => setTip(null)} onPointerMove={move}>
    <header className="rc-board__head">
      <div className="rc-board__title"><span className="rc-brand"><Spark size={16} />{r("brand")}</span><h1>{title}</h1></div>
      <div className="rc-board__tools">
        <div className="rc-seg" role="group" aria-label={r("period")}>{periods.map((p) => <button aria-pressed={p.id === current} key={p.id} onClick={() => onPeriod(p.value)} type="button">{p.label}</button>)}</div>
        <button className="rc-chip rc-chip--play" onClick={onReplay} type="button"><HDIcon name="play" size={16} />{r("replay")}</button>
        <button className="rc-chip" onClick={onCustomize} type="button"><HDIcon name="settings" size={16} />{r("customize")}</button>
        <button aria-label={r("close")} className="rc-close rc-close--inline" onClick={onClose} type="button"><HDIcon name="close" size={20} /></button>
      </div>
      {busy && <div className="rc-board__progress"><span style={{ width: `${Math.max(6, Math.round(progress * 100))}%` }} /></div>}
    </header>

    {nothing ? <p className="rc-empty">{r("empty")}</p> : <>
      <div className="rc-kpis">
        <Kpi icon="star" label={r("events")} sub={r("entitiesSub", { n: fmt.int(data.entities) })} value={fmt.int(data.totalEvents)} />
        {show("lights") && data.lights.hours > 0 && <Kpi icon="light" label={r("lightHours")} sub={r("lightsOnsShort", { n: fmt.int(data.lights.ons) })} value={fmt.int(data.lights.hours)} />}
        {show("energy") && energy && <Kpi icon="bolt" label={r("energyUsed")} sub={delta != null ? r(delta <= 0 ? "lessThan" : "moreThan", { p: fmt.int(Math.abs(delta) * 100) }) : energy.solar > 0 ? r("solarShort", { n: fmt.int(energy.solar) }) : undefined} tone={delta != null ? (delta <= 0 ? "good" : "bad") : undefined} value={`${fmt.int(energy.total)} kWh`} />}
        {show("automations") && data.automations.runs > 0 && <Kpi icon="robot" label={r("autoRuns")} sub={r("perDay", { n: fmt.n(data.automations.runs / Math.max(1, data.historyDays)) })} value={fmt.int(data.automations.runs)} />}
        {show("doors") && data.doors.opens > 0 && <Kpi icon="door" label={r("doorsOpened")} value={fmt.int(data.doors.opens)} />}
        {show("media") && data.media.hours > 0.05 && <Kpi icon="media" label={r("musicHours")} sub={data.media.tracks ? r("tracksShort", { n: fmt.int(data.media.tracks) }) : undefined} value={fmt.n(data.media.hours)} />}
        {show("temperature") && data.temperature && <Kpi icon="thermometer" label={r("tempSpan")} sub={data.temperature.main} value={`${fmt.n(data.temperature.coldest.value)}° – ${fmt.n(data.temperature.hottest.value)}°`} />}
      </div>

      <Masonry>
        {period.kind === "year" && isPartial(data) && <Card className="rc-card2--wide rc-card2--memory" hint={rangeText(data, fmt, r)} icon="calendar" title={r("memTitle")}>
          <p className="rc-memory__lead">{r(data.memory.savedDays > 0 ? "memLeadSaved" : "memLead", { k: fmt.int(data.memory.keepDays) })}</p>
          <Coverage data={data} fmt={fmt} r={r} />
          <p className="rc-memory__note">{memoryText(data, fmt, r)}</p>
        </Card>}
        {show("activity") && data.totalEvents > 0 && <Card className="rc-card2--wide" hint={r("heatHint")} icon="clock" title={r("heatTitle")}><Heat data={data} fmt={fmt} r={r} /></Card>}
        {show("activity") && data.perDay.length > 1 && <Card className="rc-card2--wide" icon="calendar" title={r("perDayTitle")}><Days fmt={fmt} points={data.perDay} r={r} /></Card>}

        {show("energy") && energy && energy.buckets.length > 0 && <Card className="rc-card2--wide" icon="bolt" title={r(period.kind === "year" ? "energyMonths" : "energyDays")}>
          <Bars buckets={energy.buckets} fmt={fmt} monthly={period.kind === "year"} r={r} prevLabel={period.kind === "year" ? String(period.year - 1) : r("prevLegend")} nowLabel={period.kind === "year" ? String(period.year) : r("thisPeriod")} />
          <div className="rc-facts">
            {energy.solar > 0 && <span><HDIcon name="solar" size={16} />{r("solarShort", { n: fmt.int(energy.solar) })}</span>}
            {energy.returned > 0 && <span><HDIcon name="arrow" size={16} />{r("returnedShort", { n: fmt.int(energy.returned) })}</span>}
            {energy.cost != null && energy.cost > 0 && <span><HDIcon name="tag" size={16} />{r("costShort", { n: fmt.n(energy.cost) })}</span>}
            {energy.gas && <span><HDIcon name="flame" size={16} />{r("gasShort", { n: fmt.n(energy.gas.total), unit: energy.gas.unit })}</span>}
            {energy.water && <span><HDIcon name="drop" size={16} />{r("waterShort", { n: fmt.n(energy.water.total), unit: energy.water.unit })}</span>}
          </div>
        </Card>}
        {show("media") && data.media.hours > 0.05 && <Card icon="media" title={r("mediaTitle")}>
          <div className="rc-media">
            {data.media.songs.length > 0 && <ol className="rc-songs">{data.media.songs.map((song, at) => <li key={`${song.name}${song.id}`}><b>{at + 1}</b><span><strong>{song.name}</strong>{song.id && <small>{song.id}</small>}</span><em>{r("plays", { n: fmt.int(song.count ?? 0) })}</em></li>)}</ol>}
            <div>
              {data.media.artists.length > 0 && <><h4>{r("artistsTitle")}</h4><div className="rc-tags">{data.media.artists.map((artist) => <span key={artist.id}>{artist.name}<em>{fmt.int(artist.value)}</em></span>)}</div></>}
              <h4>{r("playersTitle")}</h4>
              <Rank fmt={fmt} items={data.media.players} tone="media" unit={(v) => duration(v, fmt, r)} />
            </div>
          </div>
        </Card>}
        {show("energy") && energy && energy.devices.length > 0 && <Card icon="plug" title={r("energyDevices")}><Rank fmt={fmt} items={energy.devices} tone="energy" unit={(v) => `${fmt.n(v)} kWh`} /></Card>}

        {show("lights") && data.lights.top.length > 0 && <Card icon="light" title={r("lightsTitle")} hint={r("lightsHint", { m: fmt.int(data.lights.avgMinutes) })}><Rank fmt={fmt} items={data.lights.top} tone="light" unit={(v, c) => `${duration(v, fmt, r)} · ${fmt.int(c ?? 0)}×`} /></Card>}
        {show("automations") && data.automations.top.length > 0 && <Card icon="robot" title={r("autoTitle")} hint={r("autoHint", { n: fmt.int(data.automations.count) })}><Rank fmt={fmt} items={data.automations.top} tone="auto" unit={(v) => `${fmt.int(v)}×`} /></Card>}
        {show("appliances") && data.appliances.top.length > 0 && <Card icon="plug" title={r("appliancesTitle")}><Rank fmt={fmt} items={data.appliances.top} tone="energy" unit={(v, c) => `${duration(v, fmt, r)} · ${fmt.int(c ?? 0)}×`} /></Card>}
        {show("doors") && data.doors.top.length > 0 && <Card icon="door" title={r("doorsTitle")}><Rank fmt={fmt} items={data.doors.top} tone="home" unit={(v) => `${fmt.int(v)}×`} /></Card>}
        {show("motion") && data.motion.top.length > 0 && <Card icon="eye" title={r("motionTitle")}><Rank fmt={fmt} items={data.motion.top} tone="home" unit={(v) => `${fmt.int(v)}×`} /></Card>}
        {show("covers") && data.covers.top.length > 0 && <Card icon="blinds" title={r("coversTitle")}><Rank fmt={fmt} items={data.covers.top} tone="comfort" unit={(v) => `${fmt.int(v)}×`} /></Card>}
        {show("climate") && data.climate.top.length > 0 && <Card icon="climate" title={r("climateTitle")}><Rank fmt={fmt} items={data.climate.top} tone="comfort" unit={(v) => duration(v, fmt, r)} /></Card>}
        {show("scenes") && (data.scenes.top.length > 0 || data.scripts.top.length > 0) && <Card icon="scene" title={r("scenesTitle")}><Rank fmt={fmt} items={[...data.scenes.top, ...data.scripts.top].sort((a, b) => b.value - a.value).slice(0, 10)} tone="auto" unit={(v) => `${fmt.int(v)}×`} /></Card>}

        {show("security") && (data.alarm.present || data.locks.top.length > 0) && <Card icon="shield" title={r("securityTitle")}>
          <div className="rc-mini">
            {data.alarm.present && <div><strong>{duration(data.alarm.armedHours, fmt, r)}</strong><span>{r("armedFor")}</span></div>}
            {data.alarm.present && <div><strong>{fmt.int(data.alarm.arms)}</strong><span>{r("alarmArms")}</span></div>}
            {data.locks.unlocks > 0 && <div><strong>{fmt.int(data.locks.unlocks)}</strong><span>{r("unlocks")}</span></div>}
          </div>
          {data.alarm.triggers.length > 0 ? <ul className="rc-log">{data.alarm.triggers.map((item) => <li key={item.t}><i /><span>{r("triggeredAt")}</span><em>{fmt.dayShort(item.t)} · {new Date(item.t).toTimeString().slice(0, 5)}</em></li>)}</ul>
            : data.alarm.present && <p className="rc-calm"><HDIcon name="check" size={16} />{r("alarmCalm")}</p>}
          {data.locks.top.length > 0 && <Rank fmt={fmt} items={data.locks.top} tone="home" unit={(v) => `${fmt.int(v)}×`} />}
        </Card>}


        {show("temperature") && data.temperature && <Card icon="thermometer" title={r("tempTitle")} hint={data.temperature.main}>
          <div className="rc-records">
            <div className="rc-records__hot"><span>{r("hottest")}</span><strong>{fmt.n(data.temperature.hottest.value)}{data.temperature.unit}</strong><em>{fmt.day(data.temperature.hottest.t)} · {data.temperature.hottest.name}</em></div>
            <div className="rc-records__cold"><span>{r("coldest")}</span><strong>{fmt.n(data.temperature.coldest.value)}{data.temperature.unit}</strong><em>{fmt.day(data.temperature.coldest.t)} · {data.temperature.coldest.name}</em></div>
          </div>
          {data.temperature.months.length > 1 && <Temps fmt={fmt} months={data.temperature.months} unit={data.temperature.unit} />}
        </Card>}

        {show("people") && data.people.length > 0 && <Card icon="people" title={r("peopleTitle")}>
          <div className="rc-people rc-people--board">{data.people.map((p) => {
            const share = p.homeHours + p.awayHours > 0 ? p.homeHours / (p.homeHours + p.awayHours) : 0;
            return <div data-tip={`${p.name}: ${r("atHome", { p: fmt.int(share * 100) })} · ${r("tripsShort", { n: fmt.int(p.trips) })}`} key={p.id}><span>{p.name}</span><i><b style={{ width: `${share * 100}%` }} /></i><em>{r("atHome", { p: fmt.int(share * 100) })} · {r("tripsShort", { n: fmt.int(p.trips) })}</em></div>;
          })}</div>
        </Card>}

        {show("records") && <Card icon="star" title={r("recordsTitle")}>
          <ul className="rc-recs">
            {data.busiestDay && <li><span>{r("recBusiestDay")}</span><strong>{fmt.day(data.busiestDay.t)}</strong><em>{r("eventsN", { n: fmt.int(data.busiestDay.count) })}</em></li>}
            {data.busiestHour != null && <li><span>{r("recBusiestHour")}</span><strong>{fmt.hour(data.busiestHour)}</strong></li>}
            {data.lights.longest && <li><span>{r("recLongest")}</span><strong>{data.lights.longest.name}</strong><em>{duration(data.lights.longest.hours, fmt, r)} · {fmt.dayShort(data.lights.longest.t)}</em></li>}
            {data.lights.top[0] && <li><span>{r("champion")}</span><strong>{data.lights.top[0].name}</strong><em>{duration(data.lights.top[0].value, fmt, r)}</em></li>}
            {data.automations.top[0] && <li><span>{r("recAuto")}</span><strong>{data.automations.top[0].name}</strong><em>{fmt.int(data.automations.top[0].value)}×</em></li>}
            {data.media.songs[0] && <li><span>{r("topSong")}</span><strong>{data.media.songs[0].name}</strong><em>{r("plays", { n: fmt.int(data.media.songs[0].count ?? 0) })}</em></li>}
            {energy?.buckets.length ? (() => { const top = energy.buckets.reduce((a, b) => (b.value > a.value ? b : a)); return top.value > 0 ? <li><span>{r(period.kind === "year" ? "recEnergyMonth" : "recEnergyDay")}</span><strong>{period.kind === "year" ? fmt.monthLong(top.t) : fmt.day(top.t)}</strong><em>{fmt.n(top.value)} kWh</em></li> : null; })() : null}
          </ul>
        </Card>}

        {show("offline") && data.offline.length > 0 && <Card icon="wifi" title={r("offlineTitle")} hint={r("offlineHint")}><Rank fmt={fmt} items={data.offline} tone="warn" unit={(v) => r("drops", { n: fmt.int(v) })} /></Card>}
      </Masonry>
    </>}

    <footer className="rc-foot">
      <p>{data.historyFrom != null && data.historyDays < span - 1.5 ? r("coverage", { date: fmt.day(Math.max(data.start, data.historyFrom)), n: fmt.int(Math.max(1, Math.round(data.historyDays))) }) : r("coverageFull")}</p>
      <p>{r("coverageStats")}</p>
    </footer>
    {tip && <div className="rc-tip" style={{ left: tip.x, top: tip.y }}>{tip.text}</div>}
  </div>;
}

/** The dashboard's cards as one mosaic: each goes to the lowest column (wide charts take two, from three
 * columns up), so cards of any height fit together without gaps. Columns of at least 320px, at most 5. */
function Masonry({ children }: { children: ReactNode }) {
  const GAP = 14; const MIN = 320; const MAX = 5;
  const items = Children.toArray(children).filter(isValidElement) as Array<React.ReactElement<{ className?: string }>>;
  const box = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const [heights, setHeights] = useState<Record<string, number>>({});
  const nodes = useRef(new Map<string, HTMLDivElement>());
  const observer = useMemo(() => (typeof ResizeObserver === "function" ? new ResizeObserver((entries) => {
    setHeights((current) => {
      let next = current;
      for (const entry of entries) {
        const key = (entry.target as HTMLElement).dataset.key ?? "";
        const height = Math.ceil((entry.target as HTMLElement).offsetHeight);
        if (current[key] !== height) next = { ...next, [key]: height };
      }
      return next;
    });
  }) : null), []);
  useLayoutEffect(() => {
    const element = box.current;
    if (!element) return;
    const measure = () => setWidth(element.clientWidth);
    measure();
    const watch = typeof ResizeObserver === "function" ? new ResizeObserver(measure) : null;
    watch?.observe(element);
    return () => { watch?.disconnect(); observer?.disconnect(); };
  }, [observer]);
  const columns = Math.max(1, Math.min(MAX, Math.floor((width + GAP) / (MIN + GAP))));
  const column = columns ? (width - GAP * (columns - 1)) / columns : width;
  const tops = Array<number>(columns).fill(0);
  const placed = items.map((item) => {
    const key = String(item.key);
    const span = columns >= 3 && String(item.props.className ?? "").includes("rc-card2--wide") ? 2 : 1;
    let best = 0; let bestTop = Infinity;
    for (let start = 0; start + span <= columns; start += 1) {
      const top = Math.max(...tops.slice(start, start + span));
      if (top < bestTop - 0.5) { best = start; bestTop = top; }
    }
    const height = heights[key] ?? 0;
    for (let index = best; index < best + span; index += 1) tops[index] = bestTop + height + GAP;
    return { item, key, x: best * (column + GAP), y: bestTop, w: span * column + (span - 1) * GAP };
  });
  const ready = width > 0 && placed.every(({ key }) => heights[key] != null);
  return <div className="rc-pack" ref={box} style={{ height: Math.max(0, Math.max(0, ...tops) - GAP), opacity: ready ? 1 : 0 }}>
    {placed.map(({ item, key, x, y, w }) => <div className="rc-pack__item" data-key={key} key={key}
      ref={(node) => { const old = nodes.current.get(key); if (old && old !== node) observer?.unobserve(old); if (node) { nodes.current.set(key, node); observer?.observe(node); } else nodes.current.delete(key); }}
      style={{ transform: `translate(${Math.round(x)}px, ${Math.round(y)}px)`, width: Math.floor(w) }}>{item}</div>)}
  </div>;
}

function Kpi({ icon, label, sub, tone, value }: { icon: IconName; label: string; sub?: string; tone?: "good" | "bad"; value: string }) {
  return <div className="rc-kpi"><span className="rc-kpi__icon"><HDIcon name={icon} size={18} /></span><strong>{value}</strong><span>{label}</span>{sub && <em className={tone ? `rc-kpi__sub rc-kpi__sub--${tone}` : "rc-kpi__sub"}>{sub}</em>}</div>;
}

function Card({ children, className = "", hint, icon, title }: { children: ReactNode; className?: string; hint?: string; icon: IconName; title: string }) {
  return <section className={`rc-card2 ${className}`}>
    <header><span><HDIcon name={icon} size={18} /></span><h3>{title}</h3>{hint && <small>{hint}</small>}</header>
    {children}
  </section>;
}

function Rank({ fmt, items, tone, unit }: { fmt: Fmt; items: Ranked[]; tone: string; unit: (value: number, count?: number) => string }) {
  const max = Math.max(1e-9, ...items.map((item) => item.value));
  void fmt;
  return <ol className={`rc-rank rc-rank--${tone}`}>{items.map((item, at) => <li data-tip={`${item.name}: ${unit(item.value, item.count)}`} key={`${item.id}${at}`}>
    <span className="rc-rank__name"><b>{at + 1}</b>{item.name}</span><em>{unit(item.value, item.count)}</em>
    <i><span style={{ width: `${Math.max(2, (item.value / max) * 100)}%`, ...d(at) } as CSSProperties} /></i>
  </li>)}</ol>;
}

/** Weekday by hour: how busy the home is, one cell per hour. */
function Heat({ data, fmt, r }: { data: RecapData; fmt: Fmt; r: R }) {
  const max = Math.max(1, ...data.heat.flat());
  const order = [1, 2, 3, 4, 5, 6, 0];
  return <div className="rc-heat">
    <div className="rc-heat__grid">
      {order.map((day) => <div className="rc-heat__row" key={day}>
        <span>{fmt.weekday(day)}</span>
        {data.heat[day].map((value, hour) => <i data-tip={`${fmt.weekday(day)} ${fmt.hour(hour)}: ${r("eventsN", { n: fmt.int(value) })}`} key={hour} style={{ "--v": value / max } as CSSProperties} />)}
      </div>)}
      <div className="rc-heat__row rc-heat__axis"><span />{Array.from({ length: 24 }, (_, h) => <em key={h}>{h % 3 === 0 ? h : ""}</em>)}</div>
    </div>
    <div className="rc-heat__legend"><span>{r("less")}</span><i /><span>{r("more")}</span></div>
  </div>;
}

/** Events per day, as an area with a crosshair. */
function Days({ fmt, points, r }: { fmt: Fmt; points: { t: number; count: number }[]; r: R }) {
  const W = 640; const H = 150; const P = 8;
  const max = Math.max(1, ...points.map((p) => p.count));
  const x = (at: number) => P + (at / Math.max(1, points.length - 1)) * (W - P * 2);
  const y = (v: number) => H - P - (v / max) * (H - P * 2 - 10);
  const line = points.map((p, at) => `${at ? "L" : "M"}${x(at).toFixed(1)},${y(p.count).toFixed(1)}`).join(" ");
  const [hover, setHover] = useState<number | null>(null);
  const svg = useRef<SVGSVGElement>(null);
  const pick = (event: ReactPointerEvent) => {
    const box = svg.current?.getBoundingClientRect(); if (!box) return;
    const at = Math.round(((event.clientX - box.left) / box.width * W - P) / (W - P * 2) * (points.length - 1));
    setHover(Math.max(0, Math.min(points.length - 1, at)));
  };
  const peak = points.reduce((best, p, at) => (p.count > points[best].count ? at : best), 0);
  return <div className="rc-days">
    <svg onPointerLeave={() => setHover(null)} onPointerMove={pick} preserveAspectRatio="none" ref={svg} viewBox={`0 0 ${W} ${H}`}>
      <defs><linearGradient id="rc-days-fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="var(--rc-c1)" stopOpacity=".45" /><stop offset="1" stopColor="var(--rc-c1)" stopOpacity="0" /></linearGradient></defs>
      <line className="rc-axis" x1={P} x2={W - P} y1={H - P} y2={H - P} />
      <path d={`${line} L${x(points.length - 1)},${H - P} L${x(0)},${H - P} Z`} fill="url(#rc-days-fill)" />
      <path className="rc-days__line" d={line} vectorEffect="non-scaling-stroke" />
      {hover != null && <line className="rc-cross" vectorEffect="non-scaling-stroke" x1={x(hover)} x2={x(hover)} y1={P} y2={H - P} />}
    </svg>
    {hover != null && <div className="rc-days__dot" style={{ left: `${(x(hover) / W) * 100}%`, top: `${(y(points[hover].count) / H) * 100}%` }} />}
    {hover != null && <div className="rc-days__tip" style={{ left: `${(x(hover) / W) * 100}%` }}><strong>{fmt.int(points[hover].count)}</strong> {r("eventsWord")} · {fmt.day(points[hover].t)}</div>}
    <div className="rc-days__axis"><span>{fmt.dayShort(points[0].t)}</span><span className="rc-days__peak">{r("peakDay", { date: fmt.dayShort(points[peak].t) })}</span><span>{fmt.dayShort(points[points.length - 1].t)}</span></div>
  </div>;
}

/** Energy this period beside the one before, bar pairs with a legend. */
function Bars({ buckets, fmt, monthly, nowLabel, prevLabel, r }: { buckets: Bucket[]; fmt: Fmt; monthly: boolean; nowLabel: string; prevLabel: string; r: R }) {
  const hasPrev = buckets.some((b) => b.prev != null && b.prev > 0);
  const max = Math.max(1e-9, ...buckets.map((b) => Math.max(b.value, b.prev ?? 0)));
  const label = (t: number) => (monthly ? fmt.month(t) : String(new Date(t).getDate()));
  const every = monthly ? 1 : Math.ceil(buckets.length / 8);
  return <div className="rc-bars2">
    {hasPrev && <div className="rc-legend"><span><i className="rc-legend--now" />{nowLabel}</span><span><i className="rc-legend--prev" />{prevLabel}</span></div>}
    <div className="rc-bars2__plot">{buckets.map((bucket, at) => <div className="rc-bars2__col" data-tip={`${monthly ? fmt.monthLong(bucket.t) : fmt.day(bucket.t)}: ${fmt.n(bucket.value)} kWh${bucket.prev != null && hasPrev ? ` · ${prevLabel}: ${fmt.n(bucket.prev)} kWh` : ""}${bucket.solar ? ` · ${r("solarShort", { n: fmt.n(bucket.solar) })}` : ""}`} key={bucket.t}>
      <div className="rc-bars2__pair">
        {hasPrev && <i className="rc-bars2__prev" style={{ height: `${((bucket.prev ?? 0) / max) * 100}%`, ...d(at * 0.3) } as CSSProperties} />}
        <i className="rc-bars2__now" style={{ height: `${(bucket.value / max) * 100}%`, ...d(at * 0.3) } as CSSProperties} />
      </div>
      {at % every === 0 && <em>{label(bucket.t)}</em>}
    </div>)}</div>
  </div>;
}

/** Monthly lows and highs as a range, the mean as a dot. */
function Temps({ fmt, months, unit }: { fmt: Fmt; months: { t: number; mean: number; min: number; max: number }[]; unit: string }) {
  const low = Math.min(...months.map((m) => m.min)); const high = Math.max(...months.map((m) => m.max));
  const pos = (v: number) => ((v - low) / Math.max(1e-9, high - low)) * 100;
  return <div className="rc-temps">{months.map((m) => <div data-tip={`${fmt.monthLong(m.t)}: ${fmt.n(m.min)}–${fmt.n(m.max)}${unit} · ⌀ ${fmt.n(m.mean)}${unit}`} key={m.t}>
    <i><span style={{ bottom: `${pos(m.min)}%`, height: `${pos(m.max) - pos(m.min)}%` }} /><b style={{ bottom: `${pos(m.mean)}%` }} /></i>
    <em>{fmt.month(m.t)}</em>
  </div>)}</div>;
}

import { hasAssist, openAssist } from "../assist";
import { dragScroll } from "../dragScroll";
import { hourOptions } from "../clock";
import { useCustomize } from "../personalize";
import { HeaderBadges } from "./HeaderBadges";
import { useEffect, useMemo, useRef, useState, useContext } from "react";
import { OccasionContext } from "./SeasonLayer";
import { createPortal } from "react-dom";
import type { CSSProperties } from "react";
import { useEscape } from "../useEscape";
import { weatherConditionLabel, type TranslationKey } from "../i18n";
import type { HomeDeckConfig } from "../types/config";
import type { HomeAssistant } from "../types/home-assistant";
import { numeric, useWeather, type WeatherForecast, type WeatherNow } from "../weather";
import { openSidebar, sidebarHidden } from "../sidebar";
import { AgendaButtons } from "./Agenda";
import { PersonSheet } from "./PersonCard";
import { HDIcon, type IconName } from "./HDIcon";
import { NotificationBell } from "./HaNotifications";
import { childLocked, childLockEnabled, childLockNote, setChildLocked, useDevicePref } from "../devicePrefs";

interface ContextHeaderProps {
  config: HomeDeckConfig;
  hass: HomeAssistant;
  language?: string;
  onSettings: () => void;
  /** Both halves, or only the clock or only weather, people and settings (split apart by the sidebar layout). */
  part?: "all" | "clock" | "status";
  /** False when the layout shows the notices in a place of their own. */
  notices?: boolean;
  t: (key: TranslationKey) => string;
}

const MOST_PEOPLE = 8;
const MOST_ON_PHONE = 5;
const AVATAR_COLORS = ["#f0a86a", "#f3c96b", "#8cc4ec", "#b6a3e8"];

function initials(name: string): string {
  return name.split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase();
}

/** Home Assistant weather conditions as icons. */
export function conditionIcon(condition?: string): IconName {
  switch (condition) {
    case "sunny": return "sun";
    case "clear-night": return "moon";
    case "partlycloudy": return "partly";
    case "rainy": case "pouring": return "rain";
    case "lightning": case "lightning-rainy": return "storm";
    case "snowy": case "snowy-rainy": case "hail": return "snow";
    case "fog": return "fog";
    default: return "cloud";
  }
}

/** The notices chosen in Settings → Home, while they have something to say. */
export function HeaderNotices({ config, hass, language, t }: Pick<ContextHeaderProps, "config" | "hass" | "language" | "t">) {
  const customize = useCustomize();
  if (!config.home.badges?.length) return null;
  return <HeaderBadges hass={hass} ids={config.home.badges.filter((id) => !customize?.restricted(`entity:${id}`))} language={language} rules={config.home.badge_rules} styles={config.home.badge_styles} t={t} taps={config.home.badge_taps} texts={config.home.badge_texts} />;
}

export function ContextHeader({ config, hass, language, onSettings, notices = true, part = "all", t }: ContextHeaderProps) {
  const occasion = useContext(OccasionContext);
  const [now, setNow] = useState(() => new Date());
  const [forecastOpen, setForecastOpen] = useState(false);
  // The forecast opens at the shell, so the dock and the Edit button stay behind it.
  const headerRef = useRef<HTMLElement>(null);
  const shell = headerRef.current?.closest(".app-shell") ?? null;
  // Optional: the next 3 or 5 days beside the weather in the header (Settings → Weather).
  const headerDays = config.home.show_weather ? config.weather.header_days ?? 0 : 0;
  const { now: weather, daily, hourly, sunrise, sunset } = useWeather(hass, config, forecastOpen || headerDays > 0);

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 30_000);
    return () => window.clearInterval(timer);
  }, []);

  // Everyone in Home Assistant, or only the people chosen in Settings → Home.
  const chosenPeople = config.home.presence_people ?? [];
  const people = useMemo(() => Object.values(hass.states).filter((state) => state.entity_id.startsWith("person.") && (chosenPeople.length === 0 || chosenPeople.includes(state.entity_id))), [hass.states, chosenPeople.join()]);
  // The whole family fits; a house with even more people says how many are left out.
  const most = window.matchMedia("(max-width: 720px)").matches ? MOST_ON_PHONE : MOST_PEOPLE;
  const shownPeople = people.length > most ? people.slice(0, most - 1) : people;
  const presentPeople = people.filter((person) => person.state === "home");
  // A tap on someone opens where they are (map, phone sensors); drawn over the whole panel.
  const [personOpen, setPersonOpen] = useState<{ id: string; shell: Element } | null>(null);
  const date = new Intl.DateTimeFormat(language, { weekday: "long", day: "2-digit", month: "long" }).format(now);
  const time = new Intl.DateTimeFormat(language, { ...hourOptions(), hour: "2-digit", minute: "2-digit" }).format(now);
  const temperature = weather?.temperature;
  const condition = weather?.condition;
  const conditionLabel = condition ? weatherConditionLabel(condition, language) : t("unavailable");

  return (
    <>
      <header className={part === "all" ? "context-header" : `context-header context-header--${part}`} ref={headerRef}>
        {part !== "status" && <div className="context-header__clock"><span>{date}{occasion && <b className={occasion.phase === "day" ? "hd-season-badge hd-season-badge--day" : "hd-season-badge"}>{occasion.badge}</b>}</span><div className="context-header__time">{config.home.show_clock && <strong>{time}</strong>}<AgendaButtons config={config} hass={hass} language={language} t={t} /></div></div>}
        {part !== "clock" && <div className="context-header__right">
          {notices && <HeaderNotices config={config} hass={hass} language={language} t={t} />}
          {config.home.show_presence && people.length > 0 && <div className={people.length > 4 ? "presence-stack presence-stack--many" : "presence-stack"} aria-label={`${presentPeople.length} ${t("peopleHome")}`}>{shownPeople.map((person, index) => <button aria-label={String(person.attributes.friendly_name ?? person.entity_id)} className={person.state === "home" ? "presence-avatar presence-avatar--home" : "presence-avatar"} key={person.entity_id} onClick={(event) => { const shell = event.currentTarget.closest(".app-shell"); if (shell) setPersonOpen({ id: person.entity_id, shell }); }} style={{ "--avatar": AVATAR_COLORS[index % AVATAR_COLORS.length] } as CSSProperties} title={`${person.attributes.friendly_name ?? person.entity_id}: ${person.state}`} type="button">{person.attributes.entity_picture ? <img alt="" src={person.attributes.entity_picture} /> : initials(String(person.attributes.friendly_name ?? person.entity_id.split(".")[1]))}</button>)}{people.length > shownPeople.length && <span className="presence-avatar presence-avatar--more">+{people.length - shownPeople.length}</span>}</div>}
          {config.home.show_weather && weather && (
            <button className="weather-chip" onClick={() => setForecastOpen(true)} title={t("weatherForecast")} type="button">
              <HDIcon name={conditionIcon(condition)} size={20} />
              {temperature != null && <b>{`${Math.round(temperature)}°`}</b>}
              {condition && <small>{conditionLabel}</small>}
              {headerDays > 0 && <HeaderDays days={daily.slice(1, headerDays + 1)} language={language} />}
            </button>
          )}
          {sidebarHidden(hass) && <button aria-label={t("openMenu")} className="round-action" onClick={(event) => openSidebar(event.currentTarget)} type="button"><HDIcon name="menu" size={19} /></button>}
          {config.home.assist_button && hasAssist(hass) && <button aria-label={t("assistOpen")} className="round-action" onClick={(event) => openAssist(event.currentTarget)} title={t("assistOpen")} type="button"><HDIcon name="mic" size={19} /></button>}
          {config.home.ha_notifications && <NotificationBell hass={hass} language={language} shell={shell} t={t} />}
          <ChildLockButton t={t} />
          <button aria-label={t("settings")} className="round-action" onClick={onSettings} type="button"><HDIcon name="settings" size={19} /></button>
        </div>}
      </header>
      {forecastOpen && shell && <ForecastSheet daily={daily} hourly={hourly} language={language} onClose={() => setForecastOpen(false)} shell={shell} sunrise={sunrise} sunset={sunset} t={t} weather={weather} />}
      {personOpen && <PersonSheet hass={hass} language={language} onClose={() => setPersonOpen(null)} personId={personOpen.id} shell={personOpen.shell} t={t} />}
    </>
  );
}

/** The forecast window over the whole panel (from the weather chip or the weather card on Home). */
export function ForecastSheet({ daily, hourly, language, onClose, shell, sunrise, sunset, t, weather }: {
  daily: WeatherForecast[]; hourly: WeatherForecast[]; language?: string; onClose: () => void; shell: Element;
  sunrise?: string; sunset?: string; t: (key: TranslationKey) => string; weather?: WeatherNow;
}) {
  useEscape(onClose);
  const condition = weather?.condition;
  const conditionLabel = condition ? weatherConditionLabel(condition, language) : t("unavailable");
  return createPortal(
    <div aria-labelledby="weather-modal-title" aria-modal="true" className="weather-modal" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }} role="dialog">
      <section className="weather-modal__panel hd-forecast">
        <header><div><h2 id="weather-modal-title">{t("weatherForecast")}</h2>{weather?.source && <p className="hd-forecast__place">{weather.source}</p>}</div><button aria-label={t("close")} className="hd-close" onClick={onClose} type="button"><HDIcon name="close" size={20} /></button></header>
        <ForecastBody condition={condition} conditionLabel={conditionLabel} daily={daily} hourly={hourly} language={language} sunrise={sunrise} sunset={sunset} t={t} temperature={weather?.temperature} weather={weather} />
      </section>
    </div>,
    shell,
  );
}

/** The forecast window, as in the main dashboard: now with today's max and min, quick facts,
 * the next hours sideways and the next days with a temperature bar. */
/** The next days beside the weather in the header: weekday, icon, high and low. */
function HeaderDays({ days, language }: { days: WeatherForecast[]; language?: string }) {
  if (days.length === 0) return null;
  const weekday = new Intl.DateTimeFormat(language, { weekday: "short" });
  return <span className="weather-chip__days">{days.map((day, index) => {
    const high = numeric(day.temperature);
    const low = numeric(day.templow);
    return <span key={day.datetime ?? index}>
      <small>{day.datetime ? weekday.format(new Date(day.datetime)).replace(".", "") : ""}</small>
      <HDIcon name={conditionIcon(day.condition)} size={16} />
      <b>{high != null ? `${Math.round(high)}°` : "—"}</b>
      {low != null && <i>{Math.round(low)}°</i>}
    </span>;
  })}</span>;
}

function ForecastBody({ condition, conditionLabel, daily, hourly, language, sunrise, sunset, t, temperature, weather }: {
  condition?: string; conditionLabel: string; daily: WeatherForecast[]; hourly: WeatherForecast[]; language?: string;
  sunrise?: string; sunset?: string; t: (key: TranslationKey) => string; temperature?: number; weather?: WeatherNow;
}) {
  const dragHours = useMemo(() => dragScroll(), []);
  const time = new Intl.DateTimeFormat(language, { ...hourOptions(), hour: "2-digit", minute: "2-digit" });
  const hour = new Intl.DateTimeFormat(language, { ...hourOptions(), hour: "2-digit" });
  const weekday = new Intl.DateTimeFormat(language, { weekday: "short" });
  const today = daily[0];
  const high = numeric(today?.temperature);
  const low = numeric(today?.templow);
  const rain = numeric(today?.precipitation_probability);
  const facts = [
    weather?.apparent != null && `${t("feelsLike")} ${Math.round(weather.apparent)}°`,
    weather?.humidity != null && `${t("humidity")} ${Math.round(weather.humidity)}%`,
    weather?.wind && `${t("wind")} ${weather.wind}`,
    rain != null && `${t("rainChance")} ${Math.round(rain)}%`,
    sunrise && `${t("sunrise")} ${time.format(new Date(sunrise))}`,
    sunset && `${t("sunset")} ${time.format(new Date(sunset))}`,
  ].filter(Boolean) as string[];
  const lows = daily.map((day) => numeric(day.templow) ?? numeric(day.temperature) ?? 0);
  const highs = daily.map((day) => numeric(day.temperature) ?? 0);
  const min = Math.min(...lows);
  const span = Math.max(...highs) - min || 1;
  const label = (value: string) => value.replace(".", "");

  return <>
    <div className="hd-forecast__now">
      <HDIcon name={conditionIcon(condition)} size={56} />
      <strong>{temperature != null ? `${Math.round(temperature)}°` : "—"}</strong>
      <span><b>{conditionLabel}</b>{high != null && <small>{t("maxTemp")} {Math.round(high)}° · {t("minTemp")} {Math.round(low ?? high)}°</small>}</span>
    </div>
    {facts.length > 0 && <div className="hd-forecast__facts">{facts.map((fact) => <span key={fact}>{fact}</span>)}</div>}
    {hourly.length > 0 && <>
      <span className="eyebrow">{t("nextHours")}</span>
      <div className="hd-forecast__hours" {...dragHours}>{hourly.map((item, index) => {
        const chance = numeric(item.precipitation_probability);
        return <div key={item.datetime ?? index}>
          <small>{index === 0 ? t("now") : `${hour.format(new Date(item.datetime!)).replace(/\D+$/, "")}h`}</small>
          <HDIcon name={conditionIcon(item.condition)} size={24} />
          <b>{numeric(item.temperature) != null ? `${Math.round(numeric(item.temperature)!)}°` : "—"}</b>
          <em>{chance ? `${Math.round(chance)}%` : ""}</em>
        </div>;
      })}</div>
    </>}
    {daily.length > 0 ? <>
      <span className="eyebrow">{t("nextDays").replace("{count}", String(daily.length))}</span>
      <div className="hd-forecast__days">{daily.map((day, index) => {
        const hi = highs[index];
        const lo = lows[index];
        const chance = numeric(day.precipitation_probability);
        return <div key={day.datetime ?? index}>
          <span>{index === 0 ? t("today") : label(weekday.format(new Date(day.datetime!)))}</span>
          <HDIcon name={conditionIcon(day.condition)} size={22} />
          <em>{chance ? `${Math.round(chance)}%` : ""}</em>
          <small>{Math.round(lo)}°</small>
          <i><b style={{ left: `${((lo - min) / span) * 100}%`, width: `${Math.max(4, ((hi - lo) / span) * 100)}%` }} /></i>
          <strong>{Math.round(hi)}°</strong>
        </div>;
      })}</div>
    </> : <p className="weather-modal__empty">{t("forecastUnavailable")}</p>}
    {weather && <p className="hd-forecast__source">{t("source")}: {weather.source}</p>}
  </>;
}

const HOLD_MS = 3000;

/** The child lock, when this device uses it: held for 3 s it locks or unlocks; a short tap says to hold it. */
function ChildLockButton({ t }: { t: (key: TranslationKey) => string }) {
  const enabled = useDevicePref(childLockEnabled);
  const locked = useDevicePref(childLocked);
  const [holding, setHolding] = useState(false);
  const [progress, setProgress] = useState(0);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  // While held, the button's own outline fills up around it (no separate circle that could sit off center).
  useEffect(() => {
    if (!holding) { setProgress(0); return; }
    const began = performance.now();
    let frame = 0;
    const tick = (now: number) => { setProgress(Math.min(1, (now - began) / HOLD_MS)); frame = window.requestAnimationFrame(tick); };
    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, [holding]);
  if (!enabled) return null;
  const start = () => {
    window.clearTimeout(timer.current);
    setHolding(true);
    timer.current = window.setTimeout(() => {
      timer.current = undefined;
      setHolding(false);
      setChildLocked(!locked);
      navigator.vibrate?.(40);
    }, HOLD_MS);
  };
  const stop = () => {
    if (timer.current === undefined) return;
    window.clearTimeout(timer.current);
    timer.current = undefined;
    setHolding(false);
    childLockNote("hold");
  };
  return <button
    aria-label={locked ? t("childLockUnlock") : t("childLockLock")}
    aria-pressed={locked}
    className={`round-action hd-child-lock${locked ? " hd-child-lock--on" : ""}${holding ? " hd-child-lock--holding" : ""}`}
    onContextMenu={(event) => event.preventDefault()}
    onPointerCancel={stop}
    onPointerDown={(event) => { try { event.currentTarget.setPointerCapture(event.pointerId); } catch { /* keeps working without capture */ } start(); }}
    onPointerUp={stop}
    type="button"
  >
    <HDIcon name={locked ? "lock" : "unlock"} size={19} />
    <i aria-hidden="true" className="hd-child-lock__ring" style={{ "--hold": progress } as CSSProperties} />
  </button>;
}

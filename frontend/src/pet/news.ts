import { useContext, useEffect, useMemo, useRef, useState } from "react";
import { loadMemory, readAppliance, remember, saveMemory } from "../appliance";
import { childLocked } from "../devicePrefs";
import { fetchEvents, todoEntity, useCalendars, type CalendarEvent, type TodoItem } from "../components/Agenda";
import { applianceEntities } from "../components/Appliance";
import { binDays, useCalendarDays } from "../components/BinsCard";
import { OccasionContext } from "../components/SeasonLayer";
import { vehicleEntities, vehicleStatus } from "../components/Vehicle";
import { companionText } from "../companion-i18n";
import { hourOptions } from "../clock";
import type { TranslationKey } from "../i18n";
import { usePlan } from "../plan";
import { isSecurityAlert, isSecurityEntity } from "../security";
import { numeric, useWeather } from "../weather";
import type { HomeDeckAppliance, HomeDeckCompanion, HomeDeckConfig, HomeDeckReminder, HomeDeckVehicle } from "../types/config";
import type { DiscoveredEntity, Room } from "../types/discovery";
import type { HassEntity, HomeAssistant } from "../types/home-assistant";
import type { PetMood } from "./pets";

/** What one touch does about it. It turns off, closes, locks or ticks off: it never opens nor unlocks. */
export interface NewsAct {
  label: string;
  busy: string;
  ask: boolean;
  run: () => Promise<unknown>;
  /** Told as done as soon as it is sent; otherwise it waits for the device to say so. */
  instant?: boolean;
}

/** One thing the assistant has to tell. `key` changes with each occasion, so "Got it" silences that one alone. */
export interface News {
  key: string;
  /** Other occasions told in the same breath (each light left on): they are silenced together. */
  keys?: string[];
  mood: PetMood;
  title: string;
  line: string;
  act?: NewsAct;
  /** A suggestion: it waits for somebody to be using the panel, and keeps its distance from the one before. */
  tip?: boolean;
  /** It leaves the corner by itself after a while. */
  brief?: boolean;
  /** What it learns from: a suggestion refused again and again stops coming. */
  subjects?: string[];
  /** Can be asked for again in ten minutes. */
  snooze?: boolean;
}

/** What it can tell about, by group, in the order of Settings. The free plan has the ones in FREE_NEWS. */
export const NEWS_GROUPS = {
  safe: ["danger", "open", "bed"],
  home: ["lights", "ac", "laundry", "helper", "battery", "car", "plants", "air", "solar"],
  weather: ["rain", "cold", "hot"],
  day: ["morning", "calendar", "todo", "bins", "dates", "arrive", "night"],
} as const;
export type NewsKind = (typeof NEWS_GROUPS)[keyof typeof NEWS_GROUPS][number];
export const FREE_NEWS = new Set<NewsKind>(["danger", "open", "arrive", "rain", "cold", "hot", "night"]);

const DANGER = new Set(["smoke", "gas", "carbon_monoxide", "moisture"]);
const OPENINGS = new Set(["door", "garage_door", "window", "opening"]);
const RAIN = /rain|pouring|hail/;
const STORM = /lightning|hail/;
const MINUTE = 60_000;
const HOUR = 60 * MINUTE;
const HOME_FOR = 2 * MINUTE;
const minutesOf = (time: string) => { const [hour, minute] = time.split(":").map(Number); return hour * 60 + minute; };
/** From good night to six the assistant sleeps: only what can't wait is told. */
export const asleep = (date: Date, companion: HomeDeckCompanion) => { const now = date.getHours() * 60 + date.getMinutes(), bed = minutesOf(companion.bed); return bed < 6 * 60 ? now >= bed && now < 6 * 60 : now < 6 * 60 || now >= bed; };
export const dayKey = (date: Date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;

// What this device remembers: what was already seen, what was put off, and the suggestions that nobody wanted.
const SEEN = "homedeck-companion-seen";
const HABITS = "homedeck-companion-habits";
const REFUSALS = 3;
const REST_FOR = 14 * 24 * HOUR;
const load = <T,>(key: string): Record<string, T> => { try { return JSON.parse(localStorage.getItem(key) ?? "{}") ?? {}; } catch { return {}; } };
const keep = (key: string, value: unknown) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* it lasts while the panel is open */ } };
export const forgetHabits = () => keep(HABITS, {});
export const hasHabits = () => Object.keys(load(HABITS)).length > 0;
export function useSeen() {
  // Until when each one stays silent.
  const [seen, setSeen] = useState(() => load<number>(SEEN));
  const [habits, setHabits] = useState(() => load<{ no: number; at: number }>(HABITS));
  const add = (keys: string[], hush = 10 * 24 * HOUR) => setSeen((now) => {
    const live = Object.entries(now).filter(([, until]) => until > Date.now()).slice(-120);
    const next = { ...Object.fromEntries(live), ...Object.fromEntries(keys.map((key) => [key, Date.now() + hush])) };
    keep(SEEN, next);
    return next;
  });
  const learn = (subjects: string[], wanted: boolean) => setHabits((now) => {
    const next = { ...now };
    for (const subject of subjects) if (wanted) delete next[subject]; else next[subject] = { no: (now[subject]?.no ?? 0) + 1, at: Date.now() };
    keep(HABITS, next);
    return next;
  });
  const silent = (key: string, subject?: string) => (seen[key] ?? 0) > Date.now()
    || Boolean(subject && (habits[subject]?.no ?? 0) >= REFUSALS && Date.now() - habits[subject].at < REST_FOR);
  return { silent, add, learn };
}

/** "12 min", "2 h": how long. */
function span(ms: number, say: ReturnType<typeof companionText>): string {
  const minutes = Math.max(1, Math.round(ms / MINUTE));
  return minutes < 60 ? `${minutes} ${say("min")}` : `${Math.floor(minutes / 60)} ${say("hour")}`;
}

function remindsOn(when: string, date: Date): boolean {
  const day = date.getDay();
  return when === "daily" || (when === "weekdays" ? day > 0 && day < 6 : when === "weekend" ? day === 0 || day === 6 : when.length === 1 ? day === Number(when) : when === dayKey(date));
}
/** The reminder's moment today or, close to midnight, yesterday; null when it has none in the last two hours. */
function dueSince(reminder: HomeDeckReminder, now: number): Date | null {
  for (const back of [0, 1]) {
    const at = new Date(now); at.setDate(at.getDate() - back); at.setHours(0, minutesOf(reminder.time), 0, 0);
    if (remindsOn(reminder.when, at) && now >= +at && now - +at < 2 * HOUR) return at;
  }
  return null;
}

/** Today's and tomorrow's events of the chosen calendars. */
function useEvents(config: HomeDeckConfig, hass: HomeAssistant, on: boolean): CalendarEvent[] {
  const calendars = useCalendars(config, hass);
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const ids = calendars.map((calendar) => calendar.id).join(",");
  useEffect(() => {
    if (!on || !ids || !hass.callApi) { setEvents([]); return; }
    let gone = false;
    const read = () => {
      const from = new Date(); from.setHours(0, 0, 0, 0);
      const to = new Date(from); to.setDate(to.getDate() + 2);
      void fetchEvents(hass, calendars, from, to).then((list) => { if (!gone) setEvents(list); }).catch(() => undefined);
    };
    read();
    const timer = window.setInterval(read, 5 * MINUTE + 5_000);
    return () => { gone = true; window.clearInterval(timer); };
  }, [on, ids]); // eslint-disable-line react-hooks/exhaustive-deps
  return events;
}

/** The open tasks of the chosen list. */
function useTasks(config: HomeDeckConfig, hass: HomeAssistant, on: boolean): { list?: string; tasks: TodoItem[] } {
  const list = on ? todoEntity(config, hass) : undefined;
  const state = list ? hass.states[list] : undefined;
  const [tasks, setTasks] = useState<TodoItem[]>([]);
  useEffect(() => {
    if (!list) { setTasks([]); return; }
    let gone = false;
    const read = () => void hass.connection.sendMessagePromise<{ items?: TodoItem[] }>({ type: "todo/item/list", entity_id: list }).then((found) => { if (!gone) setTasks((found?.items ?? []).filter((item) => item.status !== "completed")); }).catch(() => undefined);
    read();
    const timer = window.setInterval(read, 10 * MINUTE);
    return () => { gone = true; window.clearInterval(timer); };
  }, [list, state?.state, state?.last_updated]); // eslint-disable-line react-hooks/exhaustive-deps
  return { list, tasks };
}

export interface Telling { news: News[]; /** How the home is, for when somebody touches the assistant. */ status: { title: string; line: string } }

/** Everything there is to tell now, the most important first. */
export function useNews(config: HomeDeckConfig, hass: HomeAssistant, rooms: Room[], language: string | undefined, t: (key: TranslationKey) => string, silent: (key: string, subject?: string) => boolean): Telling {
  const { companion } = config;
  const plan = usePlan();
  const say = companionText(language);
  const tells = (kind: NewsKind) => !companion.off.includes(kind) && (plan.pro || FREE_NEWS.has(kind));
  const [now, setNow] = useState(Date.now);
  useEffect(() => { const timer = window.setInterval(() => setNow(Date.now()), 15_000); return () => window.clearInterval(timer); }, []);
  const occasion = useContext(OccasionContext);
  const entities = useMemo(() => {
    const seen = new Set<string>();
    return rooms.flatMap((room) => room.entities.map((entity) => ({ entity, room }))).filter(({ entity }) => !entity.hidden && !seen.has(entity.entity_id) && Boolean(seen.add(entity.entity_id)));
  }, [rooms]);
  const watched = useMemo(() => entities.filter(({ entity }) => ["cover", "lock", "binary_sensor"].includes(entity.domain) && isSecurityEntity(entity, hass.states[entity.entity_id])), [entities, hass.states]);

  // Somebody got home: only when it happens in front of the panel, not when the panel opens or Home Assistant restarts.
  const before = useRef<Record<string, string>>({});
  const [homes, setHomes] = useState<Array<{ id: string; at: number }>>([]);
  useEffect(() => {
    const chosen = config.home.presence_people ?? [];
    const came: Array<{ id: string; at: number }> = [];
    for (const [id, state] of Object.entries(hass.states)) {
      if (!id.startsWith("person.") || (chosen.length > 0 && !chosen.includes(id)) || ["unknown", "unavailable"].includes(state.state)) continue;
      const was = before.current[id];
      if (was && was !== "home" && state.state === "home") came.push({ id, at: Date.now() });
      before.current[id] = state.state;
    }
    if (came.length > 0) setHomes((list) => [...list.filter((item) => Date.now() - item.at < HOME_FOR), ...came]);
  }, [hass.states, config.home.presence_people]);

  // The appliance cards remember their own cycles; the assistant keeps that memory going while no card is on screen.
  const { appliances, vehicles } = useMemo(() => {
    const appliances: Record<string, HomeDeckAppliance> = {}, vehicles: Record<string, HomeDeckVehicle> = {};
    if (plan.pro) for (const layout of Object.values(config.layouts)) { Object.assign(appliances, layout.appliances); Object.assign(vehicles, layout.vehicles); }
    return { appliances: Object.entries(appliances), vehicles: Object.entries(vehicles) };
  }, [config.layouts, plan.pro]);
  const cycles = appliances.map(([id, appliance]) => {
    const memory = loadMemory(id);
    const { slots } = applianceEntities(hass, appliance);
    return { id, appliance, memory, reading: readAppliance(hass, appliance, slots, memory, now) };
  });
  useEffect(() => {
    for (const { id, memory, reading } of cycles) { const next = remember(memory, reading, Date.now()); if (next !== memory) saveMemory(id, next); }
  });

  const weather = useWeather(hass, config, tells("rain") || tells("morning"));
  const events = useEvents(config, hass, tells("calendar") || tells("morning") || tells("bed"));
  const { list: todo, tasks } = useTasks(config, hass, tells("todo"));
  const binEvents = useCalendarDays(hass, tells("bins") ? config.bins ?? [] : []);

  // ---- what every notice may need
  const date = new Date(now), hour = date.getHours(), clock = hour * 60 + date.getMinutes(), day = dayKey(date), quiet = asleep(date, companion);
  const state = (id?: string): HassEntity | undefined => (id ? hass.states[id] : undefined);
  const nameOf = (entity: DiscoveredEntity) => entity.name || String(state(entity.entity_id)?.attributes.friendly_name ?? entity.entity_id);
  const friendly = (id: string) => String(state(id)?.attributes.friendly_name ?? id);
  const timeText = (at: Date) => new Intl.DateTimeFormat(language, { ...hourOptions(), hour: "numeric", minute: "2-digit" }).format(at);
  const since = (id: string) => { const at = Date.parse(state(id)?.last_changed ?? ""); return Number.isFinite(at) ? at : now; };
  const some = (names: string[]) => (names.length > 3 ? `${names.slice(0, 3).join(", ")} +${names.length - 3}` : names.join(", "));
  /** Devices it may act on: not locked for children, within the plan, and without a question of their own. */
  const mine = (entity: DiscoveredEntity) => (!plan.allowed || plan.allowed.has(entity.entity_id)) && !(entity.child_lock && childLocked());
  const free = (entity: DiscoveredEntity) => mine(entity) && !entity.confirm;
  const call = (domain: string, service: string, ids: string[], data: Record<string, unknown> = {}) => (ids.length > 0 ? Promise.resolve(hass.callService(domain, service, { entity_id: ids, ...data })) : Promise.resolve());
  // A cover set to work the other way round could open instead, so it gets no button.
  const closes = (entity: DiscoveredEntity) => entity.domain === "cover" && !entity.cover_invert_state && !entity.cover_swap_buttons && (Number(state(entity.entity_id)?.attributes.supported_features ?? 0) & 2) !== 0;
  const people = Object.values(hass.states).filter((item) => item.entity_id.startsWith("person.") && !["unknown", "unavailable"].includes(item.state));
  const away = people.length > 0 && people.every((item) => item.state !== "home");
  const fahrenheit = /F/i.test(String((weather.now?.entityId && state(weather.now.entityId)?.attributes.temperature_unit) ?? hass.config?.unit_system?.temperature ?? ""));
  const warm = (celsius: number) => (fahrenheit ? celsius * 1.8 + 32 : celsius);
  const temperature = weather.now?.temperature;
  // Lights that are on, without the groups that repeat them.
  const lights = entities.filter(({ entity }) => entity.domain === "light" && state(entity.entity_id)?.state === "on" && !Array.isArray(state(entity.entity_id)?.attributes.entity_id));
  const unshut = watched.filter(({ entity }) => {
    const it = state(entity.entity_id);
    return isSecurityAlert(it, entity) && (entity.domain !== "binary_sensor" || OPENINGS.has(String(it?.attributes.device_class ?? "")));
  });
  const windows = unshut.filter(({ entity }) => entity.domain === "binary_sensor" && ["window", "opening"].includes(String(state(entity.entity_id)?.attributes.device_class ?? "")));
  const wet = (condition?: string) => RAIN.test(condition ?? "");
  const raining = wet(weather.now?.condition);
  const coming = weather.hourly.find((item) => {
    const at = Date.parse(item.datetime ?? "") - now;
    return at > 0 && at <= 4 * HOUR && (wet(item.condition) || STORM.test(item.condition ?? "") || (item.precipitation_probability ?? 0) >= 60) && (item.precipitation_probability ?? 100) >= 40;
  });
  const timed = events.filter((event) => !event.allDay);
  const today = events.filter((event) => (event.allDay ? +event.start <= now && +event.end > now : dayKey(event.start) === day));

  const news: News[] = [];
  // ---- what can't wait
  if (tells("danger")) for (const { entity, room } of watched) {
    const it = state(entity.entity_id);
    if (entity.domain !== "binary_sensor" || it?.state !== "on" || !DANGER.has(String(it.attributes.device_class))) continue;
    news.push({ key: `danger:${entity.entity_id}:${it.last_changed}`, mood: "danger", title: say("danger", { name: nameOf(entity) }), line: room.name });
  }
  if (plan.pro) for (const reminder of companion.reminders) {
    const at = reminder.text ? dueSince(reminder, now) : null;
    if (at) news.push({ key: `remind:${reminder.id}:${reminder.time}:${dayKey(at)}`, mood: "remind", title: reminder.text, line: timeText(at), snooze: true, act: { label: say("doneAct"), busy: say("doing"), ask: false, instant: true, run: () => Promise.resolve() } });
  }
  if (tells("calendar")) for (const event of timed) {
    const left = +event.start - now;
    if (left > companion.before * MINUTE || left < -5 * MINUTE) continue;
    news.push({ key: `event:${event.calendar}:${+event.start}:${event.title}`, mood: "calendar", title: event.title, line: [left > MINUTE ? say("inTime", { n: left < HOUR ? span(left, say) : timeText(event.start) }) : say("nowStart"), event.location].filter(Boolean).join(" · ") });
  }
  if (tells("open")) {
    const open = unshut.filter(({ entity }) => now - since(entity.entity_id) >= companion.after * MINUTE)
      .sort((a, b) => Number(a.entity.domain === "binary_sensor") - Number(b.entity.domain === "binary_sensor") || since(a.entity.entity_id) - since(b.entity.entity_id));
    for (const { entity } of open) {
      const lock = entity.domain === "lock", id = entity.entity_id;
      news.push({
        key: `open:${id}:${state(id)?.last_changed}`, mood: lock ? "lock" : String(state(id)?.attributes.device_class ?? "").startsWith("garage") ? "garage" : "door",
        title: nameOf(entity), line: say(lock ? "unlockedFor" : "openFor", { n: span(now - since(id), say) }),
        ...(companion.buttons && mine(entity) && (lock || closes(entity)) ? { act: { label: say(lock ? "lock" : "close"), busy: say(lock ? "locking" : "closing"), ask: Boolean(entity.confirm), run: () => (lock ? call("lock", "lock", [id]) : call("cover", "close_cover", [id])) } } : {}),
      });
    }
  }
  // ---- good night: what is still on or open, and one touch for all of it
  const bedAt = minutesOf(companion.bed), late = (clock - bedAt + 1440) % 1440;
  const bedtime = tells("bed") && late < 120;
  if (bedtime) {
    const off = lights.filter(({ entity }) => free(entity)).map(({ entity }) => entity.entity_id);
    const lock = companion.buttons ? unshut.filter(({ entity }) => entity.domain === "lock" && free(entity)).map(({ entity }) => entity.entity_id) : [];
    const shut = companion.buttons ? unshut.filter(({ entity }) => closes(entity) && free(entity)).map(({ entity }) => entity.entity_id) : [];
    const evening = new Date(now - late * MINUTE), morning = new Date(evening); if (bedAt >= 720) morning.setDate(morning.getDate() + 1);
    const first = timed.find((event) => dayKey(event.start) === dayKey(morning) && event.start.getHours() >= 5);
    const parts = [lights.length > 0 ? say("lightsCount", { n: String(lights.length) }) : "", unshut.length > 0 ? say("bedOpen", { names: some(unshut.map(({ entity }) => nameOf(entity))) }) : "", first ? say("tomorrowAt", { time: timeText(first.start), name: first.title }) : ""].filter(Boolean);
    const work = off.length + lock.length + shut.length > 0;
    news.push({
      key: `bed:${dayKey(evening)}`, mood: "bed", title: say("bedTitle"), line: lights.length + unshut.length === 0 ? [say("bedClear"), ...parts].join(" ") : parts.join(" · "), brief: !work, tip: !work,
      ...(work ? { act: { label: say("bedAct"), busy: say("doing"), ask: false, instant: true, run: () => Promise.all([call("light", "turn_off", off), call("lock", "lock", lock), call("cover", "close_cover", shut)]) } } : {}),
    });
  }
  if (tells("arrive")) for (const { id, at } of homes) if (now - at < HOME_FOR && state(id)?.state === "home") {
    news.push({ key: `arrive:${id}:${at}`, mood: "arrive", title: say("home", { name: friendly(id) }), line: say("welcome"), brief: true });
  }
  // Rain on its way with a window open is worth saying at once.
  if (tells("rain") && windows.length > 0 && (raining || coming)) news.push({ key: `rainopen:${windows.map(({ entity }) => entity.entity_id).join()}:${day}:${Math.floor(hour / 6)}`, mood: "rain", title: say("windowRain"), line: some(windows.map(({ entity }) => nameOf(entity))) });
  if (tells("laundry")) for (const { id, appliance, reading } of cycles) if (reading.fresh && reading.endedAt != null) {
    const dry = (appliance.kind ?? "washer") === "washer" && !quiet ? (raining || coming ? say("dryIn") : /sunny|partlycloudy/.test(weather.now?.condition ?? "") && hour >= 7 && hour < 16 ? say("dryOut") : "") : "";
    news.push({ key: `laundry:${id}:${Math.round(reading.endedAt / MINUTE)}`, mood: "laundry", title: appliance.name || say("laundryDone"), line: [appliance.name ? say("laundryDone") : "", dry].filter(Boolean).join(". ") });
  }
  if (tells("helper") && !quiet) for (const it of Object.values(hass.states)) if (it.entity_id.startsWith("vacuum.") && it.state === "error") {
    news.push({ key: `helper:${it.entity_id}:${it.last_changed}`, mood: "robot", title: say("helperHelp", { name: friendly(it.entity_id) }), line: typeof it.attributes.error === "string" ? it.attributes.error : "" });
  }

  // ---- suggestions: only while the assistant is awake
  if (!quiet) {
    if (tells("morning") && hour < 11) {
      const high = weather.daily[0]?.temperature == null ? undefined : Math.max(weather.daily[0].temperature, temperature ?? -99);
      const parts = [temperature != null ? `${Math.round(temperature)}°` : "", high != null ? say("maxT", { t: `${Math.round(high)}°` }) : "", coming?.datetime ? say("rainShort", { time: timeText(new Date(coming.datetime)) }) : "", today.length > 0 ? say(today.length === 1 ? "event1" : "events", { n: String(today.length) }) : ""].filter(Boolean);
      news.push({ key: `morning:${day}`, mood: "sun", title: say("morningTitle"), line: parts.join(" · "), tip: true, brief: true });
    }
    if (tells("dates") && occasion?.phase === "day" && occasion.greeting) news.push({ key: `date:${occasion.id}:${day}`, mood: "party", title: occasion.greeting, line: "", tip: true, brief: true });
    if (tells("ac")) for (const { entity, room } of entities) {
      const it = state(entity.entity_id);
      if (entity.domain !== "climate" || !it || ["unavailable", "unknown"].includes(it.state)) continue;
      const modes = Array.isArray(it.attributes.hvac_modes) ? it.attributes.hvac_modes as string[] : [];
      const window = windows.find((item) => item.room.id === room.id && now - since(item.entity.entity_id) > 5 * MINUTE);
      const inside = numeric(it.attributes.current_temperature);
      const mode = (hvac_mode: string, label: string): Partial<News> => (free(entity) && modes.includes(hvac_mode) ? { act: { label, busy: say("doing"), ask: false, instant: true, run: () => call("climate", "set_hvac_mode", [entity.entity_id], { hvac_mode }) } } : {});
      if (it.state !== "off" && window) news.push({ key: `ac:${entity.entity_id}:${state(window.entity.entity_id)?.last_changed}`, mood: "window", title: say("acWindow"), line: `${nameOf(entity)} · ${nameOf(window.entity)}`, tip: true, subjects: [`ac:${entity.entity_id}`], ...mode("off", say("turnOff")) });
      else if (it.state === "off" && inside != null && inside >= warm(28) && modes.includes("cool") && !away) news.push({ key: `warm:${entity.entity_id}:${day}:${Math.floor(hour / 6)}`, mood: "fan", title: say("roomHot", { room: room.name, t: `${Math.round(inside)}°` }), line: say("acOff"), tip: true, subjects: [`warm:${entity.entity_id}`], ...mode("cool", say("turnOn")) });
    }
    if (tells("lights") && !bedtime) {
      const busy = (room: Room) => room.entities.some((entity) => entity.domain === "binary_sensor" && ["motion", "occupancy", "presence"].includes(String(state(entity.entity_id)?.attributes.device_class)) && (state(entity.entity_id)?.state === "on" || now - since(entity.entity_id) < 20 * MINUTE));
      const long = lights.filter(({ entity, room }) => free(entity) && now - since(entity.entity_id) >= (away ? 10 * MINUTE : companion.lights * HOUR) && (away || !busy(room)));
      const keyed = long.map(({ entity }) => ({ entity, key: `light:${entity.entity_id}:${state(entity.entity_id)?.last_changed}` })).filter((item) => !silent(item.key, `light:${item.entity.entity_id}`));
      for (const group of keyed.length > 0 ? [keyed] : []) news.push({
        key: `lights:${group.map((item) => item.key).join()}`, keys: group.map((item) => item.key), mood: "light",
        title: away ? say("lightsAway") : group.length === 1 ? nameOf(group[0].entity) : say("lightsLong", { n: String(group.length) }),
        line: !away && group.length === 1 ? say("lightFor", { n: span(now - since(group[0].entity.entity_id), say) }) : some(group.map((item) => nameOf(item.entity))),
        tip: true, subjects: group.map((item) => `light:${item.entity.entity_id}`),
        act: { label: say("turnOff"), busy: say("doing"), ask: false, instant: true, run: () => call("light", "turn_off", group.map((item) => item.entity.entity_id)) },
      });
    }
    if (tells("todo") && todo && hour >= 7) for (const task of tasks) {
      const whole = (task.due ?? "").length === 10, at = task.due ? new Date(whole ? `${task.due}T00:00:00` : task.due) : null;
      if (!at || Number.isNaN(+at) || +at - now > (whole ? 0 : 30 * MINUTE)) continue;
      const late = whole ? dayKey(at) < day : +at < now;
      news.push({ key: `todo:${task.uid}:${day}`, mood: "todo", title: task.summary, line: late ? say("todoLate") : whole ? say("todoToday") : timeText(at), tip: true, act: { label: say("doneAct"), busy: say("doing"), ask: false, instant: true, run: () => call("todo", "update_item", [todo], { item: task.uid, status: "completed" }) } });
    }
    if (tells("rain") && coming?.datetime && !raining && windows.length === 0) {
      const storm = STORM.test(coming.condition ?? "");
      news.push({ key: `rain:${day}${storm ? ":storm" : ""}`, mood: "rain", title: say(storm ? "storm" : "umbrella"), line: say("rainAt", { time: timeText(new Date(coming.datetime)) }), tip: true, brief: true });
    }
    if (tells("bins") && (hour >= 17 || hour < 10)) {
      const wanted = hour >= 17 ? 1 : 0;
      const out = (config.bins ?? []).filter((bin) => state(bin.entity) && (bin.entity.startsWith("calendar.") && bin.match ? binEvents[`${bin.entity}|${bin.match}`] : binDays(state(bin.entity), bin.attribute)) === wanted).map((bin) => bin.name || friendly(bin.entity));
      if (out.length > 0) news.push({ key: `bins:${day}:${wanted}`, mood: "bin", title: say(wanted ? "binsTomorrow" : "binsToday"), line: some(out), tip: true });
    }
    if (tells("car") && hour >= 18) for (const [id, vehicle] of vehicles) {
      const car = vehicleStatus(hass, vehicle, vehicleEntities(hass, vehicle).slots, language, t);
      if (car.levelKind === "battery" && car.level != null && car.level <= 25 && !car.charging && !car.plugged) news.push({ key: `car:${id}:${day}`, mood: "car", title: say("carLow", { name: vehicle.name, n: String(Math.round(car.level)) }), line: say("carLine"), tip: true });
    }
    if (tells("plants")) {
      const dry = Object.values(hass.states).filter((it) => (it.entity_id.startsWith("plant.") && it.state === "problem" && /moisture low/i.test(String(it.attributes.problem ?? "")))).map((it) => friendly(it.entity_id));
      for (const { entity } of entities) { const it = state(entity.entity_id), value = numeric(it?.state); if (entity.domain === "sensor" && it?.attributes.device_class === "moisture" && value != null && value < 15) dry.push(nameOf(entity)); }
      if (dry.length > 0) news.push({ key: `plants:${dry.join()}:${day}`, mood: "plant", title: say("plantDry"), line: some(dry), tip: true });
    }
    if (tells("air")) for (const { entity, room } of entities) {
      const it = state(entity.entity_id), value = numeric(it?.state), kind = it?.attributes.device_class;
      if (entity.domain !== "sensor" || value == null) continue;
      if ((kind === "carbon_dioxide" && value >= 1200) || (kind === "pm25" && value >= 55)) news.push({ key: `air:${entity.entity_id}:${day}:${Math.floor(hour / 4)}`, mood: "window", title: say("airHeavy", { room: room.name }), line: say(kind === "pm25" ? "airPm" : "airCo2", { n: String(Math.round(value)) }), tip: true });
    }
    if (temperature != null && tells("hot") && temperature >= warm(32)) news.push({ key: `hot:${day}`, mood: "fan", title: say("hotTitle"), line: say("hotLine", { t: `${Math.round(temperature)}°` }), tip: true, brief: true });
    if (temperature != null && tells("cold") && temperature <= warm(10)) news.push({ key: `cold:${day}`, mood: "cold", title: say("cold"), line: say("now", { t: `${Math.round(temperature)}°` }), tip: true, brief: true });
    if (tells("solar") && hour >= 9 && hour < 16) {
      const it = state(config.energy.grid_export), value = numeric(it?.state), unit = String(it?.attributes.unit_of_measurement ?? "").toLowerCase();
      const kilowatts = value == null ? 0 : unit === "kw" ? value : unit === "w" ? value / 1000 : 0;
      if (kilowatts >= 1.5) news.push({ key: `solar:${day}`, mood: "sun", title: say("solarTitle"), line: say("solarLine", { n: new Intl.NumberFormat(language, { maximumFractionDigits: 1 }).format(kilowatts) }), tip: true, brief: true });
    }
    if (tells("battery")) {
      const weak = Object.values(hass.states).filter((it) => {
        if (it.attributes.device_class !== "battery") return false;
        const entry = hass.entities?.[it.entity_id] as { hidden?: boolean; platform?: string } | undefined, value = numeric(it.state);
        return !entry?.hidden && entry?.platform !== "mobile_app" && (it.entity_id.startsWith("binary_sensor.") ? it.state === "on" : it.entity_id.startsWith("sensor.") && value != null && value <= 15);
      });
      const week = Math.floor((now / (24 * HOUR) + 3) / 7);
      if (weak.length > 0) news.push({ key: `battery:${weak.map((it) => it.entity_id).sort().join()}:${week}`, mood: "battery", title: say("batteryLow"), line: some(weak.map((it) => friendly(it.entity_id))), tip: true });
    }
  }

  const next = timed.find((event) => +event.start > now && dayKey(event.start) === day);
  const calm = !news.some((item) => item.mood === "danger") && unshut.length === 0;
  return {
    news: news.filter((item) => item.keys || !silent(item.key, item.subjects?.[0])),
    status: {
      title: say(calm ? "okTitle" : "lookTitle"),
      line: [unshut.length > 0 ? say("bedOpen", { names: some(unshut.map(({ entity }) => nameOf(entity))) }) : "", say("lightsCount", { n: String(lights.length) }), temperature != null ? `${Math.round(temperature)}°` : "", next ? `${timeText(next.start)} ${next.title}` : ""].filter(Boolean).join(" · "),
    },
  };
}

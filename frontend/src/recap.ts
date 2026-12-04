import type { HomeAssistant } from "./types/home-assistant";
import type { HomeDeckConfig } from "./types/config";
import type { DiscoveryResponse } from "./types/discovery";
import { arrange, entityKey, getLayout, HOME_SCREEN, keyId, pageScreen, roomScreen } from "./layout";

// The Recap: what the home did over a year (or the last 30 or 7 days), read straight from Home Assistant.
// Detailed state history only goes back as far as the recorder keeps it (10 days by default), so on/off
// stats cover that window; energy and temperatures come from the long-term statistics, kept for good.

export type RecapPeriod = { kind: "year"; year: number } | { kind: "days"; days: 7 | 30 };

export interface Ranked { id: string; name: string; value: number; count?: number }
export interface Bucket { t: number; value: number; prev: number | null; solar?: number }

export interface RecapData {
  start: number;
  end: number;
  /** When the detailed history starts inside the period (the recorder's oldest state). */
  historyFrom: number | null;
  historyDays: number;
  totalEvents: number;
  entities: number;
  /** Events per weekday (0 = Sunday) and hour, local time. */
  heat: number[][];
  busiestHour: number | null;
  busiestDay: { t: number; count: number } | null;
  perDay: { t: number; count: number }[];
  lights: { hours: number; ons: number; avgMinutes: number; top: Ranked[]; longest: { name: string; hours: number; t: number } | null; nightOwl: number | null; count: number };
  appliances: { hours: number; ons: number; top: Ranked[] };
  covers: { moves: number; top: Ranked[] };
  doors: { opens: number; top: Ranked[] };
  motion: { detections: number; top: Ranked[] };
  locks: { unlocks: number; top: Ranked[] };
  alarm: { armedHours: number; arms: number; triggers: { t: number; name: string }[]; present: boolean };
  climate: { hours: number; top: Ranked[] };
  vacuum: { hours: number; runs: number };
  media: { hours: number; players: Ranked[]; songs: Ranked[]; artists: Ranked[]; tracks: number };
  people: { id: string; name: string; homeHours: number; trips: number; awayHours: number }[];
  automations: { runs: number; top: Ranked[]; perDay: { t: number; count: number }[]; count: number };
  scripts: { runs: number; top: Ranked[] };
  scenes: { runs: number; top: Ranked[] };
  offline: Ranked[];
  energy: null | {
    unit: string;
    total: number;
    prevTotal: number | null;
    solar: number;
    returned: number;
    cost: number | null;
    buckets: Bucket[];
    devices: Ranked[];
    gas: { total: number; prev: number | null; unit: string } | null;
    water: { total: number; prev: number | null; unit: string } | null;
  };
  /** HomeDeck's own memory of the days (Pro): where it stands and how far the recorder goes. */
  memory: { pro: boolean; keep: boolean; keeping: boolean; first: number | null; keepDays: number; years: Record<string, number>; savedDays: number; recorderFrom: number };
  temperature: null | {
    unit: string;
    hottest: { value: number; name: string; t: number };
    coldest: { value: number; name: string; t: number };
    main: string;
    months: { t: number; mean: number; min: number; max: number }[];
  };
}

export type RecapProgress = (share: number) => void;

const HOUR = 3_600_000;
const DAY = 24 * HOUR;
const OFF = new Set(["unavailable", "unknown"]);
const DOOR_CLASSES = new Set(["door", "window", "garage_door", "opening"]);
const MOTION_CLASSES = new Set(["motion", "occupancy", "presence"]);
const OUTDOOR = /outdoor|outside|exter|fora|au(ss|ß)en|buiten|utomhus|d[ıi][sş]|esterno|balc|varanda|garden|jardim|weather|clima/i;

export function periodRange(period: RecapPeriod, now = Date.now()): { start: number; end: number; prevStart: number; prevEnd: number } {
  if (period.kind === "days") {
    const end = now;
    const start = startOfDay(now - (period.days - 1) * DAY);
    return { start, end, prevStart: start - period.days * DAY, prevEnd: start };
  }
  const start = new Date(period.year, 0, 1).getTime();
  const end = Math.min(new Date(period.year + 1, 0, 1).getTime(), now);
  return { start, end, prevStart: new Date(period.year - 1, 0, 1).getTime(), prevEnd: start };
}

/** The year the Recap opens on: the current one, or last year in the first half of January. */
export function defaultYear(now = new Date()): number {
  return now.getMonth() === 0 && now.getDate() < 15 ? now.getFullYear() - 1 : now.getFullYear();
}

/** What the Recap counts: the entities shown in HomeDeck, plus the ones added in the Recap, minus the ones left out. */
export interface RecapScope { ids: Set<string>; exclude: Set<string>; key: string }

/** The sections of the Recap, in the order of the dashboard; each one can be hidden. */
export const RECAP_SECTIONS = ["activity", "energy", "lights", "automations", "appliances", "doors", "motion", "covers", "climate", "scenes", "security", "media", "temperature", "people", "records", "offline"] as const;
export type RecapSection = (typeof RECAP_SECTIONS)[number];

/** Every entity HomeDeck shows: room cards not hidden, devices added to screens, folders and lists,
 * custom pages, Home's own devices, the rooms' temperature sensors and the people in the header. */
export function homedeckEntities(config: HomeDeckConfig, rooms: DiscoveryResponse["rooms"], hass: HomeAssistant): Set<string> {
  const ids = new Set<string>();
  const screen = (name: string, entityIds: string[]) => {
    const layout = getLayout(config, name);
    const hidden = new Set(layout.hidden);
    for (const key of arrange(entityIds.map(entityKey), layout, true).visible) ids.add(keyId(key));
    for (const id of layout.added ?? []) if (!hidden.has(entityKey(id))) ids.add(id);
    for (const [key, folder] of Object.entries(layout.folders ?? {})) if (!hidden.has(key)) folder.entities.forEach((id) => ids.add(id));
    for (const [key, list] of Object.entries(layout.lists ?? {})) if (!hidden.has(key)) list.entities.forEach((id) => ids.add(id));
  };
  for (const room of rooms) screen(roomScreen(room.id), room.entities.map((entity) => entity.entity_id));
  screen(HOME_SCREEN, []);
  for (const page of config.pages ?? []) screen(pageScreen(page.id), page.entity_ids ?? []);
  for (const id of config.visibility?.visible_home_entities ?? []) ids.add(id);
  for (const id of config.priority_cards?.featured_entity_ids ?? []) ids.add(id);
  for (const room of rooms) { const sensor = config.rooms?.[room.id]?.temperature; if (sensor) ids.add(sensor); }
  for (const [key, links] of Object.entries(config.card_links ?? {})) if (!key.startsWith("entity:") || ids.has(keyId(key))) links.forEach((id) => ids.add(id));
  if (config.home?.show_presence) {
    const people = config.home.presence_people?.length ? config.home.presence_people : Object.keys(hass.states).filter((id) => id.startsWith("person."));
    people.forEach((id) => ids.add(id));
  }
  return ids;
}

/** HomeDeck's entities, the enabled automations (they are never cards of their own), plus the Recap's own choices. */
export function recapScope(config: HomeDeckConfig, rooms: DiscoveryResponse["rooms"], hass: HomeAssistant): RecapScope {
  const base = homedeckEntities(config, rooms, hass);
  for (const [id, state] of Object.entries(hass.states)) if (id.startsWith("automation.") && state.state === "on") base.add(id);
  const include = config.recap?.include ?? [];
  const exclude = new Set(config.recap?.exclude ?? []);
  include.forEach((id) => base.add(id));
  for (const id of exclude) base.delete(id);
  const key = `${[...base].sort().join(",")}|${[...exclude].sort().join(",")}`;
  return { ids: base, exclude, key: String(hash(key)) };
}

function hash(text: string): number {
  let value = 0;
  for (let index = 0; index < text.length; index += 1) value = (Math.imul(value, 31) + text.charCodeAt(index)) | 0;
  return value;
}

/** What kind of thing an entity is in the Recap, or null when the Recap doesn't count it. */
export function recapKind(hass: HomeAssistant, id: string): string | null {
  const domain = domainOf(id);
  if (domain === "binary_sensor") { const kind = classOf(hass, id); return DOOR_CLASSES.has(kind) ? "doors" : MOTION_CLASSES.has(kind) ? "motion" : null; }
  if (domain === "sensor") return hass.states[id]?.attributes.device_class === "temperature" && hass.states[id]?.attributes.state_class === "measurement" ? "temperature" : null;
  const kinds: Record<string, string> = { light: "lights", switch: "appliances", fan: "appliances", humidifier: "appliances", water_heater: "appliances", cover: "covers", lock: "security", alarm_control_panel: "security", climate: "climate", vacuum: "climate", media_player: "media", person: "people", scene: "scenes", script: "scenes", automation: "automations" };
  return kinds[domain] ?? null;
}

const cache = new Map<string, { at: number; data: Promise<RecapData> }>();

export function loadRecap(hass: HomeAssistant, period: RecapPeriod, scope: RecapScope, progress?: RecapProgress): Promise<RecapData> {
  const key = `${period.kind === "year" ? `y${period.year}` : `d${period.days}`}:${scope.key}`;
  const hit = cache.get(key);
  if (hit && Date.now() - hit.at < 10 * 60_000) { progress?.(1); return hit.data; }
  const data = build(hass, period, scope, progress);
  cache.set(key, { at: Date.now(), data });
  data.catch(() => cache.delete(key));
  return data;
}

type Row = { s: string; t: number; a?: Record<string, unknown> };
interface Compressed { s?: string; a?: Record<string, unknown>; lu?: number; lc?: number }

function name(hass: HomeAssistant, id: string): string {
  const value = hass.states[id]?.attributes.friendly_name;
  return typeof value === "string" && value.trim() ? value : id.split(".")[1]?.replace(/_/g, " ") ?? id;
}

function domainOf(id: string) { return id.split(".")[0]; }
function classOf(hass: HomeAssistant, id: string) { return String(hass.states[id]?.attributes.device_class ?? ""); }

/** The entities worth counting: everything that switches, opens, plays or moves, from all of Home Assistant. */
function pickEntities(hass: HomeAssistant, scope: RecapScope): string[] {
  return Object.keys(hass.states).filter((id) => {
    if (!scope.ids.has(id)) return false;
    const domain = domainOf(id);
    if (["light", "switch", "fan", "cover", "lock", "alarm_control_panel", "media_player", "climate", "vacuum", "person", "scene", "water_heater", "humidifier"].includes(domain)) return true;
    if (domain === "binary_sensor") { const kind = classOf(hass, id); return DOOR_CLASSES.has(kind) || MOTION_CLASSES.has(kind); }
    return false;
  });
}

async function history(hass: HomeAssistant, ids: string[], start: number, end: number, attributes: boolean): Promise<Record<string, Row[]>> {
  if (!ids.length) return {};
  const result = await hass.connection.sendMessagePromise<Record<string, Compressed[]>>({
    type: "history/history_during_period",
    start_time: new Date(start).toISOString(),
    end_time: new Date(end).toISOString(),
    entity_ids: ids,
    minimal_response: !attributes,
    no_attributes: !attributes,
    significant_changes_only: !attributes,
  });
  const rows: Record<string, Row[]> = {};
  for (const [id, items] of Object.entries(result ?? {})) {
    let last: Record<string, unknown> | undefined;
    rows[id] = items.map((item) => {
      if (item.a) last = item.a;
      return { s: String(item.s ?? ""), t: Math.max(start, (item.lu ?? item.lc ?? 0) * 1000), a: attributes ? last : undefined };
    }).filter((row) => row.t > 0).sort((a, b) => a.t - b.t);
  }
  return rows;
}

function chunks<T>(list: T[], size: number): T[][] {
  const result: T[][] = [];
  for (let index = 0; index < list.length; index += size) result.push(list.slice(index, index + size));
  return result;
}

type StatRow = { start: number | string; change?: number | null; mean?: number | null; min?: number | null; max?: number | null };

async function statistics(hass: HomeAssistant, ids: string[], start: number, end: number, period: "day" | "month", types: string[], units?: Record<string, string>): Promise<Record<string, { t: number; change: number; mean: number | null; min: number | null; max: number | null }[]>> {
  if (!ids.length) return {};
  const result = await hass.connection.sendMessagePromise<Record<string, StatRow[]>>({
    type: "recorder/statistics_during_period",
    start_time: new Date(start).toISOString(),
    end_time: new Date(end).toISOString(),
    statistic_ids: ids,
    period,
    types,
    ...(units ? { units } : {}),
  });
  const out: Record<string, { t: number; change: number; mean: number | null; min: number | null; max: number | null }[]> = {};
  for (const [id, rows] of Object.entries(result ?? {})) {
    out[id] = rows.map((row) => ({
      t: typeof row.start === "number" ? row.start : Date.parse(row.start),
      change: Number(row.change ?? 0) || 0,
      mean: row.mean ?? null,
      min: row.min ?? null,
      max: row.max ?? null,
    }));
  }
  return out;
}

interface EnergyPrefs {
  energy_sources?: Array<{ type: string; stat_energy_from?: string; stat_energy_to?: string; stat_cost?: string | null; flow_from?: Array<{ stat_energy_from: string; stat_cost?: string | null }>; flow_to?: Array<{ stat_energy_to: string }> }>;
  device_consumption?: Array<{ stat_consumption: string; name?: string | null }>;
}

function startOfDay(t: number) { const d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); }
function startOfMonth(t: number) { const d = new Date(t); return new Date(d.getFullYear(), d.getMonth(), 1).getTime(); }

function rank(map: Map<string, { value: number; count: number }>, hass: HomeAssistant, limit = 10): Ranked[] {
  return [...map.entries()].filter(([, v]) => v.value > 0 || v.count > 0)
    .sort((a, b) => b[1].value - a[1].value || b[1].count - a[1].count).slice(0, limit)
    .map(([id, v]) => ({ id, name: name(hass, id), value: v.value, count: v.count }));
}

function bump(map: Map<string, { value: number; count: number }>, id: string, value: number, count: number) {
  const current = map.get(id) ?? { value: 0, count: 0 };
  current.value += value;
  current.count += count;
  map.set(id, current);
}

/** Time spent in a matching state, how many times it started, and the longest stretch. */
function spans(rows: Row[], end: number, on: (state: string) => boolean) {
  let total = 0; let starts = 0; let longest = 0; let longestAt = 0; let sessions = 0; let runStart = 0;
  const startTimes: number[] = [];
  for (let index = 0; index < rows.length; index += 1) {
    const row = rows[index];
    const until = rows[index + 1]?.t ?? end;
    const prev = rows[index - 1];
    if (on(row.s)) {
      const length = Math.max(0, until - row.t);
      total += length;
      if (!prev || !on(prev.s)) { sessions += 1; runStart = row.t; }
      if (until - runStart > longest) { longest = until - runStart; longestAt = runStart; }
      if (prev && !on(prev.s) && !OFF.has(prev.s)) { starts += 1; startTimes.push(row.t); }
    }
  }
  return { total, starts, longest, longestAt, sessions, startTimes };
}

async function build(hass: HomeAssistant, period: RecapPeriod, scope: RecapScope, progress?: RecapProgress): Promise<RecapData> {
  const { start, end, prevStart, prevEnd } = periodRange(period);
  const ids = pickEntities(hass, scope);
  const media = ids.filter((id) => domainOf(id) === "media_player");
  const plain = ids.filter((id) => domainOf(id) !== "media_player");
  const groups = chunks(plain, 40);
  const steps = groups.length + 4;
  let done = 0;
  const step = () => { done += 1; progress?.(Math.min(0.99, done / steps)); };

  // HomeDeck's kept days (Pro) cover what the recorder already forgot: they are used before the first full
  // day the recorder still has, and the recorder from there on.
  const saved = await hass.connection.sendMessagePromise<SavedDays>({ type: "homedeck/recap/days", start: isoDay(start), end: isoDay(end - 1) }).catch(() => null);
  const recorderFrom = startOfDay(Date.now() - (Math.max(1, saved?.keep_days ?? 10) - 1) * DAY);
  const older = Object.keys(saved?.days ?? {}).filter((key) => dayStart(key) < recorderFrom && dayStart(key) >= start);
  const from = older.length ? Math.max(start, recorderFrom) : start;

  const rows: Record<string, Row[]> = {};
  for (const group of groups) {
    Object.assign(rows, await history(hass, group, from, end, false).catch(() => ({})));
    step();
  }
  for (const group of chunks(media, 8)) Object.assign(rows, await history(hass, group, from, end, true).catch(() => ({})));
  step();

  // Automations and scripts: each run is a logbook entry without a state.
  const runners = Object.keys(hass.states).filter((id) => ["automation", "script"].includes(domainOf(id)) && scope.ids.has(id));
  const logbook = runners.length ? await hass.connection.sendMessagePromise<Array<{ entity_id?: string; when: number | string; state?: string }>>({
    type: "logbook/get_events", start_time: new Date(from).toISOString(), end_time: new Date(end).toISOString(), entity_ids: runners,
  }).catch(() => []) : [];
  step();

  const heat = Array.from({ length: 7 }, () => Array<number>(24).fill(0));
  const days = new Map<number, number>();
  const autoDays = new Map<number, number>();
  const mark = (t: number, weight = 1) => {
    const d = new Date(t);
    heat[d.getDay()][d.getHours()] += weight;
    const day = startOfDay(t);
    days.set(day, (days.get(day) ?? 0) + weight);
  };

  let historyFrom: number | null = null;
  let totalEvents = 0;
  const lights = new Map<string, { value: number; count: number }>();
  const appliances = new Map<string, { value: number; count: number }>();
  const covers = new Map<string, { value: number; count: number }>();
  const doors = new Map<string, { value: number; count: number }>();
  const motion = new Map<string, { value: number; count: number }>();
  const locks = new Map<string, { value: number; count: number }>();
  const climate = new Map<string, { value: number; count: number }>();
  const players = new Map<string, { value: number; count: number }>();
  const songs = new Map<string, { value: number; count: number }>();
  const artists = new Map<string, { value: number; count: number }>();
  const scenes = new Map<string, { value: number; count: number }>();
  const offline = new Map<string, { value: number; count: number }>();
  const lightHours = Array<number>(24).fill(0);
  let lightLongest: RecapData["lights"]["longest"] = null;
  let lightSessions = 0; let lightOnMs = 0;
  const alarm = { armedHours: 0, arms: 0, triggers: [] as { t: number; name: string }[], present: false };
  const vacuum = { hours: 0, runs: 0 };
  let mediaMs = 0; let tracks = 0;
  const personAgg = new Map<string, { home: number; away: number; trips: number }>();
  const addPerson = (id: string, home: number, away: number, trips: number) => {
    const current = personAgg.get(id) ?? { home: 0, away: 0, trips: 0 };
    personAgg.set(id, { home: current.home + home, away: current.away + away, trips: current.trips + trips });
  };

  for (const [id, list] of Object.entries(rows)) {
    if (!list.length) continue;
    const first = list.find((row) => !OFF.has(row.s));
    if (first && (historyFrom == null || list[0].t < historyFrom)) historyFrom = list[0].t;
    totalEvents += Math.max(0, list.length - 1);
    let drops = 0;
    for (let index = 1; index < list.length; index += 1) if (list[index].s === "unavailable" && list[index - 1].s !== "unavailable") drops += 1;
    if (drops) bump(offline, id, drops, drops);
    const domain = domainOf(id);

    if (domain === "light" || domain === "switch" || domain === "fan" || domain === "humidifier" || domain === "water_heater") {
      const span = spans(list, end, (s) => s === "on" || (domain === "water_heater" && !["off", ...OFF].includes(s)));
      span.startTimes.forEach((t) => mark(t));
      if (domain === "light") {
        bump(lights, id, span.total / HOUR, span.starts);
        lightSessions += span.sessions; lightOnMs += span.total;
        for (const t of span.startTimes) lightHours[new Date(t).getHours()] += 1;
        if (span.longest > 0 && (!lightLongest || span.longest / HOUR > lightLongest.hours)) lightLongest = { name: name(hass, id), hours: span.longest / HOUR, t: span.longestAt };
      } else bump(appliances, id, span.total / HOUR, span.starts);
    } else if (domain === "cover") {
      const span = spans(list, end, (s) => s === "open" || s === "opening");
      let moves = 0;
      for (let index = 1; index < list.length; index += 1) {
        const a = list[index - 1].s; const b = list[index].s;
        if (a !== b && !OFF.has(a) && !OFF.has(b) && (b === "opening" || b === "closing" || (b === "open" && a === "closed") || (b === "closed" && a === "open"))) { moves += 1; mark(list[index].t); }
      }
      bump(covers, id, moves, span.starts);
    } else if (domain === "binary_sensor") {
      const span = spans(list, end, (s) => s === "on");
      span.startTimes.forEach((t) => mark(t, DOOR_CLASSES.has(classOf(hass, id)) ? 1 : 0.25));
      bump(DOOR_CLASSES.has(classOf(hass, id)) ? doors : motion, id, span.starts, span.starts);
    } else if (domain === "lock") {
      const span = spans(list, end, (s) => s === "unlocked" || s === "open");
      span.startTimes.forEach((t) => mark(t));
      bump(locks, id, span.starts, span.starts);
    } else if (domain === "alarm_control_panel") {
      alarm.present = true;
      const span = spans(list, end, (s) => s.startsWith("armed") || s === "triggered" || s === "pending");
      alarm.armedHours += span.total / HOUR; alarm.arms += span.starts;
      for (let index = 1; index < list.length; index += 1) if (list[index].s === "triggered" && list[index - 1].s !== "triggered") alarm.triggers.push({ t: list[index].t, name: name(hass, id) });
    } else if (domain === "climate") {
      const span = spans(list, end, (s) => !["off", ...OFF].includes(s));
      bump(climate, id, span.total / HOUR, span.starts);
    } else if (domain === "vacuum") {
      const span = spans(list, end, (s) => s === "cleaning");
      vacuum.hours += span.total / HOUR; vacuum.runs += span.starts;
    } else if (domain === "person") {
      const home = spans(list, end, (s) => s === "home");
      const away = spans(list, end, (s) => s !== "home" && !OFF.has(s));
      addPerson(id, home.total / HOUR, away.total / HOUR, away.starts);
    } else if (domain === "scene") {
      const runs = list.slice(1).filter((row, index) => row.s !== list[index].s && !OFF.has(row.s)).length;
      list.slice(1).forEach((row, index) => { if (row.s !== list[index].s && !OFF.has(row.s)) mark(row.t); });
      bump(scenes, id, runs, runs);
    } else if (domain === "media_player") {
      const span = spans(list, end, (s) => s === "playing");
      span.startTimes.forEach((t) => mark(t));
      mediaMs += span.total;
      bump(players, id, span.total / HOUR, span.starts);
      // Songs and artists: a new title while playing counts as one play, its time until the next change.
      let current = ""; let since = 0;
      const close = (until: number) => { if (current && since) bump(songs, current, Math.max(0, until - since) / 60_000, 0); };
      for (let index = 0; index < list.length; index += 1) {
        const row = list[index];
        const title = typeof row.a?.media_title === "string" ? row.a.media_title : "";
        const artist = typeof row.a?.media_artist === "string" ? row.a.media_artist : "";
        const key = row.s === "playing" && title ? `${title}\u0001${artist}` : "";
        if (key !== current) {
          close(row.t);
          if (key) { tracks += 1; bump(songs, key, 0, 1); if (artist) bump(artists, artist, 0, 1); }
          current = key; since = row.t;
        }
      }
      close(end);
    }
  }

  const runs = new Map<string, { value: number; count: number }>();
  const scriptRuns = new Map<string, { value: number; count: number }>();

  // The kept days: the same numbers, a day at a time, for the entities the Recap counts.
  const seenIds = new Set(Object.keys(rows));
  const savedNames = saved?.names ?? {};
  const label = (id: string) => (hass.states[id] ? name(hass, id) : savedNames[id] ?? id);
  for (const key of older) {
    const day = dayStart(key);
    if (historyFrom == null || day < historyFrom) historyFrom = day;
    for (const [id, item] of Object.entries(saved?.days[key] ?? {})) {
      if (!scope.ids.has(id)) continue;
      const domain = domainOf(id);
      const kind = recapKind(hass, id);
      if (!kind) continue;
      seenIds.add(id);
      const o = item.o ?? 0; const n = item.n ?? 0;
      const weight = kind === "doors" ? 1 : kind === "motion" ? 0.25 : kind === "automations" || domain === "script" ? 0.5 : ["people", "climate"].includes(kind) || domain === "alarm_control_panel" ? 0 : 1;
      for (const [hour, count] of Object.entries(item.h ?? {})) if (weight) mark(day + Number(hour) * HOUR + HOUR / 2, count * weight);
      totalEvents += (item.e ?? 0) + (kind === "automations" || domain === "script" ? n : 0);
      if (item.u) bump(offline, id, item.u, item.u);
      if (domain === "light") {
        bump(lights, id, o / 3600, n);
        lightSessions += item.s ?? 0; lightOnMs += o * 1000;
        for (const [hour, count] of Object.entries(item.h ?? {})) lightHours[Number(hour)] += count;
        if (item.l && (!lightLongest || item.l / 3600 > lightLongest.hours)) lightLongest = { name: label(id), hours: item.l / 3600, t: (item.lt ?? 0) * 1000 };
      } else if (kind === "appliances") bump(appliances, id, o / 3600, n);
      else if (domain === "cover") bump(covers, id, item.m ?? 0, n);
      else if (kind === "doors") bump(doors, id, n, n);
      else if (kind === "motion") bump(motion, id, n, n);
      else if (domain === "lock") bump(locks, id, n, n);
      else if (domain === "alarm_control_panel") {
        alarm.present = true; alarm.armedHours += o / 3600; alarm.arms += n;
        for (const t of item.t ?? []) alarm.triggers.push({ t: t * 1000, name: label(id) });
      } else if (domain === "climate") bump(climate, id, o / 3600, n);
      else if (domain === "vacuum") { vacuum.hours += o / 3600; vacuum.runs += n; }
      else if (domain === "person") addPerson(id, o / 3600, (item.a ?? 0) / 3600, n);
      else if (domain === "scene") bump(scenes, id, n, n);
      else if (domain === "media_player") {
        mediaMs += o * 1000;
        bump(players, id, o / 3600, n);
        for (const [song, [plays, minutes]] of Object.entries(item.g ?? {})) {
          tracks += plays;
          bump(songs, song, minutes, plays);
          const artist = song.split("\u0001")[1];
          if (artist) bump(artists, artist, 0, plays);
        }
      } else if (domain === "automation") {
        bump(runs, id, n, n);
        autoDays.set(day, (autoDays.get(day) ?? 0) + n);
      } else if (domain === "script") bump(scriptRuns, id, n, n);
    }
  }
  const people: RecapData["people"] = [...personAgg.entries()].map(([id, p]) => ({ id, name: label(id), homeHours: p.home, awayHours: p.away, trips: p.trips }));
  for (const entry of logbook ?? []) {
    if (!entry.entity_id || entry.state !== undefined) continue;
    const t = typeof entry.when === "number" ? entry.when * 1000 : Date.parse(entry.when);
    if (!Number.isFinite(t)) continue;
    totalEvents += 1;
    mark(t, 0.5);
    if (domainOf(entry.entity_id) === "automation") {
      bump(runs, entry.entity_id, 1, 1);
      const day = startOfDay(t); autoDays.set(day, (autoDays.get(day) ?? 0) + 1);
      if (historyFrom == null || t < historyFrom) historyFrom = t;
    } else bump(scriptRuns, entry.entity_id, 1, 1);
  }

  const [energy, temperature] = await Promise.all([
    loadEnergy(hass, period, start, end, prevStart, prevEnd, scope).catch(() => null).finally(step),
    loadTemperature(hass, start, end, scope).catch(() => null).finally(step),
  ]);

  const sum = (map: Map<string, { value: number; count: number }>, field: "value" | "count") => [...map.values()].reduce((a, b) => a + b[field], 0);
  const coveredFrom = historyFrom ?? end;
  const historyDays = Math.max(0, (end - Math.max(start, coveredFrom)) / DAY);
  let busiestHour: number | null = null; let best = 0;
  for (let hour = 0; hour < 24; hour += 1) { const total = heat.reduce((a, day) => a + day[hour], 0); if (total > best) { best = total; busiestHour = hour; } }
  const perDay = [...days.entries()].map(([t, count]) => ({ t, count: Math.round(count) })).sort((a, b) => a.t - b.t);
  const busiestDay = perDay.reduce<RecapData["busiestDay"]>((top, day) => (!top || day.count > top.count ? day : top), null);
  let nightOwl: number | null = null; let owl = 0;
  lightHours.forEach((count, hour) => { if (count > owl) { owl = count; nightOwl = hour; } });
  const songList = rank(songs, hass, 40).sort((a, b) => (b.count ?? 0) - (a.count ?? 0) || b.value - a.value).slice(0, 10)
    .map((song) => { const [title, artist] = song.id.split("\u0001"); return { ...song, name: title, id: artist ?? "" }; });
  const artistList = [...artists.entries()].sort((a, b) => b[1].count - a[1].count).slice(0, 8).map(([id, v]) => ({ id, name: id, value: v.count, count: v.count }));
  const lightCount = ids.filter((id) => domainOf(id) === "light").length;

  progress?.(1);
  return {
    start, end,
    historyFrom,
    historyDays,
    totalEvents,
    entities: seenIds.size,
    heat, busiestHour, busiestDay, perDay,
    lights: { hours: sum(lights, "value"), ons: sum(lights, "count"), avgMinutes: lightSessions ? lightOnMs / lightSessions / 60_000 : 0, top: rank(lights, hass), longest: lightLongest, nightOwl, count: lightCount },
    appliances: { hours: sum(appliances, "value"), ons: sum(appliances, "count"), top: rank(appliances, hass) },
    covers: { moves: sum(covers, "value"), top: rank(covers, hass) },
    doors: { opens: sum(doors, "value"), top: rank(doors, hass) },
    motion: { detections: sum(motion, "value"), top: rank(motion, hass) },
    locks: { unlocks: sum(locks, "value"), top: rank(locks, hass) },
    alarm: { ...alarm, triggers: alarm.triggers.sort((a, b) => b.t - a.t).slice(0, 12) },
    climate: { hours: sum(climate, "value"), top: rank(climate, hass) },
    vacuum,
    media: { hours: mediaMs / HOUR, players: rank(players, hass), songs: songList, artists: artistList, tracks },
    people: people.sort((a, b) => b.trips - a.trips),
    automations: { runs: sum(runs, "count"), top: rank(runs, hass), perDay: [...autoDays.entries()].map(([t, count]) => ({ t, count })).sort((a, b) => a.t - b.t), count: runners.filter((id) => domainOf(id) === "automation").length },
    scripts: { runs: sum(scriptRuns, "count"), top: rank(scriptRuns, hass) },
    scenes: { runs: sum(scenes, "value"), top: rank(scenes, hass) },
    offline: rank(offline, hass, 8),
    energy,
    temperature,
    memory: {
      pro: Boolean(saved?.pro), keep: saved?.keep !== false, keeping: Boolean(saved?.keeping),
      first: saved?.first ? dayStart(saved.first) : null, keepDays: saved?.keep_days ?? 10,
      years: saved?.years ?? {}, savedDays: older.length, recorderFrom: older.length ? from : coveredFrom,
    },
  };
}

interface SavedDay { o?: number; a?: number; n?: number; s?: number; l?: number; lt?: number; m?: number; e?: number; u?: number; h?: Record<string, number>; t?: number[]; g?: Record<string, [number, number]> }
interface SavedDays { pro: boolean; keep: boolean; keeping: boolean; keep_days: number; first: string | null; last: string | null; years: Record<string, number>; days: Record<string, Record<string, SavedDay>>; names: Record<string, string> }

function isoDay(t: number): string {
  const d = new Date(t);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
function dayStart(key: string): number {
  const [y, m, d] = key.split("-").map(Number);
  return new Date(y, m - 1, d).getTime();
}

async function loadEnergy(hass: HomeAssistant, period: RecapPeriod, start: number, end: number, prevStart: number, prevEnd: number, scope: RecapScope): Promise<RecapData["energy"]> {
  const prefs = await hass.connection.sendMessagePromise<EnergyPrefs>({ type: "energy/get_prefs" });
  const sources = prefs?.energy_sources ?? [];
  const from = sources.filter((s) => s.type === "grid").flatMap((s) => [...(s.flow_from ?? []).map((f) => f.stat_energy_from), ...(s.stat_energy_from ? [s.stat_energy_from] : [])]);
  const to = sources.filter((s) => s.type === "grid").flatMap((s) => [...(s.flow_to ?? []).map((f) => f.stat_energy_to), ...(s.stat_energy_to ? [s.stat_energy_to] : [])]);
  const costs = sources.filter((s) => s.type === "grid").flatMap((s) => [...(s.flow_from ?? []).map((f) => f.stat_cost), s.stat_cost]).filter((id): id is string => Boolean(id));
  const solar = sources.filter((s) => s.type === "solar" && s.stat_energy_from).map((s) => s.stat_energy_from as string);
  const gas = sources.filter((s) => s.type === "gas" && s.stat_energy_from).map((s) => s.stat_energy_from as string);
  const water = sources.filter((s) => s.type === "water" && s.stat_energy_from).map((s) => s.stat_energy_from as string);
  // The home's own meters always count; the devices in its energy dashboard can be left out like any entity.
  const devices = (prefs?.device_consumption ?? []).map((d) => d.stat_consumption).filter((id) => !scope.exclude.has(id));
  if (!from.length && !solar.length && !gas.length && !water.length) return null;

  const bucket: "day" | "month" = period.kind === "year" ? "month" : "day";
  const energyIds = [...from, ...to, ...solar, ...devices];
  // The total before covers the same stretch of time as now (Jan 1 to today, not all of last year).
  const [now, before, other, otherBefore, cost, sameSpan] = await Promise.all([
    statistics(hass, energyIds, start, end, bucket, ["change"], { energy: "kWh" }),
    statistics(hass, [...from, ...solar], prevStart, prevEnd, bucket, ["change"], { energy: "kWh" }),
    statistics(hass, [...gas, ...water], start, end, "month", ["change"]),
    statistics(hass, [...gas, ...water], prevStart, prevEnd, "month", ["change"]),
    statistics(hass, costs, start, end, "month", ["change"]).catch(() => ({})),
    statistics(hass, from, prevStart, Math.min(prevEnd, prevStart + (end - start)), "day", ["change"], { energy: "kWh" }).catch(() => ({})),
  ]);
  const total = (stats: typeof now, list: string[]) => list.reduce((a, id) => a + (stats[id] ?? []).reduce((b, row) => b + row.change, 0), 0);
  const align = (t: number) => (bucket === "month" ? startOfMonth(t) : startOfDay(t));

  const slots: number[] = [];
  for (let t = align(start); t < end; t = bucket === "month" ? new Date(new Date(t).getFullYear(), new Date(t).getMonth() + 1, 1).getTime() : t + DAY) slots.push(t);
  const shift = (t: number) => (period.kind === "year" ? new Date(new Date(t).getFullYear() + 1, new Date(t).getMonth(), 1).getTime() : startOfDay(t + (start - prevStart)));
  const values = new Map<number, number>(); const solarValues = new Map<number, number>(); const prevValues = new Map<number, number>();
  for (const id of from) for (const row of now[id] ?? []) values.set(align(row.t), (values.get(align(row.t)) ?? 0) + row.change);
  for (const id of solar) for (const row of now[id] ?? []) solarValues.set(align(row.t), (solarValues.get(align(row.t)) ?? 0) + row.change);
  for (const id of from) for (const row of before[id] ?? []) { const t = shift(align(row.t)); prevValues.set(t, (prevValues.get(t) ?? 0) + row.change); }
  const hasPrev = from.some((id) => (before[id] ?? []).length > 0);

  const meta = (ids: string[]) => { const id = ids[0]; const unit = id ? hass.states[id]?.attributes.unit_of_measurement : undefined; return typeof unit === "string" ? unit : ""; };
  return {
    unit: "kWh",
    total: total(now, from),
    prevTotal: hasPrev ? total(sameSpan as typeof now, from) || null : null,
    solar: total(now, solar),
    returned: total(now, to),
    cost: costs.length ? total(cost as typeof now, costs) : null,
    buckets: slots.map((t) => ({ t, value: values.get(t) ?? 0, prev: hasPrev ? prevValues.get(t) ?? 0 : null, solar: solarValues.get(t) ?? 0 })),
    devices: devices.map((id) => ({ id, name: (prefs.device_consumption ?? []).find((d) => d.stat_consumption === id)?.name || name(hass, id), value: total(now, [id]) })).filter((d) => d.value > 0).sort((a, b) => b.value - a.value).slice(0, 8),
    gas: gas.length ? { total: total(other, gas), prev: (otherBefore[gas[0]] ?? []).length ? total(otherBefore, gas) : null, unit: meta(gas) } : null,
    water: water.length ? { total: total(other, water), prev: (otherBefore[water[0]] ?? []).length ? total(otherBefore, water) : null, unit: meta(water) } : null,
  };
}

async function loadTemperature(hass: HomeAssistant, start: number, end: number, scope: RecapScope): Promise<RecapData["temperature"]> {
  const sensors = Object.values(hass.states).filter((s) => scope.ids.has(s.entity_id) && s.entity_id.startsWith("sensor.") && s.attributes.device_class === "temperature" && s.attributes.state_class === "measurement");
  if (!sensors.length) return null;
  const sorted = [...sensors].sort((a, b) => Number(OUTDOOR.test(`${b.entity_id} ${b.attributes.friendly_name ?? ""}`)) - Number(OUTDOOR.test(`${a.entity_id} ${a.attributes.friendly_name ?? ""}`))).slice(0, 16);
  const unit = String(sorted[0].attributes.unit_of_measurement ?? "°C");
  const stats = await statistics(hass, sorted.map((s) => s.entity_id), start, end, "day", ["max", "min", "mean"], { temperature: unit });
  let hottest: { value: number; name: string; t: number } | null = null;
  let coldest: { value: number; name: string; t: number } | null = null;
  for (const [id, rows] of Object.entries(stats)) for (const row of rows) {
    if (row.max != null && (!hottest || row.max > hottest.value)) hottest = { value: row.max, name: name(hass, id), t: row.t };
    if (row.min != null && (!coldest || row.min < coldest.value)) coldest = { value: row.min, name: name(hass, id), t: row.t };
  }
  if (!hottest || !coldest) return null;
  const main = sorted.find((s) => (stats[s.entity_id] ?? []).length) ?? sorted[0];
  const months = new Map<number, { sum: number; n: number; min: number; max: number }>();
  for (const row of stats[main.entity_id] ?? []) {
    if (row.mean == null) continue;
    const key = startOfMonth(row.t);
    const m = months.get(key) ?? { sum: 0, n: 0, min: Infinity, max: -Infinity };
    m.sum += row.mean; m.n += 1; m.min = Math.min(m.min, row.min ?? row.mean); m.max = Math.max(m.max, row.max ?? row.mean);
    months.set(key, m);
  }
  return {
    unit, hottest, coldest, main: name(hass, main.entity_id),
    months: [...months.entries()].sort((a, b) => a[0] - b[0]).map(([t, m]) => ({ t, mean: m.sum / m.n, min: m.min, max: m.max })),
  };
}

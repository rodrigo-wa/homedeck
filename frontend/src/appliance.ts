import type { ApplianceKind, ApplianceSlot, HomeDeckAppliance } from "./types/config";
import type { HassEntity, HomeAssistant } from "./types/home-assistant";

// What a washing machine, dryer, dishwasher or oven is doing, read from whatever its integration offers
// (Home Connect, LG ThinQ, SmartThings, Miele, Whirlpool and others) or from a smart plug that measures
// power. Core integrations are told apart by their translation keys, which do not change with the language.

const plain = (text: string) => text.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/ı/g, "i").replace(/ł/g, "l");
const domain = (id: string) => id.split(".")[0];

const WASHER = /wash(er|ing)|lavadora|lava.?roupa|lavar.?(a.)?roupa|lava.?e.?seca|maquina.?de.?lavar|wasch|wasmachine|pralk|lave.?linge|machine.?a.?laver|lavatrice|tvattmaskin|camasir/;
const DRYER = /dryer|secadora|secar|trockner|wasdroger|droger|droogkast|suszark|seche.?linge|asciugatrice|torktumlare|kurutma/;
const DISHES = /dish|lavar?.?(a.?)?lou|lava.?vajilla|lavaplatos|geschirr|spu(e)?l|vaatwas|afwas|zmywark|lave.?vaisselle|lavastoviglie|diskmaskin|bulasik/;
const OVEN = /oven|forno|horno|backofen|piekarnik|\bfour\b|ugn|\bfirin\b/;

/** Washing machines, dryers and dishwashers by name, in every language of the panel. */
export const isApplianceName = (name: string): boolean => {
  const text = plain(name);
  return /wash|lavar|trockn/.test(text) || WASHER.test(text) || DRYER.test(text) || DISHES.test(text);
};

export function applianceKind(name: string): ApplianceKind | null {
  const text = plain(name).replace(/_/g, " ");
  if (DISHES.test(text)) return "dishwasher";
  if (DRYER.test(text) && !WASHER.test(text.replace(DRYER, ""))) return "dryer";
  if (WASHER.test(text)) return "washer";
  return OVEN.test(text) ? "oven" : null;
}

export type ApplianceFound = Partial<Record<ApplianceSlot, string>>;
export type AppliancePhase = "running" | "paused" | "finished" | "delayed" | "problem" | "idle";
export const APPLIANCE_WATTS = 5;

const GONE = new Set(["", "unknown", "unavailable", "none", "-"]);
export const hasValue = (state?: HassEntity) => Boolean(state) && !GONE.has(state!.state.toLowerCase());

/** The option of a select that starts, pauses or stops (LG: start/stop; SmartThings: run/pause/stop). */
export function controlOption(state: HassEntity | undefined, action: "start" | "pause" | "resume" | "stop"): string | null {
  const options = Array.isArray(state?.attributes.options) ? state!.attributes.options as string[] : [];
  const test = { start: /^(start|run|running)$/i, resume: /^(resume|start|run|running)$/i, pause: /^(pause|paused)$/i, stop: /^(stop|cancel)$/i }[action];
  return options.find((option) => test.test(option)) ?? null;
}

/** The best entity for each slot among a device's entities, by kind, translation key, class, unit and name. */
export function detectAppliance(hass: HomeAssistant, ids: string[], plug = false): ApplianceFound {
  const key = (id: string) => hass.entities?.[id]?.translation_key ?? "";
  const words = new Map(ids.map((id) => [id, plain(`${id} ${String(hass.states[id]?.attributes.friendly_name ?? "")} ${key(id)}`)]));
  const says = (id: string, test: RegExp) => test.test(words.get(id) ?? "");
  const unit = (id: string) => String(hass.states[id]?.attributes.unit_of_measurement ?? "").toLowerCase();
  const kind = (id: string) => String(hass.states[id]?.attributes.device_class ?? "");
  const sensor = (id: string) => domain(id) === "sensor";
  const word = (id: string) => sensor(id) && !unit(id) && !["timestamp", "duration", "date"].includes(kind(id));
  // Second cavities and the small drum of a double washer are left for the slots chosen by hand.
  const main = ids.filter((id) => !/(^|_)sub_|cavity|_(lower|upper)$|_for_location$/.test(`${key(id)} ${id.split(".")[1]}`.replace(/ .*/, "")) && !/_sub_|_cavity_/.test(id));
  const pick = (test: (id: string) => boolean, rank: (id: string) => number = () => 0) => main.filter(test).sort((a, b) => rank(b) - rank(a))[0];
  const found: ApplianceFound = {};
  found.power = pick((id) => sensor(id) && (kind(id) === "power" || ["w", "kw"].includes(unit(id))));
  found.energy = pick((id) => sensor(id) && kind(id) === "energy" && !says(id, /forecast|saved|difference|last_month|yesterday/), (id) => (says(id, /cycle|ciclo|today|hoje|hoy|heute/) ? 1 : 0));
  if (plug) return found;

  const STATUS_KEY = /^(operation_state|current_state|status|.*machine_state|(washer|dryer|dishwasher|oven)_state|.*operating_state|appliance_state|run_state|state)$/;
  const PHASE = /job_state|phase|fase\b|faz[ay]\b|asama/;
  found.phase = pick((id) => word(id) && says(id, PHASE) && !says(id, /microfiber|filter/));
  found.status = pick((id) => word(id) && id !== found.phase && !says(id, PHASE)
      && (STATUS_KEY.test(key(id)) || says(id, /run_state|operation_state|machine_state|(washer|dryer|dishwasher|oven|appliance|machine)_(state|status)|\bstatus|[ _]status|[ _]state\b|estado|zustand|statut|\bstato\b|_stato|tillstand|durum/))
      && !says(id, /door|filter|wi-?fi|network|connectivity|error|signal|camera|temperature|uv_|update|steril|finished|aborted/),
    (id) => (STATUS_KEY.test(key(id)) ? 4 : 0) + (says(id, /run_state|operation_state|machine_state/) ? 2 : 0) + (kind(id) === "enum" ? 1 : 0));
  found.status ??= pick((id) => domain(id) === "binary_sensor" && (kind(id) === "running" || says(id, /running|is_on\b|em_uso|funcionando/)));
  found.program = pick((id) => (word(id) || ["select", "input_select"].includes(domain(id))) && id !== found.status && id !== found.phase
      && says(id, /program|course|cycle|ciclo|programm|zyklus/) && !says(id, /phase|program_type|finish|abort|progress|blocked|count|dry_level|rinse_cycles|auto_cycle_link/),
    (id) => (hasValue(hass.states[id]) ? 4 : 0) + (says(id, /active_program|current|program_id/) ? 2 : 0) + (says(id, /program|course/) ? 1 : 0));
  const timed = (id: string) => sensor(id) && (["timestamp", "duration"].includes(kind(id)) || ["min", "h", "s"].includes(unit(id)) || /^\d{1,2}:\d{2}(:\d{2})?$/.test(hass.states[id]?.state ?? ""));
  found.total = pick((id) => timed(id) && kind(id) !== "timestamp" && says(id, /total|initial_time|duration_total|gesamt/) && !says(id, /remain|elapsed/));
  found.time = pick((id) => timed(id) && id !== found.total && says(id, /remain|restant|rimanente|restzeit|restlauf|verbleib|resterende|pozostal|aterstaende|kalan|time_to_end|finish|completion|end_time|\bend\b|_end\b|complet|termin|ready_at|fim\b|fertig|\beta\b/) && !says(id, /elapsed|start|running_time|to_stop|timer|filter/),
    (id) => (hasValue(hass.states[id]) ? 2 : 0) + (kind(id) === "timestamp" ? 1 : 0));
  found.progress = pick((id) => sensor(id) && unit(id) === "%" && says(id, /progress|fortschritt|voortgang|postep|avanzamento|complet|ilerleme/) && !says(id, /filter|beer/));
  found.door = pick((id) => (domain(id) === "binary_sensor" && ["door", "opening"].includes(kind(id))) || (word(id) && (key(id) === "door" || /_door$/.test(id))), (id) => (domain(id) === "binary_sensor" ? 1 : 0));

  const button = (id: string) => ["button", "input_button"].includes(domain(id));
  found.pause = pick((id) => button(id) && says(id, /pause|pausar/));
  found.resume = pick((id) => button(id) && says(id, /resume|continu|fortsetz|retomar|reanudar/));
  found.stop = pick((id) => button(id) && says(id, /stop|cancel|parar|detener/) && !says(id, /pause/));
  found.start = pick((id) => button(id) && says(id, /start|iniciar/) && !says(id, /restart|reset|pause|resume/));
  const control = pick((id) => domain(id) === "select" && Boolean(controlOption(hass.states[id], "start") && controlOption(hass.states[id], "stop")));
  if (control) for (const action of ["start", "pause", "stop"] as const) if (!found[action] && controlOption(hass.states[control], action)) found[action] = control;
  return found;
}

const PAUSED = /paus|rinse_hold|wstrzym|duraklat/;
const PROBLEM = /error|erro\b|fail|fault|fehler|storung|action.?required|abort|interrupted|exception|hard_stop|blad|erreur|errore|\bfel\b|hata/;
const FINISHED = /finish|complete|^(end|ended|done|fim|fini|klar|klaar|fertig)$|_ended$|_end$|end_of_cycle|_done$|beendet|abgeschlossen|termin(e|ad[oa]|at[oa])\b|conclu|finaliz|zakonczon|avslutad|bitti|tamamlan/;
const DELAYED = /delay|^programmed$|waiting_to_start|reserv|scheduled|agendad|verzogert/;
const IDLE = /^(off|on|idle|standby|stand_by|inactive|ready|stop|stopped|initial|initializing|power_(off|on)|setting|preference|sleep|not_connected|disconnected|connected|lock|service|firmware|fota|.*diagnos.*|demo_mode|customer_focus_mode|life_test|system_initialize|aus|bereit|inaktiv|desligad[oa]|parad[oa]|pront[oa]|inativ[oa]|apagad[oa]|list[oa]|inactiv[oa]|detenid[oa]|uit|gereed|inactief|wylaczon[ya]|gotow[ya]|arrete?|eteinte?|prete?|inactif|spent[oa]|inattiv[oa]|av|redo|kapali|hazir|bekleniyor|0)$/;

/** What a status word means, in the words of each brand. Anything else it says is a step of the cycle. */
export function phaseOf(value: string): AppliancePhase {
  const text = plain(value.trim()).replace(/[\s-]+/g, "_");
  if (GONE.has(text) || IDLE.test(text)) return "idle";
  if (PAUSED.test(text)) return "paused";
  if (/preheat/.test(text)) return "running";
  if (FINISHED.test(text)) return "finished";
  if (PROBLEM.test(text)) return "problem";
  return DELAYED.test(text) ? "delayed" : "running";
}

/** Minutes left and when it ends, from a finish time, a duration in any unit or "1:05". */
export function timeLeft(state: HassEntity | undefined, now: number): { minutes: number; end: number } | null {
  if (!hasValue(state)) return null;
  const text = state!.state;
  const clock = /^(\d{1,2}):(\d{2})(?::\d{2})?$/.exec(text);
  let minutes: number;
  if (clock) minutes = Number(clock[1]) * 60 + Number(clock[2]);
  else if (/^\d{4}-\d{2}-\d{2}/.test(text)) minutes = (Date.parse(text) - now) / 60000;
  else {
    const value = Number.parseFloat(text);
    const unit = String(state!.attributes.unit_of_measurement ?? "min").toLowerCase();
    minutes = unit === "h" ? value * 60 : unit === "s" ? value / 60 : value;
  }
  return Number.isFinite(minutes) && minutes > 0 ? { minutes: Math.max(1, Math.round(minutes)), end: now + minutes * 60000 } : null;
}

const watts = (state?: HassEntity): number | null => {
  const value = Number.parseFloat(state?.state ?? "");
  return Number.isFinite(value) ? value * (String(state?.attributes.unit_of_measurement).toLowerCase() === "kw" ? 1000 : 1) : null;
};

/** What this device remembers of a cycle: when it was first and last seen running, when it ended and
 * when its end was seen. Plugs and several brands just go quiet at the end, so nothing else tells. */
export interface ApplianceMemory { from?: number; last?: number; ended?: number; seen?: number }
const PLUG_HOLD = 3 * 60000;
const SHORTEST = 5 * 60000;
const KEEP = 12 * 3600000;

export interface ApplianceReading {
  phase: AppliancePhase;
  /** The phase as reported, before the memory has its say. */
  raw: AppliancePhase;
  /** Read from the power alone. */
  byPower: boolean;
  left: { minutes: number; end: number } | null;
  progress: number | null;
  endedAt: number | null;
  /** Finished and not looked at yet. */
  fresh: boolean;
  doorOpen: boolean | null;
  watts: number | null;
}

export function readAppliance(hass: HomeAssistant, appliance: HomeDeckAppliance, slots: ApplianceFound, memory: ApplianceMemory, now: number): ApplianceReading {
  const get = (slot: ApplianceSlot) => (slots[slot] ? hass.states[slots[slot]!] : undefined);
  const status = get("status");
  const power = watts(get("power"));
  const left = timeLeft(get("time"), now);
  let raw: AppliancePhase = "idle";
  let byPower = false;
  if (status && hasValue(status)) {
    const number = Number(status.state);
    raw = ["binary_sensor", "switch", "input_boolean"].includes(domain(status.entity_id)) ? (status.state === "on" ? "running" : "idle")
      : status.state !== "" && Number.isFinite(number) ? (number > (appliance.watts ?? APPLIANCE_WATTS) ? "running" : "idle") : phaseOf(status.state);
    // SmartThings stops the machine and leaves "finish" in the job.
    if (["idle", "running"].includes(raw) && hasValue(get("phase")) && phaseOf(get("phase")!.state) === "finished") raw = "finished";
  } else if (power != null) { byPower = true; raw = power > (appliance.watts ?? APPLIANCE_WATTS) ? "running" : "idle"; }
  else if (!status && left) raw = "running";

  let phase = raw;
  let endedAt: number | null = null;
  if (raw === "finished") { const since = Date.parse(status?.last_changed ?? ""); endedAt = memory.ended && now - memory.ended < KEEP ? memory.ended : Number.isFinite(since) ? since : now; }
  else if (raw === "idle") {
    // A washing machine soaking draws almost nothing for a moment: the plug waits before calling it done.
    if (byPower && memory.from && !memory.ended && now - (memory.last ?? 0) < PLUG_HOLD) phase = "running";
    else if (memory.ended && now - memory.ended < KEEP && memory.ended > (memory.seen ?? 0)) { phase = "finished"; endedAt = memory.ended; }
  }

  const busy = phase === "running" || phase === "paused";
  let progress: number | null = null;
  if (busy) {
    const percent = Number.parseFloat(get("progress")?.state ?? "");
    const total = timeLeft(get("total"), now)?.minutes;
    const since = Math.min(memory.from ?? Infinity, Date.parse(status?.last_changed ?? "") || Infinity);
    if (Number.isFinite(percent)) progress = percent;
    else if (left && total && total >= left.minutes) progress = (1 - left.minutes / total) * 100;
    else if (left && Number.isFinite(since) && since < now) progress = ((now - since) / (left.end - since)) * 100;
    if (progress != null) progress = Math.max(0, Math.min(100, progress));
  } else if (phase === "finished") progress = 100;
  const door = get("door");
  return {
    phase, raw, byPower, progress, endedAt,
    left: busy || phase === "delayed" ? left : null,
    fresh: phase === "finished" && endedAt != null && endedAt > (memory.seen ?? 0),
    doorOpen: !hasValue(door) ? null : ["on", "open"].includes(door!.state),
    watts: power,
  };
}

/** The memory after looking at the appliance now; the same object when nothing changed. */
export function remember(memory: ApplianceMemory, reading: ApplianceReading, now: number): ApplianceMemory {
  const { seen } = memory;
  if (reading.raw === "running" || reading.raw === "paused") {
    const going = memory.from && !memory.ended;
    return { from: going ? memory.from : now, last: now, seen };
  }
  if (!memory.from || memory.ended) return memory;
  if (reading.raw === "idle" && reading.byPower && now - (memory.last ?? 0) < PLUG_HOLD) return memory;
  if (reading.raw === "delayed" || reading.raw === "problem") return memory;
  // A few seconds of use (the door's light, a wrong button) are not a cycle.
  if (reading.raw === "idle" && (memory.last ?? 0) - memory.from < SHORTEST) return { seen };
  return { from: memory.from, last: memory.last, ended: memory.last, seen };
}

const STORE = "homedeck_appliances";
const all = (): Record<string, ApplianceMemory> => { try { return JSON.parse(localStorage.getItem(STORE) ?? "{}") ?? {}; } catch { return {}; } };
export const loadMemory = (id: string): ApplianceMemory => all()[id] ?? {};
export function saveMemory(id: string, memory: ApplianceMemory): void {
  try { localStorage.setItem(STORE, JSON.stringify({ ...all(), [id]: memory })); } catch { /* private window: it lasts while the panel is open */ }
}

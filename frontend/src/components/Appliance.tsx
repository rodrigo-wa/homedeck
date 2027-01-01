import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { APPLIANCE_WATTS, applianceKind, controlOption, detectAppliance, hasValue, isApplianceName, loadMemory, readAppliance, remember, saveMemory, type ApplianceFound, type ApplianceMemory, type ApplianceReading } from "../appliance";
import { applianceText, type ApplianceKey } from "../appliance-i18n";
import { hourOptions } from "../clock";
import { useConfirmGate } from "../confirmGate";
import type { TranslationKey } from "../i18n";
import { useMinute } from "../personalize";
import type { ApplianceKind, ApplianceSlot, HomeDeckAppliance } from "../types/config";
import type { HassEntity, HomeAssistant } from "../types/home-assistant";
import { useEscape } from "../useEscape";
import { useTallTile, useWideTile } from "./EditableGrid";
import { EntityModal } from "./EntityModal";
import { HDIcon, isIconName, type IconName } from "./HDIcon";
import { HDSelect, HDSegmented } from "./HDSelect";
import { PageIconButton } from "./RoomOptions";
import { asEntity, deviceEntities, VEHICLE_COLORS, vehicleStyle } from "./Vehicle";

// Appliance cards (Pro): a washing machine, dryer, dishwasher or oven with what it is doing, the time
// left and its controls. Point the card at the appliance's device and it finds the readings on its own
// (see appliance.ts); one that is not smart works from a plug that measures power.

type T = (key: TranslationKey) => string;
type Say = ReturnType<typeof applianceText>;

const KIND_ICON: Record<ApplianceKind, IconName> = { washer: "laundry", dryer: "dryer", dishwasher: "dishwasher", oven: "oven", other: "power" };
const iconOf = (appliance: HomeDeckAppliance): IconName => (appliance.icon && isIconName(appliance.icon) ? appliance.icon : KIND_ICON[appliance.kind ?? "washer"]);
const domain = (id: string) => id.split(".")[0];
const nameOf = (hass: HomeAssistant, id: string) => String(hass.states[id]?.attributes.friendly_name ?? id);
const languageOf = (hass: HomeAssistant) => hass.locale?.language ?? hass.language;

/** The entity of each slot: the one chosen by hand, else the appliance's own, else the plug's. */
export function applianceEntities(hass: HomeAssistant, appliance: HomeDeckAppliance): { slots: ApplianceFound; auto: ApplianceFound } {
  const auto = detectAppliance(hass, deviceEntities(hass, appliance.device));
  for (const [slot, id] of Object.entries(detectAppliance(hass, deviceEntities(hass, appliance.plug), true)) as Array<[ApplianceSlot, string | undefined]>) if (id) auto[slot] = id;
  const slots: ApplianceFound = { ...auto };
  for (const [slot, id] of Object.entries(appliance.entities ?? {}) as Array<[ApplianceSlot, string]>) {
    if (id === "") delete slots[slot];
    else if (hass.states[id]) slots[slot] = id;
  }
  return { slots, auto };
}

/** A state in the words of Home Assistant, or tidied up when it has none. */
function worded(hass: HomeAssistant, state?: HassEntity): string | null {
  if (!state || !hasValue(state)) return null;
  const format = (hass as unknown as { formatEntityState?: (state: HassEntity) => string }).formatEntityState;
  const text = format ? format(state) : state.state;
  if (text !== state.state || !/^[a-z0-9_]+$/i.test(text)) return text;
  const tidy = text.replace(/_/g, " ").toLowerCase();
  return tidy.charAt(0).toUpperCase() + tidy.slice(1);
}

const span = (minutes: number) => (minutes >= 60 ? `${Math.floor(minutes / 60)} h ${String(minutes % 60).padStart(2, "0")}` : `${minutes} min`);
const clock = (at: number, language?: string) => new Intl.DateTimeFormat(language, { hour: "2-digit", minute: "2-digit", ...hourOptions() }).format(at);
const PLAIN_STATUS = /^(on|off|run|running|in_use|pause|paused|stop|ready|idle|delayedstart|waiting_to_start|programmed|finish|finished|end|complete|program_ended|\d.*)$/i;

/** The words of the card: the big one, the line under it and the chips of the larger sizes. */
function wording(hass: HomeAssistant, slots: ApplianceFound, reading: ApplianceReading, language: string | undefined, say: Say) {
  const get = (slot: ApplianceSlot) => (slots[slot] ? hass.states[slots[slot]!] : undefined);
  const status = get("status");
  const statusWord = status && !PLAIN_STATUS.test(status.state) && domain(status.entity_id) === "sensor" ? worded(hass, status) : null;
  const program = worded(hass, get("program"));
  const step = worded(hass, get("phase")) ?? statusWord;
  const { left, phase, progress } = reading;
  const label = say(phase);
  const ready = left ? say("readyAt", { t: clock(left.end, language) }) : null;
  const power = reading.watts != null && reading.watts >= 1 ? `${new Intl.NumberFormat(language, { maximumFractionDigits: 0 }).format(reading.watts)} W` : null;
  const join = (...parts: Array<string | null>) => parts.filter(Boolean).join(" · ");
  let main = label;
  let digits = false;
  let line = "";
  if (phase === "running") {
    if (left) { main = span(left.minutes); digits = true; line = step ?? program ?? label; }
    else if (progress != null) { main = `${Math.round(progress)}%`; digits = true; line = step ?? program ?? label; }
    else line = step ?? program ?? power ?? "";
  } else if (phase === "paused") line = left ? say("left", { t: span(left.minutes) }) : program ?? "";
  else if (phase === "finished") line = reading.endedAt ? say("at", { t: clock(reading.endedAt, language) }) : "";
  else if (phase === "delayed") line = ready ?? program ?? "";
  else if (phase === "problem") line = statusWord ?? "";
  const door = reading.doorOpen ? say("doorOpen") : null;
  if (phase === "idle" && door) line = door;
  const active = phase === "running" || phase === "paused";
  const chips = ([
    ["clock", phase === "delayed" ? null : ready], ["list", active || phase === "delayed" ? program : null], ["door", phase === "idle" ? null : door], ["bolt", active ? power : null],
  ] as Array<[IconName, string | null]>).filter((chip): chip is [IconName, string] => Boolean(chip[1]) && chip[1] !== line);
  return { main, digits, line, chips, label, full: join(digits ? label : null, main, line) };
}

/** The cycle as a ring; while it runs with nothing to measure, a piece of it goes around. */
function Ring({ reading, size }: { reading: ApplianceReading; size: number }) {
  const length = 2 * Math.PI * 42;
  const { phase, progress } = reading;
  const loose = phase === "running" && progress == null;
  const value = loose ? 22 : progress ?? 0;
  const tone = phase === "finished" ? "#34c759" : phase === "problem" ? "#ff453a" : "var(--vc-ring, var(--vc))";
  return <svg aria-hidden="true" className={`hd-vehicle__ring${loose ? " hd-appliance__ring--loose" : ""}`} height={size} viewBox="0 0 100 100" width={size}>
    <circle cx="50" cy="50" fill="none" r="42" stroke="currentColor" strokeOpacity=".16" strokeWidth="8" />
    {(value > 0 || phase === "problem") && <circle cx="50" cy="50" fill="none" r="42" stroke={tone} strokeDasharray={`${((phase === "problem" ? 100 : value) / 100) * length} ${length}`} strokeLinecap="round" strokeWidth="8" transform="rotate(-90 50 50)" />}
  </svg>;
}

function Art({ appliance, icon, reading, size }: { appliance: HomeDeckAppliance; icon: number; reading: ApplianceReading; size: number }) {
  const badge: IconName | null = reading.phase === "finished" ? "check" : reading.phase === "paused" ? "pause" : reading.phase === "problem" ? "bell" : null;
  return <span className="hd-vehicle__art">
    <Ring reading={reading} size={size} />
    <span className="hd-vehicle__icon"><HDIcon name={iconOf(appliance)} size={icon} /></span>
    {badge && <span className={`hd-vehicle__bolt hd-appliance__badge--${reading.phase}`}><HDIcon name={badge} size={icon / 2} /></span>}
  </span>;
}

/** The card: the cycle in a ring around the appliance's icon, the time left and what it is doing; larger
 * sizes add when it ends, the program and the door. It stays on "Finished" until someone opens it. */
export function ApplianceCard({ appliance, editing, hass, id, t }: { appliance: HomeDeckAppliance; editing: boolean; hass: HomeAssistant; id: string; t: T }) {
  const wide = useWideTile();
  const tall = useTallTile();
  const minute = useMinute();
  const language = languageOf(hass);
  const say = applianceText(language);
  const [open, setOpen] = useState(false);
  const [memory, setMemory] = useState<ApplianceMemory>(() => loadMemory(id));
  const button = useRef<HTMLButtonElement>(null);
  const { slots } = applianceEntities(hass, appliance);
  const now = Date.now();
  const reading = readAppliance(hass, appliance, slots, memory, now);
  const keep = (next: ApplianceMemory) => { saveMemory(id, next); setMemory(next); };
  useEffect(() => {
    const next = remember(memory, reading, Date.now());
    if (next !== memory) keep(next);
    // Once a minute and whenever the appliance changes what it is doing.
  }, [minute, reading.raw, reading.byPower]);
  const words = wording(hass, slots, reading, language, say);
  const name = appliance.name || say("appliance");
  const lit = reading.phase === "running" || reading.phase === "paused";
  const shell = button.current?.closest(".app-shell");
  return <>
    <button aria-label={`${name}: ${words.full}`} className={`device-tile hd-vehicle hd-appliance hd-appliance--${reading.phase}${lit ? " device-tile--active" : ""}${reading.fresh ? " hd-appliance--fresh" : ""}${wide ? " hd-vehicle--wide" : ""}${tall ? " hd-vehicle--tall" : ""}`} onClick={() => { if (!editing) setOpen(true); }} ref={button} style={vehicleStyle(appliance.color)} type="button">
      <Art appliance={appliance} icon={wide ? 30 : 20} reading={reading} size={wide ? 108 : 58} />
      <span className="hd-vehicle__copy">
        <strong>{name}</strong>
        <span className={`hd-vehicle__level${words.digits ? "" : " hd-appliance__word"}`}>{words.main}</span>
        {words.line && <span className="hd-vehicle__status">{words.line}</span>}
        {wide && words.chips.length > 0 && <span className="hd-vehicle__chips">{words.chips.map(([icon, label]) => <span key={`${icon}${label}`}><HDIcon name={icon} size={13} /><em>{label}</em></span>)}</span>}
      </span>
    </button>
    {open && shell && createPortal(<ApplianceDetails appliance={appliance} hass={hass} onClose={() => { setOpen(false); keep({ ...memory, seen: Date.now() }); }} onStop={() => keep({ seen: Date.now() })} reading={reading} say={say} slots={slots} t={t} />, shell)}
  </>;
}

const ROWS: ApplianceSlot[] = ["status", "program", "phase", "time", "progress", "door", "power", "energy"];
const ICONS: Record<ApplianceSlot, IconName> = { status: "sensor", program: "list", phase: "refresh", time: "clock", total: "clock", progress: "gauge", door: "door", power: "bolt", energy: "bolt", start: "play", pause: "pause", resume: "play", stop: "stop" };
const ORDER: ApplianceSlot[] = ["status", "program", "phase", "time", "total", "progress", "door", "power", "energy", "start", "pause", "resume", "stop"];
const label = (slot: ApplianceSlot): ApplianceKey => `slot_${slot}`;

/** Presses a button, runs a script, picks the option of a select or flips a switch. */
function act(hass: HomeAssistant, id: string, action: "start" | "pause" | "resume" | "stop") {
  const kind = domain(id);
  const option = controlOption(hass.states[id], action);
  const [service, data] = ["button", "input_button"].includes(kind) ? ["press", {}] as const
    : ["select", "input_select"].includes(kind) ? ["select_option", { option }] as const
      : [["stop", "pause"].includes(action) && !["script", "scene"].includes(kind) ? "turn_off" : "turn_on", {}] as const;
  void hass.callService(kind, service, { entity_id: id, ...data }).catch(() => undefined);
}

/** The details: the cycle large, its controls (stop asks for a second tap) and every reading, which opens its history. */
function ApplianceDetails({ appliance, hass, onClose, onStop, reading, say, slots, t }: { appliance: HomeDeckAppliance; hass: HomeAssistant; onClose: () => void; onStop: () => void; reading: ApplianceReading; say: Say; slots: ApplianceFound; t: T }) {
  const [history, setHistory] = useState<string | null>(null);
  const { gate, pending } = useConfirmGate(true);
  useEscape(onClose, !history);
  const language = languageOf(hass);
  const words = wording(hass, slots, reading, language, say);
  const { phase } = reading;
  const usable = (action: "start" | "pause" | "resume" | "stop") => {
    const id = slots[action];
    if (!id || !hass.states[id] || hass.states[id].state === "unavailable") return undefined;
    return ["select", "input_select"].includes(domain(id)) && !controlOption(hass.states[id], action) ? undefined : id;
  };
  const going = phase === "running" || phase === "paused" || phase === "delayed";
  const start = phase === "paused" || going ? undefined : usable("start");
  const resume = phase === "paused" ? usable("resume") ?? usable("start") : undefined;
  const pause = phase === "running" ? usable("pause") : undefined;
  const stop = going ? usable("stop") : undefined;
  const show = (slot: ApplianceSlot) => {
    const state = hass.states[slots[slot]!];
    if (slot === "time") return reading.left ? span(reading.left.minutes) : "—";
    if (slot === "door") return reading.doorOpen == null ? "—" : say(reading.doorOpen ? "doorOpen" : "doorClosed");
    const value = Number(state.state);
    if (state.state !== "" && Number.isFinite(value) && state.attributes.unit_of_measurement) return `${new Intl.NumberFormat(language, { maximumFractionDigits: 1 }).format(value)} ${state.attributes.unit_of_measurement}`;
    return worded(hass, state) ?? "—";
  };
  return <div aria-label={appliance.name || say("appliance")} aria-modal="true" className="hd-sheet-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }} role="dialog">
    <section className={`hd-sheet hd-vehicle-sheet hd-appliance-sheet hd-appliance--${phase}`} style={vehicleStyle(appliance.color)}>
      <header className="hd-sheet__header"><h2>{appliance.name || say("appliance")}</h2><button className="hd-sheet__close" onClick={onClose} type="button">{t("close")}</button></header>
      <div className="hd-vehicle-sheet__hero">
        <Art appliance={appliance} icon={36} reading={reading} size={132} />
        <div><b className={words.digits ? "" : "hd-appliance__word"}>{words.main}</b><span>{[words.line, ...words.chips.filter(([icon]) => icon === "clock" || icon === "list").map(([, text]) => text)].filter(Boolean).join(" · ")}</span></div>
      </div>
      {(start || resume || pause || stop) && <div className="hd-vehicle-sheet__controls">
        {start && <button className="hd-pill" onClick={() => act(hass, start, "start")} type="button"><HDIcon name="play" size={16} />{say("slot_start")}</button>}
        {resume && <button className="hd-pill hd-pill--on" onClick={() => act(hass, resume, slots.resume === resume ? "resume" : "start")} type="button"><HDIcon name="play" size={16} />{say("slot_resume")}</button>}
        {pause && <button className="hd-pill" onClick={() => act(hass, pause, "pause")} type="button"><HDIcon name="pause" size={16} />{say("slot_pause")}</button>}
        {stop && <button className={`hd-pill${pending === "stop" ? " hd-pill--on" : ""}`} onClick={() => gate("stop", () => { act(hass, stop, "stop"); onStop(); })} type="button"><HDIcon name="stop" size={16} />{say(pending === "stop" ? "stopAgain" : "slot_stop")}</button>}
      </div>}
      <div className="hd-vehicle-sheet__rows">
        {ROWS.filter((slot) => slots[slot] && hass.states[slots[slot]!]).map((slot) => <button className="hd-vehicle-sheet__row" key={slot} onClick={() => setHistory(slots[slot]!)} type="button">
          <HDIcon name={ICONS[slot]} size={18} /><span>{say(label(slot))}</span><b>{show(slot)}</b>
        </button>)}
      </div>
    </section>
    {history && <EntityModal entity={asEntity(hass, history)} hass={hass} language={language} onClose={() => setHistory(null)} t={t} />}
  </div>;
}

/** Devices that look like an appliance first (or, for the plug, every device that measures power). */
function deviceOptions(hass: HomeAssistant, plug: boolean): Array<{ value: string; label: string }> {
  const byDevice = new Map<string, string[]>();
  for (const entry of Object.values(hass.entities ?? {})) if (entry.device_id && hass.states[entry.entity_id]) byDevice.set(entry.device_id, [...(byDevice.get(entry.device_id) ?? []), entry.entity_id]);
  return [...byDevice.entries()].map(([id, ids]) => {
    const device = hass.devices?.[id];
    const name = String(device?.name_by_user || device?.name || id);
    const found = detectAppliance(hass, ids, plug);
    const named = isApplianceName(`${name} ${device?.model ?? ""}`) || applianceKind(name) !== null;
    const score = plug ? (found.power ? 1 : 0) + (found.power && named ? 1 : 0)
      : (named ? 4 : 0) + (found.status && (found.time || found.program || found.phase) ? 2 : 0) + (found.status && found.stop ? 1 : 0);
    return { value: id, score, label: [name, device?.manufacturer].filter(Boolean).join(" · ") };
  }).filter((item) => item.score > 0).sort((a, b) => b.score - a.score || a.label.localeCompare(b.label)).map(({ value, label: text }) => ({ value, label: text }));
}

const DOMAINS: Record<ApplianceSlot, string[]> = {
  status: ["sensor", "binary_sensor", "switch", "input_boolean", "input_select"], program: ["select", "sensor", "input_select"], phase: ["sensor"], time: ["sensor", "input_datetime"], total: ["sensor"], progress: ["sensor"],
  door: ["binary_sensor", "sensor"], power: ["sensor"], energy: ["sensor"],
  start: ["button", "select", "script", "switch", "input_button"], pause: ["button", "select", "script", "input_button"], resume: ["button", "select", "script", "input_button"], stop: ["button", "select", "script", "switch", "input_button"],
};

/** Edit mode: what the appliance is and where its readings come from. */
export function ApplianceSheet({ appliance, hass, onChange, onClose, t }: { appliance: HomeDeckAppliance; hass: HomeAssistant; onChange: (appliance: HomeDeckAppliance) => void; onClose: () => void; t: T }) {
  const say = applianceText(languageOf(hass));
  const [name, setName] = useState(appliance.name);
  const [limit, setLimit] = useState(String(appliance.watts ?? ""));
  useEffect(() => setName(appliance.name), [appliance.name]);
  useEscape(onClose);
  const { slots, auto } = applianceEntities(hass, appliance);
  const kind = appliance.kind ?? "washer";
  const own = new Set([...deviceEntities(hass, appliance.device), ...deviceEntities(hass, appliance.plug)]);
  const options = (slot: ApplianceSlot) => Object.keys(hass.states).filter((id) => DOMAINS[slot].includes(domain(id)))
    .sort((a, b) => Number(own.has(b)) - Number(own.has(a)) || nameOf(hass, a).localeCompare(nameOf(hass, b))).map((id) => ({ value: id, label: nameOf(hass, id) }));
  const chosen = (slot: ApplianceSlot) => { const value = appliance.entities?.[slot]; return value === undefined ? "auto" : value === "" ? "none" : value; };
  const setSlot = (slot: ApplianceSlot, value: string) => {
    const entities = { ...(appliance.entities ?? {}) };
    if (value === "auto") delete entities[slot]; else entities[slot] = value === "none" ? "" : value;
    onChange({ ...appliance, entities });
  };
  // A new device brings its name and kind, unless they were already given.
  const setDevice = (field: "device" | "plug", id: string) => {
    const device = hass.devices?.[id];
    const deviceName = String(device?.name_by_user || device?.name || "");
    const guess = id && !appliance.device && !appliance.plug ? applianceKind(`${deviceName} ${device?.model ?? ""}`) : null;
    onChange({ ...appliance, [field]: id || undefined, name: appliance.name || deviceName, ...(guess ? { kind: guess } : {}) });
  };
  const saveLimit = () => {
    const value = Math.round(Number.parseFloat(limit.replace(",", ".")) * 10) / 10;
    const watts = Number.isFinite(value) && value > 0 && value <= 5000 ? value : undefined;
    setLimit(String(watts ?? ""));
    if (watts !== appliance.watts) onChange({ ...appliance, watts });
  };
  return <div aria-label={say("appliance")} aria-modal="true" className="hd-sheet-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }} role="dialog">
    <section className="hd-sheet hd-vehicle-edit">
      <header className="hd-sheet__header"><h2>{say("appliance")}</h2><button className="hd-sheet__close" onClick={onClose} type="button">{t("close")}</button></header>
      <div className="hd-vehicle-edit__naming">
        <PageIconButton fallback={KIND_ICON[kind]} onPick={(icon) => onChange({ ...appliance, icon })} t={t} value={appliance.icon} />
        <input aria-label={say("name")} maxLength={60} onBlur={() => { if (name.trim() !== appliance.name) onChange({ ...appliance, name: name.trim() }); }} onChange={(event) => setName(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter") event.currentTarget.blur(); }} placeholder={say("name")} value={name} />
      </div>
      <div className="hd-vehicle-edit__row"><span>{say("device")}<small>{say("deviceHint")}</small></span><HDSelect ariaLabel={say("device")} onChange={(id) => setDevice("device", id)} options={[{ value: "", label: say("noDevice") }, ...deviceOptions(hass, false)]} value={appliance.device ?? ""} /></div>
      <div className="hd-vehicle-edit__row"><span>{say("plug")}<small>{say("plugHint")}</small></span><HDSelect ariaLabel={say("plug")} onChange={(id) => setDevice("plug", id)} options={[{ value: "", label: say("noPlug") }, ...deviceOptions(hass, true)]} value={appliance.plug ?? ""} /></div>
      {!slots.status && slots.power && <div className="hd-vehicle-edit__row"><span>{say("limit")}<small>{say("limitHint")}</small></span><label className="hd-appliance-edit__limit"><input aria-label={say("limit")} inputMode="decimal" onBlur={saveLimit} onChange={(event) => setLimit(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter") event.currentTarget.blur(); }} placeholder={String(APPLIANCE_WATTS)} value={limit} />W</label></div>}
      <div className="hd-vehicle-edit__row hd-vehicle-edit__row--stack"><span>{say("kind")}</span><HDSegmented ariaLabel={say("kind")} onChange={(value) => onChange({ ...appliance, kind: value as ApplianceKind })} options={(["washer", "dryer", "dishwasher", "oven", "other"] as const).map((value) => ({ value, label: say(value) }))} value={kind} /></div>
      <div className="hd-vehicle-edit__row"><span>{t("vehicleColor")}</span><div aria-label={t("vehicleColor")} className="hd-vehicle-edit__colors" role="radiogroup">{VEHICLE_COLORS.map((color) => <button aria-checked={(appliance.color ?? VEHICLE_COLORS[0]) === color} aria-label={color} key={color} onClick={() => onChange({ ...appliance, color })} role="radio" style={{ background: color }} type="button" />)}</div></div>
      <h3 className="hd-vehicle-edit__title">{t("vehicleReadings")}</h3>
      <p className="hd-vehicle-edit__hint">{say("readingsHint")}</p>
      {ORDER.map((slot) => <div className="hd-vehicle-edit__row" key={slot}><span><HDIcon name={ICONS[slot]} size={16} />{say(label(slot))}</span>
        <HDSelect ariaLabel={say(label(slot))} onChange={(value) => setSlot(slot, value)} options={[
          { value: "auto", label: `${t("automatic")} · ${auto[slot] ? nameOf(hass, auto[slot]!) : t("vehicleNotFound")}` },
          { value: "none", label: t("vehicleNone") },
          ...options(slot),
        ]} value={chosen(slot)} />
        {slots[slot] && chosen(slot) !== "none" && !["start", "pause", "resume", "stop"].includes(slot) && <small className="hd-vehicle-edit__now">{worded(hass, hass.states[slots[slot]!]) ?? "—"}</small>}
      </div>)}
    </section>
  </div>;
}

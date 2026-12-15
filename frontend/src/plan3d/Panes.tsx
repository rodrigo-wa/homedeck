import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { ClimateRangeSteppers, useClimateRange } from "../components/ClimateRange";
import { useConfirmGate } from "../confirmGate";
import { coverMove, mediaArt } from "../devices";
import { hvacLabel } from "../i18n";
import type { Plan3DKey } from "../plan3d-i18n";
import type { ScreenProps } from "../screens/types";
import type { DiscoveredEntity } from "../types/discovery";
import type { HomeAssistant } from "../types/home-assistant";
import { Bar, clamp, Dial, hueColor, Icon, lampCan, lampNow, Shade, tempColor, warmth, type LampPatch } from "./Controls";

// What the panel of the 3D plan controls for the room: its lamps, climate, covers and players.

export interface PaneProps {
  hass: HomeAssistant;
  language?: string;
  onOpen: (entity: DiscoveredEntity) => void;
  t: ScreenProps["t"];
  p: (key: Plan3DKey) => string;
}

const num = (value: unknown): number | undefined => (typeof value === "number" && Number.isFinite(value) ? value : undefined);
const dead = (state?: { state: string }) => !state || ["unavailable", "unknown"].includes(state.state);

/** Calls while a control is dragged, at most one every quarter second and always the last one. */
export function useSend(hass: HomeAssistant) {
  const latest = useRef(hass);
  latest.current = hass;
  const job = useRef<{ key: string; at: number; timer?: number; run?: () => void }>({ key: "", at: 0 });
  return useRef((key: string, run: (hass: HomeAssistant) => void) => {
    const now = job.current;
    const go = () => { window.clearTimeout(now.timer); const todo = now.run; now.run = undefined; now.at = Date.now(); todo?.(); };
    // Another device's last value still goes out.
    if (now.run && now.key !== key) go();
    now.key = key;
    now.run = () => run(latest.current);
    window.clearTimeout(now.timer);
    const wait = 260 - (Date.now() - now.at);
    if (wait <= 0) go(); else now.timer = window.setTimeout(go, wait);
  }).current;
}

/** A value set here, shown until the device had time to report it. */
function useDraft<T>(reset: string) {
  const [draft, setDraft] = useState<T | null>(null);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => { setDraft(null); return () => window.clearTimeout(timer.current); }, [reset]);
  return [draft, (value: T) => { setDraft(value); window.clearTimeout(timer.current); timer.current = window.setTimeout(() => setDraft(null), 4000); }] as const;
}

/** The device's name, its state, the others of its kind in the room and its details. */
function Head({ entity, index, list, onIndex, onOpen, p, status }: { entity: DiscoveredEntity; index: number; list: DiscoveredEntity[]; onIndex: (index: number) => void; onOpen: (entity: DiscoveredEntity) => void; p: PaneProps["p"]; status: string }) {
  return <div className="p3-head">
    <p className="p3-card__name"><b>{entity.name}</b><small>{status}</small></p>
    {list.length > 1 && <button aria-label={`${p("next")} (${index + 1}/${list.length})`} className="p3-head__more p3-head__next" onClick={() => onIndex((index + 1) % list.length)} type="button">{index + 1}/{list.length}<Icon name="chevron" size={15} /></button>}
    <button aria-label={p("details")} className="p3-head__more" onClick={() => onOpen(entity)} type="button"><Icon name="more" size={20} /></button>
  </div>;
}

/* ---------- lamps ---------- */

const KELVINS = [6400, 4600, 3500, 2400];
const HUES = [225, 285, 340, 150];

export interface LampControl {
  /** The lamps the panel moves: the open one, or the room's. */
  lamps: DiscoveredEntity[];
  patch: (id: string) => LampPatch | undefined;
  set: (patch: LampPatch, lamps?: DiscoveredEntity[]) => void;
}

export function LightPane({ control, hass, p, t }: PaneProps & { control: LampControl }) {
  const { lamps, patch, set } = control;
  const key = lamps.map((lamp) => lamp.entity_id).join();
  const [tab, setTab] = useState<{ key: string; mode: "temp" | "color" } | null>(null);
  const all = lamps.map((lamp) => ({ lamp, state: hass.states[lamp.entity_id], now: lampNow(hass.states[lamp.entity_id], patch(lamp.entity_id)), can: lampCan(hass.states[lamp.entity_id]) }));
  const lit = all.some((item) => item.now.on);
  const color = all.some((item) => item.can.color); const temp = all.some((item) => item.can.temp); const dim = all.some((item) => item.can.dim);
  const first = all.find((item) => item.now.on && (color || temp ? item.can.color || item.can.temp : true)) ?? all.find((item) => (color || temp ? item.can.color || item.can.temp : item.can.dim)) ?? all[0];
  if (!first) return <p className="p3-none">{p("none")}</p>;
  const off = all.every((item) => dead(item.state));
  const chosen = tab?.key === key ? tab.mode : first.now.mode === "color" && color ? "color" : "temp";
  const mode: "temp" | "color" | "plain" = chosen === "color" && color ? "color" : temp ? "temp" : color ? "color" : "plain";
  // The ring shows a lamp that can do what it changes, one that is on when there is.
  const fits = (item: (typeof all)[number]) => mode === "plain" || item.can[mode];
  const lead = all.find((item) => item.now.on && fits(item) && item.now.mode === mode) ?? all.find((item) => item.now.on && fits(item)) ?? all.find(fits) ?? first;
  const min = num(lead.state?.attributes.min_color_temp_kelvin) ?? 2200; const max = num(lead.state?.attributes.max_color_temp_kelvin) ?? 6500;
  const level = clamp(all.filter((item) => item.now.on).reduce((sum, item, _, list) => sum + item.now.level / list.length, 0));
  // Moving one value of a whole room changes what is on; with everything off, it turns the room on.
  const on = all.filter((item) => item.now.on);
  const able = (test: (can: ReturnType<typeof lampCan>) => boolean) => (on.some((item) => test(item.can)) ? on : all).filter((item) => test(item.can)).map((item) => item.lamp);
  const toneNow = mode === "color" ? hueColor(lead.now.hue) : mode === "temp" ? tempColor(warmth(lead.now.kelvin)) : lead.now.color;
  const turn = (value: number) => (mode === "color" ? set({ on: true, hue: value * 359 }, able((can) => can.color)) : set({ on: true, kelvin: Math.round(max - value * (max - min)) }, able((can) => can.temp)));
  const presets = mode === "color" ? HUES.map((hue) => ({ key: hue, shown: hueColor(hue), here: lead.now.mode === "color" && Math.abs(lead.now.hue - hue) < 14, run: () => set({ on: true, hue }, able((can) => can.color)) }))
    : mode === "temp" ? KELVINS.map((value) => { const kelvin = Math.round(clamp(value, min, max)); return { key: value, shown: tempColor(warmth(value)), here: lead.now.mode === "temp" && Math.abs(lead.now.kelvin - kelvin) < 300, run: () => set({ on: true, kelvin }, able((can) => can.temp)) }; })
    : dim ? [0.1, 0.35, 0.7, 1].map((value) => ({ key: value, shown: `color-mix(in srgb, ${toneNow} ${20 + value * 80}%, #4b4585)`, here: Math.abs(level - value) < 0.06, run: () => set({ on: true, level: value }, able((can) => can.dim)) })) : [];
  return <>
    {color && temp && <div className="p3-tabs" style={{ "--at": mode === "color" ? 0 : 1 } as CSSProperties}><i />
      <button aria-pressed={mode === "color"} onClick={() => setTab({ key, mode: "color" })} type="button">{t("color")}</button>
      <button aria-pressed={mode === "temp"} onClick={() => setTab({ key, mode: "temp" })} type="button">{p("temperature")}</button></div>}
    <div className="p3-card" style={{ "--c": toneNow } as CSSProperties}>
      <Dial kind={mode} label={mode === "color" ? t("color") : mode === "temp" ? t("colorTemperature") : t("brightness")} off={!lit}
        onChange={off ? undefined : mode !== "plain" ? turn : dim ? (value) => set({ on: true, level: clamp(value, 0.01) }, able((can) => can.dim)) : undefined}
        text={mode === "temp" ? `${lead.now.kelvin} K` : undefined} value={mode === "color" ? lead.now.hue / 359 : mode === "temp" ? (max - lead.now.kelvin) / Math.max(1, max - min) : lit ? level : 0}>
        <button aria-label={lit ? t("turnOff") : t("turnOn")} aria-pressed={lit} className="p3-dial__core" disabled={off} onClick={() => set({ on: !lit }, lit ? on.map((item) => item.lamp) : lamps)} type="button"><Icon name="power" size={64} /></button></Dial>
      {presets.length > 0 && <div className="p3-dots">{presets.map((item) => <button aria-label={mode === "temp" ? `${item.key} K` : mode === "plain" ? `${Math.round(item.key * 100)}%` : `${t("color")} ${item.key}°`} aria-pressed={lit && item.here} disabled={off} key={item.key} onClick={item.run} style={{ "--c": item.shown } as CSSProperties} type="button" />)}</div>}
      {dim && <Bar from="moon" label={t("brightness")} onChange={(value) => { if (!off) set({ on: true, level: value }, able((can) => can.dim)); }} to="sun" value={lit ? level : 0} />}
    </div>
  </>;
}

/* ---------- climate ---------- */

export function ClimatePane({ index, list, onIndex, ...props }: PaneProps & { index: number; list: DiscoveredEntity[]; onIndex: (index: number) => void }) {
  const { hass, language, onOpen, p, t } = props;
  const entity = list[index];
  const state = entity && hass.states[entity.entity_id];
  const band = useClimateRange(hass, state);
  const send = useSend(hass);
  const [draft, setDraft] = useDraft<number>(entity?.entity_id ?? "");
  if (!entity) return <p className="p3-none">{p("none")}</p>;
  const attrs = state?.attributes;
  const min = num(attrs?.min_temp) ?? 16; const max = num(attrs?.max_temp) ?? 30; const step = num(attrs?.target_temp_step) || (hass.config?.unit_system?.temperature === "°F" ? 1 : 0.5);
  const reported = num(attrs?.temperature);
  const target = draft ?? reported;
  const now = num(attrs?.current_temperature);
  const running = !dead(state) && state!.state !== "off";
  const modes = Array.isArray(attrs?.hvac_modes) ? attrs.hvac_modes.map(String) : [];
  const features = Number(attrs?.supported_features) || 0;
  const canPower = running ? (features & 128) !== 0 || modes.includes("off") : (features & 256) !== 0 || modes.some((mode) => mode !== "off");
  const show = (value: number) => `${new Intl.NumberFormat(language, { maximumFractionDigits: 1 }).format(value)}°`;
  const power = () => { if (entity.confirm) onOpen(entity); else void hass.callService("climate", running ? "turn_off" : "turn_on", { entity_id: entity.entity_id }).catch(() => undefined); };
  const aim = (value: number) => {
    const next = clamp(Math.round(value / step) * step, min, max);
    const clean = Math.round(next * 100) / 100;
    setDraft(clean);
    send(`climate:${entity.entity_id}`, (latest) => void latest.callService("climate", "set_temperature", { entity_id: entity.entity_id, temperature: clean }).catch(() => undefined));
  };
  const status = dead(state) ? t("unavailable") : [hvacLabel(state!.state, language), now != null ? show(now) : ""].filter(Boolean).join(" · ");
  const center = band ? `${Math.round(band.low)}–${Math.round(band.high)}°` : target != null ? show(target) : now != null ? show(now) : "–";
  return <div className="p3-card p3-card--tall">
    <Head entity={entity} index={index} list={list} onIndex={onIndex} onOpen={onOpen} p={p} status={status} />
    <Dial kind="climate" label={t("targetTemperature")} off={!running} onChange={!band && target != null && !dead(state) ? (value) => aim(min + value * (max - min)) : undefined} text={center} value={target != null ? (target - min) / Math.max(1, max - min) : 0}>
      <button aria-label={running ? t("turnOff") : t("turnOn")} aria-pressed={running} className={`p3-dial__core p3-dial__core--text${band ? " p3-dial__core--band" : ""}`} disabled={!canPower || dead(state)} onClick={power} type="button"><b key={center}>{center}</b>{canPower && <Icon name="power" size={22} />}</button></Dial>
    {band ? <div className="p3-range"><ClimateRangeSteppers language={language} range={band} t={t} /></div>
      : target != null && <div className="p3-steps"><button aria-label={p("cooler")} disabled={target <= min} onClick={() => aim(target - step)} type="button"><Icon name="minus" size={24} /></button><button aria-label={p("warmer")} disabled={target >= max} onClick={() => aim(target + step)} type="button"><Icon name="plus" size={24} /></button></div>}
  </div>;
}

/* ---------- covers ---------- */

/** How open a cover is as the person sees it (0–1), with the options of its card. */
export function coverOpen(entity: DiscoveredEntity, state?: { state: string; attributes: Record<string, unknown> }): number {
  const position = num(state?.attributes.current_position);
  if (position != null) return (entity.cover_invert_position ? 100 - position : position) / 100;
  const open = state?.state !== "closed";
  return (entity.cover_invert_state ? !open : open) ? 1 : 0;
}

export function CoverPane({ index, list, onIndex, ...props }: PaneProps & { index: number; list: DiscoveredEntity[]; onIndex: (index: number) => void }) {
  const { hass, onOpen, p, t } = props;
  const entity = list[index];
  const gate = useConfirmGate(Boolean(entity?.confirm));
  if (!entity) return <p className="p3-none">{p("none")}</p>;
  const state = hass.states[entity.entity_id];
  const open = coverOpen(entity, state);
  const moving = state?.state === "opening" || state?.state === "closing";
  const set = num(state?.attributes.current_position) != null && Boolean(Number(state?.attributes.supported_features) & 4) && entity.cover_control !== "buttons";
  const call = (service: string, data = {}) => void hass.callService("cover", service, { entity_id: entity.entity_id, ...data }).catch(() => undefined);
  const status = dead(state) ? t("unavailable") : open > 0 ? (open < 1 ? `${Math.round(open * 100)}%` : t("open")) : t("closed");
  return <div className="p3-card p3-card--tall">
    <Head entity={entity} index={index} list={list} onIndex={onIndex} onOpen={onOpen} p={p} status={status} />
    <Shade key={entity.entity_id} label={`${t("setPosition")}: ${entity.name}`} moving={moving} onChange={set ? (value) => gate.gate("position", () => { const shown = Math.round(value * 100); call("set_cover_position", { position: entity.cover_invert_position ? 100 - shown : shown }); }) : undefined} open={open} />
    <div className="p3-steps">
      <button aria-label={t("openCover")} className={gate.pending === "up" ? "is-asking" : undefined} disabled={dead(state)} onClick={() => gate.gate("up", () => call(coverMove(entity, "up")))} type="button"><Icon name="up" size={24} /></button>
      <button aria-label={t("stopCover")} className={gate.pending === "stop" ? "is-asking" : undefined} disabled={dead(state)} onClick={() => gate.gate("stop", () => call("stop_cover"))} type="button"><Icon name="stop" size={22} /></button>
      <button aria-label={t("closeCover")} className={gate.pending === "down" ? "is-asking" : undefined} disabled={dead(state)} onClick={() => gate.gate("down", () => call(coverMove(entity, "down")))} type="button"><Icon name="chevron" size={24} /></button>
    </div>
  </div>;
}

/* ---------- players ---------- */

export function MediaPane({ index, list, onIndex, ...props }: PaneProps & { index: number; list: DiscoveredEntity[]; onIndex: (index: number) => void }) {
  const { hass, onOpen, p, t } = props;
  const entity = list[index];
  const send = useSend(hass);
  const [draft, setDraft] = useDraft<number>(entity?.entity_id ?? "");
  if (!entity) return <p className="p3-none">{p("none")}</p>;
  const state = hass.states[entity.entity_id];
  const attrs = state?.attributes;
  const playing = state?.state === "playing";
  const volume = draft ?? num(attrs?.volume_level);
  const art = mediaArt(state);
  const call = (service: string, data = {}) => void hass.callService("media_player", service, { entity_id: entity.entity_id, ...data }).catch(() => undefined);
  const loud = (value: number) => { setDraft(value); send(`volume:${entity.entity_id}`, (latest) => void latest.callService("media_player", "volume_set", { entity_id: entity.entity_id, volume_level: Math.round(value * 100) / 100 }).catch(() => undefined)); };
  const live = playing || state?.state === "paused";
  return <div className="p3-card p3-card--tall">
    <Head entity={entity} index={index} list={list} onIndex={onIndex} onOpen={onOpen} p={p} status={dead(state) ? t("unavailable") : live && attrs?.media_title ? [attrs.media_title, attrs.media_artist].filter(Boolean).join(" · ") : state!.state === "off" ? t("stateOff") : t("nothingPlaying")} />
    <Dial kind="media" label={t("volume")} off={!playing} onChange={volume != null && !dead(state) ? loud : undefined} value={volume ?? 0}><span className={`p3-dial__core p3-dial__art${art ? " p3-dial__art--cover" : ""}`} style={art ? { backgroundImage: art } : undefined} /></Dial>
    <div className="p3-steps">
      <button aria-label={p("previous")} className="p3-flip" disabled={!live} onClick={() => call("media_previous_track")} type="button"><Icon name="next" size={22} /></button>
      <button aria-label={playing ? p("pause") : p("play")} className="p3-steps__main" disabled={dead(state)} onClick={() => call(state?.state === "off" ? "turn_on" : "media_play_pause")} type="button"><Icon name={playing ? "pause" : "play"} size={28} /></button>
      <button aria-label={p("next")} disabled={!live} onClick={() => call("media_next_track")} type="button"><Icon name="next" size={22} /></button>
    </div>
    {volume != null && <Bar from="low" label={t("volume")} onChange={loud} to="high" value={volume} />}
  </div>;
}

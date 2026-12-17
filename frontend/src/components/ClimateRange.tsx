import { useEffect, useRef, useState } from "react";
import { hvacLabel, type TranslationKey } from "../i18n";
import type { HassEntity, HomeAssistant } from "../types/home-assistant";
import { HDIcon } from "./HDIcon";

// Thermostats in heat_cool (Auto on a Nest) keep the room between two temperatures: they heat up to the
// low one and cool down to the high one, and have no single target (`temperature` is null). These
// controls change either end. Home Assistant wants both in the same call, so quick taps are gathered
// and sent once. The single target of heat and cool works the same way (useClimateTarget).

const SEND_DELAY = 700;
/** How long the tapped values stay on screen if the thermostat never confirms them. */
const CONFIRM_WAIT = 8000;
/** How long they stay after the thermostat reports something else. */
const SETTLE_WAIT = 1500;

type Side = "low" | "high";
interface Range { low: number; high: number }
export interface ClimateRangeControl extends Range {
  min: number;
  max: number;
  can: (side: Side, direction: 1 | -1) => boolean;
  change: (side: Side, direction: 1 | -1) => void;
}

const num = (value: unknown): number | undefined => (typeof value === "number" && Number.isFinite(value) ? value : undefined);

/** The low and high targets, or null when the thermostat works with a single one right now. */
export function climateRange(state?: HassEntity): Range | null {
  if (!state || num(state.attributes.temperature) != null) return null;
  const low = num(state.attributes.target_temp_low);
  const high = num(state.attributes.target_temp_high);
  return low != null && high != null ? { low, high } : null;
}

/** How a thermostat counts: its limits, and the next value one tap away (a value between steps goes to the nearest one that way). */
function scaleOf(hass: HomeAssistant, state?: HassEntity) {
  const fahrenheit = hass.config?.unit_system?.temperature === "°F";
  // Many thermostats don't say their step. Half a degree Fahrenheit is too fine for most: they round it back to where it was.
  const step = num(state?.attributes.target_temp_step) || (fahrenheit ? 1 : 0.5);
  const min = num(state?.attributes.min_temp) ?? (fahrenheit ? 45 : 7);
  const max = num(state?.attributes.max_temp) ?? (fahrenheit ? 95 : 35);
  const next = (value: number, direction: 1 | -1) => {
    const steps = value / step;
    return Number(((direction > 0 ? Math.floor(steps + 1e-6) + 1 : Math.ceil(steps - 1e-6) - 1) * step).toFixed(2));
  };
  return { fahrenheit, min, max, next };
}

/** Values tapped here: shown at once, gathered into one call, and kept until the thermostat reports them. */
function useTapped<T>(hass: HomeAssistant, entityId: string | undefined, reported: T | null, toData: (value: T) => Record<string, number>) {
  const reportedKey = JSON.stringify(reported);
  const [draft, setDraft] = useState<{ entityId: string; value: T } | null>(null);
  const pending = useRef<{ entityId: string; value: T; data: Record<string, number> } | null>(null);
  const timer = useRef<number | undefined>(undefined);
  const waiting = useRef<number | undefined>(undefined);
  const latest = useRef(hass);
  latest.current = hass;

  const letGo = (after: number) => {
    window.clearTimeout(waiting.current);
    waiting.current = window.setTimeout(() => { if (!pending.current) setDraft(null); }, after);
  };
  const send = () => {
    window.clearTimeout(timer.current);
    const job = pending.current;
    if (!job) return;
    pending.current = null;
    latest.current.callService("climate", "set_temperature", { entity_id: job.entityId, ...job.data })
      .catch(() => { if (!pending.current) setDraft(null); });
    letGo(CONFIRM_WAIT);
  };
  // Leaving the screen right after a tap still sends it, and so does going to another thermostat.
  const flush = useRef(send);
  flush.current = send;
  useEffect(() => () => { flush.current(); window.clearTimeout(waiting.current); }, [entityId]);
  // The thermostat reports what was asked for: done. Any other value may be the answer to an earlier tap,
  // so it waits a moment before it takes over.
  useEffect(() => {
    if (pending.current || !draft) return;
    if (JSON.stringify(draft.value) === reportedKey) setDraft(null); else letGo(SETTLE_WAIT);
  }, [reportedKey]); // eslint-disable-line react-hooks/exhaustive-deps

  const shown = draft && draft.entityId === entityId ? draft.value : reported;
  return {
    shown,
    // Taps build on the last one even before the screen is drawn again (two fingers, one on each end).
    current: () => (pending.current?.entityId === entityId && pending.current ? pending.current.value : shown),
    set: (value: T) => {
      if (!entityId) return;
      setDraft({ entityId, value });
      pending.current = { entityId, value, data: toData(value) };
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => flush.current(), SEND_DELAY);
    },
  };
}

export function useClimateRange(hass: HomeAssistant, state?: HassEntity): ClimateRangeControl | null {
  const tapped = useTapped<Range>(hass, state?.entity_id, climateRange(state), (range) => ({ target_temp_low: range.low, target_temp_high: range.high }));
  const { fahrenheit, min, max, next } = scaleOf(hass, state);
  if (!climateRange(state) || !tapped.shown) return null;
  const current = () => tapped.current()!;
  // Most thermostats refuse a narrower band, the same gap a Nest keeps.
  const gap = fahrenheit ? 3 : 1.5;
  const can = (side: Side, direction: 1 | -1) => {
    const value = next(current()[side], direction);
    if (value < min || value > max) return false;
    // Opening the band is always fine; closing it stops at the gap.
    if (side === "low") return direction < 0 || current().high - value >= gap;
    return direction > 0 || value - current().low >= gap;
  };
  const change = (side: Side, direction: 1 | -1) => { if (can(side, direction)) tapped.set({ ...current(), [side]: next(current()[side], direction) }); };
  return { ...tapped.shown, min, max, can, change };
}

export interface ClimateTargetControl { value: number; min: number; max: number; can: (direction: 1 | -1) => boolean; change: (direction: 1 | -1) => void }

/** The single target of heat or cool, or null when the thermostat has none right now (off, fan only, heat_cool). */
export function useClimateTarget(hass: HomeAssistant, state?: HassEntity): ClimateTargetControl | null {
  const reported = num(state?.attributes.temperature) ?? null;
  const tapped = useTapped<number>(hass, state?.entity_id, reported, (temperature) => ({ temperature }));
  const { min, max, next } = scaleOf(hass, state);
  if (reported == null || tapped.shown == null) return null;
  const current = () => tapped.current()!;
  const moved = (direction: 1 | -1) => Math.min(max, Math.max(min, next(current(), direction)));
  const can = (direction: 1 | -1) => (direction > 0 ? current() < max : current() > min);
  return { value: tapped.shown, min, max, can, change: (direction) => { if (can(direction)) tapped.set(moved(direction)); } };
}

interface ControlProps { language?: string; range: ClimateRangeControl; t: (key: TranslationKey) => string }
const SIDES: Array<[Side, string]> = [["low", "heat"], ["high", "cool"]];

/** On the cards: both temperatures between − and +; a tap picks which one the buttons change. */
export function ClimateRangePick({ language, range, t }: ControlProps) {
  const [side, setSide] = useState<Side>("low");
  const name = hvacLabel(side === "low" ? "heat" : "cool", language);
  return <div className="tile-range">
    <button aria-label={`${t("decreaseTemperature")}: ${name}`} disabled={!range.can(side, -1)} onClick={() => range.change(side, -1)} type="button"><HDIcon name="minus" size={18} /></button>
    <div className="tile-range__pick" role="group" aria-label={t("targetTemperature")}>
      {SIDES.map(([item, mode]) => <button aria-label={`${hvacLabel(mode, language)}: ${range[item]}°`} aria-pressed={side === item} className={`tile-range__${item}`} key={item} onClick={() => setSide(item)} type="button">{range[item]}°</button>)}
    </div>
    <button aria-label={`${t("increaseTemperature")}: ${name}`} disabled={!range.can(side, 1)} onClick={() => range.change(side, 1)} type="button"><HDIcon name="plus" size={18} /></button>
  </div>;
}

/** In the details: one full − / + for each temperature. */
export function ClimateRangeSteppers({ language, range, t }: ControlProps) {
  return <div className="hd-range">{SIDES.map(([side, mode]) => {
    const name = hvacLabel(mode, language);
    return <div className={`hd-stepper hd-stepper--${side}`} key={side}>
      <button aria-label={`${t("decreaseTemperature")}: ${name}`} disabled={!range.can(side, -1)} onClick={() => range.change(side, -1)} type="button"><HDIcon name="minus" size={22} /></button>
      <span><small>{name}</small><strong>{range[side]}°</strong></span>
      <button aria-label={`${t("increaseTemperature")}: ${name}`} disabled={!range.can(side, 1)} onClick={() => range.change(side, 1)} type="button"><HDIcon name="plus" size={22} /></button>
    </div>;
  })}</div>;
}

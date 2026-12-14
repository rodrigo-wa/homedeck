import { useEffect, useRef, useState } from "react";
import { hvacLabel, type TranslationKey } from "../i18n";
import type { HassEntity, HomeAssistant } from "../types/home-assistant";
import { HDIcon } from "./HDIcon";

// Thermostats in heat_cool (Auto on a Nest) keep the room between two temperatures: they heat up to the
// low one and cool down to the high one, and have no single target (`temperature` is null). These
// controls change either end. Home Assistant wants both in the same call, so quick taps are gathered
// and sent once.

const SEND_DELAY = 700;
/** How long the tapped values stay on screen if the thermostat never confirms them. */
const CONFIRM_WAIT = 8000;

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

export function useClimateRange(hass: HomeAssistant, state?: HassEntity): ClimateRangeControl | null {
  const reported = climateRange(state);
  const [draft, setDraft] = useState<Range | null>(null);
  const pending = useRef<{ entityId: string; range: Range } | null>(null);
  const timer = useRef<number | undefined>(undefined);
  const waiting = useRef<number | undefined>(undefined);
  const latest = useRef(hass);
  latest.current = hass;

  const send = () => {
    window.clearTimeout(timer.current);
    const job = pending.current;
    if (!job) return;
    pending.current = null;
    latest.current.callService("climate", "set_temperature", { entity_id: job.entityId, target_temp_low: job.range.low, target_temp_high: job.range.high })
      .catch(() => { if (!pending.current) setDraft(null); });
    window.clearTimeout(waiting.current);
    waiting.current = window.setTimeout(() => { if (!pending.current) setDraft(null); }, CONFIRM_WAIT);
  };
  // Leaving the screen right after a tap still sends it.
  const flush = useRef(send);
  flush.current = send;
  useEffect(() => () => { flush.current(); window.clearTimeout(waiting.current); }, []);
  // The thermostat reports new values (the ones asked for, or its own): they take over from the taps.
  useEffect(() => { if (!pending.current) setDraft(null); }, [reported?.low, reported?.high]);

  if (!state || !reported) return null;
  const fahrenheit = hass.config?.unit_system?.temperature === "°F";
  const step = num(state.attributes.target_temp_step) || (fahrenheit ? 1 : 0.5);
  // Most thermostats refuse a narrower band, the same gap a Nest keeps.
  const gap = fahrenheit ? 3 : 1.5;
  const min = num(state.attributes.min_temp) ?? (fahrenheit ? 45 : 7);
  const max = num(state.attributes.max_temp) ?? (fahrenheit ? 95 : 35);
  const shown = draft ?? reported;
  // Taps build on the last one even before the screen is drawn again (two fingers, one on each end).
  const current = () => pending.current?.range ?? shown;
  const moved = (side: Side, direction: 1 | -1) => Number((Math.round((current()[side] + direction * step) / step) * step).toFixed(2));
  const can = (side: Side, direction: 1 | -1) => {
    const next = moved(side, direction);
    if (next < min || next > max) return false;
    // Opening the band is always fine; closing it stops at the gap.
    if (side === "low") return direction < 0 || current().high - next >= gap;
    return direction > 0 || next - current().low >= gap;
  };
  const change = (side: Side, direction: 1 | -1) => {
    if (!can(side, direction)) return;
    const range = { ...current(), [side]: moved(side, direction) };
    setDraft(range);
    pending.current = { entityId: state.entity_id, range };
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => flush.current(), SEND_DELAY);
  };
  return { ...shown, min, max, can, change };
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

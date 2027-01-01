import { useSyncExternalStore } from "react";
import type { HomeAssistant } from "../../types/home-assistant";
import type { House3D } from "../types";
import { mapsOf } from "../maps";
import { renderGoing } from "../../planFalls";
import { CARS, KIT, makeRender, type OutsidePlace, type RenderInfo, type RenderLamp } from "./files";
import { isRaised, outsideRenderKey, renderKey, saveRender } from "./store";

// Making renders takes minutes: the work goes on while the person walks around the panel, and stops with the page.

export interface RenderJob { floor: string; sides: number[]; at: number; done: number; problem: "" | "make" | "keep" }
let job: RenderJob | null = null; let turn = 0; let finished = 0;
const watchers = new Set<() => void>();
const tell = (next: RenderJob | null) => { job = next; for (const one of watchers) one(); };
const watch = (one: () => void) => { watchers.add(one); return () => { watchers.delete(one); }; };

export const useRenderJob = () => useSyncExternalStore(watch, () => job);
/** Grows each time a render is kept. */
export const useRendersMade = () => useSyncExternalStore(watch, () => finished);
let end: (() => void) | null = null;
export const stopRender = () => { turn += 1; end?.(); end = null; tell(null); };
export const renderBusy = () => Boolean(job && !job.problem);
/** Whether a render is being made: the panel stays still meanwhile, and leaves the graphics card to it. */
export const useRenderBusy = () => useSyncExternalStore(watch, renderBusy);

export async function startRender(hass: () => HomeAssistant, floor: string, house: House3D, lamps: RenderLamp[], sides: number[], place: OutsidePlace | null, kept: (side: number, out: boolean) => string | undefined) {
  if (renderBusy()) return;
  const mine = ++turn; const late = () => mine !== turn;
  const now: RenderJob = { floor, sides, at: 0, done: 0, problem: "" };
  tell({ ...now });
  const awake = await (navigator as Navigator & { wakeLock?: { request: (kind: "screen") => Promise<{ release: () => Promise<void> }> } }).wakeLock?.request("screen").catch(() => null);
  // While it lasts, a slow or closed page says nothing about this device.
  renderGoing(true); const beat = window.setInterval(() => renderGoing(true), 5000);
  try {
    const raised = isRaised(place), keyIn = renderKey(house, lamps, raised), keyOut = place ? outsideRenderKey(house, lamps, place) : "";
    // What is still as the house is stays; when nothing is missing, somebody wants all of it again.
    const wants = sides.map((side) => { return { side, inside: kept(side, false) !== keyIn, outside: Boolean(place) && kept(side, true) !== keyOut }; }); const again = wants.every((one) => !one.inside && !one.outside);
    for (const [at, one] of wants.entries()) for (const out of [false, true]) {
      if (out ? !place || !(one.outside || again) : !(one.inside || again)) continue;
      // The outside takes about twice as long.
      const both = again ? Boolean(place) : one.inside && one.outside, from = out && both ? 0.33 : 0, share = both ? (out ? 0.67 : 0.33) : 1; const { side } = one;
      let last = 0; const how = { late, onStep: (done: number) => { const time = performance.now(); if (late() || time - last < 1500) return; last = time; tell({ ...now, at, done: from + done * share }); } };
      let made: { info: RenderInfo; blobs: Blob[] } | null = null;
      try {
        const work = { cars: CARS, house, kit: KIT, lamps, side };
        made = await makeRender(out, out ? { ...work, maps: mapsOf(hass), place: place! } : { ...work, raised }, how, (stop) => { end = stop; });
      } catch (problem) { console.error("HomeDeck render", problem); if (!late()) tell({ ...now, at, problem: "make" }); return; }
      if (late() || !made) return;
      try { await saveRender(hass(), floor, side, out ? keyOut : keyIn, made.info, made.blobs, out); } catch (problem) { console.error("HomeDeck render", problem); if (!late()) tell({ ...now, at, problem: "keep" }); return; }
      finished += 1; if (!late()) tell({ ...now, at, done: from + share });
    }
    if (!late()) tell(null);
  } finally { window.clearInterval(beat); if (!late()) end = null; if (!job?.problem) renderGoing(false); void awake?.release().catch(() => undefined); }
}

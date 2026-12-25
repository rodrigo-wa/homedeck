import type { HomeDeckConfig } from "./types/config";

// The Lite layout: the Grid for tablets that struggle. What is heavy is not drawn at all, instead of being hidden, and
// Home Assistant's updates, which can come many times a second in a big home, are gathered before drawing.

const GATHER_MS = 250;
let on = false;
export const liteOn = () => on;
export const setLite = (value: boolean) => { on = value; };

/** What Lite leaves out of the panel's configuration; the saved one keeps it for the other layouts. */
export function liteConfig(config: HomeDeckConfig): HomeDeckConfig {
  if (config.view_mode !== "lite") return config;
  return {
    ...config,
    live_cameras: false,
    navigation: { ...config.navigation, plan_view: undefined },
    seasons: config.seasons ? { ...config.seasons, enabled: false } : undefined,
  };
}

/** Draws at once after a pause (so a tap answers right away), and at most four times a second while updates pour in. */
export function gathered(draw: () => void): { ask: () => void; stop: () => void } {
  let last = 0; let timer: number | undefined;
  const run = () => { window.clearTimeout(timer); timer = undefined; last = performance.now(); draw(); };
  return {
    ask: () => {
      const wait = GATHER_MS - (performance.now() - last);
      if (!on || wait <= 0) run();
      else if (timer === undefined) timer = window.setTimeout(run, wait);
    },
    stop: () => { window.clearTimeout(timer); timer = undefined; },
  };
}

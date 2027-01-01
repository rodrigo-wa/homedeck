// When the 3D plan takes more memory than a phone gives a page, the system closes the page and opens it again: without
// a limit it would go round forever. These marks stay in this tab only, so another window open on the same device
// doesn't count as a fall, and a wall tablet that lost power starts afresh.
const UP_KEY = "homedeck-plan3d-up";
const FALLS_KEY = "homedeck-plan3d-falls";
const RECENT = 10 * 60_000;
/** So many falls in a short while and the plan goes to the light version. */
export const MANY_FALLS = 2;

const read = (key: string) => { try { return window.sessionStorage.getItem(key); } catch { return null; } };
const write = (key: string, value: string | null) => { try { if (value == null) window.sessionStorage.removeItem(key); else window.sessionStorage.setItem(key, value); } catch { /* not counted */ } };

/** A render is being made on this device, by this tab or another. It loads the whole computer: what is slow or falls
 * meanwhile isn't the plan's doing. The mark is renewed while it goes, so one left by a page that died soon says nothing. */
const RENDER_KEY = "homedeck-render-going";
const JUST = 5 * 60_000;
export const renderGoing = (going: boolean) => { try { if (going) window.localStorage.setItem(RENDER_KEY, String(Date.now())); else window.localStorage.removeItem(RENDER_KEY); } catch { /* not told */ } };
export const duringRender = () => { try { return Date.now() - Number(window.localStorage.getItem(RENDER_KEY) ?? 0) < JUST; } catch { return false; } };

/** The 3D is on the screen (true), or was closed as it should (false). */
export const planUp = (up: boolean) => write(UP_KEY, up ? "1" : null);

/** Called as the plan opens: how many times the page died lately with the 3D on. `early` is a death while opening. */
export function planFalls(early: boolean): number {
  let times: number[] = [];
  try { const saved = JSON.parse(read(FALLS_KEY) ?? "[]") as unknown; if (Array.isArray(saved)) times = saved.filter((at): at is number => typeof at === "number" && Date.now() - at < RECENT); } catch { /* starts again */ }
  if (!duringRender() && (early || read(UP_KEY))) times.push(Date.now());
  write(UP_KEY, null);
  write(FALLS_KEY, times.length > 0 ? JSON.stringify(times) : null);
  return times.length;
}
export const forgetPlanFalls = () => { write(UP_KEY, null); write(FALLS_KEY, null); };

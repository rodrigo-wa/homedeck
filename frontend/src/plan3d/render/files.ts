/// <reference path="./engine.d.ts" />
import engine from "virtual:render-engine";
import type { House3D } from "../types";

// What the render is made with: its engine (render/main.js) and the files it furnishes the house with. Only addresses here:
// nothing of it is loaded until somebody asks for a render. (The cars ask with words of their own: the 3D engine asks for
// the same files, and a module they shared would tie one file of the panel to the other.)

const byName = (list: Record<string, string>) => Object.fromEntries(Object.entries(list).map(([path, url]) => [path.split("/").pop()!.replace(/\.\w+$/, ""), url]));
export const KIT = byName(import.meta.glob<string>("../../../render/kit/*", { eager: true, query: "?url", import: "default" }));
export const CARS = byName(import.meta.glob<string>("../../../cars/*.car", { eager: true, query: "?url&render", import: "default" }));

/** A lamp for the render: `source` is the light of the plan it belongs to; `hint` says what its name gives away. */
export interface RenderLamp { source: string; room: string; x: number; z: number; hint?: "ceiling" | "strip" }
export interface RenderLayer { name: string; rect: [number, number, number, number]; top: number; ground: number; long: number; type: string }
export interface RenderInfo { w: number; h: number; matrix: number[]; side: number; az: number; drawn: number; layers: RenderLayer[] }
/** A render of the outside: its pictures are named "roof.sun", and "roof.far" says how far everything in it is. */
export interface OutsideShot { w: number; h: number; low: number; step: number; matrix: number[] }
export interface OutsideInfo extends RenderInfo {
  block: { x: number; z: number; w: number; d: number; drop: number; top: number; lot: { x0: number; x1: number; z0: number; z1: number } };
  ground: number;
  /** Gardens around it, and not a street of paving. */
  green: boolean;
  shell: { over: number; pitch: number; roofs: Array<{ x: number; z: number; w: number; d: number; y: number }>; boxes: number[][]; walls: number[][]; garage?: number[] };
  shots: Record<"open" | "roof" | "street" | "empty", OutsideShot>;
  spots: Record<"solar" | "house" | "battery" | "grid", number[]>;
  /** Where each window is (x, y, z), and its room. */
  windows: Array<[number, number, number, string]>;
}
export interface OutsidePlace { lat: number; lon: number; flat?: { floors: number; mine: number }; others: Array<{ house: House3D; at: number }>; solar: boolean }
interface Work { cars: Record<string, string>; house: House3D; kit: Record<string, string>; lamps: RenderLamp[]; side: number; pixels?: number; samples?: number }
interface How { late: () => boolean; onStep: (done: number) => void }
/** A picture already finished, kept in case the graphics card gives up before the last one. */
interface Kept { info: RenderLayer; blob: Blob }
type Made<Info> = { info: Info; blobs: Blob[] } | null;
interface Engine {
  VERSION: number;
  able: () => boolean;
  photograph: (what: Work & { raised: boolean }, how: How) => Promise<{ info: RenderInfo; blobs: Blob[] } | null>;
  photographOutside: (what: Work & { maps: (path: string) => Promise<Blob | null>; place: OutsidePlace }, how: How) => Promise<{ info: OutsideInfo; blobs: Blob[] } | null>;
}
const whole = (list: Record<string, string>) => Object.fromEntries(Object.entries(list).map(([name, url]) => [name, new URL(url, location.href).href]));
/** What can go to the worker: the house's one function is made again there. */
const plain = ({ roomAt: _roomAt, ...house }: House3D) => house;
class Unable extends Error {}

/** Makes a render away from the page, which goes on as if nothing was happening. `stop` ends it at once and gives all its memory back. */
function apart(out: boolean, work: Parameters<Engine["photograph"]>[0] | Parameters<Engine["photographOutside"]>[0], { onStep }: How, stop: (end: () => void) => void, had: Kept[], falls: number) {
  return new Promise<Made<RenderInfo>>((done, fail) => {
    const worker = new Worker(new URL(engine, location.href), { type: "module" });
    const end = () => { worker.terminate(); };
    stop(() => { end(); done(null); });
    worker.onerror = (event) => { end(); fail(new Unable(event.message || "worker")); };
    worker.onmessage = ({ data }: MessageEvent<{ done?: number; ask?: number; path?: string; made?: Made<RenderInfo>; kept?: Kept; bad?: string; unable?: boolean; report?: unknown }>) => {
      if (data.done !== undefined) onStep(data.done);
      else if (data.kept) had.push(data.kept);
      else if (data.ask && "maps" in work) work.maps(data.path!).then((blob) => worker.postMessage({ answer: data.ask, blob }), (error: unknown) => worker.postMessage({ answer: data.ask, bad: String(error) }));
      else if (data.made) { console.info("HomeDeck render", data.report); end(); done(data.made); }
      else { end(); fail(data.unable ? new Unable("no 3D away from the page") : new Error(data.bad)); }
    };
    const { cars, house, kit, ...rest } = work; const more: Record<string, unknown> = { ...rest }; delete more.maps;
    if ("place" in work) more.place = { ...work.place, others: work.place.others.map((one) => ({ ...one, house: plain(one.house) })) };
    worker.postMessage({ falls, had, out, work: { ...more, cars: whole(cars), house: plain(house), kit: whole(kit) } });
  });
}

/** How long the card is left alone after it gave up (s). A browser may refuse 3D to a page for two minutes after that. */
const CALM = [8, 20, 45, 125];
const FALLEN = /context lost/i;
/** The same, going on from the last finished picture when the graphics card gives up along the way. */
async function stubborn(out: boolean, work: Parameters<typeof apart>[1], how: How, stop: (end: () => void) => void): Promise<Made<RenderInfo>> {
  const had: Kept[] = []; let falls = 0; let idle = 0; let most = 0; const onStep = (done: number) => { most = Math.max(most, done); how.onStep(most); };
  for (;;) {
    const before = had.length;
    try { return await apart(out, work, { ...how, onStep }, stop, had, falls); } catch (problem) {
      // Right after a fall the browser may say it has no 3D at all: it comes back.
      if (!(FALLEN.test(String(problem)) || (falls > 0 && problem instanceof Unable))) throw problem;
      falls += 1; idle = had.length > before ? 0 : idle + 1; if (idle > 4 || falls > 12) throw new Error(String(problem));
      console.warn("HomeDeck render: the graphics card gave up, going on from picture", had.length, problem);
      await new Promise<void>((done) => { const timer = window.setTimeout(done, CALM[Math.min(idle, CALM.length - 1)] * 1000); stop(() => { window.clearTimeout(timer); done(); }); });
      if (how.late()) return null;
    }
  }
}

/** Makes the render of one side. An older browser, without 3D in workers, makes it on the page. */
export async function makeRender(out: boolean, work: Parameters<Engine["photograph"]>[0] | Parameters<Engine["photographOutside"]>[0], how: How, stop: (end: () => void) => void): Promise<Made<RenderInfo>> {
  try { return await stubborn(out, work, how, stop); } catch (problem) { if (!(problem instanceof Unable)) throw problem; console.warn("HomeDeck render", problem); }
  const made = await import(/* @vite-ignore */ engine) as Engine;
  if (how.late()) return null;
  if (!made.able()) throw new Error("this browser can't");
  return out ? made.photographOutside(work as Parameters<Engine["photographOutside"]>[0], how) : made.photograph(work as Parameters<Engine["photograph"]>[0], how);
}

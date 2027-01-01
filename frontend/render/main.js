// Turns a house of the 3D plan into photographs, in this browser: light is followed as it bounces around the rooms
// (path tracing). One picture is taken for the sky, one for the sun, one for the late sun and one for each lamp, in white;
// the panel adds them up with the lamps' own colors and brightness, so the photograph follows the house as it is now.
// A file of its own, loaded only when somebody asks for a render.
import * as T from "three";
import { load } from "./lean.js";
import { WebGLPathTracer } from "three-gpu-pathtracer/src/index.js";
import { carFiles } from "../src/plan3d/carshape";
import { useKit } from "./kit.js";
import { planScene } from "./scene.js";
import { calm, dome, faces, flip, gently, picture, PIXELS, pace, stand, trace, washer } from "./tools.js";
import { photographOutside } from "./street.js";
export { OUTSIDE, photographOutside } from "./street.js";

/** Goes up when a render comes out different for the same house. */
export const VERSION = 1;
const SKY = ["sky", "sun", "dusk"], SAMPLES = { sky: 44, sun: 44, dusk: 44, lamp: 40 };

/** Whether this browser can do it at all. */
export function able() {
  try { const gl = document.createElement("canvas").getContext("webgl2"); const good = Boolean(gl?.getExtension("EXT_color_buffer_float")) && typeof DecompressionStream !== "undefined"; gl?.getExtension("WEBGL_lose_context")?.loseContext(); return good; } catch { return false; }
}

/**
 * Photographs the house from one of its four sides. `lamps`: where each lamp is and which light (`source`) of the plan it
 * belongs to. `late` says when to give up; then it answers null. `onStep` gets how much is done, from 0 to 1.
 */
export async function photograph({ cars, house, kit, lamps, pixels = PIXELS, raised = false, samples = 1, side }, { had = [], late, onKept = () => undefined, onStep }) {
  useKit(kit); Object.assign(carFiles, cars);
  const canvas = document.createElement("canvas"); let lost = false; canvas.addEventListener("webglcontextlost", (e) => { e.preventDefault(); lost = true; });
  const renderer = new T.WebGLRenderer({ canvas, antialias: false, powerPreference: "high-performance" }); renderer.setPixelRatio(1);
  const wash = washer(); let tracer = null, made = null;
  const stop = () => { if (lost) throw new Error("context lost"); return late(); };
  try {
    onStep(0.005);
    made = await planScene({ house, lamps, raised }, side); if (stop()) return null;
    const { bounds: b, scene } = made;
    calm(scene);

    const { camera, H, matrix, W } = stand(made, pixels);
    renderer.setSize(W, H, false);

    /* what the surfaces are: drawn the ordinary way, many times with a shift of less than a pixel */
    const layers = [], blobs = []; const keep = (info, blob) => { layers.push({ ...info, long: blob.size, type: blob.type }); blobs.push(blob); }; const finish = (info, blob) => { const one = { info, blob }; onKept(info, blob); return one; };
    {
      const got = await faces(renderer, scene, camera, W, H, stop, made.ground); if (!got) return null;
      wash.surfaces(got.albedo, got.normal);
      const mask = new Uint8ClampedArray(W * H * 4); for (let i = 0; i < W * H; i += 1) { mask[i * 4] = mask[i * 4 + 1] = mask[i * 4 + 2] = got.ground[i * 4] * 255; mask[i * 4 + 3] = 255; } keep({ name: "ground", rect: [0, 0, W, H], top: 1, ground: 0 }, await picture(mask, W, H, 0.9));
    }
    onStep(0.03);

    /* the pictures */
    const sun = new T.SpotLight("#ffe6c6", 0, 0, 0.9, 0.05, 2); sun.radius = 0.55; sun.target.position.set(b.x + b.w / 2, 0, b.z + b.d / 2); scene.add(sun, sun.target); scene.environment = scene.background = dome();
    tracer = new WebGLPathTracer(renderer); Object.assign(tracer, { bounces: 7, transmissiveBounces: 4, dynamicLowRes: false, renderDelay: 0, fadeDuration: 0, minSamples: 0, filterGlossyFactor: 0.4, synchronizeRenderSize: false, renderToCanvas: false, rasterizeScene: false });
    tracer._pathTracer.setSize(W, H); if (!(await load(tracer, renderer, scene, camera, stop))) return null;
    const lights = Object.entries(made.lights);
    /** The part of the picture a lamp's room takes, with some around it for the light that goes out. */
    const frame = ({ at, room }) => {
      camera.clearViewOffset(); camera.updateProjectionMatrix(); const xs = at.map((q) => q[0]), zs = at.map((q) => q[1]), more = 1.3;
      const f = room.kind === "outdoor" ? { x0: Math.min(...xs) - 3, x1: Math.max(...xs) + 3, z0: Math.min(...zs) - 3, z1: Math.max(...zs) + 3 } : { x0: room.box.x, x1: room.box.x + room.box.w, z0: room.box.z, z1: room.box.z + room.box.d };
      const p = []; for (const x of [f.x0 - more, f.x1 + more]) for (const z of [f.z0 - more, f.z1 + more]) for (const y of [0, 2.1]) { const q = new T.Vector3(x, y, z).project(camera); p.push([((q.x + 1) / 2) * W, ((1 - q.y) / 2) * H]); }
      const low = (i) => Math.max(0, Math.floor(Math.min(...p.map((q) => q[i])) / 8) * 8), high = (i, most) => Math.min(most, Math.ceil(Math.max(...p.map((q) => q[i])) / 8) * 8); const x0 = low(0), y0 = low(1); return [x0, y0, high(0, W) - x0, high(1, H) - y0];
    };
    const list = [...SKY.map((name) => ({ name, rect: [0, 0, W, H], n: SAMPLES[name] })), ...lights.map(([name, one]) => ({ name, rect: frame(one), n: SAMPLES.lamp }))].map((one) => ({ ...one, n: Math.max(1, Math.round(one.n * samples)) }));
    const all = list.reduce((s, one) => s + one.rect[2] * one.rect[3] * one.n, 0); let done = 0; const washing = []; let bad = null;
    for (const { n, name, rect } of list) {
      // Finished before the card gave up: it stays.
      const old = had.find((one) => one.info.name === name); if (old) { washing.push(Promise.resolve(old)); done += rect[2] * rect[3] * n; onStep(0.03 + 0.95 * (done / all)); continue; }
      const sky = SKY.includes(name), [rx, ry, rw, rh] = rect; scene.environmentIntensity = scene.backgroundIntensity = name === "sky" ? 1 : 0;
      const { x, z } = sun.target.position, at = name === "dusk" ? [-38, 14, -9] : [-24, 31, -20]; sun.position.set(x + at[0], at[1], z + at[2]); sun.color.set(name === "dusk" ? "#ff9d57" : "#ffe6c6"); sun.updateMatrixWorld(); sun.target.updateMatrixWorld(); sun.intensity = name === "sun" || name === "dusk" ? 17000 : 0;
      for (const [k, light] of lights) for (const [m, power] of light.list) m[m.isLight ? "intensity" : "emissiveIntensity"] = k === name ? power : 0;
      // The tracer picks one light at random for each ray: those that are off stay out of the draw.
      scene.traverse((o) => { if (o.isLight) o.visible = o.intensity > 0; });
      if (rw === W && rh === H) camera.clearViewOffset(); else camera.setViewOffset(W, H, rx, ry, rw, rh); camera.updateProjectionMatrix(); tracer._pathTracer.setSize(rw, rh); tracer.setCamera(camera); tracer.updateLights(); tracer.updateEnvironment(); tracer.updateMaterials();
      if (!(await trace(tracer, renderer, rw, rh, n, stop, (part) => onStep(0.03 + 0.95 * ((done + rw * rh * n * part) / all))))) return null;
      done += rw * rh * n;
      const d = new Float32Array(rw * rh * 4); renderer.readRenderTargetPixels(tracer.target, 0, 0, rw, rh, d); if (stop()) return null;
      // Cleaned while the next one is taken, two in line at most: each is large.
      washing.push(wash.clean({ src: flip(d, rw, rh), rect, full: [W, H] }).then(async ({ ground, out, top }) => finish({ name, rect, top, ground }, await picture(out, rw, rh, sky ? 0.93 : 0.88))).catch((e) => { bad = e; return null; }));
      if (washing.length > 1) await washing[washing.length - 2]; if (bad) throw bad;
    }
    for (const one of washing) { const ok = await one; if (bad) throw bad; keep(ok.info, ok.blob); }
    if (stop()) return null; onStep(1);
    return { info: { w: W, h: H, matrix, side, az: made.az, drawn: VERSION, layers }, blobs, report: made.report };
  } finally {
    wash.close(); try { tracer?.dispose(); } catch { /* half made */ }
    made?.scene.traverse((o) => { o.geometry?.dispose(); if (o.material) { for (const v of Object.values(o.material)) if (v?.isTexture) v.dispose(); o.material.dispose(); } });
    renderer.dispose(); renderer.forceContextLoss();
  }
}

// The same file is also what works away from the page, so the panel never stops while a render is made, and all the memory
// goes back at the end. It is told what to make, asks the page for the maps, and answers with the pictures.
if (typeof window === "undefined" && typeof self !== "undefined" && typeof postMessage === "function") {
  self.document = { createElement: () => new OffscreenCanvas(1, 1) }; const asked = new Map(); let n = 0;
  const maps = (path) => new Promise((done, fail) => { n += 1; asked.set(n, { done, fail }); postMessage({ ask: n, path }); });
  self.onmessage = async ({ data }) => {
    if (data.answer) { const one = asked.get(data.answer); asked.delete(data.answer); if (data.bad) one?.fail(new Error(data.bad)); else one?.done(data.blob); return; }
    try {
      gently(data.falls ?? 0); how.had = data.had ?? [];
      if (!able()) { postMessage({ unable: true }); return; }
      const withRooms = (house) => ({ ...house, roomAt: (x, z) => house.rooms.find((r) => r.floor.some((b) => x >= b.x && x < b.x + b.w && z >= b.z && z < b.z + b.d)) ?? null }), work = { ...data.work, house: withRooms(data.work.house) }; if (work.place) work.place = { ...work.place, others: work.place.others.map((o) => ({ ...o, house: withRooms(o.house) })) };
      const made = await (data.out ? photographOutside({ ...work, maps }, how) : photograph(work, how)); postMessage({ made: { info: made.info, blobs: made.blobs }, report: { ...made.report, ...pace } });
    } catch (error) { postMessage({ bad: String(error?.stack ?? error) }); }
  };
  const how = { late: () => false, onKept: (info, blob) => postMessage({ kept: { info, blob } }), onStep: (done) => postMessage({ done }) };
}

// The photographs of the outside: the house with its roof (or the building) seen from close by, the same street without it,
// and the street from farther up. Each one also says how far everything in it is, so the panel can really move between them.
import * as T from "three";
import { WebGLPathTracer } from "three-gpu-pathtracer/src/index.js";
import { carFiles } from "../src/plan3d/carshape";
import { cameraAt, FLOOR, GROUND, route, SHAPE } from "../src/plan3d/render/route";
import { indoors } from "../src/plan3d/world/building";
import { Desk } from "../src/plan3d/world/geo";
import { useKit } from "./kit.js";
import { free, load } from "./lean.js";
import { bring, outside } from "./outside.js";
import { planScene } from "./scene.js";
import { calm, dome, faces, flip, paint, picture, stand, trace, washer } from "./tools.js";

/** Goes up when the street comes out different for the same house. */
export const OUTSIDE = 2;
const PIXELS = 1_950_000, SAMPLES = { sky: 21, sun: 16, dusk: 16, inside: 19, street: 34 }, FAR = 6;

/** The size of the building over all its floors, and the ground that is ours. */
export function blockOf(house, { flat, others = [] }) {
  const of = (one, grow = 1, all = false) => { const l = indoors(one), r = all || !l.length ? one.rooms : l; return r.flatMap((q) => q.floor.map((b) => [b.x * grow, b.z * grow, (b.x + b.w) * grow, (b.z + b.d) * grow])); }; const around = (l) => [Math.min(...l.map((b) => b[0])), Math.min(...l.map((b) => b[1])), Math.max(...l.map((b) => b[2])), Math.max(...l.map((b) => b[3]))];
  const more = flat ? [] : others.map((o) => [o, house.cell.x / o.house.cell.x]), [x0, z0, x1, z1] = around([...of(house), ...more.flatMap(([o, k]) => of(o.house, k))]), all = around([...of(house, 1, true), ...more.flatMap(([o, k]) => of(o.house, k, true))]);
  const least = flat ? -flat.mine : Math.min(0, ...others.map((o) => o.at)), most = flat ? flat.floors - flat.mine : Math.max(0, ...others.map((o) => o.at)), pad = flat ? 1 : 0.6;
  return { x: (x0 + x1) / 2, z: (z0 + z1) / 2, w: x1 - x0 + 0.3, d: z1 - z0 + 0.3, drop: -least * FLOOR, top: (most + 1) * FLOOR, lot: { x0: all[0] - pad, x1: all[2] + pad, z0: all[1] - pad, z1: all[3] + (flat ? 3.4 : pad) } };
}

/** How far each point is, in 16 bits (1 / metres), each one told by what its neighbours foresee, and squeezed. */
async function depthOf(renderer, scene, camera, W, H) {
  const t = new T.WebGLRenderTarget(W, H, { type: T.FloatType, minFilter: T.NearestFilter, magFilter: T.NearestFilter }), shown = new Map(); scene.traverse((o) => { if (!o.isMesh) return; shown.set(o, o.visible); if (o.userData.soft || o.material.transmission > 0) o.visible = false; if (o.userData.depth) o.visible = true; });
  const env = scene.background; scene.background = null; scene.overrideMaterial = new T.ShaderMaterial({ side: T.DoubleSide, vertexShader: "varying float z;void main(){vec4 v=modelViewMatrix*vec4(position,1.);z=-v.z;gl_Position=projectionMatrix*v;}", fragmentShader: "varying float z;void main(){gl_FragColor=vec4(z,0.,0.,1.);}" });
  const d = new Float32Array(W * H * 4); renderer.setRenderTarget(t); renderer.setClearColor(0, 0); renderer.clear(); await paint(renderer, scene, camera); renderer.readRenderTargetPixels(t, 0, 0, W, H, d); renderer.setRenderTarget(null); scene.overrideMaterial.dispose(); scene.overrideMaterial = null; scene.background = env; for (const [o, v] of shown) o.visible = v; t.dispose();
  let near = 1e9, far = 0; for (let i = 0; i < d.length; i += 4) if (d[i] > 0) { near = Math.min(near, d[i]); far = Math.max(far, d[i]); } if (!far) { near = 1; far = 2; } const low = 1 / far, k = 65533 / Math.max(1e-9, 1 / near - low), n = W * H, q = new Uint16Array(n), out = new Uint8Array(n * 2);
  for (let i = 0; i < n; i += 1) q[i] = d[i * 4] > 0 ? 1 + Math.round((1 / d[i * 4] - low) * k) : 0;
  for (let y = 0, i = 0; y < H; y += 1) for (let x = 0; x < W; x += 1, i += 1) { const a = x ? q[i - 1] : 0, b = y ? q[i - W] : 0, c = x && y ? q[i - W - 1] : 0, r = (q[i] - (x && y ? a + b - c : a + b)) & 65535, z = r & 32768 ? ((65535 - r) << 1) | 1 : r << 1; out[i] = z & 255; out[n + i] = (z >> 8) & 255; }
  const blob = await new Response(new Blob([out]).stream().pipeThrough(new CompressionStream("gzip"))).blob(); return { blob: new Blob([blob], { type: "application/gzip" }), low, step: 1 / k };
}

/**
 * Photographs the outside from one side. `place`: { lat, lon, flat, others, solar }; `maps` brings the maps.
 * It answers like `photograph` (null when nobody waits any more), with all pictures in one file.
 */
export async function photographOutside({ cars, house, inside, kit, lamps, maps, pixels = PIXELS, place, samples = 1, side }, { had = [], late, onKept = () => undefined, onStep }) {
  useKit(kit); Object.assign(carFiles, cars); const desk = new Desk(maps), wash = [];
  const canvas = document.createElement("canvas"); let lost = false; canvas.addEventListener("webglcontextlost", (e) => { e.preventDefault(); lost = true; });
  const renderer = new T.WebGLRenderer({ canvas, antialias: false, powerPreference: "high-performance" }); renderer.setPixelRatio(1); let tracer = null; const scenes = [];
  const stop = () => { if (lost) throw new Error("context lost"); return late(); };
  try {
    onStep(0.002); const map = await bring(desk, place); if (stop()) return null;
    const block = blockOf(house, place), layers = [], blobs = [], shots = {}; const keep = (info, blob) => { layers.push({ rect: [0, 0, 1, 1], ground: 0, top: 1, ...info, long: blob.size, type: blob.type }); blobs.push(blob); onKept(layers[layers.length - 1], blob); }; const old = (name) => had.find((one) => one.info.name === name), again = (name) => { const one = old(name); if (one) { layers.push(one.info); blobs.push(one.blob); } return Boolean(one); };

    /* the open house again, only to know how far everything in its picture is */
    const open = await planScene({ house, lamps, raised: Boolean(place.flat) || block.drop > 0 }, side); scenes.push(open.scene); const seen = stand(open, inside); open.scene.updateMatrixWorld(true);
    // Over other floors there is no ground around the open one.
    if (block.drop > 0) open.ground.removeFromParent();
    { const { blob, low, step } = await depthOf(renderer, open.scene, seen.camera, seen.W, seen.H); if (!again("open.far")) keep({ name: "open.far" }, blob); shots.open = { w: seen.W, h: seen.H, low, step, matrix: seen.matrix }; } open.scene.traverse((o) => o.geometry?.dispose()); if (stop()) return null; onStep(0.01);

    const way = route(seen.matrix, block), W = Math.round(Math.sqrt(pixels * SHAPE) / 8) * 8, H = Math.round(W / SHAPE / 8) * 8, cameras = { roof: cameraAt(way.pose(1), W / H), street: cameraAt(way.pose(2), W / H) };
    // An apartment looks down past its own floors: what is around them is seen from where it is looked at. A house keeps the angle of its roof.
    cameras.empty = block.drop ? cameraAt(way.pose(0), W / H, 38) : cameras.roof;
    const made = await outside({ house, lamps, map, place }, { block, side, views: Object.values(cameras) }), { scene } = made; scenes.push(scene); if (stop()) return null; renderer.setSize(W, H, false); calm(scene); onStep(0.02);
    const sun = new T.SpotLight("#ffe6c6", 0, 0, 1.1, 0.05, 2); sun.radius = 0.55 * FAR; sun.target.position.set(block.x, 0, block.z); scene.add(sun, sun.target); const sky = dome();
    tracer = new WebGLPathTracer(renderer); Object.assign(tracer, { bounces: 5, transmissiveBounces: 4, dynamicLowRes: false, renderDelay: 0, fadeDuration: 0, minSamples: 0, filterGlossyFactor: 0.4, synchronizeRenderSize: false, renderToCanvas: false, rasterizeScene: false }); tracer._pathTracer.setSize(W, H);
    const plan = [["roof", 1], ["street", 1], ["empty", 0.62]], whole = plan.reduce((n, [, k]) => n + k, 0) * Object.values(SAMPLES).reduce((a, b) => a + b, 0); let done = 0, loaded = false;
    for (const [shot, share] of plan) {
      const camera = cameras[shot], matrix = new T.Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse).toArray(); if (shot === "empty") { made.home.removeFromParent(); made.above.removeFromParent(); }
      { scene.environment = scene.background = null; const { blob, low, step } = await depthOf(renderer, scene, camera, W, H); if (!again(`${shot}.far`)) keep({ name: `${shot}.far` }, blob); shots[shot] = { w: W, h: H, low, step, matrix }; }
      // What was finished before the card gave up stays: a view with all its pictures isn't made again.
      const lights = Object.keys(SAMPLES).filter((name) => (name !== "inside" && name !== "street") || made.lights[name].length); if (lights.every((name) => old(`${shot}.${name}`))) { for (const name of lights) again(`${shot}.${name}`); done += share * Object.values(SAMPLES).reduce((a, b) => a + b, 0); onStep(0.02 + 0.97 * (done / whole)); continue; }
      const one = washer(); wash.push(one); { const got = await faces(renderer, scene, camera, W, H, stop); if (!got) return null; one.surfaces(got.albedo, got.normal); if (one.apart) free(got.albedo, got.normal); }
      // Drawn the ordinary way for the last time in a while: the card needs the room for the tracer.
      scene.traverse((o) => o.geometry?.dispose());
      // What only says how far things are isn't for the tracer.
      const aside = []; scene.traverse((o) => { if (o.userData.depth) aside.push([o, o.parent]); }); for (const [o] of aside) o.removeFromParent(); scene.environment = scene.background = sky;
      if (shot !== "street" || !loaded) { loaded = true; if (!(await load(tracer, renderer, scene, camera, stop))) return null; if (shot === "empty") scene.traverse((o) => { for (const one of Object.values(o.geometry?.attributes ?? {})) free(one.array); }); }
      const there = new Set(); scene.traverse((o) => { there.add(o); if (o.material) there.add(o.material); });
      for (const [name, count] of Object.entries(SAMPLES)) {
        const lit = name === "inside" || name === "street" ? made.lights[name].filter(([m]) => there.has(m)) : []; const n = Math.max(1, Math.round(count * samples * share)); if ((name === "inside" || name === "street") && !lit.length) { done += count * share; continue; }
        if (again(`${shot}.${name}`)) { done += count * share; onStep(0.02 + 0.97 * (done / whole)); continue; }
        scene.environmentIntensity = scene.backgroundIntensity = name === "sky" ? 1 : 0; const { x, z } = sun.target.position, at = name === "dusk" ? [-38, 14, -9] : [-24, 31, -20]; sun.position.set(x + at[0] * FAR, at[1] * FAR, z + at[2] * FAR); sun.color.set(name === "dusk" ? "#ff9d57" : "#ffe6c6"); sun.updateMatrixWorld(); sun.target.updateMatrixWorld(); sun.intensity = name === "sun" || name === "dusk" ? 17000 * FAR * FAR : 0;
        for (const [k, l] of Object.entries(made.lights)) for (const [m, power] of l) m[m.isLight ? "intensity" : "emissiveIntensity"] = k === name ? power : 0; scene.traverse((o) => { if (o.isLight) o.visible = o.intensity > 0; });
        tracer.setCamera(camera); tracer.updateLights(); tracer.updateEnvironment(); tracer.updateMaterials();
        if (!(await trace(tracer, renderer, W, H, n, stop, (part) => onStep(0.02 + 0.97 * ((done + count * share * part) / whole))))) return null;
        done += count * share; const d = new Float32Array(W * H * 4); renderer.readRenderTargetPixels(tracer.target, 0, 0, W, H, d); if (stop()) return null; const { out, top } = await one.clean({ crest: 2.6, src: flip(d, W, H), rect: [0, 0, W, H], full: [W, H] }); if (stop()) return null; keep({ name: `${shot}.${name}`, top }, await picture(out, W, H, 0.9));
      }
      one.close(); for (const [o, parent] of aside) parent.add(o);
    }
    onStep(1); return { info: { w: W, h: H, matrix: seen.matrix, side, az: way.az, drawn: OUTSIDE, layers, block, green: made.green, ground: GROUND - block.drop, shell: made.shell, shots, spots: made.spots, windows: made.windows }, blobs, report: made.facts };
  } finally {
    desk.gone = true; for (const one of wash) one.close(); try { tracer?.dispose(); } catch { /* half made */ }
    for (const scene of scenes) scene.traverse((o) => { o.geometry?.dispose(); if (o.material) { for (const v of Object.values(o.material)) if (v?.isTexture) v.dispose(); o.material.dispose(); } }); renderer.dispose(); renderer.forceContextLoss();
  }
}

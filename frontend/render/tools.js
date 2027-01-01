// What the photographs of the inside and of the outside share.
import * as T from "three";
import { clean } from "./clean.js";

export const PIXELS = 2_500_000;
const POL = 0.68, FOV = 27;

/** The light of a clear sky, brighter toward the horizon and on one side. */
export function dome() { const w = 512, h = 256, d = new Float32Array(w * h * 4); for (let y = 0; y < h; y += 1) for (let x = 0; x < w; x += 1) { const el = 0.5 - (y + 0.5) / h, up = Math.max(0, el * 2), i = ((h - 1 - y) * w + x) * 4, k = el < 0 ? 0 : Math.pow(1 - up, 3), c = el < 0 ? [0.32, 0.3, 0.28] : [0.62 + 0.5 * k, 0.8 + 0.3 * k, 1.12 - 0.05 * k], a = Math.abs(x / w - 0.5) * 2, soft = Math.exp(-((a / 0.25) ** 2) - (((up - 0.5) / 0.2) ** 2)) * 1.6; for (let j = 0; j < 3; j += 1) d[i + j] = c[j] + soft; d[i + 3] = 1; } const t = new T.DataTexture(d, w, h, T.RGBAFormat, T.FloatType); t.mapping = T.EquirectangularReflectionMapping; t.minFilter = t.magFilter = T.LinearFilter; t.wrapS = T.RepeatWrapping; t.needsUpdate = true; return t; }

export const flip = (d, w, h) => { const o = new Float32Array(d.length); for (let y = 0; y < h; y += 1) o.set(d.subarray((h - 1 - y) * w * 4, (h - y) * w * 4), y * w * 4); return o; };
const away = typeof window === "undefined";
export const rest = (ms) => new Promise((done) => setTimeout(done, ms));
/** The next turn of the page; goes on (slower) in a tab nobody is looking at. */
export const turn = () => (away || document.hidden ? rest(0) : new Promise((done) => requestAnimationFrame(() => done())));

/** How long one piece of work may hold the graphics card (ms), and how much of that time it rests afterwards. */
let HOLD = 60, REST = 0.3;
/** Each time the card gave up, the next try asks less of it at once. */
export const gently = (times) => { const more = Math.min(3, Math.max(0, times - 1)); HOLD = 60 - more * 5; REST = 0.3 + more * 0.12; };
let side = 128;
/**
 * Follows the light until each point has `count` samples. The card draws the whole screen too, and does one thing at a
 * time: it gets tiles it finishes in a blink, and some air between them. (Under 128 points
 * a tile takes as long as a larger one: most of it is the way there and back.)
 */
export async function trace(tracer, renderer, W, H, count, stop, onStep) {
  side = Math.min(side, 128); const px = new Float32Array(4), size = () => tracer.tiles.set(Math.max(1, Math.ceil(W / side)), Math.max(1, Math.ceil(H / side))); size(); tracer.reset();
  tracer.renderSample(); while (tracer.isCompiling) { await rest(40); if (stop()) return false; }
  let worst = 0, second = 0, seen = Math.floor(tracer.samples), busy = 0;
  while (tracer.samples < count) {
    const began = performance.now(); tracer.renderSample(); renderer.readRenderTargetPixels(tracer.target, 0, 0, 1, 1, px); const took = performance.now() - began; if (took > worst) { second = worst; worst = took; } else if (took > second) second = took; busy += took;
    onStep(Math.min(1, tracer.samples / count)); await rest(Math.max(1, took * REST)); if (stop()) return false;
    // The first round tells how heavy the picture is; the tiles follow.
    if (Math.floor(tracer.samples + 1e-6) > seen) { seen = Math.floor(tracer.samples + 1e-6); side = Math.round(Math.min(512, Math.max(64, side * Math.min(2.5, Math.max(0.3, Math.sqrt(HOLD / (second || worst))))))); size(); pace.worst = Math.max(pace.worst, worst); worst = second = 0; }
  }
  pace.busy += busy; return true;
}
export const pace = { busy: 0, worst: 0 };

export function washer() {
  let worker = null, at = 0; const waiting = new Map();
  try {
    const url = URL.createObjectURL(new Blob([`const clean=${clean.toString()};let base;onmessage=(e)=>{const{id,job,surfaces}=e.data;if(surfaces){base=surfaces;return}try{const r=clean({...job,...base});postMessage({id,r},[r.out.buffer])}catch(x){postMessage({id,bad:String(x)})}}`], { type: "text/javascript" }));
    worker = new Worker(url); URL.revokeObjectURL(url);
    worker.onmessage = ({ data }) => { const one = waiting.get(data.id); waiting.delete(data.id); if (data.bad) one.fail(new Error(data.bad)); else one.done(data.r); };
    worker.onerror = (e) => { for (const one of waiting.values()) one.fail(new Error(e.message || "worker")); waiting.clear(); };
  } catch { /* cleaned on the page itself */ }
  let base;
  return {
    apart: Boolean(worker), surfaces(albedo, normal) { base = { albedo, normal }; worker?.postMessage({ surfaces: base }); },
    clean: (job) => (worker ? new Promise((done, fail) => { at += 1; waiting.set(at, { done, fail }); worker.postMessage({ id: at, job }, [job.src.buffer]); }) : Promise.resolve(clean({ ...job, ...base }))),
    close: () => worker?.terminate(),
  };
}

/** WebP where the browser can write it (Safari can't), JPEG otherwise. */
export async function picture(out, w, h, quality) {
  const canvas = document.createElement("canvas"); canvas.width = w; canvas.height = h;
  canvas.getContext("2d").putImageData(new ImageData(out, w, h), 0, 0);
  const as = (type, q) => (canvas.convertToBlob ? canvas.convertToBlob({ type, quality: q }) : new Promise((done) => canvas.toBlob(done, type, q)));
  let blob = await as("image/webp", quality); if (!blob || blob.type !== "image/webp") blob = await as("image/jpeg", quality);
  canvas.width = canvas.height = 0;
  if (!blob) throw new Error("no picture");
  return blob;
}

/** Clear coats cost the tracer more than they show: what they do is told by how smooth the paint is. */
export function calm(scene) {
  scene.traverse((o) => { const m = o.material; if (!m || m.ready) return; m.ready = true; if (m.clearcoat > 0) { if (m.clearcoat > 0.5) m.roughness = Math.min(m.roughness, m.metalness > 0 ? 0.16 : 0.1); m.clearcoat = 0; } m.roughness = Math.max(0.05, m.roughness); if (m.map?.image?.width === 64 && !m.userData.chosen) m.color.setScalar(1.9); });
}

/** Where the house is seen from: as far as it takes for all of it to be in the picture. */
export function stand({ az, bounds: b }, pixels = PIXELS) {
    let W = 1600, H = 1000; const camera = new T.PerspectiveCamera(FOV, W / H, 0.5, 150), a = az, c = new T.Vector3(b.x + b.w / 2, 0.4, b.z + b.d / 2), pts = []; let dist = 10;
    for (const x of [b.x, b.x + b.w]) for (const z of [b.z, b.z + b.d]) for (const y of [0, 2.15]) pts.push(new T.Vector3(x, y, z));
    const aim = () => { camera.aspect = W / H; camera.updateProjectionMatrix(); camera.position.set(c.x + dist * Math.sin(POL) * Math.sin(a), c.y + dist * Math.cos(POL), c.z + dist * Math.sin(POL) * Math.cos(a)); camera.lookAt(c); camera.updateMatrixWorld(); };
    const span = () => { const p = pts.map((q) => q.clone().project(camera)); return [Math.min(...p.map((q) => q.x)), Math.max(...p.map((q) => q.x)), Math.min(...p.map((q) => q.y)), Math.max(...p.map((q) => q.y))]; };
    for (let i = 0; i < 60; i += 1) {
      aim(); const [x0, x1, y0, y1] = span();
      // The picture takes the shape of the house, with room for its shadow.
      if (i === 20) { const shape = Math.min(2, Math.max(0.7, ((x1 - x0) * W) / ((y1 - y0) * H))); W = Math.round(Math.sqrt(pixels * shape) / 8) * 8; H = Math.round(W / shape / 8) * 8; aim(); continue; }
      const big = Math.max((x1 - x0) / 2 / 0.9, (y1 - y0) / 2 / 0.9); dist *= 1 + (big - 1) * 0.6; const right = new T.Vector3().setFromMatrixColumn(camera.matrixWorld, 0), up = new T.Vector3().setFromMatrixColumn(camera.matrixWorld, 1), k = dist * Math.tan((FOV * Math.PI) / 360) * 0.5; c.addScaledVector(right, ((x0 + x1) / 2) * k * (W / H)).addScaledVector(up, ((y0 + y1) / 2) * k);
    }
    aim(); return { camera, H, W, matrix: new T.Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse).toArray() };
}

/** Draws the scene in parts, with air between them: a street of trees in one go would hold the card for half a second. */
const PART = 600_000;
export async function paint(renderer, scene, camera, stop = () => false) {
  const parts = [], all = [], px = new Float32Array(4), auto = renderer.autoClear; let room = 0;
  scene.traverseVisible((o) => {
    if (!o.isMesh) return; const { index, attributes, drawRange: r } = o.geometry, long = Math.min(r.count, (index ?? attributes.position).count), times = o.isInstancedMesh ? o.count : 1, step = Math.max(3, Math.floor(PART / times) * 3); all.push([o, o.layers.mask, r.start, r.count]);
    // One with groups of its own is drawn whole.
    if (Array.isArray(o.material)) { parts.push([[o, r.start, r.count, r.start, r.count]]); room = 0; return; }
    for (let at = 0; at < long; at += step) { const n = Math.min(step, long - at), tris = (n / 3) * times; if (!parts.length || tris > room) { parts.push([]); room = PART; } parts[parts.length - 1].push([o, r.start + at, n, r.start, r.count]); room -= tris; }
  });
  const target = renderer.getRenderTarget(); let going = true; renderer.autoClear = false; for (const [o] of all) o.layers.mask = 0;
  try {
    for (const part of parts) {
      const began = performance.now(); for (const [o, start, count] of part) { o.layers.mask = 1; o.geometry.setDrawRange(start, count); }
      renderer.render(scene, camera); if (target) renderer.readRenderTargetPixels(target, 0, 0, 1, 1, px);
      for (const [o, , , start, count] of part) { o.layers.mask = 0; o.geometry.setDrawRange(start, count); } const took = performance.now() - began; await rest(Math.max(1, took * REST)); if (stop()) { going = false; break; }
    }
  } finally { renderer.autoClear = auto; for (const [o, mask, start, count] of all) { o.layers.mask = mask; o.geometry.setDrawRange(start, count); } }
  return going;
}

/** What the surfaces are: drawn the ordinary way, many times with a shift of less than a pixel. */
export async function faces(renderer, scene, camera, W, H, stop, ground = null) {
      const kept = new Map(), hidden = [], plain = new Map(), N = 16; scene.traverse((o) => { if (!o.isMesh) return; kept.set(o, o.material); if (o.material.transmission > 0) { o.visible = false; hidden.push(o); } });
      const kinds = ground ? ["albedo", "normal", "ground"] : ["albedo", "normal"], facing = new T.ShaderMaterial({ side: T.DoubleSide, vertexShader: "varying vec3 n;void main(){n=mat3(modelMatrix)*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}", fragmentShader: "varying vec3 n;void main(){gl_FragColor=vec4(normalize(n),1.);}" }), white = new T.MeshBasicMaterial({ color: "#ffffff" }), black = new T.MeshBasicMaterial({ color: "#000000", side: T.DoubleSide });
      const t = new T.WebGLRenderTarget(W, H, { type: T.FloatType, minFilter: T.NearestFilter, magFilter: T.NearestFilter }), got = {};
      for (const kind of kinds) {
        for (const [o, m] of kept) { if (kind === "normal") { o.material = facing; continue; } if (kind === "ground") { o.material = o === ground ? white : black; continue; } if (!plain.has(m)) { if (m.map) m.map.anisotropy = 8; plain.set(m, new T.MeshBasicMaterial({ color: m.color, map: m.map, vertexColors: m.vertexColors, side: m.side, alphaTest: m.alphaTest, toneMapped: false })); } o.material = plain.get(m); }
        // Glass stands in front of the ground too.
        for (const o of hidden) o.visible = kind === "ground";
        const sum = new Float32Array(W * H * 4), d = new Float32Array(W * H * 4);
        for (let i = 0; i < N; i += 1) { const hx = [1 / 2, 1 / 4, 3 / 4, 1 / 8, 5 / 8, 3 / 8, 7 / 8, 1 / 16, 9 / 16, 5 / 16, 13 / 16, 3 / 16, 11 / 16, 7 / 16, 15 / 16, 1 / 32][i]; camera.setViewOffset(W, H, hx - 0.5, (i + 0.5) / N - 0.5, W, H); renderer.setRenderTarget(t); renderer.setClearColor(0, 0); renderer.clear(); if (!(await paint(renderer, scene, camera, stop))) return null; renderer.readRenderTargetPixels(t, 0, 0, W, H, d); for (let j = 0; j < d.length; j += 1) sum[j] += d[j] / N; if (i % 4 === 3) { await turn(); if (stop()) return null; } }
        got[kind] = flip(sum, W, H);
      }
      renderer.setRenderTarget(null); camera.clearViewOffset(); for (const [o, m] of kept) o.material = m; for (const o of hidden) o.visible = true; t.dispose();
  return got;
}

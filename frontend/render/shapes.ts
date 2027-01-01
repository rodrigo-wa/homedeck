// The panel's furniture shapes, for the render: the same calls, with finer geometry, and each shape remembers what it is.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
export const TONES = { light: "#c9c4dc", body: "#a19bc0", mid: "#807a9f", dark: "#504a70", deep: "#2c2748", soft: "#e4e0ee", leaf: "#7c93a0", water: "#6f9fc4" };
export type Tone = keyof typeof TONES; export type Shape = THREE.BufferGeometry; export type Build = (p: { w?: number; d?: number }) => Shape[];
/** Every shape made since it was emptied; `soft`: the piece in hand is upholstered. */
export const made: { list: Shape[]; soft: boolean } = { list: [], soft: false };
let facts: Record<string, unknown> | null = null;
export function tint(geometry: THREE.BufferGeometry, tone: Tone, x: number, y: number, z: number): Shape {
  const flat = geometry.index ? geometry.toNonIndexed() : geometry; const color = new THREE.Color(TONES[tone]); const count = flat.attributes.position.count; const colors = new Float32Array(count * 3);
  for (let i = 0; i < count; i += 1) color.toArray(colors, i * 3);
  flat.setAttribute("color", new THREE.BufferAttribute(colors, 3)); flat.deleteAttribute("uv"); flat.translate(x, y, z);
  flat.computeBoundingBox(); const s = flat.boundingBox!.getSize(new THREE.Vector3());
  flat.userData = { tone, form: "other", w: s.x, h: s.y, d: s.z, ...facts }; facts = null; made.list.push(flat); return flat;
}
const as = <T,>(f: Record<string, unknown>, make: () => T): T => { facts = f; return make(); };
const hash = (...n: number[]) => { const v = Math.sin(n.reduce((a, b, i) => a + b * (12.9898 + i * 41.3), 0)) * 43758.5453; return v - Math.floor(v); };
/** Upholstery: a rounded box that swells, with the small unevenness of cloth. */
function cushion(w: number, h: number, d: number, r: number) {
  const n = (v: number) => Math.min(34, Math.max(5, Math.round(v / 0.035))); const g = new THREE.BoxGeometry(w, h, d, n(w), n(h), n(d)); const p = g.attributes.position; const v = new THREE.Vector3(), q = new THREE.Vector3(); const R = Math.min(r, w / 2.05, h / 2.05, d / 2.05); const k = [w / 2 - R, h / 2 - R, d / 2 - R]; const o = hash(w, h, d) * 6;
  const thin = Math.min(w, h, d); const puff = Math.min(0.045, thin * 0.22);
  for (let i = 0; i < p.count; i += 1) {
    v.fromBufferAttribute(p, i); q.set(THREE.MathUtils.clamp(v.x, -k[0], k[0]), THREE.MathUtils.clamp(v.y, -k[1], k[1]), THREE.MathUtils.clamp(v.z, -k[2], k[2])); v.sub(q); if (v.lengthSq()) v.setLength(R); v.add(q);
    const a = Math.cos((v.x / w) * Math.PI), b = Math.cos((v.y / h) * Math.PI), c = Math.cos((v.z / d) * Math.PI); const wave = 0.0035 * Math.sin(v.x * 19 + o) * Math.sin(v.z * 16 + o * 2 + v.y * 9);
    if (thin === h) v.y += Math.sign(v.y) * (puff * Math.max(0, a * c) + wave) * Math.min(1, Math.abs(v.y) / (h / 2)); else if (thin === d) v.z += Math.sign(v.z) * (puff * Math.max(0, a * b) + wave) * Math.min(1, Math.abs(v.z) / (d / 2)); else v.x += Math.sign(v.x) * (puff * Math.max(0, b * c) + wave) * Math.min(1, Math.abs(v.x) / (w / 2));
    p.setXYZ(i, v.x, v.y, v.z);
  }
  // Soft normals across the edges of the six faces.
  g.computeVertexNormals(); const N = g.attributes.normal; const sum = new Map<string, THREE.Vector3>(); const key = (i: number) => `${p.getX(i).toFixed(4)},${p.getY(i).toFixed(4)},${p.getZ(i).toFixed(4)}`;
  for (let i = 0; i < p.count; i += 1) { const id = key(i); const s = sum.get(id) ?? new THREE.Vector3(); s.add(new THREE.Vector3().fromBufferAttribute(N, i)); sum.set(id, s); }
  for (let i = 0; i < p.count; i += 1) { const s = sum.get(key(i))!.clone().normalize(); N.setXYZ(i, s.x, s.y, s.z); }
  return g;
}
export const box = (w: number, h: number, d: number, x: number, y: number, z: number, tone: Tone = "body", r = 0.03): Shape => {
  const padded = made.soft && r >= 0.045 && Math.min(w, h, d) > 0.05; const R = Math.min(r, w / 2.1, h / 2.1, d / 2.1);
  return as({ form: "box", w, h, d, r, padded }, () => tint(padded ? cushion(w, h, d, r) : new RoundedBoxGeometry(w, h, d, R > 0.02 ? 5 : 2, made.soft ? R : Math.min(R, 0.02)), tone, x, y + h / 2, z));
};
export const bar = (w: number, h: number, d: number, x: number, y: number, z: number, tone: Tone = "body"): Shape => as({ form: "box", w, h, d, r: 0 }, () => tint(new RoundedBoxGeometry(w, h, d, 1, Math.min(0.003, w / 3, h / 3, d / 3)), tone, x, y + h / 2, z));
export const tube = (r: number, h: number, x: number, y: number, z: number, tone: Tone = "body", top = r): Shape => as({ form: "tube", r, h, top }, () => tint(new THREE.CylinderGeometry(top, r, h, 56), tone, x, y + h / 2, z));
export const ball = (r: number, x: number, y: number, z: number, tone: Tone, sx = 1, sy = 1, sz = 1): Shape => as({ form: "ball", r, x, y, z, sx, sy, sz }, () => tint(new THREE.SphereGeometry(r, 40, 26).scale(sx, sy, sz), tone, x, y, z));
export const legs = (w: number, d: number, h: number, tone: Tone = "dark"): Shape[] => [-1, 1].flatMap((sx) => [-1, 1].map((sz) => box(0.045, h, 0.045, sx * (w / 2 - 0.06), 0, sz * (d / 2 - 0.06), tone, 0.01)));
export const disc = (r: number, h: number, x: number, y: number, z: number, tone: Tone): Shape => as({ form: "disc" }, () => tint(new THREE.CylinderGeometry(r, r, h, 48).rotateX(Math.PI / 2), tone, x, y, z));
export const wheel = (r: number, h: number, x: number, y: number, z: number, tone: Tone = "deep"): Shape => as({ form: "disc" }, () => tint(new THREE.CylinderGeometry(r, r, h, 48).rotateZ(Math.PI / 2), tone, x, y, z));
export const ring = (r: number, thick: number, x: number, y: number, z: number, tone: Tone, face: "y" | "z" | "x" = "y"): Shape => { const shape = new THREE.TorusGeometry(r, thick, 14, 56); if (face === "y") shape.rotateX(Math.PI / 2); else if (face === "x") shape.rotateY(Math.PI / 2); return as({ form: "ring" }, () => tint(shape, tone, x, y, z)); };
export const rod = (a: [number, number, number], b: [number, number, number], r = 0.015, tone: Tone = "mid"): Shape => { const from = new THREE.Vector3(...a), to = new THREE.Vector3(...b), way = to.clone().sub(from); const shape = new THREE.CylinderGeometry(r, r, way.length(), 16).applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), way.clone().normalize())); const m = from.add(to).multiplyScalar(0.5); return as({ form: "rod" }, () => tint(shape, tone, m.x, m.y, m.z)); };
export const lean = (shape: Shape, back: number, at: [number, number, number], side = 0, turn = 0): Shape => { const k = Math.PI / 180; return shape.translate(-at[0], -at[1], -at[2]).rotateX(-back * k).rotateZ(side * k).rotateY(turn * k).translate(...at); };
export const row = <T,>(n: number, w: number, make: (x: number, step: number, i: number) => T): T[] => Array.from({ length: n }, (_, i) => make(-w / 2 + (w / n) * (i + 0.5), w / n, i));
export const both = <T,>(make: (side: 1 | -1) => T): T[] => [make(-1), make(1)];

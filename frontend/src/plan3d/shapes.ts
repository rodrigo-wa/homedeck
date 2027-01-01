import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

// What furniture is drawn with: a few soft shapes, each in one tone of the house. Sizes in metres; a piece
// stands on the floor at its origin, its front toward +z.

export const TONES = { light: "#c9c4dc", body: "#a19bc0", mid: "#807a9f", dark: "#504a70", deep: "#2c2748", soft: "#e4e0ee", leaf: "#7c93a0", water: "#6f9fc4" };
export type Tone = keyof typeof TONES;
export type Shape = THREE.BufferGeometry;
export type Build = (p: { w?: number; d?: number }) => Shape[];

/** `facts`: how it was drawn, which says what it is made of (choose.ts). */
export function tint(geometry: THREE.BufferGeometry, tone: Tone, x: number, y: number, z: number, facts?: Record<string, unknown>): Shape {
  const flat = geometry.index ? geometry.toNonIndexed() : geometry;
  const color = new THREE.Color(TONES[tone]);
  const count = flat.attributes.position.count;
  const colors = new Float32Array(count * 3);
  for (let i = 0; i < count; i += 1) color.toArray(colors, i * 3);
  flat.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  flat.deleteAttribute("uv");
  flat.computeBoundingBox();
  const { max, min } = flat.boundingBox!;
  flat.userData = { tone, form: "other", w: max.x - min.x, h: max.y - min.y, d: max.z - min.z, ...facts };
  flat.translate(x, y, z);
  return flat;
}
/** A box by its size, standing at height y. */
export const box = (w: number, h: number, d: number, x: number, y: number, z: number, tone: Tone = "body", r = 0.03): Shape =>
  tint(new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.1, h / 2.1, d / 2.1)), tone, x, y + h / 2, z, { form: "box", w, h, d, r });
/** The same with sharp edges, for thin and small things: far fewer triangles. */
export const bar = (w: number, h: number, d: number, x: number, y: number, z: number, tone: Tone = "body"): Shape =>
  tint(new THREE.BoxGeometry(w, h, d), tone, x, y + h / 2, z, { form: "box", w, h, d, r: 0 });
export const tube = (r: number, h: number, x: number, y: number, z: number, tone: Tone = "body", top = r): Shape =>
  tint(new THREE.CylinderGeometry(top, r, h, 28), tone, x, y + h / 2, z, { form: "tube" });
export const ball = (r: number, x: number, y: number, z: number, tone: Tone, sx = 1, sy = 1, sz = 1): Shape =>
  tint(new THREE.SphereGeometry(r, 24, 16).scale(sx, sy, sz), tone, x, y, z, { form: "ball" });
export const legs = (w: number, d: number, h: number, tone: Tone = "dark"): Shape[] =>
  [-1, 1].flatMap((sx) => [-1, 1].map((sz) => box(0.05, h, 0.05, sx * (w / 2 - 0.06), 0, sz * (d / 2 - 0.06), tone, 0.01)));
/** A disc seen from the front, its middle at x, y, z. */
export const disc = (r: number, h: number, x: number, y: number, z: number, tone: Tone): Shape =>
  tint(new THREE.CylinderGeometry(r, r, h, 28).rotateX(Math.PI / 2), tone, x, y, z, { form: "disc" });
/** A wheel seen from the side, its middle at x, y, z. */
export const wheel = (r: number, h: number, x: number, y: number, z: number, tone: Tone = "deep"): Shape =>
  tint(new THREE.CylinderGeometry(r, r, h, 24).rotateZ(Math.PI / 2), tone, x, y, z, { form: "disc" });
/** A ring: lying down, or upright facing the front ("z") or the side ("x"). */
export const ring = (r: number, thick: number, x: number, y: number, z: number, tone: Tone, face: "y" | "z" | "x" = "y"): Shape => {
  const shape = new THREE.TorusGeometry(r, thick, 8, 28);
  if (face === "y") shape.rotateX(Math.PI / 2); else if (face === "x") shape.rotateY(Math.PI / 2);
  return tint(shape, tone, x, y, z, { form: "ring" });
};
/** A straight rod between two points. */
export const rod = (a: [number, number, number], b: [number, number, number], r = 0.015, tone: Tone = "mid"): Shape => {
  const from = new THREE.Vector3(...a); const to = new THREE.Vector3(...b);
  const way = to.clone().sub(from);
  const shape = new THREE.CylinderGeometry(r, r, way.length(), 10).applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), way.clone().normalize()));
  const middle = from.add(to).multiplyScalar(0.5);
  return tint(shape, tone, middle.x, middle.y, middle.z, { form: "rod" });
};
/** Leans a shape back (degrees, around the x axis) or sideways (around z) about a point. */
export const lean = (shape: Shape, back: number, at: [number, number, number], side = 0, turn = 0): Shape => {
  const k = Math.PI / 180;
  return shape.translate(-at[0], -at[1], -at[2]).rotateX(-back * k).rotateZ(side * k).rotateY(turn * k).translate(...at);
};
/** `n` things side by side over a width: the middle of each and its width. */
export const row = <T>(n: number, w: number, make: (x: number, step: number, i: number) => T): T[] => Array.from({ length: n }, (_, i) => make(-w / 2 + (w / n) * (i + 0.5), w / n, i));
export const both = <T>(make: (side: 1 | -1) => T): T[] => [make(-1), make(1)];

import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import type { WallLook } from "./types";
import { seeded } from "./world/mass";

// Railings, fences and hedges: what stands where a wall would. Each stretch is one or two meshes, one metre
// tall (the scene stretches them to their height), its length along x and its middle at the origin.

export type Stuff = "metal" | "light" | "wood" | "glass" | "wire" | "green";
/** One can see through these: they never need to come down to open the view. */
export const AIRY = new Set<WallLook>(["bars", "rails", "glass", "wire"]);
/** How thick the rail over each one is; the others have none. */
export const RAIL: Partial<Record<WallLook, number>> = { bars: 0.055, rails: 0.055, glass: 0.05 };

const box = (w: number, h: number, d: number, x: number, y: number, z = 0) => new THREE.BoxGeometry(w, h, d).translate(x, y + h / 2, z);
/** `n` things over a length, each at its middle. */
const over = <T,>(long: number, each: number, make: (x: number, step: number) => T): T[] => { const n = Math.max(1, Math.round(long / each)); return Array.from({ length: n }, (_, i) => make(-long / 2 + (long / n) * (i + 0.5), long / n)); };
/** Posts from end to end. */
const posts = (long: number, each: number, w: number, d = w, h = 1) => { const n = Math.max(1, Math.round(long / each)); return Array.from({ length: n + 1 }, (_, i) => box(w, h, d, -long / 2 + w / 2 + ((long - w) * i) / n, 0)); };

/** `high`: the height it will have, so that what lies across keeps its own thickness. */
export function fence(look: WallLook, long: number, high: number): Array<{ shape: THREE.BufferGeometry; stuff: Stuff }> {
  const t = (size: number) => size / high;
  const one = (stuff: Stuff, shapes: THREE.BufferGeometry[]) => { const shape = mergeGeometries(shapes.map((item) => (item.index ? item.toNonIndexed() : item))); shapes.forEach((item) => item.dispose()); return { shape, stuff }; };
  switch (look) {
    case "bars": return [one("metal", [...posts(long, 1.6, 0.055), box(long, t(0.035), 0.035, 0, t(0.07)), ...over(long, 0.14, (x) => box(0.022, 1 - t(0.07), 0.022, x, t(0.07)))])];
    case "rails": { const n = Math.max(2, Math.round(high / 0.17)); return [one("metal", [...posts(long, 1.4, 0.055), ...Array.from({ length: n }, (_, i) => box(long, t(0.026), 0.026, 0, (i + 0.55) / n - t(0.013)))])]; }
    case "picket": {
      const pale = (x: number, step: number) => {
        const w = step * 0.64; const tip = Math.max(0.7, 1 - t(0.07)); const top = new THREE.Shape([[-w / 2, 0], [w / 2, 0], [w / 2, tip], [0, 1], [-w / 2, tip]].map(([a, b]) => new THREE.Vector2(a, b)));
        return new THREE.ExtrudeGeometry(top, { depth: 0.03, bevelEnabled: false }).translate(x, 0, 0.012);
      };
      return [one("light", [...over(long, 0.17, pale), ...[0.2, 0.68].map((y) => box(long, t(0.06), 0.03, 0, y, -0.005))])];
    }
    case "boards": { const n = Math.max(2, Math.round(high / 0.15)); return [one("wood", [...posts(long, 1.8, 0.07, 0.05), ...Array.from({ length: n }, (_, i) => box(long, 0.8 / n, 0.03, 0, (i + 0.16) / n, 0.03))])]; }
    case "glass": return [one("metal", posts(long, 1.5, 0.045)), one("glass", over(long, 1.5, (x, step) => box(step - 0.1, 1 - t(0.1), 0.02, x, t(0.06))))];
    case "wire": {
      const net = new THREE.PlaneGeometry(long, 1).translate(0, 0.5, 0); const uv = net.attributes.uv;
      for (let i = 0; i < uv.count; i += 1) uv.setXY(i, (uv.getX(i) * long) / 0.42, (uv.getY(i) * high) / 0.42);
      return [one("metal", [...posts(long, 1.9, 0.05), box(long, t(0.028), 0.028, 0, 1 - t(0.028)), box(long, t(0.02), 0.02, 0, t(0.03))]), { shape: net, stuff: "wire" }];
    }
    case "hedge": {
      const rnd = seeded(Math.round(long * 100) + 7);
      const leaves = over(long, 0.2, (x, step) => [0.3, 0.72].map((y) => new THREE.IcosahedronGeometry(1, 1).scale(step * 0.8, 0.27 + rnd() * 0.03, 0.17 + rnd() * 0.04).rotateY(rnd() * 0.5).translate(x + (rnd() - 0.5) * 0.06, y + (rnd() - 0.5) * 0.05, (rnd() - 0.5) * 0.05))).flat();
      return [one("green", [box(long, 0.86, 0.26, 0, 0).toNonIndexed(), ...leaves])];
    }
    default: return [];
  }
}

/** The mesh of a wire fence, to be repeated. */
export function net(): THREE.CanvasTexture {
  const draw = document.createElement("canvas"); draw.width = draw.height = 128;
  const ctx = draw.getContext("2d")!;
  ctx.fillStyle = "#000"; ctx.fillRect(0, 0, 128, 128); ctx.strokeStyle = "#fff"; ctx.lineWidth = 5;
  for (let i = -128; i <= 256; i += 32) { ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i + 128, 128); ctx.moveTo(i, 128); ctx.lineTo(i + 128, 0); ctx.stroke(); }
  const made = new THREE.CanvasTexture(draw); made.wrapS = made.wrapT = THREE.RepeatWrapping; made.anisotropy = 8;
  return made;
}

import * as THREE from "three";
import type { CarLook } from "./types";

// The cars of the garage: detailed shapes, each a file of its own (frontend/cars) that only comes when a plan has that car.
// A file holds the car's surface, squeezed, and two pictures: what is not painted (wheels, lamps, grille) and which parts
// are paint and glass, so any color can be given to it. The shapes come from mint.gg, under CC0.

interface Raw { at: Float32Array; face: Float32Array; uv: Float32Array; index: Uint16Array; rest: ImageData; mask: ImageData }
/** Where each shape is: filled by who draws (the 3D plan and the render, each in a file of its own). */
export const carFiles: Record<string, string> = {};
const coming = new Map<string, Promise<void>>();
const ready = new Map<string, Raw>();
const coats = new Map<string, THREE.Material>();

const unzip = async (data: Uint8Array<ArrayBuffer>) => new Uint8Array(await new Response(new Blob([data]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());
async function pixels(data: Uint8Array<ArrayBuffer>): Promise<ImageData> {
  const blob = new Blob([data], { type: "image/webp" });
  // The render is made away from the page, where there are no page images.
  if (typeof Image === "undefined") {
    const image = await createImageBitmap(blob);
    const ctx = new OffscreenCanvas(image.width, image.height).getContext("2d", { willReadFrequently: true })!;
    ctx.drawImage(image, 0, 0);
    return ctx.getImageData(0, 0, image.width, image.height);
  }
  const url = URL.createObjectURL(blob);
  try {
    const image = new Image();
    image.src = url;
    await image.decode();
    const canvas = document.createElement("canvas");
    canvas.width = image.naturalWidth; canvas.height = image.naturalHeight;
    const ctx = canvas.getContext("2d", { willReadFrequently: true })!;
    ctx.drawImage(image, 0, 0);
    return ctx.getImageData(0, 0, canvas.width, canvas.height);
  } finally { URL.revokeObjectURL(url); }
}

async function read(name: string) {
  const answer = await fetch(carFiles[name]);
  if (!answer.ok) throw new Error(`${name}: ${answer.status}`);
  const file = new Uint8Array(await answer.arrayBuffer());
  const size = new DataView(file.buffer).getUint32(0, true);
  const { i, n, p } = JSON.parse(new TextDecoder().decode(file.subarray(4, 4 + size))) as { n: number; i: number; p: [number, number, number] };
  const from = 4 + size;
  const [shape, rest, mask] = await Promise.all([unzip(file.slice(from, from + p[0])), pixels(file.slice(from + p[0], from + p[0] + p[1])), pixels(file.slice(from + p[0] + p[1], from + p[0] + p[1] + p[2]))]);
  // Each column holds the steps from one point to the next: the low bytes first, then the high ones.
  let start = 0;
  const column = (count: number) => { const low = start; start += count * 2; return (k: number) => shape[low + k] | (shape[low + count + k] << 8); };
  const steps = (out: Float32Array, step: number, k: number, scale: number, move: number) => { const get = column(n); let now = 0; for (let at = 0; at < n; at += 1) { const code = get(at); now += (code >> 1) ^ -(code & 1); out[at * step + k] = now * scale + move; } };
  const at = new Float32Array(n * 3); const uv = new Float32Array(n * 2); const face = new Float32Array(n * 3);
  for (let k = 0; k < 3; k += 1) steps(at, 3, k, 1 / 2047, -1);
  for (let k = 0; k < 2; k += 1) steps(uv, 2, k, 1 / 4095, 0);
  for (let k = 0; k < 3; k += 1) steps(face, 3, k, 1 / 60, 0);
  const index = new Uint16Array(i); const get = column(i); let high = 0;
  for (let k = 0; k < i; k += 1) { index[k] = high - get(k); if (index[k] === high) high += 1; }
  ready.set(name, { at, face, uv, index, rest, mask });
}

/** Brings a car's file; true when it is here to be drawn. Without it (no network, an old browser) the car stays as drawn. */
export async function bringCar(name: string): Promise<boolean> {
  if (!carFiles[name]) return false;
  if (!coming.has(name)) coming.set(name, read(name).catch(() => undefined));
  await coming.get(name);
  // A download that failed may work the next time the plan opens.
  if (!ready.has(name)) coming.delete(name);
  return ready.has(name);
}
export const carHere = (name: string) => ready.has(name);

/** The car's surface in its real measures, on the floor, the front toward +z. */
export function carSurface({ h, l, shape, w }: CarLook): THREE.BufferGeometry | null {
  const raw = ready.get(shape);
  if (!raw) return null;
  const made = new THREE.BufferGeometry();
  made.setAttribute("position", new THREE.BufferAttribute(raw.at.slice(), 3));
  made.setAttribute("normal", new THREE.BufferAttribute(raw.face.slice(), 3));
  made.setAttribute("uv", new THREE.BufferAttribute(raw.uv, 2));
  made.setIndex(new THREE.BufferAttribute(raw.index, 1));
  // The mirrors stand out of the width a car is said to have. The normals were worked out on the car in its own
  // proportions, which are near enough.
  const p = made.getAttribute("position") as THREE.BufferAttribute;
  for (let i = 0; i < p.count; i += 1) p.setXYZ(i, p.getX(i) * w * 0.56, (p.getY(i) + 1) * h * 0.5, p.getZ(i) * l * 0.5);
  made.computeBoundingBox();
  return made;
}

/** Its paint, glass and all the rest, in a color. */
export function carCoat({ color, shape }: CarLook): THREE.Material | null {
  const key = `${shape}|${color}`;
  const known = coats.get(key);
  if (known) { coats.delete(key); coats.set(key, known); return known; }
  const raw = ready.get(shape);
  if (!raw) return null;
  const { mask, rest } = raw; const { height, width } = mask;
  const skin = new ImageData(width, height); const touch = new ImageData(width, height);
  const { r, g, b } = new THREE.Color(color).convertLinearToSRGB(); const coat = [r, g, b]; const glassy = [0.035, 0.042, 0.05];
  for (let i = 0; i < mask.data.length; i += 4) {
    const paint = mask.data[i] / 255; const glass = Math.min(1 - paint, mask.data[i + 1] / 255); const other = 1 - paint - glass;
    const shade = Math.min(1.04, Math.max(0.72, 0.45 + (0.55 * mask.data[i + 2]) / 160));
    for (let c = 0; c < 3; c += 1) { const seen = rest.data[i + c] / 255; skin.data[i + c] = 255 * (paint * Math.min(1, coat[c] * shade) + glass * glassy[c] + other * Math.max(0, (seen - 0.04) * (seen < 0.4 ? 0.8 : 1.02))); }
    const light = (rest.data[i] + rest.data[i + 1] + rest.data[i + 2]) / 765;
    touch.data[i + 1] = 255 * (paint * 0.32 + glass * 0.1 + other * (light > 0.55 ? 0.2 : 0.55));
    touch.data[i + 2] = 255 * (other * (light > 0.5 ? 0.35 : 0));
    skin.data[i + 3] = touch.data[i + 3] = 255;
  }
  const texture = (image: ImageData, colors: boolean) => {
    const canvas = document.createElement("canvas");
    canvas.width = width; canvas.height = height;
    canvas.getContext("2d")!.putImageData(image, 0, 0);
    const made = new THREE.CanvasTexture(canvas);
    made.flipY = false; made.anisotropy = 4;
    if (colors) made.colorSpace = THREE.SRGBColorSpace;
    return made;
  };
  const feel = texture(touch, false);
  const made = new THREE.MeshStandardMaterial({ map: texture(skin, true), roughnessMap: feel, metalnessMap: feel, roughness: 1, metalness: 1 });
  coats.set(key, made);
  // Trying one color after another doesn't pile them up.
  if (coats.size > 8) { const [old, material] = coats.entries().next().value as [string, THREE.MeshStandardMaterial]; coats.delete(old); material.map?.dispose(); material.roughnessMap?.dispose(); material.dispose(); }
  return made;
}

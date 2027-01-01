// The files the render is furnished with (render/kit, packed by make-kit.mjs), from the addresses the panel gives.
import * as T from "three";

let files = {}; let models = new Map();
export function useKit(list) { files = list; models = new Map(); }

export async function picture(name) {
  const answer = await fetch(files[name]); if (!answer.ok) throw new Error(`${name}: ${answer.status}`);
  // On a canvas, which the card can turn upside down as it does with the pictures of a page.
  const image = await createImageBitmap(await answer.blob()), canvas = document.createElement("canvas"); canvas.width = image.width; canvas.height = image.height; canvas.getContext("2d").drawImage(image, 0, 0); image.close(); const t = new T.CanvasTexture(canvas);
  t.wrapS = t.wrapT = T.RepeatWrapping;
  return t;
}
const unzip = async (data) => new Uint8Array(await new Response(new Blob([data]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());

async function open(name) {
  const answer = await fetch(files[name]); if (!answer.ok) throw new Error(`${name}: ${answer.status}`);
  const file = new Uint8Array(await answer.arrayBuffer()); const size = new DataView(file.buffer).getUint32(0, true);
  const head = JSON.parse(new TextDecoder().decode(file.subarray(4, 4 + size))); let from = 4 + size;
  const shape = await unzip(file.slice(from, from += head.shape));
  const pictures = await Promise.all(head.pictures.map(async (long) => {
    const t = new T.Texture(await createImageBitmap(new Blob([file.slice(from, from += long)], { type: "image/webp" }), { premultiplyAlpha: "none", colorSpaceConversion: "none" })); t.wrapS = t.wrapT = T.RepeatWrapping; t.flipY = false; t.needsUpdate = true; return t;
  }));
  const materials = head.materials.map((m) => {
    if (m.map != null) pictures[m.map].colorSpace = T.SRGBColorSpace;
    const made = new T.MeshPhysicalMaterial({ map: pictures[m.map] ?? null, normalMap: pictures[m.normal] ?? null, roughnessMap: pictures[m.arm] ?? null, metalnessMap: pictures[m.arm] ?? null, roughness: m.rough, metalness: m.metal, alphaTest: m.cut, side: m.both || m.cut ? T.DoubleSide : T.FrontSide });
    if (m.color) made.color.setRGB(...m.color); made.userData.first = m === head.materials[0];
    return made;
  });
  let at = 0; const steps = (n, out, step, k, low, high, top) => { let now = 0; for (let i = 0; i < n; i += 1) { const z = shape[at + i] | (shape[at + n + i] << 8); now += (z >> 1) ^ -(z & 1); out[i * step + k] = low + (now / top) * (high - low); } at += n * 2; };
  const group = new T.Group();
  for (const p of head.parts) {
    const g = new T.BufferGeometry(), P = new Float32Array(p.n * 3), N = new Float32Array(p.n * 3), U = new Float32Array(p.n * 2), I = new Uint16Array(p.i);
    for (let c = 0; c < 3; c += 1) steps(p.n, P, 3, c, p.low[c], p.high[c], 8191); if (p.ul) for (let c = 0; c < 2; c += 1) steps(p.n, U, 2, c, p.ul[c], p.uh[c], 4095); for (let c = 0; c < 3; c += 1) steps(p.n, N, 3, c, 0, 1, 60);
    let top = 0; for (let i = 0; i < p.i; i += 1) { I[i] = top - (shape[at + i] | (shape[at + p.i + i] << 8)); if (I[i] === top) top += 1; } at += p.i * 2;
    g.setAttribute("position", new T.BufferAttribute(P, 3)); g.setAttribute("normal", new T.BufferAttribute(N, 3)); g.setAttribute("uv", new T.BufferAttribute(U, 2)); g.setIndex(new T.BufferAttribute(I, 1));
    const mesh = new T.Mesh(g, materials[p.m]); mesh.name = p.name; if (p.t) mesh.position.fromArray(p.t); if (p.r) mesh.quaternion.fromArray(p.r); if (p.s) mesh.scale.fromArray(p.s);
    group.add(mesh);
  }
  return group;
}
/** A detailed model, ready to be placed. */
export async function model(name) { if (!models.has(name)) models.set(name, open(name)); return (await models.get(name)).clone(true); }

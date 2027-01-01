// node render/make-kit.mjs <folder with the models and textures>: packs what the render is furnished with into render/kit.
// The sources are Poly Haven's (CC0), as their site gives them: <folder>/<model>/<model>.gltf and <folder>/tex/<name>_<kind>.jpg.
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { gzipSync } from "node:zlib";

const from = process.argv[2]; const to = path.join(path.dirname(fileURLToPath(import.meta.url)), "kit");
const MODELS = ["potted_plant_01", "potted_plant_02", "dining_chair_02", "bar_chair_round_01", "ceramic_vase_01", "modern_coffee_table_01", "modern_wooden_cabinet", "round_wooden_table_01", "book_encyclopedia_set_01", "side_table_01", "modern_arm_chair_01", "mid_century_lounge_chair"];
const TEXTURES = { rough_linen: ["Diffuse", "nor_gl"], wool_boucle: ["Diffuse", "nor_gl"], kitchen_wood: ["Diffuse", "nor_gl"], laminate_floor_02: ["Diffuse", "nor_gl", "Rough"], white_plaster_02: ["nor_gl"], marble_01: ["Diffuse"] };
const webp = (file, size, quality) => { const out = path.join(to, "..", ".tmp.webp"); const r = spawnSync("cwebp", ["-quiet", "-m", "6", "-q", String(quality), ...(size ? ["-resize", String(size), "0"] : []), file, "-o", out]); if (r.status) throw new Error(String(r.stderr)); const data = fs.readFileSync(out); fs.unlinkSync(out); return data; };

/** Whole numbers as steps from the one before, the low bytes first and then the high ones: they squeeze far better. */
function column(values) { const n = values.length, out = Buffer.alloc(n * 2); let last = 0; for (let i = 0; i < n; i += 1) { const d = values[i] - last; last = values[i]; const z = ((d << 1) ^ (d >> 31)) & 0xffff; out[i] = z & 255; out[n + i] = z >> 8; } return out; }

fs.mkdirSync(to, { recursive: true });
let all = 0;
for (const name of MODELS) {
  const dir = path.join(from, name); const g = JSON.parse(fs.readFileSync(path.join(dir, `${name}.gltf`), "utf8")); const bin = fs.readFileSync(path.join(dir, g.buffers[0].uri));
  const read = (i) => { const a = g.accessors[i], v = g.bufferViews[a.bufferView], size = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4 }[a.type], at = (v.byteOffset ?? 0) + (a.byteOffset ?? 0); const [bytes, get] = { 5126: [4, "readFloatLE"], 5125: [4, "readUInt32LE"], 5123: [2, "readUInt16LE"], 5121: [1, "readUInt8"] }[a.componentType]; const step = v.byteStride ?? bytes * size; const out = new Float64Array(a.count * size); for (let k = 0; k < a.count; k += 1) for (let c = 0; c < size; c += 1) out[k * size + c] = bin[get](at + k * step + c * bytes); return out; };
  const pictures = [], used = new Map(), parts = [], chunks = [];
  const picture = (info, size, q) => { if (!info) return undefined; const uri = g.images[g.textures[info.index].source].uri; if (!used.has(uri)) { used.set(uri, pictures.length); pictures.push(webp(path.join(dir, uri), size, q)); } return used.get(uri); };
  const materials = g.materials.map((m) => { const p = m.pbrMetallicRoughness ?? {}; return { map: picture(p.baseColorTexture, 512, 80), arm: picture(p.metallicRoughnessTexture, 256, 75), normal: picture(m.normalTexture, 512, 78), color: p.baseColorFactor, rough: p.roughnessFactor ?? 1, metal: p.metallicFactor ?? 1, cut: m.alphaMode === "MASK" ? m.alphaCutoff ?? 0.5 : m.alphaMode === "BLEND" ? 0.5 : 0, both: Boolean(m.doubleSided) }; });
  g.nodes.forEach((node) => {
    if (node.mesh == null) return;
    for (const p of g.meshes[node.mesh].primitives) {
      const P = read(p.attributes.POSITION), N = read(p.attributes.NORMAL), U = p.attributes.TEXCOORD_0 == null ? null : read(p.attributes.TEXCOORD_0); const n = P.length / 3; const I = p.indices == null ? Float64Array.from({ length: n }, (_, i) => i) : read(p.indices);
      // Points in the order the triangles use them (neighbours stay close), in pieces of what 16 bits can count.
      for (let start = 0; start < I.length;) {
      const order = [], where = new Map(), index = [];
      for (; start < I.length && order.length < 65000; start += 3) for (let k = 0; k < 3; k += 1) { const i = I[start + k]; if (!where.has(i)) { where.set(i, order.length); order.push(i); } index.push(where.get(i)); }
      const low = [Infinity, Infinity, Infinity], high = [-Infinity, -Infinity, -Infinity], ul = [Infinity, Infinity], uh = [-Infinity, -Infinity];
      for (const i of order) { for (let c = 0; c < 3; c += 1) { low[c] = Math.min(low[c], P[i * 3 + c]); high[c] = Math.max(high[c], P[i * 3 + c]); } if (U) for (let c = 0; c < 2; c += 1) { ul[c] = Math.min(ul[c], U[i * 2 + c]); uh[c] = Math.max(uh[c], U[i * 2 + c]); } }
      const cols = []; for (let c = 0; c < 3; c += 1) cols.push(column(order.map((i) => Math.round(((P[i * 3 + c] - low[c]) / (high[c] - low[c] || 1)) * 8191)))); if (U) for (let c = 0; c < 2; c += 1) cols.push(column(order.map((i) => Math.round(((U[i * 2 + c] - ul[c]) / (uh[c] - ul[c] || 1)) * 4095)))); for (let c = 0; c < 3; c += 1) cols.push(column(order.map((i) => Math.round(N[i * 3 + c] * 60))));
      { const n = index.length, out = Buffer.alloc(n * 2); let top = 0; for (let k = 0; k < n; k += 1) { const d = top - index[k]; if (index[k] === top) top += 1; out[k] = d & 255; out[n + k] = d >> 8; } cols.push(out); } chunks.push(...cols);
      parts.push({ name: node.name, n: order.length, i: index.length, m: p.material ?? 0, low, high, ...(U ? { ul, uh } : {}), t: node.translation, r: node.rotation, s: node.scale });
      }
    }
  });
  if (g.nodes.some((node) => node.children?.length && (node.translation || node.rotation || node.scale))) console.log("!! nested nodes with a place of their own in", name);
  const shape = gzipSync(Buffer.concat(chunks), { level: 9 }); const head = Buffer.from(JSON.stringify({ v: 1, parts, materials, shape: shape.length, pictures: pictures.map((one) => one.length) })); const size = Buffer.alloc(4); size.writeUInt32LE(head.length);
  const out = Buffer.concat([size, head, shape, ...pictures]); fs.writeFileSync(path.join(to, `${name}.kit`), out); all += out.length;
  console.log(name, parts.length, "parts", parts.reduce((s, p) => s + p.i / 3, 0), "triangles", Math.round(shape.length / 1024), "+", Math.round(pictures.reduce((s, p) => s + p.length, 0) / 1024), "KB");
}
for (const [name, kinds] of Object.entries(TEXTURES)) for (const kind of kinds) { const data = webp(path.join(from, "tex", `${name}_${kind}.jpg`), 1024, kind === "Diffuse" ? 80 : 74); fs.writeFileSync(path.join(to, `${name}_${kind}.webp`), data); all += data.length; console.log(name, kind, Math.round(data.length / 1024), "KB"); }
console.log("all", (all / 1048576).toFixed(2), "MB");

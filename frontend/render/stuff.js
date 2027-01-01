// Real materials, and which one each shape of each piece of furniture is made of.
import * as T from "three";
import { FLOORING_HUE, isWood } from "../src/plan3d/slots";
import { picture } from "./kit.js";
const kept = {};
const tex = (name, kind, color) => kept[name + kind] ??= picture(`${name}_${kind}`).then((t) => { t.wrapS = t.wrapT = T.RepeatWrapping; if (color) t.colorSpace = T.SRGBColorSpace; return t; });
const pale = (name, low = 0.72, power = 1) => kept[name + "pale"] ??= picture(`${name}_Diffuse`).then((t) => { const c = document.createElement("canvas"); c.width = t.image.width; c.height = t.image.height; const q = c.getContext("2d"); q.drawImage(t.image, 0, 0); const d = q.getImageData(0, 0, c.width, c.height), v = d.data, L = new Float32Array(v.length / 4); for (let i = 0; i < L.length; i += 1) L[i] = v[i * 4] * 0.3 + v[i * 4 + 1] * 0.59 + v[i * 4 + 2] * 0.11; const o = Float32Array.from(L).sort(), a = o[Math.floor(o.length * 0.02)], b = o[Math.floor(o.length * 0.98)]; for (let i = 0; i < L.length; i += 1) { const k = low + (1 - low) * Math.pow(Math.min(1, Math.max(0, (L[i] - a) / (b - a))), power); v[i * 4] = v[i * 4 + 1] = v[i * 4 + 2] = k * 255; } let sum = 0; for (let i = 0; i < v.length; i += 4) sum += (v[i] / 255) ** 2.2; q.putImageData(d, 0, 0); const n = new T.CanvasTexture(c); n.userData.mean = sum / L.length; n.wrapS = n.wrapT = T.RepeatWrapping; n.colorSpace = T.SRGBColorSpace; return n; });
/** Tiles with grout, over the marble. */
async function tiles(color, n = 2) { const src = (await pale("marble_01", 0.62, 0.6)).image; const c = document.createElement("canvas"); c.width = c.height = 1024; const q = c.getContext("2d"); q.drawImage(src, 0, 0, 1024, 1024); q.globalCompositeOperation = "multiply"; for (let i = 0; i < n; i += 1) for (let j = 0; j < n; j += 1) { const g = 238 + ((i * 7 + j * 13) % 4) * 5; q.fillStyle = `rgb(${g},${g},${g})`; q.fillRect((i * 1024) / n, (j * 1024) / n, 1024 / n, 1024 / n); } q.globalCompositeOperation = "source-over"; q.strokeStyle = "#a9a59d"; q.lineWidth = 5; for (let i = 0; i <= n; i += 1) { q.beginPath(); q.moveTo((i * 1024) / n, 0); q.lineTo((i * 1024) / n, 1024); q.moveTo(0, (i * 1024) / n); q.lineTo(1024, (i * 1024) / n); q.stroke(); } const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.colorSpace = T.SRGBColorSpace; return new T.MeshPhysicalMaterial({ map: t, color, roughness: 0.3 }); }

/** A picture drawn for a floor, that goes on when it is repeated. `draw(q, S, any)`: on a canvas S wide, with a number from 0 to 1 at each call. */
function drawn(draw, S = 1024) { const c = document.createElement("canvas"); c.width = c.height = S; const q = c.getContext("2d", { willReadFrequently: true }); let n = 7; draw(q, S, () => (n = (n * 16807) % 2147483647) / 2147483647);
  const v = q.getImageData(0, 0, S, S).data; let sum = 0; for (let i = 0; i < v.length; i += 16) sum += (v[i] / 255) ** 2.2; const t = new T.CanvasTexture(c); t.userData.mean = sum / (v.length / 16); t.wrapS = t.wrapT = T.RepeatWrapping; t.colorSpace = T.SRGBColorSpace; return t; }
const spots = (q, S, any, many, wide, light) => { for (let i = 0; i < many; i += 1) { const x = any() * S, y = any() * S, r = (0.3 + 0.7 * any()) * wide * S, dark = any() < 0.5; for (const a of [-S, 0, S]) for (const b of [-S, 0, S]) { if (x + a + r < 0 || x + a - r > S || y + b + r < 0 || y + b - r > S) continue; const g = q.createRadialGradient(x + a, y + b, 0, x + a, y + b, r); g.addColorStop(0, dark ? `rgba(90,90,90,${light})` : `rgba(255,255,255,${light})`); g.addColorStop(1, dark ? "rgba(90,90,90,0)" : "rgba(255,255,255,0)"); q.fillStyle = g; q.fillRect(x + a - r, y + b - r, r * 2, r * 2); } } };
const boards = (image) => drawn((q, S, any) => { q.drawImage(image, 0, 0, S, S); const n = 10, h = S / n; for (let i = 0; i < n; i += 1) { q.fillStyle = `rgba(0,0,0,${0.18 * any()})`; q.fillRect(0, i * h, S, h); q.fillStyle = "#1c1c1c"; q.fillRect(0, i * h, S, h * 0.07); q.fillRect(any() * S, i * h, 4, h); } });
const smooth = () => drawn((q, S, any) => { q.fillStyle = "#c4c4c4"; q.fillRect(0, 0, S, S); spots(q, S, any, 90, 0.3, 0.16); spots(q, S, any, 500, 0.05, 0.1); });
const pavers = () => drawn((q, S, any) => { q.fillStyle = "#5c5c5c"; q.fillRect(0, 0, S, S); const rows = 6, h = S / rows, gap = 9; for (let i = 0; i < rows; i += 1) { const cuts = [0, 0.25 + 0.12 * any(), 0.6 + 0.12 * any(), 1], off = any(); for (let k = 0; k < 3; k += 1) { const g = 165 + Math.round(75 * any()), x = (cuts[k] + off) * S, w = (cuts[k + 1] - cuts[k]) * S; q.fillStyle = `rgb(${g},${g},${g})`; for (const a of [-S, 0]) { q.beginPath(); q.roundRect(x + a + gap / 2, i * h + gap / 2, w - gap, h - gap, 16); q.fill(); } } } spots(q, S, any, 700, 0.03, 0.12); });

export async function stuff() {
  const cloth = async (name, color, more = {}) => new T.MeshPhysicalMaterial({ map: await pale(name), normalMap: await tex(name, "nor_gl"), color, roughness: 0.95, ...more });
  const wood = async (color, name = "kitchen_wood", low = 0.5) => new T.MeshPhysicalMaterial({ map: await pale(name, low, 0.9), normalMap: await tex(name, "nor_gl"), normalScale: new T.Vector2(0.5, 0.5), color, roughness: 0.55 });
  const plain = (color, roughness = 0.5, more = {}) => new T.MeshPhysicalMaterial({ color, roughness, ...more }); const metal = (color, roughness = 0.28) => plain(color, roughness, { metalness: 1 });
  const rough = async (color, k = 0.25) => new T.MeshStandardMaterial({ color, roughness: 0.93, normalMap: await tex("white_plaster_02", "nor_gl"), normalScale: new T.Vector2(k, k) });
  const M = {
    wall: await rough("#ece7df"), cut: plain("#f5f2ec", 0.9), trim: plain("#f4f2ee", 0.45), accent: await rough("#7c8674"),
    oak: await wood("#c39a6b"), walnut: await wood("#6f4a33"), pale: await wood("#d9bd94"), blackwood: await wood("#2b2623"),
    sofa: await cloth("rough_linen", "#d5c8b5", { sheen: 0.4, sheenRoughness: 0.6, sheenColor: new T.Color("#fff4e2") }), sofaDark: await cloth("rough_linen", "#c3b5a1"), linen: await cloth("rough_linen", "#f1ece2", { side: T.DoubleSide }), sheet: await cloth("rough_linen", "#f6f3ee"),
    duvet: await cloth("rough_linen", "#8d9a90"), duvetKid: await cloth("rough_linen", "#7fa0b8"), boucle: await cloth("wool_boucle", "#efe8dc"), rust: await cloth("rough_linen", "#b06a45"), sage: await cloth("rough_linen", "#6f7c68"), navy: await cloth("rough_linen", "#3c4a5e"), grey: await cloth("rough_linen", "#8b8a88"),
    leather: plain("#5a3521", 0.42, { clearcoat: 0.15, clearcoatRoughness: 0.4 }), blackleather: plain("#1c1b1d", 0.4, { clearcoat: 0.15, clearcoatRoughness: 0.4 }),
    marble: plain("#f1eeea", 0.16), front: plain("#5c6a5f", 0.42), white: plain("#efede8", 0.42), ceramic: plain("#f5f4f1", 0.08, { clearcoat: 1, clearcoatRoughness: 0.03 }),
    black: plain("#17181b", 0.4), glass: plain("#060709", 0.06, { clearcoat: 1, clearcoatRoughness: 0.02 }), pane: plain("#ffffff", 0.02, { transmission: 1, ior: 1.5, thickness: 0 }), steel: metal("#c9cbcd"), chrome: metal("#dcdee0", 0.08), brass: metal("#c79a56", 0.25), dark: metal("#2a2a2d", 0.4), mirror: metal("#f2f4f5", 0.015),
    paint: plain("#39475a", 0.35, { clearcoat: 1, clearcoatRoughness: 0.03, metalness: 0.4 }), rubber: plain("#141414", 0.85), stone: await rough("#9c978e", 0.8), terracotta: await rough("#b5633f", 0.4), concrete: await rough("#a9a6a0", 0.5), deck: await wood("#a9825c", "laminate_floor_02"),
    leaf: plain("#4d7038", 0.6, { side: T.DoubleSide }), leaf2: plain("#678a49", 0.6, { side: T.DoubleSide }), water: plain("#2f9db0", 0.04, { clearcoat: 1, clearcoatRoughness: 0.02 }), soil: plain("#5b5142", 1), slab: plain("#cfcac1", 0.95), ground: plain("#7d7b77", 1), shade: plain("#fff2df", 0.9, { side: T.DoubleSide }),
    felt: plain("#2f6b4c", 0.98, { sheen: 0.6, sheenRoughness: 0.7, sheenColor: new T.Color("#9fd0b0") }), court: plain("#2c5a7d", 0.7), pink: plain("#d8a19a", 0.5), blue: plain("#7f9fb5", 0.5), yellow: plain("#d9b25f", 0.5), green: plain("#8aa488", 0.5), red: plain("#a94e3f", 0.5), cream: plain("#e5dccb", 0.6),
    floor: new T.MeshPhysicalMaterial({ map: await tex("laminate_floor_02", "Diffuse", true), normalMap: await tex("laminate_floor_02", "nor_gl"), roughnessMap: await tex("laminate_floor_02", "Rough"), roughness: 0.85 }), tileWhite: await tiles("#f2efe9"), tileGrey: await tiles("#b7b8b6"),
  };
  M.marble.map = await pale("marble_01", 0.62, 0.6); M.marble.needsUpdate = true;
  /** How many metres one repeat of its texture covers. */
  const size = new Map([[M.floor, 2.2], [M.tileWhite, 1.2], [M.tileGrey, 1.2], [M.marble, 1.4], [M.wall, 2], [M.accent, 2], [M.concrete, 2.4], [M.stone, 1], [M.boucle, 0.35], [M.deck, 1.6]]);
  for (const k of ["oak", "walnut", "pale", "blackwood"]) size.set(M[k], 1.3); for (const k of ["sofa", "sofaDark", "linen", "sheet", "duvet", "duvetKid", "rust", "sage", "navy", "grey"]) size.set(M[k], 0.5);
  M.sizeOf = (m) => size.get(m) ?? 1;
  /* the colors somebody chose: the same material in another color, with its grain when it is one of wood */
  const own = new Map(), woody = new Set([M.oak, M.walnut, M.pale, M.blackwood, M.deck, M.floor]); const even = (hex, m) => { const c = new T.Color(hex), k = Math.max(0.55, m.map?.userData.mean ?? 1); return c.multiplyScalar(Math.min(1 / k, 1 / Math.max(0.2, c.r, c.g, c.b))); };
  M.colored = (m, hex) => { const key = m.uuid + hex; if (own.has(key)) return own.get(key); let made;
    if (m === M.floor && isWood(hex)) { made = M.pale.clone(); made.roughness = 0.6; made.color = even(hex, made); } else if (woody.has(m)) { if (isWood(hex)) { made = m.clone(); made.color = even(hex, made); } else made = m === M.floor ? new T.MeshPhysicalMaterial({ color: hex, roughness: 0.55, normalMap: M.wall.normalMap, normalScale: new T.Vector2(0.12, 0.12) }) : new T.MeshPhysicalMaterial({ color: hex, roughness: 0.42, clearcoat: 0.2, clearcoatRoughness: 0.35 }); }
    else { made = m.clone(); const c = new T.Color(hex), gray = Math.max(c.r, c.g, c.b) - Math.min(c.r, c.g, c.b) < 0.06; if (m.metalness === 1 && !gray) { made.metalness = 0; made.roughness = 0.35; } if (m === M.front || m === M.steel) made.roughness = 0.4; made.color = even(hex, made); }
    size.set(made, made.map ? (m === M.floor ? 1.3 : size.get(m) ?? 1) : 1); if (woody.has(m) && made.map) grain.add(made); own.set(key, made); return made; };
  /* what somebody chose a part to be made of, in any color */
  M.finished = (finish, hex) => { const key = finish + hex; if (own.has(key)) return own.get(key); const of = (m) => { const made = m.clone(); made.color = even(hex, made); return made; }; let made, long = 1;
    if (finish === "wood") { made = of(M.oak); long = 1.3; grain.add(made); } else if (finish === "metal") made = metal(hex, 0.3); else if (finish === "fabric") { made = of(M.grey); long = 0.5; } else if (finish === "boucle") { made = of(M.boucle); long = 0.35; }
    else if (finish === "leather") { made = M.leather.clone(); made.color = new T.Color(hex); made.normalMap = M.wall.normalMap; made.normalScale = new T.Vector2(0.35, 0.35); long = 0.3; } else if (finish === "stone") { made = of(M.marble); long = 1.4; }
    else if (finish === "glass") made = plain(hex, 0.02, { transmission: 1, ior: 1.5, thickness: 0 }); else if (finish === "gloss") made = plain(hex, 0.1, { clearcoat: 1, clearcoatRoughness: 0.03 }); else made = plain(hex, 0.95);
    size.set(made, long); own.set(key, made); return made; };
  /* what somebody chose a floor to be made of (grass is planted in scene.js) */
  M.floored = (made, hex) => { const key = `floor ${made}${hex ?? ""}`; if (own.has(key)) return own.get(key); if (made === "wood" && !hex) return M.floor;
    const from = { wood: M.deck, deck: M.deck, tile: M.tileWhite, stone: M.marble, concrete: M.concrete, carpet: M.boucle, rock: M.stone, grass: M.soil }[made], m = new T.MeshPhysicalMaterial({ map: from.map, normalMap: from.normalMap, roughness: { wood: 0.55, deck: 0.7, tile: 0.25, stone: 0.12, concrete: 0.4, carpet: 1, rock: 0.9, grass: 1 }[made] }); if (from.normalScale) m.normalScale.copy(from.normalScale);
    if (made === "deck") { m.map = M.boards ??= boards(M.deck.map.image); m.normalMap = null; } else if (made === "concrete") { m.map = M.smooth ??= smooth(); m.normalScale.set(0.08, 0.08); } else if (made === "rock") { m.map = M.pavers ??= pavers(); m.normalScale.set(0.7, 0.7); }
    m.color = made === "grass" ? M.soil.color.clone() : even(hex ?? FLOORING_HUE[made], m); size.set(m, { wood: 2.2, deck: 1.3, tile: 1.2, stone: 2.4, concrete: 3, carpet: 1.3, rock: 2.4, grass: 1 }[made]); own.set(key, m); return m; };
  const grain = new Set(woody); grain.delete(M.floor); M.grained = (m) => grain.has(m);
  return M;
}

/** A detailed model in the colors somebody chose. `color(part, y)`: the color of what is there (`y` from 0 to 1 of its height), or nothing.
 * With a finish too ("wood|#c39a6b"), `made` gives its material and lays it on the shape. */
export function repaint(o, color, made) {
  o.updateMatrixWorld(true); const box = new T.Box3().setFromObject(o), high = box.max.y - box.min.y || 1, v = new T.Vector3();
  for (const mesh of [...o.children.flatMap((c) => { const l = []; c.traverse((e) => e.isMesh && l.push(e)); return l; })]) {
    const g = mesh.geometry, p = g.attributes.position, sets = new Map(), at = (i) => v.fromBufferAttribute(p, i).applyMatrix4(mesh.matrixWorld).y;
    for (let i = 0; i < g.index.count; i += 3) { const t = [g.index.getX(i), g.index.getX(i + 1), g.index.getX(i + 2)], y = ((at(t[0]) + at(t[1]) + at(t[2])) / 3 - box.min.y) / high, hex = color(mesh, y) ?? ""; if (!sets.has(hex)) sets.set(hex, []); sets.get(hex).push(...t); }
    if (sets.size === 1 && sets.has("")) continue;
    for (const [hex, index] of sets) { let part = g.clone(); part.setIndex(index); let m = mesh.material; if (hex.includes("|")) [part, m] = made(part, ...hex.split("|"), mesh.getWorldScale(v).x); else if (hex) m = gray(m, part, hex); const one = new T.Mesh(part, m); one.name = mesh.name; one.position.copy(mesh.position); one.quaternion.copy(mesh.quaternion); one.scale.copy(mesh.scale); mesh.parent.add(one); }
    mesh.removeFromParent();
  }
}
/** The texture of a model without its color: only what is lighter and darker, around the color that is wanted. */
const grays = new Map();
function gray(m, g, hex) {
  const key = `${m.uuid}|${hex}|${g.index.count}`; if (!grays.has(key)) grays.set(key, grayed(m, g, hex)); return grays.get(key);
}
function grayed(m, g, hex) {
  const made = m.clone(), im = m.map.image, c = document.createElement("canvas"); c.width = im.width; c.height = im.height; const q = c.getContext("2d"); q.drawImage(im, 0, 0); const d = q.getImageData(0, 0, c.width, c.height), v = d.data, uv = g.attributes.uv, list = [];
  const of = (i) => v[i] * 0.3 + v[i + 1] * 0.59 + v[i + 2] * 0.11; for (let k = 0; k < g.index.count; k += 1) { const n = g.index.getX(k), x = Math.floor((((uv.getX(n) % 1) + 1) % 1) * c.width), y = Math.floor((((uv.getY(n) % 1) + 1) % 1) * c.height); list.push(of((y * c.width + x) * 4)); } list.sort((a, b) => a - b); const mid = Math.max(14, list[list.length >> 1]);
  for (let i = 0; i < v.length; i += 4) { const k = Math.min(255, Math.max(96, 214 + (of(i) / mid - 1) * 90)); v[i] = v[i + 1] = v[i + 2] = k; } q.putImageData(d, 0, 0);
  const t = m.map.clone(); t.image = c; t.source = new T.Source(c); t.needsUpdate = true; made.map = t; const e = new T.Color(hex); made.color = e.multiplyScalar(Math.min(1.45, 1 / Math.max(0.2, e.r, e.g, e.b))); if (!isWood(hex)) made.metalness = 0; return made;
}

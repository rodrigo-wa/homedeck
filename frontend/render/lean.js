// Hands a large scene to the tracer without the copies its own way makes: that one keeps every triangle some five times
// in the page's memory (8 GB for a street with its trees, and Safari closes a page that takes that much). Here the
// triangles are read piece by piece and go to the graphics card in strips; what stays is only what the tree of the
// rays needs while it is built. The tracer gets exactly the same textures.
import * as T from "three";
import { MeshBVH, SAH } from "three-mesh-bvh";
import { BYTES_PER_NODE, LEAFNODE_MASK_32 } from "three-mesh-bvh/src/core/Constants.js";
import { COUNT, IS_LEAF, OFFSET } from "three-mesh-bvh/src/core/utils/nodeBufferUtils.js";
import { turn } from "./tools.js";

const ROWS = 64;
const wide = (count) => Math.ceil(Math.sqrt(count)) || 1;
/** Gives the room of these numbers back at once, instead of whenever the browser gets to it. */
export const free = (...lists) => { for (const one of lists) { const buffer = one?.buffer ?? one; try { if (buffer?.byteLength) structuredClone(buffer, { transfer: [buffer] }); } catch { /* the browser will */ } } };

/** A direction in one whole number: 12 bits one way, `top` the other. */
function small({ x, y, z }, top) {
  const k = Math.abs(x) + Math.abs(y) + Math.abs(z) || 1; let a = x / k, b = y / k; if (z < 0) [a, b] = [(1 - Math.abs(b)) * (a < 0 ? -1 : 1), (1 - Math.abs(a)) * (b < 0 ? -1 : 1)];
  return Math.round((a * 0.5 + 0.5) * 4095) + Math.round((b * 0.5 + 0.5) * top) * 4096;
}

/** Triangles at each end of the tree: few make each ray cheaper. (The library's own tracer asks by an old name, and gets 10.) */
const LEAF = 3;

/** Makes room for a texture on the card, without anything of it here. */
function room(renderer, texture, width, height, depth, format, type, internalFormat) {
  texture.dispose(); Object.assign(texture, { format, type, internalFormat, minFilter: T.NearestFilter, magFilter: T.NearestFilter, generateMipmaps: false }); const image = texture.image; image.data = null; image.width = width; image.height = height; if (depth) image.depth = depth;
  texture.source.dataReady = false; texture.needsUpdate = true; renderer.initTexture(texture);
}

/** Strips wait in line for the card, each with its own copy: now and then, wait until it has taken them. */
let line = 0; const pixel = new Uint8Array(4);
function settle(renderer, more) { line += more; if (line < 5e7) return; line = 0; const gl = renderer.getContext(); renderer.setRenderTarget(null); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixel); }

/** Fills one layer of a texture from its first point to its last, a strip at a time. */
class Pen {
  constructor(renderer, texture, Kind, size, layer = -1) { this.size = size; this.renderer = renderer; this.texture = texture; this.layer = layer; this.width = texture.image.width; this.high = texture.image.height; this.data = new Kind(this.width * Math.min(ROWS, this.high) * size); this.at = 0; this.row = 0; }
  /** Where to write the next point; the caller writes `size` numbers there. */
  next() { if (this.at === this.data.length) this.send(); const at = this.at; this.at += this.size; return at; }
  send() {
    if (!this.at) return; const { renderer } = this, gl = renderer.getContext(), { state } = renderer, rows = Math.ceil(this.at / this.size / this.width), t = this.texture, format = t.format === T.RGBAFormat ? gl.RGBA : t.format === T.RedIntegerFormat ? gl.RED_INTEGER : t.format === T.RGIntegerFormat ? gl.RG_INTEGER : gl.RGBA_INTEGER, type = t.type === T.FloatType ? gl.FLOAT : t.type === T.UnsignedByteType ? gl.UNSIGNED_BYTE : t.type === T.UnsignedShortType ? gl.UNSIGNED_SHORT : gl.UNSIGNED_INT;
    const to = this.layer < 0 ? gl.TEXTURE_2D : gl.TEXTURE_2D_ARRAY, part = this.data.subarray(0, rows * this.width * this.size); part.fill(0, this.at);
    state.bindTexture(to, renderer.properties.get(t).__webglTexture); state.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); state.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); state.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
    if (this.layer < 0) gl.texSubImage2D(to, 0, 0, this.row, this.width, rows, format, type, part); else gl.texSubImage3D(to, 0, 0, this.row, this.layer, this.width, rows, 1, format, type, part);
    state.unbindTexture(); settle(renderer, part.byteLength); this.row += rows; this.at = 0;
  }
}

/** The same as `tracer.setScene(scene, camera)`. Answers false when nobody waits any more. */
export async function load(tracer, renderer, scene, camera, stop) {
  scene.updateMatrixWorld(true); camera.updateMatrixWorld(); const to = tracer._pathTracer.material, meshes = []; scene.traverseVisible((o) => { if (o.isMesh) meshes.push(o); }); meshes.sort((a, b) => (a.uuid > b.uuid ? 1 : -1));
  let points = 0, corners = 0; for (const { geometry: g } of meshes) { const n = g.attributes.position.count; points += n; corners += g.index ? g.index.count : n; }
  const materials = [...new Set(meshes.map((o) => o.material))], painted = materials.some((m) => m.vertexColors), many = materials.length > 255, side = wide(points), spots = new Float32Array(points * 3), index = new Uint32Array(corners);

  /* what each point is */
  // What a point is fits in four numbers (its spot in the picture, where it faces, which way the picture runs); its color goes
  // apart, only when a material looks at it. The shader reads them the same way (engine.ts).
  room(renderer, to.attributesArray, side, side, painted ? 2 : 1, T.RGBAFormat, T.FloatType, "RGBA32F"); room(renderer, to.bvh.position, side, side, 0, T.RGBAFormat, T.FloatType, "RGBA32F"); room(renderer, to.materialIndexAttribute, side, side, 0, T.RedIntegerFormat, many ? T.UnsignedShortType : T.UnsignedByteType, many ? "R16UI" : "R8UI");
  const looks = new Pen(renderer, to.attributesArray, Float32Array, 4, 0), colors = painted ? new Pen(renderer, to.attributesArray, Float32Array, 4, 1) : null, places = new Pen(renderer, to.bvh.position, Float32Array, 4), kinds = new Pen(renderer, to.materialIndexAttribute, many ? Uint16Array : Uint8Array, 1), p = new T.Vector3(), n = new T.Vector3(), t = new T.Vector3(), turned = new T.Matrix3();
  let first = 0, corner = 0, since = 0;
  for (const o of meshes) {
    let g = o.geometry, own = null; const kind = materials.indexOf(o.material), count = g.attributes.position.count, bumpy = Boolean(o.material.normalMap || o.material.clearcoatNormalMap);
    // Only a surface with a relief asks which way its picture runs; that is worked out where the piece stands.
    let world = o.matrixWorld; const back = world.determinant() < 0;
    if (!g.attributes.normal || (bumpy && !g.attributes.tangent && g.attributes.uv)) {
      own = new T.BufferGeometry(); for (const k of ["position", "normal", "uv"]) if (g.attributes[k]) own.setAttribute(k, g.attributes[k].clone()); own.setIndex(g.index ?? new T.BufferAttribute(Uint32Array.from({ length: count }, (_, i) => i), 1));
      if (!own.attributes.normal) own.computeVertexNormals(); if (bumpy && own.attributes.uv && !g.attributes.tangent) { own.applyMatrix4(world); world = new T.Matrix4(); own.computeTangents(); } for (const k of ["color", "tangent"]) if (g.attributes[k]) own.setAttribute(k, g.attributes[k]); g = own;
    }
    const { color, normal, position, tangent, uv } = g.attributes; turned.getNormalMatrix(world);
    for (let i = 0; i < count; i += 1) {
      p.fromBufferAttribute(position, i).applyMatrix4(world); const s = (first + i) * 3; spots[s] = p.x; spots[s + 1] = p.y; spots[s + 2] = p.z; let at = places.next(); places.data[at] = p.x; places.data[at + 1] = p.y; places.data[at + 2] = p.z; places.data[at + 3] = 1;
      n.fromBufferAttribute(normal, i).applyNormalMatrix(turned); at = looks.next(); looks.data[at] = uv ? uv.getX(i) : 0; looks.data[at + 1] = uv ? uv.getY(i) : 0; looks.data[at + 2] = small(n, 4095);
      if (tangent) { t.fromBufferAttribute(tangent, i).transformDirection(world); looks.data[at + 3] = t.lengthSq() > 0.5 ? small(t, 2047) + (tangent.getW(i) < 0 ? 8388608 : 0) : -1; } else looks.data[at + 3] = -1;
      if (colors) { at = colors.next(); if (color) { colors.data[at] = color.getX(i); colors.data[at + 1] = color.getY(i); colors.data[at + 2] = color.getZ(i); colors.data[at + 3] = color.itemSize > 3 ? color.getW(i) : 1; } else colors.data.fill(1, at, at + 4); }
      kinds.data[kinds.next()] = kind;
    }
    const list = g.index, all = list ? list.count : count; for (let i = 0; i < all; i += 1) { const j = back ? i - (i % 3) + 2 - (i % 3) : i; index[corner + i] = first + (list ? list.getX(j) : j); }
    first += count; corner += all; since += count; if (since > 1.5e6) { since = 0; await turn(); if (stop()) return false; }
  }
  for (const pen of [looks, colors, places, kinds]) pen?.send(); await turn(); if (stop()) return false;

  /* the tree the rays go down */
  const shape = new T.BufferGeometry(); shape.setAttribute("position", new T.BufferAttribute(spots, 3)); shape.setIndex(new T.BufferAttribute(index, 1));
  let tree = new MeshBVH(shape, { strategy: SAH, targetLeafSize: LEAF, indirect: true }); const order = tree._indirectBuffer, [root] = tree._roots; if (tree._roots.length !== 1) throw new Error("more than one tree"); tree = null; await turn(); if (stop()) return false;
  { const w = wide(order.length); room(renderer, to.bvh.index, w, w, 0, T.RGBAIntegerFormat, T.UnsignedIntType, "RGBA32UI"); const pen = new Pen(renderer, to.bvh.index, Uint32Array, 4); for (let i = 0; i < order.length; i += 1) { const at = pen.next(), from = order[i] * 3; pen.data[at] = index[from]; pen.data[at + 1] = index[from + 1]; pen.data[at + 2] = index[from + 2]; pen.data[at + 3] = 1; } pen.send(); free(index, order, spots); }
  {
    const u16 = new Uint16Array(root), u32 = new Uint32Array(root), f32 = new Float32Array(root), nodes = root.byteLength / BYTES_PER_NODE, w = 2 * Math.ceil(Math.sqrt(nodes / 2)), v = wide(nodes); room(renderer, to.bvh.bvhBounds, w, w, 0, T.RGBAFormat, T.FloatType, "RGBA32F"); room(renderer, to.bvh.bvhContents, v, v, 0, T.RGIntegerFormat, T.UnsignedIntType, "RG32UI");
    const edges = new Pen(renderer, to.bvh.bvhBounds, Float32Array, 4), holds = new Pen(renderer, to.bvh.bvhContents, Uint32Array, 2);
    for (let i = 0; i < nodes; i += 1) {
      const a = (i * BYTES_PER_NODE) / 4; for (const from of [a, a + 3]) { const at = edges.next(); edges.data[at] = f32[from]; edges.data[at + 1] = f32[from + 1]; edges.data[at + 2] = f32[from + 2]; edges.data[at + 3] = 0; }
      const at = holds.next(); if (IS_LEAF(a * 2, u16)) { holds.data[at] = LEAFNODE_MASK_32 | COUNT(a * 2, u16); holds.data[at + 1] = OFFSET(a, u32); } else { holds.data[at] = u32[a + 7]; holds.data[at + 1] = u32[a + 6]; }
    }
    edges.send(); holds.send(); free(root);
  }
  // The materials are looked up by their place in this list.
  tracer._updateFromResults(scene, camera, { materials, geometry: null, bvh: null, bvhChanged: false, needsMaterialIndexUpdate: false }); await turn(); return !stop();
}

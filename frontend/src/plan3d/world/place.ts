import * as THREE from "three";
import type { Building } from "./building";
import type { Desk, Feature, Pt } from "./geo";
import { clamp, Mass, mix, seeded, smooth } from "./mass";
import type { Box } from "../types";
import type { Town } from "./town";
// The real surroundings: the streets and houses that are there, over the satellite picture, up to where the globe takes over.
const WIDE: Record<string, number> = { motorway: 15, trunk: 13, primary: 12, secondary: 10.5, tertiary: 9, minor: 7, busway: 6, service: 4, track: 3, path: 1.8 };
const pick = <T>(list: T[], r: number) => list[Math.floor(r * list.length) % list.length];
const area = (ring: Pt[]) => { let a = 0; for (let i = 0; i < ring.length; i += 1) { const p = ring[i], q = ring[(i + 1) % ring.length]; a += p[0] * q[1] - q[0] * p[1]; } return a / 2; };
const middle = (ring: Pt[]): Pt => { let x = 0, y = 0; for (const p of ring) { x += p[0]; y += p[1]; } return [x / ring.length, y / ring.length]; };
const inside = (x: number, y: number, ring: Pt[]) => { let hit = false; for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) { const [a, b] = ring[i], [c, d] = ring[j]; if (b > y !== d > y && x < ((c - a) * (y - b)) / (d - b) + a) hit = !hit; } return hit; };
/** The tightest rectangle around a shape: middle, half sides, direction of the first side. */
function boxOf(ring: Pt[]) { let best = { a: 1e12, x: 0, y: 0, w: 1, d: 1, c: 1, s: 0 }; for (let i = 0; i < ring.length; i += 1) { const p = ring[i], q = ring[(i + 1) % ring.length]; const l = Math.hypot(q[0] - p[0], q[1] - p[1]); if (l < 1) continue; const c = (q[0] - p[0]) / l, s = (q[1] - p[1]) / l; let l0 = 1e9, l1 = -1e9, m0 = 1e9, m1 = -1e9; for (const [x, y] of ring) { const u = x * c + y * s, v = -x * s + y * c; l0 = Math.min(l0, u); l1 = Math.max(l1, u); m0 = Math.min(m0, v); m1 = Math.max(m1, v); } const a = (l1 - l0) * (m1 - m0); if (a < best.a) { const u = (l0 + l1) / 2, v = (m0 + m1) / 2; best = { a, x: u * c - v * s, y: u * s + v * c, w: l1 - l0, d: m1 - m0, c, s }; } } return best; }
const nearestOn = (x: number, y: number, line: Pt[]) => { let best = { far: 1e9, x: 0, y: 0 }; for (let i = 1; i < line.length; i += 1) { const [a, b] = line[i - 1], [c, d] = line[i]; const dx = c - a, dy = d - b; const t = clamp(((x - a) * dx + (y - b) * dy) / (dx * dx + dy * dy || 1)); const px = a + dx * t, py = b + dy * t, far = Math.hypot(px - x, py - y); if (far < best.far) best = { far, x: px, y: py }; } return best; };
/** Solids that can stand at any angle. */
class Turned extends Mass { x = 0; z = 0; cos = 1; sin = 0; at(x: number, z: number, cos = 1, sin = 0) { this.x = x; this.z = z; this.cos = cos; this.sin = sin; return this; } tri(a: number[], b: number[], c: number[], color: string, foot = -99) { const f = ([x, y, z]: number[]) => [this.x + x * this.cos - z * this.sin, y, this.z + x * this.sin + z * this.cos]; super.tri(f(a), f(b), f(c), color, foot); } }
/** The satellite pictures are dark: the same lift for all of them. */
export function lift(canvas: HTMLCanvasElement) { const ink = canvas.getContext("2d", { willReadFrequently: true })!; const table = Uint8ClampedArray.from({ length: 256 }, (_, i) => 255 * Math.min(1, 1.34 * (i / 255) ** 0.88)); const all = ink.getImageData(0, 0, canvas.width, canvas.height); const d = all.data; for (let i = 0; i < d.length; i += 4) { const r = table[d[i]], g = table[d[i + 1]], b = table[d[i + 2]], m = (r * 0.3 + g * 0.55 + b * 0.15) * 0.3; d[i] = r * 0.7 + m; d[i + 1] = g * 0.7 + m; d[i + 2] = b * 0.7 + m; } ink.putImageData(all, 0, 0); return all; }

const VERT = "attribute vec2 spot;varying vec2 u,g;varying float far;void main(){u=uv;g=spot;vec4 w=modelViewMatrix*vec4(position,1.);far=-w.z;gl_Position=projectionMatrix*w;}";
const FRAG = `uniform sampler2D map,city,land;uniform vec2 wide;uniform float own,up,show,night,fine,near0,near1;uniform vec3 light,haze;varying vec2 u,g;varying float far;
float hs(vec2 p){return fract(sin(dot(p,vec2(12.7,78.2)))*4375.5);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1.,0.)),f.x),mix(hs(i+vec2(0.,1.)),hs(i+1.),f.x),f.y);}
void main(){vec4 c=texture2D(map,u);vec2 e=min(u,1.-u);float a=smoothstep(0.,.13,min(e.x,e.y))*c.a;
vec3 k=c.rgb;if(fine>0.)k*=.88+.13*vn(g*.35)+.11*vn(g*2.1);
vec2 q=g/wide.x+.5,r=g/wide.y+.5;vec2 qe=min(q,1.-q);vec3 l=mix(texture2D(land,r).rgb,texture2D(city,q).rgb,smoothstep(0.,.15,min(qe.x,qe.y)));float shine=max(0.,dot(l,vec3(.45,.4,.15))-.035);
float bright=dot(c.rgb,vec3(.3,.5,.2));vec3 o=k*light+vec3(1.,.68,.34)*shine*night*(fine>0.?.01:mix(.035+min(.7,2.4*max(0.,bright-dot(texture2D(map,u,4.).rgb,vec3(.3,.5,.2)))),.04+1.15*pow(smoothstep(.03,.34,bright),1.5),up));
o=mix(o,haze,smoothstep(near0,near1,far));gl_FragColor=vec4(o,a*show*own);
#include <colorspace_fragment>
}`;

export class Place {
  /** The middle of our building. */
  hx = 0; hz = 0;
  /** Where the street brings the electricity. */ pole = new THREE.Vector3();
  scene = new THREE.Scene(); things = new THREE.Group(); front: Pt = [0, 1]; unit = 0.95; 
  /** Brings the city, the region and the country, the first time the view goes that far. */
  beyond: () => void = () => undefined;
  /** It would stand in front of the open house. */ post?: THREE.Mesh;
  private near = { value: 1 };
  /** The tone laid over the picture near the house. */
  wash = "rgba(158,155,140,.62)";
  private c: Pt = [0, 0]; private look: Record<string, THREE.IUniform>; private made: Array<{ dispose(): void }> = []; private movers: Array<{ mesh: THREE.Object3D; line: Pt[]; len: number[]; at: number; pace: number }> = []; private shade = new THREE.ShadowMaterial({ opacity: 0.34, color: "#101428" });
  constructor() { const none = new THREE.Texture(); this.look = { city: { value: none }, land: { value: none }, wide: { value: new THREE.Vector2(1, 1) }, show: { value: 1 }, up: { value: 0 }, night: { value: 0 }, near0: { value: 1 }, near1: { value: 2 }, light: { value: new THREE.Color() }, haze: { value: new THREE.Color() } }; }
  /** Metres east and south of the marked point, to where they are around the house. */
  spot(e: number, s: number): Pt { const a = e - this.c[0], b = s - this.c[1], [fe, fs] = this.front; return [this.hx + this.unit * (a * fs - b * fe), this.hz + this.unit * (a * fe + b * fs)]; }
  /** The way the camera stands when north is up. */
  get north() { return Math.atan2(-this.front[0], this.front[1]); }

  private sheet(canvas: HTMLCanvasElement, size: number, order: number, fine: boolean, sharp: number) {
    const map = new THREE.CanvasTexture(canvas); map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = sharp; map.generateMipmaps = true; map.minFilter = THREE.LinearMipmapLinearFilter; const h = size / 2; const g = new THREE.BufferGeometry(); const p: number[] = [], spot: number[] = [];
    for (const [e, s] of [[-h, h], [h, h], [h, -h], [-h, -h]]) { const [x, z] = this.spot(e, s); p.push(x, -0.06, z); spot.push(e, s); }
    g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); g.setAttribute("spot", new THREE.Float32BufferAttribute(spot, 2)); g.setAttribute("uv", new THREE.Float32BufferAttribute([0, 0, 1, 0, 1, 1, 0, 1], 2)); g.setIndex([0, 1, 2, 0, 2, 3]);
    const look = new THREE.ShaderMaterial({ uniforms: { ...this.look, map: { value: map }, fine: { value: fine ? 1 : 0 }, own: fine ? this.near : { value: 1 } }, vertexShader: VERT, fragmentShader: FRAG, transparent: true, depthTest: false, depthWrite: false }); const mesh = new THREE.Mesh(g, look); mesh.frustumCulled = false; mesh.renderOrder = order; this.scene.add(mesh); this.made.push(map, g, look);
  }

  /** `ours`: all the ground of the home, its garden too. */
  async load(desk: Desk, { lat, lon }: { lat: number; lon: number }, town: Town, block: Building, home: Box, flat: boolean, light: boolean, sharp: number) {
    const reach = light ? 340 : 480;
    const [streets, homes, base] = await Promise.all([desk.around(lat, lon, 900, "streets", ["transportation", "water", "waterway", "landcover", "landuse", "park"]), desk.around(lat, lon, reach, "houses", ["building"]).catch(() => ({ building: [] as Feature[] })), desk.mosaic(lat, lon, 14, light ? 4 : 5)]);
    if (!base.ok) throw new Error("no pictures");
    if (desk.gone) return;
    const pixels = lift(base.canvas); const tone = (e: number, s: number) => { const k = pixels.width; const x = clamp(Math.floor((e / base.size + 0.5) * k), 0, k - 1), y = clamp(Math.floor((s / base.size + 0.5) * k), 0, k - 1), i = (y * k + x) * 4; return [pixels.data[i], pixels.data[i + 1], pixels.data[i + 2]]; };
    // One shape per building, the largest when two tiles share it.
    const shapes = new Map<string, { ring: Pt[]; size: number; props: Record<string, any> }>(); let n = 0;
    for (const f of homes.building) { if (f.props.is_underground) continue; f.rings.forEach((ring, i) => { const size = area(ring); if (size < 9) return; const key = `${f.props.id ?? n++}-${i}`; const was = shapes.get(key); if (!was || was.size < size) shapes.set(key, { ring, size, props: f.props }); }); }
    const roads = streets.transportation.filter((f) => f.type === 2 && WIDE[String(f.props.class)] && f.props.brunnel !== "tunnel").map((f) => ({ kind: String(f.props.class), wide: WIDE[String(f.props.class)], lines: f.rings }));
    // Our house takes the place of the one that was marked, looking at its street.
    let mine: string | null = null, close = 22; for (const [key, one] of shapes) { const [x, y] = middle(one.ring); const far = inside(0, 0, one.ring) ? 0 : Math.hypot(x, y); if (far < close && one.size < (flat ? 7000 : 1500)) { close = far; mine = key; } }
    const spot = mine ? boxOf(shapes.get(mine)!.ring) : null; this.c = spot ? [spot.x, spot.y] : [0, 0]; if (mine) shapes.delete(mine);
    let street = { far: 1e9, x: 0, y: 1, wide: 7 }; for (const one of roads) if (!["path", "service", "track"].includes(one.kind)) for (const line of one.lines) { const at = nearestOn(this.c[0], this.c[1], line); if (at.far < street.far) street = { ...at, wide: one.wide }; }
    if (street.far < 400 && street.far > 0.5) this.front = [(street.x - this.c[0]) / street.far, (street.y - this.c[1]) / street.far]; else { this.front = [0, 1]; street.far = 18; }
    // Our building stands as the real one does, with the side nearest to the street as its front.
    if (spot) {
      const k = this.front[0] * spot.c + this.front[1] * spot.s; const m = -this.front[0] * spot.s + this.front[1] * spot.c;
      this.unit = clamp(Math.max(block.w, block.d) / Math.max(spot.w, spot.d), 0.85, 1.2);
      this.front = Math.abs(k) > Math.abs(m) ? [spot.c * Math.sign(k), spot.s * Math.sign(k)] : [-spot.s * Math.sign(m), spot.c * Math.sign(m)];
    }
    this.hx = block.x; this.hz = block.z; this.scene.position.y = this.things.position.y = -block.drop;
    const x0 = Math.min(home.x, block.x - block.w / 2) - 1; const x1 = Math.max(home.x + home.w, block.x + block.w / 2) + 1; const z0 = Math.min(home.z, block.z - block.d / 2) - 1; const z1 = Math.max(home.z + home.d, block.z + block.d / 2) + (flat ? 3.4 : 1.2);
    const ours = [[x0, z0], [x1, z0], [x1, z1], [x0, z1]] as Pt[]; const clash = (ring: Pt[]) => { const there = ring.map(([a, b]) => this.spot(a, b)); return there.some(([x, z]) => inside(x, z, ours)) || ours.some(([x, z]) => inside(x, z, there)) || inside(this.hx, this.hz, there); };
    for (const [key, one] of shapes) { const [x, y] = middle(one.ring); if ((Math.hypot(x - this.c[0], y - this.c[1]) < 110 || inside(this.c[0], this.c[1], one.ring)) && clash(one.ring)) shapes.delete(key); }

    /* the ground, painted */
    const paint = (px: number, size: number, close_: boolean) => {
      const canvas = document.createElement("canvas"); canvas.width = canvas.height = px; const ink = canvas.getContext("2d")!; const k = px / size; ink.imageSmoothingQuality = "high"; const at = base.canvas.width / base.size;
      ink.drawImage(base.canvas, base.canvas.width / 2 - (size / 2) * at, base.canvas.width / 2 - (size / 2) * at, size * at, size * at, 0, 0, px, px); ink.setTransform(k, 0, 0, k, px / 2, px / 2); ink.lineJoin = ink.lineCap = "round";
      const trace = (rings: Pt[][], shut: boolean) => { ink.beginPath(); for (const ring of rings) { ring.forEach(([x, y], i) => (i ? ink.lineTo(x, y) : ink.moveTo(x, y))); if (shut) ink.closePath(); } };
      if (close_) { ink.fillStyle = this.wash; ink.fillRect(-size, -size, size * 2, size * 2); }
      for (const f of [...streets.landcover, ...streets.landuse, ...streets.park]) { const c = f.props.class; const color = c === "grass" || c === "park" || f.props.class === "nature_reserve" ? "rgba(126,150,92,.5)" : c === "wood" ? "rgba(88,116,70,.5)" : c === "pitch" ? "rgba(112,154,84,.8)" : c === "sand" ? "rgba(222,205,160,.8)" : c === "playground" ? "rgba(205,170,120,.6)" : null; if (!color || f.type !== 3) continue; trace(f.rings, true); ink.fillStyle = color; ink.fill("evenodd"); }
      for (const f of streets.water) { trace(f.rings, true); ink.fillStyle = f.props.class === "swimming_pool" ? "#6fbdd0" : "rgba(74,112,124,.92)"; ink.fill("evenodd"); }
      for (const f of streets.waterway) { trace(f.rings, false); ink.strokeStyle = "rgba(74,112,124,.9)"; ink.lineWidth = f.props.class === "river" ? 12 : 3; ink.stroke(); }
      // The paved yard around each house, and the shade at its foot.
      if (close_) for (const one of shapes.values()) { trace([one.ring], true); ink.strokeStyle = "rgba(196,186,168,.5)"; ink.lineWidth = 5; ink.stroke(); ink.strokeStyle = "rgba(40,38,40,.22)"; ink.lineWidth = 1.6; ink.stroke(); }
      const order = [...roads].sort((a, b) => a.wide - b.wide);
      for (const one of order) if (one.wide > 5) { trace(one.lines, false); ink.strokeStyle = "#bdb6aa"; ink.lineWidth = one.wide + 4; ink.stroke(); }
      for (const one of order) { trace(one.lines, false); ink.strokeStyle = one.wide < 3 ? "rgba(200,190,170,.75)" : one.wide < 5 ? "#85827f" : "#66656a"; ink.lineWidth = one.wide; ink.stroke(); }
      if (close_) for (const one of order) if (one.wide > 6) { trace(one.lines, false); ink.lineCap = "butt"; ink.strokeStyle = one.wide > 8.5 ? "rgba(240,214,130,.85)" : "rgba(235,232,222,.5)"; ink.lineWidth = 0.16; ink.setLineDash(one.wide > 8.5 ? [] : [2.5, 4]); ink.stroke(); ink.setLineDash([]); ink.lineCap = "round"; }
      return canvas;
    };
    this.sheet(base.canvas, base.size, 10, false, sharp); this.sheet(paint(light ? 1024 : 2048, 1700, false), 1700, 11, true, sharp); this.sheet(paint(light ? 1536 : 3072, 420, true), 420, 12, true, sharp);

    /* the houses */
    const solid = new Turned(), lit = new Turned(), rnd = seeded(23); const walls = ["#efe6d8", "#e6d8c4", "#f4efe6", "#d9cbb8", "#e9ddd0", "#cfd3cf", "#dcc7ab", "#f1ece2", "#c9b7a0"]; const k = new THREE.Color(), warm = new THREE.Color(), hsl = { h: 0, s: 0, l: 0 };
    const roofTone = (e: number, s: number, big: boolean) => { const [r, g, b] = tone(e, s); k.setRGB(r / 255, g / 255, b / 255, THREE.SRGBColorSpace); const red = r > g * 1.1; warm.set(red ? pick(["#b7694a", "#a85f45", "#c27a58", "#9c5a44"], rnd()) : big ? pick(["#c9c8c4", "#b5b6b6", "#d8d4cc"], rnd()) : pick(["#a39d95", "#8d8a86", "#b08069", "#9b8f84", "#bcb5aa"], rnd())); k.lerp(warm, 0.55); k.getHSL(hsl); k.setHSL(hsl.h, hsl.s * 1.05, clamp(hsl.l, 0.12, 0.72)); return `#${k.getHexString()}`; };
    const window_ = (a: Pt, b: Pt, mid: Pt, floors: number, tall: number) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (l < 3.4) return; const dx = (b[0] - a[0]) / l, dz = (b[1] - a[1]) / l; let nx = -dz, nz = dx; if ((a[0] - mid[0]) * nx + (a[1] - mid[1]) * nz < 0) { nx = -nx; nz = -nz; } const many = Math.min(9, Math.floor(l / 3.3)); lit.at(0, 0); for (let f = 0; f < Math.min(floors, 16); f += 1) for (let i = 0; i < many; i += 1) { if (rnd() < 0.2) continue; const m = ((i + 0.5) / many) * l, h = 0.6, y = f * tall + 0.95; const x = a[0] + dx * m + nx * 0.05, z = a[1] + dz * m + nz * 0.05; const p = (s: number, up: number) => [x + dx * h * s, y + up, z + dz * h * s]; lit.quad(p(-1, 0), p(1, 0), p(1, 1.05), p(-1, 1.05), rnd() < 0.42 ? pick(["#ffd896", "#ffc673", "#ffe6b8", "#fff0d2"], rnd()) : "#48525f"); } };
    const U = this.unit;
    for (const one of shapes.values()) {
      const box = boxOf(one.ring); const far = Math.hypot(box.x - this.c[0], box.y - this.c[1]); const floorsKnown = Number(one.props.num_floors) || 0; const big = one.size > 420;
      const floors = floorsKnown || (one.props.height ? Math.max(1, Math.round(one.props.height / 3)) : big ? (rnd() < 0.3 ? 3 : 2) : rnd() < 0.27 && one.size > 60 ? 2 : 1); const high = (Number(one.props.height) || floors * 2.85 + (floors > 1 ? 0.2 : 0)) * U; const wall = pick(walls, rnd()), roof = roofTone(box.x, box.y, big);
      const there = one.ring.map(([a, b]) => this.spot(a, b)); const [mx, mz] = this.spot(box.x, box.y);
      if (one.size / box.a > 0.76 && one.size < 420 && floors < 4) {
        const [ox, oz] = this.spot(box.x + box.c, box.y + box.s); const c = (ox - mx) / U, s = (oz - mz) / U; const w = box.w * U, d = box.d * U; solid.at(mx, mz, c, s); solid.box(0, -0.08, 0, w, high, d, wall); const small = Math.min(w, d);
        if (rnd() < 0.14) { solid.box(0, high - 0.02, 0, w, 0.5, d, wall, roof); } else solid.roof(0, high, 0, w + 0.7, d + 0.7, clamp(small * 0.2, 0.5, 2.1), roof, rnd() < 0.42, wall);
        if (rnd() < 0.3) solid.box((rnd() - 0.5) * w * 0.5, high + 0.1, (rnd() - 0.5) * d * 0.3, 1.1, 1.3, 1.1, "#5b86a6"); // the water tank
        if (far < 210) { const corner = (a: number, b: number): Pt => [mx + (a * w * c) / 2 - (b * d * s) / 2, mz + (a * w * s) / 2 + (b * d * c) / 2]; const q = [corner(-1, -1), corner(1, -1), corner(1, 1), corner(-1, 1)]; q.forEach((p, i) => window_(p, q[(i + 1) % 4], [mx, mz], floors, 2.85 * U)); }
      } else {
        solid.at(0, 0); there.forEach((p, i) => { const q = there[(i + 1) % there.length]; solid.quad([p[0], -0.08, p[1]], [q[0], -0.08, q[1]], [q[0], high, q[1]], [p[0], high, p[1]], wall, -0.05); });
        for (const t of THREE.ShapeUtils.triangulateShape(there.map(([x, z]) => new THREE.Vector2(x, z)), [])) { const [a, b, c] = t.map((i) => [there[i][0], high, there[i][1]]); solid.tri(a, c, b, roof); }
        if (big) { solid.at(mx, mz); solid.box(0, high, 0, 3.2, 1.4, 2.4, "#c9c6c0"); }
        if (far < 260) there.forEach((p, i) => window_(p, there[(i + 1) % there.length], [mx, mz], floors, high / floors));
      }
    }
    solid.at(0, 0);
    const front = block.z + block.d / 2; const edge = clamp((street.far - street.wide / 2 + 0.3) * U + this.hz, z1 + 0.5, this.hz + 46);
    solid.flat(block.door, -0.04, (front + edge) / 2, flat ? 1.8 : 1.3, edge - front, "#d3cbbd");
    const pole = Math.min(edge - 1, z1 + 5); this.pole.set(x0 - 1, 6.1 - block.drop, pole);
    const post = new Turned(); if (!flat) { post.box(x0 - 1, -0.08, pole, 0.24, 6.6, 0.24, "#8b8780"); post.box(x0 - 1, 5.9, pole, 0.16, 0.14, 2.2, "#77736c"); }
    const look = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }); const body = new THREE.Mesh(solid.geometry(), look); body.castShadow = body.receiveShadow = true; const glass = new THREE.Mesh(lit.geometry(), town.glow); const floor = new THREE.Mesh(new THREE.PlaneGeometry(900, 900).rotateX(-Math.PI / 2).translate(this.hx, -0.055, this.hz), this.shade); floor.receiveShadow = true; this.post = flat ? undefined : new THREE.Mesh(post.geometry(), look); if (this.post) { this.post.castShadow = true; this.things.add(this.post); } this.things.add(body, glass, floor); this.made.push(body.geometry, glass.geometry, look, floor.geometry);

    /* what is free: trees where the picture is green, lamps and cars on the streets */
    const M = 1024, span = 800; const mask = document.createElement("canvas"); mask.width = mask.height = M; const ink = mask.getContext("2d", { willReadFrequently: true })!; ink.setTransform(M / span, 0, 0, M / span, M / 2, M / 2); ink.strokeStyle = ink.fillStyle = "#fff"; ink.lineCap = "round"; const draw = (ring: Pt[], shut: boolean) => { ink.beginPath(); ring.forEach(([x, y], i) => (i ? ink.lineTo(x, y) : ink.moveTo(x, y))); if (shut) { ink.closePath(); ink.fill(); } ink.stroke(); };
    ink.lineWidth = 2.6; for (const one of shapes.values()) draw(one.ring, true); for (const f of streets.water) f.rings.forEach((ring) => draw(ring, true)); for (const f of streets.landuse) if (f.props.class === "pitch") f.rings.forEach((ring) => draw(ring, true)); for (const one of roads) { ink.lineWidth = one.wide + 1.6; one.lines.forEach((line) => draw(line, false)); }
    const busy = ink.getImageData(0, 0, M, M).data; const free = (e: number, s: number) => { const x = Math.floor((e / span + 0.5) * M), y = Math.floor((s / span + 0.5) * M); return x >= 0 && y >= 0 && x < M && y < M && busy[(y * M + x) * 4 + 3] < 20; };
    const trees: number[][] = []; const lot = (x: number, z: number, pad: number) => x > x0 - pad && x < x1 + pad && z > z0 - pad && z < z1 + pad; const most = light ? 700 : 1700;
    /** Nothing tall between the front of the home and the viewer. */
    const sight = (x: number, z: number) => z > front - 3 && z < Math.max(edge + 4, z1 + 20) && x > x0 - 9 && x < x1 + 9;
    for (let i = 0; i < 26000 && trees.length < most; i += 1) { const far = Math.sqrt(rnd()) * (i % 3 ? 390 : 150), a = rnd() * 6.283; const e = this.c[0] + Math.cos(a) * far, s = this.c[1] + Math.sin(a) * far; if (!free(e, s)) continue; const [r, g, b] = tone(e, s); const green = clamp((g / Math.max(1, r) - 0.93) * 5) * clamp((g / Math.max(1, b) - 0.98) * 6) * smooth(165, 95, g); if (rnd() > 0.03 + green * 0.9) continue; const [x, z] = this.spot(e, s); if (lot(x, z, 2.2) || sight(x, z)) continue; trees.push([x, z, (0.75 + rnd() * 0.85 + green * 0.5) * U]); }
    const lamps: number[][] = []; for (const one of roads) if (one.wide > 6) for (const line of one.lines) { let gone = rnd() * 20, side = 1; for (let i = 1; i < line.length; i += 1) { const [a, b] = line[i - 1], [c, d] = line[i]; const l = Math.hypot(c - a, d - b); for (; gone < l; gone += 17) { const t = gone / l; const nx = -(d - b) / l, ny = (c - a) / l; side = -side; const off = one.wide / 2 + 1.1; const e = a + (c - a) * t + nx * off * side, s = b + (d - b) * t + ny * off * side; const far = Math.hypot(e - this.c[0], s - this.c[1]); if (far > 330) continue; const [x, z] = this.spot(e, s); if (lot(x, z, 3)) continue; if (side > 0 && lamps.length < (light ? 90 : 220) && far < 260) lamps.push([x, z]); else if (rnd() < 0.3 && !sight(x, z)) trees.push([x, z, (0.55 + rnd() * 0.35) * U]); } gone -= l; } }
    lamps.sort((a, b) => Math.hypot(a[0] - this.hx, a[1] - this.hz) - Math.hypot(b[0] - this.hx, b[1] - this.hz)); if (trees.length) town.addTrees(trees, rnd, this.things); town.addLamps(lamps, this.things);
    const lanes = roads.filter((one) => one.wide > 6).flatMap((one) => one.lines).map((line) => { const len = [0]; for (let i = 1; i < line.length; i += 1) len.push(len[i - 1] + Math.hypot(line[i][0] - line[i - 1][0], line[i][1] - line[i - 1][1])); const [x, y] = middle(line); return { line, len, far: Math.hypot(x - this.c[0], y - this.c[1]) }; }).filter((one) => one.len.at(-1)! > 70 && one.far < 420).sort((a, b) => a.far - b.far).slice(0, 26);
    for (let i = 0; i < Math.min(light ? 8 : 18, lanes.length); i += 1) { const one = lanes[i]; const back = i % 2 === 1; const line = back ? [...one.line].reverse() : one.line; const total = one.len.at(-1)!; const len = back ? [...one.len].reverse().map((v) => total - v) : one.len; const mesh = town.car(rnd); mesh.scale.setScalar(U); this.things.add(mesh); this.movers.push({ mesh, line, len, at: rnd() * total, pace: 6 + rnd() * 5 }); }

    /* the city, the region, the country */
    const layers = [[12, 1], [10, 2], [8, 3], [6, 4]]; const size = light ? 4 : 5;
    this.beyond = () => { this.beyond = () => undefined; void Promise.all([...layers.map(async ([z, down]) => { const one = await desk.mosaic(lat, lon, z, size); if (!one.ok || desk.gone) return; lift(one.canvas); this.sheet(one.canvas, one.size, 10 - down, false, sharp); }), ...([[8, "city", "x"], [6, "land", "y"]] as const).map(async ([z, name, axis]) => { const one = await desk.mosaic(lat, lon, z, 4, "lights"); if (!one.ok || desk.gone) return; const map = new THREE.CanvasTexture(one.canvas); map.flipY = false; map.colorSpace = THREE.SRGBColorSpace; this.look[name].value = map; this.look.wide.value[axis] = one.size; this.made.push(map); })]).catch(() => undefined); };
  }

  update(at: { dt: number; night: number; grey: number; sun: THREE.Color; fog: THREE.Fog; show: number; high: number; day: number; metres: number }) {
    const { look } = this; this.near.value = 1 - smooth(2600, 6500, at.metres); look.night.value = at.night; look.up.value = smooth(60000, 500000, at.metres); look.show.value = at.show; (look.haze.value as THREE.Color).copy(at.fog.color); look.near0.value = at.fog.near; look.near1.value = at.fog.far; const light = look.light.value as THREE.Color; light.copy(at.sun).lerp(new THREE.Color("#ffffff"), 0.55).multiplyScalar(mix(1.02, 0.8, at.grey)).lerp(new THREE.Color("#3a4475"), at.night); const far = 0.05 + 1.25 * at.day; light.lerp(new THREE.Color(far, far, far), at.high);
    this.shade.opacity = mix(0.36, 0.2, at.night) * mix(1, 0.4, at.grey);
    for (const one of this.movers) { const total = one.len.at(-1)!; one.at = (one.at + one.pace * at.dt) % total; let i = 1; while (i < one.len.length - 1 && one.len[i] < one.at) i += 1; const [a, b] = one.line[i - 1], [c, d] = one.line[i]; const l = one.len[i] - one.len[i - 1] || 1, t = (one.at - one.len[i - 1]) / l; const dx = (c - a) / l, dy = (d - b) / l; const [x, z] = this.spot(a + (c - a) * t - dy * 1.7, b + (d - b) * t + dx * 1.7); const [x2, z2] = this.spot(a + (c - a) * t - dy * 1.7 + dx, b + (d - b) * t + dx * 1.7 + dy); one.mesh.position.set(x, -0.05, z); one.mesh.rotation.y = -Math.atan2(z2 - z, x2 - x); one.mesh.scale.setScalar(this.unit * Math.max(0.01, smooth(0, 6, Math.min(one.at, total - one.at)))); }
  }

  dispose() {
    for (const one of this.made) one.dispose();
    this.shade.dispose();
    this.things.traverse((one) => { const mesh = one as THREE.Mesh; mesh.geometry?.dispose(); if (one instanceof THREE.InstancedMesh) one.dispose(); const look = mesh.material as (THREE.Material & { map?: THREE.Texture | null }) | undefined; look?.map?.dispose(); look?.dispose(); });
  }
}

// House pets for HomeDeck: Waffle (dog), Mochi (cat), Pesto (parrot), Nook (a little house) and Deck (a robot whose head is the panel). They share one skeleton, one face and the same moods.
import { THING_MOODS, things } from "./things.js";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

const { cos, sin, PI, sqrt, max, min, exp } = Math;
const clamp = (v, a = 0, b = 1) => min(b, max(a, v));

/* ---------- bodies turned on a lathe ---------- */
/** An egg that is wide below: the radius and the height at the angle a, from the top. */
const egg = ({ w, h, k = 0, tip = 0 }) => (a) => { const c = cos(a), up = max(0, c); return [w * sin(a) * (1 + k * c) * (1 - tip * up * up), h + h * c + tip * h * 0.9 * up ** 6]; };
function lathe(shape, across = 72, down = 56) {
  const g = new THREE.SphereGeometry(1, across, down), p = g.attributes.position, n = g.attributes.normal, uv = g.attributes.uv;
  for (let i = 0; i < p.count; i += 1) {
    const a = clamp((1 - uv.getY(i)) * PI, 0.001, PI - 0.001), f = uv.getX(i) * PI * 2, [r, y] = shape(a), [r2, y2] = shape(a + 0.004), [r1, y1] = shape(a - 0.004);
    let nr = -(y2 - y1), ny = r2 - r1; const l = Math.hypot(nr, ny) || 1; nr /= l; ny /= l;
    p.setXYZ(i, -r * cos(f), y, r * sin(f)); n.setXYZ(i, -nr * cos(f), ny, nr * sin(f));
  }
  return g;
}
/** How far to the front such a body goes at x, y. */
function front(shape, x, y) { let a = 0.01, b = PI - 0.01; for (let i = 0; i < 26; i += 1) { const m = (a + b) / 2; if (shape(m)[1] > y) a = m; else b = m; } const r = shape(a)[0]; return sqrt(max(0.0004, r * r - x * x)); }

/* ---------- the face, drawn on a small canvas laid over the front ---------- */
class Face {
  constructor(style, at, { w, h, y }) {
    this.style = style; this.c = document.createElement("canvas"); this.c.width = 1024; this.c.height = 640; this.q = this.c.getContext("2d"); this.t = new THREE.CanvasTexture(this.c); this.t.colorSpace = THREE.SRGBColorSpace; this.t.anisotropy = 4;
    const g = new THREE.PlaneGeometry(w, h, 80, 50), p = g.attributes.position; for (let i = 0; i < p.count; i += 1) { const x = p.getX(i), yy = p.getY(i) + y; p.setXYZ(i, x, yy, at(x, yy) + (style.off ?? 0.02)); }
    this.mesh = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map: this.t, transparent: true, depthWrite: false, toneMapped: false })); this.mesh.renderOrder = 5; this.was = "";
  }
  draw(s) {
    const key = [s.open, s.joy, s.sleep, s.lx, s.ly, s.brow, s.smile, s.mouth, s.blush].map((v) => v.toFixed(2)).join(); if (key === this.was) return; this.was = key;
    const { q, style } = this, { dx, ey, rx, ry, my } = style; q.clearRect(0, 0, 1024, 640); q.lineCap = q.lineJoin = "round";
    for (const side of [-1, 1]) {
      const x = 512 + side * dx, look = [s.lx * 15, -s.ly * 13];
      const cheek = q.createRadialGradient(x + side * rx * 1.05, ey + ry * 1.25, 0, x + side * rx * 1.05, ey + ry * 1.25, 78); cheek.addColorStop(0, style.cheek); cheek.addColorStop(1, style.cheek.replace(/[\d.]+\)$/, "0)")); q.globalAlpha = clamp(0.45 + s.blush * 0.55); q.fillStyle = cheek; q.fillRect(x + side * rx - 100, ey - 10, 200, 260); q.globalAlpha = 1;
      const arc = s.sleep > 0.5 ? 1 : s.joy > 0.5 ? -1 : 0, open = clamp(s.open, 0, 1.15);
      if (arc || open < 0.12) { q.strokeStyle = style.ink; q.lineWidth = 24; q.beginPath(); const up = arc < 0 ? -1 : 0.62, y0 = ey + (arc < 0 ? 22 : 8); q.moveTo(x - rx * 0.95, y0); q.quadraticCurveTo(x, y0 + up * 84, x + rx * 0.95, y0); q.stroke(); }
      else {
        q.save(); q.translate(x + look[0] * 0.55, ey + look[1] * 0.55); q.scale(1, open); q.beginPath(); q.ellipse(0, 0, rx, ry, 0, 0, 7); const g = q.createLinearGradient(0, -ry, 0, ry); g.addColorStop(0, style.ink); g.addColorStop(0.5, style.ink); g.addColorStop(1, style.iris); q.fillStyle = g; q.fill(); q.clip();
        if (style.flat) { q.restore(); } else { const shine = q.createRadialGradient(look[0] * 0.5, ry * 0.75, 4, 0, ry * 0.75, rx * 0.95); shine.addColorStop(0, style.spark); shine.addColorStop(1, "rgba(255,255,255,0)"); q.globalAlpha = 0.6; q.fillStyle = shine; q.fillRect(-rx, -ry, rx * 2, ry * 2); q.globalAlpha = 1; q.fillStyle = "#fff";
        q.beginPath(); q.ellipse(-rx * 0.28 + look[0] * 0.6, -ry * 0.4 + look[1] * 0.4, rx * 0.34, ry * 0.29, -0.3, 0, 7); q.fill(); q.beginPath(); q.arc(rx * 0.36 + look[0] * 0.6, ry * 0.26, rx * 0.15, 0, 7); q.fill(); q.restore(); }
      }
      const b = clamp(Math.abs(s.brow) * 1.6); if (b > 0.05) { q.globalAlpha = b; q.strokeStyle = style.brow; q.lineWidth = 19; const by = ey - ry - 30 - max(0, s.brow) * 18, tilt = min(0, s.brow) * 24; q.beginPath(); q.moveTo(x - 58, by + (side < 0 ? -tilt : tilt) * 0.7); q.quadraticCurveTo(x, by - 13, x + 58, by + (side < 0 ? tilt : -tilt) * 0.7); q.stroke(); q.globalAlpha = 1; }
    }
    if (style.nose) { q.fillStyle = style.nose; q.beginPath(); q.ellipse(512, my - 46, 40, 27, 0, 0, 7); q.fill(); q.fillStyle = "rgba(255,255,255,.5)"; q.beginPath(); q.ellipse(501, my - 56, 14, 7, -0.2, 0, 7); q.fill(); }
    if (style.mute) { this.t.needsUpdate = true; return; }
    const mw = 62 + s.mouth * 18, bend = s.smile * 42, y = my + 8 - bend * 0.3; q.strokeStyle = style.ink; q.lineWidth = 18;
    if (s.mouth > 0.12) { const deep = 40 + s.mouth * 84, lips = new Path2D(); if (s.smile >= 0) { lips.moveTo(512 - mw, y); lips.quadraticCurveTo(512, y + 14, 512 + mw, y); lips.bezierCurveTo(512 + mw, y + deep, 512 - mw, y + deep, 512 - mw, y); } else lips.ellipse(512, y + 16, 24 + s.mouth * 16, 16 + s.mouth * 34, 0, 0, 7); lips.closePath(); q.fillStyle = style.inside; q.fill(lips); q.save(); q.clip(lips); q.fillStyle = style.tongue; q.beginPath(); q.ellipse(512, y + deep * 0.92, mw * 0.72, deep * 0.42, 0, 0, 7); q.fill(); q.restore(); q.lineWidth = 9; q.stroke(lips); }
    else if (style.w && s.smile > 0) { const m = mw * 0.95, h = y - 4; q.lineWidth = 15; q.beginPath(); q.moveTo(512, h - 20); q.lineTo(512, h); q.quadraticCurveTo(512 - m * 0.35, h + bend * 0.95, 512 - m, h - 2); q.moveTo(512, h); q.quadraticCurveTo(512 + m * 0.35, h + bend * 0.95, 512 + m, h - 2); q.stroke(); }
    else { q.beginPath(); q.moveTo(512 - mw * 0.8, y); q.quadraticCurveTo(512, y + bend * 1.35, 512 + mw * 0.8, y); q.stroke(); }
    this.t.needsUpdate = true;
  }
}

/* ---------- the pets ---------- */
const soft = (color, more = {}) => new THREE.MeshPhysicalMaterial({ color, roughness: 0.55, clearcoat: 0.35, clearcoatRoughness: 0.45, ...more });
const ball = (m, x, y, z, sx, sy = sx, sz = sx) => { const o = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 28), m); o.position.set(x, y, z); o.scale.set(sx, sy, sz); return o; };
function limb(make, x, y, z, length) { const g = new THREE.Group(); g.position.set(x, y, z); g.add(...make); g.userData.length = length; return g; }

/** A skin in one color with others over it: `marks` is a list of [color, how much of it (0 to 1) at x, y, z]. */
function painted(g, base, marks, more) {
  const p = g.attributes.position, c = new THREE.Color(), all = new Float32Array(p.count * 3), inks = marks.map(([hex, at]) => [new THREE.Color(hex), at]);
  for (let i = 0; i < p.count; i += 1) { c.set(base); for (const [ink, at] of inks) c.lerp(ink, clamp(at(p.getX(i), p.getY(i), p.getZ(i)))); c.toArray(all, i * 3); }
  g.setAttribute("color", new THREE.BufferAttribute(all, 3)); return new THREE.Mesh(g, soft("#fff", { vertexColors: true, roughness: 0.42, clearcoat: 0.5, ...more }));
}
const edge = (v, soft_ = 0.06) => clamp(0.5 - v / soft_);
const oval = (x, y, cx, cy, rx, ry) => edge(Math.hypot((x - cx) / rx, (y - cy) / ry) - 1, 0.1);
const tube = (points, r, m) => new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map((v) => new THREE.Vector3(...v))), 40, r, 18), m);

/** The dog and the cat: a big head on a small body. */
function pal({ fur, dark, pale, body: bodyMarks = [], head: headMarks = [], collar, iris, spark, brow, ears, tail, snout = [0.34, 0.24, 0.27], charm }) {
  const root = new THREE.Group(), body = new THREE.Group(); root.add(body); const up = 0.64, skull = egg({ w: 1.0, h: 0.75, k: -0.1 }), trunk = egg({ w: 0.63, h: 0.5, k: -0.22 });
  body.add(painted(lathe(trunk, 96, 72).translate(0, 0.06, 0), fur, [[pale, (x, y, z) => (z > 0 ? oval(x, y, 0, 0.42, 0.36, 0.42) : 0)], ...bodyMarks]));
  const head = new THREE.Group(); body.add(head); head.add(painted(lathe(skull, 170, 130).translate(0, up, 0), fur, headMarks));
  const at = (x, y) => front(skull, x, y - up), my = 1.07, mz = at(0, my) - 0.05, [mx, mh, md] = snout; head.add(ball(soft(pale, { roughness: 0.42, clearcoat: 0.5 }), 0, my, mz, mx, mh, md));
  const muzzle = (x, y) => { const k = 1 - (x / mx) ** 2 - ((y - my) / mh) ** 2; return k > 0 ? mz + md * sqrt(k) : -9; };
  const flaps = ears(head, at), swing = tail(body);
  const ring = new THREE.Group(); ring.position.y = 0.8; const band = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.07, 16, 60), soft(collar)); band.rotation.x = PI / 2; const tag = charm(); tag.position.set(0, -0.12, 0.6); ring.add(band, tag); body.add(ring);
  const paw = soft(pale, { roughness: 0.42, clearcoat: 0.5 }), coat = soft(fur, { roughness: 0.42, clearcoat: 0.5 });
  const arms = [-1, 1].map((s) => { const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.115, 0.3, 10, 24), coat); arm.position.y = -0.22; return limb([arm, ball(paw, 0, -0.45, 0.01, 0.15, 0.14, 0.16)], s * 0.5, 0.74, 0.12, 0.6); }); body.add(...arms);
  const feet = [-1, 1].map((s) => ball(paw, s * 0.34, 0.11, 0.24, 0.23, 0.14, 0.31)); root.add(...feet);
  const face = new Face({ dx: 208, ey: 258, rx: 82, ry: 100, my: 438, ink: "#2b1a16", iris, spark, cheek: "rgba(242,120,100,0.6)", brow, w: true, inside: "#7c2d2b", tongue: "#f58d86", off: 0.016 }, (x, y) => max(at(x, y), muzzle(x, y)), { w: 1.6, h: 1.0, y: 1.24 }); head.add(face.mesh);
  return { root, body, arms, feet, face, hand: 0.5, fit: { night: [0, 2.06, 0, 0.92], scarf: [0.62, 0.8, 0.62], tilt: -0.03 }, move(s, t) { head.rotation.z = sin(t * 0.9) * 0.025 * (1 - s.night) + s.wag * 0.5; flaps(s, t); swing(s, t); ring.visible = s.cold < 0.3; } , nose: (m, r) => { const n = ball(m, 0, my + mh * 0.72, muzzle(0, my + mh * 0.72) + 0.02, ...r); head.add(n); return n; } };
}

function waffle() {
  const brown = "#8f5a38", ear = soft(brown, { roughness: 0.45, clearcoat: 0.45 });
  const pet = pal({ fur: "#e0a263", dark: brown, pale: "#fff2de", collar: "#d9604c", iris: "#8a4f2b", spark: "#ffc98d", brow: "#8f5a38",
    head: [["#fff2de", (x, y, z) => (z > 0 ? max(oval(x, y, 0, 1.02, 0.5, 0.36), edge(Math.abs(x) - 0.09 - max(0, y - 1.2) * 0.07, 0.05) * edge(1.1 - y, 0.1)) : 0)], [brown, (x, y, z) => (z > 0 ? oval(x, y, 0.47, 1.36, 0.33, 0.36) * edge(0.17 - x, 0.05) : 0)]],
    ears: (head) => { const flaps = [-1, 1].map((s) => { const g = new THREE.Group(); g.position.set(s * 0.7, 1.9, -0.02); const e = ball(ear, s * 0.13, -0.4, 0, 0.25, 0.48, 0.13); e.rotation.z = s * 0.12; g.add(e); head.add(g); return g; }); return (s, t) => flaps.forEach((g, i) => { const k = i ? 1 : -1; g.rotation.z = k * (0.3 + s.hop * 1.5 + s.joy * 0.22 - s.sad * 0.2 + sin(t * 1.6 + i) * 0.02) + s.wag * 0.8; g.rotation.y = -k * 0.2; }); },
    tail: (body) => { const g = new THREE.Group(); g.position.set(0.3, 0.42, -0.48); g.add(tube([[0, 0, 0], [0.28, 0.1, -0.04], [0.5, 0.34, 0]], 0.095, soft("#e0a263")), ball(soft("#fff2de"), 0.52, 0.38, 0, 0.125, 0.15, 0.12)); body.add(g); return (s, t) => { g.rotation.z = sin(t * (s.joy > 0.4 ? 19 : 6)) * (0.12 + s.joy * 0.3) * (1 - s.night) - s.sad * 0.7; }; },
    charm: () => { const g = new THREE.Group(), gold = soft("#f3bd55", { roughness: 0.25, metalness: 0.35 }), h = new THREE.Shape(); h.moveTo(-0.085, -0.1); h.lineTo(0.085, -0.1); h.lineTo(0.085, 0.02); h.lineTo(0.12, 0.02); h.lineTo(0, 0.13); h.lineTo(-0.12, 0.02); h.lineTo(-0.085, 0.02); g.add(new THREE.Mesh(new THREE.ExtrudeGeometry(h, { depth: 0.03, bevelEnabled: true, bevelSize: 0.015, bevelThickness: 0.015, bevelSegments: 3 }), gold)); return g; } });
  pet.nose(soft("#2f2020", { roughness: 0.18, clearcoat: 1 }), [0.115, 0.082, 0.075]); return pet;
}

function mochi() {
  const grey = "#8f93a6", deep = "#666a80", skin = soft(grey, { roughness: 0.42, clearcoat: 0.5 }), pink = soft("#f0a9a0", { roughness: 0.6 });
  const pet = pal({ fur: grey, dark: deep, pale: "#fbf6f0", collar: "#e6a94a", iris: "#3f7d5e", spark: "#7fcf9c", brow: "#565a6e", snout: [0.3, 0.19, 0.2],
    head: [["#fbf6f0", (x, y, z) => (z > 0 ? oval(x, y, 0, 0.94, 0.52, 0.36) : 0)], [deep, (x, y, z) => (z > 0 && y > 1.55 ? max(...[-0.2, 0, 0.2].map((c) => oval(x, y, c * (1 + (y - 1.7) * 0.4), c ? 1.84 : 1.8, 0.055, c ? 0.17 : 0.25))) : 0)], [deep, (x, y, z) => (Math.abs(x) > 0.74 ? max(oval(z, y, 0.1, 1.24, 0.5, 0.045), oval(z, y, 0.1, 1.05, 0.42, 0.045)) : 0)]],
    ears: (head) => { const make = (w, h, d, m) => { const g = lathe(egg({ w, h: h / 2, k: -0.35, tip: 0.3 }), 48, 40), o = new THREE.Mesh(g, m); o.scale.z = d; return o; }; const all = [-1, 1].map((s) => { const g = new THREE.Group(); g.position.set(s * 0.6, 1.62, 0); const out = make(0.34, 0.62, 0.5, skin), inn = make(0.22, 0.42, 0.42, pink); inn.position.set(0, 0.07, 0.115); g.add(out, inn); head.add(g); return g; }); return (s, t) => all.forEach((g, i) => { const k = i ? 1 : -1, tic = Math.max(0, sin(t * 0.9 + i * 2) - 0.96) * 5; g.rotation.z = -k * (0.36 + s.sad * 0.5 + tic); g.rotation.x = -s.sad * 0.25; }); },
    tail: (body) => { const g = new THREE.Group(); g.position.set(0.32, 0.26, -0.42); g.add(tube([[0, 0, 0], [0.42, -0.04, 0], [0.72, 0.2, 0], [0.68, 0.56, 0], [0.86, 0.78, 0]], 0.085, skin), ball(soft("#fbf6f0"), 0.87, 0.8, 0, 0.105, 0.13, 0.105)); body.add(g); return (s, t) => { g.rotation.z = sin(t * 1.5) * 0.1 - s.sad * 0.25 + s.joy * 0.12; g.rotation.y = sin(t * 1.1) * 0.2; }; },
    charm: () => { const g = new THREE.Group(), gold = soft("#ffd27a", { roughness: 0.22, metalness: 0.4 }); g.add(ball(gold, 0, 0, 0, 0.11), ball(soft("#6b4a2a"), 0, -0.045, 0.098, 0.022)); const slit = new THREE.Mesh(new THREE.TorusGeometry(0.111, 0.009, 8, 40), soft("#b9853a")); slit.rotation.x = PI / 2; g.add(slit); return g; } });
  pet.nose(soft("#ee8f8a", { roughness: 0.3 }), [0.07, 0.048, 0.05]); const hair = soft("#fff"); for (const s of [-1, 1]) for (const k of [-1, 0, 1]) { const w = new THREE.Mesh(new THREE.CapsuleGeometry(0.0085, 0.36, 3, 8), hair); w.position.set(s * 0.6, 1.02 + k * 0.085, 0.86); w.rotation.set(0, s * 0.5, PI / 2 + s * k * 0.2); pet.face.mesh.parent.add(w); }
  return pet;
}

function pesto() {
  const root = new THREE.Group(), body = new THREE.Group(); root.add(body); const green = "#58b368", leaf = "#3f9455", shape = egg({ w: 0.86, h: 1.02, k: -0.1 }), at = (x, y) => front(shape, x, y - 0.08);
  body.add(painted(lathe(shape, 170, 140).translate(0, 0.08, 0), green, [["#b9dd7c", (x, y, z) => (z > 0 ? oval(x, y, 0, 0.5, 0.52, 0.52) : 0)], ["#ffe07a", (x, y, z) => (z > 0 ? max(oval(x, y, -0.33, 1.32, 0.36, 0.38), oval(x, y, 0.33, 1.32, 0.36, 0.38)) : 0)], ["#56b7d6", (x, y, z) => (z > 0 ? oval(x, y, 0, 1.8, 0.4, 0.22) * edge(1.62 - y, 0.04) : 0)]]));
  const gold = soft("#f6a94a", { roughness: 0.3, clearcoat: 0.8 }), shade = soft("#d98434", { roughness: 0.4 }), beak = new THREE.Group(); beak.position.set(0, 1.2, at(0, 1.2) - 0.04);
  const bill = new THREE.SphereGeometry(1, 64, 56), v = bill.attributes.position; // round above, then it narrows and curls down and back to a point
  for (let i = 0; i < v.count; i += 1) { const x = v.getX(i), y = v.getY(i), z = v.getZ(i), low = clamp((0.35 - y) / 1.35), thin = 1 - low ** 1.5 * 0.88; v.setXYZ(i, x * 0.215 * thin, y * 0.18 - low ** 1.7 * 0.11, z * 0.22 * thin + 0.05 + sin(low * PI * 0.8) * 0.1 - low * low * 0.04); } bill.computeVertexNormals();
  const hook = new THREE.Mesh(bill, gold); hook.position.y = 0.08; const jaw = ball(shade, 0, -0.1, 0.02, 0.12, 0.08, 0.1); for (const k of [-1, 1]) beak.add(ball(shade, k * 0.075, 0.17, 0.2, 0.018)); beak.add(hook, jaw); body.add(beak);
  const plume = (w, h, m) => { const o = new THREE.Mesh(lathe(egg({ w, h: h / 2, k: -0.2, tip: 0.3 }), 32, 28), m); o.scale.z = 0.5; return o; };
  const crest = [["#56b7d6", -0.5, 0.36], ["#ffd95e", 0, 0.46], [leaf, 0.5, 0.36]].map(([c, a, h]) => { const g = new THREE.Group(); g.position.set(a * 0.16, 2.02, -0.02); g.add(plume(0.085, h, soft(c))); g.userData.a = a; body.add(g); return g; });
  const tail = new THREE.Group(); tail.position.set(0, 0.62, -0.7); [["#d9534a", -0.3], ["#3f9455", 0], ["#4aa3c9", 0.3]].forEach(([c, a]) => { const f = plume(0.13, 0.62, soft(c)); f.rotation.z = PI + a * 2.6; tail.add(f); }); tail.rotation.x = 0.85; body.add(tail);
  const arms = [-1, 1].map((s) => { const g = lathe(egg({ w: 0.24, h: 0.42, k: 0.1, tip: 0.05 }), 72, 72); g.scale(1, 1, 0.42); g.translate(0, -0.72, 0); const wing = painted(g, leaf, [["#4aa3c9", (x, y) => edge(y + 0.5 + Math.abs(sin(x * 13)) * 0.05, 0.03)], ["#e0584c", (x, y) => edge(y + 0.3, 0.03) * edge(-0.5 - y - Math.abs(sin(x * 13)) * 0.05, 0.03)]]); return limb([wing], s * 0.8, 1.02, 0.1, 0.66); }); body.add(...arms);
  const feet = [-1, 1].map((s) => { const g = new THREE.Group(); g.position.set(s * 0.32, 0.07, 0.3); for (const a of [-0.45, 0, 0.45]) { const toe = ball(gold, sin(a) * 0.17, 0, cos(a) * 0.17, 0.07, 0.065, 0.16); toe.rotation.y = a; g.add(toe); } root.add(g); return g; });
  const face = new Face({ mute: true, dx: 206, ey: 258, rx: 78, ry: 96, my: 430, ink: "#241c1c", iris: "#a0522d", spark: "#ffc27a", cheek: "rgba(240,120,84,0.62)", brow: "#2f7a45", inside: "#000", tongue: "#000", off: 0.016 }, at, { w: 1.5, h: 0.94, y: 1.3 }); body.add(face.mesh);
  return { root, body, arms, feet, face, hand: 0.66, fit: { night: [0, 2.0, 0, 0.8], scarf: [0.86, 0.8, 0.9], tilt: 0.24 }, move(s, t) { jaw.position.y = -0.03 - s.mouth * 0.19 - max(0, sin(t * 9)) * 0.02 * s.joy; jaw.rotation.x = s.mouth * 0.4; crest.forEach((g) => { const a = g.userData.a; g.rotation.z = -a * (0.75 + s.joy * 0.5) + s.wag; g.rotation.x = -s.sad * 0.9 - 0.12 + sin(t * 1.8 + a) * 0.04; g.scale.setScalar(max(0.01, 1 - s.night)); }); tail.rotation.z = s.wag * 1.5 + sin(t * 1.4) * 0.05; } };
}

function nook() {
  const root = new THREE.Group(), body = new THREE.Group(); root.add(body);
  const wall = soft("#fbf3e6", { roughness: 0.38, clearcoat: 0.6 }), coral = soft("#e27d60", { roughness: 0.42, clearcoat: 0.55 }), wood = soft("#b77b54");
  const box = new THREE.Mesh(new RoundedBoxGeometry(1.72, 1.34, 1.3, 8, 0.27), wall); box.position.y = 0.72; body.add(box);
  const top = new THREE.Group(); top.position.y = 1.27; const tri = new THREE.Shape(), a = 1.15, h = 0.86, r = 0.16; tri.moveTo(-a + r, 0); tri.lineTo(a - r, 0); tri.quadraticCurveTo(a + 0.06, 0.01, a - r * 0.75, r * 0.95); tri.lineTo(r * 0.95, h - r * 0.5); tri.quadraticCurveTo(0, h + 0.09, -r * 0.95, h - r * 0.5); tri.lineTo(-a + r * 0.75, r * 0.95); tri.quadraticCurveTo(-a - 0.06, 0.01, -a + r, 0);
  const roof = new THREE.Mesh(new THREE.ExtrudeGeometry(tri, { depth: 1.38, bevelEnabled: true, bevelSize: 0.07, bevelThickness: 0.07, bevelSegments: 8, curveSegments: 16 }), coral); roof.position.z = -0.69; top.add(roof);
  const lit = new THREE.MeshStandardMaterial({ color: "#ffdf9a", emissive: "#ffb84d", emissiveIntensity: 0.55 }), rose = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.05, 40), lit); rose.rotation.x = PI / 2; rose.position.set(0, 0.36, 0.77); const ring = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.035, 14, 40), wall); ring.position.set(0, 0.36, 0.79); top.add(rose, ring);
  for (const w of [0, PI / 2]) { const bar = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.022, 0.02), wall); bar.rotation.z = w; bar.position.set(0, 0.36, 0.8); top.add(bar); }
  const chimney = new THREE.Mesh(new RoundedBoxGeometry(0.27, 0.52, 0.27, 5, 0.05), wall); chimney.position.set(0.6, 0.62, -0.1); const cap = new THREE.Mesh(new RoundedBoxGeometry(0.36, 0.1, 0.36, 5, 0.04), coral); cap.position.set(0.6, 0.88, -0.1); top.add(chimney, cap); body.add(top);
  for (const s of [-1, 1]) { const win = new THREE.Mesh(new RoundedBoxGeometry(0.05, 0.46, 0.4, 5, 0.02), lit); win.position.set(s * 0.855, 0.78, -0.12); body.add(win); }
  const smoke = Array.from({ length: 5 }, (_, i) => { const p = ball(new THREE.MeshStandardMaterial({ color: "#fff", transparent: true, roughness: 1, depthWrite: false }), 0, 0, 0, 0.1); p.userData.i = i / 5; top.add(p); return p; });
  const arms = [-1, 1].map((s) => { const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.085, 0.34, 8, 20), wall); arm.position.y = -0.2; return limb([arm, ball(coral, 0, -0.44, 0, 0.145)], s * 0.87, 0.84, 0.12, 0.55); }); body.add(...arms);
  const feet = [-1, 1].map((s) => ball(coral, s * 0.42, 0.08, 0.24, 0.25, 0.15, 0.33)); root.add(...feet);
  const face = new Face({ dx: 206, ey: 250, rx: 78, ry: 97, my: 418, ink: "#33231f", iris: "#7a4a3a", spark: "#ffcfa8", cheek: "rgba(240,128,104,0.6)", brow: "#9c6b52", inside: "#7c2d2b", tongue: "#f08a80", off: 0.012 }, () => 0.65, { w: 1.56, h: 0.98, y: 0.77 }); body.add(face.mesh);
  return { root, body, arms, feet, face, hand: 0.5, fit: { night: [-0.02, 2.03, 0.3, 0.72, PI], scarf: [0.92, 0.26, 0.72], tilt: 0.27 }, move(s, t) { top.position.y = 1.27 + max(0, s.hop) * 0.2 + s.joy * 0.05; top.rotation.z = s.wag * 0.35 - s.lean * 0.3; lit.emissiveIntensity = 0.5 + s.night * 1.1 + s.joy * 0.4; for (const p of smoke) { const k = (t * 0.22 + p.userData.i) % 1; p.position.set(0.6 + sin(k * 5 + p.userData.i * 9) * 0.07 + k * 0.16, 0.95 + k * 0.95, -0.1); p.scale.setScalar(0.05 + k * 0.15); p.material.opacity = sin(k * PI) * (0.28 + 0.5 * s.cold); } } };
}

function deck() {
  const root = new THREE.Group(), body = new THREE.Group(); root.add(body);
  const shell = soft("#f4efe6", { roughness: 0.3, clearcoat: 0.8 }), sage = soft("#7f9f93", { roughness: 0.4, clearcoat: 0.6 }), dark = soft("#4b4744", { roughness: 0.6 }), screen = new THREE.MeshPhysicalMaterial({ color: "#1b2028", roughness: 0.16, clearcoat: 1, clearcoatRoughness: 0.05 });
  const put = (m, x, y, z, to = body) => { m.position.set(x, y, z); to.add(m); return m; }, box = (w, h, d, r, m) => new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 8, r), m);
  put(box(1.0, 0.56, 0.72, 0.24, sage), 0, 0.43, -0.02); put(new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.36, 0.2, 40), dark), 0, 0.72, 0);
  const head = new THREE.Group(); head.position.y = 1.36; body.add(head); put(box(2.0, 1.36, 0.74, 0.31, shell), 0, 0, 0, head); put(box(1.72, 1.08, 0.12, 0.055, screen), 0, 0, 0.335, head);
  for (const s of [-1, 1]) { const ear = put(new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.13, 40), sage), s * 1.03, 0.08, 0, head); ear.rotation.z = PI / 2; }
  const wire = new THREE.Group(); wire.position.y = 0.66; head.add(wire); put(new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.045, 0.3, 16), dark), 0, 0.12, 0, wire); const lamp = new THREE.MeshStandardMaterial({ color: "#ffd08a", emissive: "#ffb04d", emissiveIntensity: 0.9 }); wire.add(ball(lamp, 0, 0.34, 0, 0.115));
  const arms = [-1, 1].map((s) => { const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.08, 0.34, 8, 20), dark); arm.position.y = -0.2; return limb([arm, ball(sage, 0, -0.44, 0, 0.15)], s * 0.98, 0.98, 0.14, 0.55); }); body.add(...arms);
  const feet = [-1, 1].map((s) => ball(dark, s * 0.36, 0.11, 0.16, 0.25, 0.15, 0.35)); root.add(...feet);
  const face = new Face({ flat: true, dx: 212, ey: 262, rx: 76, ry: 100, my: 436, ink: "#ffe9c6", iris: "#ffc987", spark: "#fff", cheek: "rgba(255,128,104,0.6)", brow: "#ffd9a6", inside: "#e8816a", tongue: "#ffb7a0", off: 0.005 }, () => 0.396, { w: 1.62, h: 1.01, y: 1.36 }); body.add(face.mesh);
  const TONES = { idle: "#ffb04d", garage: "#ff6a4a", laundry: "#8fd07a", arrive: "#ff9a7a", rain: "#6bb7ea", cold: "#a9d8ff", night: "#7f86d8" }, want = new THREE.Color();
  return { root, body, arms, feet, face, hand: 0.5, fit: { night: [-0.02, 2.07, 0, 0.8], scarf: [0.62, 0.66, 0.6], tilt: 0.27 }, move(s, t, dt, mood) { wire.rotation.z = -s.lean * 2 + s.wag * 1.4 + sin(t * 1.9) * 0.05; lamp.emissive.lerp(want.set(TONES[mood] ?? TONES.idle), 1 - exp(-dt * 5)); lamp.color.copy(lamp.emissive); lamp.emissiveIntensity = 0.75 + 0.35 * sin(t * (mood === "garage" ? 7 : 2)) - s.night * 0.3; screen.emissive.set("#2c3544"); screen.emissiveIntensity = 0.25; } };
}

/* ---------- things the pets use ---------- */
function phon() {
  const root = new THREE.Group(), body = new THREE.Group(); root.add(body);
  const shell = soft("#c9bdf0", { roughness: 0.24, metalness: 0.18, clearcoat: 1, clearcoatRoughness: 0.12 }), rim = soft("#1d1a2b", { roughness: 0.2, clearcoat: 1 }), lens = soft("#2a2740", { roughness: 0.08, clearcoat: 1 }), deep = soft("#a493dd", { roughness: 0.4 });
  const plate = (w, h, r) => { const s = new THREE.Shape(), x = w / 2, y = h / 2; s.moveTo(-x + r, -y); s.lineTo(x - r, -y); s.absarc(x - r, -y + r, r, -PI / 2, 0); s.lineTo(x, y - r); s.absarc(x - r, y - r, r, 0, PI / 2); s.lineTo(-x + r, y); s.absarc(-x + r, y - r, r, PI / 2, PI); s.lineTo(-x, -y + r); s.absarc(-x + r, -y + r, r, PI, PI * 1.5); return s; };
  const slab = (w, h, r, depth, b, m) => { const g = new THREE.ExtrudeGeometry(plate(w - b * 2, h - b * 2, r - b), { depth: depth - b * 2, bevelEnabled: true, bevelSize: b, bevelThickness: b, bevelSegments: 8, curveSegments: 20 }); g.translate(0, 0, b - depth / 2); return new THREE.Mesh(g, m); };
  const phone = new THREE.Group(); phone.position.y = 1.32; body.add(phone); phone.add(slab(1.7, 2.24, 0.42, 0.44, 0.13, shell)); const glass = slab(1.52, 2.06, 0.34, 0.05, 0.02, rim); glass.position.z = 0.206; phone.add(glass);
  // The wallpaper: dawn colors, with the camera's pill at the top and the bar at the bottom.
  const c = document.createElement("canvas"); c.width = 640; c.height = 1010; const q = c.getContext("2d"), sky = q.createLinearGradient(0, 0, 220, 1010); for (const [k, v] of [[0, "#a9c8ff"], [0.42, "#d9c6ff"], [0.72, "#ffd0dc"], [1, "#ffdcae"]]) sky.addColorStop(k, v); q.fillStyle = sky; q.fillRect(0, 0, 640, 1010);
  for (const [x, y, r, v] of [[90, 930, 330, "255,176,150"], [600, 860, 300, "255,214,140"], [560, 150, 300, "150,190,255"]]) { const g = q.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${v},.75)`); g.addColorStop(1, `rgba(${v},0)`); q.fillStyle = g; q.fillRect(0, 0, 640, 1010); }
  q.fillStyle = "rgba(255,255,255,.13)"; q.beginPath(); q.moveTo(330, 0); q.lineTo(560, 0); q.lineTo(120, 1010); q.lineTo(-110, 1010); q.fill(); q.fillStyle = "#1d1a2b"; q.beginPath(); q.roundRect(222, 44, 196, 56, 28); q.fill(); q.fillStyle = "#3d4a78"; q.beginPath(); q.arc(388, 72, 12, 0, 7); q.fill(); q.fillStyle = "rgba(52,40,70,.55)"; q.beginPath(); q.roundRect(220, 966, 200, 12, 6); q.fill();
  const map = new THREE.CanvasTexture(c); map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 4; const sg = new THREE.ShapeGeometry(plate(1.42, 1.96, 0.29), 20), uv = sg.attributes.uv, at = sg.attributes.position; for (let i = 0; i < uv.count; i += 1) uv.setXY(i, at.getX(i) / 1.42 + 0.5, at.getY(i) / 1.96 + 0.5);
  const paper = new THREE.MeshBasicMaterial({ map, toneMapped: false }), screen = new THREE.Mesh(sg, paper); screen.position.z = 0.234; phone.add(screen);
  for (const [x, y, h] of [[-0.855, 0.5, 0.2], [-0.855, 0.22, 0.2], [0.855, 0.42, 0.34]]) { const key = new THREE.Mesh(new RoundedBoxGeometry(0.05, h, 0.12, 4, 0.022), deep); key.position.set(x, y, 0); phone.add(key); }
  const bump = slab(0.6, 0.6, 0.18, 0.12, 0.04, shell); bump.position.set(0.36, 0.72, -0.24); phone.add(bump); for (const [x, y] of [[0.24, 0.84], [0.48, 0.6]]) phone.add(ball(lens, x, y, -0.3, 0.11, 0.11, 0.04));
  // The red dot of something to read.
  const dot = ball(soft("#f2564e", { roughness: 0.3, clearcoat: 0.9 }), 0.74, 1.0, 0.2, 0.17, 0.17, 0.12); phone.add(dot); let news = 0;
  const arms = [-1, 1].map((s) => { const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.08, 0.34, 8, 20), shell); arm.position.y = -0.2; return limb([arm, ball(deep, 0, -0.44, 0, 0.145)], s * 0.87, 0.98, 0.06, 0.55); }); body.add(...arms);
  const feet = [-1, 1].map((s) => ball(deep, s * 0.34, 0.11, 0.12, 0.24, 0.15, 0.33)); root.add(...feet);
  const face = new Face({ dx: 204, ey: 250, rx: 80, ry: 102, my: 424, ink: "#2b2240", iris: "#6a55b8", spark: "#d9c8ff", cheek: "rgba(255,112,132,0.6)", brow: "#6d5a94", inside: "#7a2b46", tongue: "#ff8fa0", off: 0.006 }, () => 0.238, { w: 1.44, h: 0.9, y: 1.4 }); body.add(face.mesh);
  const TELLS = new Set(["garage", "door", "lock", "danger", "laundry", "rain", "cold", "light", "window", "fan", "calendar", "remind", "todo", "battery", "bin", "plant", "car", "robot"]), lit = new THREE.Color("#ffffff"), dim = new THREE.Color("#7d78b4");
  return { root, body, arms, feet, face, hand: 0.5, fit: { night: [-0.02, 2.42, 0, 0.74], scarf: [0.8, 0.62, 0.4], tilt: 0.27 }, move(s, t, dt, mood) {
    news += ((TELLS.has(mood) ? 1 : 0) - news) * (1 - exp(-dt * 7)); dot.visible = news > 0.02; const beat = 1 + 0.09 * sin(t * 5); dot.scale.set(0.17 * news * beat, 0.17 * news * beat, 0.12 * news); paper.color.copy(lit).lerp(dim, s.night);
    // It buzzes like a phone, now and then, while something waits.
    const rings = ["garage", "door", "lock", "danger"].includes(mood) && t % 2.6 < 0.5 ? 1 : 0; phone.rotation.z = face.mesh.rotation.z = 0; phone.position.x = face.mesh.position.x = rings * sin(t * 62) * 0.014; } };
}
function props() {
  const all = {}, cloth = (c) => soft(c, { roughness: 0.95, clearcoat: 0, side: THREE.DoubleSide });
  { // the garage, half open
    const g = new THREE.Group(), frame = soft("#f4e9da"), panel = soft("#c9b9a6", { roughness: 0.6 }); const back = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.35), new THREE.MeshBasicMaterial({ color: "#ffce85" })); back.position.set(0, 0.68, -0.12); g.add(back);
    const shade = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.7), new THREE.MeshBasicMaterial({ color: "#c47a3c", transparent: true, opacity: 0.35 })); shade.position.set(0, 0.35, -0.11); g.add(shade);
    for (const [x, y, w, h] of [[-0.82, 0.74, 0.16, 1.48], [0.82, 0.74, 0.16, 1.48], [0, 1.48, 1.8, 0.2]]) { const m = new THREE.Mesh(new RoundedBoxGeometry(w, h, 0.3, 5, 0.06), frame); m.position.set(x, y, 0); g.add(m); }
    const gable = new THREE.Mesh(new RoundedBoxGeometry(2.0, 0.12, 0.42, 5, 0.05), soft("#e27d60")); gable.position.y = 1.62; g.add(gable);
    g.userData.slats = Array.from({ length: 5 }, (_, i) => { const m = new THREE.Mesh(new RoundedBoxGeometry(1.48, 0.262, 0.07, 4, 0.025), panel); m.userData.i = i; g.add(m); return m; }); g.position.set(1.42, 0, -0.45); g.rotation.y = -0.3; all.garage = g;
  }
  { // a door, ajar
    const g = new THREE.Group(), frame = soft("#f4e9da"); const back = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 1.62), new THREE.MeshBasicMaterial({ color: "#ffce85" })); back.position.set(0, 0.82, -0.1); g.add(back);
    for (const [x, y, w, h] of [[-0.51, 0.87, 0.15, 1.74], [0.51, 0.87, 0.15, 1.74], [0, 1.72, 1.17, 0.17]]) { const m = new THREE.Mesh(new RoundedBoxGeometry(w, h, 0.26, 5, 0.055), frame); m.position.set(x, y, 0); g.add(m); }
    const leaf = new THREE.Group(); leaf.position.set(-0.44, 0.82, 0.05); const wood = new THREE.Mesh(new RoundedBoxGeometry(0.88, 1.6, 0.08, 5, 0.03), soft("#d9775c")); wood.position.x = 0.44; leaf.add(wood); for (const y of [0.4, -0.38]) { const m = new THREE.Mesh(new RoundedBoxGeometry(0.6, 0.58, 0.03, 4, 0.014), soft("#c96a50")); m.position.set(0.44, y, 0.045); leaf.add(m); } leaf.add(ball(soft("#f6cf7c", { metalness: 0.4, roughness: 0.25 }), 0.79, 0, 0.09, 0.055)); g.add(leaf); g.userData.leaf = leaf; g.position.set(1.5, 0, -0.4); g.rotation.y = -0.22; all.door = g;
  }
  { // a padlock, open
    const g = new THREE.Group(), gold = soft("#f2bd5c", { roughness: 0.28, metalness: 0.25 }), steel = soft("#b9bfcc", { roughness: 0.25, metalness: 0.5 }); const box = new THREE.Mesh(new RoundedBoxGeometry(0.86, 0.72, 0.4, 7, 0.14), gold); box.position.y = 0.4; g.add(box, ball(soft("#6b4a2a"), 0, 0.45, 0.2, 0.075, 0.075, 0.02)); const slot = new THREE.Mesh(new RoundedBoxGeometry(0.06, 0.18, 0.03, 3, 0.012), soft("#6b4a2a")); slot.position.set(0, 0.35, 0.2); g.add(slot);
    const bow = new THREE.Group(), ring = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.07, 16, 40, PI), steel); ring.position.set(0.26, 0.24, 0); bow.add(ring); for (const [x, h] of [[0, 0.36], [0.52, 0.24]]) { const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, h, 18), steel); leg.position.set(x, 0.24 - h / 2, 0); bow.add(leg); } bow.position.set(-0.26, 0.76, 0); g.add(bow); g.userData.bow = bow; g.position.set(1.35, 0, 0.1); g.rotation.y = -0.2; all.lock = g;
  }
  { // clean laundry
    const g = new THREE.Group(), cane = soft("#d9a86c", { roughness: 0.8, clearcoat: 0 }); const side = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.5, 0.46, 48, 1, true), new THREE.MeshStandardMaterial({ color: "#e6b87d", roughness: 0.85, side: THREE.DoubleSide })); side.scale.z = 0.66; g.add(side);
    for (let i = 0; i < 4; i += 1) { const y = -0.2 + i * 0.135, r = 0.515 + i * 0.033, t = new THREE.Mesh(new THREE.TorusGeometry(r, i === 3 ? 0.045 : 0.03, 12, 64), cane); t.rotation.x = PI / 2; t.scale.y = 0.66; t.position.y = y; g.add(t); }
    [["#f7f3ec", 0.3], ["#8fb3c9", 0.42], ["#f2c4b3", 0.54]].forEach(([c, y], i) => { const m = new THREE.Mesh(new RoundedBoxGeometry(0.84 - i * 0.07, 0.13, 0.5, 6, 0.06), cloth(c)); m.position.set((i % 2 ? 0.03 : -0.02), y, 0); m.rotation.y = (i - 1) * 0.07; g.add(m); }); all.laundry = g;
  }
  { // umbrella
    const g = new THREE.Group(), top = new THREE.SphereGeometry(1.18, 64, 20, 0, PI * 2, 0, 1.22), p = top.attributes.position, colors = [], a = new THREE.Color("#f0b04f"), b = new THREE.Color("#fff3dc");
    for (let i = 0; i < p.count; i += 1) { const f = Math.atan2(p.getZ(i), p.getX(i)), rim = 1 - (p.getY(i) / 1.18), wave = Math.abs(sin(f * 4)); p.setY(i, (p.getY(i) - 0.4) * 0.72 + rim * rim * wave * 0.13); const c = Math.floor((f / PI + 1) * 4 + 0.001) % 2 ? a : b; colors.push(c.r, c.g, c.b); } top.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3)); top.computeVertexNormals();
    const m = new THREE.Mesh(top, soft("#fff", { vertexColors: true, side: THREE.DoubleSide, roughness: 0.6 })); m.position.y = 1.62; const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 2.0, 16), soft("#7a5138")); stick.position.y = 1.2; const knob = ball(soft("#7a5138"), 0, 2.24, 0, 0.055, 0.1); const hook = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.034, 12, 24, PI), soft("#7a5138")); hook.position.set(0.1, 0.2, 0); hook.rotation.z = PI; g.add(m, stick, knob, hook); all.rain = g;
  }
  { // nightcap
    const g = new THREE.Group(), blue = cloth("#6d79b8"), pts = [[0, 0], [0.05, 0.3], [0.3, 0.55], [0.62, 0.42]].map(([x, y]) => new THREE.Vector3(x, y, 0)), curve = new THREE.CatmullRomCurve3(pts), t = new THREE.TubeGeometry(curve, 40, 1, 32), p = t.attributes.position, uv = t.attributes.uv, v = new THREE.Vector3(); for (let i = 0; i < p.count; i += 1) { const k = uv.getX(i), c = curve.getPointAt(k), r = 0.46 * (1 - k) ** 0.85 + 0.03; v.fromBufferAttribute(p, i).sub(c).multiplyScalar(r).add(c); p.setXYZ(i, v.x, v.y, v.z); } t.computeVertexNormals();
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.44, 0.095, 18, 48), cloth("#f3eee6")); band.rotation.x = PI / 2; g.add(new THREE.Mesh(t, blue), band, ball(cloth("#f3eee6"), 0.68, 0.36, 0, 0.13)); g.rotation.z = -0.12; all.night = g;
  }
  { // scarf
    const g = new THREE.Group(), red = cloth("#c9594b"), light = cloth("#f3dcc4"), t = new THREE.Mesh(new THREE.TorusGeometry(1, 0.135, 18, 72), red); t.rotation.x = PI / 2; g.add(t); const tail = new THREE.Group(); tail.position.set(0.4, -0.05, 0.98); for (let i = 0; i < 4; i += 1) { const m = new THREE.Mesh(new RoundedBoxGeometry(0.27, 0.15, 0.09, 4, 0.04), i % 2 ? light : red); m.position.y = -0.12 - i * 0.135; tail.add(m); } g.userData.tail = tail; g.add(tail, ball(red, 0.4, -0.02, 1.0, 0.17, 0.16, 0.13)); all.cold = g;
  }
  return all;
}

/* ---------- moods ---------- */
const MOODS = {
  idle: { smile: 0.75 }, garage: { smile: -0.6, mouth: 0.2, brow: -1, look: [1, 0], turn: 0.3, lean: 0.03, armR: 1.5, armL: 0.55, sad: 0.8 },
  door: { smile: -0.6, mouth: 0.2, brow: -1, look: [1, 0], turn: 0.3, lean: 0.03, armR: 1.5, armL: 0.55, sad: 0.8 }, lock: { smile: -0.4, mouth: 0.12, brow: -0.9, look: [0.9, -0.3], turn: 0.26, armR: 1.35, armL: 0.5, sad: 0.6 },
  danger: { smile: -1, mouth: 0.9, brow: -1, armR: 2.35, armL: 2.35, sad: 0.5, alarm: 1 }, happy: { smile: 1, mouth: 0.6, joy: 1, blush: 1, armR: 2.1, armL: 2.1 },
  laundry: { smile: 1, mouth: 0.6, brow: 0.6, armR: 1.15, armL: 2.2, look: [0.35, -0.1], turn: 0.18 }, arrive: { smile: 1, mouth: 1, joy: 1, blush: 1, armR: 2.5, armL: 2.5, jump: 1 },
  rain: { smile: 0.55, brow: 0.7, look: [-0.35, 0.8], armR: 1.15, reach2: 0.7, armL: 0.25 }, cold: { smile: -0.25, brow: -0.8, open: 0.72, armR: 0.2, armL: 0.2, reach: 0.95, shiver: 1, cold: 1, blush: 1, sad: 0.4 },
  night: { smile: 0.4, sleep: 1, open: 0, night: 1, lean: 0.07, sad: 0.35, armR: 0.1, armL: 0.1 }, pet: { smile: 1, mouth: 0.35, joy: 1, blush: 1, armR: 0.7, armL: 0.7 },
  ...THING_MOODS,
};
const REST = { smile: 0.6, mouth: 0, brow: 0, joy: 0, sleep: 0, open: 1, blush: 0, armL: 0.22, armR: 0.22, reach: 0, reach2: 0, turn: 0, lean: 0, sad: 0, night: 0, cold: 0, lx: 0, ly: 0, scale: 1, x: 0 };

const MAKE = { waffle, mochi, pesto, nook, deck, phon };
const SHUTS = new Set(["garage", "door", "lock"]);
const BESIDE = new Set(["door", "lock", "laundry", ...Object.keys(THING_MOODS)]);

export class PetScene {
  constructor(canvas, name) {
    this.gl = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, preserveDrawingBuffer: false }); this.gl.toneMapping = THREE.NeutralToneMapping; this.scene = new THREE.Scene(); this.cam = new THREE.PerspectiveCamera(24, 1, 0.1, 60);
    const pm = new THREE.PMREMGenerator(this.gl); this.scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; pm.dispose(); this.scene.environmentIntensity = 0.55; this.key = new THREE.DirectionalLight("#fff1dc", 2.3); this.key.position.set(3, 5, 5); this.rim = new THREE.DirectionalLight("#cfd8ff", 1.2); this.rim.position.set(-4, 3, -4); this.scene.add(this.key, this.rim);
    this.pets = {}; this.props = { ...props(), ...things(soft, ball) }; this.world = new THREE.Group(); this.scene.add(this.world);
    const c = document.createElement("canvas"); c.width = c.height = 128; const q = c.getContext("2d"), g = q.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, "rgba(20,8,10,.6)"); g.addColorStop(0.55, "rgba(20,8,10,.25)"); g.addColorStop(1, "rgba(20,8,10,0)"); q.fillStyle = g; q.fillRect(0, 0, 128, 128); this.shadow = new THREE.Mesh(new THREE.PlaneGeometry(3.1, 1.5), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false })); this.shadow.rotation.x = -PI / 2; this.shadow.position.set(0, 0.005, 0.1); this.world.add(this.shadow);
    this.on = {}; for (const [k, o] of Object.entries(this.props)) { o.visible = false; this.on[k] = 0; if (k === "garage" || BESIDE.has(k)) this.world.add(o); o.userData.size = o.scale.x; } this.props.laundry.position.set(1.3, 0.27, 0.35);
    const heart = new THREE.Shape(); heart.moveTo(0, -0.5); heart.bezierCurveTo(-0.95, 0.05, -0.55, 0.75, 0, 0.3); heart.bezierCurveTo(0.55, 0.75, 0.95, 0.05, 0, -0.5); const hg = new THREE.ExtrudeGeometry(heart, { depth: 0.12, bevelEnabled: true, bevelSize: 0.09, bevelThickness: 0.09, bevelSegments: 5 }); this.hearts = Array.from({ length: 9 }, (_, i) => { const m = new THREE.Mesh(hg, soft(i % 3 ? "#ef7f79" : "#ffc2a8")); m.userData.i = i; m.visible = false; this.world.add(m); return m; });
    const rg = new THREE.CapsuleGeometry(0.011, 0.2, 3, 6); this.drops = new THREE.InstancedMesh(rg, new THREE.MeshBasicMaterial({ color: "#d8ecf7", transparent: true, opacity: 0.6 }), 110); this.drops.frustumCulled = false; this.world.add(this.drops); this.seeds = Array.from({ length: 110 }, (_, i) => [((i * 0.618) % 1) * 7 - 3.5, (i * 0.377) % 1, ((i * 0.754) % 1) * 2.6 - 1.7]);
    this.mood = "idle"; this.s = { ...REST, hop: 0, wag: 0 }; this.v = {}; this.t = 0; this.blink = 2; this.pointer = [0, 0]; this.stroke = 0; this.shut = 0.45; this.shutTo = 0.45; this.m = new THREE.Matrix4(); this.choose(name);
  }
  choose(name) { if (this.pet) this.world.remove(this.pet.root); this.pet = (this.pets[name] ??= MAKE[name]()); this.name = name; this.pet.high ??= new THREE.Box3().setFromObject(this.pet.root).max.y; this.world.add(this.pet.root); const p = this.pet, { rain, night, cold } = this.props;
    p.body.add(night, cold); p.arms[1].add(rain); const [x, y, z, , flip = 0] = p.fit.night; night.rotation.y = flip; night.position.set(x, y, z);
    const [r, low, d] = p.fit.scarf; cold.position.y = low; cold.scale.set(r, 0.95, d); rain.position.y = -p.hand; this.s.hop = 0; this.v.scale = 5; this.s.scale = 0.7; p.face.was = ""; }
  set(mood) { if (mood === this.mood && !this.done) return; this.mood = mood; this.since = this.t; this.shut = 0.45; this.shutTo = 0.45; this.done = false; }
  /** What was open is shut now: it shuts here too, and the pet is glad. */
  close() { this.shutTo = 0; this.done = true; }
  /** The pet as it stands a moment from now, in one picture: for devices where it doesn't move. */
  still() { for (let i = 0; i < 70; i += 1) this.step(1 / 30, false); this.blink = 2; this.step(1 / 60); }
  /** A small picture of each pet, on nothing. */
  shot(name, side) { const { mood } = this, was = this.name, size = this.was; this.choose(name); this.mood = "idle"; this.size(side, side, { tall: 2.9, wide: 2.9 }); this.still(); const url = this.gl.domElement.toDataURL("image/webp", 0.9); this.choose(was); this.mood = mood; if (size) this.size(...size); return url; }
  dispose() { this.scene.traverse((o) => { o.geometry?.dispose(); for (const m of [o.material].flat()) if (m) { m.map?.dispose(); m.dispose(); } }); this.scene.environment?.dispose(); this.gl.dispose(); this.gl.forceContextLoss(); }
  /** `at`: where the pet stands across the canvas, from 0 to 1; `tall` and `wide`: how much of its world has to fit. */
  size(w, h, { at = 0.5, tall = 3.3, wide = 4.4 } = {}) { if (w < 1 || h < 1) return; this.was = [w, h, { at, tall, wide }]; this.gl.setPixelRatio(min(devicePixelRatio, this.sharp ?? 2)); this.gl.setSize(w, h, false); this.cam.aspect = w / h; const half = Math.tan((24 * PI) / 360), z = max(tall / 2 / half, wide / 2 / half / this.cam.aspect); this.cam.position.set(0, 1.75, z); this.cam.lookAt(0, tall * 0.4, 0); this.cam.setViewOffset(w, h, (0.5 - at) * w, 0, w, h); this.at = at; }
  /** Just over its head where it stands with this mood, across and down the canvas (0 to 1): the tip of what it says. */
  head() { const { mood } = this, x = { garage: -0.92, rain: -0.05 }[mood] ?? (BESIDE.has(mood) ? -0.62 : 0), y = mood === "rain" ? 3.45 : this.pet.high + (this.pet.float ?? 0) + (mood === "arrive" || mood === "party" ? 0.4 : mood === "bed" ? 0.5 : 0.12), v = new THREE.Vector3(x, y, 0).project(this.cam); return [(v.x + 1) / 2, (1 - v.y) / 2]; }
  /** Whether a point of the canvas (0 to 1) is on the pet. */
  touches(x, y) { const v = new THREE.Vector3(this.s.x, 1, 0).project(this.cam), top = new THREE.Vector3(this.s.x, 2.2, 0).project(this.cam), r = top.y - v.y; return Math.hypot((x * 2 - 1 - v.x) * this.cam.aspect, 1 - y * 2 - v.y) < r; }
  step(dt, draw = true) {
    this.t += dt; const t = this.t, s = this.s, name = this.stroke > 0 && this.mood !== "night" ? "pet" : this.mood, want = { ...REST, ...MOODS[name] }, p = this.pet, age = t - (this.since ?? 0); this.stroke = max(0, this.stroke - dt);
    if (this.done && this.shut < 0.03) Object.assign(want, REST, MOODS.pet, { turn: 0 });
    const look = want.look ?? this.pointer; want.lx = look[0]; want.ly = look[1]; want.turn += this.pointer[0] * 0.2 * (1 - want.sleep); if (this.mood === "garage") want.x = -0.92; if (BESIDE.has(this.mood)) want.x = -0.62; if (want.alarm) want.lean = sin(t * 9) * 0.035; if (this.mood === "rain") want.x = -0.3;
    if (name === "pet") want.lean = -this.pointer[0] * 0.09;
    for (const k of Object.keys(REST)) { const quick = k === "scale" ? [170, 11] : /arm|reach/.test(k) ? [110, 13] : /lx|ly|open|mouth|smile|brow/.test(k) ? [190, 26] : [70, 14]; this.v[k] = (this.v[k] ?? 0) + ((want[k] - s[k]) * quick[0] - (this.v[k] ?? 0) * quick[1]) * dt; s[k] += this.v[k] * dt; }
    if (want.joy) s.sleep = 0;
    this.blink -= dt; if (this.blink < 0) this.blink = 2.2 + ((t * 7.3) % 3); const lid = this.blink < 0.15 ? Math.abs(this.blink - 0.075) / 0.075 : 1;
    const jump = want.jump ? Math.abs(sin(min(age, 60) * 4.6)) * (0.42 * exp(-age * 0.09)) : 0; s.hop = jump * 1.6; s.wag = want.jump ? sin(age * 9.2) * 0.12 : name === "pet" ? sin(t * 11) * 0.05 : 0;
    const breath = sin(t * (want.sleep ? 1.15 : 2.0)) * (want.sleep ? 0.024 : 0.012), land = want.jump ? max(0, 1 - Math.abs(sin(age * 4.6)) * 4) * 0.09 : 0, shake = want.shiver ? sin(t * 47) * 0.012 : 0, hover = p.float ? p.float + sin(t * 1.7) * 0.07 : 0;
    p.root.position.set(s.x + shake, jump + hover * (1 - s.night * 0.7), 0); p.root.rotation.y = s.turn; const sq = 1 + breath - land; p.body.scale.set((1 - breath * 0.6 + land * 0.8) * s.scale, sq * (2 - s.scale) * s.scale ** 0.5, (1 - breath * 0.6 + land * 0.8) * s.scale); p.body.rotation.z = -s.lean + s.wag * 0.5 + (want.sleep ? sin(t * 0.57) * 0.02 : 0);
    p.arms.forEach((a, i) => { const k = i ? 1 : -1, raise = i ? s.armR : s.armL, f = max(s.reach, i ? s.reach2 * 0.9 : 0), wave = want.jump ? sin(age * 13 + i) * 0.22 : SHUTS.has(this.mood) && i && want.brow < 0 ? sin(t * 5) * 0.09 : sin(t * 2 + i) * 0.03; a.rotation.set(-f, -k * s.reach * 0.35, k * (raise + wave)); }); p.feet.forEach((f, i) => { f.rotation.x = -jump * 0.9; });
    for (const [k, o] of Object.entries(this.props)) { const goal = this.mood === k || (k === "night" && this.mood === "bed") ? 1 : 0; this.on[k] += (goal - this.on[k]) * (1 - exp(-dt * (goal ? 9 : 16))); o.visible = this.on[k] > 0.02; }
    const pop = (v) => 1 + sin(v * PI) * 0.18 - (1 - v); for (const k of Object.keys(THING_MOODS)) { const o = this.props[k]; if (o.visible) { o.scale.setScalar(max(0.01, o.userData.size * pop(this.on[k]))); o.userData.move(t, this.shut); } } this.props.garage.scale.setScalar(max(0.01, 0.86 * pop(this.on.garage))); this.props.door.scale.setScalar(max(0.01, 1.08 * pop(this.on.door))); this.props.lock.scale.setScalar(max(0.01, 1.1 * pop(this.on.lock))); this.props.door.userData.leaf.rotation.y = -this.shut * 2.3; const { bow } = this.props.lock.userData; bow.position.y = 0.76 + this.shut * 0.3; bow.rotation.y = this.shut * 1.5; this.shut += (this.shutTo - this.shut) * (1 - exp(-dt * 3.2)); for (const m of this.props.garage.userData.slats) { const y = 0.14 + m.userData.i * 0.265 + this.shut * 1.35; m.position.y = min(y, 1.3 + m.userData.i * 0.012); m.position.z = y > 1.3 ? -0.05 : 0; }
    this.props.laundry.scale.setScalar(max(0.01, pop(this.on.laundry))); const cap = this.props.night; cap.scale.setScalar(max(0.01, p.fit.night[3] * pop(this.on.night)));
    const u = this.props.rain; u.scale.setScalar(max(0.01, pop(this.on.rain))); u.quaternion.copy(p.arms[1].quaternion).invert(); u.rotateZ(p.fit.tilt); u.scale.multiplyScalar(1.2); this.props.cold.userData.tail.rotation.z = sin(t * 2) * 0.05 + shake * 8;
    this.hearts.forEach((m, i) => { const glad = this.mood === "arrive" || this.mood === "party", live = glad || this.stroke > 0.05, k = (t * 0.42 + i / 9) % 1; m.visible = live && (glad || i % 3 === 0); const f = i * 2.4; m.position.set(s.x + cos(f) * (1.15 + k * 0.45), 0.9 + k * 2.0, sin(f) * 0.5 + 0.3); m.scale.setScalar(sin(k * PI) * (0.13 + 0.07 * (i % 3))); m.rotation.set(0, sin(t * 2 + i) * 0.5, sin(t * 1.5 + i) * 0.25); });
    this.drops.visible = this.on.rain > 0.05; if (this.drops.visible) { this.seeds.forEach(([x, o, z], i) => { let y = 4.2 - ((t * 1.25 + o) % 1) * 4.4; if (Math.hypot(x - s.x - 0.5, z) < 1.3 && y < 2.8) y = -9; this.m.makeTranslation(x, y, z); this.drops.setMatrixAt(i, this.m); }); this.drops.instanceMatrix.needsUpdate = true; this.drops.material.opacity = 0.55 * this.on.rain; }
    this.shadow.position.x = s.x; const far = jump + hover; this.shadow.scale.setScalar(1 - far * 0.5); this.shadow.material.opacity = (p.bare ? 0.35 : 0.9) * (1 - far * 0.9);
    const dim = 1 - s.night * 0.42; this.key.intensity = 2.3 * dim; this.scene.environmentIntensity = 0.55 * dim;
    p.move(s, t, dt, this.mood); p.face.draw({ ...s, open: s.open * lid, joy: want.joy ? s.joy : s.joy * 0.4 }); if (draw) this.gl.render(this.scene, this.cam);
  }
}

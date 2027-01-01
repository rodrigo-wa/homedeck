import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

/** What stands beside the pet while it tells something. `userData.move(t, shut)`: how it moves; `shut` goes from
 * 0.45 to 0 once the thing told is dealt with (the bulb goes out, the window closes). */
export function things(soft, ball) {
  const { sin, PI } = Math, all = {};
  const box = (m, x, y, z, w, h, d, r = 0.05) => { const o = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 5, Math.min(r, w / 2.05, h / 2.05, d / 2.05)), m); o.position.set(x, y, z); return o; };
  const rod = (m, x, y, z, a, b, h, n = 40) => { const o = new THREE.Mesh(new THREE.CylinderGeometry(a, b, h, n), m); o.position.set(x, y, z); return o; };
  const ring = (m, x, y, z, r, w, arc = PI * 2) => { const o = new THREE.Mesh(new THREE.TorusGeometry(r, w, 14, 48, arc), m); o.position.set(x, y, z); return o; };
  const glow = (color, more = {}) => new THREE.MeshBasicMaterial({ color, ...more });
  const drawn = (w, h, paint) => { const c = document.createElement("canvas"); c.width = w; c.height = h; paint(c.getContext("2d"), w, h); const map = new THREE.CanvasTexture(c); map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 4; return new THREE.MeshStandardMaterial({ map, roughness: 0.8 }); };
  const sheet = (m, x, y, z, w, h) => { const o = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); o.position.set(x, y, z); return o; };
  const put = (name, x, z, turn, ...parts) => { const g = new THREE.Group(); g.add(...parts); g.position.set(x, 0, z); g.rotation.y = turn; g.userData.move = () => undefined; all[name] = g; return g; };
  const cream = soft("#f6ecdd"), coral = soft("#e27d60"), ink = soft("#4a3d3a"), gold = soft("#f2bd5c", { roughness: 0.3, metalness: 0.2 }), grey = soft("#aeb4c0", { roughness: 0.35, metalness: 0.35 });
  { // a table lamp, lit
    const shade = new THREE.MeshStandardMaterial({ color: "#ffd98a", emissive: "#ffb347", emissiveIntensity: 1, roughness: 0.7, side: THREE.DoubleSide }), halo = glow("#ffffff", { transparent: true, depthWrite: false });
    { const c = document.createElement("canvas"); c.width = c.height = 128; const q = c.getContext("2d"), f = q.createRadialGradient(64, 64, 8, 64, 64, 64); f.addColorStop(0, "rgba(255,214,130,.75)"); f.addColorStop(0.45, "rgba(255,200,105,.28)"); f.addColorStop(1, "rgba(255,200,105,0)"); q.fillStyle = f; q.fillRect(0, 0, 128, 128); halo.map = new THREE.CanvasTexture(c); }
    const top = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.56, 0.62, 48, 1, true), shade); top.position.y = 1.36; const air = sheet(halo, 0, 1.3, -0.4, 2.1, 2.1);
    const g = put("light", 1.35, 0, 0, rod(coral, 0, 0.06, 0, 0.36, 0.4, 0.12), rod(cream, 0, 0.6, 0, 0.055, 0.055, 1), ball(cream, 0, 0.3, 0, 0.17), top, ball(glow("#fff2c8"), 0, 1.3, 0, 0.17), air);
    g.userData.move = (t, shut) => { const on = Math.min(1, shut / 0.45); shade.emissiveIntensity = on * (0.95 + sin(t * 2.4) * 0.08); halo.opacity = on * (0.9 + sin(t * 2.4) * 0.1); g.children[4].visible = on > 0.1; };
  }
  { // a window, open, with the curtain blowing
    const sky = glow("#9fd0ee"), glass = new THREE.MeshPhysicalMaterial({ color: "#dff1fb", transparent: true, opacity: 0.45, roughness: 0.08 }), cloth = soft("#fff6ea", { side: THREE.DoubleSide, roughness: 0.95, clearcoat: 0 });
    const leaf = new THREE.Group(); leaf.position.set(0.52, 1.0, 0.06); leaf.add(sheet(glass, -0.5, 0, 0, 0.86, 1.1), box(cream, -0.5, 0.6, 0, 1.02, 0.1, 0.08), box(cream, -0.5, -0.6, 0, 1.02, 0.1, 0.08), box(cream, -0.96, 0, 0, 0.1, 1.3, 0.08), box(cream, -0.04, 0, 0, 0.1, 1.3, 0.08));
    const veil = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 1.18, 6, 18), cloth), rest = veil.geometry.attributes.position.array.slice(); veil.position.set(-0.3, 1.0, 0.1);
    const g = put("window", 1.42, -0.25, -0.25, sheet(sky, 0, 1.0, -0.06, 1.1, 1.26), ball(glow("#fff"), -0.2, 1.2, -0.05, 0.16, 0.1, 0.01), ball(glow("#fff"), 0, 1.16, -0.05, 0.2, 0.12, 0.01), box(cream, 0, 1.68, 0, 1.3, 0.14, 0.24), box(cream, 0, 0.33, 0.04, 1.42, 0.14, 0.36), box(cream, -0.6, 1.0, 0, 0.13, 1.4, 0.2), box(cream, 0.6, 1.0, 0, 0.13, 1.4, 0.2), leaf, veil);
    g.userData.move = (t, shut) => { leaf.rotation.y = (shut / 0.45) * (1.5 + sin(t * 1.3) * 0.12); const p = veil.geometry.attributes.position; for (let i = 0; i < p.count; i += 1) { const y = rest[i * 3 + 1], low = (0.59 - y) / 1.18; p.setZ(i, low * low * (0.3 + sin(t * 2.6 - low * 4) * 0.14) * (shut / 0.45) + 0.02); p.setX(i, rest[i * 3] + low * sin(t * 2.1 - low * 3) * 0.05); } p.needsUpdate = true; };
  }
  { // a fan
    const blades = new THREE.Group(); for (let i = 0; i < 4; i += 1) { const b = ball(soft("#7cc1c9"), 0, 0.26, 0, 0.15, 0.27, 0.03); const arm = new THREE.Group(); arm.rotation.z = (i * PI) / 2; b.rotation.y = 0.5; arm.add(b); blades.add(arm); } blades.add(ball(gold, 0, 0, 0.05, 0.1));
    const head = new THREE.Group(); head.position.y = 1.28; head.add(ring(cream, 0, 0, 0.08, 0.6, 0.045), ring(cream, 0, 0, -0.1, 0.6, 0.03), blades, ball(cream, 0, 0, -0.18, 0.2, 0.2, 0.2)); for (let i = 0; i < 12; i += 1) { const w = box(cream, 0, 0, 0.13, 1.18, 0.012, 0.012, 0.005); w.rotation.z = (i * PI) / 12; head.add(w); }
    const g = put("fan", 1.42, -0.1, -0.55, rod(cream, 0, 0.07, 0, 0.4, 0.46, 0.14), rod(cream, 0, 0.42, 0, 0.06, 0.07, 0.6), head);
    g.userData.move = (t) => { blades.rotation.z = t * 11; head.rotation.y = sin(t * 0.8) * 0.3; };
  }
  { // a page of the calendar
    const now = new Date(), page = drawn(320, 340, (q, w, h) => { q.fillStyle = "#fffaf0"; q.fillRect(0, 0, w, h); q.fillStyle = "#e2634a"; q.fillRect(0, 0, w, 84); q.textAlign = "center"; q.fillStyle = "#fff"; q.font = "700 46px system-ui, sans-serif"; q.fillText(new Intl.DateTimeFormat(document.documentElement.lang || undefined, { month: "short" }).format(now).replace(".", "").toUpperCase(), w / 2, 59); q.fillStyle = "#3b2f2c"; q.font = "700 188px system-ui, sans-serif"; q.fillText(String(now.getDate()), w / 2, 274); });
    const g = put("calendar", 1.36, 0, -0.22, box(cream, 0, 0.72, 0, 1.16, 1.24, 0.12), sheet(page, 0, 0.72, 0.066, 1.06, 1.12), ring(grey, -0.3, 1.34, 0, 0.09, 0.028), ring(grey, 0.3, 1.34, 0, 0.09, 0.028)); g.children[2].rotation.y = g.children[3].rotation.y = PI / 2; g.rotation.x = -0.08;
    g.userData.move = (t) => { g.rotation.z = sin(t * 2.2) * 0.02; };
  }
  { // an alarm clock, ringing
    const face = drawn(256, 256, (q) => { q.fillStyle = "#fffaf0"; q.fillRect(0, 0, 256, 256); q.fillStyle = "#4a3d3a"; for (let i = 0; i < 12; i += 1) { q.beginPath(); q.arc(128 + Math.cos((i * PI) / 6) * 98, 128 + Math.sin((i * PI) / 6) * 98, i % 3 ? 5 : 10, 0, 7); q.fill(); } });
    const front = new THREE.Mesh(new THREE.CircleGeometry(0.47, 48), face); front.position.set(0, 0.72, 0.2); const body = rod(coral, 0, 0.72, 0, 0.56, 0.56, 0.36); body.rotation.x = PI / 2; const minute = new THREE.Group(), hour = new THREE.Group(); minute.position.set(0, 0.72, 0.225); hour.position.set(0, 0.72, 0.215); minute.add(box(ink, 0, 0.16, 0, 0.045, 0.34, 0.02, 0.01)); hour.add(box(ink, 0, 0.11, 0, 0.06, 0.24, 0.02, 0.01)); hour.rotation.z = 1; const rim = ring(cream, 0, 0.72, 0.18, 0.51, 0.055);
    const bells = [-1, 1].map((k) => { const b = new THREE.Mesh(new THREE.SphereGeometry(0.22, 28, 14, 0, PI * 2, 0, PI / 2), gold); b.position.set(k * 0.36, 1.2, 0); b.rotation.z = -k * 0.62; return b; });
    const g = put("remind", 1.36, 0.05, -0.2, body, front, rim, minute, hour, ...bells, ball(ink, 0, 1.36, 0, 0.07), box(ink, -0.34, 0.15, 0, 0.11, 0.34, 0.11), box(ink, 0.34, 0.15, 0, 0.11, 0.34, 0.11)); g.children[8].rotation.z = -0.5; g.children[9].rotation.z = 0.5;
    g.userData.move = (t, shut) => { const on = t % 2.2 < 1 && shut > 0.1 ? 1 : 0; g.rotation.z = on * sin(t * 46) * 0.045; minute.rotation.z = -t * 0.5; g.children[7].position.x = on * sin(t * 46) * 0.12; };
  }
  { // a list, ticked off
    const g = put("todo", 1.34, 0, -0.22, box(soft("#b98052", { roughness: 0.7 }), 0, 0.82, 0, 1.06, 1.5, 0.08), box(soft("#fffaf0"), 0, 0.77, 0.05, 0.9, 1.26, 0.03, 0.02), box(grey, 0, 1.52, 0.07, 0.42, 0.16, 0.12)), ticks = [];
    for (let i = 0; i < 4; i += 1) { const y = 1.2 - i * 0.28; g.add(box(soft("#e7dccb"), 0.12, y, 0.075, i % 2 ? 0.42 : 0.52, 0.06, 0.02, 0.02), box(soft(i < 2 ? "#6fae7d" : "#e7dccb"), -0.3, y, 0.078, 0.16, 0.16, 0.03, 0.04)); const k = new THREE.Group(); k.position.set(-0.31, y - 0.01, 0.105); const a = box(cream, -0.03, -0.015, 0, 0.025, 0.07, 0.02, 0.01), b = box(cream, 0.02, 0.005, 0, 0.025, 0.12, 0.02, 0.01); a.rotation.z = 0.75; b.rotation.z = -0.7; k.add(a, b); g.add(k); ticks.push(k); }
    g.rotation.x = -0.1; g.userData.move = (t, shut) => { ticks.forEach((k, i) => { k.visible = i < 2 || shut < 0.3 - i * 0.05; if (i > 1) g.children[4 + i * 3].material.color.set(k.visible ? "#6fae7d" : "#e7dccb"); }); };
  }
  { // a battery, nearly empty
    const level = glow("#ff5a45"); const g = put("battery", 1.34, 0, -0.1, rod(new THREE.MeshPhysicalMaterial({ color: "#eef1f6", transparent: true, opacity: 0.42, roughness: 0.12 }), 0, 0.74, 0, 0.4, 0.4, 1.1), rod(ink, 0, 0.13, 0, 0.43, 0.43, 0.14), rod(ink, 0, 1.32, 0, 0.43, 0.43, 0.12), rod(grey, 0, 1.44, 0, 0.16, 0.16, 0.13), rod(level, 0, 0.32, 0, 0.34, 0.34, 0.2));
    g.userData.move = (t) => { level.color.set("#ff5a45").multiplyScalar(0.72 + 0.28 * sin(t * 4)); };
  }
  { // the bin, with its lid
    const green = soft("#5f9d78"), dark = soft("#4c8564"), lid = new THREE.Group(); lid.position.set(0, 1.18, -0.36); lid.add(box(dark, 0, 0.05, 0.38, 0.98, 0.12, 0.86), box(dark, 0, 0.1, 0.82, 0.34, 0.07, 0.1));
    const can = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.5, 1.05, 4, 1), green); can.rotation.y = PI / 4; can.position.y = 0.66; const flat = new THREE.Group(); flat.add(can); flat.scale.z = 0.86;
    const g = put("bin", 1.36, 0, -0.25, flat, lid, ...[-1, 1].map((k) => { const w = rod(ink, k * 0.4, 0.15, -0.26, 0.15, 0.15, 0.1); w.rotation.z = PI / 2; return w; }), box(cream, 0, 0.72, 0.415, 0.3, 0.3, 0.02, 0.01)); g.children[4].rotation.set(-0.09, 0, PI / 4);
    g.userData.move = (t) => { lid.rotation.x = -0.18 - Math.max(0, sin(t * 2.4)) * 0.3; };
  }
  { // a plant that wants water
    const green = soft("#8aa65a", { roughness: 0.7 }), leaves = [];
    const g = put("plant", 1.32, 0, 0, rod(coral, 0, 0.32, 0, 0.42, 0.3, 0.6), ring(coral, 0, 0.62, 0, 0.42, 0.06), rod(soft("#6b4a35", { roughness: 1, clearcoat: 0 }), 0, 0.6, 0, 0.39, 0.39, 0.06)); g.children[1].rotation.x = PI / 2;
    for (let i = 0; i < 7; i += 1) { const a = new THREE.Group(); a.position.y = 0.62; a.rotation.y = i * 0.9; const curve = new THREE.QuadraticBezierCurve3(new THREE.Vector3(0, 0, 0), new THREE.Vector3(0.1, 0.62 + (i % 3) * 0.12, 0), new THREE.Vector3(0.46, 0.34 + (i % 3) * 0.16, 0)), stem = new THREE.Mesh(new THREE.TubeGeometry(curve, 20, 0.022, 8), green), leaf = ball(green, 0.52, 0.27 + (i % 3) * 0.16, 0, 0.19, 0.1, 0.05); leaf.rotation.z = -1; a.add(stem, leaf); g.add(a); leaves.push(a); }
    g.userData.move = (t) => { leaves.forEach((a, i) => { a.rotation.z = -0.06 + sin(t * 1.4 + i) * 0.035; }); };
  }
  { // a little car with its cable
    const red = soft("#e2694c", { roughness: 0.25 }), body = new THREE.Group(); body.add(box(red, 0, 0.36, 0, 1.24, 0.34, 0.66, 0.15), box(red, -0.04, 0.62, 0, 0.74, 0.36, 0.56, 0.16), box(soft("#cfe6f2", { roughness: 0.1 }), -0.04, 0.64, 0, 0.62, 0.22, 0.58, 0.08), box(soft("#cfe6f2", { roughness: 0.1 }), -0.04, 0.64, 0, 0.77, 0.21, 0.44, 0.08), ball(glow("#fff0c0"), 0.6, 0.4, 0.2, 0.06), ball(glow("#fff0c0"), 0.6, 0.4, -0.2, 0.06));
    for (const x of [-0.36, 0.36]) for (const z of [-0.31, 0.31]) { const w = rod(ink, x, 0.19, z, 0.18, 0.18, 0.12); w.rotation.x = PI / 2; const c = rod(grey, x, 0.19, z * 1.18, 0.08, 0.08, 0.04); c.rotation.x = PI / 2; body.add(w, c); }
    const cable = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[-0.5, 0.45, 0.34], [-0.62, 0.1, 0.55], [-0.2, 0.04, 0.72], [0.3, 0.05, 0.7]].map((p) => new THREE.Vector3(...p))), 40, 0.028, 8), soft("#5fae7d")); const g = put("car", 1.4, 0, -0.45, body, cable, box(soft("#5fae7d"), 0.38, 0.07, 0.69, 0.2, 0.11, 0.12)); g.scale.setScalar(1.15);
    g.userData.move = (t) => { body.rotation.z = sin(t * 1.6) * 0.012; };
  }
  { // the robot vacuum, stuck
    const eye = glow("#ff6a4a"), top = new THREE.Group(); top.add(rod(cream, 0, 0.17, 0, 0.56, 0.58, 0.24), rod(grey, 0, 0.3, 0, 0.5, 0.54, 0.04), rod(coral, 0, 0.35, -0.12, 0.17, 0.19, 0.1), ball(eye, 0, 0.32, 0.36, 0.07, 0.04, 0.07), box(ink, 0, 0.14, 0.52, 0.6, 0.12, 0.14)); const g = put("robot", 1.32, 0.25, -0.15, top, box(soft("#8fb3c9", { roughness: 0.95, clearcoat: 0 }), 0.46, 0.06, 0.5, 0.5, 0.1, 0.3)); g.scale.setScalar(1.12);
    g.userData.move = (t) => { const pull = t % 2 < 1.1 ? sin(t * 26) * 0.03 : 0; top.rotation.y = pull; top.rotation.x = 0.62 + pull * 0.5; top.position.y = 0.34; eye.color.set(t % 0.8 < 0.4 ? "#ff6a4a" : "#7c2f22"); };
  }
  { // the sun
    const rays = new THREE.Group(), warm = soft("#ffb84d", { emissive: "#ff9d2e", emissiveIntensity: 0.35 }); for (let i = 0; i < 10; i += 1) { const a = new THREE.Group(); a.rotation.z = (i * PI) / 5; const r = new THREE.Mesh(new THREE.CapsuleGeometry(0.055, 0.16, 6, 12), warm); r.position.y = 0.66; a.add(r); rays.add(a); }
    const g = put("sun", 1.36, -0.1, -0.15, rays, ball(soft("#ffd064", { emissive: "#ffab33", emissiveIntensity: 0.4 }), 0, 0, 0, 0.44, 0.44, 0.3)); g.children.forEach((o) => { o.position.y = 1.62; });
    g.userData.move = (t) => { rays.rotation.z = t * 0.35; const k = 1 + sin(t * 2) * 0.03; g.children[1].scale.multiplyScalar(k / (g.userData.was ?? 1)); g.userData.was = k; };
  }
  { // a present
    const red = soft("#e2694c"), g = put("party", 1.36, 0, -0.35, box(soft("#7cc1c9"), 0, 0.4, 0, 0.9, 0.78, 0.9, 0.07), box(soft("#93d2d9"), 0, 0.84, 0, 1.0, 0.2, 1.0, 0.07), box(red, 0, 0.42, 0, 0.18, 0.8, 0.92, 0.02), box(red, 0, 0.42, 0, 0.92, 0.8, 0.18, 0.02), box(red, 0, 0.85, 0, 0.19, 0.22, 1.02, 0.02), box(red, 0, 0.85, 0, 1.02, 0.22, 0.19, 0.02), ring(red, -0.2, 1.06, 0, 0.17, 0.055), ring(red, 0.2, 1.06, 0, 0.17, 0.055), ball(red, 0, 0.99, 0, 0.09)); g.children[6].rotation.y = 0.5; g.children[7].rotation.y = -0.5;
    g.userData.move = (t) => { g.children[1].rotation.z = sin(t * 9) * 0.012; };
  }
  { // the moon and two stars
    const shape = new THREE.Shape(); shape.absarc(0, 0, 0.56, 0.9, 5.4, false); shape.absarc(0.28, 0, 0.46, 5.05, 1.23, true); const moon = new THREE.Mesh(new THREE.ExtrudeGeometry(shape, { depth: 0.12, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.06, bevelSegments: 5, curveSegments: 40 }), soft("#ffe2a0", { emissive: "#ffc861", emissiveIntensity: 0.45 })); moon.position.set(0, 1.55, -0.06); moon.rotation.z = -0.3;
    const point = new THREE.Shape(); for (let i = 0; i < 10; i += 1) { const r = i % 2 ? 0.06 : 0.14, a = (i * PI) / 5 + PI / 2; point[i ? "lineTo" : "moveTo"](Math.cos(a) * r, Math.sin(a) * r); } const sg = new THREE.ExtrudeGeometry(point, { depth: 0.04, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02 }), stars = [[0.3, 1.56], [0.62, 1.2]].map(([x, y]) => { const m = new THREE.Mesh(sg, soft("#fff0c4", { emissive: "#ffd98a", emissiveIntensity: 0.5 })); m.position.set(x, y, 0.05); return m; });
    const g = put("bed", 1.34, -0.1, -0.1, moon, ...stars); g.userData.move = (t) => { moon.position.y = 1.55 + sin(t * 1.1) * 0.05; stars.forEach((m, i) => { m.rotation.z = sin(t * 1.4 + i * 2) * 0.3; m.scale.setScalar(0.85 + sin(t * 2.3 + i * 2) * 0.18); }); };
  }
  return all;
}

const POINTS = { turn: 0.24, armR: 1.4, armL: 0.45 };
/** How the pet stands beside each of them. */
export const THING_MOODS = {
  light: { ...POINTS, smile: 0.35, brow: 0.5, look: [0.9, 0.35] }, window: { ...POINTS, smile: -0.35, mouth: 0.12, brow: -0.7, look: [0.9, 0.1], sad: 0.4 },
  fan: { ...POINTS, smile: 0.5, mouth: 0.4, open: 0.62, blush: 1, look: [0.9, 0], armR: 0.8, armL: 0.8 }, calendar: { ...POINTS, smile: 0.8, brow: 0.6, look: [0.9, -0.1] },
  remind: { ...POINTS, smile: 0.7, mouth: 0.5, brow: 0.8, look: [0.7, 0], armR: 1.9, armL: 1.6 }, todo: { ...POINTS, smile: 0.8, brow: 0.4, look: [0.9, -0.1] },
  battery: { ...POINTS, smile: -0.2, brow: -0.6, open: 0.6, look: [0.9, -0.2], sad: 0.5 }, bin: { ...POINTS, smile: 0.6, brow: 0.4, look: [0.9, -0.2] }, plant: { ...POINTS, smile: -0.3, brow: -0.8, look: [0.9, -0.2], sad: 0.6 },
  car: { ...POINTS, smile: 0.2, brow: -0.4, look: [0.9, -0.5] }, robot: { ...POINTS, smile: -0.5, mouth: 0.2, brow: -0.9, look: [0.8, -0.8], sad: 0.6 }, sun: { ...POINTS, smile: 1, mouth: 0.6, blush: 1, look: [0.5, 0.5], armR: 2.1, armL: 1.9 },
  party: { ...POINTS, smile: 1, mouth: 0.9, joy: 1, blush: 1, armR: 2.4, armL: 2.4, jump: 1 }, bed: { ...POINTS, smile: 0.35, mouth: 0.45, open: 0.36, night: 0.6, look: [0.3, -0.1], armR: 1.2, armL: 0.2, lean: 0.03 },
};

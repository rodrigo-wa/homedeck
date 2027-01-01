import * as THREE from "three";
import { Shapes, buildPiece, paintPiece } from "./furniture";
import type { MaquetteModel, Paint } from "./maquetteRooms";
import { TONES } from "./shapes";

// The miniatures of the Maquette layout: one room by itself, open at the front, lit as the real one. It is part of
// the 3D engine's file. On the first screen they are pictures, taken once and kept (maquetteShots.ts); an open room
// is drawn for real, and only when it turns or its light changes. Its shadows never move, so they are drawn once.

type Palette = Partial<Record<keyof typeof TONES, string>>;
const WOOD: Palette = { soft: "#efe6d8", light: "#d8c3a5", body: "#b08d68", mid: "#8a6a4d", dark: "#4a3d35", deep: "#25211f", leaf: "#6f8f63", water: "#8fb3c4" };
const mix = (a: string, b: string, k: number) => `#${new THREE.Color(a).lerp(new THREE.Color(b), k).getHexString()}`;
const cloth = (color: string): Palette => ({ ...WOOD, body: color, light: mix(color, "#ffffff", 0.24), mid: mix(color, "#000000", 0.24), soft: mix(color, "#fff6e8", 0.62) });
const PALETTES: Record<Exclude<Paint, "accent" | "accent2" | "bed">, Palette> = {
  wood: WOOD, cloth: cloth("#8b979c"), clay: cloth("#b5674a"), grey: { ...WOOD, mid: "#c9d0cd", dark: "#b7c0bc", body: "#d8dedb", light: "#e3e8e5" },
  green: { ...WOOD, body: "#7d8b76", light: "#e9dfcf", mid: "#66745f" }, steel: { ...WOOD, body: "#c2c7c8", light: "#dfe3e3", mid: "#8d9496", soft: "#e9ecec", dark: "#4c565b", deep: "#23282b" },
  cream: { ...WOOD, mid: "#dfd5c5", dark: "#cfc2ae", body: "#eae1d3", light: "#f2ebdf" }, white: { ...WOOD, body: "#eceae4", light: "#f7f5f0", mid: "#c9c8c2", soft: "#faf8f4" },
  gold: { ...WOOD, mid: "#e7c98f", dark: "#d9b877", body: "#f0dbb0", light: "#f6e8c8" }, lamp: { ...WOOD, soft: "#fff0d2" },
};
const FOV = 25.6;
export const REST = { az: 0.78, pitch: 0.6 };
/** The room left around it on the canvas of an open room, so it can turn. */
export const PAD = 0.16;

interface Mood { sky: THREE.Color; ground: THREE.Color; air: number; sun: THREE.Color; shine: number; lamps: number }
const mood = (sky: string, ground: string, air: number, sun: string, shine: number, lamps: number): Mood => ({ sky: new THREE.Color(sky), ground: new THREE.Color(ground), air, sun: new THREE.Color(sun), shine, lamps });
/** Night and day, each with the lamps off and on. */
const MOODS = {
  night: [mood("#8ea6c4", "#2a2730", 0.62, "#9db8da", 0.75, 0), mood("#cdb8a6", "#4a352a", 1.05, "#9db8da", 0.35, 1.5)],
  day: [mood("#eef3fa", "#c3b8aa", 1.32, "#fff4e4", 2.25, 0), mood("#fff3e2", "#d8bf9d", 1.4, "#fff1dc", 2.1, 0.95)],
};

/** How the light of a lamp is split: around it, and down with the shadows. */
const AROUND = 0.62; const DOWN = 1.15;
class Diorama {
  readonly scene = new THREE.Scene();
  readonly camera = new THREE.PerspectiveCamera(FOV, 1, 0.5, 200);
  private air = new THREE.HemisphereLight();
  private sun = new THREE.DirectionalLight();
  private lamps: Array<{ light: THREE.PointLight | THREE.SpotLight; power: number }> = [];
  private panes: THREE.MeshStandardMaterial[] = [];
  private glow = new THREE.MeshBasicMaterial({ color: "#ffe2ae", transparent: true });
  private bulbs = new THREE.Group();
  private corners: THREE.Vector3[] = [];
  private middle = new THREE.Vector3();
  private far = 10;

  constructor(private model: MaquetteModel, shapes: Shapes) {
    const { scene } = this;
    const { accent, floor, height, lamps, lines, onWall, pieces } = model;
    const plain = (color: string) => new THREE.MeshStandardMaterial({ color, roughness: 0.9 });
    const add = (w: number, h: number, d: number, x: number, y: number, z: number, material: THREE.Material) => {
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
      mesh.position.set(x, y, z); mesh.castShadow = mesh.receiveShadow = true; scene.add(mesh);
      return mesh;
    };
    const ground = plain(model.ground); const seam = plain(mix(model.ground, "#3a2a1c", 0.42)); const paper = plain(model.wall);
    for (const box of floor) {
      const x = box.x + box.w / 2; const z = box.z + box.d / 2;
      add(box.w, 0.16, box.d, x, -0.08, z, ground);
      if (lines === "none") continue;
      const step = lines === "planks" ? 0.49 : 0.62;
      for (let at = box.x + step; at < box.x + box.w - 0.05; at += step) add(0.012, 0.004, box.d, at, 0.001, z, seam).castShadow = false;
      if (lines === "tiles") for (let at = box.z + step; at < box.z + box.d - 0.05; at += step) add(box.w, 0.004, 0.012, x, 0.001, at, seam).castShadow = false;
      this.corners.push(...[0, 1].flatMap((i) => [0, 1].map((j) => new THREE.Vector3(box.x + box.w * i, -0.16, box.z + box.d * j))));
    }
    if (lines === "none") for (const box of floor) this.corners.push(...[0, 1].flatMap((i) => [0, 1].map((j) => new THREE.Vector3(box.x + box.w * i, -0.16, box.z + box.d * j))));
    if (height > 0) for (const { from, line, to, wall } of model.walls) {
      const long = to - from; const y = height / 2 - 0.16;
      if (wall === "N") add(long + 0.12, height, 0.12, from + long / 2 - 0.06, y, line - 0.06, paper); else add(0.12, height, long, line - 0.06, y, from + long / 2, paper);
      for (const end of [from - 0.12, to]) this.corners.push(wall === "N" ? new THREE.Vector3(end, height - 0.16, line - 0.12) : new THREE.Vector3(line - 0.12, height - 0.16, end));
    }
    for (const { at, h, line, type, w, wall, y } of onWall) {
      const put = (width: number, high: number, deep: number, material: THREE.Material) => (wall === "N" ? add(width, high, deep, at, y + h / 2, line + 0.01, material) : add(deep, high, width, line + 0.01, y + h / 2, at, material));
      put(w, h, 0.03, plain(type === "window" ? "#f3eee6" : type === "art" ? "#c9a27e" : "#d9cbb8"));
      if (type === "door") { put(w - 0.12, h - 0.08, 0.05, plain("#a98259")); continue; }
      const pane = plain(type === "art" ? accent[0] : "#2d3e50");
      if (type === "window") { this.panes.push(pane); pane.roughness = 0.4; }
      put(w - 0.12, h - 0.12, 0.036, pane);
      if (type === "window") put(0.04, h - 0.1, 0.05, plain("#f3eee6")); else put(w * 0.42, h * 0.42, 0.042, plain(accent[1]));
    }
    const palettes: Record<string, Palette> = { ...PALETTES, accent: cloth(accent[0]), accent2: cloth(accent[1]), bed: { ...WOOD, light: accent[0], soft: "#f3eee6" } };
    for (const piece of pieces) {
      // A paper model keeps its paper car.
      const mesh = buildPiece({ ...piece, car: undefined }, shapes);
      if (!mesh) continue;
      mesh.scale.set(piece.sx ?? 1, piece.sy ?? 1, piece.sz ?? 1);
      mesh.geometry = mesh.geometry.clone();
      mesh.geometry.userData = {};
      const palette = palettes[piece.paint];
      paintPiece(mesh, (drawn) => { const tone = (Object.keys(TONES) as Array<keyof typeof TONES>).find((name) => TONES[name] === drawn)!; return palette[tone] ?? drawn; });
      scene.add(mesh);
      mesh.updateMatrixWorld();
      const box = new THREE.Box3().setFromObject(mesh);
      for (const x of [box.min.x, box.max.x]) for (const z of [box.min.z, box.max.z]) this.corners.push(new THREE.Vector3(x, box.max.y, z));
      if (piece.kind === "floorlamp") { const bulb = new THREE.Mesh(new THREE.CylinderGeometry(0.132, 0.204, 0.264, 32), this.glow); bulb.position.set(piece.x, (piece.y ?? 0) + 1.37, piece.z); this.bulbs.add(bulb); }
    }
    scene.add(this.bulbs);
    const all = new THREE.Box3().setFromPoints(this.corners);
    all.getCenter(this.middle);
    this.far = all.getSize(new THREE.Vector3()).length() * 2.1;

    const reach = Math.max(3.2, this.far / 4);
    const { sun } = this;
    sun.position.set(this.middle.x + 4.5 * (reach / 4), 6.5 * (reach / 4), this.middle.z + 4 * (reach / 4)); sun.target.position.copy(this.middle).setY(0); sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024); sun.shadow.radius = 3; sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.03;
    Object.assign(sun.shadow.camera, { left: -reach, right: reach, top: reach, bottom: -reach, far: reach * 5 });
    scene.add(this.air, sun, sun.target);
    lamps.forEach(([x, y, z, power], index) => {
      // A lamp that casts shadows all around is costly, and Safari shades it wrong. So a lamp is two lights: one all around
      // without shadows, and one from above it, looking down, that draws the shadows of the furniture.
      const range = 9 * Math.max(1, reach / 4);
      const around = new THREE.PointLight("#ffbf7a", 0, range, 1.7);
      around.position.set(x, y, z);
      scene.add(around); this.lamps.push({ light: around, power: index < 2 ? power * AROUND : power });
      if (index > 1) return;
      const down = new THREE.SpotLight("#ffbf7a", 0, range, 1.12, 0.7, 1.7);
      down.position.set(x + (this.middle.x - x) * 0.12, Math.max(y, Math.min(2.45, y + 0.9)), z + (this.middle.z - z) * 0.12);
      down.target.position.set(x + (this.middle.x - x) * 0.55, 0, z + (this.middle.z - z) * 0.55);
      down.castShadow = true; down.shadow.mapSize.set(1024, 1024); down.shadow.radius = 3; down.shadow.bias = -0.0008; down.shadow.normalBias = 0.03;
      down.shadow.camera.near = 0.1;
      scene.add(down, down.target); this.lamps.push({ light: down, power: power * DOWN });
    });
  }

  /** `lit` goes from 0 (off) to 1; `sun` from night (0) to day (1). */
  light(sun: number, lit: number, color = "#ffbf7a") {
    const blend = (a: number, b: number, c: number, d: number) => (a + (b - a) * lit) * (1 - sun) + (c + (d - c) * lit) * sun;
    const [no, on] = MOODS.night; const [dayNo, dayOn] = MOODS.day;
    const hue = (part: "sky" | "ground" | "sun") => no[part].clone().lerp(on[part], lit).lerp(dayNo[part].clone().lerp(dayOn[part], lit), sun);
    this.air.color.copy(hue("sky")); this.air.groundColor.copy(hue("ground")); this.air.intensity = blend(no.air, on.air, dayNo.air, dayOn.air);
    this.sun.color.copy(hue("sun")); this.sun.intensity = blend(no.shine, on.shine, dayNo.shine, dayOn.shine);
    const power = blend(no.lamps, on.lamps, dayNo.lamps, dayOn.lamps);
    for (const lamp of this.lamps) { lamp.light.color.set(color); lamp.light.intensity = lamp.power * power; }
    this.glow.color.set(color).lerp(new THREE.Color("#fff6e4"), 0.62); this.glow.opacity = Math.min(1, lit * 1.4); this.bulbs.visible = lit > 0.02;
    for (const pane of this.panes) pane.color.set("#24344a").lerp(new THREE.Color("#cfe2ea"), sun);
  }

  look(az: number, pitch: number) {
    const { camera, far, middle } = this;
    camera.position.set(middle.x + Math.sin(az) * Math.cos(pitch) * far, middle.y + Math.sin(pitch) * far, middle.z + Math.cos(az) * Math.cos(pitch) * far);
    camera.lookAt(middle); camera.updateMatrixWorld();
  }

  /** Where the room is in the view at rest, as a part of the whole picture (0 to 1). */
  frame() {
    this.camera.clearViewOffset(); this.camera.aspect = 1; this.camera.updateProjectionMatrix();
    this.look(REST.az, REST.pitch);
    let x1 = 9; let x2 = -9; let y1 = 9; let y2 = -9;
    const point = new THREE.Vector3();
    for (const corner of this.corners) { point.copy(corner).project(this.camera); x1 = Math.min(x1, point.x); x2 = Math.max(x2, point.x); y1 = Math.min(y1, point.y); y2 = Math.max(y2, point.y); }
    const e = 0.006;
    const box = { x: (x1 + 1) / 2 - e, y: (1 - y2) / 2 - e, w: (x2 - x1) / 2 + e * 2, h: (y2 - y1) / 2 + e * 2 };
    const [x, y, z] = this.model.lamps[0];
    point.set(x, y, z).project(this.camera);
    return { ...box, spot: [((point.x + 1) / 2 - box.x) / box.w, ((1 - point.y) / 2 - box.y) / box.h] as [number, number] };
  }

  dispose() {
    this.scene.traverse((item) => {
      if (item instanceof THREE.Mesh) { item.geometry.dispose(); if (!item.material.vertexColors) item.material.dispose(); }
      if (item instanceof THREE.Light) item.dispose();
    });
  }
}

function engine(canvas: HTMLCanvasElement) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  // Safari can take the usual kinds of shadow for darkness everywhere (seen on the iPad and iPhone simulators); this kind it draws well.
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.VSMShadowMap; renderer.shadowMap.autoUpdate = false;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.03;
  renderer.setClearColor(0, 0); renderer.setPixelRatio(1);
  return renderer;
}

export interface Shot { w: number; h: number; spot: [number, number]; off: Blob; on: Blob }

/** Takes the pictures of the rooms, one after the other. */
export class MaquetteStudio {
  private canvas = document.createElement("canvas");
  private renderer = engine(this.canvas);
  private shapes = new Shapes();
  private lost = false;
  constructor() { this.canvas.addEventListener("webglcontextlost", () => { this.lost = true; }); }

  async photograph(model: MaquetteModel, day: boolean, width: number): Promise<Shot> {
    const room = new Diorama(model, this.shapes);
    try {
      const box = room.frame();
      const shape = box.w / box.h;
      const w = Math.round(shape >= 1.1 ? width : (width * shape) / 1.1); const h = Math.round(w / shape);
      this.renderer.setSize(w, h, false);
      room.camera.setViewOffset(w / box.w, w / box.w, (box.x * w) / box.w, (box.y * w) / box.w, w, h);
      this.renderer.shadowMap.needsUpdate = true;
      const take = async (lit: number) => {
        room.light(day ? 1 : 0, lit);
        this.renderer.render(room.scene, room.camera);
        const blob = await new Promise<Blob | null>((done) => this.canvas.toBlob(done, "image/webp", 0.9));
        if (this.lost || !blob) throw new Error("no picture");
        return blob;
      };
      // The lamps cast their shadows only once they give light, so the lit picture comes first.
      const on = await take(1);
      return { w, h, spot: box.spot, off: await take(0), on };
    } finally { room.dispose(); }
  }
  dispose() { this.renderer.dispose(); this.renderer.forceContextLoss(); }
}

/** An open room, drawn for real. */
export class MaquetteStage {
  private renderer: THREE.WebGLRenderer;
  private room: Diorama;
  private box: ReturnType<Diorama["frame"]>;
  private now = { sun: 0, lit: 0, az: REST.az, pitch: REST.pitch };
  private goal = { ...this.now };
  private color = new THREE.Color("#ffbf7a");
  private hue = new THREE.Color("#ffbf7a");
  private raf = 0;
  private last = 0;
  private slow = 0;
  private gone = false;
  readonly shape: number;

  constructor(private canvas: HTMLCanvasElement, model: MaquetteModel, private hooks: { onFirst: () => void; onGiveUp: () => void }, start: { sun: number; lit: number; color?: string; az?: number }) {
    this.renderer = engine(canvas);
    canvas.addEventListener("webglcontextlost", () => { if (!this.gone) hooks.onGiveUp(); });
    this.room = new Diorama(model, new Shapes());
    this.box = this.room.frame();
    this.shape = this.box.w / this.box.h;
    this.now = { sun: start.sun, lit: start.lit, az: start.az ?? REST.az, pitch: REST.pitch };
    this.goal = { ...this.now, az: REST.az };
    if (start.color) { this.color.set(start.color); this.hue.set(start.color); }
    // Every lamp gives light once, so its shadow is there when it is turned on.
    this.room.light(start.sun, 1); this.renderer.shadowMap.needsUpdate = true;
    this.size();
    this.renderer.render(this.room.scene, this.room.camera);
    this.draw(); hooks.onFirst(); this.wake();
  }

  size() {
    const { box, canvas } = this;
    const ratio = Math.min(2, Math.max(1.6, window.devicePixelRatio || 1)); // Finer than the screen, or thin edges would show steps.
    const w = Math.min(1700, Math.round(canvas.clientWidth * ratio)); const h = Math.round((w * canvas.clientHeight) / (canvas.clientWidth || 1));
    if (!w || !h || this.gone) return;
    this.renderer.setSize(w, h, false);
    const inner = w / (1 + PAD * 2); const whole = inner / box.w;
    this.room.camera.setViewOffset(whole, whole, box.x * whole - inner * PAD, box.y * whole - (inner / this.shape) * PAD, w, h);
    this.draw();
  }
  light(sun: number, lit: number, color?: string) { this.goal.sun = sun; this.goal.lit = lit; if (color) this.hue.set(color); this.wake(); }
  /** Turns it by hand; `null` brings it back to rest. */
  turn(by: { az: number; pitch: number } | null) {
    this.goal.az = REST.az + (by ? Math.max(-0.62, Math.min(0.62, by.az)) : 0); this.goal.pitch = REST.pitch + (by ? Math.max(-0.3, Math.min(0.38, by.pitch)) : 0);
    this.wake();
  }
  private wake() { if (!this.raf && !this.gone) { this.last = 0; this.raf = requestAnimationFrame(this.step); } }
  private step = (time: number) => {
    this.raf = 0;
    if (this.gone) return;
    const gap = this.last ? time - this.last : 16;
    // A device that takes this long for each drawing goes on with the picture.
    if (this.last) { this.slow = gap > 90 ? this.slow + 1 : 0; if (this.slow > 9) { this.hooks.onGiveUp(); return; } }
    this.last = time;
    const pace = 1 - Math.exp(-Math.min(gap, 60) / 130);
    let moving = false;
    for (const key of ["sun", "lit", "az", "pitch"] as const) {
      const left = this.goal[key] - this.now[key];
      if (Math.abs(left) < 0.0012) this.now[key] = this.goal[key]; else { this.now[key] += left * pace; moving = true; }
    }
    if (Math.abs(this.hue.r - this.color.r) + Math.abs(this.hue.g - this.color.g) + Math.abs(this.hue.b - this.color.b) > 0.01) { this.color.lerp(this.hue, pace); moving = true; }
    this.draw();
    if (moving) this.raf = requestAnimationFrame(this.step);
  };
  private draw() {
    this.room.light(this.now.sun, this.now.lit, `#${this.color.getHexString()}`);
    this.room.look(this.now.az, this.now.pitch);
    this.renderer.render(this.room.scene, this.room.camera);
  }
  dispose() { this.gone = true; cancelAnimationFrame(this.raf); this.room.dispose(); this.renderer.dispose(); this.renderer.forceContextLoss(); }
}

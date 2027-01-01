import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { GTAOPass } from "three/examples/jsm/postprocessing/GTAOPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { AIRY, fence, net, RAIL, type Stuff } from "./fences";
import { bringCar, carFiles, carHere } from "./carshape";
import { floorOf } from "./choose";
import { finished, floorSlab } from "./finish";
import type { HousePaint } from "./paint";
import { buildPiece, paintPiece, partsOf, Shapes, surfaceOf } from "./furniture";
import { canFinish, type Finish, FINISHES, type Flooring, FLOORING_HUE, FLOORINGS, type Slot } from "./slots";
import { joinWalls, type Run } from "./joints";
import type { Picture } from "./lite";
import { mix, smooth } from "./world/mass";
import { World, type Going, type Marks, type Sky, type WorldSpec } from "./world/world";
import type { Box, CoverLook, House3D, Insets, LightLook, LightSource, Part, Piece, Wall } from "./types";

// The house in 3D. It draws only while something moves (camera, lights, the opening), so a wall tablet at
// rest spends nothing. Shadows are made once, and again only when the house or its light sources change.
// This file and furniture.ts become a file of their own, loaded only by the 3D plan layout.

const THICK = 0.2;
/** The light edge on top of a wall. */
const CAP = 0.03;
const TALL = 2.05;
const LOW = 0.72;
const INNER = 1.2;
const FENCE = 0.3;
/** A whole wall in metres, and how high one that can be seen through is drawn when it is that high. */
const WHOLE = 2.1;
const OPEN = 1.6;
const SHADE = 1.7;
/** Every wall, while the house is being changed. */
const EDITED = 0.95;
/** Where the glass of a window starts and ends, in its wall. */
const SILL = 0.42;
const HEAD = 0.88;
const FOV = 31;
const AZ = -0.36;
const POL = 0.8;
const HIDDEN = 1; // Layer of the pieces that only cast shadows.
/** A frame slower than this, on average, makes the plan simpler. */
const SLOW = 1000 / 22;
/** Already felt by whoever is looking: counted from the opening on. */
const HEAVY = 1000 / 12;

/** The colors of the house in daylight, as it is seen from outside: what each one drawn for the stage turns into. */
/** What the background colors in the lights, and stays white while the house is changed. */
const REAL: Record<string, string> = { "#a39be0": "#ffffff", "#281f46": "#cfc6b8", "#b2aaf0": "#fff6ea", "#67608c": FLOORING_HUE.wood };
/** What lies around the house is the background itself. */
const AROUND = "#4b4673";
const DAY: Record<string, string> = { "#67608c": "#c39f77", "#4f5a78": "#92a179", "#7871a0": "#e8dfd0", "#d6d1ee": "#fffaf0", "#6f68a0": "#30291f", "#b9c4ff": "#bcd6ea", "#7f8ee8": "#26323c", "#4b4673": "#8b9a72", "#9189bd": "#3c4046", "#8a7a98": "#a67c52", "#6f8f74": "#6d8a4c" };

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const ease = (t: number) => 1 - (1 - t) ** 4;
const spring = (t: number) => { const c = 1.5; return 1 + (c + 1) * (t - 1) ** 3 + c * (t - 1) ** 2; };

interface View { x: number; z: number; az: number; pol: number; dist: number }
interface WallPart { wall: Wall; bits: Array<{ mesh: THREE.Object3D; from: number; to: number }>; cap?: THREE.Mesh; height: number; delay: number; snap: boolean; front: number; sides: [string?, string?] }
type Solid = THREE.Mesh<THREE.BufferGeometry, THREE.Material>;
export type EditMode = "pieces" | "parts";
/** Where something was left: a piece, or a door or wall with the direction of its line. */
export interface Drop { x: number; z: number; along?: "x" | "z" }
interface Grab { id: string; dx: number; dz: number; live: boolean; at: Drop }
const PART_COLORS: Record<Part["type"], string> = { door: "#ffc48f", window: "#9ad6ff", open: "#ffffff", wall: "#cbbcff", line: "#9fe3c0" };
const PICKED = "#f58b4c";
/** A curtain or blind as built: `lay` puts it where `now` says (0 closed, 1 open). Seen from the street, over a wall
 * that came down, its window would hide it: then it moves from `off`, inside, to the outer face of the wall. */
interface CoverPart { key: string; group: THREE.Group; hang: THREE.Group; off: number; inner: boolean; front: number; wall: WallPart; w: number; now: number; goal: number; lay: (height: number, shut: number) => void }
/** Puts a piece where it goes, at its size. `size`: how much of its height it has, while it appears or sinks with its wall. */
for (const [path, url] of Object.entries(import.meta.glob<string>("../../cars/*.car", { eager: true, query: "?url", import: "default" }))) carFiles[path.split("/").pop()!.replace(".car", "")] = url;
const stand = (mesh: THREE.Object3D, size = 1, wide = 1) => { const { sx = 1, sy = 1, sz = 1, y = 0 } = mesh.userData.piece as Piece; mesh.scale.set(wide * sx, Math.max(0.001, size * sy), wide * sz); mesh.position.y = y * size; };
interface LampPart { light: THREE.PointLight; power: number; goal: number; color: THREE.Color; aim: THREE.Color }

export interface SceneOptions {
  /** No animation (reduced motion, or animations off on this device). */
  still: boolean;
  /** 0 best, 1 without soft contact shadows, 2 the simplest. */
  quality: number;
  /** A color of the house, as drawn, in the background chosen in Settings. */
  tint: (drawn: string) => string;
  onFrame: () => void;
  /** A tap on the plan, in metres (null outside the ground), and the curtain under it. */
  onTap: (spot: { x: number; z: number } | null, cover?: string) => void;
  onQuality: (quality: number) => void;
  /** While editing: something was tapped (null: nothing there), or dragged to a new place. */
  onPick: (id: string | null) => void;
  onDrop: (id: string, at: Drop) => void;
  /** The device lost its graphics for good. */
  onGiveUp: () => void;
  /** Somebody asked for this quality: it isn't lowered on a slow device. */
  fixed?: boolean;
  /** The device can't keep up, even at the simplest where the quality may be lowered: only told, nothing changes. */
  onStruggle?: () => void;
  /** Seen from outside: which stop the view is at or going to (1 the house, 5 the Earth), and how its maps are coming. */
  onStop?: (stop: number) => void;
  onGoing?: (going: Going) => void;
  /** The street shows around the open house, or stopped. */
  onAround?: (there: boolean) => void;
  /** Draws nothing by itself: it only takes pictures (see `photograph`), of this size in pixels. */
  studio?: { w: number; h: number; az: number };
  /** The house stands on the page of another layout: a soft shadow around it instead of the dark floor of a stage. */
  bare?: boolean;
}

/** The room the house leaves around it in a picture, where the ground fades away. */
const MARGIN = 1.32;

export class PlanScene {
  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera = new THREE.PerspectiveCamera(FOV, 1, 1, 160);
  private composer?: EffectComposer;
  private tiny = new THREE.WebGLRenderTarget(4, 4);
  private moon: THREE.DirectionalLight;
  private home = new THREE.Group();
  private shell = new THREE.Group();
  private stuff = new THREE.Group();
  private lights = new THREE.Group();
  private marks = new THREE.Group();
  private shapes = new Shapes();
  private drapes = new THREE.Group();
  private covers: CoverPart[] = [];
  private looks: CoverLook[] = [];
  private cloth = new THREE.MeshStandardMaterial({ roughness: 0.95, emissiveIntensity: 0.45, side: THREE.DoubleSide });
  private slat = new THREE.MeshStandardMaterial({ roughness: 0.6, emissiveIntensity: 0.45 });
  private voile = new THREE.MeshStandardMaterial({ roughness: 1, emissiveIntensity: 0.5, side: THREE.DoubleSide, transparent: true, opacity: 0.5, depthWrite: false });
  private air = new THREE.HemisphereLight("#a39be0", "#281f46", 0.66);
  private glass = new THREE.MeshStandardMaterial({ transparent: true, opacity: 0.42, roughness: 0.15, emissiveIntensity: 0.35, depthWrite: false });
  private leaf = new THREE.MeshStandardMaterial({ roughness: 0.6 });
  private shade = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false });
  private key = "";
  private built = { shell: "", lamps: "" };
  private edit: EditMode | null = null;
  private chosen: string | null = null;
  private grab: Grab | null = null;
  /** What was under the finger when it came down. */
  private under: string | null = null;
  private cast = 0;
  private studio?: { scene: THREE.Scene; camera: THREE.PerspectiveCamera; target: THREE.WebGLRenderTarget };
  private house?: House3D;
  private floor = new THREE.MeshStandardMaterial({ roughness: 0.7 });
  private grass = new THREE.MeshStandardMaterial({ roughness: 0.95 });
  private side = new THREE.MeshStandardMaterial({ roughness: 0.85 });
  /** The colors somebody chose for walls, floors and doors: the background doesn't change them. */
  private own = new Map<string, THREE.MeshStandardMaterial>();
  private top = new THREE.MeshStandardMaterial({ roughness: 0.7, emissiveIntensity: 0.3 });
  private metal = new THREE.MeshStandardMaterial({ roughness: 0.45, metalness: 0.25 });
  private wood = new THREE.MeshStandardMaterial({ roughness: 0.8 });
  private green = new THREE.MeshStandardMaterial({ roughness: 1 });
  private wire = new THREE.MeshStandardMaterial({ roughness: 0.6, transparent: true, side: THREE.DoubleSide, depthWrite: false });
  private walls: WallPart[] = [];
  private posts: Array<{ body: THREE.Mesh; cap: THREE.Mesh; walls: WallPart[] }> = [];
  private pieces: Solid[] = [];
  private hung: Array<{ piece: Solid; wall: WallPart; size: number; down: number }> = [];
  private lamps = new Map<string, LampPart>();
  private now: View = { x: 0, z: 0, az: AZ - 0.75, pol: 0.42, dist: 40 };
  private goal: View = { x: 0, z: 0, az: AZ, pol: POL, dist: 28 };
  private framed: Box | null = null;
  private room: string | null = null;
  private turned = AZ;
  private touched = false;
  private insets: Insets = { left: 0, right: 0, top: 0, bottom: 0 };
  private shift = { x: 0, y: 0, gx: 0, gy: 0 };
  private size = { w: 1, h: 1 };
  private raf = 0;
  private last = 0;
  private start = 0;
  private opened = false;
  private shadowsDirty = true;
  private quality: number;
  private pace = { frames: 0, sum: 0, skip: 12 };
  private pointers = new Map<number, { x: number; y: number }>();
  /** Fingers that came down on a pin: alone they are its own, with another one they pinch. */
  private others = new Set<number>();
  private stage: HTMLElement | null = null;
  private gesture = { moved: 0, pinch: 0 };
  private watcher: ResizeObserver;
  private gone = false;
  private world?: World;
  private worldKey = ""; private spot = "";
  private sky: Sky = { condition: "", lit: new Set() };
  /** How much daylight the house has now, and where its light came from last. */
  private daylit = 0;
  private lit = "";
  private hidden = false;
  /** The distance that shows the whole house. */
  private fits = 28;
  /** The street was slow to draw: fewer pixels from then on. */
  private coarse = false;
  /** Every color of the house that follows the background, as drawn. */
  private paint: Array<[THREE.Color, string]> = [];

  constructor(private canvas: HTMLCanvasElement, private options: SceneOptions) {
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance", failIfMajorPerformanceCaveat: !options.studio, preserveDrawingBuffer: Boolean(options.studio) });
    this.renderer = renderer;
    this.quality = options.quality;
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    renderer.shadowMap.autoUpdate = false;
    const pmrem = new THREE.PMREMGenerator(renderer);
    this.scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.05).texture;
    this.scene.environmentIntensity = 0.1;
    pmrem.dispose();

    const { air } = this;
    this.home.add(this.shell, this.drapes, this.stuff, this.lights);
    this.scene.add(air, this.home, this.marks);
    const moon = new THREE.DirectionalLight("#b2aaf0", 1.1);
    this.paint.push([this.metal.color, "#9189bd"], [this.wire.color, "#9189bd"], [this.wood.color, "#8a7a98"], [this.green.color, "#6f8f74"], [air.color, "#a39be0"], [air.groundColor, "#281f46"], [moon.color, "#b2aaf0"], [this.floor.color, "#67608c"], [this.grass.color, "#4f5a78"], [this.side.color, "#7871a0"], [this.top.color, "#d6d1ee"], [this.top.emissive, "#6f68a0"], [this.glass.color, "#b9c4ff"], [this.glass.emissive, "#7f8ee8"], [this.leaf.color, "#a9a1d0"], [this.cloth.color, "#d3cbef"], [this.slat.color, "#c3bbe6"], [this.cloth.emissive, "#8b80bd"], [this.voile.color, "#e6e0f7"], [this.voile.emissive, "#8b80bd"], [this.slat.emissive, "#8b80bd"]);
    moon.castShadow = true;
    moon.shadow.mapSize.setScalar(this.quality > 1 ? 1024 : 2048);
    moon.shadow.radius = 5;
    moon.shadow.bias = -0.0006;
    moon.shadow.normalBias = 0.03;
    this.moon = moon;
    this.scene.add(moon, moon.target);
    this.scene.add(this.ground());
    this.setTint(options.tint);
    this.compose();
    this.watcher = new ResizeObserver(() => this.resize());
    if (options.studio) { this.resize(); return; }

    // The pins lie over the canvas: a finger that comes down on one still counts for a pinch.
    const stage = canvas.parentElement!; this.stage = stage;
    document.addEventListener("visibilitychange", this.seen);
    stage.addEventListener("pointerdown", this.down);
    stage.addEventListener("pointermove", this.move);
    stage.addEventListener("pointerup", this.up);
    stage.addEventListener("pointercancel", this.up);
    canvas.addEventListener("wheel", this.wheel, { passive: false });
    canvas.addEventListener("webglcontextlost", this.lost);
    canvas.addEventListener("webglcontextrestored", this.restored);
    this.watcher.observe(canvas.parentElement!);
    this.resize();
  }

  dispose() {
    this.gone = true;
    cancelAnimationFrame(this.raf);
    this.watcher.disconnect();
    const { canvas, stage } = this;
    document.removeEventListener("visibilitychange", this.seen);
    stage?.removeEventListener("pointerdown", this.down);
    stage?.removeEventListener("pointermove", this.move);
    stage?.removeEventListener("pointerup", this.up);
    stage?.removeEventListener("pointercancel", this.up);
    canvas.removeEventListener("wheel", this.wheel);
    canvas.removeEventListener("webglcontextlost", this.lost);
    canvas.removeEventListener("webglcontextrestored", this.restored);
    this.world?.dispose();
    this.clear();
    this.empty(this.marks);
    this.shapes.trim(new Set());
    this.studio?.target.dispose();
    this.scene.environment?.dispose();
    this.moon.shadow.dispose();
    this.dropComposer();
    this.tiny.dispose();
    this.renderer.dispose();
    // Browsers keep only a few of these alive: give it back now, not when the memory is cleaned.
    this.renderer.forceContextLoss();
  }

  /* ---------- building ---------- */

  private compose() {
    this.dropComposer();
    if (this.quality > 0) return;
    const composer = new EffectComposer(this.renderer, new THREE.WebGLRenderTarget(4, 4, { samples: 4, type: THREE.HalfFloatType }));
    composer.addPass(new RenderPass(this.scene, this.camera));
    const ao = new GTAOPass(this.scene, this.camera, 4, 4);
    ao.updateGtaoMaterial({ radius: 0.55, distanceExponent: 1.4, thickness: 1.2, scale: 1.25, samples: 16 });
    ao.blendIntensity = 0.95;
    composer.addPass(ao);
    composer.addPass(new OutputPass());
    this.composer = composer;
  }

  private dropComposer() {
    this.composer?.passes.forEach((pass) => pass.dispose());
    this.composer?.dispose();
    this.composer = undefined;
  }

  private clear() {
    this.empty(this.shell); this.walls = []; this.paved = []; this.posts = [];
    this.empty(this.drapes); this.covers = [];
    this.stuff.clear(); this.pieces = []; this.hung = [];
    this.dropLamps();
  }

  private empty(group: THREE.Group) {
    group.traverse((item) => { if (item instanceof THREE.Mesh) item.geometry.dispose(); if (item instanceof THREE.InstancedMesh) item.dispose(); });
    group.clear();
  }

  private dropLamps() {
    for (const { light } of this.lamps.values()) light.shadow.dispose();
    this.lights.clear(); this.lamps.clear();
  }

  /** Shows a floor of the house: its walls rise, the furniture lands and the lamps come on. The same floor
   * again (`key`), with something changed in it, only changes that. */
  load(house: House3D, sources: LightSource[], key: string) {
    const first = !this.house;
    const again = !first && key === this.key;
    const moved = !again || JSON.stringify(this.house?.bounds) !== JSON.stringify(house.bounds);
    const shell = JSON.stringify([house.paint, house.rooms.map((room) => room.paint), house.rooms.map((room) => [room.kind, room.floor]), house.walls]);
    const lamps = JSON.stringify(sources);
    this.key = key;
    if (!again) this.clear();
    // The outside was worked out from the plan as it was.
    if (!again || shell !== this.built.shell) this.world?.renew();
    this.house = house;
    if (!again || shell !== this.built.shell) { this.buildShell(house, again); this.built.shell = shell; }
    this.buildCovers();
    this.buildPieces(house);
    if (!again || lamps !== this.built.lamps) { this.dropLamps(); this.addLamps(sources); this.built.lamps = lamps; }
    this.mark();
    this.shadowsDirty = true;
    if (again) { if (moved) this.aim(); this.wake(); return; }

    this.framed = null; this.room = null;
    this.touched = false;
    this.aim();
    if (first) this.now = { ...this.goal, ...(this.options.still ? {} : { az: this.goal.az - 0.75, pol: 0.42, dist: this.goal.dist * 1.45 }) };
    else if (!this.options.still) this.now = { ...this.now, dist: this.goal.dist * 1.2 };
    this.opened = false;
    this.start = this.options.still ? -1e6 : 0;
    this.pace = { frames: 0, sum: 0, skip: 12 };
    this.wake();
  }

  private outdoor = ({ x, z }: Piece) => this.house?.roomAt(x, z)?.kind === "outdoor";

  private buildPieces(house: House3D) {
    this.stuff.clear(); this.pieces = []; this.hung = [];
    for (const piece of house.pieces) {
      const mesh = buildPiece(piece, this.shapes, this.outdoor(piece));
      if (!mesh) continue;
      stand(mesh);
      paintPiece(mesh, this.options.tint, Boolean(this.edit)); surfaceOf(mesh);
      this.pieces.push(mesh); this.stuff.add(mesh);
      if (!piece.hang) continue;
      let best: WallPart | undefined; let least = 0.5;
      for (const part of this.walls) {
        const { door, fence, high, x1, x2, z1, z2 } = part.wall;
        if (door || fence || high) continue;
        const gap = Math.hypot(Math.max(x1 - piece.x, 0, piece.x - x2), Math.max(z1 - piece.z, 0, piece.z - z2));
        if (gap < least) { least = gap; best = part; }
      }
      if (best) this.hung.push({ piece: mesh, wall: best, size: 1, down: 0 });
    }
    this.shapes.trim(new Set(this.pieces.map((piece) => piece.geometry)));
    this.bringCars(house);
  }

  /** The cars come from files of their own: until they are here, a plain one stands in their place. */
  private bringCars(house: House3D) {
    const away = [...new Set(house.pieces.flatMap((piece) => (piece.car && !carHere(piece.car.shape) ? [piece.car.shape] : [])))];
    if (away.length === 0) return;
    void Promise.all(away.map(bringCar)).then((came) => {
      if (this.gone || this.house !== house || !came.some(Boolean)) return;
      this.pieces.forEach((old, i) => {
        const { piece } = old.userData as { piece: Piece };
        if (!piece.car || !carHere(piece.car.shape) || this.grab) return;
        const mesh = buildPiece(piece, this.shapes);
        if (!mesh) return;
        mesh.position.copy(old.position); mesh.visible = old.visible; mesh.scale.copy(old.scale);
        this.stuff.remove(old); this.stuff.add(mesh); this.pieces[i] = mesh;
      });
      this.shapes.trim(new Set(this.pieces.map((piece) => piece.geometry)));
      this.mark(); this.shadowsDirty = true; this.wake();
    });
  }

  private buildShell(house: House3D, again: boolean) {
    this.empty(this.shell); this.walls = []; this.paved = [];
    const { bounds } = house;
    const cx = bounds.x + bounds.w / 2; const cz = bounds.z + bounds.d / 2;
    const reach = Math.hypot(bounds.w, bounds.d) / 2 + 2;
    this.sunlight(house, 0); this.lit = "";
    Object.assign(this.moon.shadow.camera, { left: -reach, right: reach, top: reach, bottom: -reach, near: 1, far: 20 + reach });
    this.moon.shadow.camera.updateProjectionMatrix();

    for (const room of house.rooms) for (const part of room.floor) {
      const { color, made } = floorOf(room.kind, room.paint);
      const mesh = new THREE.Mesh(floorSlab(part.w, part.d, part.x + part.w / 2, part.z + part.d / 2, made, color), this.floor);
      mesh.receiveShadow = true;
      this.shell.add(mesh);
      this.paved.push([mesh, room.paint?.made ? finished : room.paint?.floor ? this.colored(room.paint.floor) : room.kind === "outdoor" ? this.grass : this.floor]);
    }
    this.pave();
    this.buildWalls(house.walls, again);
  }

  /** The floors, and how each is drawn. While the house is changed they are all as in the render. */
  private paved: Array<[THREE.Mesh, THREE.Material]> = [];
  private pave() { for (const [mesh, look] of this.paved) mesh.material = this.edit ? finished : look; }

  private colored(color: string) {
    const known = this.own.get(color);
    if (known) return known;
    const made = new THREE.MeshStandardMaterial({ color, roughness: 0.82 });
    this.own.set(color, made);
    return made;
  }

  /** The wall around a point: each of its four faces has the color of the room it looks at. */
  private faces(x: number, z: number, high = this.side): THREE.Material | THREE.Material[] {
    const { house } = this;
    if (!house || (!house.paint?.outside && !house.rooms.some((room) => room.paint?.wall))) return high;
    const look = (dx: number, dz: number) => {
      const room = [0, 0.12, -0.12].map((off) => house.roomAt(x + dx + (dx ? 0 : off), z + dz + (dz ? 0 : off))).find(Boolean);
      const color = room && room.kind !== "outdoor" ? room.paint?.wall : house.paint?.outside;
      return color ? this.colored(color) : high;
    };
    return [look(0.26, 0), look(-0.26, 0), high, high, look(0, 0.26), look(0, -0.26)];
  }

  private ground() {
    // The ground melts into the page behind it: the floor has no edge, as if the room went on in the dark.
    const draw = document.createElement("canvas");
    draw.width = draw.height = 256;
    const ctx = draw.getContext("2d")!;
    const fade = ctx.createRadialGradient(128, 128, 30, 128, 128, 128);
    fade.addColorStop(0, "#fff"); fade.addColorStop(0.45, "#bbb"); fade.addColorStop(1, "#000");
    ctx.fillStyle = fade; ctx.fillRect(0, 0, 256, 256);
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshStandardMaterial({ color: "#4b4673", roughness: 0.95, transparent: true, alphaMap: new THREE.CanvasTexture(draw), depthWrite: false }));
    ground.name = "ground";
    // It is drawn before anything else see-through: the glass and the sheer curtains go over it.
    ground.renderOrder = -1;
    this.paint.push([ground.material.color, "#4b4673"]);
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    return ground;
  }

  private buildWalls(walls: Wall[], again: boolean) {
    const { glass, leaf, shade, side, top } = this;
    const { posts, runs } = joinWalls(walls, THICK, THICK * 0.6);
    const wait = Math.min(0.045, 0.8 / Math.max(1, runs.length));
    const made = new Map<Run, WallPart>();
    const block = (w: number, h: number, d: number, look: THREE.Material | THREE.Material[], x: number, z: number) => {
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d).translate(0, h / 2, 0), look);
      mesh.position.set(x, 0, z);
      mesh.receiveShadow = look !== glass;
      this.shell.add(mesh);
      return mesh;
    };
    runs.forEach((run, index) => {
      const { along: way, at, cut, wall } = run;
      const along = way === "x";
      const thick = wall.fence ? THICK * 0.6 : THICK;
      const from = run.from + cut[0]; const to = run.to - cut[1];
      const long = to - from;
      const middle = (from + to) / 2;
      const x = along ? middle : at; const z = along ? at : middle;
      const w = along ? long : thick; const d = along ? thick : long;
      const bits: WallPart["bits"] = [];
      // The rooms on its two sides: toward larger x or z, and toward smaller.
      const sides: WallPart["sides"] = [this.house?.roomAt(along ? x : x + 0.3, along ? z + 0.3 : z)?.id, this.house?.roomAt(along ? x : x - 0.3, along ? z - 0.3 : z)?.id];
      const bit = (low: number, high: number, bw: number, bd: number, look: THREE.Material | THREE.Material[], px = x, pz = z) => {
        const mesh = block(bw, 1, bd, look, px, pz);
        bits.push({ mesh, from: low, to: high });
        return mesh;
      };
      const keep = (cap?: THREE.Mesh) => { const part: WallPart = { wall, bits, cap, height: 0.01, delay: 0.12 + index * wait, snap: again, front: 0, sides }; this.walls.push(part); made.set(run, part); };
      if (long < 0.01) { keep(); return; }
      if (wall.door) {
        // The leaf hangs from one end of the opening, a little open on the way out and well open inside.
        const flip = wall.flip ?? 0;
        const end = flip & 1 ? 1 : -1;
        const swing = (wall.out ? 0.5 : 1.15) * (flip & 2 ? 1 : -1) * end;
        const mesh = bit(0, 0.96, long - 0.04, 0.055, this.house?.paint?.door ? this.colored(this.house.paint.door) : leaf, along ? x + (end * long) / 2 : x, along ? z : z + (end * long) / 2);
        mesh.geometry.translate((-end * long) / 2, 0, 0);
        mesh.rotation.y = (along ? 0 : -Math.PI / 2) - swing;
        mesh.castShadow = true;
        keep();
        return;
      }
      if (wall.look) {
        const { look } = wall; const stuff: Record<Stuff, THREE.Material> = { metal: this.metal, light: top, wood: this.wood, glass, wire: this.wire, green: this.green };
        if (look === "wire" && !this.wire.alphaMap) { this.wire.alphaMap = net(); this.wire.needsUpdate = true; }
        for (const part of fence(look, long, (wall.high! / WHOLE) * (AIRY.has(look) ? OPEN : INNER))) {
          const mesh = new THREE.Mesh(part.shape, stuff[part.stuff]);
          mesh.position.set(x, 0, z); mesh.rotation.y = along ? 0 : -Math.PI / 2;
          mesh.receiveShadow = part.stuff !== "glass"; mesh.castShadow = part.stuff !== "glass" && part.stuff !== "wire";
          this.shell.add(mesh); bits.push({ mesh, from: 0, to: 1 });
        }
        const rail = RAIL[look];
        keep(rail ? block(along ? long : rail, CAP, along ? rail : long, this.metal, x, z) : undefined);
        return;
      }
      const paper = wall.fence ? side : this.faces(x, z);
      if (wall.window) {
        bit(0, SILL, w, d, paper);
        bit(HEAD, 1, w, d, paper);
        bit(SILL, HEAD, along ? w : 0.05, along ? 0.05 : d, glass);
        const bars = Math.max(1, Math.round(long / 0.9));
        for (let i = 0; i <= bars; i += 1) { const off = -long / 2 + 0.0225 + ((long - 0.045) * i) / bars; bit(SILL, HEAD, along ? 0.045 : 0.075, along ? 0.075 : 0.045, top, along ? x + off : x, along ? z : z + off); }
      } else bit(0, 1, w, d, paper);
      keep(block(w, CAP, d, top, x, z));
      if (wall.fence) return;
      // What casts the shadow is a thin core of constant height: the light stays inside the room even when the wall is lowered.
      // Through a window, the light of the room goes out.
      const ends = [run.from - (cut[0] ? 0.035 : 0), run.to + (cut[1] ? 0.035 : 0)];
      const core = ends[1] - ends[0]; const mid = (ends[0] + ends[1]) / 2;
      for (const [low, high] of wall.window ? [[0, SILL], [HEAD, 1]] : [[0, 1]]) {
        const mesh = block(along ? core : 0.07, SHADE * (high - low) * Math.min(1, (wall.high ?? WHOLE) / WHOLE), along ? 0.07 : core, shade, along ? mid : at, along ? at : mid);
        mesh.position.y = SHADE * low;
        mesh.castShadow = true; mesh.receiveShadow = false;
        mesh.layers.set(HIDDEN);
      }
    });
    this.posts = posts.map((post) => ({ body: block(post.size, 1, post.size, this.faces(post.x, post.z), post.x, post.z), cap: block(post.size, CAP, post.size, top, post.x, post.z), walls: post.runs.map((run) => made.get(run)!) }));
  }

  /* ---------- curtains and blinds ---------- */

  setCovers(looks: CoverLook[]) {
    const form = (list: CoverLook[]) => JSON.stringify(list.map(({ open: _, ...rest }) => rest));
    const same = form(looks) === form(this.looks);
    if (same && looks.every((look, i) => look.open === this.looks[i].open)) return;
    this.looks = looks;
    if (!same) this.buildCovers();
    for (const look of looks) for (const cover of this.covers) if (cover.key === `${look.part}|${look.id}`) cover.goal = look.open;
    this.wake();
  }

  private buildCovers() {
    const before = new Map(this.covers.map((cover) => [cover.key, cover.now]));
    this.empty(this.drapes); this.covers = [];
    for (const look of this.looks) {
      const part = this.house?.parts.find((item) => item.id === look.part && item.type === "window");
      const along = part?.along === "x";
      const wall = part && this.walls.find(({ wall: item }) => item.window && (along ? item.z1 === item.z2 && Math.abs(item.z1 - part.z) < 0.4 && part.x > item.x1 && part.x < item.x2 : item.x1 === item.x2 && Math.abs(item.x1 - part.x) < 0.4 && part.z > item.z1 && part.z < item.z2));
      if (!part || !wall) continue;
      const { x1, x2, z1, z2 } = wall.wall;
      const w = Math.max(0.3, Math.hypot(x2 - x1, z2 - z1));
      const group = new THREE.Group();
      // Its own x runs along the wall and its z into the room.
      group.position.set((x1 + x2) / 2, 0, (z1 + z2) / 2);
      group.rotation.y = (along ? 0 : Math.PI / 2) + (look.side > 0 ? 0 : along ? Math.PI : -Math.PI);
      const { kind } = look;
      const soft = kind === "curtain" || kind === "left" || kind === "right" || kind === "sheer";
      const off = THICK / 2 + (soft || kind === "vertical" ? 0.055 : 0.03) + look.layer * 0.07;
      const hang = new THREE.Group();
      group.add(hang);
      const add = <T extends THREE.Mesh>(mesh: T, to = hang): T => { mesh.receiveShadow = true; to.add(mesh); return mesh; };
      // As with the walls, what stops the light is a plate of constant height, seen only by the shadows.
      const plate = () => { const mesh = add(new THREE.Mesh(new THREE.BoxGeometry(1, 1, 0.05).translate(0.5, -0.5, 0), this.shade), group); mesh.castShadow = true; mesh.receiveShadow = false; mesh.layers.set(HIDDEN); mesh.position.y = SHADE * HEAD; return mesh; };
      const spot = new THREE.Matrix4(); const size = new THREE.Vector3(); const place = new THREE.Vector3(); const tilt = new THREE.Quaternion();
      /** The same shape many times: `put` places each one. */
      const many = (n: number, shape: THREE.BufferGeometry, look: THREE.Material) => {
        const mesh = add(new THREE.InstancedMesh(shape, look, n));
        mesh.frustumCulled = false;
        return { mesh, put: (i: number, x: number, y: number, z: number, high: number, wide = 1) => mesh.setMatrixAt(i, spot.compose(place.set(x, y, z), tilt, size.set(wide, high, 1))) };
      };
      const [railW, railH, railD] = soft ? [w + 0.16, 0.03, 0.03] : kind === "shutter" ? [w + 0.06, 0.13, 0.12] : [w + 0.04, 0.06, 0.07];
      const rail = add(new THREE.Mesh(kind === "roller" || kind === "zebra" ? new THREE.CylinderGeometry(0.036, 0.036, railW, 14).rotateZ(Math.PI / 2) : new THREE.BoxGeometry(railW, railH, railD), this.top));
      const full = HEAD - SILL;
      let lay: CoverPart["lay"];
      if (soft) {
        // Cloth in folds: two halves, or one that goes to a side.
        const ends = kind === "left" ? [-1] : kind === "right" ? [1] : [-1, 1];
        const each = w / ends.length;
        const folds = Math.max(3, Math.round((each * 2) / 0.3));
        const shape = new THREE.PlaneGeometry(1, 1, folds * 8, 1).translate(0.5, -0.5, 0);
        const spots = shape.getAttribute("position");
        for (let i = 0; i < spots.count; i += 1) spots.setZ(i, Math.sin(spots.getX(i) * folds * Math.PI * 2) * 0.032);
        shape.computeVertexNormals();
        // Light goes through a sheer one.
        const sheer = kind === "sheer";
        const halves = ends.map((s, i) => ({ s, cloth: add(new THREE.Mesh(i ? shape.clone() : shape, sheer ? this.voile : this.cloth)), core: sheer ? null : plate() }));
        if (sheer) for (const { cloth } of halves) cloth.renderOrder = 1;
        lay = (height, shut) => {
          const top = height * (HEAD + 0.05);
          rail.position.y = top;
          for (const { cloth, core, s } of halves) {
            const wide = THREE.MathUtils.lerp(0.26 * each, each + 0.015, shut);
            cloth.position.set((s * (w + 0.06)) / 2, top, 0); cloth.scale.set(-s * (wide + 0.03), height * (full + 0.14), 1);
            if (core) { core.position.x = (s * w) / 2; core.scale.set(-s * wide, SHADE * full, 1); }
          }
        };
      } else {
        const core = plate();
        core.position.x = -w / 2;
        const dark = (shut: number, down = 1, wide = 1) => { core.visible = shut > 0.02; core.scale.set(w * wide, SHADE * full * Math.max(0.01, down), 1); };
        if (kind === "vertical") {
          const n = Math.max(4, Math.round(w / 0.12));
          const { mesh, put } = many(n, new THREE.BoxGeometry(1, 1, 0.012).translate(0, -0.5, 0), this.slat);
          lay = (height, shut) => {
            const top = height * (HEAD + 0.02);
            rail.position.y = top + 0.02;
            // Open, the strips turn and gather at one side.
            const step = THREE.MathUtils.lerp(0.026, w / n, shut);
            tilt.setFromAxisAngle(place.set(0, 1, 0), THREE.MathUtils.lerp(1.35, 0.2, shut));
            for (let i = 0; i < n; i += 1) put(i, -w / 2 + step * (i + 0.5), top, 0, height * (full + 0.06), (w / n) * 0.94);
            mesh.instanceMatrix.needsUpdate = true;
            dark(shut, 1, Math.max(0.01, shut));
          };
        } else if (kind === "roller" || kind === "zebra") {
          const sheet = add(new THREE.Mesh(new THREE.BoxGeometry(w - 0.03, 1, 0.008).translate(0, -0.5, 0), kind === "zebra" ? this.voile : this.cloth));
          const foot = add(new THREE.Mesh(new THREE.BoxGeometry(w - 0.01, 0.026, 0.026), this.top));
          const bands = kind === "zebra" ? many(6, new THREE.BoxGeometry(w - 0.03, 1, 0.014).translate(0, -0.5, 0), this.cloth) : null;
          lay = (height, shut) => {
            const top = height * (HEAD + 0.015); const long = Math.max(0.05, height * (full + 0.03) * shut);
            rail.position.y = top + 0.02;
            sheet.position.y = top; sheet.scale.y = long;
            foot.position.y = top - long;
            if (bands) {
              // The bands come off the roll from below: the last one is at the foot.
              const pitch = (height * (full + 0.03)) / 6;
              for (let i = 0; i < 6; i += 1) { const low = long - i * pitch; const high = Math.max(0, Math.min(low, pitch * 0.56)); bands.put(i, 0, top - Math.max(0, low - high), 0, Math.max(0.0001, high)); }
              bands.mesh.instanceMatrix.needsUpdate = true;
            }
            dark(shut, shut);
          };
        } else {
          // Horizontal pieces that come down one after the other: thin slats, the bars of a shutter, the folds of a roman blind.
          const n = kind === "slats" ? 13 : kind === "shutter" ? 10 : 5;
          const deep = kind === "slats" ? 0.008 : kind === "shutter" ? 0.026 : 0.022;
          const { mesh, put } = many(n, new THREE.BoxGeometry(kind === "shutter" ? w + 0.02 : w - 0.02, 1, deep).translate(0, -0.5, 0), kind === "roman" ? this.cloth : this.slat);
          const cords = kind === "slats" ? [-1, 1].map((s) => { const cord = add(new THREE.Mesh(new THREE.BoxGeometry(0.012, 1, 0.012).translate(0, -0.5, 0), this.top)); cord.position.x = s * w * 0.32; cord.position.z = 0.016; return cord; }) : [];
          lay = (height, shut) => {
            const top = height * (HEAD + 0.01);
            const pitch = THREE.MathUtils.lerp(kind === "slats" ? 0.011 : kind === "shutter" ? 0.004 : 0.026, (height * (full + 0.02)) / n, shut);
            rail.position.y = top + (kind === "shutter" ? 0.05 : 0.02);
            if (kind === "slats") tilt.setFromAxisAngle(place.set(1, 0, 0), THREE.MathUtils.lerp(1.2, 0.5, shut)); else tilt.identity();
            for (let i = 0; i < n; i += 1) {
              if (kind === "roman") put(i, 0, top - i * pitch, (i % 2 ? 0.012 : 0) + (1 - shut) * 0.006 * (n - i), Math.max(0.13, pitch * 1.03));
              else put(i, 0, top - i * pitch, 0, kind === "slats" ? Math.max(0.05, pitch * 1.02) : pitch * 0.88);
            }
            for (const cord of cords) { cord.position.y = top; cord.scale.y = n * pitch; }
            mesh.instanceMatrix.needsUpdate = true;
            dark(shut, shut);
          };
        }
      }
      const key = `${look.part}|${look.id}`;
      // With a new house it starts open and closes once the walls are up.
      const cover: CoverPart = { key, group, hang, off, inner: Boolean(wall.wall.out && wall.wall.out[along ? 1 : 0] * look.side < 0), front: -1, wall, w, now: before.get(key) ?? (this.opened ? look.open : 1), goal: look.open, lay };
      lay(wall.height, 1 - cover.now);
      this.covers.push(cover); this.drapes.add(group);
    }
    this.shadowsDirty = true;
  }

  /** The curtain or blind under a point of the screen, unless something stands before it. */
  private coverAt(event: PointerEvent): string | undefined {
    const ray = this.ray(event.clientX, event.clientY);
    const finger = Math.min(0.25, this.grain * (event.pointerType === "mouse" ? 4 : 14));
    let best: CoverPart | undefined; let least = Infinity;
    for (const cover of this.covers) {
      const { height } = cover.wall;
      const box = new THREE.Box3(new THREE.Vector3(-cover.w / 2 - finger, height * SILL - finger, -THICK / 2 - 0.1), new THREE.Vector3(cover.w / 2 + finger, height * HEAD + finger, THICK / 2 + 0.16));
      const at = ray.ray.clone().applyMatrix4(cover.group.matrixWorld.clone().invert()).intersectBox(box, new THREE.Vector3());
      if (!at) continue;
      const gap = at.applyMatrix4(cover.group.matrixWorld).distanceTo(ray.ray.origin);
      if (gap < least) { least = gap; best = cover; }
    }
    if (!best) return undefined;
    const wall = ray.intersectObjects(this.shell.children, false)[0];
    return wall && wall.distance < least - 0.4 ? undefined : best.key.slice(best.key.indexOf("|") + 1);
  }

  /* ---------- lights ---------- */

  /** How many light sources can have shadows of their own (each takes one of the graphics' texture slots). */
  static budget(quality: number) { return quality > 1 ? 5 : quality > 0 ? 8 : 10; }

  private addLamps(sources: LightSource[]) {
    const most = Math.min(PlanScene.budget(this.quality), this.renderer.capabilities.maxTextures - 6);
    sources.forEach((source, index) => {
      const shadows = index < most;
      // Without a shadow of its own a light would cross the walls, so it stays small.
      const light = new THREE.PointLight("#ffffff", 0, shadows ? 7.5 * source.reach : 2.6 * source.reach, 1.7);
      light.position.set(source.x, 1.32, source.z);
      if (shadows) {
        light.castShadow = true;
        light.shadow.mapSize.setScalar(this.quality > 1 ? 256 : 512);
        light.shadow.camera.near = 0.08;
        light.shadow.camera.far = 8 * source.reach + 1;
        light.shadow.radius = 4;
        light.shadow.bias = -0.004;
        light.shadow.normalBias = 0.03;
      }
      this.lights.add(light);
      this.lamps.set(source.id, { light, power: 0, goal: 0, color: new THREE.Color("#fff"), aim: new THREE.Color("#fff") });
    });
  }

  setLamp(id: string, look: LightLook) {
    const part = this.lamps.get(id);
    if (!part) return;
    const before = part.aim.getHex();
    part.aim.set(look.color);
    if (part.goal === look.power && before === part.aim.getHex()) return;
    // A lamp that was off takes its color at once: it shouldn't come on through the old one.
    if (part.power < 0.05) part.color.copy(part.aim);
    part.goal = look.power;
    this.wake();
  }

  /* ---------- camera ---------- */

  /** Flies to a room (its rectangle), or back to the whole house. */
  focus(box: Box | null, room: string | null = null) { if (box) this.world?.go(1); this.framed = box; this.room = box && room; this.touched = false; this.aim(); this.wake(); }

  zoom(by: number) {
    const { world } = this;
    if (world && !this.edit && world.landing(Math.log(by))) return;
    // Past the whole house the view goes out, and it comes back the same way.
    if (world && !this.edit && (world.goal > 1 || (by > 1 && this.goal.dist * by > this.fits * 1.16))) {
      if (world.goal <= 1) this.focus(null);
      world.pull(Math.log(by)); this.wake();
      return;
    }
    this.goal.dist = clamp(this.goal.dist * by, 5, 70); this.touched = true; this.wake();
  }

  /* ---------- outside ---------- */

  /** Where the home is, to see it from outside (null: the plan ends at the house). `key` says when it changed. */
  setWorld(spec: WorldSpec | null, key: string) {
    if (key === this.worldKey) return;
    this.worldKey = key;
    // The same place with another floor or another building: what is around stays while the new one is made.
    if (this.world && spec && this.spot === `${spec.lat},${spec.lon}`) { this.world.renew(spec); return; }
    this.spot = spec ? `${spec.lat},${spec.lon}` : "";
    this.world?.dispose();
    this.world = spec ? new World(spec, {
      light: this.quality > 1, sharp: Math.min(8, this.renderer.capabilities.getMaxAnisotropy()), renderer: this.renderer, still: () => this.options.still, house: () => this.house,
      around: () => !this.edit && (this.opened || Boolean(this.world?.there)), onAround: (there) => this.options.onAround?.(there),
      outdoors: () => this.quality > 1 ? [] : this.pieces.filter((piece) => this.house?.roomAt(piece.position.x, piece.position.z)?.kind === "outdoor"),
      wake: () => this.wake(), onGoing: (going) => this.options.onGoing?.(going), onStop: (stop) => this.options.onStop?.(stop),
    }) : undefined;
    this.world?.setSky(this.sky);
    this.wake();
  }

  setSky(sky: Sky) { this.sky = sky; this.world?.setSky(sky); }

  /** Goes to a stop: 1 the house, 2 its roof or building, 3 the street, 4 the city, 5 the Earth. */
  travel(stop: number) { if (!this.world || this.edit) return; if (stop > 1) this.focus(null); this.world.go(stop); this.wake(); }

  marksOutside(): Marks | null { return this.world?.marks(this.camera, this.size) ?? null; }

  /** The house takes the light of the street as the view leaves it, and the one of the stage back when it returns. */
  private daylight() {
    const { house, moon, world } = this;
    const day = world?.day ?? 0;
    if ((day === 0 && this.daylit === 0) || !house) return;
    this.daylit = day;
    this.dye();
    const night = world?.night ?? 0; const grey = world?.grey ?? 0;
    this.renderer.toneMappingExposure = mix(1.12, 1.05, day);
    if (world) { moon.color.lerp(world.sunColor, day); this.air.color.lerp(new THREE.Color("#dbe9ff").lerp(new THREE.Color("#6f7bab"), night), day); this.air.groundColor.lerp(new THREE.Color("#b9a78d").lerp(new THREE.Color("#1a1c36"), night), day); }
    moon.intensity = mix(1.1, mix(2.6, 0.42, night) * mix(1, 0.25, grey), day);
    const ground = this.scene.getObjectByName("ground") as THREE.Mesh<THREE.PlaneGeometry, THREE.MeshStandardMaterial>;
    ground.material.opacity = (this.options.bare ? 0.6 : 1) * (world?.ground ?? 1); ground.visible = ground.material.opacity > 0.01;
    // Its shadows turn with the sun in a few steps: each one is made again.
    const part = Math.round(day * 4) / 4; const beam = world?.beam;
    const key = part && beam ? [part, beam.x.toFixed(1), beam.y.toFixed(1), beam.z.toFixed(1)].join() : "";
    if (key !== this.lit) { this.lit = key; this.sunlight(house, part); this.castShadows(true); }
  }

  private sunlight({ bounds }: House3D, day: number) {
    const { moon } = this; const cx = bounds.x + bounds.w / 2; const cz = bounds.z + bounds.d / 2;
    moon.position.set(-2.6, 15, -5.5); moon.target.position.set(cx, 0, cz); moon.target.updateMatrixWorld();
    if (day > 0 && this.world) moon.position.lerp(this.world.beam.clone().multiplyScalar(17), day);
    moon.position.x += cx; moon.position.z += cz;
  }

  /** Under a closed roof only what stands outside is drawn. */
  private roof(closed: boolean) {
    this.home.visible = !this.world?.closed;
    if (closed === this.hidden) return;
    this.hidden = closed;
    this.drapes.visible = !closed;
    for (const piece of this.pieces) piece.visible = !closed || this.house?.roomAt(piece.position.x, piece.position.z)?.kind === "outdoor";
    if (!closed) for (const item of this.hung) item.piece.visible = item.size > 0.02;
  }

  setInsets(insets: Insets) { this.insets = insets; this.aim(); this.wake(); }

  setTint(tint: SceneOptions["tint"]) {
    this.options.tint = tint;
    this.dye();
    this.repaint();
    this.wake();
  }
  private repaint() {
    for (const piece of new Map(this.pieces.map((one) => [one.geometry, one])).values()) paintPiece(piece, this.options.tint, Boolean(this.edit));
    this.pieces.forEach(surfaceOf);
  }

  private dye() {
    const { tint } = this.options; const day = new THREE.Color();
    // While the house is changed it has the colors of the render, under a white light.
    if (this.edit) { for (const [color, drawn] of this.paint) color.set(drawn === AROUND ? tint(drawn) : REAL[drawn] ?? DAY[drawn] ?? tint(drawn)); return; }
    for (const [color, drawn] of this.paint) { color.set(tint(drawn)); if (this.daylit > 0 && DAY[drawn]) color.lerp(day.set(DAY[drawn]), this.daylit); }
  }

  setStill(still: boolean) { this.options.still = still; }

  /* ---------- changing the house ---------- */

  /** Starts changing the furniture or the doors and walls (null ends it): the view goes up and the light comes on. */
  setEdit(mode: EditMode | null) {
    if (mode === this.edit) return;
    if (mode) this.world?.unload();
    const turned = !mode !== !this.edit;
    if (turned) this.touched = false;
    this.edit = mode;
    if (turned) {
      this.renderer.toneMapping = mode ? THREE.NeutralToneMapping : THREE.ACESFilmicToneMapping;
      this.dye(); this.repaint(); this.pave();
    }
    this.grab = null;
    this.chosen = null;
    this.mark(); this.aim(); this.wake();
  }

  /** Outlines a piece (or a door, a window, a wall). */
  select(id: string | null) { if (id === this.chosen) return; this.chosen = id; this.mark(); this.wake(); }

  /** The stage pixel above what is selected, for its buttons. */
  selectedAt(): { x: number; y: number } | null {
    if (!this.edit || !this.chosen) return null;
    if (this.edit === "pieces") { const piece = this.pieceOf(this.chosen); return piece && this.project(piece.position.x, piece.position.y + (piece.geometry.boundingBox?.max.y ?? 0.5) * piece.scale.y + 0.25, piece.position.z); }
    const part = this.partOf(this.chosen);
    if (!part) return null;
    const at = this.grab?.live ? this.grab.at : part;
    return this.project(at.x, this.over(part) + 0.3, at.z);
  }

  /** The point of the floor under a point of the screen, or null outside the stage. */
  pointAt(clientX: number, clientY: number): { x: number; z: number } | null {
    const box = this.canvas.getBoundingClientRect();
    if (clientX < box.left || clientX > box.right || clientY < box.top || clientY > box.bottom) return null;
    const hit = this.ray(clientX, clientY).ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), new THREE.Vector3());
    return hit && { x: hit.x, z: hit.z };
  }

  private ray(clientX: number, clientY: number) {
    const box = this.canvas.getBoundingClientRect();
    const ray = new THREE.Raycaster();
    ray.setFromCamera(new THREE.Vector2(((clientX - box.left) / box.width) * 2 - 1, 1 - ((clientY - box.top) / box.height) * 2), this.camera);
    return ray;
  }

  /** A door, a window or a wall, also one nobody changed yet. */
  private partOf(id: string | null) { return id ? [...(this.house?.parts ?? []), ...(this.house?.sides ?? [])].find((part) => part.id === id) ?? null : null; }
  /** How high it stands while the house is being changed. */
  private over(part: Part) {
    const tall = part.type === "line" || part.type === "wall" ? this.walls.filter(({ wall }) => !wall.door && (part.along === "x" ? wall.z1 === wall.z2 && Math.abs(wall.z1 - part.z) < 0.02 && (wall.x1 + wall.x2) / 2 > part.x - part.w / 2 && (wall.x1 + wall.x2) / 2 < part.x + part.w / 2 : wall.x1 === wall.x2 && Math.abs(wall.x1 - part.x) < 0.02 && (wall.z1 + wall.z2) / 2 > part.z - part.w / 2 && (wall.z1 + wall.z2) / 2 < part.z + part.w / 2)).map(({ wall }) => this.edited(wall)) : [];
    return (this.house?.height ?? 1) * (tall.length > 0 ? Math.max(...tall) : EDITED);
  }
  private edited(wall: Wall) { return wall.high ? (EDITED * wall.high) / WHOLE : wall.fence ? FENCE : EDITED; }
  private pieceOf(id: string) { return this.pieces.find((piece) => piece.userData.piece.id === id) ?? null; }
  /** Metres under one pixel of the stage. */
  private get grain() { return (2 * this.now.dist * Math.tan((FOV * Math.PI) / 360)) / this.size.h; }

  private hit(event: PointerEvent): { id: string; x: number; z: number } | null {
    const { ray } = this.ray(event.clientX, event.clientY);
    const finger = this.grain * (event.pointerType === "mouse" ? 8 : 18);
    const on = (y: number) => ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0, 1, 0), -y), new THREE.Vector3());
    if (this.edit === "parts") {
      if (!this.house) return null;
      let best: { part: Part; at: THREE.Vector3 } | null = null; let least = Math.max(0.3, finger);
      for (const part of [...this.house.parts, ...this.house.sides]) {
        const at = on(this.over(part));
        if (!at) continue;
        const along = part.along === "x" ? at.x - part.x : at.z - part.z; const off = part.along === "x" ? at.z - part.z : at.x - part.x;
        // A door comes before the wall it is in, and a stretch of it before all of it.
        const gap = Math.hypot(Math.max(0, Math.abs(along) - part.w / 2), off) + (part.type !== "line" ? 0 : part.whole ? 0.12 : 0.08);
        if (gap < least) { least = gap; best = { part, at }; }
      }
      return best && { id: best.part.id, x: best.at.x, z: best.at.z };
    }
    // Of what is under the finger, the smallest wins: the chair before its table, the table before its rug.
    let best: Solid | null = null; let least = Infinity;
    for (const piece of this.pieces) {
      const shape = piece.geometry.boundingBox!;
      const size = shape.getSize(new THREE.Vector3());
      const box = shape.clone().expandByVector(new THREE.Vector3(Math.max(0, finger - size.x / 2), 0.02, Math.max(0, finger - size.z / 2)));
      const local = ray.clone().applyMatrix4(piece.matrixWorld.clone().invert());
      if (!local.intersectBox(box, new THREE.Vector3())) continue;
      const area = size.x * piece.scale.x * size.z * piece.scale.z * (piece.userData.piece.id === this.chosen ? 0.4 : 1);
      if (area < least) { least = area; best = piece; }
    }
    const at = best && on(best.userData.piece.y ?? 0);
    return best && at ? { id: best.userData.piece.id, x: at.x, z: at.z } : null;
  }

  /** A piece stops against a wall it comes near to. */
  private snap(piece: Solid, x: number, z: number): Drop {
    const house = this.house!;
    const kind = String(piece.userData.piece.kind);
    const box = piece.geometry.boundingBox!;
    const cos = Math.cos(piece.rotation.y); const sin = Math.sin(piece.rotation.y);
    const corners = [box.min.x, box.max.x].flatMap((cx) => [box.min.z, box.max.z].map((cz) => [cx * piece.scale.x, cz * piece.scale.z])).map(([cx, cz]) => [cx * cos + cz * sin, cz * cos - cx * sin]);
    const left = Math.min(...corners.map((c) => c[0])); const right = Math.max(...corners.map((c) => c[0]));
    const back = Math.min(...corners.map((c) => c[1])); const front = Math.max(...corners.map((c) => c[1]));
    const spot = { x: Math.round(x * 20) / 20, z: Math.round(z * 20) / 20 };
    if (!kind.endsWith("rug")) {
      const lines = [...house.lines, ...house.parts.filter((part) => part.type === "wall").map((part) => { const middle = part.along === "x" ? part.x : part.z; return { along: part.along, at: part.along === "x" ? part.z : part.x, from: middle - part.w / 2, to: middle + part.w / 2 }; })];
      for (const axis of ["x", "z"] as const) {
        const other = axis === "x" ? z : x; const value = axis === "x" ? x : z;
        const low = axis === "x" ? left : back; const high = axis === "x" ? right : front;
        let least = 0.24;
        for (const line of lines) {
          if (line.along === axis || other < line.from - 0.05 || other > line.to + 0.05) continue;
          for (const want of [line.at + THICK / 2 + 0.01 - low, line.at - THICK / 2 - 0.01 - high]) if (Math.abs(want - value) < least) { least = Math.abs(want - value); spot[axis] = want; }
        }
      }
    }
    const { bounds } = house;
    return { x: clamp(spot.x, bounds.x, bounds.x + bounds.w), z: clamp(spot.z, bounds.z, bounds.z + bounds.d) };
  }

  /** A door or a window runs along the nearest wall; a wall goes anywhere. */
  private slideTo(part: Part, x: number, z: number): Drop {
    const { bounds, lines, parts } = this.house!;
    if (part.type === "wall") return { x: clamp(Math.round(x * 20) / 20, bounds.x, bounds.x + bounds.w), z: clamp(Math.round(z * 20) / 20, bounds.z, bounds.z + bounds.d), along: part.along };
    const all = [...lines, ...parts.filter((item) => item.type === "wall" && part.type !== "line").map((item) => { const middle = item.along === "x" ? item.x : item.z; return { along: item.along, at: item.along === "x" ? item.z : item.x, from: middle - item.w / 2, to: middle + item.w / 2 }; })];
    let best: Drop = { x: part.x, z: part.z, along: part.along }; let least = Infinity;
    for (const line of all) {
      const half = Math.min(part.w / 2 + 0.1, (line.to - line.from) / 2);
      const at = clamp(Math.round((line.along === "x" ? x : z) * 20) / 20, line.from + half, line.to - half);
      const spot = line.along === "x" ? { x: at, z: line.at } : { x: line.at, z: at };
      // A wall too short for it is the last choice.
      const gap = Math.hypot(spot.x - x, spot.z - z) + (line.to - line.from < part.w ? 1.5 : 0);
      if (gap < least) { least = gap; best = { ...spot, along: line.along }; }
    }
    return best;
  }

  private drag(event: PointerEvent) {
    const grab = this.grab!;
    const height = this.edit === "parts" ? this.over(this.partOf(grab.id)!) : this.pieceOf(grab.id)?.userData.piece.y ?? 0;
    const at = this.ray(event.clientX, event.clientY).ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0, 1, 0), -height), new THREE.Vector3());
    if (!at) return;
    if (!grab.live) { grab.live = true; if (this.chosen !== grab.id) { this.chosen = grab.id; this.options.onPick(grab.id); } }
    if (this.edit === "pieces") {
      const piece = this.pieceOf(grab.id);
      if (!piece) return;
      grab.at = this.snap(piece, at.x + grab.dx, at.z + grab.dz);
      piece.position.set(grab.at.x, height + 0.06, grab.at.z);
      const time = performance.now();
      if (this.quality < 2 && time - this.cast > 110) { this.cast = time; this.shadowsDirty = true; }
    } else {
      const part = this.house!.parts.find((item) => item.id === grab.id);
      if (!part) return;
      grab.at = this.slideTo(part, at.x + grab.dx, at.z + grab.dz);
    }
    this.mark(); this.wake();
  }

  /** Draws the outline of what is selected and, for doors and walls, a handle on each. */
  private mark() {
    this.empty(this.marks);
    const { house } = this;
    if (!house || !this.edit) return;
    const plate = (w: number, h: number, d: number, color: string, opacity: number, solid = false) => {
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshBasicMaterial({ color, opacity, transparent: true, depthTest: solid, depthWrite: false, toneMapped: false }));
      this.marks.add(mesh);
      return mesh;
    };
    if (this.edit === "pieces") {
      const piece = this.chosen && this.pieceOf(this.chosen);
      if (!piece) return;
      const box = piece.geometry.boundingBox!;
      const w = (box.max.x - box.min.x) * piece.scale.x + 0.14; const d = (box.max.z - box.min.z) * piece.scale.z + 0.14;
      const ring = new THREE.Group();
      ring.position.set(piece.position.x, piece.position.y + 0.03, piece.position.z);
      ring.rotation.y = piece.rotation.y;
      const cx = ((box.min.x + box.max.x) / 2) * piece.scale.x; const cz = ((box.min.z + box.max.z) / 2) * piece.scale.z;
      // Under the piece, never over it: its colors are what is being chosen.
      plate(w, 0.01, d, PICKED, 0.24, true).position.set(cx, 0, cz);
      for (const s of [-1, 1]) { plate(w, 0.02, 0.045, PICKED, 1).position.set(cx, 0, cz + (s * d) / 2); plate(0.045, 0.02, d, PICKED, 1).position.set(cx + (s * w) / 2, 0, cz); }
      // A dot marks the front of the piece.
      plate(0.16, 0.02, 0.16, PICKED, 1).position.set(cx, 0, cz + d / 2 + 0.16);
      ring.add(...this.marks.children);
      this.marks.add(ring);
      return;
    }
    const side = house.sides.find((item) => item.id === this.chosen);
    for (const part of side ? [...house.parts, side] : house.parts) {
      const on = part.id === this.chosen;
      const at = on && this.grab?.live ? { ...part, ...this.grab.at } : part;
      // Over a railing the mark is a thin line, or it would hide it.
      const w = part.w - 0.06; const d = part.look ? (on ? 0.14 : 0.07) : on ? 0.3 : 0.2;
      plate(at.along === "x" ? w : d, 0.05, at.along === "x" ? d : w, on ? PICKED : PART_COLORS[part.type], on ? 1 : 0.82).position.set(at.x, this.over(part) + 0.04, at.z);
    }
  }

  /** What the floor of a room of this kind, or of the whole house, can be made of. */
  floorings = (kind?: string): readonly Flooring[] => (kind === "outdoor" ? [...FLOORINGS.slice(5), ...FLOORINGS.slice(0, 5)] : FLOORINGS.slice(0, 5));

  /** The colors a room of this kind, or the whole house, has in the render when nobody chose others. */
  hues(kind?: string, made?: string): Record<HousePaint, string> {
    return { wall: "#ece7df", floor: floorOf(kind ?? "", { made }).color, wood: "#c39a6b", fabric: "#d5c8b5", door: "#c39a6b", roof: "#b0603f", outside: "#ece7df" };
  }

  /** The parts of a piece that can have a color, in the order they are chosen, and what each can be made of. */
  parts(piece: Piece): Array<{ slot: Slot; color?: string; hue: string; finishes: readonly Finish[] }> {
    return partsOf(piece, this.shapes, this.outdoor(piece)).map((part) => ({ ...part, finishes: canFinish(piece.kind, part.slot) ? FINISHES : [] }));
  }

  /** A small picture of a piece, for the library. */
  thumb(kind: string, w: number, d: number, colors?: Pick<Piece, "p" | "room" | "t">): string {
    const size = 144;
    if (!this.studio) {
      const scene = new THREE.Scene();
      const sun = new THREE.DirectionalLight("#ffffff", 2.3);
      sun.position.set(2, 5, 3);
      scene.add(new THREE.HemisphereLight("#ffffff", "#b9b2a8", 1.7), sun);
      this.studio = { scene, camera: new THREE.PerspectiveCamera(24, 1, 0.1, 60), target: new THREE.WebGLRenderTarget(size, size, { samples: 4 }) };
    }
    const { camera, scene, target } = this.studio;
    const shapes = new Shapes();
    const mesh = buildPiece({ kind, x: 0, z: 0, w, d, p: colors?.p, room: colors?.room, t: colors?.t }, shapes);
    if (!mesh) return "";
    paintPiece(mesh, this.options.tint, true); surfaceOf(mesh);
    scene.add(mesh);
    const ball = mesh.geometry.boundingBox!.getBoundingSphere(new THREE.Sphere());
    camera.position.copy(ball.center).add(new THREE.Vector3(0.62, 0.66, 1).normalize().multiplyScalar((ball.radius * 1.04) / Math.sin((12 * Math.PI) / 180)));
    camera.lookAt(ball.center);
    this.renderer.setRenderTarget(target);
    this.renderer.clear();
    this.renderer.render(scene, camera);
    const pixels = new Uint8Array(size * size * 4);
    this.renderer.readRenderTargetPixels(target, 0, 0, size, size, pixels);
    this.renderer.setRenderTarget(null);
    scene.remove(mesh);
    shapes.trim(new Set());
    const draw = document.createElement("canvas");
    draw.width = draw.height = size;
    const ctx = draw.getContext("2d")!;
    const image = ctx.createImageData(size, size);
    for (let y = 0; y < size; y += 1) for (let x = 0; x < size; x += 1) {
      const from = ((size - 1 - y) * size + x) * 4; const to = (y * size + x) * 4;
      const alpha = pixels[from + 3] / 255;
      for (let c = 0; c < 3; c += 1) image.data[to + c] = alpha ? 255 * Math.min(1, pixels[from + c] / 255 / alpha) ** (1 / 2.2) : 0;
      image.data[to + 3] = pixels[from + 3];
    }
    ctx.putImageData(image, 0, 0);
    return draw.toDataURL();
  }

  /** The stage pixel over a point of the house. */
  project(x: number, y: number, z: number): { x: number; y: number } {
    const p = new THREE.Vector3(x, y, z).project(this.camera);
    return { x: (p.x * 0.5 + 0.5) * this.size.w, y: (0.5 - p.y * 0.5) * this.size.h };
  }

  /** Where the view looks, on the plan (for the mini plan). */
  get center() { return { x: this.now.x, z: this.now.z, az: this.now.az }; }

  /** Works out where the camera goes for what it should show, in the space the panel leaves free. */
  private aim() {
    const { left, right, top, bottom } = this.insets;
    const { w, h } = this.size;
    this.shift.gx = (right - left) / 2 / w;
    this.shift.gy = (bottom - top) / 2 / h;
    if (!this.house || this.touched) return;
    const freeW = Math.max(0.2, (w - left - right) / w); const freeH = Math.max(0.2, (h - top - bottom) / h);
    const whole = this.house.bounds;
    const box = this.framed ?? whole;
    // A wide house on an upright screen turns its long side up the screen.
    const turn = (w * freeW) / (h * freeH) < 0.95 && whole.w > whole.d * 1.25 ? Math.PI / 2 : 0;
    // Changing the house, the walls run along the screen, so things slide straight.
    const az = this.edit ? 0 : AZ;
    if (this.options.studio) { this.frameForPicture(whole, this.options.studio.az); return; }
    if (!this.framed || turn + az !== this.turned) { this.goal.az = az + turn; this.turned = turn + az; }
    this.goal.pol = this.edit ? 0.36 : this.framed ? 0.68 : POL;
    this.goal.x = box.x + box.w / 2; this.goal.z = box.z + box.d / 2;
    const tan = Math.tan((FOV * Math.PI) / 360); const { az: side } = this.goal;
    const across = new THREE.Vector3(Math.cos(side), 0, -Math.sin(side));
    const reach = (box: Box, pol: number) => {
      const back = new THREE.Vector3(Math.sin(pol) * Math.sin(side), Math.cos(pol), Math.sin(pol) * Math.cos(side));
      const up = new THREE.Vector3().crossVectors(back, across);
      let dist = 5;
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) for (const y of [0, TALL * 0.8]) {
        const v = new THREE.Vector3((sx * box.w) / 2, y - 0.3, (sz * box.d) / 2);
        dist = Math.max(dist, v.dot(back) + Math.abs(v.dot(across)) / (tan * (w / h) * freeW), v.dot(back) + Math.abs(v.dot(up)) / (tan * freeH));
      }
      return dist;
    };
    this.fits = reach(whole, POL) * (this.options.bare ? 0.92 : 1.05);
    this.goal.dist = this.framed ? Math.max(reach(box, this.goal.pol) * 1.16, 8) : this.edit ? reach(box, this.goal.pol) * 1.05 : this.fits;
    this.layGround(whole);
  }

  /** The whole house from one side, with ground around it. */
  private frameForPicture(whole: Box, az: number) {
    const { away, sides } = PlanScene.seen(whole, az);
    const tan = Math.tan((FOV * Math.PI) / 360);
    const dist = Math.max(...sides.map(({ across, back, up }) => back + Math.max(Math.abs(across) / (tan * (this.size.w / this.size.h)), Math.abs(up) / tan))) * MARGIN;
    this.goal = { x: away.x, z: away.z, az, pol: POL, dist };
    this.layGround(whole);
  }

  private layGround(whole: Box) {
    const ground = this.scene.getObjectByName("ground") as THREE.Mesh<THREE.PlaneGeometry, THREE.MeshStandardMaterial>;
    const size = Math.max(whole.w, whole.d) * 2.2 + 18;
    if (this.options.bare) { ground.scale.set(whole.w * 1.5, whole.d * 1.5, 1); ground.material.opacity = 0.6; } else ground.scale.set(size, size, 1);
    ground.position.set(whole.x + whole.w / 2, -0.045, whole.z + whole.d / 2);
  }

  /** The corners of a house as a camera on one side sees them. */
  static seen(whole: Box, az: number) {
    const back = new THREE.Vector3(Math.sin(POL) * Math.sin(az), Math.cos(POL), Math.sin(POL) * Math.cos(az));
    const across = new THREE.Vector3(Math.cos(az), 0, -Math.sin(az));
    const up = new THREE.Vector3().crossVectors(back, across);
    const sides = [-1, 1].flatMap((sx) => [-1, 1].flatMap((sz) => [0, TALL].map((y) => { const v = new THREE.Vector3((sx * whole.w) / 2, y - 0.3, (sz * whole.d) / 2); return { across: v.dot(across), back: v.dot(back), up: v.dot(up) }; })));
    return { away: { x: whole.x + whole.w / 2, z: whole.z + whole.d / 2 }, sides };
  }

  /** Everything in its place and drawn, now. `light`: the only lamp that is on, in white. */
  pose(light: LightSource | null, full = 0) {
    this.dropLamps();
    if (light) {
      this.addLamps([light]);
      for (const part of this.lamps.values()) part.power = part.goal = full * light.reach ** 1.4;
    }
    this.start = -1e6;
    this.shadowsDirty = true;
    // Once to settle the walls and what hangs on them, once more with what depends on them.
    if (!light) this.tick(performance.now());
    this.shadowsDirty = true;
    this.tick(performance.now());
    // The moon's shadows are the same in every picture.
    this.moon.shadow.autoUpdate = false;
    return new THREE.Matrix4().multiplyMatrices(this.camera.projectionMatrix, this.camera.matrixWorldInverse).toArray();
  }

  private resize() {
    const { studio } = this.options;
    if (studio) {
      this.size = { w: studio.w, h: studio.h };
      this.renderer.setPixelRatio(1);
      this.renderer.setSize(studio.w, studio.h, false);
      this.camera.aspect = studio.w / studio.h;
      this.aim();
      return;
    }
    const box = this.canvas.parentElement!.getBoundingClientRect();
    // The opening scales the stage a little: its own size is what counts.
    const w = Math.max(1, this.canvas.parentElement!.clientWidth || Math.round(box.width)); const h = Math.max(1, this.canvas.parentElement!.clientHeight || Math.round(box.height));
    this.size = { w, h };
    const most = [2, 1.25, 1][this.quality] ?? 1;
    const pixels = ([3.2e6, 1.6e6, 9e5][this.quality] ?? 9e5) * (this.coarse ? 0.5 : 1);
    const ratio = Math.min(window.devicePixelRatio || 1, most, Math.max(this.coarse ? 0.5 : 0.6, Math.sqrt(pixels / (w * h))));
    this.renderer.setPixelRatio(ratio);
    this.renderer.setSize(w, h, false);
    this.composer?.setPixelRatio(ratio);
    this.composer?.setSize(w, h);
    this.camera.aspect = w / h;
    this.aim();
    this.wake();
  }

  private down = (event: PointerEvent) => {
    if (event.target !== this.canvas) {
      if (event.pointerType !== "touch" || this.edit) return;
      this.others.add(event.pointerId); this.pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
      this.gesture.moved = 7; this.gesture.pinch = 0; return;
    }
    try { this.canvas.setPointerCapture(event.pointerId); } catch { /* a pointer that is already gone */ }
    this.pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (this.pointers.size === 1) this.gesture.moved = 0;
    this.gesture.pinch = 0;
    if (this.pointers.size > 1) this.drop(false);
    else if (this.edit) {
      const hit = this.hit(event);
      this.under = hit?.id ?? null;
      // A wall between rooms stays where the rooms put it: a finger on it moves the view.
      const part = hit && this.edit === "parts" ? this.partOf(hit.id) : null;
      const from = hit && (this.edit === "pieces" ? this.pieceOf(hit.id)?.position : part?.whole ? null : part);
      this.grab = hit && from ? { id: hit.id, dx: from.x - hit.x, dz: from.z - hit.z, live: false, at: { x: from.x, z: from.z } } : null;
    }
  };

  private move = (event: PointerEvent) => {
    const before = this.pointers.get(event.pointerId);
    if (!before) return;
    const dx = event.clientX - before.x; const dy = event.clientY - before.y;
    this.pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (this.pointers.size === 1 && this.others.has(event.pointerId)) return;
    this.gesture.moved += Math.abs(dx) + Math.abs(dy);
    if (this.pointers.size === 1 && this.world?.turn(dx, dy)) { this.wake(); return; }
    if (this.pointers.size === 2) {
      const [a, b] = [...this.pointers.values()];
      const gap = Math.max(1, Math.hypot(a.x - b.x, a.y - b.y));
      if (this.gesture.pinch) this.zoom(this.gesture.pinch / gap);
      this.gesture.pinch = gap;
      if (this.world) this.world.busyHands = true;
      if (this.world && this.world.goal > 1) return;
      // Two fingers also slide the plan.
      this.slide(dx / 2, dy / 2);
    } else if (this.grab) { if (this.gesture.moved > 6) this.drag(event); }
    else if (this.edit ? !event.shiftKey : event.shiftKey) { if (this.gesture.moved > 6) this.slide(dx, dy); }
    else if (this.gesture.moved > 6) {
      this.touched = true;
      this.goal.az -= dx * 0.0055;
      this.goal.pol = clamp(this.goal.pol - dy * 0.004, 0.12, 1.12);
      this.wake();
    }
  };

  /** Lets go of what was being dragged: where it is now, or back where it was. */
  private drop(keep: boolean) {
    const { grab } = this;
    this.grab = null;
    if (!grab?.live) return;
    const piece = this.edit === "pieces" && this.pieceOf(grab.id);
    if (piece) { stand(piece); if (!keep) { piece.position.x = piece.userData.piece.x; piece.position.z = piece.userData.piece.z; } }
    this.shadowsDirty = true;
    this.mark(); this.wake();
    if (keep) this.options.onDrop(grab.id, grab.at);
  }

  private slide(dx: number, dy: number) {
    const whole = this.house?.bounds;
    if (!whole) return;
    this.touched = true;
    const k = (this.now.dist / this.size.h) * 0.6;
    const cos = Math.cos(this.now.az); const sin = Math.sin(this.now.az);
    this.goal.x = clamp(this.goal.x - (dx * cos + dy * sin) * k, whole.x - 1, whole.x + whole.w + 1);
    this.goal.z = clamp(this.goal.z - (-dx * sin + dy * cos) * k, whole.z - 1, whole.z + whole.d + 1);
    this.wake();
  }

  private up = (event: PointerEvent) => {
    const tap = this.pointers.size === 1 && this.pointers.has(event.pointerId) && this.gesture.moved <= 6 && event.type === "pointerup";
    if (!this.pointers.has(event.pointerId)) return;
    this.pointers.delete(event.pointerId); this.others.delete(event.pointerId);
    this.gesture.pinch = 0;
    if (this.world && this.pointers.size < 2) this.world.busyHands = false;
    if (this.edit) {
      this.drop(event.type === "pointerup");
      if (tap) this.options.onPick(this.under);
      return;
    }
    if (!tap) return;
    // Outside, a tap comes one stop closer.
    if (this.world?.on) { this.travel(this.world.closer); return; }
    const hit = this.ray(event.clientX, event.clientY).ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0, 1, 0), -0.3), new THREE.Vector3());
    this.options.onTap(hit && { x: hit.x, z: hit.z }, this.coverAt(event));
  };

  private wheel = (event: WheelEvent) => { event.preventDefault(); this.zoom(Math.exp(event.deltaY * 0.0011)); };

  private lost = (event: Event) => {
    event.preventDefault();
    cancelAnimationFrame(this.raf); this.raf = 0;
    // The browser usually gives the graphics back in a moment; if it doesn't, the flat plan takes over.
    window.setTimeout(() => { if (!this.gone && this.renderer.getContext().isContextLost()) this.options.onGiveUp(); }, 6000);
  };
  /** Another screen is in the place of the house: nothing is drawn until it is back. */
  setAway(away: boolean) {
    if (this.away === away) return;
    this.away = away;
    if (away) { cancelAnimationFrame(this.raf); this.raf = 0; } else this.wake();
  }
  private away = false;

  /** Back from another tab, the first frames say nothing about the device. */
  private seen = () => { this.pace = { frames: 0, sum: 0, skip: 12 }; };
  private restored = () => { this.shadowsDirty = true; this.wake(); };

  /* ---------- drawing ---------- */

  wake() {
    if (this.raf || this.gone || this.away || this.options.studio || !this.house || this.renderer.getContext().isContextLost()) return;
    this.last = performance.now();
    this.pace.skip = Math.max(this.pace.skip, 3);
    this.raf = requestAnimationFrame(this.tick);
  }

  /** The height of a wall between rooms. With a room open, what stands between it and the viewer comes down and the
   * walls at its back go up, all the way around as the view turns. */
  private inside({ sides, wall }: WallPart) {
    const { framed, room } = this;
    if (!framed || !room || (sides[0] === room && sides[1] === room)) return INNER;
    const ax = Math.sin(this.now.az); const az = Math.cos(this.now.az);
    const side = sides[0] === room ? -1 : sides[1] === room ? 1 : 0;
    // A wall of the room, by the way it faces.
    if (side) return THREE.MathUtils.lerp(TALL, LOW, THREE.MathUtils.smoothstep(side * (wall.z1 === wall.z2 ? az : ax), -0.15, 0.45));
    // Another one, by where it stands.
    const ahead = ((wall.x1 + wall.x2) / 2 - framed.x - framed.w / 2) * ax + ((wall.z1 + wall.z2) / 2 - framed.z - framed.d / 2) * az;
    const edge = (Math.abs(ax) * framed.w + Math.abs(az) * framed.d) / 2;
    return THREE.MathUtils.lerp(INNER, LOW, THREE.MathUtils.smoothstep(ahead - edge, -0.4, 0.8));
  }

  private tick = (time: number) => {
    this.raf = 0;
    const raw = time - this.last;
    const dt = clamp(raw / 1000, 0.001, 0.05);
    this.last = time;
    if (!this.start) this.start = time;
    const { still } = this.options;
    const age = (time - this.start) / 1000;
    let busy = false;
    const step = still ? 1 : 1 - Math.exp(-dt * 4.6);
    for (const key of ["x", "z", "az", "pol", "dist"] as const) {
      const gap = this.goal[key] - this.now[key];
      if (Math.abs(gap) > 0.0006) { this.now[key] += gap * step; busy = true; } else this.now[key] = this.goal[key];
    }
    for (const [key, aim] of [["x", "gx"], ["y", "gy"]] as const) {
      const gap = this.shift[aim] - this.shift[key];
      if (Math.abs(gap) > 0.0004 && !(age < 0.1)) { this.shift[key] += gap * step; busy = true; } else this.shift[key] = this.shift[aim];
    }
    if (this.world?.step(dt)) busy = true;
    this.place();
    this.daylight();

    // Walls rise at the start; from then on, the outside ones facing the camera come down to open the view.
    let reshaped = false;
    for (const part of this.walls) {
      const { fence, high, look, out } = part.wall;
      const facing = out ? out[0] * Math.sin(this.now.az) + out[1] * Math.cos(this.now.az) : 0;
      part.front = out ? THREE.MathUtils.smoothstep(facing, -0.15, 0.45) : 0;
      const share = (high ?? WHOLE) / WHOLE;
      const full = (this.house?.height ?? 1) * (this.edit ? this.edited(part.wall) : look && AIRY.has(look) ? OPEN * share : fence ? (high ? INNER * share : FENCE) : share * (out ? THREE.MathUtils.lerp(TALL, LOW, part.front) : this.inside(part)));
      const want = Math.max(0.01, full * ease(clamp((age - part.delay) / 0.9, 0, 1)));
      const gap = want - part.height;
      if (part.snap) { part.height = want; part.snap = false; reshaped = true; }
      else if (Math.abs(gap) > 0.002) { part.height += age < 2.4 || still ? gap : gap * Math.min(1, step * 1.6); reshaped = true; }
      for (const { from, mesh, to } of part.bits) { mesh.scale.y = part.height * (to - from); mesh.position.y = part.height * from; }
      if (part.cap) part.cap.position.y = part.height;
    }
    // A corner is as tall as the tallest wall that reaches it.
    for (const { body, cap, walls } of this.posts) { const height = Math.max(...walls.map((wall) => wall.height)); body.scale.y = height; cap.position.y = height; }
    for (const cover of this.covers) {
      const front = cover.inner ? cover.wall.front : 0;
      if (front !== cover.front) { cover.front = front; cover.hang.position.z = THREE.MathUtils.lerp(cover.off, -cover.off, front); }
      const gap = age < 1.5 ? 0 : cover.goal - cover.now;
      if (gap === 0 && !reshaped) continue;
      if (gap !== 0) {
        const last = still || Math.abs(gap) < 0.004;
        cover.now = last ? cover.goal : cover.now + gap * (1 - Math.exp(-dt * 2.6));
        busy = true;
        if (last || (this.quality < 2 && time - this.cast > 110)) { this.cast = time; this.shadowsDirty = true; }
      }
      cover.lay(cover.wall.height, 1 - cover.now);
    }
    if (age < 2.6) {
      const wait = Math.min(0.028, 1.2 / Math.max(1, this.pieces.length));
      this.pieces.forEach((piece, i) => {
        const t = clamp((age - 0.55 - i * wait) / 0.7, 0, 1);
        piece.visible = t > 0;
        const size = Math.max(0.001, spring(t));
        stand(piece, size, size);
        piece.position.y = (piece.userData.piece.y ?? 0) + (1 - ease(t)) * 1.1;
      });
      reshaped = true;
    } else if (!this.opened) {
      this.opened = true;
      this.pieces.forEach((piece) => { piece.visible = true; stand(piece); });
      this.mark();
      this.shadowsDirty = true;
    }
    if (this.opened) for (const item of this.hung) {
      const size = this.edit || this.grab ? 1 : THREE.MathUtils.smoothstep(item.wall.height / (this.house?.height ?? 1), LOW + 0.04, INNER - 0.04);
      // A picture or a clock comes down to a wall lower than itself.
      const { y = 0, d = 1 } = item.piece.userData.piece as Piece;
      const high = item.piece.geometry.boundingBox!.max.y * item.piece.scale.y;
      const down = this.edit || this.grab || y < 0.9 || d > 0.16 ? 0 : Math.max(0, y - Math.max(0.3, item.wall.height - 0.85 * high / Math.max(0.1, item.size)));
      if (Math.abs(size - item.size) < 0.001 && Math.abs(down - item.down) < 0.001) continue;
      item.size = size; item.down = down;
      // It sinks with its wall.
      item.piece.visible = size > 0.02;
      stand(item.piece, size);
      item.piece.position.y -= down * size;
      if (size === 0 || size === 1 || (this.quality < 2 && time - this.cast > 110)) { this.cast = time; this.shadowsDirty = true; }
    }
    if (reshaped) busy = true;

    const glow = still ? 1 : 1 - Math.exp(-dt * 7);
    const bright = this.edit ? 1.9 : mix(0.66, mix(1.25, 0.8, this.world?.night ?? 0), this.daylit);
    if (Math.abs(bright - this.air.intensity) > 0.005) { this.air.intensity += (bright - this.air.intensity) * glow; busy = true; } else this.air.intensity = bright;
    let lampIndex = 0;
    for (const part of this.lamps.values()) {
      // A warm lamp would change the colors somebody is choosing.
      const goal = age < 1.5 + lampIndex * 0.12 ? 0 : part.goal * (this.edit ? 0.1 : 1);
      lampIndex += 1;
      if (Math.abs(goal - part.power) > 0.01) { part.power += (goal - part.power) * glow; busy = true; } else part.power = goal;
      part.color.lerp(part.aim, glow);
      if (Math.abs(part.color.r - part.aim.r) + Math.abs(part.color.g - part.aim.g) + Math.abs(part.color.b - part.aim.b) > 0.004) busy = true;
      part.light.color.copy(part.color);
      part.light.intensity = part.power;
    }

    // The furniture lands under the lights, so its shadows move only until then.
    if (this.shadowsDirty || (age < 2.6 && this.quality < 2)) this.castShadows();
    // While editing, the plain picture: nothing between the finger and what it drags.
    this.roof(Boolean(this.world?.covered));
    if (this.world?.there) this.world.draw(this.camera, this.size, this.shift, dt, () => this.renderer.render(this.scene, this.camera));
    else if (this.composer && !this.edit) this.composer.render(dt); else this.renderer.render(this.scene, this.camera);
    this.options.onFrame();
    if (this.options.studio) return;
    this.measure(raw, age);
    if (this.gone) return;
    // A change of quality or size may have asked for the next frame already: a second one would draw everything twice.
    if (!this.raf && (busy || age < 3.2 + this.lamps.size * 0.12)) this.raf = requestAnimationFrame(this.tick);
  };

  /** Watches how long frames take while something moves, and makes the plan lighter on a device that struggles. */
  private measure(raw: number, age: number) {
    if (document.hidden || age < 1.2) return;
    if (this.world?.there) { this.measureOutside(raw); return; }
    // A very slow frame counts for several: at two a second, nobody waits for a dozen.
    if (this.pace.skip > 0) { this.pace.skip -= raw > HEAVY ? 4 : 1; return; }
    // While the house is put together only a device that is far from keeping up shows.
    if (age < 2.8 && raw < HEAVY) return;
    this.pace.frames += 1; this.pace.sum += Math.min(raw, 1500);
    if (this.pace.frames < 24 && !(this.pace.frames > 3 && this.pace.sum > 1800)) return;
    const average = this.pace.sum / this.pace.frames;
    this.pace = { frames: 0, sum: 0, skip: 12 };
    if (average < SLOW) return;
    if (this.options.fixed || this.quality > 1) { this.options.onStruggle?.(); return; }
    this.quality = average > HEAVY ? 2 : this.quality + 1;
    this.compose();
    for (const part of this.lamps.values()) if (this.quality > 1 && part.light.castShadow) { part.light.shadow.mapSize.setScalar(256); part.light.shadow.dispose(); part.light.shadow.map = null; }
    this.shadowsDirty = true;
    this.resize();
    this.options.onQuality(this.quality);
  }

  /** The street asks for more than the house: when it is slow it is drawn with fewer pixels, once. */
  private measureOutside(raw: number) {
    if (this.world!.age < 3 || (this.coarse && this.world!.on)) return;
    if (this.pace.skip > 0) { this.pace.skip -= 1; return; }
    this.pace.frames += 1; this.pace.sum += Math.min(raw, 1500);
    if (this.pace.frames < 40) return;
    const average = this.pace.sum / this.pace.frames;
    this.pace = { frames: 0, sum: 0, skip: 12 };
    if (average <= SLOW) return;
    if (!this.coarse) { this.coarse = true; this.resize(); return; }
    this.options.onStruggle?.();
  }

  /** `sun`: only the one light that moves, not the lamps. */
  private castShadows(sun = false) {
    if (sun) for (const { light } of this.lamps.values()) light.shadow.autoUpdate = false; else this.shadowsDirty = false;
    this.camera.layers.enable(HIDDEN);
    this.renderer.shadowMap.needsUpdate = true;
    this.renderer.setRenderTarget(this.tiny);
    this.renderer.render(this.scene, this.camera);
    this.renderer.setRenderTarget(null);
    this.camera.layers.disable(HIDDEN);
    if (sun) for (const { light } of this.lamps.values()) light.shadow.autoUpdate = true;
    // The street has shadows of its own to make again after these.
    this.world?.stir();
  }

  private place() {
    if (this.world?.there) { this.world.place(this.camera, this.now, this.size, this.shift, this.turned - AZ); return; }
    this.camera.near = 1; this.camera.far = 160;
    const { x, z, az, pol, dist } = this.now;
    this.camera.position.set(x + dist * Math.sin(pol) * Math.sin(az), dist * Math.cos(pol) + 0.3, z + dist * Math.sin(pol) * Math.cos(az));
    this.camera.lookAt(x, 0.3, z);
    this.camera.setViewOffset(this.size.w, this.size.h, this.shift.x * this.size.w, this.shift.y * this.size.h, this.size.w, this.size.h);
    this.camera.updateMatrixWorld();
  }
}

/* ---------- pictures for the light version ---------- */

const PIXELS = 1.35e6;

/** Takes the pictures of a house from one side (0 to 3): with the lamps off, and the light each source adds. It stops
 * between one and the next, so the panel goes on answering; `late` says nobody is waiting any more. */
export async function photograph({ bare, full, house, looks, side, sources, tint }: { bare?: boolean; full: number; house: House3D; looks: CoverLook[]; side: number; sources: LightSource[]; tint: SceneOptions["tint"] }, late: () => boolean): Promise<Picture<HTMLCanvasElement> | null> {
  const az = AZ + (side * Math.PI) / 2;
  const { sides } = PlanScene.seen(house.bounds, az);
  const shape = clamp(Math.max(...sides.map((one) => Math.abs(one.across))) / Math.max(...sides.map((one) => Math.abs(one.up))), 0.6, 2.2);
  const w = Math.round(Math.sqrt(PIXELS * shape)); const h = Math.round(w / shape);
  const canvas = document.createElement("canvas");
  let broken = false;
  canvas.addEventListener("webglcontextlost", () => { broken = true; });
  const none = () => undefined;
  const studio = new PlanScene(canvas, { still: true, quality: 1, tint, studio: { w, h, az }, bare, onFrame: none, onTap: none, onQuality: none, onPick: none, onDrop: none, onGiveUp: none });
  const sheet = (width: number, height: number, read = false) => { const made = document.createElement("canvas"); made.width = width; made.height = height; return [made, made.getContext("2d", read ? { willReadFrequently: true } : undefined)!] as const; };
  const [, desk] = sheet(w, h, true);
  // The ground melts away before the edge of the picture.
  const [edge, fade] = sheet(w, h);
  fade.fillRect(0, 0, w, h);
  fade.globalCompositeOperation = "destination-in";
  for (const [x2, y2] of [[w, 0], [0, h]]) {
    const ramp = fade.createLinearGradient(0, 0, x2, y2);
    for (const [at, alpha] of [[0, 0], [0.03, 0.12], [0.1, 1], [0.9, 1], [0.97, 0.12], [1, 0]]) ramp.addColorStop(at, `rgba(0,0,0,${alpha})`);
    fade.fillStyle = ramp; fade.fillRect(0, 0, w, h);
  }
  const look = () => {
    desk.globalCompositeOperation = "copy"; desk.drawImage(canvas, 0, 0);
    desk.globalCompositeOperation = "destination-in"; desk.drawImage(edge, 0, 0);
    return desk.getImageData(0, 0, w, h);
  };
  const breathe = () => new Promise((done) => window.setTimeout(done, 16));
  try {
    await Promise.all(house.pieces.flatMap((piece) => (piece.car ? [bringCar(piece.car.shape)] : [])));
    if (late()) return null;
    studio.setCovers(looks);
    studio.load(house, [], "picture");
    const matrix = studio.pose(null);
    const dark = look();
    const [base, baseInk] = sheet(w, h);
    baseInk.putImageData(dark, 0, 0);
    const lights: Picture<HTMLCanvasElement>["lights"] = [];
    for (const source of sources) {
      await breathe();
      if (late()) return null;
      studio.pose(source, full);
      const lit = look();
      // What has to go over the dark picture, as a screen, to give the lit one.
      let x1 = w; let x2 = -1; let y1 = h; let y2 = -1;
      for (let i = 0, at = 0; at < w * h; at += 1, i += 4) {
        const before = dark.data[i + 3] / 255; const after = lit.data[i + 3] / 255;
        const from0 = (dark.data[i] / 255) * before; const from1 = (dark.data[i + 1] / 255) * before; const from2 = (dark.data[i + 2] / 255) * before;
        const add0 = Math.max(0, ((lit.data[i] / 255) * after - from0) / Math.max(0.02, 1 - from0)); const add1 = Math.max(0, ((lit.data[i + 1] / 255) * after - from1) / Math.max(0.02, 1 - from1)); const add2 = Math.max(0, ((lit.data[i + 2] / 255) * after - from2) / Math.max(0.02, 1 - from2));
        const most = Math.max(add0, add1, add2);
        if (most < 0.012) { lit.data[i + 3] = 0; continue; }
        lit.data[i] = (add0 / most) * 255; lit.data[i + 1] = (add1 / most) * 255; lit.data[i + 2] = (add2 / most) * 255;
        lit.data[i + 3] = Math.min(1, most) * 255;
        const x = at % w; const y = (at - x) / w;
        if (x < x1) x1 = x; if (x > x2) x2 = x; if (y < y1) y1 = y; if (y > y2) y2 = y;
      }
      if (x2 < 0) continue;
      const [image, ink] = sheet(x2 - x1 + 1, y2 - y1 + 1);
      ink.putImageData(lit, -x1, -y1);
      lights.push({ id: source.id, x: x1, y: y1, w: image.width, h: image.height, image });
    }
    return broken ? null : { w, h, matrix, base, lights };
  } finally { studio.dispose(); }
}

// The miniatures of the Maquette layout are drawn by the same engine, in this same file.
export { PlaceMap } from "./world/picker";
export { MaquetteStage, MaquetteStudio } from "./maquette";
export { Flight } from "./render/flight";
// The virtual assistant shares the 3D engine, so nothing is downloaded twice.
export { PetScene } from "../pet/pets";

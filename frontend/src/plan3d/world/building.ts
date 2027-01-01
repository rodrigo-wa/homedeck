import * as THREE from "three";
import type { Box, House3D } from "../types";
import { Mass, mix, seeded, smooth } from "./mass";

// The home from outside, worked out from the plan somebody drew: its walls and windows, the other floors of the
// house with a roof over them, or the building of an apartment, where every floor is the plan again.
// What is under the floor on screen stays; what is over it comes down as the view moves away.

/** Up to the ceiling, and from one floor to the next. */
const EAVE = 2.12;
const FLOOR = 2.6;
const THICK = 0.3;
const CREAM = "#f3ebdd"; const TRIM = "#fffaf1"; const BAND = "#e6dac6"; const TILES = "#b77a60";

export interface Flat { floors: number; mine: number }
export interface Outside {
  /** An apartment: the floors over the ground floor, and which one is the home. */
  flat?: Flat;
  /** The other floors of a house, counted from the one on screen (1 over it, -1 under it). */
  others: Array<{ house: House3D; at: number }>;
  solar: boolean;
}

/** All floors are lit the same way, however low they are. */
class Even extends Mass { tri(a: number[], b: number[], c: number[], color: string) { super.tri(a, b, c, color); } }

/** The largest rectangles that fill some boxes, without the part under others; they may overlap, as crossing roofs do. */
export function outline(boxes: Box[], minus: Box[] = []): Box[] {
  const round = (v: number) => Math.round(v * 100) / 100;
  const cuts = (side: "x" | "z", size: "w" | "d") => [...new Set([...boxes, ...minus].flatMap((box) => [round(box[side]), round(box[side] + box[size])]))].sort((a, b) => a - b);
  const xs = cuts("x", "w"); const zs = cuts("z", "d"); const cols = xs.length - 1; const rows = zs.length - 1;
  if (cols < 1 || rows < 1) return [];
  const within = (list: Box[], x: number, z: number) => list.some((box) => x > box.x && x < box.x + box.w && z > box.z && z < box.z + box.d);
  const mid = (list: number[], i: number) => (list[i] + list[i + 1]) / 2;
  const full = Array.from({ length: cols * rows }, (_, i) => within(boxes, mid(xs, i % cols), mid(zs, Math.floor(i / cols))));
  // A hole in the middle of the house is under its roof too.
  const open = new Set<number>(); const queue: number[] = [];
  const visit = (x: number, z: number) => { const i = z * cols + x; if (x >= 0 && z >= 0 && x < cols && z < rows && !full[i] && !open.has(i)) { open.add(i); queue.push(i); } };
  for (let x = 0; x < cols; x += 1) { visit(x, 0); visit(x, rows - 1); }
  for (let z = 0; z < rows; z += 1) { visit(0, z); visit(cols - 1, z); }
  while (queue.length > 0) { const i = queue.pop()!; const x = i % cols; const z = (i - x) / cols; visit(x - 1, z); visit(x + 1, z); visit(x, z - 1); visit(x, z + 1); }
  const wanted = full.map((_, i) => !open.has(i) && !within(minus, mid(xs, i % cols), mid(zs, Math.floor(i / cols))));
  const left = [...wanted]; const out: Box[] = [];
  while (out.length < 8) {
    let best = { gain: 0.8, x: 0, z: 0, x2: 0, z2: 0 };
    for (let z = 0; z < rows; z += 1) for (let x = 0; x < cols; x += 1) {
      if (!wanted[z * cols + x]) continue;
      let reach = cols; const sums = new Float64Array(cols + 1);
      for (let z2 = z; z2 < rows; z2 += 1) {
        let run = x; while (run < reach && wanted[z2 * cols + run]) run += 1;
        reach = run;
        if (reach === x) break;
        let gain = 0;
        for (let x2 = x; x2 < reach; x2 += 1) {
          if (left[z2 * cols + x2]) sums[x2] += (xs[x2 + 1] - xs[x2]) * (zs[z2 + 1] - zs[z2]);
          gain += sums[x2];
          // Between two that cover the same, the larger one makes the better roof.
          const score = gain + 0.05 * (xs[x2 + 1] - xs[x]) * (zs[z2 + 1] - zs[z]);
          if (gain > 0.6 && score > best.gain) best = { gain: score, x, z, x2, z2 };
        }
      }
    }
    if (best.gain === 0.8) break;
    out.push({ x: xs[best.x], z: zs[best.z], w: xs[best.x2 + 1] - xs[best.x], d: zs[best.z2 + 1] - zs[best.z] });
    for (let z = best.z; z <= best.z2; z += 1) for (let x = best.x; x <= best.x2; x += 1) left[z * cols + x] = false;
  }
  return out;
}

const bounds = (boxes: Box[]): Box => {
  const x = Math.min(...boxes.map((box) => box.x)); const z = Math.min(...boxes.map((box) => box.z));
  return { x, z, w: Math.max(...boxes.map((box) => box.x + box.w)) - x, d: Math.max(...boxes.map((box) => box.z + box.d)) - z };
};
export const indoors = (house: House3D) => house.rooms.filter((room) => room.kind !== "outdoor");

type Pane = { mesh: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>; room: string };

export class Building {
  group = new THREE.Group();
  /** How far under the floor on screen the ground is, and how high over it the building ends. */
  drop = 0; top = FLOOR;
  /** Its middle and size, and where people come in. */
  x: number; z: number; w: number; d: number; door: number;
  tall: number;
  spots = { solar: new THREE.Vector3(), house: new THREE.Vector3(), battery: new THREE.Vector3(), grid: new THREE.Vector3() };
  private own = new THREE.Group();
  private over = new THREE.Group();
  private things = new THREE.Group();
  private panes: Pane[] = [];
  private wall = new THREE.MeshLambertMaterial({ vertexColors: true });
  private low = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide });
  private high = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide, transparent: true });
  private panels = new THREE.MeshStandardMaterial({ color: "#1c3357", roughness: 0.25, metalness: 0.35, transparent: true });
  private dark = new THREE.MeshBasicMaterial({ transparent: true });
  private lit = new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true });
  private mark = new THREE.MeshBasicMaterial({ color: "#ffb03a", transparent: true });

  /** `outside`: the furniture of the balcony, there on every floor of a building. */
  constructor(house: House3D, { flat, others, solar }: Outside, outside: Array<THREE.Mesh<THREE.BufferGeometry, THREE.Material>>) {
    this.tall = Math.max(1, house.height);
    const wallOf = (one: House3D) => one.paint?.outside ?? CREAM; const plaster = wallOf(house);
    const mine = indoors(house); const home = mine.length > 0 ? mine : house.rooms;
    const inside = (one: House3D, grow = 1) => indoors(one).flatMap((room) => room.floor.map((box) => ({ x: box.x * grow, z: box.z * grow, w: box.w * grow, d: box.d * grow })));
    const storeys = flat ? Array.from({ length: flat.floors + 1 }, (_, i) => ({ house, at: i - flat.mine, grow: 1 })).filter((one) => one.at !== 0)
      // Each floor is drawn with a scale of its own.
      : others.map((one) => ({ ...one, grow: house.cell.x / one.house.cell.x }));
    const all = bounds([...home.flatMap((room) => room.floor), ...(flat ? [] : storeys.flatMap((one) => inside(one.house, one.grow)))]);
    this.x = all.x + all.w / 2; this.z = all.z + all.d / 2; this.w = all.w + THICK; this.d = all.d + THICK;
    const most = Math.max(0, ...storeys.map((one) => one.at)); const least = Math.min(0, ...storeys.map((one) => one.at));
    this.drop = -least * FLOOR; this.top = (most + 1) * FLOOR;

    const rnd = seeded(97 + storeys.length);
    const low = new Even(); const lowDark = new Even(); const lowLit = new Even(); const high = new Even(); const highDark = new Even(); const highLit = new Even(); const own = new Even();
    const spansOf = (one: House3D, grow: number) => one.walls.map((wall) => { const along = wall.z1 === wall.z2; return { ...wall, along, x: ((wall.x1 + wall.x2) / 2) * grow, z: ((wall.z1 + wall.z2) / 2) * grow, long: Math.abs(along ? wall.x2 - wall.x1 : wall.z2 - wall.z1) * grow }; });
    type Span = ReturnType<typeof spansOf>[number];
    const strip = (to: Mass, one: Span, y: number, h: number, color: string, thick = THICK, long = one.long, off = 0, side = 0) => {
      const [nx, nz] = one.out ?? [0, 0];
      to.box(one.x + (one.along ? side : nx * off), y, one.z + (one.along ? nz * off : side), one.along ? long : thick, h, one.along ? thick : long, color);
    };
    /** What closes a garden or a balcony, plainer than on our floor. */
    const border = (to: Mass, span: Span, y: number) => {
      const { long, look } = span; const high = (span.high ?? 0.62) * 0.76; const cut = (each: number, make: (at: number) => void) => { const n = Math.max(1, Math.round(long / each)); for (let i = 0; i <= n; i += 1) make(-long / 2 + (long * i) / n); };
      const bar = (from: number, h: number, color: string, thick = 0.04) => strip(to, span, y + from, h, color, thick, long + 0.04);
      if (!look) { strip(to, span, y - 0.05, high, TRIM, 0.12, long + 0.12); return; }
      const dark = "#3c4046";
      if (look === "hedge") bar(-0.05, high + 0.05, "#6d8a4c", 0.3);
      else if (look === "glass") { bar(0.05, high - 0.05, "#a9c4d2"); bar(high, 0.04, dark, 0.06); }
      else if (look === "boards") { const n = Math.max(2, Math.round(high / 0.22)); for (let i = 0; i < n; i += 1) bar((high * (i + 0.15)) / n, (high * 0.78) / n, "#a67c52"); }
      else if (look === "picket") { cut(0.2, (at) => strip(to, span, y - 0.05, high + 0.05, TRIM, 0.04, 0.12, 0, at)); bar(high * 0.65, 0.06, TRIM, 0.06); }
      else if (look === "rails") { cut(1.4, (at) => strip(to, span, y - 0.05, high + 0.05, dark, 0.06, 0.06, 0, at)); for (let i = 1; i <= 4; i += 1) bar((high * i) / 4 - 0.03, 0.03, dark); }
      else { cut(look === "wire" ? 1.9 : 0.24, (at) => strip(to, span, y - 0.05, high + 0.05, dark, 0.04, 0.035, 0, at)); bar(high - 0.02, 0.05, dark, 0.06); bar(0.08, 0.04, dark); if (look === "wire") bar(high / 2, 0.02, dark); }
    };
    /** What is between two floors: the slab, its edge all around, and the floor of the balcony. */
    const slab = (to: Mass, one: House3D, grow: number, y: number, floor = "#cdb08c") => {
      for (const box of inside(one, grow)) to.box(box.x + box.w / 2, y + EAVE - FLOOR, box.z + box.d / 2, box.w, FLOOR - EAVE - 0.045, box.d, wallOf(one));
      for (const span of spansOf(one, grow)) if (span.out) { strip(to, span, y + EAVE - FLOOR, FLOOR - EAVE - 0.2, wallOf(one), THICK, span.long + THICK); strip(to, span, y - 0.2, 0.155, BAND, THICK + 0.14, span.long + THICK + 0.14); }
      for (const room of one.rooms) if (room.kind === "outdoor") for (const box of room.floor) to.box((box.x + box.w / 2) * grow, y - 0.2, (box.z + box.d / 2) * grow, box.w * grow + 0.12, 0.155, box.d * grow + 0.12, BAND, floor);
    };
    /** The outside walls of a floor. `glass` puts the windows in. */
    const walls = (to: Mass, one: House3D, grow: number, y: number, glass: (span: Span, room: string) => void) => {
      const outer = spansOf(one, grow).filter((span) => span.out);
      for (const span of outer) {
        if (span.door) { strip(to, span, y + 1.95, EAVE - 1.95, wallOf(one)); strip(to, span, y, 1.95, one.paint?.door ?? "#8a5a3c", 0.2); continue; }
        // A railing in the place of a wall: on our own floor it is there already.
        if (span.look) { if (to !== own) border(to, span, y); continue; }
        if (!span.window) { strip(to, span, y, EAVE * Math.min(1, (span.high ?? 2.1) / 2.1), wallOf(one), THICK, span.long + 0.02); continue; }
        strip(to, span, y, 0.62, wallOf(one)); strip(to, span, y + 1.74, EAVE - 1.74, wallOf(one)); strip(to, span, y + 0.6, 0.06, TRIM, 0.4); strip(to, span, y + 1.72, 0.06, TRIM, 0.36);
        glass(span, one.roomAt(span.x / grow - span.out![0] * 0.5, span.z / grow - span.out![1] * 0.5)?.id ?? "");
        for (const at of span.long > 2 ? [-1 / 6, 1 / 6] : [0]) strip(to, span, y + 0.66, 1.08, TRIM, 0.18, 0.05, 0, at * span.long);
      }
      // The corners, where two walls that meet leave a notch.
      const ends = new Map<string, [number, number, boolean, boolean]>();
      for (const span of outer) for (const [x, z] of [[span.x1 * grow, span.z1 * grow], [span.x2 * grow, span.z2 * grow]]) { const key = `${x.toFixed(2)},${z.toFixed(2)}`; const was = ends.get(key) ?? [x, z, false, false]; was[span.along ? 2 : 3] = true; ends.set(key, was); }
      for (const [x, z, across, down] of ends.values()) if (across && down) to.box(x, y, z, THICK, EAVE, THICK, wallOf(one));
    };
    const pane = (parent: THREE.Object3D, y: number) => (span: Span, room: string) => {
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(span.along ? span.long : 0.12, 1.08, span.along ? 0.12 : span.long), new THREE.MeshBasicMaterial({ transparent: true }));
      mesh.position.set(span.x, y + 1.2, span.z); parent.add(mesh); this.panes.push({ mesh, room });
    };
    walls(own, house, 1, 0, pane(this.own, 0));
    for (const { at, grow, house: one } of storeys) {
      const up = at > 0; const y = at * FLOOR; const to = up ? high : low;
      // On the ground what is outside is the garden.
      slab(to, one, grow, y, !flat && at === least ? "#92a179" : undefined);
      // Nobody knows the neighbours' lights: some are on.
      const lights = new Map(one.rooms.map((room) => [room.id, rnd() < 0.5 ? ["#ffce78", "#ffc166", "#ffdc9c", "#ffe7bd"][Math.floor(rnd() * 4)] : ""]));
      walls(to, one, grow, y, flat ? (span, room) => { const color = lights.get(room); strip(color ? (up ? highLit : lowLit) : up ? highDark : lowDark, span, y + 0.66, 1.08, color || "#ffffff", 0.12); } : pane(up ? this.over : this.group, y));
      if (flat || at !== least) for (const span of spansOf(one, grow)) if (span.fence && !span.door) border(to, span, y);
    }
    if (least < 0) slab(low, house, 1, 0);

    // The way in, on the longest plain stretch of the front, unless the plan has a door there.
    const ground = storeys.find((one) => one.at === least) ?? { house, grow: 1 }; const spans = spansOf(ground.house, ground.grow); const front = spans.filter((span) => span.out && span.out[1] > 0);
    const plain = front.filter((span) => !span.window && !span.door && span.long > 0.95 && !ground.house.rooms.some((room) => room.kind === "outdoor" && room.floor.some((box) => span.x > box.x * ground.grow - 0.3 && span.x < (box.x + box.w) * ground.grow + 0.3))).sort((a, b) => b.long - a.long)[0];
    const door = front.find((span) => span.door) ?? plain;
    this.door = door?.x ?? this.x;
    if (door && !door.door && least < 0) { const y = -this.drop; low.box(door.x, y, door.z + 0.17, Math.min(1.3, door.long - 0.1), 1.95, 0.08, "#4d5a66"); low.box(door.x, y, door.z + 0.2, 0.06, 1.95, 0.08, TRIM); low.box(door.x, y + 2.05, door.z + 0.7, 2.2, 0.12, 1.3, BAND); }

    // Over the last floor.
    if (flat) {
      slab(high, house, 1, this.top);
      for (const span of spansOf(house, 1)) if (span.out) strip(high, span, this.top - 0.05, 0.75, plaster, 0.24, span.long + 0.24);
      const core = [...inside(house)].sort((a, b) => b.w * b.d - a.w * a.d)[0];
      if (core) { const cx = core.x + core.w / 2; const cz = core.z + core.d / 2; high.box(cx, this.top - 0.05, cz, Math.min(3.6, core.w * 0.8), 2, Math.min(2.6, core.d * 0.8), plaster, "#cfc6b8"); high.box(cx, this.top + 1.95, cz, 1.5, 0.9, 1.5, "#8fa9b8"); }
      this.spots.solar.set(this.x, this.top + 0.8, this.z);
    } else this.roofs([{ house, at: 0, grow: 1 }, ...storeys], inside, low, high, solar);

    const mesh = (mass: Mass, look: THREE.Material, solid = false) => { const one = new THREE.Mesh(mass.geometry(), look); one.castShadow = one.receiveShadow = solid; return one; };
    this.own.add(mesh(own, this.wall, true));
    this.group.add(this.own, mesh(low, this.low, true), mesh(lowDark, this.dark), mesh(lowLit, this.lit), this.over);
    this.over.add(mesh(high, this.high, true), mesh(highDark, this.dark), mesh(highLit, this.lit));
    this.spots.house.set(this.x, 1.3 - this.drop / this.tall, this.z + this.d / 2); this.spots.battery.set(this.x + this.w / 2, 0.9 - this.drop / this.tall, this.z);
    if (flat) {
      // The balconies are furnished as ours, on the floors near enough to tell.
      const at = new THREE.Matrix4();
      const put = (into: THREE.Object3D, from: number, many: number) => {
        if (many < 1) return;
        for (const piece of outside) {
          piece.updateMatrix();
          const some = new THREE.InstancedMesh(piece.geometry, piece.material, many);
          for (let i = 0; i < many; i += 1) some.setMatrixAt(i, at.makeTranslation(0, (from + i) * FLOOR, 0).multiply(piece.matrix));
          some.frustumCulled = false; into.add(some);
        }
      };
      const under = Math.min(flat.mine, 12); const above = Math.min(flat.floors - flat.mine, 24 - under);
      put(this.group, -under, under); put(this.things, 1, above); this.over.add(this.things);
      // The line of light around our floor.
      const line = (y: number) => { const around = new Even(); for (const span of spansOf(house, 1)) if (span.out) strip(around, span, y, 0.14, "#ffffff", 0.1, span.long + THICK + 0.36, 0.27); return mesh(around, this.mark); };
      this.group.add(line(-0.19)); this.over.add(line(FLOOR - 0.19));
    }
    this.group.scale.y = this.tall; this.drop *= this.tall; this.top *= this.tall;
    for (const spot of Object.values(this.spots)) spot.y *= this.tall;
  }

  /** Each floor has a roof over what the next one leaves out. */
  private roofs(storeys: Array<{ house: House3D; at: number; grow: number }>, inside: (house: House3D, grow: number) => Box[], low: Mass, high: Mass, solar: boolean) {
    let best: (Box & { y: number; h: number }) | null = null;
    for (const { at, grow, house } of storeys) {
      const over = storeys.find((one) => one.at === at + 1);
      const y = at * FLOOR + EAVE; const to = at < 0 ? low : high;
      // A terrace over it takes the place of the roof too.
      const under = over ? over.house.rooms.flatMap((room) => room.floor).map((b) => ({ x: b.x * over.grow, z: b.z * over.grow, w: b.w * over.grow, d: b.d * over.grow })) : [];
      for (const box of outline(inside(house, grow), under)) {
        const w = box.w + 0.9; const d = box.d + 0.9; const h = Math.min(2.2, Math.min(w, d) * 0.21); const x = box.x + box.w / 2; const z = box.z + box.d / 2;
        to.roof(x, y, z, w, d, h, house.paint?.roof ?? TILES, false, "#fff7ea"); to.flat(x, y - 0.1, z, w, d, "#efe6d8");
        if (at >= 0 && (!best || box.w * box.d > best.w * best.d || y > best.y + 1)) best = { x, z, w, d, y, h };
      }
    }
    if (!best) { this.spots.solar.set(this.x, this.top, this.z); return; }
    // The panels lie on the slope that looks at the street, or at the viewer.
    const { d, h, w, x, y, z } = best; const long = w >= d; const run = Math.max(w, d); const deep = Math.min(w, d) / 2; const tilt = Math.atan2(h, deep);
    const rack = new THREE.Group(); const slope = new THREE.Group(); rack.position.set(x, 0, z); rack.rotation.y = long ? 0 : -Math.PI / 2;
    slope.position.set(0, y + h * 0.47 + 0.07, deep * 0.53); slope.rotation.x = tilt; rack.add(slope);
    this.spots.solar.set(x - (long ? 0 : deep * 0.53), y + h * 0.5 + 0.4, z + (long ? deep * 0.53 : 0));
    const many = Math.min(8, Math.floor(run - deep * 1.3)); const rows = Math.hypot(deep, h) > 3.4 ? 2 : 1;
    if (!solar || many < 1) return;
    for (let i = 0; i < many; i += 1) for (let j = 0; j < rows; j += 1) { const panel = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.05, 1.36), this.panels); panel.position.set(i - (many - 1) / 2, 0, (j - (rows - 1) / 2) * 1.42); slope.add(panel); }
    this.over.add(rack);
  }

  /** `rooms`: the ones with a light on. */
  update(level: number, night: number, rooms: Set<string>) {
    const rise = smooth(1.14, 1.55, level); const lid = smooth(1.3, 1.9, level); const { over } = this;
    this.own.visible = rise > 0.001; this.own.scale.y = mix(0.34, 1, rise);
    over.visible = lid > 0.001; over.position.y = (1 - lid) * 6; this.things.visible = lid > 0.75;
    for (const look of [this.high, this.panels]) { look.opacity = lid; look.transparent = lid < 0.995; look.depthWrite = lid > 0.4; }
    this.mark.opacity = smooth(1.5, 1.95, level); this.mark.visible = this.mark.opacity > 0.01;
    // By day a lit window hardly shows; at night it is what one sees.
    this.dark.color.setRGB(mix(0.42, 0.06, night), mix(0.55, 0.08, night), mix(0.65, 0.14, night)); this.lit.color.setRGB(mix(0.5, 1, night), mix(0.72, 1, night), mix(1.3, 1, night));
    for (const { mesh, room } of this.panes) {
      if (rooms.has(room)) mesh.material.color.setRGB(mix(0.75, 1, night), mix(0.72, 0.8, night), mix(0.62, 0.46, night)); else mesh.material.color.copy(this.dark.color);
      if (mesh.parent === over) mesh.material.opacity = lid;
    }
    // The front is often in the shade: a little light of its own keeps it from going grey.
    for (const look of [this.high, this.low, this.wall]) look.emissive.set("#5a4a36").multiplyScalar(mix(1.05, 0.06, night));
    return `${rise.toFixed(1)},${lid.toFixed(1)}`;
  }

  dispose() {
    const shared = new Set<THREE.BufferGeometry>();
    // The furniture of the balconies belongs to the house.
    this.group.traverse((one) => { if (one instanceof THREE.InstancedMesh) { shared.add(one.geometry); one.dispose(); } });
    this.group.traverse((one) => { if (one instanceof THREE.Mesh && !(one instanceof THREE.InstancedMesh) && !shared.has(one.geometry)) one.geometry.dispose(); });
    for (const { mesh } of this.panes) mesh.material.dispose();
    for (const look of [this.wall, this.low, this.high, this.panels, this.dark, this.lit, this.mark]) look.dispose();
  }
}

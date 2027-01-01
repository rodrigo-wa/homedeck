import { itemOf } from "./catalog";
import type { Box, House3D, Piece, RoomKind } from "./types";

// The rooms of the Maquette layout, as data: a floor, the two walls at the back, furniture with its colors and
// where the lamps are. Either a ready model for the kind of room, or the room furnished in the 3D plan. Nothing
// here needs the 3D engine, so the layout can tell which pictures it already has without loading it.

export type Paint = "wood" | "cloth" | "clay" | "green" | "steel" | "cream" | "grey" | "accent" | "accent2" | "bed" | "white" | "gold" | "lamp";
export interface ModelPiece extends Piece { paint: Paint }
/** Something flat on a wall at the back: `at` along it, in metres, from the floor up to `y`. */
export interface OnWall { type: "window" | "art" | "door"; wall: "N" | "W"; line: number; at: number; w: number; h: number; y: number }
export interface WallEdge { wall: "N" | "W"; line: number; from: number; to: number }
export interface MaquetteModel {
  floor: Box[];
  ground: string;
  lines: "planks" | "tiles" | "none";
  wall: string;
  /** Wall height, in metres; 0 outside. */
  height: number;
  walls: WallEdge[];
  pieces: ModelPiece[];
  onWall: OnWall[];
  /** x, height, z and power of each lamp; the first is where the light spreads from. */
  lamps: Array<[number, number, number, number]>;
  accent: [string, string];
}

/** Two rooms of the same kind get colors of their own. */
const ACCENTS: Array<[string, string]> = [["#8d9fa8", "#b5674a"], ["#8a9b7f", "#c9a25c"], ["#b98068", "#6f8794"], ["#a79a8c", "#73886f"], ["#7c8fa6", "#c58a5e"]];
const W = 4.4; const D = 4; const Q = Math.PI / 2;
const at = (kind: string, paint: Paint, x: number, z: number, more: Partial<Piece> = {}): ModelPiece => ({ kind, paint, x, z, ...more });
const window_ = (line: number, along: number, w = 1.1, wall: "N" | "W" = "N"): OnWall => ({ type: "window", wall, line, at: along, w, h: 0.95, y: 1.05 });
type Ready = Omit<MaquetteModel, "accent" | "floor" | "height" | "walls"> & { height?: number };
const N = -D / 2; const WEST = -W / 2;

const READY: Record<RoomKind, Ready> = {
  living: { ground: "#b9946c", lines: "planks", wall: "#e6ddd0", lamps: [[1.75, 1.35, -1.55, 5], [0, 2.1, 0.3, 7]], onWall: [{ type: "art", wall: "N", line: N, at: 0, w: 1.1, h: 0.95, y: 1.05 }], pieces: [
    at("rug", "cream", 0.1, 0.35, { w: 2.7, d: 2 }), at("sofa", "accent", 0, -1.35, { w: 2.5 }), at("coffee", "wood", 0.1, 0.35, { w: 0.8, d: 1.2, turn: Q }), at("armchair", "accent2", -1.45, 0.5, { turn: 1.3 }), at("floorlamp", "lamp", 1.75, -1.55), at("plant", "wood", -1.75, -1.5)] },
  kitchen: { ground: "#cfc6b8", lines: "planks", wall: "#dfe0d8", lamps: [[0, 1.9, 0.2, 8], [-0.5, 1.4, -1.5, 2.5]], onWall: [window_(WEST, 0.35, 1.2, "W")], pieces: [
    at("counter", "green", -0.35, -1.62, { w: 2.9 }), at("uppers", "green", -0.35, -1.78, { w: 2.9, y: 1.45 }), at("fridge", "steel", 1.6, -1.55), at("island", "green", 0, 0.35, { w: 2, d: 0.85 }), at("stool", "wood", -0.5, 1.15), at("stool", "wood", 0.35, 1.15)] },
  dining: { ground: "#a98259", lines: "planks", wall: "#e4d8c8", lamps: [[0, 1.75, 0, 8]], onWall: [window_(N, 0)], pieces: [
    at("rug", "cream", 0, 0.1, { w: 3, d: 2.4 }), at("table", "wood", 0, 0.1, { w: 2, d: 0.95 }), ...[-0.5, 0.5].flatMap((x) => [at("chair", "wood", x, -0.6), at("chair", "wood", x, 0.8, { turn: Math.PI })]), at("drawers", "green", 0, -1.7, { w: 1.6 }), at("plant", "wood", 1.75, -1.5)] },
  bedroom: { ground: "#a98259", lines: "planks", wall: "#dcd3cb", lamps: [[-1.3, 1, -1.35, 3.2], [1.3, 1, -1.35, 3.2], [0, 2, 0.6, 3]], onWall: [window_(N, 0)], pieces: [
    at("rug", "cream", 0, 0.6, { w: 3, d: 2 }), at("bed", "bed", 0, -0.7, { w: 1.8 }), at("nightstand", "lamp", -1.4, -1.5), at("nightstand", "lamp", 1.4, -1.5), at("plant", "wood", 1.75, 0.9), at("drawers", "wood", -1.75, 0.8, { w: 1.1, turn: Q })] },
  kids: { ground: "#c7a47c", lines: "planks", wall: "#d3ddda", lamps: [[0.6, 1.9, 0, 7]], onWall: [window_(N, -0.35, 1)], pieces: [
    at("roundrug", "gold", 0.4, 0.4), at("bunk", "bed", -1.3, -0.75), at("shelf", "wood", 1.2, -1.65, { w: 1.3 }), at("pouf", "accent2", 1.1, 0.6), at("pouf", "accent", 0.3, 1), at("teepee", "cream", 1.2, -0.55)] },
  bath: { ground: "#d5d8d4", lines: "tiles", wall: "#cfdad6", lamps: [[0.2, 2, 0, 6.5], [-1.7, 1.7, 0.6, 2]], onWall: [window_(N, -1.05, 1)], pieces: [
    at("tub", "white", -1.05, -1.5, { w: 1.8 }), at("toilet", "white", 1.1, -1.5), at("doublesink", "green", -1.85, 0.7, { w: 1.4, turn: Q }), at("mirrorcab", "steel", -2.1, 0.7, { w: 1.1, turn: Q, y: 1.15 }), at("roundrug", "cream", 0.1, 0.35), at("plant", "wood", 1.8, -0.4)] },
  office: { ground: "#b9946c", lines: "planks", wall: "#cfd5d4", lamps: [[0.2, 2, -0.2, 7], [-0.8, 1.3, -1.3, 2]], onWall: [window_(N, 0.15, 1)], pieces: [
    at("roundrug", "grey", 0, 0.3), at("desk", "wood", -0.6, -1.4, { w: 1.9 }), at("officechair", "steel", -0.6, -0.45, { turn: Math.PI }), at("shelf", "wood", 1.4, -1.65, { w: 1.2 }), at("armchair", "accent", 1.2, 0.8, { turn: -2.2 }), at("plant", "wood", -1.75, 0.4)] },
  laundry: { ground: "#d2d2cb", lines: "tiles", wall: "#dcdfd9", lamps: [[0, 2, 0.2, 7]], onWall: [window_(WEST, 0.3, 1, "W")], pieces: [
    at("washer", "white", -1.6, -1.6), at("dryer", "white", -0.9, -1.6), at("basin", "green", 0.1, -1.6, { w: 1.1 }), at("uppers", "green", -0.6, -1.78, { w: 2.2, y: 1.45 }), at("cabinet", "wood", 1.45, -1.7, { w: 1 }), at("dryrack", "wood", 0.5, 0.5), at("plant", "wood", -1.7, 0.6)] },
  garage: { ground: "#a5a6a4", lines: "none", wall: "#cfd0cc", lamps: [[0, 2.1, 0, 9]], onWall: [window_(N, 1.2, 1)], pieces: [
    at("car", "accent", 0, 0.55, { turn: Q }), at("workbench", "wood", -0.9, -1.6), at("bicycle", "steel", 1.2, -1.45, { turn: Q })] },
  hall: { ground: "#b9946c", lines: "planks", wall: "#e2d9cd", lamps: [[-0.4, 1.6, -1.2, 4], [0.4, 2, 0.4, 5]], onWall: [{ type: "door", wall: "W", line: WEST, at: 0.5, w: 0.95, h: 2.05, y: 0 }], pieces: [
    at("longrug", "cream", 0.1, 0.6, { w: 1.1, d: 3, turn: Q }), at("console", "wood", -0.4, -1.75, { w: 1.4 }), at("coatrack", "wood", 1.05, -1.6), at("bench", "accent", 0.2, -0.75, { w: 1.3 }), at("tallplant", "wood", 1.75, -0.6)] },
  outdoor: { ground: "#93a57c", lines: "none", wall: "#93a57c", height: 0, lamps: [[-0.2, 0.75, 0.55, 5.5], [1.3, 1.5, -1, 3.5]], onWall: [], pieces: [
    at("hedge", "wood", -1.25, -1.75, { w: 1.7 }), at("hedge", "wood", 0.45, -1.75, { w: 1.7 }), at("tree", "wood", 1.6, -1.45), at("hedge", "wood", -1.95, -0.6, { w: 1.7, turn: Q }), at("firepit", "grey", -0.2, 0.45), at("armchair", "accent", -1.35, 0.55, { turn: Q }), at("armchair", "accent2", -0.2, -0.85), at("lounger", "cream", 1.35, 0.6, { turn: Math.PI }), at("bush", "wood", -1.7, 1.5)] },
  other: { ground: "#b9946c", lines: "planks", wall: "#dfd8cd", lamps: [[1.6, 1.35, -1.5, 5], [0, 2, 0.3, 6]], onWall: [window_(N, 0.4)], pieces: [
    at("roundrug", "cream", 0.1, 0.3), at("shelf", "wood", -1.1, -1.7, { w: 1.4 }), at("armchair", "accent", 0.35, -0.9), at("floorlamp", "lamp", 1.6, -1.5), at("pouf", "accent2", 0.2, 0.55), at("plant", "wood", -1.75, 0.5)] },
};

export function readyModel(kind: RoomKind, turn = 0): MaquetteModel {
  const floor = [{ x: WEST, z: N, w: W, d: D }];
  return { floor, walls: backWalls(floor), height: 2.5, ...READY[kind], accent: ACCENTS[turn % ACCENTS.length] };
}

const PAINTS: Record<string, Paint> = { sofas: "accent", kitchen: "green", bedroom: "wood", bath: "white", laundry: "white", kids: "wood", fun: "steel", garage: "accent" };
const OWN: Record<string, Paint> = { armchair: "accent2", wing: "accent2", egg: "accent2", pouf: "accent2", beanbag: "accent2", bench: "wood", table: "wood", roundtable: "wood", ovaltable: "wood", bartable: "wood", chair: "wood", padchair: "wood", stool: "wood", barchair: "wood",
  fridge: "steel", widefridge: "steel", oventower: "steel", hood: "steel", dishwasher: "steel", stove: "steel", bed: "bed", canopy: "bed", lowbed: "bed", single: "bed", bunk: "bed", crib: "bed", loftbed: "bed", rug: "cream", longrug: "cream", roundrug: "cream", floorlamp: "lamp", tablelamp: "lamp", arclamp: "lamp", pendant: "lamp", chandelier: "lamp", nightstand: "lamp", officechair: "steel", gamerchair: "steel" };
/** How high the light of a lamp is. */
const GLOWS: Record<string, number> = { floorlamp: 1.35, arclamp: 1.5, tablelamp: 0.35, nightstand: 0.95, pendant: 0.1, chandelier: 0.2 };

/** A room as it stands in the 3D plan, with the colors of the miniatures. */
export function planModel(house: House3D, roomId: string, kind: RoomKind, turn = 0): MaquetteModel | null {
  const room = house.rooms.find((item) => item.id === roomId);
  if (!room || room.floor.length === 0) return null;
  const cx = room.box.x + room.box.w / 2; const cz = room.box.z + room.box.d / 2;
  const floor = room.floor.map((box) => ({ ...box, x: box.x - cx, z: box.z - cz }));
  const pieces = house.pieces.filter((piece) => piece.id?.startsWith(`${roomId}|`)).map(({ id: _id, hang: _hang, ...piece }): ModelPiece => ({ ...piece, x: piece.x - cx, z: piece.z - cz, paint: OWN[piece.kind] ?? PAINTS[itemOf(piece.kind).group] ?? "wood" }));
  if (pieces.length === 0) return null;
  const { ground, height = 2.5, lines, wall } = READY[kind];
  const main = { x: room.main.x - cx + room.main.w / 2, z: room.main.z - cz + room.main.d / 2 };
  const lit = pieces.filter((piece) => GLOWS[piece.kind]).slice(0, 2).map((piece): [number, number, number, number] => [piece.x, (piece.y ?? 0) + GLOWS[piece.kind], piece.z, 3.6]);
  const size = Math.max(1, Math.sqrt((room.box.w * room.box.d) / (W * D)));
  const lamps: MaquetteModel["lamps"] = [...lit, [main.x, 2, main.z, 7 * size]];
  const edges = backWalls(floor);
  const onWall = height === 0 ? [] : house.parts.flatMap((part): OnWall[] => {
    if (part.type !== "window" && part.type !== "door") return [];
    const x = part.x - cx; const z = part.z - cz; const wall_ = part.along === "x" ? "N" as const : "W" as const;
    const line = wall_ === "N" ? z : x; const along = wall_ === "N" ? x : z;
    const edge = edges.find((item) => item.wall === wall_ && Math.abs(item.line - line) < 0.3 && along > item.from && along < item.to);
    if (!edge) return [];
    return [part.type === "window" ? { type: "window", wall: wall_, line: edge.line, at: along, w: Math.min(part.w, 2.2), h: 0.95, y: 1.05 } : { type: "door", wall: wall_, line: edge.line, at: along, w: Math.min(part.w, 1), h: 2.05, y: 0 }];
  });
  // The colors somebody chose for the room in the 3D plan.
  return { floor, walls: edges, ground: room.paint?.floor ?? ground, lines, wall: room.paint?.wall ?? wall, height, pieces, onWall, lamps, accent: ACCENTS[turn % ACCENTS.length] };
}

/** The walls at the back of a room of any shape: the edges of its floor that look north or west with no floor beyond. */
function backWalls(floor: Box[]): WallEdge[] {
  const cuts = (values: number[]) => [...new Set(values.map((value) => Math.round(value * 1000) / 1000))].sort((a, b) => a - b);
  const xs = cuts(floor.flatMap((box) => [box.x, box.x + box.w])); const zs = cuts(floor.flatMap((box) => [box.z, box.z + box.d]));
  const inside = (x: number, z: number) => floor.some((box) => x > box.x && x < box.x + box.w && z > box.z && z < box.z + box.d);
  const found: WallEdge[] = [];
  const add = (wall: "N" | "W", line: number, from: number, to: number) => { const last = found[found.length - 1]; if (last && last.wall === wall && last.line === line && Math.abs(last.to - from) < 0.002) last.to = to; else found.push({ wall, line, from, to }); };
  const e = 0.02;
  for (const z of zs) for (let i = 0; i + 1 < xs.length; i += 1) { const x = (xs[i] + xs[i + 1]) / 2; if (inside(x, z + e) && !inside(x, z - e)) add("N", z, xs[i], xs[i + 1]); }
  for (const x of xs) for (let i = 0; i + 1 < zs.length; i += 1) { const z = (zs[i] + zs[i + 1]) / 2; if (inside(x + e, z) && !inside(x - e, z)) add("W", x, zs[i], zs[i + 1]); }
  return found;
}

// What the 3D plan is made of, in metres: x to the right of the plan, z down it (toward the viewer).
// Types only: the 3D engine (scene.ts, with three.js) is a file of its own that loads just for this layout,
// and it must not import anything at run time from the rest of the panel.

export interface Box { x: number; z: number; w: number; d: number }
export type RoomKind = "living" | "kitchen" | "dining" | "bedroom" | "kids" | "bath" | "office" | "laundry" | "garage" | "outdoor" | "hall" | "other";

/** Colors of a room: its walls, its floor, the wood and the upholstery of its furniture. */
export type RoomPaint = Partial<Record<"wall" | "floor" | "wood" | "fabric" | /** What its floor is made of (FLOORINGS of slots.ts). */ "made", string>>;
export interface House3DRoom {
  id: string;
  name: string;
  kind: RoomKind;
  /** The rectangle around the whole room (device spots are measured on it). */
  box: Box;
  /** The largest rectangle inside it, where furniture and lamps go. */
  main: Box;
  /** Its floor, as rectangles that don't overlap. */
  floor: Box[];
  /** The colors somebody chose for it, or for the whole house. */
  paint?: RoomPaint;
}

/** Vertical bars, horizontal ones, a picket fence, wooden slats, glass, a wire fence, a hedge. */
export type WallLook = "bars" | "rails" | "picket" | "boards" | "glass" | "wire" | "hedge";
export interface Wall {
  x1: number; z1: number; x2: number; z2: number;
  /** Outward side, for walls on the outside of the house: they come down when they face the viewer. */
  out?: [number, number];
  /** A low border around a garden or a balcony. */
  fence?: boolean;
  /** What stands there instead of a wall, and how high it is, in metres (a whole wall when unset). */
  look?: WallLook; high?: number;
  /** A stretch of wall with a window in it. */
  window?: boolean;
  /** A door leaf in an opening: which end it hangs from (1) and which side it opens to (2), added up. */
  door?: boolean; flip?: number;
}

/** A line where a wall can stand: openings and furniture keep to it. */
export interface Line { along: "x" | "z"; at: number; from: number; to: number; out: boolean; rooms: string[]; /** Neither side is indoors. */ open: boolean }
/** A door, window, passage or extra wall, in metres, around its middle. A "line" changes how a wall that comes from
 * the rooms is: `whole`, from end to end; `open`, with no room indoors on either side. */
export interface Part { id: string; type: "door" | "window" | "open" | "wall" | "line"; look?: WallLook; high?: number; whole?: boolean; open?: boolean; x: number; z: number; along: "x" | "z"; w: number; flip: number; covers?: string[] }

/** Horizontal slats, vertical ones, a roller, a day-and-night roller, a roman blind, a roll-up shutter; curtains closing
 * from both sides or from one, and a sheer one. */
export type CoverKind = "slats" | "vertical" | "roller" | "zebra" | "roman" | "shutter" | "curtain" | "left" | "right" | "sheer";
/** A curtain or blind in a window (`part`); `open` goes from 0 (closed) to 1. */
export interface CoverLook { id: string; part: string; side: 1 | -1; layer: number; kind: CoverKind; open: number }

/** A car of a real model: the shape it is drawn with, its measures in metres and its color. */
/** `card`: the vehicle card it follows. */
export interface CarLook { card?: string; shape: string; l: number; w: number; h: number; color: string }
export interface Piece {
  kind: string; x: number; z: number; turn?: number; w?: number; d?: number;
  /** "room|number", to change it in the editor. */
  id?: string;
  /** Its height off the floor (`raised`: somebody put it there), and its own height when somebody changed it. */
  y?: number; raised?: boolean; h?: number;
  /** It hangs on the wall behind it, and goes down with it. */
  hang?: boolean;
  /** Stretches a piece that is drawn in one size. */
  sx?: number; sy?: number; sz?: number;
  /** The car somebody chose: model, color and the vehicle card it follows, as saved, and how it looks. */
  m?: string; c?: string; v?: string; car?: CarLook;
  /** The colors of its parts (paint.ts), and the ones it takes from its room. */
  p?: Record<string, string>; room?: RoomPaint;
  /** What its parts are made of, when somebody chose it (FINISHES of slots.ts). */
  t?: Record<string, string>;
}

export interface House3D {
  rooms: House3DRoom[];
  walls: Wall[];
  pieces: Piece[];
  parts: Part[];
  lines: Line[];
  /** The walls that come from the rooms, as parts nobody changed yet ("line|number"). */
  sides: Part[];
  /** Colors of the doors and of what is seen from outside. */
  paint?: { door?: string; roof?: string; outside?: string };
  /** Wall height, 1 as drawn. */
  height: number;
  /** A cell of the plan's grid, in metres. */
  cell: { x: number; z: number };
  bounds: Box;
  roomAt: (x: number, z: number) => House3DRoom | null;
}

/** One light source of the scene: the lamps of a room, or part of them when the room has many. */
export interface LightSource { id: string; room: string; x: number; z: number; reach: number }
export interface LightLook { color: string; power: number }

/** The part of the stage left free for the house, in pixels taken on each side. */
export interface Insets { left: number; right: number; top: number; bottom: number }

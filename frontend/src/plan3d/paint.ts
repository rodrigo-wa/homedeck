import type { HomeDeckHouse } from "../types/config";
import type { House3D, House3DRoom, RoomPaint } from "./types";

// The colors somebody chose for the rooms and the house: floors, walls, furniture and what is seen from outside.
// Nothing here is chosen by itself: without a choice the house stays as drawn. The parts of a piece are in slots.ts.

/** What a room, or the whole house (WHOLE), can have a color for. */
export const ROOM_PAINTS = ["wall", "floor", "wood", "fabric"] as const;
export const HOUSE_PAINTS = [...ROOM_PAINTS, "door", "roof", "outside"] as const;
export type HousePaint = (typeof HOUSE_PAINTS)[number];
export const WHOLE = "*";

export const SWATCHES = ["#ffffff", "#f1ece2", "#d9cfc0", "#b9b4ac", "#83868b", "#4a4e55", "#1f2125", "#e3c9a0", "#c39a6b", "#8a5a3c", "#4f3324", "#c9dbe8", "#6f9cbd", "#2f4f74", "#b9cdb5", "#6f8f6b", "#35523f", "#f0cfc8", "#c9736a", "#8c2f39", "#f2d27a", "#d98a3d", "#c3b1dd", "#6d5796"];

/** Whole sets of colors, for a house to change at once. */
export const PALETTES = {
  nordic: { wall: "#f4f3f0", floor: "#d8c6aa", wood: "#f1efea", fabric: "#aeb6bb", door: "#f4f3f0" },
  coast: { wall: "#eef3f5", floor: "#dccdb4", wood: "#ffffff", fabric: "#7fa3bd", door: "#ffffff" },
  graphite: { wall: "#e2e3e4", floor: "#8b8d90", wood: "#34373c", fabric: "#5d6269", door: "#34373c" },
  forest: { wall: "#eceee6", floor: "#b9a98f", wood: "#e8e2d5", fabric: "#64785f", door: "#e8e2d5" },
  rose: { wall: "#f6efec", floor: "#cfc3b8", wood: "#f3ece6", fabric: "#c99a92", door: "#f3ece6" },
} satisfies Record<string, Partial<Record<HousePaint, string>>>;
export type PaletteName = keyof typeof PALETTES;

/* ---------- the house ---------- */

/** These have a floor of their own (tiles, concrete, grass): the color and the material of the whole house is for the others. */
const WET = new Set(["bath", "laundry", "kitchen", "garage", "outdoor"]);
export function roomPaint(own: HomeDeckHouse | undefined, room: Pick<House3DRoom, "id" | "kind">): RoomPaint | undefined {
  const all = own?.paint?.[WHOLE]; const mine = own?.paint?.[room.id];
  if (!all && !mine) return undefined;
  const { wall, floor, wood, fabric, made: of } = { ...all, ...(WET.has(room.kind) ? { floor: undefined, made: undefined } : {}), ...mine };
  const made = Object.fromEntries(Object.entries({ wall, floor, wood, fabric, made: of }).filter(([, color]) => color)) as RoomPaint;
  return Object.keys(made).length > 0 ? made : undefined;
}
/** The colors of the outside: a floor without its own takes the ones of the first floor that has them. */
export function outsidePaint(own: HomeDeckHouse | undefined, others: Array<HomeDeckHouse | undefined> = []): House3D["paint"] {
  const all = own?.paint?.[WHOLE]; const pick = (key: "roof" | "outside") => all?.[key] ?? others.map((one) => one?.paint?.[WHOLE]?.[key]).find(Boolean);
  const roof = pick("roof"); const outside = pick("outside"); const door = all?.door;
  return roof || outside || door ? { ...(roof ? { roof } : {}), ...(outside ? { outside } : {}), ...(door ? { door } : {}) } : undefined;
}

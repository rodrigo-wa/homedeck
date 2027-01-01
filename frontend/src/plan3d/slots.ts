import type { Piece } from "./types";

// What each shape of a piece of furniture is (the sheet, the blanket, the legs...) and its color, when somebody chose
// one. Every drawing of the house asks here, so a blanket is the same blanket in all of them. Only the 3D engine and
// the render use it: the rest of the panel must not import it, or the engine would no longer be a file of its own.

export const SLOTS = ["fabric", "seat", "frame", "sheet", "blanket", "pillows", "cushions", "rug", "pattern", "top", "doors", "body", "legs", "shade", "pot", "main", "details"] as const;
export type Slot = (typeof SLOTS)[number];
/** What a part can be made of, when somebody chose it, and the color each has without one of its own. The glossy and the
 * matte ones keep the color the part was made with. */
export const FINISHES = ["wood", "metal", "fabric", "boucle", "leather", "stone", "glass", "gloss", "matte"] as const;
export type Finish = (typeof FINISHES)[number];
export const FINISH_HUE: Partial<Record<Finish, string>> = { wood: "#c39a6b", metal: "#c9cbcd", fabric: "#d5c8b5", boucle: "#efe8dc", leather: "#5a3521", stone: "#f1eeea", glass: "#dfecee" };
/** What a floor can be made of, and the color each has without one of its own. The last ones are for the garden and the terrace. */
export const FLOORINGS = ["wood", "tile", "stone", "concrete", "carpet", "grass", "deck", "rock"] as const;
export type Flooring = (typeof FLOORINGS)[number];
export const FLOORING_HUE: Record<Flooring, string> = { wood: "#9c8164", tile: "#e9e5dd", stone: "#f1eeea", concrete: "#a9a6a0", carpet: "#b9aea0", grass: "#6f8f42", deck: "#a9825c", rock: "#9c978e" };
/** Rugs are tufts and shades are lit from inside: neither can be of something else. */
export const canFinish = (kind: string, slot: Slot) => slot !== "shade" && !kind.endsWith("rug");
const set = (list: string) => new Set(list.split(" "));
const NONE = set("car suv motorbike tvwall tvstand soundbar projscreen monitor laptop whiteboard aircon tree bush hedge pine flowers");
const SOFAS = set("sofa loveseat corner chaise usofa chester armchair wing recliner egg beanbag divan bench pouf");
const BEDS = set("bed single canopy lowbed bunk crib loftbed");
const CHAIRS = set("chair stool barchair padchair officechair gamerchair");
const PADDED = set("padchair officechair gamerchair");
const TABLES = set("coffee roundcoffee sidetable console table roundtable ovaltable bartable desk plaindesk cornerdesk standdesk dualdesk gamingdesk");
const KITCHEN = set("counter lcounter island basin uppers pantry oventower doublesink vanity");
const STORES = set("drawers dresser wardrobe shelf tallshelf cabinet sideboard nightstand cubby toybox wallshelf tvpanel closet slidedoors clothesrack filecab trunk barcart changing");
const LAMPS = set("floorlamp arclamp tablelamp pendant chandelier");
const GREENS = set("plant tallplant palm cactus planter");

/** What a shape of a piece is: its tone, its size and how high it starts. Null: it keeps its own color. */
export function slotOf(kind: string, tone: string, w: number, h: number, d: number, y: number): Slot | null {
  if (tone === "leaf" || tone === "water" || NONE.has(kind)) return null;
  const long = Math.max(w, d); const thin = Math.min(w, d);
  if (kind.endsWith("rug")) return tone === "dark" ? "pattern" : "rug";
  if (LAMPS.has(kind)) return tone === "soft" || (tone === "light" && thin > 0.05) ? "shade" : tone === "deep" ? null : "legs";
  if (GREENS.has(kind)) return tone === "light" || tone === "body" || tone === "soft" ? "pot" : null;
  if (tone === "deep" && kind !== "sofa") return null;
  if (BEDS.has(kind) || kind === "sofabed") {
    if (tone === "soft") return d < 0.6 && h > 0.09 ? "pillows" : thin > 0.3 ? "sheet" : "frame";
    if (tone === "light") return thin > 0.5 && h < 0.3 ? "blanket" : "frame";
    if (tone === "body" && h < 0.35 && d < 0.3 && y > 0.4 && w < 1) return "cushions";
    return tone === "dark" ? "legs" : kind === "sofabed" ? "fabric" : "frame";
  }
  if (kind === "lounge" || kind === "rocker") return tone === "soft" ? "cushions" : kind === "lounge" && tone === "light" ? "fabric" : long < 0.1 || (kind === "lounge" && y < 0.3) ? "legs" : "frame";
  if (SOFAS.has(kind)) return tone === "soft" ? "cushions" : tone === "dark" || (tone === "mid" && thin < 0.1) ? "legs" : "fabric";
  if (CHAIRS.has(kind)) return tone === "light" || tone === "soft" || tone === "body" ? (PADDED.has(kind) ? "fabric" : "seat") : "legs";
  if (TABLES.has(kind)) {
    if (tone === "soft") return h < 0.12 ? "top" : null;
    // What stands on it keeps its color.
    if (y > 0.34 && (long < 0.8 || h < 0.03)) return null;
    return "legs";
  }
  if (KITCHEN.has(kind)) return tone === "soft" ? "top" : (tone === "mid" || tone === "body") && Math.max(h, long) > 0.3 && h > 0.05 ? "doors" : null;
  if (STORES.has(kind)) {
    if (kind === "nightstand" && y > 0.45) return tone === "soft" ? "shade" : null;
    if (tone === "dark") return y < 0.02 && h > 0.04 && h < 0.35 && long < 0.1 ? "legs" : null;
    // Books and what else stands on the shelves.
    if (/shelf|cubby|barcart/.test(kind) && h > 0.05 && h < 0.42 && long < 0.6 && d < 0.3 && thin > 0.02 && d !== 0.34) return null;
    if (tone === "soft") return h < 0.1 ? "top" : null;
    return d < 0.05 && h > 0.1 && tone !== "mid" ? "doors" : "body";
  }
  return tone === "mid" || tone === "dark" ? "details" : "main";
}

/** Which color of the room a part follows when it has none of its own. */
export function followed(kind: string, slot: Slot): "wood" | "fabric" | null {
  if (slot === "fabric") return "fabric";
  if (slot === "frame" || slot === "top" && !KITCHEN.has(kind) || slot === "doors" || slot === "body") return "wood";
  return (slot === "legs" && TABLES.has(kind)) || (slot === "seat" && kind === "chair") || (slot === "legs" && kind === "chair") ? "wood" : null;
}
/** The color of a part of a piece, when somebody chose one: for it, for its room or for the house. */
export const colorOf = ({ kind, p, room }: Pick<Piece, "kind" | "p" | "room">, slot: Slot | null): string | undefined => {
  if (!slot) return undefined;
  const from = followed(kind, slot);
  return p?.[slot] ?? (from ? room?.[from] : undefined);
};

/* ---------- colors ---------- */

const parts = (hex: string) => [1, 3, 5].map((i) => Number.parseInt(hex.slice(i, i + 2), 16));
/** Lighter (over 0) or darker (under 0) than a color. */
export const shade = (hex: string, by: number) => `#${parts(hex).map((v) => Math.round(by > 0 ? v + (255 - v) * by : v * (1 + by)).toString(16).padStart(2, "0")).join("")}`;
/** The tones a piece is drawn in stay a little apart, or a sofa in one color would look like one block. */
const RELIEF: Record<string, number> = { light: 0.07, soft: 0.05, body: 0, mid: -0.12, dark: -0.2, deep: -0.3 };
export const relief = (hex: string, tone: string) => shade(hex, RELIEF[tone] ?? 0);
/** Whether a color is one of real wood: then the grain shows, or the piece looks painted. */
export function isWood(hex: string) {
  const [r, g, b] = parts(hex); const top = Math.max(r, g, b); const low = Math.min(r, g, b); const range = top - low;
  if (range < 18 || top !== r) return false;
  const hue = (60 * (g - b)) / range;
  return hue > 12 && hue < 48 && range / top > 0.16 && range / top < 0.78;
}


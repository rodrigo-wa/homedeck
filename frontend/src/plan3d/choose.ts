import { colorOf, type Finish, FINISH_HUE, type Flooring, FLOORING_HUE, type Slot } from "./slots";
import type { Piece, RoomPaint } from "./types";

// What each shape of a piece of furniture is made of. The render asks here for its materials, and the 3D plan for the
// colors it shows while the house is changed, so what is seen then is what the render makes. Only the 3D engine and the
// render use it (see slots.ts).

/** What a shape is: its tone, its size, how it was drawn, and whether it is upholstered. */
export interface Facts { tone: string; form?: string; w?: number; h?: number; d?: number; padded?: boolean }
export const SOFT = new Set("sofa loveseat corner chaise usofa sofabed chester armchair wing lounge recliner egg rocker beanbag divan pouf bench padchair officechair gamerchair bed single bunk crib canopy lowbed loftbed petbed cattree lounger hammock swing teepee throw changing highchair".split(" "));
/** Upholstered boxes are the thick ones with round edges. */
export const isPadded = (kind: string, r: number, w: number, h: number, d: number) => SOFT.has(kind) && r >= 0.045 && Math.min(w, h, d) > 0.05;
const BOOKS = ["rust", "navy", "cream", "sage", "white", "red", "blue", "yellow", "blackwood"];
const has = (list: string) => { const s = new Set(list.split(" ")); return (k: string) => s.has(k); };
const leather = has("chester lounge recliner"), beds = has("bed single canopy lowbed divan sofabed"), kids = has("bunk crib loftbed"), kitchen = has("counter lcounter island uppers pantry basin"), cold = has("fridge widefridge minibar oventower stove cooktop hood dishwasher microwave coffeemaker washer dryer washtower"), ceramic = has("toilet bidet tub freetub sink pedestal shower cornershower hottub"), vanities = has("doublesink vanity"), screens = has("tvwall tvstand tvpanel monitor laptop dualdesk gamingdesk desk plaindesk cornerdesk standdesk projscreen arcade pctower soundbar speaker"), shelves = has("shelf tallshelf wallshelf cubby books toybox bar barcart"), greens = has("plant tallplant palm cactus flowers planter bush hedge pine tree"), lamps = has("floorlamp arclamp tablelamp pendant chandelier nightstand"), art = has("picture gallery"), mirrors = has("wallmirror floormirror mirrorcab"), cars = has("car suv motorbike"), outside = has("parasol lounger swing gardenbench grill barbecue firepit pergola doghouse trampoline hammock"), stone = has("fireplace column roundcolumn firepit");
const sofas = has("sofa loveseat corner chaise usofa chester sofabed armchair wing lounge recliner egg rocker beanbag divan bench pouf"), toys = has("crib bunk loftbed changing toybox kidtable highchair teepee cubby horse slide"), fun = has("simracing gamingdesk arcade pooltable pingpong foosball treadmill spinbike elliptical weightbench dumbbells punchbag yogarug piano grandpiano drums guitar aquarium petbed cattree");

/** The material of one shape, out of `M`: `kind` of the piece, what the shape is, its number in the piece. */
export function choose<T>(M: Record<string, T>, kind: string, s: Facts, i: number, outdoor: boolean): T {
  const { tone, w = 0, h = 0, d = 0, padded, form } = s;
  const flat = h < 0.02 && Math.max(w, d) > 0.4;
  if (tone === "leaf" && (kind === "pooltable" || kind === "foosball")) return M.felt; if (kind === "pingpong" && tone === "dark" && w > 1) return M.court;
  if (tone === "water" && /mirror|slidedoors|vanity/.test(kind)) return M.mirror; if (tone === "water" && kind === "railing") return M.pane;
  if (tone === "leaf") return M.leaf; if (tone === "water") return /shower/.test(kind) ? M.pane : M.water; if (/shower/.test(kind) && tone !== "soft" && Math.min(w, d) < 0.03 && h > 0.8 && Math.max(w, d) > 0.3) return M.pane;
  if (kind.endsWith("rug")) return M.boucle;
  if (kind === "projscreen" || kind === "whiteboard") return tone === "soft" ? M.white : tone === "deep" || tone === "dark" ? M.black : tone === "light" ? M.white : M.steel;
  if (kind === "drape") return tone === "dark" || tone === "deep" || form === "rod" ? M.brass : M.linen; if (kind === "parasol") return tone === "light" ? M.linen : tone === "dark" ? M.stone : M.oak;
  if (["aircon", "acportable", "condenser", "boiler", "radiator", "robot", "watertank", "printer", "tank", "coffeemaker", "waterer", "trampoline", "fan"].includes(kind)) return tone === "soft" || tone === "body" ? M.white : tone === "light" ? M.steel : tone === "mid" ? M.dark : M.black;
  if (["towelrail", "dryrack"].includes(kind)) return form === "rod" || tone === "light" ? M.chrome : tone === "soft" ? M.linen : tone === "body" ? M.sage : M.rust;
  if (kind === "hamper") return M.boucle; if (kind === "guitar" || kind === "drums") return tone === "light" ? M.brass : tone === "soft" ? M.white : tone === "body" ? M.red : tone === "mid" ? M.walnut : M.black;
  if (kind === "hammock") return form === "rod" ? M.oak : M.linen; if (kind === "doublesink" && tone === "mid") return form === "ball" ? M.dark : M.oak;
  if (leather(kind)) return tone === "dark" || tone === "deep" ? M.dark : tone === "soft" ? M.rust : M.leather;
  if (beds(kind) || kids(kind)) { if (padded) return tone === "soft" ? M.sheet : tone === "light" ? (kids(kind) ? M.duvetKid : M.duvet) : tone === "body" ? (h > 0.5 ? M.sofaDark : M.rust) : M.oak; return tone === "dark" || tone === "deep" ? M.blackwood : tone === "soft" ? M.sheet : tone === "light" ? M.pale : kids(kind) ? M.pale : M.oak; }
  if (kind === "teepee") return tone === "dark" || form === "rod" ? M.pale : M.linen; if (kind === "horse") return tone === "light" || tone === "soft" ? M.pale : M.oak;
  if (kind === "gamerchair" || kind === "officechair") return padded ? M.grey : tone === "dark" || tone === "deep" ? M.black : M.steel;
  if (kind === "egg") return padded || tone === "soft" ? M.boucle : tone === "dark" || tone === "deep" ? M.dark : M.sofa;
  if (sofas(kind)) return tone === "dark" || tone === "deep" ? M.blackwood : tone === "soft" ? (i % 2 ? M.rust : M.sage) : outdoor ? M.grey : padded ? (tone === "mid" ? M.sofaDark : M.sofa) : tone === "mid" ? M.oak : M.sofa;
  if (kitchen(kind)) return tone === "soft" ? M.marble : tone === "deep" ? (h < 0.03 ? M.glass : M.black) : tone === "dark" ? (h < 0.03 && w > 0.3 && d > 0.3 ? M.steel : M.brass) : tone === "light" ? M.brass : kind === "island" ? M.oak : M.front;
  if (cold(kind)) return tone === "deep" ? M.glass : tone === "dark" ? M.black : tone === "mid" ? M.steel : /wash|dryer/.test(kind) ? M.white : kind === "oventower" && tone === "body" ? M.front : M.steel;
  if (ceramic(kind)) return tone === "soft" || tone === "body" ? M.ceramic : tone === "mid" ? (form === "ball" || /tub/.test(kind) ? M.ceramic : M.stone) : tone === "light" ? M.chrome : M.dark;
  if (vanities(kind)) return tone === "soft" ? M.ceramic : tone === "light" ? M.chrome : tone === "deep" ? M.mirror : M.oak;
  if (mirrors(kind)) return tone === "soft" || tone === "light" ? M.mirror : M.oak;
  if (art(kind)) return tone === "dark" || tone === "deep" ? M.blackwood : tone === "soft" ? M.cream : tone === "light" ? M.sage : M.rust;
  if (kind === "nightstand") return form !== "box" && tone !== "mid" && tone !== "dark" ? M.shade : tone === "mid" || tone === "dark" ? M.brass : M.oak;
  if (lamps(kind)) return tone === "soft" || (tone === "light" && form !== "rod") ? M.shade : kind === "nightstand" ? (tone === "mid" ? M.brass : M.oak) : M.brass;
  if (shelves(kind)) { if (form === "box" && (tone === "dark" || tone === "mid") && w < 0.6 && h > 0.03 && h < 0.4 && d < 0.35) return M[BOOKS[(i * 5 + 2) % BOOKS.length]]; return tone === "light" || tone === "body" ? M.pale : tone === "soft" ? M.white : M.oak; }
  if (screens(kind)) return tone === "deep" ? M.glass : tone === "dark" ? M.black : tone === "mid" ? M.dark : tone === "soft" ? M.oak : M.white;
  if (greens(kind)) return tone === "mid" && kind !== "planter" ? M.walnut : tone === "dark" || tone === "deep" ? M.soil : M.terracotta;
  if (cars(kind)) return tone === "deep" ? (form === "disc" || form === "other" ? M.rubber : M.glass) : tone === "soft" ? M.white : tone === "mid" || tone === "dark" ? M.dark : M.paint;
  if (stone(kind)) return tone === "deep" ? M.black : M.stone; if (kind === "pool") return tone === "soft" || tone === "light" ? M.stone : M.deck;
  if (outside(kind)) return padded ? M.linen : tone === "deep" || tone === "dark" ? M.black : tone === "soft" ? M.linen : M.deck;
  if (kind === "charger") return tone === "light" || tone === "soft" ? M.white : M.black;
  if (kind === "vase") return M.ceramic;
  if (toys(kind)) return M[({ light: "pale", body: "white", mid: "blue", dark: "yellow", deep: "green", soft: "pink" } as Record<string, string>)[tone]];
  if (fun(kind)) return tone === "light" || tone === "soft" ? M.white : tone === "body" ? M.oak : tone === "mid" ? M.dark : M.black;
  return M[({ light: "pale", body: "oak", mid: "walnut", dark: "black", deep: "black", soft: "oak" } as Record<string, string>)[tone]];
}

/* ---------- the same materials, as colors ---------- */

/** The color of each material of the render (stuff.js), and what it looks like up close. */
const LOOKS: Record<string, readonly [string, Finish | null]> = {
  oak: ["#c39a6b", "wood"], walnut: ["#6f4a33", "wood"], pale: ["#d9bd94", "wood"], blackwood: ["#2b2623", "wood"], deck: ["#a9825c", "wood"],
  sofa: ["#d5c8b5", "fabric"], sofaDark: ["#c3b5a1", "fabric"], linen: ["#f1ece2", "fabric"], sheet: ["#f6f3ee", "fabric"], duvet: ["#8d9a90", "fabric"], duvetKid: ["#7fa0b8", "fabric"], boucle: ["#efe8dc", "boucle"], rust: ["#b06a45", "fabric"], sage: ["#6f7c68", "fabric"], navy: ["#3c4a5e", "fabric"], grey: ["#8b8a88", "fabric"],
  leather: ["#5a3521", "leather"], marble: ["#f1eeea", "stone"], front: ["#5c6a5f", null], white: ["#efede8", null], ceramic: ["#f5f4f1", "gloss"], black: ["#17181b", null], glass: ["#0b0d10", "gloss"], pane: ["#dfecee", "glass"],
  steel: ["#c9cbcd", "metal"], chrome: ["#dcdee0", "metal"], brass: ["#c79a56", "metal"], dark: ["#2a2a2d", "metal"], mirror: ["#dfe6ea", "metal"], paint: ["#39475a", "gloss"], rubber: ["#141414", "matte"], stone: ["#9c978e", "matte"], terracotta: ["#b5633f", "matte"],
  leaf: ["#5d7a3f", null], water: ["#2f9db0", "gloss"], soil: ["#5b5142", "matte"], shade: ["#fff2df", null], felt: ["#2f6b4c", "matte"], court: ["#2c5a7d", null], pink: ["#d8a19a", null], blue: ["#7f9fb5", null], yellow: ["#d9b25f", null], green: ["#8aa488", null], red: ["#a94e3f", null], cream: ["#e5dccb", null],
};
/** The pieces the render has a detailed model for (MODELS in scene.js): the colors of its parts, measured on it. The
 * first ones can take other colors; the others are drawn like the rest once somebody gives them one. */
const MODEL: Record<string, Partial<Record<Slot, readonly [string, Finish | null]>>> = {
  tallplant: { pot: ["#a86a47", "matte"] }, plant: { pot: ["#ae6e4a", "matte"] }, padchair: { fabric: ["#2b1d16", "leather"], legs: ["#35261b", "wood"] }, stool: { seat: ["#63442b", "wood"], legs: ["#483425", "wood"] },
  vase: { main: ["#d6d2cd", "gloss"] }, coffee: { top: ["#816a53", "wood"], legs: ["#a17244", "wood"] }, drawers: { body: ["#372112", "wood"], top: ["#331e0e", "wood"], legs: ["#100c07", "wood"], doors: ["#614b2d", "wood"] }, sideboard: { body: ["#382213", "wood"], top: ["#331e0e", "wood"], legs: ["#100c07", "wood"], doors: ["#614b2d", "wood"] },
  roundtable: { top: ["#411c0e", "wood"], legs: ["#31170e", "wood"] }, sidetable: { top: ["#926239", "wood"], legs: ["#8e5e36", "wood"] }, armchair: { fabric: ["#1d1d1b", "leather"], cushions: ["#1d1d1b", "leather"], legs: ["#815e3e", "wood"] },
};
const NAMES = new Proxy({}, { get: (_, name) => name }) as Record<string, string>;
export const materialOf = (kind: string, facts: Facts, i: number, outdoor: boolean) => choose(NAMES, kind, facts, i, outdoor);
const FLOORS: Record<string, readonly [Flooring, string]> = { kitchen: ["tile", "#b7b8b6"], bath: ["tile", "#f2efe9"], laundry: ["tile", "#f2efe9"], garage: ["concrete", "#a9a6a0"], outdoor: ["grass", "#6f8f42"] };
/** How the floor of a room looks: what somebody chose, or else what such a room has in the render. */
export function floorOf(kind: string, paint?: RoomPaint): { made: Flooring; color: string } {
  const [plain, hue] = FLOORS[kind] ?? ["wood", FLOORING_HUE.wood]; const made = paint?.made as Flooring | undefined;
  return { made: made ?? plain, color: paint?.floor ?? (made ? FLOORING_HUE[made] : hue) };
}

/** How a part of a piece looks: the color and the finish somebody chose, or else the ones it is made with. */
export function lookOf(piece: Pick<Piece, "kind" | "p" | "room" | "t">, slot: Slot | null, material: string): { color: string; finish: Finish | null } {
  const rug = piece.kind.endsWith("rug") ? ([slot === "pattern" ? "#8d8172" : piece.kind === "roundrug" ? "#b9a48a" : "#e3d9c8", "boucle"] as const) : null;
  const [color, finish] = rug ?? (slot && MODEL[piece.kind]?.[slot]) ?? LOOKS[material] ?? LOOKS.white;
  const own = slot ? piece.t?.[slot] as Finish | undefined : undefined;
  return { color: colorOf(piece, slot) ?? (own ? FINISH_HUE[own] : undefined) ?? color, finish: own ?? finish };
}

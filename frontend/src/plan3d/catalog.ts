// Everything that can be put in the 3D house, by group, with its size in metres. The shapes themselves are in
// furniture.ts and furniture2.ts.

export type Group = "sofas" | "living" | "kitchen" | "bedroom" | "kids" | "office" | "fun" | "bath" | "laundry" | "decor" | "outside" | "garage" | "other";
export interface Item {
  kind: string; group: Group; w: number; d: number; h: number;
  /** Its height follows its width. */
  grows?: boolean;
  /** The sides that are drawn to any length; the others are stretched. */
  fit?: "w" | "wd";
  /** It stands with its back to a wall. */
  back?: boolean;
  /** How high off the floor it goes, and whether it hangs on the wall there. */
  up?: number; hang?: boolean;
  /** The height of its top, where small things stand. */
  flat?: number;
  /** A small thing: it stands on what is under it. */
  small?: boolean;
}

export const CATALOG: Item[] = [
  // sofas
  { kind: "sofa", group: "sofas", w: 2.2, d: 0.92, h: 0.88, fit: "w", back: true }, { kind: "loveseat", group: "sofas", w: 1.6, d: 0.89, h: 0.86, fit: "w", back: true }, { kind: "corner", group: "sofas", w: 2.6, d: 1.7, h: 0.86, fit: "wd", back: true },
  { kind: "chaise", group: "sofas", w: 2.6, d: 1.6, h: 0.86, fit: "wd", back: true }, { kind: "usofa", group: "sofas", w: 3.2, d: 2, h: 0.86, fit: "wd", back: true }, { kind: "chester", group: "sofas", w: 2.12, d: 0.92, h: 0.83, fit: "w", back: true },
  { kind: "sofabed", group: "sofas", w: 1.9, d: 1.96, h: 0.76, fit: "w", back: true }, { kind: "armchair", group: "sofas", w: 0.9, d: 0.85, h: 0.82 }, { kind: "wing", group: "sofas", w: 0.83, d: 0.84, h: 1.12 },
  { kind: "lounge", group: "sofas", w: 0.84, d: 1.63, h: 1.12 }, { kind: "recliner", group: "sofas", w: 0.94, d: 1.61, h: 1.09 }, { kind: "egg", group: "sofas", w: 0.88, d: 0.82, h: 1.12 },
  { kind: "rocker", group: "sofas", w: 0.59, d: 0.84, h: 1.06 }, { kind: "beanbag", group: "sofas", w: 0.84, d: 0.86, h: 0.77 }, { kind: "divan", group: "sofas", w: 0.74, d: 1.86, h: 0.87 },
  { kind: "bench", group: "sofas", w: 1.2, d: 0.4, h: 0.48, fit: "w" }, { kind: "pouf", group: "sofas", w: 0.55, d: 0.55, h: 0.41 },
  // living
  { kind: "coffee", group: "living", w: 1.1, d: 0.7, h: 0.55, fit: "wd", flat: 0.43 }, { kind: "roundcoffee", group: "living", w: 0.84, d: 0.84, h: 0.51, flat: 0.41 }, { kind: "sidetable", group: "living", w: 0.46, d: 0.46, h: 0.62, flat: 0.53 },
  { kind: "console", group: "living", w: 1.2, d: 0.34, h: 1.23, fit: "w", back: true, flat: 0.85 }, { kind: "sideboard", group: "living", w: 1.72, d: 0.48, h: 0.86, fit: "w", back: true, flat: 0.8 }, { kind: "drawers", group: "living", w: 1.8, d: 0.44, h: 0.96, fit: "w", back: true, flat: 0.68 },
  { kind: "tvpanel", group: "living", w: 2.4, d: 0.41, h: 1.8, fit: "w", back: true }, { kind: "tvwall", group: "living", w: 1.4, d: 0.08, h: 0.78, fit: "w", back: true, up: 0.62, hang: true, grows: true }, { kind: "tvstand", group: "living", w: 1.3, d: 0.48, h: 1.25, fit: "w", back: true },
  { kind: "projscreen", group: "living", w: 2.3, d: 0.09, h: 1.43, fit: "w", back: true, up: 0.5, hang: true, grows: true }, { kind: "soundbar", group: "living", w: 1, d: 0.1, h: 0.07, fit: "w", back: true, small: true }, { kind: "speaker", group: "living", w: 0.26, d: 0.32, h: 1, back: true },
  { kind: "shelf", group: "living", w: 1.5, d: 0.36, h: 1.35, fit: "w", back: true, flat: 1.35 }, { kind: "tallshelf", group: "living", w: 0.9, d: 0.32, h: 1.9, fit: "w", back: true, flat: 1.9 }, { kind: "wallshelf", group: "living", w: 1, d: 0.22, h: 0.27, fit: "w", back: true, up: 1.2, hang: true },
  { kind: "cabinet", group: "living", w: 1, d: 0.42, h: 1.89, fit: "w", back: true, flat: 1.89 }, { kind: "barcart", group: "living", w: 0.72, d: 0.46, h: 1.07, back: true, flat: 0.79 }, { kind: "fireplace", group: "living", w: 1.48, d: 0.51, h: 2, fit: "w", back: true, flat: 1.11 },
  // kitchen
  { kind: "table", group: "kitchen", w: 1.8, d: 0.9, h: 0.9, fit: "wd", flat: 0.77 }, { kind: "roundtable", group: "kitchen", w: 1.1, d: 1.1, h: 0.88, flat: 0.76 }, { kind: "ovaltable", group: "kitchen", w: 2, d: 1, h: 0.86, fit: "wd", flat: 0.76 },
  { kind: "bartable", group: "kitchen", w: 0.66, d: 0.66, h: 1.06, flat: 1.06 }, { kind: "chair", group: "kitchen", w: 0.46, d: 0.46, h: 0.96 }, { kind: "padchair", group: "kitchen", w: 0.54, d: 0.57, h: 0.92 },
  { kind: "stool", group: "kitchen", w: 0.36, d: 0.36, h: 0.68 }, { kind: "barchair", group: "kitchen", w: 0.43, d: 0.43, h: 1.02 }, { kind: "counter", group: "kitchen", w: 2, d: 0.66, h: 1.11, fit: "w", back: true, flat: 0.91 },
  { kind: "basin", group: "kitchen", w: 1, d: 0.66, h: 1.18, fit: "w", back: true, flat: 0.91 }, { kind: "lcounter", group: "kitchen", w: 2.4, d: 1.82, h: 1.16, fit: "wd", back: true, flat: 0.91 }, { kind: "island", group: "kitchen", w: 2, d: 0.9, h: 0.96, fit: "wd", flat: 0.94 },
  { kind: "stove", group: "kitchen", w: 0.62, d: 0.64, h: 0.92, back: true, flat: 0.9 }, { kind: "cooktop", group: "kitchen", w: 0.6, d: 0.5, h: 0.03, small: true }, { kind: "hood", group: "kitchen", w: 0.8, d: 0.51, h: 0.74, fit: "w", back: true, up: 1.35, hang: true },
  { kind: "oventower", group: "kitchen", w: 0.66, d: 0.65, h: 1.95, back: true }, { kind: "uppers", group: "kitchen", w: 2, d: 0.36, h: 0.62, fit: "w", back: true, up: 1.45, hang: true }, { kind: "pantry", group: "kitchen", w: 0.9, d: 0.59, h: 1.95, fit: "w", back: true },
  { kind: "fridge", group: "kitchen", w: 0.84, d: 0.74, h: 1.95, back: true }, { kind: "widefridge", group: "kitchen", w: 0.94, d: 0.75, h: 1.82, back: true }, { kind: "minibar", group: "kitchen", w: 0.5, d: 0.54, h: 0.82, back: true, flat: 0.82 },
  { kind: "dishwasher", group: "kitchen", w: 0.6, d: 0.64, h: 0.84, back: true, flat: 0.84 }, { kind: "microwave", group: "kitchen", w: 0.48, d: 0.38, h: 0.28, back: true, small: true }, { kind: "coffeemaker", group: "kitchen", w: 0.22, d: 0.28, h: 0.35, back: true, small: true },
  { kind: "waterer", group: "kitchen", w: 0.32, d: 0.36, h: 1.32, back: true }, { kind: "bin", group: "kitchen", w: 0.32, d: 0.35, h: 0.56, back: true },
  // bedroom
  { kind: "bed", group: "bedroom", w: 1.8, d: 2.2, h: 0.9, fit: "w", back: true }, { kind: "canopy", group: "bedroom", w: 1.94, d: 2.18, h: 2.01, fit: "w", back: true }, { kind: "lowbed", group: "bedroom", w: 2.3, d: 2.35, h: 0.64, fit: "w", back: true },
  { kind: "single", group: "bedroom", w: 1, d: 2.2, h: 0.8, fit: "w", back: true }, { kind: "nightstand", group: "bedroom", w: 0.5, d: 0.46, h: 0.83, back: true, flat: 0.47 }, { kind: "dresser", group: "bedroom", w: 1.2, d: 0.48, h: 1.08, fit: "w", back: true, flat: 0.9 },
  { kind: "vanity", group: "bedroom", w: 1.1, d: 0.76, h: 1.44, fit: "w", back: true }, { kind: "wardrobe", group: "bedroom", w: 1.6, d: 0.6, h: 1.85, fit: "w", back: true }, { kind: "closet", group: "bedroom", w: 1.8, d: 0.54, h: 1.9, fit: "w", back: true },
  { kind: "slidedoors", group: "bedroom", w: 2, d: 0.67, h: 1.95, fit: "w", back: true }, { kind: "trunk", group: "bedroom", w: 1.13, d: 0.49, h: 0.46, fit: "w", flat: 0.46 }, { kind: "floormirror", group: "bedroom", w: 0.6, d: 0.35, h: 1.66, back: true },
  { kind: "clothesrack", group: "bedroom", w: 1.13, d: 0.44, h: 1.52, fit: "w", back: true },
  // kids
  { kind: "crib", group: "kids", w: 1.35, d: 0.75, h: 0.89, back: true }, { kind: "bunk", group: "kids", w: 1.1, d: 2.2, h: 1.5, back: true }, { kind: "loftbed", group: "kids", w: 1.1, d: 2.26, h: 1.75, fit: "w", back: true },
  { kind: "changing", group: "kids", w: 0.9, d: 0.55, h: 1.02, back: true }, { kind: "toybox", group: "kids", w: 0.8, d: 0.43, h: 0.58, back: true }, { kind: "kidtable", group: "kids", w: 1.34, d: 0.72, h: 0.56, flat: 0.48 },
  { kind: "highchair", group: "kids", w: 0.55, d: 0.63, h: 0.98 }, { kind: "teepee", group: "kids", w: 1.44, d: 1.44, h: 1.63 }, { kind: "cubby", group: "kids", w: 1.1, d: 0.36, h: 0.76, fit: "w", back: true, flat: 0.76 },
  { kind: "horse", group: "kids", w: 0.33, d: 0.92, h: 0.82 }, { kind: "slide", group: "kids", w: 0.44, d: 1.65, h: 1.17 },
  // office
  { kind: "desk", group: "office", w: 1.5, d: 0.82, h: 1.28, fit: "w", back: true, flat: 0.76 }, { kind: "plaindesk", group: "office", w: 1.4, d: 0.6, h: 0.98, fit: "wd", back: true, flat: 0.75 }, { kind: "cornerdesk", group: "office", w: 1.6, d: 1.5, h: 1.2, fit: "wd", back: true, flat: 0.75 },
  { kind: "standdesk", group: "office", w: 1.4, d: 0.7, h: 1.54, fit: "w", back: true, flat: 1.06 }, { kind: "dualdesk", group: "office", w: 1.8, d: 0.76, h: 1.22, fit: "w", back: true, flat: 0.75 }, { kind: "officechair", group: "office", w: 0.56, d: 0.56, h: 1.12 },
  { kind: "gamerchair", group: "office", w: 0.72, d: 0.71, h: 1.31 }, { kind: "laptop", group: "office", w: 0.34, d: 0.3, h: 0.24, small: true }, { kind: "monitor", group: "office", w: 0.6, d: 0.16, h: 0.48, small: true },
  { kind: "pctower", group: "office", w: 0.21, d: 0.45, h: 0.46 }, { kind: "printer", group: "office", w: 0.44, d: 0.46, h: 0.25, small: true }, { kind: "filecab", group: "office", w: 0.44, d: 0.55, h: 1, back: true, flat: 1 },
  { kind: "serverrack", group: "office", w: 0.6, d: 0.62, h: 1.54, back: true, flat: 1.54 }, { kind: "whiteboard", group: "office", w: 1.4, d: 0.08, h: 0.9, fit: "w", back: true, up: 0.85, hang: true },
  // fun
  { kind: "simracing", group: "fun", w: 2.03, d: 1.85, h: 1.36 }, { kind: "gamingdesk", group: "fun", w: 1.6, d: 0.7, h: 1.28, fit: "w", back: true, flat: 0.76 }, { kind: "arcade", group: "fun", w: 0.68, d: 0.71, h: 1.8, back: true },
  { kind: "pooltable", group: "fun", w: 2.4, d: 1.34, h: 0.91, fit: "w" }, { kind: "pingpong", group: "fun", w: 2.74, d: 1.7, h: 0.91 }, { kind: "foosball", group: "fun", w: 1.35, d: 1.2, h: 0.99 },
  { kind: "treadmill", group: "fun", w: 0.75, d: 1.78, h: 1.42 }, { kind: "spinbike", group: "fun", w: 0.5, d: 1.11, h: 1.2 }, { kind: "elliptical", group: "fun", w: 0.56, d: 1.59, h: 1.62 },
  { kind: "weightbench", group: "fun", w: 1.75, d: 1.5, h: 1.25 }, { kind: "dumbbells", group: "fun", w: 1.1, d: 0.46, h: 0.83, fit: "w", back: true }, { kind: "punchbag", group: "fun", w: 0.7, d: 0.9, h: 1.97 },
  { kind: "yogarug", group: "fun", w: 0.92, d: 1.69, h: 0.1 }, { kind: "piano", group: "fun", w: 1.48, d: 1.08, h: 1.17, back: true }, { kind: "grandpiano", group: "fun", w: 1.48, d: 2.03, h: 1.53 },
  { kind: "drums", group: "fun", w: 1.75, d: 1.21, h: 1.13 }, { kind: "guitar", group: "fun", w: 0.38, d: 0.31, h: 1.17 }, { kind: "aquarium", group: "fun", w: 1, d: 0.45, h: 1.08, fit: "w", back: true },
  { kind: "petbed", group: "fun", w: 0.76, d: 0.76, h: 0.18 }, { kind: "cattree", group: "fun", w: 0.57, d: 0.5, h: 1.38 },
  // bath
  { kind: "toilet", group: "bath", w: 0.5, d: 0.75, h: 0.78, back: true }, { kind: "bidet", group: "bath", w: 0.41, d: 0.57, h: 0.51, back: true }, { kind: "sink", group: "bath", w: 0.78, d: 0.5, h: 1.01, back: true },
  { kind: "doublesink", group: "bath", w: 1.52, d: 0.52, h: 1.01, fit: "w", back: true, flat: 0.83 }, { kind: "pedestal", group: "bath", w: 0.54, d: 0.42, h: 0.96, back: true }, { kind: "shower", group: "bath", w: 1, d: 1, h: 1.5, fit: "wd", back: true },
  { kind: "cornershower", group: "bath", w: 0.95, d: 0.95, h: 1.85, fit: "wd", back: true }, { kind: "tub", group: "bath", w: 1.7, d: 0.82, h: 0.76, fit: "w", back: true }, { kind: "freetub", group: "bath", w: 1.7, d: 0.8, h: 0.97, fit: "w" },
  { kind: "mirrorcab", group: "bath", w: 0.8, d: 0.15, h: 0.66, fit: "w", back: true, up: 1.1, hang: true }, { kind: "towelrail", group: "bath", w: 0.51, d: 0.06, h: 1, back: true, up: 0.6, hang: true }, { kind: "hamper", group: "bath", w: 0.46, d: 0.46, h: 0.6, back: true },
  // laundry
  { kind: "washer", group: "laundry", w: 0.64, d: 0.64, h: 0.86, back: true, flat: 0.86 }, { kind: "dryer", group: "laundry", w: 0.62, d: 0.63, h: 0.86, back: true, flat: 0.86 }, { kind: "washtower", group: "laundry", w: 0.62, d: 0.63, h: 1.72, back: true },
  { kind: "tank", group: "laundry", w: 0.62, d: 0.58, h: 1.07, back: true }, { kind: "ironing", group: "laundry", w: 0.36, d: 1.17, h: 1.02 }, { kind: "dryrack", group: "laundry", w: 1.03, d: 0.54, h: 0.93 },
  { kind: "boiler", group: "laundry", w: 0.42, d: 0.29, h: 0.96, back: true, up: 1, hang: true }, { kind: "robot", group: "laundry", w: 0.34, d: 0.53, h: 0.4, back: true },
  // decor
  { kind: "plant", group: "decor", w: 0.5, d: 0.5, h: 1.01 }, { kind: "tallplant", group: "decor", w: 0.8, d: 0.71, h: 1.54 }, { kind: "palm", group: "decor", w: 0.98, d: 0.93, h: 1.24 },
  { kind: "cactus", group: "decor", w: 0.44, d: 0.28, h: 0.82 }, { kind: "flowers", group: "decor", w: 0.24, d: 0.28, h: 0.47, small: true }, { kind: "vase", group: "decor", w: 0.18, d: 0.18, h: 0.27, small: true },
  { kind: "books", group: "decor", w: 0.26, d: 0.19, h: 0.1, small: true }, { kind: "tablelamp", group: "decor", w: 0.28, d: 0.28, h: 0.42, small: true }, { kind: "floorlamp", group: "decor", w: 0.4, d: 0.4, h: 1.5 },
  { kind: "arclamp", group: "decor", w: 1.39, d: 0.4, h: 1.73 }, { kind: "pendant", group: "decor", w: 0.34, d: 0.34, h: 0.67, up: 1.35 }, { kind: "chandelier", group: "decor", w: 0.7, d: 0.62, h: 0.64, up: 1.4 },
  { kind: "picture", group: "decor", w: 0.8, d: 0.04, h: 0.56, fit: "w", back: true, up: 1.15, hang: true, grows: true }, { kind: "gallery", group: "decor", w: 1.23, d: 0.03, h: 0.66, fit: "w", back: true, up: 1, hang: true }, { kind: "wallmirror", group: "decor", w: 0.76, d: 0.04, h: 0.76, back: true, up: 1, hang: true },
  { kind: "clock", group: "decor", w: 0.36, d: 0.05, h: 0.36, back: true, up: 1.5, hang: true }, { kind: "sculpture", group: "decor", w: 0.34, d: 0.3, h: 1.11 }, { kind: "drape", group: "decor", w: 1.78, d: 0.08, h: 1.99, fit: "w", back: true },
  { kind: "divider", group: "decor", w: 1.48, d: 0.23, h: 1.64, fit: "w" }, { kind: "coatrack", group: "decor", w: 0.47, d: 0.39, h: 1.69 }, { kind: "rug", group: "decor", w: 2.6, d: 1.9, h: 0.02, fit: "wd" },
  { kind: "roundrug", group: "decor", w: 1.8, d: 1.8, h: 0.03 }, { kind: "longrug", group: "decor", w: 0.7, d: 2.49, h: 0.02, fit: "wd" },
  // outside
  { kind: "tree", group: "outside", w: 1.1, d: 1.1, h: 1.73 }, { kind: "pine", group: "outside", w: 1.1, d: 1.1, h: 1.75 }, { kind: "bush", group: "outside", w: 0.88, d: 0.89, h: 0.76 },
  { kind: "hedge", group: "outside", w: 1.6, d: 0.48, h: 0.96, fit: "w" }, { kind: "planter", group: "outside", w: 1.2, d: 0.4, h: 0.68, fit: "w" }, { kind: "parasol", group: "outside", w: 2.5, d: 2.5, h: 2.17, flat: 0.72 },
  { kind: "lounger", group: "outside", w: 0.66, d: 1.94, h: 0.82 }, { kind: "hammock", group: "outside", w: 2.76, d: 0.8, h: 1.17 }, { kind: "swing", group: "outside", w: 2, d: 1.06, h: 1.85 },
  { kind: "gardenbench", group: "outside", w: 1.4, d: 0.54, h: 0.87, fit: "w" }, { kind: "grill", group: "outside", w: 1.38, d: 0.57, h: 1.12 }, { kind: "barbecue", group: "outside", w: 1.56, d: 0.76, h: 2.17, fit: "w", back: true },
  { kind: "pool", group: "outside", w: 4, d: 2.4, h: 0.52, fit: "wd" }, { kind: "hottub", group: "outside", w: 1.96, d: 1.96, h: 0.83 }, { kind: "firepit", group: "outside", w: 1, d: 1, h: 0.67 },
  { kind: "trampoline", group: "outside", w: 2.4, d: 2.4, h: 1.91 }, { kind: "pergola", group: "outside", w: 3, d: 2.6, h: 2.12, fit: "wd" }, { kind: "doghouse", group: "outside", w: 1, d: 0.98, h: 0.9 },
  // garage
  { kind: "car", group: "garage", w: 1.9, d: 4.2, h: 1.21 }, { kind: "suv", group: "garage", w: 1.9, d: 4.31, h: 1.57 }, { kind: "motorbike", group: "garage", w: 0.68, d: 1.94, h: 1 },
  { kind: "bicycle", group: "garage", w: 0.52, d: 1.7, h: 0.95 }, { kind: "charger", group: "garage", w: 0.28, d: 0.19, h: 0.42, back: true, up: 0.95, hang: true }, { kind: "workbench", group: "garage", w: 1.6, d: 0.61, h: 1.61, fit: "w", back: true, flat: 0.91 },
  // other
  { kind: "aircon", group: "other", w: 0.95, d: 0.22, h: 0.28, back: true, up: 1.42, hang: true }, { kind: "acportable", group: "other", w: 0.42, d: 0.52, h: 0.96, back: true }, { kind: "condenser", group: "other", w: 0.8, d: 0.34, h: 0.64, back: true },
  { kind: "fan", group: "other", w: 0.46, d: 0.38, h: 1.41 }, { kind: "ceilingfan", group: "other", w: 1.2, d: 1.2, h: 0.38, up: 1.6 }, { kind: "radiator", group: "other", w: 1, d: 0.1, h: 0.66, fit: "w", back: true },
  { kind: "stairs", group: "other", w: 0.95, d: 2.6, h: 1.5, fit: "wd" }, { kind: "spiral", group: "other", w: 1.41, d: 1.41, h: 2.43 }, { kind: "column", group: "other", w: 0.3, d: 0.3, h: 2.04, fit: "wd" },
  { kind: "roundcolumn", group: "other", w: 0.42, d: 0.42, h: 2.04 }, { kind: "halfwall", group: "other", w: 1.24, d: 0.2, h: 1, fit: "w", flat: 1 }, { kind: "railing", group: "other", w: 1.4, d: 0.06, h: 0.98, fit: "w" },
  { kind: "watertank", group: "other", w: 1.2, d: 1.2, h: 1.04 }, { kind: "block", group: "other", w: 0.8, d: 0.6, h: 0.79, fit: "wd", flat: 0.79 },
];
const BY_KIND = new Map(CATALOG.map((item) => [item.kind, item]));
export const itemOf = (kind: string): Item => BY_KIND.get(kind) ?? { kind, group: "living", w: 1, d: 1, h: 1 };
/** The height a piece is drawn with at a width. */
export const highOf = ({ grows, h, w }: Item, wide?: number) => (grows ? (h * (wide ?? w)) / w : h);
export const GROUPS: Group[] = ["sofas", "living", "kitchen", "bedroom", "kids", "office", "fun", "bath", "laundry", "decor", "outside", "garage", "other"];

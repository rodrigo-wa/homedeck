export type PetName = "waffle" | "mochi" | "pesto" | "nook" | "deck" | "phon";
export type PetMood = "idle" | "garage" | "door" | "lock" | "danger" | "happy" | "laundry" | "arrive" | "rain" | "cold" | "night"
  | "light" | "window" | "fan" | "calendar" | "remind" | "todo" | "battery" | "bin" | "plant" | "car" | "robot" | "sun" | "party" | "bed";
export class PetScene {
  constructor(canvas: HTMLCanvasElement, name: PetName);
  /** How sharp it draws: the most pixels for each one of the page. */
  sharp?: number;
  pointer: [number, number];
  /** Seconds of petting left. */
  stroke: number;
  choose(name: PetName): void;
  set(mood: PetMood): void;
  close(): void;
  still(): void;
  shot(name: PetName, side: number): string;
  size(w: number, h: number, view?: { at?: number; tall?: number; wide?: number }): void;
  head(): [number, number];
  touches(x: number, y: number): boolean;
  step(dt: number, draw?: boolean): void;
  dispose(): void;
}

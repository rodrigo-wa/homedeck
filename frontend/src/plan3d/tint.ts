// The colors of the 3D plan layout. It was drawn in lilac; with any other background of Settings (or of this
// device) every one of its colors turns to that background's hue, keeping its own lightness, so what could be
// read in lilac can be read in all of them. The color space is OKLCH, where equal lightness looks equal.

/** The colors of theme-plan3d.ts, as drawn. --pg… are the page around the stage, --q… the surfaces. */
const DRAWN: Record<string, string> = {
  "--pg0": "#ee9fd6",
  "--pg1": "#f6d9cf",
  "--pg2": "#8256e6",
  "--pg3": "#a596fa",
  "--pg4": "#cfcdfc",
  "--pg5": "#c3b4f5",
  "--q6": "#3c3570",
  "--q7": "#2c275a",
  "--q8": "#0a0819",
  "--q9": "#151130",
  "--q10": "#2b2659",
  "--q11": "#2c2763",
  "--q12": "#3a3378",
  "--q13": "#5a52a8",
  "--q14": "#6f66be",
  "--q15": "#5d59a8",
  "--q16": "#4a4590",
  "--q17": "#37316f",
  "--q18": "#a9a0ff",
  "--q19": "#5d55a0",
  "--q20": "#5a4f9e",
  "--q21": "#453c86",
  "--q22": "#e4e0f6",
  "--q23": "#bfb8e2",
  "--q24": "#28146e",
  "--q25": "#100c2a",
  "--q26": "#8c82e6",
  "--q27": "#a096ff",
  "--q28": "#7a6cc4",
  "--q29": "#3e367c",
  "--q30": "#5a50a0",
  "--q31": "#140a3c",
  "--q32": "#968cf0",
  "--q33": "#5a5096",
  "--q34": "#3a3278",
  "--q35": "#6c62c8",
  "--q36": "#140c3c",
  "--q37": "#544a9c",
  "--q38": "#463e8a",
  "--q39": "#7868b4",
  "--q40": "#190c46",
  "--q41": "#221c54",
  "--q42": "#2c2564",
  "--q43": "#0a0528",
  "--q44": "#8c82f0",
  "--q45": "#28215c",
  "--q46": "#383176",
  "--q47": "#2e2868",
  "--q48": "#bebaff",
  "--q49": "#1e184e",
  "--q50": "#16113e",
  "--q51": "#786ed7",
  "--q52": "#7d72e1",
  "--q53": "#302968",
  "--q54": "#4e438c",
};

type Lab = [number, number, number];
const channel = (v: number) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
const back = (v: number) => (v <= 0.0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - 0.055);

function toLab(hex: string): Lab {
  const [r, g, b] = [1, 3, 5].map((i) => channel(Number.parseInt(hex.slice(i, i + 2), 16) / 255));
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s];
}

function fromLch(light: number, chroma: number, hue: number): [number, number, number] {
  // A color the screen can't show loses saturation until it can.
  for (let c = chroma; ; c *= 0.92) {
    const a = c * Math.cos(hue); const b = c * Math.sin(hue);
    const l = (light + 0.3963377774 * a + 0.2158037573 * b) ** 3; const m = (light - 0.1055613458 * a - 0.0638541728 * b) ** 3; const s = (light - 0.0894841775 * a - 1.291485548 * b) ** 3;
    const rgb = [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s];
    if (c < 0.002 || rgb.every((v) => v > -0.0005 && v < 1.0005)) return rgb.map((v) => Math.round(Math.min(1, Math.max(0, back(Math.max(0, v)))) * 255)) as [number, number, number];
  }
}

const LILAC = 4.96; // The hue everything was drawn around, in radians.
const turnBetween = (from: number, to: number) => Math.atan2(Math.sin(to - from), Math.cos(to - from));

export interface PlanTint {
  /** Changes only when the colors do. */
  key: string;
  /** The variables of the layout. */
  vars: Record<string, string>;
  /** A color of the house, as drawn, in this background. */
  hex: (drawn: string) => string;
}

/** A step of the way from one tint to another, for the change to flow instead of jumping. */
export function betweenTints(from: PlanTint, to: PlanTint, at: number): PlanTint {
  const mix = (a: number[], b: number[]) => a.map((v, i) => Math.round(v + (b[i] - v) * at));
  const parts = (hex: string) => [1, 3, 5].map((i) => Number.parseInt(hex.slice(i, i + 2), 16));
  return {
    key: to.key,
    vars: Object.fromEntries(Object.keys(to.vars).map((name) => [name, mix(from.vars[name].split(",").map(Number), to.vars[name].split(",").map(Number)).join(",")])),
    hex: (drawn) => `#${mix(parts(from.hex(drawn)), parts(to.hex(drawn))).map((v) => v.toString(16).padStart(2, "0")).join("")}`,
  };
}

/** The tint for a background's palette (DynamicShell); `drawn` keeps the lilac as it is. */
export function planTint(palette: readonly string[], drawn: boolean): PlanTint {
  const [one, two, three] = palette.map(toLab);
  const a = one[1] * 0.5 + two[1] * 0.25 + three[1] * 0.25; const b = one[2] * 0.5 + two[2] * 0.25 + three[2] * 0.25;
  // In steps, so a lamp being dimmed doesn't paint the whole house again at every percent.
  const hue = Math.round((Math.atan2(b, a) * 180) / Math.PI / 4) * 4;
  const strength = drawn ? 1 : Math.round(Math.min(1, Math.hypot(a, b) / 0.085) * 20) / 20;
  // A dark background keeps the page around the stage darker too.
  const page = drawn ? 1 : Math.round(Math.min(1, 0.5 + three[0] * 0.58) * 25) / 25;
  const turn = (color: string, dim: number): [number, number, number] => {
    if (drawn) return [1, 3, 5].map((i) => Number.parseInt(color.slice(i, i + 2), 16)) as [number, number, number];
    const [l, x, y] = toLab(color);
    // The pinks and peaches of the page stay neighbours of the main color, as they are of the lilac.
    const off = Math.max(-0.6, Math.min(0.6, turnBetween(LILAC, Math.atan2(y, x)) * 0.5));
    return fromLch(l * dim, Math.hypot(x, y) * strength, (hue * Math.PI) / 180 + off);
  };
  return {
    key: drawn ? "lilac" : `${hue}/${strength}/${page}`,
    vars: Object.fromEntries(Object.entries(DRAWN).map(([name, color]) => [name, turn(color, name.startsWith("--pg") ? page : 1).join(",")])),
    hex: (color) => `#${turn(color, 1).map((v) => v.toString(16).padStart(2, "0")).join("")}`,
  };
}

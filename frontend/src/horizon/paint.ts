import type { SkyWeather } from "../sky";

// The landscape behind the Horizon layout: hills under the sky of this moment, and the frosted glass of the cards.
// The glass is a small blurred copy of the landscape made once for each sky, darkened where it is too bright for white
// text, that every card shows at its own place. Nothing is blurred while the panel is used, so tablets keep up.

/** A sky, all in numbers, so one can turn into another. */
export interface Scene {
  /** Height of the sun, in degrees over the horizon. */
  sun: number;
  /** 0 east to 1 west. */
  x: number;
  /** 1 in the morning, 0 in the evening: the colors of a sunrise are not those of a sunset. */
  dawn: number;
  /** How much the clouds cover, 0 to 1. */
  cover: number;
  /** 1 with a storm. */
  storm: number;
  /** 1 with snow on the ground. */
  snow: number;
}

export type Rgb = [number, number, number];
interface Look { sun: number; top: Rgb; mid: Rgb; low: Rgb; far: Rgb; near: Rgb; tint: Rgb; glow: Rgb; stars: number }

export const rgb = (hex: string): Rgb => [1, 3, 5].map((at) => Number.parseInt(hex.slice(at, at + 2), 16)) as Rgb;
const look = (sun: number, [top, mid, low, far, near, tint, glow]: string[], stars = 0): Look => ({ sun, top: rgb(top), mid: rgb(mid), low: rgb(low), far: rgb(far), near: rgb(near), tint: rgb(tint), glow: rgb(glow), stars });
/** The colors of the day by the height of the sun, from deep night to noon. */
const EVENING = [
  look(-16, ["#0a1124", "#17223f", "#34466d", "#2d3d60", "#080d1a", "#17233f", "#c9d6f5"], 1),
  look(-6, ["#1b2a4c", "#55608a", "#cf9184", "#59668a", "#111a2f", "#26345a", "#f3b193"], 0.45),
  look(1, ["#4c6484", "#c99f8f", "#f6c795", "#8a8ea4", "#22304a", "#3f4c6c", "#ffd9a0"]),
  look(8, ["#57738f", "#cdb8a8", "#f3dcc0", "#8fa2b4", "#293a52", "#41566f", "#fff0d4"]),
  look(26, ["#4a7aa3", "#93b6cf", "#dfe7e2", "#93b0c0", "#274a56", "#35617f", "#fff7e2"]),
];
const MORNING = [
  EVENING[0],
  look(-6, ["#1d2c50", "#6a6796", "#d99b9b", "#626d95", "#131d34", "#2a3862", "#f5b8ae"], 0.45),
  look(1, ["#54698f", "#d3a9ab", "#f8d3b4", "#929ab4", "#263652", "#465476", "#ffe0c0"]),
  look(8, ["#58799a", "#c5bdc2", "#f2e0d0", "#93a9bd", "#294057", "#416079", "#fff3e0"]),
  EVENING[4],
];
const GREY: Look = look(0, ["#5a6470", "#8d97a1", "#b9bfc3", "#87929c", "#28323c", "#46525e", "#eef1f4"]);

const clamp = (value: number, low = 0, high = 1) => Math.min(high, Math.max(low, value));
const lerp = (a: number, b: number, at: number) => a + (b - a) * at;
const mix = (a: Rgb, b: Rgb, at: number): Rgb => [lerp(a[0], b[0], at), lerp(a[1], b[1], at), lerp(a[2], b[2], at)];
const css = (color: Rgb, alpha = 1) => `rgba(${color.map(Math.round).join()},${alpha.toFixed(3)})`;
const COLORS = ["top", "mid", "low", "far", "near", "tint", "glow"] as const;
const blend = (a: Look, b: Look, at: number): Look => ({ ...a, sun: lerp(a.sun, b.sun, at), stars: lerp(a.stars, b.stars, at), ...Object.fromEntries(COLORS.map((key) => [key, mix(a[key], b[key], at)])) });

function lookAt(list: Look[], sun: number): Look {
  const next = list.findIndex((item) => item.sun >= sun);
  if (next === 0) return list[0];
  if (next < 0) return list[list.length - 1];
  return blend(list[next - 1], list[next], (sun - list[next - 1].sun) / (list[next].sun - list[next - 1].sun));
}

function colorsOf(scene: Scene): Look {
  const clear = blend(lookAt(EVENING, scene.sun), lookAt(MORNING, scene.sun), scene.dawn);
  // Clouds take the color away and keep the hour: a grey night is still dark.
  const light = clamp((scene.sun + 14) / 22, 0.13, 1) * (1 - scene.storm * 0.34);
  const dull = Object.fromEntries(COLORS.map((key) => [key, GREY[key].map((value) => value * light) as Rgb])) as unknown as Look;
  const grey = blend(clear, { ...dull, sun: scene.sun, stars: 0 }, clamp(scene.cover * 1.25 - 0.25) * 0.78);
  return { ...grey, stars: clear.stars * (1 - scene.cover), far: mix(grey.far, mix(grey.low, [255, 255, 255], 0.25), scene.snow * 0.55), near: mix(grey.near, mix(grey.mid, grey.low, 0.4), scene.snow * 0.3) };
}

export const blendScene = (a: Scene, b: Scene, at: number): Scene => Object.fromEntries((Object.keys(a) as Array<keyof Scene>).map((key) => [key, lerp(a[key], b[key], at)])) as unknown as Scene;
export const sceneGap = (a: Scene, b: Scene) => Math.max(Math.abs(a.sun - b.sun) / 60, ...(["x", "dawn", "cover", "storm", "snow"] as const).map((key) => Math.abs(a[key] - b[key])));

const COVER: Record<SkyWeather, number> = { clear: 0.12, partly: 0.42, cloudy: 0.86, rain: 0.95, storm: 1, snow: 0.8, fog: 0.8 };
export const coverOf = (weather: SkyWeather) => COVER[weather];

/* ---------- shapes ---------- */

/** The same scatter on every screen and every visit. */
const dice = (seed: number) => { const value = Math.sin(seed * 127.1 + 11.7) * 43758.5453; return value - Math.floor(value); };
const smooth = (x: number, seed: number) => { const at = Math.floor(x); const part = x - at; const ease = part * part * (3 - 2 * part); return lerp(dice(at + seed * 57), dice(at + 1 + seed * 57), ease); };
const RIDGES = 6;

/** The line of a ridge, from the top of the first screen, in heights of the screen. */
function ridgeAt(index: number, x: number): number {
  const base = index < RIDGES ? 0.415 + index * 0.088 : 0.415 + (RIDGES - 1) * 0.088 + (index - RIDGES + 1) * 0.3;
  // The far ones are mountains, the near ones soft hills.
  const far = clamp(1 - index / 3.2);
  const wide = (smooth(x * (1.55 + index * 0.1) + index * 3.7, index + 1) - 0.5) * lerp(0.13, 0.2, far);
  const peaks = (Math.hypot(smooth(x * 4.6 + index * 5.1, index + 21) - 0.5, 0.09) - 0.27) * -0.13 * far;
  const rough = (smooth(x * 17, index + 41) - 0.5) * 0.014 * far + (smooth(x * 6, index + 61) - 0.5) * 0.025 * (1 - far);
  return base + wide + peaks + rough;
}

export interface Size { width: number; /** One screen. */ view: number; /** The whole page. */ height: number }

/** Where the sun (or the moon) stands: clear of the clock and of the buttons. */
export function lampAt(scene: Scene, { height: _height, view, width }: Size) {
  const upright = width < view;
  const day = scene.sun > -5;
  const across = day ? clamp(scene.x) : 0.7;
  // Low, it may stand anywhere on the horizon; high, between the clock and the buttons.
  const high = day ? clamp((scene.sun + 3) / 19) ** 0.72 : 1;
  const x = upright ? lerp(lerp(0.3, 0.94, across), lerp(0.78, 0.92, across), high) : lerp(lerp(0.12, 0.9, across), lerp(0.375, 0.455, across), high);
  const top = upright ? 0.05 : 0.066;
  return { day, x: x * width, y: lerp(0.43, top, high) * view, size: Math.min(view * 0.047, width * 0.062) };
}

function paintSky(c: CanvasRenderingContext2D, scene: Scene, colors: Look, size: Size) {
  const { view, width } = size;
  const sky = c.createLinearGradient(0, 0, 0, view * 0.62);
  sky.addColorStop(0, css(colors.top)); sky.addColorStop(0.17, css(mix(colors.top, colors.mid, 0.14))); sky.addColorStop(0.58, css(colors.mid)); sky.addColorStop(0.88, css(colors.low));
  c.fillStyle = sky; c.fillRect(0, 0, width, view);
  if (colors.stars > 0.02) {
    for (let index = 0; index < 150; index++) {
      const y = dice(index + 300) ** 1.5 * 0.46;
      c.globalAlpha = colors.stars * (0.25 + 0.75 * dice(index + 900)) * clamp(1.2 - y * 2.4);
      c.fillStyle = "#fff"; c.beginPath(); c.arc(dice(index + 1) * width, y * view, (dice(index + 600) ** 4 * 1.1 + 0.55) * (view / 800) ** 0.5, 0, 7); c.fill();
    }
    c.globalAlpha = 1;
  }
  const lamp = lampAt(scene, size);
  const seen = 1 - clamp((scene.cover - 0.45) * 3);
  const halo = c.createRadialGradient(lamp.x, lamp.y, 0, lamp.x, lamp.y, view * (lamp.day ? 0.62 : 0.4));
  const strength = (lamp.day ? lerp(0.62, 0.34, clamp(scene.sun / 26)) : 0.2) * lerp(0.3, 1, seen);
  halo.addColorStop(0, css(colors.glow, strength)); halo.addColorStop(0.16, css(colors.glow, strength * 0.5)); halo.addColorStop(0.45, css(colors.glow, strength * 0.15)); halo.addColorStop(1, css(colors.glow, 0));
  c.fillStyle = halo; c.fillRect(0, 0, width, view);
  // A little shade at the top, for the clock and the date on a bright sky.
  const shade = c.createLinearGradient(0, 0, 0, view * 0.24);
  shade.addColorStop(0, "rgba(8,24,48,.26)"); shade.addColorStop(0.45, "rgba(8,24,48,.16)"); shade.addColorStop(1, "rgba(8,24,48,0)");
  c.fillStyle = shade; c.fillRect(0, 0, width, view * 0.24);
  if (seen <= 0.02) return;
  c.globalAlpha = seen;
  if (lamp.day) { c.fillStyle = css(mix(colors.glow, [255, 255, 255], 0.3)); c.beginPath(); c.arc(lamp.x, lamp.y, lamp.size, 0, 7); c.fill(); }
  else {
    // The moon as it is tonight. It comes out as the dusk ends.
    c.globalAlpha = seen * clamp((-4 - scene.sun) / 6);
    const age = (((Date.now() - Date.UTC(2000, 0, 6, 18, 14)) / 864e5) % 29.530588) / 29.530588;
    const r = lamp.size * 0.72; const waxing = age < 0.5; const bulge = Math.cos(age * 2 * Math.PI);
    c.fillStyle = "rgba(226,234,255,.13)"; c.beginPath(); c.arc(lamp.x, lamp.y, r, 0, 7); c.fill();
    c.save(); c.translate(lamp.x, lamp.y); c.rotate(-0.35); if (!waxing) c.scale(-1, 1);
    c.fillStyle = "#eef2ff"; c.beginPath(); c.arc(0, 0, r, -Math.PI / 2, Math.PI / 2); c.ellipse(0, 0, Math.abs(bulge) * r, r, 0, Math.PI / 2, -Math.PI / 2, bulge > 0); c.fill(); c.restore();
  }
  c.globalAlpha = 1;
}

/** Long thin clouds, more of them and lower as the sky closes. */
function paintClouds(c: CanvasRenderingContext2D, scene: Scene, colors: Look, { view, width }: Size) {
  const count = Math.round(4 + scene.cover * 22);
  const body = mix(mix(colors.low, [255, 255, 255], scene.sun > -4 ? 0.45 : 0.08), colors.top, clamp(scene.cover - 0.5) * 0.75);
  for (let index = 0; index < count; index++) {
    const x = dice(index + 71) * width; const y = lerp(0.03, 0.4, dice(index + 171)) * view;
    const long = lerp(0.16, 0.46, dice(index + 271)) * Math.max(view, width * 0.6) * (1 + scene.cover * 0.5); const thick = long * lerp(0.05, 0.12, dice(index + 371)) * (1 + scene.cover * 0.9);
    c.save(); c.translate(x, y); c.scale(1, thick / long);
    const puff = c.createRadialGradient(0, 0, 0, 0, 0, long);
    const alpha = lerp(0.2, 0.34, scene.cover) * lerp(0.6, 1, dice(index + 471)) * (scene.sun > -4 ? 1 : 0.5);
    puff.addColorStop(0, css(body, alpha)); puff.addColorStop(0.5, css(body, alpha * 0.45)); puff.addColorStop(1, css(body, 0));
    c.fillStyle = puff; c.beginPath(); c.arc(0, 0, long, 0, 7); c.fill(); c.restore();
  }
}

/** The lines of the hills, kept: only their colors change with the hour. */
const lines = new Map<string, Array<[number, number]>>();
function lineOf(index: number, width: number, view: number, step: number) {
  const key = `${index},${width},${view},${step}`; let points = lines.get(key);
  if (!points) {
    if (lines.size > 80) lines.clear();
    points = []; for (let x = 0; x <= width + step; x += step) points.push([x, ridgeAt(index, x / view) * view]);
    lines.set(key, points);
  }
  return points;
}

function paintHills(c: CanvasRenderingContext2D, scene: Scene, colors: Look, size: Size, fine: boolean) {
  const { height, view, width } = size;
  const lamp = lampAt(scene, size);
  const step = Math.max(2, width / (fine ? 420 : 90));
  const mist = mix(colors.low, colors.far, 0.45);
  const last = RIDGES + Math.max(0, Math.ceil((height / view - 0.95) / 0.3));
  for (let index = 0; index < last; index++) {
    const depth = clamp(index / (RIDGES - 1)) ** 0.85;
    const color = mix(colors.far, colors.near, depth);
    const points = lineOf(index, width, view, step);
    const line = () => { c.beginPath(); points.forEach(([x, y], at) => (at ? c.lineTo(x, y) : c.moveTo(x, y))); };
    const top = Math.min(...points.map((point) => point[1])); const deep = view * (index < RIDGES - 1 ? 0.2 : 0.55);
    const body = c.createLinearGradient(0, top, 0, top + deep);
    body.addColorStop(0, css(color)); body.addColorStop(1, css(index < RIDGES - 1 ? mix(mix(color, mix(colors.far, colors.near, clamp((index + 1) / (RIDGES - 1)) ** 0.85), 0.55), mist, 0.34 * (1 - depth) + 0.05) : mix(color, [0, 0, 0], 0.16)));
    line(); c.lineTo(width + step, height); c.lineTo(0, height); c.closePath(); c.fillStyle = body; c.fill();
    // Pines on a hill halfway.
    if (fine && (index === 3 || index === 4)) {
      c.fillStyle = css(mix(color, colors.near, 0.35)); c.beginPath();
      const every = view * 0.0085;
      for (let at = 0; at * every < width; at++) {
        const x = (at + dice(at + index * 311) * 0.8) * every;
        if (smooth(x / view * 3.1, index + 81) < 0.62) continue;
        const tall = view * lerp(0.007, 0.021, dice(at + index * 733)) * (index === 4 ? 1.35 : 1); const half = tall * 0.19; const y = ridgeAt(index, x / view) * view + tall * 0.12;
        c.moveTo(x, y - tall); c.lineTo(x + half, y); c.lineTo(x - half, y); c.closePath();
      }
      c.fill();
    }
    // Light along the crest, stronger under the sun.
    if (fine && index < RIDGES - 1) {
      const rim = c.createRadialGradient(lamp.x, top, 0, lamp.x, top, view * 0.75); const strength = (lamp.day ? 0.5 : 0.16) * (1 - scene.cover * 0.8) * (1 - depth * 0.65);
      rim.addColorStop(0, css(colors.glow, strength)); rim.addColorStop(1, css(colors.glow, 0));
      c.save(); line(); c.strokeStyle = rim; c.lineWidth = Math.max(1, view / 620); c.stroke(); c.restore();
    }
  }
}

/* ---------- the glass ---------- */

const LINEAR = new Float32Array(256).map((_, value) => { const part = value / 255; return part <= 0.04045 ? part / 12.92 : ((part + 0.055) / 1.055) ** 2.4; });
const srgb = (value: number) => 255 * (value <= 0.0031308 ? value * 12.92 : 1.055 * clamp(value) ** (1 / 2.4) - 0.055);
/** The brightest the glass gets: white text over it stays readable. */
const BRIGHTEST = 0.145;

function soften(data: Float32Array, width: number, height: number, radius: number) {
  const copy = new Float32Array(data.length);
  const pass = (from: Float32Array, to: Float32Array, lines: number, length: number, line: number, next: number) => {
    const size = radius * 2 + 1;
    for (let row = 0; row < lines; row++) for (let channel = 0; channel < 3; channel++) {
      const at = (index: number) => from[(row * line + clamp(index, 0, length - 1) * next) * 3 + channel];
      let sum = 0;
      for (let index = -radius; index <= radius; index++) sum += at(index);
      for (let index = 0; index < length; index++) { to[(row * line + index * next) * 3 + channel] = sum / size; sum += at(index + radius + 1) - at(index - radius); }
    }
  };
  for (let round = 0; round < 3; round++) { pass(data, copy, height, width, width, 1); pass(copy, data, width, height, 1, width); }
}

const small = { sheet: null as HTMLCanvasElement | null };

export interface Glass { dark: string; lit: string }

function makeGlass(scene: Scene, colors: Look, size: Size, paneColor: Rgb): Glass | undefined {
  const scale = 190 / Math.max(size.width, size.view); const width = Math.max(24, Math.round(size.width * scale)); const height = Math.max(24, Math.min(900, Math.round(size.height * scale)));
  const sheet = (small.sheet ??= document.createElement("canvas")); sheet.width = width; sheet.height = height;
  const c = sheet.getContext("2d", { willReadFrequently: true });
  if (!c) return undefined;
  c.setTransform(width / size.width, 0, 0, height / size.height, 0, 0);
  paintSky(c, scene, colors, size); paintClouds(c, scene, colors, size); paintHills(c, scene, colors, size, false);
  const image = c.getImageData(0, 0, width, height); const { data } = image;
  const light = new Float32Array(width * height * 3);
  for (let at = 0, to = 0; at < data.length; at += 4) { light[to++] = LINEAR[data[at]]; light[to++] = LINEAR[data[at + 1]]; light[to++] = LINEAR[data[at + 2]]; }
  soften(light, width, height, Math.max(2, Math.round(size.view * scale * 0.028)));
  const tint = colors.tint.map((value) => LINEAR[Math.round(value)]); const tintLight = tint[0] * 0.2126 + tint[1] * 0.7152 + tint[2] * 0.0722;
  // At night the glass is lighter than what is behind it; by day it is deeper.
  const lift = lerp(0.95, 0.2, clamp((scene.sun + 10) / 14));
  const lit = c.createImageData(width, height); const share = lerp(0.9, 0.79, clamp((scene.sun + 10) / 14));
  for (let at = 0, from = 0; at < data.length; at += 4, from += 3) {
    // A little noise hides the steps between so few colors.
    const grain = (dice(at * 0.37) - 0.5) * 1.6;
    // A lit pane: the same view through a sheet of light.
    for (let channel = 0; channel < 3; channel++) lit.data[at + channel] = lerp(110 + srgb(light[from + channel]) * 0.57, paneColor[channel], share) + grain;
    lit.data[at + 3] = 255;
    let r = light[from] + tint[0] * lift; let g = light[from + 1] + tint[1] * lift; let b = light[from + 2] + tint[2] * lift;
    const now = r * 0.2126 + g * 0.7152 + b * 0.0722;
    // More color, then as bright as white text allows: the brighter it was, the more of the hour's own tint it takes.
    r = Math.max(0, now + (r - now) * 1.25); g = Math.max(0, now + (g - now) * 1.25); b = Math.max(0, now + (b - now) * 1.25);
    const wanted = BRIGHTEST * (1 - Math.exp(-now / BRIGHTEST)); const less = wanted / now; const part = (1 - less) * 0.62; const deep = wanted / tintLight;
    data[at] = srgb(lerp(r * less, tint[0] * deep, part)) + grain; data[at + 1] = srgb(lerp(g * less, tint[1] * deep, part)) + grain; data[at + 2] = srgb(lerp(b * less, tint[2] * deep, part)) + grain; data[at + 3] = 255;
  }
  c.setTransform(1, 0, 0, 1, 0, 0); c.putImageData(image, 0, 0); const dark = sheet.toDataURL();
  c.putImageData(lit, 0, 0);
  return { dark, lit: sheet.toDataURL() };
}

/* ---------- all of it ---------- */

function sheetFor(canvas: HTMLCanvasElement, width: number, height: number, density: number) {
  const w = Math.max(1, Math.round(width * density)); const h = Math.max(1, Math.round(height * density));
  if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
  const c = canvas.getContext("2d");
  if (c) { c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, w, h); c.setTransform(w / width, 0, 0, h / height, 0, 0); }
  return c;
}

export interface Sheets { sky: HTMLCanvasElement; clouds: HTMLCanvasElement; hills: HTMLCanvasElement }

/** Paints the landscape, less finely while it is moving; with glass, also returns the picture the cards show. */
export function paintLandscape(sheets: Sheets, scene: Scene, size: Size, glass: boolean, pane: Rgb, moving = false): { glass?: Glass; tint: string; stars: number } {
  const colors = colorsOf(scene);
  const sharp = Math.min(window.devicePixelRatio || 1, moving ? 0.9 : 1.6);
  const sky = sheetFor(sheets.sky, size.width, size.view, sharp); if (sky) paintSky(sky, scene, colors, size);
  const clouds = sheetFor(sheets.clouds, size.width, size.view, 0.25); if (clouds) paintClouds(clouds, scene, colors, size);
  // A very long page doesn't ask for a picture larger than the device can hold.
  const hills = sheetFor(sheets.hills, size.width, size.height, Math.min(sharp, Math.sqrt(5e6 / (size.width * size.height)))); if (hills) paintHills(hills, scene, colors, size, true);
  return { glass: glass ? makeGlass(scene, colors, size, pane) : undefined, tint: mix(colors.tint, [255, 255, 255], 0.13 * clamp((-scene.sun - 2) / 8)).map(Math.round).join(","), stars: colors.stars };
}

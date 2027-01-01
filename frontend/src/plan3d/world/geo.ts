// The maps around the home, asked of Home Assistant (custom_components/homedeck/maps.py), which keeps them:
// streets and parks from OpenFreeMap (OpenStreetMap), buildings from Overture Maps, pictures from
// Sentinel-2 cloudless 2016 and Black Marble by EOX.

/** Brings "kind/z/x/y"; null when there is nothing there. It throws when the map didn't come. */
export type Maps = (path: string) => Promise<Blob | null>;
export type Pt = [number, number];
export interface Feature { type: number; props: Record<string, string | number | boolean | undefined>; rings: Pt[][] }
export type Tile = Record<string, Feature[]>;

const CIRCLE = 40075016.686;
/** Web map position, 0 to 1. */
export const merc = (lat: number, lon: number): Pt => [(lon + 180) / 360, (1 - Math.asinh(Math.tan((lat * Math.PI) / 180)) / Math.PI) / 2];
export const unmerc = (x: number, y: number) => ({ lat: (Math.atan(Math.sinh(Math.PI * (1 - 2 * y))) * 180) / Math.PI, lon: x * 360 - 180 });
export const metres = (lat: number) => CIRCLE * Math.cos((lat * Math.PI) / 180);
const wrap = (x: number, n: number) => ((x % n) + n) % n;

/** Vector tiles, read without a library. Points come as 0 to 1 inside the tile. */
export function readTile(b: Uint8Array): Tile {
  const text = new TextDecoder(); const view = new DataView(b.buffer, b.byteOffset, b.byteLength);
  type Span = { p: number; e: number };
  const number = (r: Span) => { let x = 0; let m = 1; let c: number; do { c = b[r.p++]; x += (c & 127) * m; m *= 128; } while (c > 127); return x; };
  const each = (r: Span, f: (tag: number, value: number, span: Span) => void) => {
    while (r.p < r.e) {
      const key = number(r); const tag = key >> 3; const wire = key & 7; const none = { p: 0, e: 0 };
      if (wire === 0) f(tag, number(r), none);
      else if (wire === 2) { const n = number(r); f(tag, 0, { p: r.p, e: r.p + n }); r.p += n; }
      else if (wire === 5) { f(tag, view.getFloat32(r.p, true), none); r.p += 4; }
      else { f(tag, view.getFloat64(r.p, true), none); r.p += 8; }
    }
  };
  const word = (r: Span) => text.decode(b.subarray(r.p, r.e));
  const list = (r: Span) => { const out: number[] = []; const at = { ...r }; while (at.p < at.e) out.push(number(at)); return out; };
  const signed = (n: number) => (n % 2 ? -(n + 1) / 2 : n / 2);
  const out: Tile = {};
  each({ p: 0, e: b.length }, (layerTag, _, layer) => {
    if (layerTag !== 3) return;
    let name = ""; let extent = 4096;
    const keys: string[] = []; const values: Array<string | number | boolean> = []; const raw: Array<{ tags: number[]; type: number; geo: number[] }> = [];
    each({ ...layer }, (tag, value, span) => {
      if (tag === 1) name = word(span);
      else if (tag === 3) keys.push(word(span));
      else if (tag === 5) extent = value;
      else if (tag === 4) { let is: string | number | boolean = ""; each({ ...span }, (kind, v, s) => { is = kind === 1 ? word(s) : kind === 6 ? signed(v) : kind === 7 ? Boolean(v) : v; }); values.push(is); }
      else if (tag === 2) {
        const feature = { tags: [] as number[], type: 0, geo: [] as number[] };
        each({ ...span }, (kind, v, s) => { if (kind === 2) feature.tags = list(s); else if (kind === 3) feature.type = v; else if (kind === 4) feature.geo = list(s); });
        raw.push(feature);
      }
    });
    out[name] = raw.map((feature) => {
      const props: Feature["props"] = {};
      for (let i = 0; i < feature.tags.length; i += 2) props[keys[feature.tags[i]]] = values[feature.tags[i + 1]];
      const rings: Pt[][] = []; let x = 0; let y = 0; let i = 0; let ring: Pt[] = [];
      while (i < feature.geo.length) {
        const command = feature.geo[i++]; const id = command & 7;
        if (id === 7) continue;
        for (let n = command >> 3; n > 0; n -= 1) {
          x += signed(feature.geo[i++]); y += signed(feature.geo[i++]);
          if (id === 1) rings.push((ring = []));
          ring.push([x / extent, y / extent]);
        }
      }
      return { type: feature.type, props, rings };
    });
  });
  return out;
}

/** Asks for maps a few at a time, the urgent ones ahead, and once more when one fails. */
export class Desk {
  private line: Array<() => void> = [];
  private going = 0;
  private tiles: Map<string, Promise<Tile>>;
  gone = false;
  /** `before`: one that already read the streets of the same place. */
  constructor(private maps: Maps, before?: Desk) { this.tiles = new Map(before?.tiles); }

  private next() { while (this.going < 12 && this.line.length > 0) { this.going += 1; this.line.shift()!(); } }

  get(path: string, soon = false): Promise<Blob | null> {
    return new Promise((done, fail) => {
      this.line[soon ? "unshift" : "push"](async () => {
        try {
          if (this.gone) throw new Error("gone");
          try { done(await this.maps(path)); }
          catch (error) { if (this.gone) throw error; await new Promise((go) => { setTimeout(go, 700); }); done(await this.maps(path)); }
        } catch (error) { fail(error); } finally { this.going -= 1; this.next(); }
      });
      this.next();
    });
  }

  async image(path: string, soon = false): Promise<ImageBitmap | null> {
    try { const blob = await this.get(path, soon); return blob && await createImageBitmap(blob); } catch { return null; }
  }

  tile(kind: "streets" | "houses", x: number, y: number): Promise<Tile> {
    const key = `${kind}/14/${wrap(x, 16384)}/${y}`;
    if (!this.tiles.has(key)) this.tiles.set(key, this.get(key, true).then(async (blob) => (blob ? readTile(new Uint8Array(await blob.arrayBuffer())) : {})).catch((error) => { this.tiles.delete(key); throw error; }));
    return this.tiles.get(key)!;
  }

  /** Everything within `reach` metres, as metres east and south of the point. */
  async around(lat: number, lon: number, reach: number, kind: "streets" | "houses", layers: string[]) {
    const [mx, my] = merc(lat, lon); const n = 16384; const m = metres(lat); const r = reach / m;
    const out: Record<string, Feature[]> = Object.fromEntries(layers.map((layer) => [layer, []]));
    // One list for each tile, put together at the end: what comes first must not change how the place looks.
    const jobs: Array<Promise<Array<[string, Feature]>>> = [];
    for (let x = Math.floor((mx - r) * n); x <= Math.floor((mx + r) * n); x += 1) for (let y = Math.floor((my - r) * n); y <= Math.floor((my + r) * n); y += 1) jobs.push(this.tile(kind, x, y).then((tile) => {
      const found: Array<[string, Feature]> = [];
      for (const layer of layers) for (const feature of tile[layer] ?? []) {
        let near = false;
        const rings = feature.rings.map((ring) => {
          let left = 1e9; let top = 1e9; let right = -1e9; let bottom = -1e9;
          const there = ring.map(([a, b]) => { const e = ((x + a) / n - mx) * m; const s = ((y + b) / n - my) * m; left = Math.min(left, e); right = Math.max(right, e); top = Math.min(top, s); bottom = Math.max(bottom, s); return [e, s] as Pt; });
          if (left < reach && right > -reach && top < reach && bottom > -reach) near = true;
          return there;
        });
        if (near) found.push([layer, { type: feature.type, props: feature.props, rings }]);
      }
      return found;
    }));
    for (const found of await Promise.all(jobs)) for (const [layer, feature] of found) out[layer].push(feature);
    return out;
  }

  /** A square of tiles drawn together, `side` tiles wide with the point in the middle. */
  async mosaic(lat: number, lon: number, z: number, side: number, kind: "photo" | "lights" = "photo") {
    const [mx, my] = merc(lat, lon); const n = 2 ** z; const cx = mx * n - side / 2; const cy = my * n - side / 2;
    const canvas = document.createElement("canvas"); canvas.width = canvas.height = side * 256;
    const ink = canvas.getContext("2d", { willReadFrequently: true })!;
    const jobs: Array<Promise<boolean>> = [];
    for (let x = Math.floor(cx); x <= Math.floor(cx + side); x += 1) for (let y = Math.floor(cy); y <= Math.floor(cy + side); y += 1) if (y >= 0 && y < n) jobs.push(this.image(`${kind}/${z}/${wrap(x, n)}/${y}`, z === 14).then((one) => {
      if (one) { ink.drawImage(one, Math.round((x - cx) * 256), Math.round((y - cy) * 256), 256, 256); one.close(); }
      return Boolean(one);
    }));
    const got = await Promise.all(jobs);
    return { canvas, size: (side / n) * metres(lat), ok: got.some(Boolean) };
  }
}

/** Where the sun is right now: over which point of the Earth, and its direction seen from the home (east, up, south). */
export function sunNow(at: number, lat: number, lon: number) {
  const rad = Math.PI / 180; const d = at / 86400000 - 10957.5;
  const g = (357.529 + 0.98560028 * d) * rad; const l = (280.459 + 0.98564736 * d + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g)) * rad; const tilt = 23.439 * rad;
  const declination = Math.asin(Math.sin(tilt) * Math.sin(l));
  const over = (((Math.atan2(Math.cos(tilt) * Math.sin(l), Math.cos(l)) / rad - (280.46062 + 360.98564737 * d)) % 360) + 540) % 360 - 180;
  const hour = (lon - over) * rad; const phi = lat * rad;
  return {
    lat: declination / rad, lon: over,
    up: Math.sin(phi) * Math.sin(declination) + Math.cos(phi) * Math.cos(declination) * Math.cos(hour),
    east: -Math.cos(declination) * Math.sin(hour),
    south: Math.sin(phi) * Math.cos(declination) * Math.cos(hour) - Math.cos(phi) * Math.sin(declination),
  };
}

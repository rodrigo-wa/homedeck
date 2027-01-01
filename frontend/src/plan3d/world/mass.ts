import * as THREE from "three";
// Many plain solids in one mesh: a whole neighbourhood costs one draw.
export class Mass {
  p: number[] = []; c: number[] = []; private k = new THREE.Color();
  tri(a: number[], b: number[], c: number[], color: string, foot = -99) { this.k.set(color); this.p.push(...a, ...b, ...c); for (const v of [a, b, c]) { const shade = v[1] <= foot ? 0.7 : 1; this.c.push(this.k.r * shade, this.k.g * shade, this.k.b * shade); } }
  quad(a: number[], b: number[], c: number[], d: number[], color: string, foot = -99) { this.tri(a, b, c, color, foot); this.tri(a, c, d, color, foot); }
  flat(x: number, y: number, z: number, w: number, d: number, color: string) { const l = x - w / 2, r = x + w / 2, n = z - d / 2, s = z + d / 2; this.quad([l, y, s], [r, y, s], [r, y, n], [l, y, n], color); }
  /** Stands on y; x and z are its middle. */
  box(x: number, y: number, z: number, w: number, h: number, d: number, color: string, top = color) {
    const l = x - w / 2, r = x + w / 2, n = z - d / 2, s = z + d / 2, t = y + h, foot = y < 0.05 && h > 0.7 ? y : -99;
    this.quad([l, y, s], [r, y, s], [r, t, s], [l, t, s], color, foot); this.quad([r, y, n], [l, y, n], [l, t, n], [r, t, n], color, foot);
    this.quad([r, y, s], [r, y, n], [r, t, n], [r, t, s], color, foot); this.quad([l, y, n], [l, y, s], [l, t, s], [l, t, n], color, foot);
    this.quad([l, t, s], [r, t, s], [r, t, n], [l, t, n], top);
  }
  /** A roof: four slopes, or two with `gable`; the ridge runs along the longer side. */
  roof(x: number, y: number, z: number, w: number, d: number, h: number, color: string, gable = false, wall = color) {
    const long = w >= d; const run = gable ? 0 : Math.min(w, d) / 2;
    const l = x - w / 2, r = x + w / 2, n = z - d / 2, s = z + d / 2, t = y + h;
    const e = 0.14; // the edge of the roof
    for (const [a, b] of [[[l, s], [r, s]], [[r, s], [r, n]], [[r, n], [l, n]], [[l, n], [l, s]]]) this.quad([a[0], y - e, a[1]], [b[0], y - e, b[1]], [b[0], y, b[1]], [a[0], y, a[1]], wall);
    if (long) {
      const a = [l + run, t, z], b = [r - run, t, z];
      this.quad([l, y, s], [r, y, s], b, a, color); this.quad([r, y, n], [l, y, n], a, b, color);
      this.tri([r, y, s], [r, y, n], b, gable ? wall : color); this.tri([l, y, n], [l, y, s], a, gable ? wall : color);
    } else {
      const a = [x, t, n + run], b = [x, t, s - run];
      this.quad([r, y, s], [r, y, n], a, b, color); this.quad([l, y, n], [l, y, s], b, a, color);
      this.tri([l, y, s], [r, y, s], b, gable ? wall : color); this.tri([r, y, n], [l, y, n], a, gable ? wall : color);
    }
  }
  geometry() {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(this.c, 3));
    g.computeVertexNormals(); return g;
  }
}
export const seeded = (seed: number) => () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const smooth = (a: number, b: number, v: number) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;

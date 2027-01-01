import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { carCoat, carSurface } from "./carshape";
import { MORE } from "./furniture2";
import { type Facts, isPadded, lookOf, materialOf } from "./choose";
import { finished, finishMark, furniture } from "./finish";
import { canFinish, colorOf, type Finish, FINISH_HUE, relief, type Slot, slotOf, SLOTS } from "./slots";
import { ball, box, type Build, legs, type Shape, tint, TONES, tube } from "./shapes";
import type { Piece } from "./types";

// Furniture drawn in code: one family of soft lavender shapes, a few kB in all, sized by the piece itself.
// These are the everyday ones; the rest of the library is in furniture2.ts. Each becomes a single mesh.

const BUILD: Record<string, Build> = {
  ...MORE,
  rug: ({ w = 2, d = 2 }) => [
    box(w, 0.015, d, 0, 0, 0, "mid", 0.005), box(w - 0.2, 0.02, d - 0.2, 0, 0, 0, "dark", 0.005), box(w - 0.32, 0.024, d - 0.32, 0, 0, 0, "mid", 0.005),
  ],
  sofa: ({ w = 2.4 }) => {
    const seat = (w - 0.44) / 2;
    return [
      box(w, 0.26, 0.92, 0, 0.08, 0, "mid", 0.06), box(w, 0.5, 0.24, 0, 0.3, -0.36, "body", 0.1),
      ...[-1, 1].flatMap((s) => [
        box(0.22, 0.5, 0.94, s * (w / 2 - 0.11), 0.1, 0, "body", 0.09),
        box(seat - 0.02, 0.2, 0.7, s * (seat / 2), 0.32, 0.1, "light", 0.08),
        box(seat - 0.06, 0.42, 0.2, s * (seat / 2), 0.46, -0.2, "light", 0.09),
      ]),
      box(0.42, 0.36, 0.14, -w / 2 + 0.48, 0.52, -0.04, "soft", 0.07),
    ];
  },
  coffee: ({ w = 0.8, d = 1.3 }) => [box(w, 0.07, d, 0, 0.36, 0, "soft", 0.03), box(w - 0.12, 0.3, d - 0.12, 0, 0.04, 0, "body", 0.04), tube(0.07, 0.12, 0.1, 0.43, 0.2, "mid"), box(0.22, 0.03, 0.3, -0.08, 0.43, -0.2, "dark", 0.01)],
  table: ({ w = 2, d = 0.9 }) => [box(w, 0.07, d, 0, 0.7, 0, "soft", 0.03), ...legs(w - 0.1, d - 0.1, 0.7), tube(0.1, 0.13, 0, 0.77, 0, "mid", 0.14)],
  chair: () => [box(0.44, 0.07, 0.44, 0, 0.42, 0, "light", 0.03), box(0.44, 0.48, 0.06, 0, 0.48, -0.2, "light", 0.03), ...legs(0.42, 0.42, 0.42, "mid")],
  counter: ({ w = 3 }) => {
    const n = Math.max(1, Math.round(w / 0.68));
    const step = w / n;
    return [
      box(w, 0.1, 0.56, 0, 0, -0.02, "deep", 0.01), box(w, 0.76, 0.62, 0, 0.1, 0, "mid", 0.015), box(w + 0.02, 0.05, 0.68, 0, 0.86, 0.01, "soft", 0.015),
      ...Array.from({ length: n }, (_, i) => box(step - 0.025, 0.71, 0.03, -w / 2 + step * (i + 0.5), 0.12, 0.315, "body", 0.01)),
      ...Array.from({ length: n }, (_, i) => box(step * 0.4, 0.016, 0.02, -w / 2 + step * (i + 0.5), 0.75, 0.34, "dark", 0.005)),
      ...(w > 4 ? [box(0.62, 0.012, 0.42, -0.5, 0.91, 0.02, "deep", 0.004), box(0.6, 0.012, 0.4, 1.35, 0.91, 0.02, "dark", 0.004), box(0.03, 0.24, 0.03, 1.35, 0.91, -0.22, "light", 0.01), box(0.03, 0.03, 0.18, 1.35, 1.13, -0.14, "light", 0.01)] : [box(0.3, 0.2, 0.22, 0.4, 0.91, -0.05, "mid", 0.04)]),
    ];
  },
  uppers: ({ w = 3 }) => {
    const n = Math.max(1, Math.round(w / 0.75));
    const step = w / n;
    return [box(w, 0.62, 0.34, 0, 0, 0, "mid", 0.015), ...Array.from({ length: n }, (_, i) => box(step - 0.025, 0.58, 0.03, -w / 2 + step * (i + 0.5), 0.02, 0.18, "body", 0.01))];
  },
  fridge: () => [box(0.82, 1.95, 0.7, 0, 0, 0, "body", 0.03), box(0.78, 1.2, 0.03, 0, 0.7, 0.355, "light", 0.015), box(0.78, 0.6, 0.03, 0, 0.06, 0.355, "light", 0.015), box(0.025, 0.5, 0.03, -0.3, 1, 0.385, "dark", 0.008)],
  bed: ({ w = 1.8 }) => [
    box(w + 0.1, 0.28, 2.15, 0, 0.06, 0, "mid", 0.04), box(w + 0.16, 0.85, 0.12, 0, 0.05, -1.08, "body", 0.05), box(w, 0.22, 2.02, 0, 0.32, 0.02, "soft", 0.09),
    box(w + 0.06, 0.16, 1.38, 0, 0.42, 0.37, "light", 0.08), box(w + 0.08, 0.06, 0.34, 0, 0.55, -0.26, "soft", 0.03),
    ...[-1, 1].flatMap((s) => [box(w / 2 - 0.16, 0.18, 0.44, s * (w / 4), 0.5, -0.72, "soft", 0.08), box(w / 2 - 0.34, 0.26, 0.16, s * (w / 4), 0.54, -0.5, "body", 0.07)]),
  ],
  nightstand: () => [box(0.5, 0.42, 0.44, 0, 0.05, 0, "body", 0.03), box(0.44, 0.15, 0.02, 0, 0.27, 0.225, "light", 0.01), tube(0.035, 0.14, 0, 0.47, 0, "mid"), ball(0.15, 0, 0.7, 0, "soft", 1, 0.85, 1)],
  drawers: ({ w = 1.2 }) => [box(w, 0.6, 0.42, 0, 0.08, 0, "body", 0.02), ...[-1, 1].flatMap((s) => [0.12, 0.4].map((y) => box(w / 2 - 0.05, 0.24, 0.02, s * (w / 4), y, 0.215, "light", 0.01))), box(w * 0.45, 0.26, 0.05, 0, 0.7, -0.05, "deep", 0.02)],
  shelf: ({ w = 1.5 }) => {
    const n = Math.max(1, Math.round(w / 0.72));
    const step = w / n;
    const h = 1.35;
    return [
      box(w, h, 0.04, 0, 0, -0.15, "mid", 0.01),
      ...Array.from({ length: n + 1 }, (_, i) => box(0.05, h, 0.34, -w / 2 + step * i, 0, 0, "light", 0.01)),
      ...[0, 0.33, 0.66, 0.99, 1.31].map((y) => box(w, 0.04, 0.34, 0, y, 0, "light", 0.01)),
      ...Array.from({ length: n }, (_, i) => [0.04, 0.37, 0.7, 1.03].map((y, k) => {
        const size = 0.22 + ((i * 3 + k * 5) % 4) * 0.07;
        return box(size, 0.2 + ((i + k) % 3) * 0.03, 0.2, -w / 2 + step * i + 0.07 + size / 2, y, 0.01, (i + k) % 2 ? "dark" : "mid", 0.015);
      })).flat(),
    ];
  },
  desk: ({ w = 1.8 }) => [
    box(w, 0.06, 0.8, 0, 0.7, 0, "soft", 0.03), box(0.06, 0.7, 0.72, -w / 2 + 0.06, 0, 0, "body", 0.02), box(0.42, 0.66, 0.68, w / 2 - 0.25, 0.02, 0, "body", 0.02),
    box(0.74, 0.42, 0.035, 0, 0.86, 0.16, "deep", 0.015), box(0.06, 0.12, 0.06, 0, 0.76, 0.2, "mid", 0.01), box(0.5, 0.02, 0.17, 0, 0.76, -0.18, "mid", 0.008), box(0.3, 0.04, 0.22, -w / 2 + 0.34, 0.76, 0.05, "dark", 0.01),
  ],
  officechair: () => [tube(0.26, 0.04, 0, 0.04, 0, "dark", 0.2), tube(0.035, 0.36, 0, 0.06, 0, "mid"), box(0.5, 0.1, 0.5, 0, 0.42, 0, "light", 0.05), box(0.48, 0.56, 0.08, 0, 0.56, -0.23, "light", 0.04), box(0.05, 0.05, 0.34, -0.27, 0.64, 0, "mid", 0.02), box(0.05, 0.05, 0.34, 0.27, 0.64, 0, "mid", 0.02)],
  toilet: () => [box(0.44, 0.42, 0.2, 0, 0.36, -0.26, "soft", 0.05), tube(0.14, 0.34, 0, 0, 0.02, "light", 0.2), ball(0.24, 0, 0.36, 0.06, "soft", 0.95, 0.4, 1.25), ball(0.16, 0, 0.43, 0.08, "mid", 0.95, 0.25, 1.3)],
  sink: () => [box(0.72, 0.7, 0.44, 0, 0.06, 0, "body", 0.03), box(0.78, 0.09, 0.5, 0, 0.76, 0.01, "soft", 0.04), ball(0.18, 0, 0.85, 0.04, "mid", 1.2, 0.15, 0.85), box(0.03, 0.16, 0.03, 0, 0.84, -0.17, "light", 0.01), box(0.03, 0.03, 0.12, 0, 0.98, -0.12, "light", 0.01)],
  tub: ({ w = 1.7 }) => [box(w, 0.5, 0.8, 0, 0, 0, "soft", 0.12), box(w - 0.22, 0.02, 0.56, 0, 0.495, 0, "mid", 0.009), box(0.03, 0.26, 0.03, w / 2 - 0.1, 0.5, 0, "light", 0.01)],
  plant: () => [tube(0.15, 0.32, 0, 0, 0, "light", 0.2), ...Array.from({ length: 7 }, (_, i) => { const a = i * 0.9; return ball(0.17, Math.cos(a) * 0.14, 0.52 + (i % 3) * 0.14, Math.sin(a) * 0.14, "leaf", 0.8, 1.25, 0.8); })],
  wardrobe: ({ w = 1.6 }) => {
    const n = Math.max(2, Math.round(w / 0.55));
    const step = w / n;
    return [box(w, 1.85, 0.56, 0, 0, 0, "mid", 0.02), ...Array.from({ length: n }, (_, i) => box(step - 0.025, 1.74, 0.03, -w / 2 + step * (i + 0.5), 0.06, 0.285, "body", 0.01)), ...Array.from({ length: n }, (_, i) => box(0.02, 0.34, 0.03, -w / 2 + step * (i + 0.5) + (i % 2 ? -1 : 1) * (step / 2 - 0.07), 0.8, 0.305, "dark", 0.006))];
  },
  washer: () => [box(0.62, 0.86, 0.6, 0, 0, 0, "soft", 0.03), box(0.56, 0.13, 0.02, 0, 0.7, 0.305, "light", 0.008), tint(new THREE.CylinderGeometry(0.21, 0.21, 0.04, 28).rotateX(Math.PI / 2), "mid", 0, 0.38, 0.31), tint(new THREE.CylinderGeometry(0.15, 0.15, 0.05, 28).rotateX(Math.PI / 2), "deep", 0, 0.38, 0.315)],
  car: () => [
    box(1.76, 0.5, 4.1, 0, 0.26, 0, "light", 0.2), box(1.5, 0.48, 2.1, 0, 0.7, -0.2, "deep", 0.2), box(1.36, 0.08, 1.5, 0, 1.13, -0.2, "light", 0.04),
    ...[-1, 1].flatMap((x) => [-1.25, 1.25].map((z) => tint(new THREE.CylinderGeometry(0.31, 0.31, 0.2, 24).rotateZ(Math.PI / 2), "deep", x * 0.8, 0.31, z))),
    ...[-1, 1].map((x) => box(0.36, 0.1, 0.04, x * 0.58, 0.52, 2.04, "soft", 0.02)),
  ],
  tree: () => [tube(0.08, 0.9, 0, 0, 0, "mid", 0.06), ball(0.5, 0, 1.25, 0, "leaf", 1, 0.95, 1), ball(0.34, 0.26, 1.02, 0.16, "leaf"), ball(0.32, -0.26, 1.08, -0.1, "leaf")],
  corner: ({ w = 2.6, d = 1.7 }) => [
    box(w, 0.26, 0.92, 0, 0.08, -d / 2 + 0.46, "mid", 0.06), box(0.92, 0.26, d, w / 2 - 0.46, 0.08, 0, "mid", 0.06), box(w, 0.5, 0.22, 0, 0.3, -d / 2 + 0.11, "body", 0.09), box(0.22, 0.5, d, w / 2 - 0.11, 0.3, 0, "body", 0.09), box(0.2, 0.46, 0.92, -w / 2 + 0.1, 0.1, -d / 2 + 0.46, "body", 0.08),
    ...[0, 1].map((i) => box((w - 1.14) / 2 - 0.02, 0.2, 0.68, -w / 2 + 0.21 + ((w - 1.14) / 2) * (i + 0.5), 0.32, -d / 2 + 0.57, "light", 0.08)), box(0.68, 0.2, d - 0.26, w / 2 - 0.57, 0.32, 0.11, "light", 0.08),
    ...[0, 1].map((i) => box((w - 1.14) / 2 - 0.06, 0.4, 0.18, -w / 2 + 0.21 + ((w - 1.14) / 2) * (i + 0.5), 0.46, -d / 2 + 0.28, "light", 0.08)), box(0.4, 0.34, 0.14, w / 2 - 0.62, 0.52, -d / 2 + 0.34, "soft", 0.07),
  ],
  armchair: () => [box(0.86, 0.24, 0.8, 0, 0.1, 0, "mid", 0.08), box(0.84, 0.62, 0.2, 0, 0.2, -0.31, "body", 0.1), box(0.18, 0.46, 0.78, -0.35, 0.12, 0, "body", 0.08), box(0.18, 0.46, 0.78, 0.35, 0.12, 0, "body", 0.08), box(0.5, 0.18, 0.56, 0, 0.32, 0.09, "light", 0.07)],
  pouf: () => [tube(0.27, 0.36, 0, 0, 0, "body", 0.26), tube(0.26, 0.06, 0, 0.35, 0, "light", 0.2)],
  tvwall: ({ w = 1.4 }) => [box(w, w * 0.56, 0.05, 0, 0, 0, "deep", 0.015), box(w * 0.5, w * 0.3, 0.03, 0, 0.1, -0.03, "mid", 0.01)],
  roundrug: () => [tube(0.9, 0.018, 0, 0, 0, "mid"), tube(0.78, 0.022, 0, 0, 0, "dark"), tube(0.72, 0.026, 0, 0, 0, "mid")],
  floorlamp: () => [tube(0.16, 0.03, 0, 0, 0, "dark"), tube(0.015, 1.3, 0, 0, 0, "mid"), tube(0.2, 0.26, 0, 1.24, 0, "soft", 0.13)],
  roundtable: () => [tube(0.55, 0.06, 0, 0.7, 0, "soft"), tube(0.05, 0.68, 0, 0.02, 0, "mid"), tube(0.3, 0.04, 0, 0, 0, "dark", 0.24), tube(0.1, 0.12, 0, 0.76, 0, "mid", 0.14)],
  stool: () => [tube(0.17, 0.06, 0, 0.62, 0, "light"), tube(0.025, 0.6, 0, 0.02, 0, "mid"), tube(0.16, 0.03, 0, 0, 0, "dark"), tube(0.12, 0.02, 0, 0.24, 0, "mid")],
  stove: () => [box(0.6, 0.86, 0.62, 0, 0, 0, "body", 0.02), box(0.62, 0.04, 0.64, 0, 0.86, 0, "deep", 0.01), ...[-1, 1].flatMap((x) => [-1, 1].map((z) => tube(0.09, 0.02, x * 0.15, 0.9, z * 0.15, "mid"))), box(0.48, 0.4, 0.02, 0, 0.18, 0.31, "deep", 0.02), box(0.46, 0.03, 0.04, 0, 0.64, 0.33, "light", 0.01)],
  basin: ({ w = 1 }) => [box(w, 0.1, 0.56, 0, 0, -0.02, "deep", 0.01), box(w, 0.76, 0.62, 0, 0.1, 0, "mid", 0.015), ...[-1, 1].map((s) => box(w / 2 - 0.025, 0.71, 0.03, (s * w) / 4, 0.12, 0.315, "body", 0.01)), box(w + 0.02, 0.05, 0.68, 0, 0.86, 0.01, "soft", 0.015), box(0.56, 0.012, 0.4, 0, 0.91, 0.04, "dark", 0.004), box(0.03, 0.26, 0.03, 0, 0.91, -0.22, "light", 0.01), box(0.03, 0.03, 0.2, 0, 1.15, -0.13, "light", 0.01)],
  island: ({ w = 2, d = 0.9 }) => [box(w - 0.12, 0.1, d - 0.16, 0, 0, 0, "deep", 0.01), box(w - 0.06, 0.78, d - 0.1, 0, 0.1, 0, "mid", 0.015), box(w, 0.06, d, 0, 0.88, 0, "soft", 0.02), box(0.6, 0.012, Math.min(0.52, d - 0.2), w * 0.12, 0.94, 0, "deep", 0.004), ...[-1, 1].flatMap((x) => [-1, 1].map((z) => tube(0.075, 0.012, w * 0.12 + x * 0.15, 0.95, z * 0.12, "mid")))],
  single: ({ w = 1 }) => [box(w + 0.06, 0.28, 2.1, 0, 0.06, 0, "mid", 0.04), box(w + 0.1, 0.75, 0.1, 0, 0.05, -1.05, "body", 0.04), box(w - 0.02, 0.2, 1.98, 0, 0.32, 0.02, "soft", 0.08), box(w + 0.02, 0.15, 1.36, 0, 0.41, 0.35, "light", 0.07), box(w - 0.28, 0.17, 0.4, 0, 0.5, -0.72, "soft", 0.08)],
  bunk: () => [
    ...[-1, 1].flatMap((x) => [-1, 1].map((z) => box(0.07, 1.5, 0.07, x * 0.5, 0, z * 1.04, "body", 0.015))),
    ...[0.22, 1.05].flatMap((y) => [box(1.06, 0.12, 2.12, 0, y, 0, "mid", 0.02), box(0.96, 0.15, 2.02, 0, y + 0.1, 0, "soft", 0.06), box(1, 0.1, 1.35, 0, y + 0.18, 0.3, "light", 0.05), box(0.7, 0.14, 0.36, 0, y + 0.22, -0.78, "soft", 0.06)]),
    box(0.04, 0.2, 1.4, 0.52, 1.3, -0.3, "body", 0.01), ...[0.25, 0.55, 0.85].map((y) => box(0.04, 0.04, 0.4, 0.55, y, 0.75, "light", 0.01)), box(0.04, 1.45, 0.04, 0.55, 0, 0.55, "light", 0.01), box(0.04, 1.45, 0.04, 0.55, 0, 0.95, "light", 0.01),
  ],
  crib: () => [
    box(1.3, 0.08, 0.7, 0, 0.26, 0, "mid", 0.02), box(1.2, 0.14, 0.62, 0, 0.32, 0, "soft", 0.05), box(0.6, 0.07, 0.6, 0.25, 0.42, 0, "light", 0.03), box(0.26, 0.1, 0.42, -0.42, 0.43, 0, "soft", 0.04),
    ...[-1, 1].flatMap((z) => [box(1.34, 0.05, 0.05, 0, 0.84, z * 0.35, "light", 0.02), ...Array.from({ length: 10 }, (_, i) => box(0.022, 0.6, 0.022, -0.59 + i * 0.131, 0.26, z * 0.35, "light", 0.006))]),
    ...[-1, 1].map((x) => box(0.05, 0.89, 0.74, x * 0.65, 0, 0, "body", 0.03)),
  ],
  dresser: ({ w = 1.2 }) => [box(w, 0.86, 0.46, 0, 0.04, 0, "body", 0.02), ...[-1, 1].flatMap((s) => [0.08, 0.35, 0.62].map((y) => box(w / 2 - 0.045, 0.24, 0.02, (s * w) / 4, y, 0.235, "light", 0.01))), tube(0.07, 0.18, -w * 0.3, 0.9, 0, "mid", 0.05), box(0.26, 0.05, 0.2, w * 0.2, 0.9, 0, "dark", 0.01)],
  plaindesk: ({ w = 1.4, d = 0.6 }) => [box(w, 0.05, d, 0, 0.7, 0, "soft", 0.02), ...legs(w, d, 0.7, "body"), box(0.34, 0.015, 0.24, 0, 0.75, 0.02, "dark", 0.006), box(0.34, 0.22, 0.015, 0, 0.76, -0.1, "deep", 0.006)],
  shower: ({ w = 1, d = 1 }) => [box(w, 0.07, d, 0, 0, 0, "soft", 0.02), box(w - 0.16, 0.012, d - 0.16, 0, 0.066, 0, "mid", 0.005), ...[-1, 1].map((x) => box(0.03, 1.3, 0.03, x * (w / 2 - 0.02), 0.05, d / 2 - 0.02, "light", 0.008)), box(w, 0.03, 0.03, 0, 1.33, d / 2 - 0.02, "light", 0.008), box(0.03, 1.45, 0.03, 0, 0.05, -d / 2 + 0.05, "light", 0.008), box(0.03, 0.03, 0.26, 0, 1.47, -d / 2 + 0.17, "light", 0.008), tube(0.11, 0.03, 0, 1.42, -d / 2 + 0.3, "light")],
  tank: () => [box(0.58, 0.5, 0.52, 0, 0, -0.02, "body", 0.02), box(0.62, 0.36, 0.58, 0, 0.5, 0, "soft", 0.04), box(0.48, 0.012, 0.4, 0, 0.855, 0.03, "mid", 0.005), box(0.03, 0.2, 0.03, 0, 0.86, -0.24, "light", 0.01), box(0.03, 0.03, 0.14, 0, 1.04, -0.18, "light", 0.01)],
  condenser: () => [box(0.8, 0.58, 0.32, 0, 0.06, 0, "soft", 0.03), tint(new THREE.CylinderGeometry(0.23, 0.23, 0.02, 28).rotateX(Math.PI / 2), "dark", -0.12, 0.35, 0.165), tint(new THREE.CylinderGeometry(0.06, 0.06, 0.03, 20).rotateX(Math.PI / 2), "light", -0.12, 0.35, 0.17), box(0.08, 0.06, 0.3, -0.3, 0, 0, "dark", 0.01), box(0.08, 0.06, 0.3, 0.3, 0, 0, "dark", 0.01)],
  stairs: ({ w = 0.95, d = 2.6 }) => { const n = Math.max(3, Math.round(d / 0.28)); const step = d / n; return Array.from({ length: n }, (_, i) => box(w, ((i + 1) / n) * 1.5, step - 0.01, 0, 0, d / 2 - step * (i + 0.5), i % 2 ? "body" : "light", 0.01)); },
  block: ({ w = 0.8, d = 0.6 }) => [box(w, 0.75, d, 0, 0, 0, "body", 0.03), box(w, 0.04, d, 0, 0.75, 0, "light", 0.015)],
  aircon: () => [box(0.95, 0.28, 0.22, 0, 0, 0, "soft", 0.06), box(0.8, 0.03, 0.02, 0, 0.05, 0.11, "mid", 0.008)],
};

/** What part of a piece each of its shapes is. */
export function slotsOf(kind: string, parts: Shape[]) {
  return parts.map((part) => {
    part.computeBoundingBox();
    const { max, min } = part.boundingBox!;
    return slotOf(kind, (part.userData.tone as string | undefined) ?? "body", max.x - min.x, max.y - min.y, max.z - min.z, min.y);
  });
}

/** One shape of a piece: what part it is, its material in the render, the side it is longest on, and its points. */
interface Bit { slot: Slot | null; material: string; along: number; from: number; to: number }

/** Gives a piece the colors of the background: each vertex remembers the tone it was drawn in. The parts that have a
 * color of their own keep it in any background. `real`: the colors and materials it has in the render instead. */
export function paintPiece(mesh: THREE.Mesh, inTint: (drawn: string) => string, real = false) {
  const colors = mesh.geometry.getAttribute("color") as THREE.BufferAttribute | undefined;
  // A car keeps its own color.
  if (!colors) return;
  const memory = mesh.geometry.userData;
  const drawn: string[] = Object.values(TONES); const names = Object.keys(TONES);
  memory.tones ??= (() => {
    const reds = drawn.map((hex) => new THREE.Color(hex).r);
    return Uint8Array.from({ length: colors.count }, (_, i) => { const red = colors.getX(i); return reds.reduce((best, r, at) => (Math.abs(r - red) < Math.abs(reds[best] - red) ? at : best), 0); });
  })();
  const tones = memory.tones as Uint8Array;
  // Leaves turn a soft green outside the lilac: the hue of the background would make them purple or blue.
  const painted = drawn.map((hex) => new THREE.Color(hex === TONES.water ? hex : hex === TONES.leaf && inTint(hex) !== hex ? "#7d9678" : inTint(hex)));
  const piece = mesh.userData.piece as Piece | undefined; const bits = memory.bits as Bit[] | undefined;
  if (!piece || !bits) { tones.forEach((tone, i) => { const color = painted[tone]; colors.setXYZ(i, color.r, color.g, color.b); }); colors.needsUpdate = true; return; }
  const marks = new Float32Array(colors.count); let any = false;
  for (const { along, from, material, slot, to } of bits) {
    const chosen = slot && canFinish(piece.kind, slot) ? piece.t?.[slot] as Finish | undefined : undefined;
    const look = real ? lookOf(chosen ? piece : { ...piece, t: undefined }, slot, material) : null;
    // Out of the editor, wood nobody gave a color is the brown of wood, and not the color of the background.
    const own = look?.color ?? colorOf(piece, slot) ?? (chosen && FINISH_HUE[chosen]);
    const color = own ? new THREE.Color(real ? own : relief(own, names[tones[from]])) : painted[tones[from]];
    const mark = finishMark(look ? look.finish : chosen ?? null, along); any ||= mark > 0;
    for (let i = from; i < to; i += 1) colors.setXYZ(i, color.r, color.g, color.b);
    marks.fill(mark, from, to);
  }
  if (any) mesh.geometry.setAttribute("finish", new THREE.BufferAttribute(marks, 1)); else mesh.geometry.deleteAttribute("finish");
  colors.needsUpdate = true;
}
/** The surface a piece is drawn with, once it is painted. */
export const surfaceOf = (mesh: THREE.Mesh) => { if (mesh.geometry.getAttribute("color")) mesh.material = mesh.geometry.getAttribute("finish") ? finished : furniture; };

/** Shapes already made, so moving one piece in the editor doesn't draw the whole house again. */
export class Shapes {
  private made = new Map<string, THREE.BufferGeometry>();
  /** A car of a real model, once its file is here. */
  car(look: NonNullable<Piece["car"]>): THREE.BufferGeometry | null {
    const key = ["car", look.shape, look.l, look.w, look.h].join();
    const shape = this.made.get(key) ?? carSurface(look);
    if (shape) this.made.set(key, shape);
    return shape;
  }
  /** `outdoor`: it stands in a garden, where some are made of something else. */
  get({ kind, w, d, p, room, t }: Piece, outdoor = false): THREE.BufferGeometry | null {
    // Two of the same in different colors are two shapes: the colors are in their points.
    const key = [kind, w, d, p || room || t ? JSON.stringify([p, room, t]) : "", outdoor].join();
    const known = this.made.get(key);
    if (known) return known;
    const parts = BUILD[kind]?.({ w, d });
    if (!parts) return null;
    const shape = mergeGeometries(parts);
    const slots = slotsOf(kind, parts); let from = 0;
    const bits = parts.map((part, i): Bit => {
      const facts = part.userData as Facts & { r?: number }; part.computeBoundingBox(); const { max, min } = part.boundingBox!; const size = [max.x - min.x, max.y - min.y, max.z - min.z];
      const { d: deep = 0, h: high = 0, r = 0, w: wide = 0 } = facts;
      return { slot: slots[i], material: materialOf(kind, { ...facts, padded: isPadded(kind, r, wide, high, deep) }, i, outdoor), along: size.indexOf(Math.max(...size)), from, to: from += part.getAttribute("position").count };
    });
    shape.userData = { bits };
    parts.forEach((part) => part.dispose());
    shape.computeBoundingBox();
    this.made.set(key, shape);
    return shape;
  }
  /** Forgets the shapes nobody uses any more. */
  trim(used: Set<THREE.BufferGeometry>) { for (const [key, shape] of this.made) if (!used.has(shape)) { shape.dispose(); this.made.delete(key); } }
}

/** The parts of a piece that can have a color, in the order they are chosen, with the color each one is made in. */
export function partsOf(piece: Piece, shapes: Shapes, outdoor: boolean): Array<{ slot: Slot; color?: string; hue: string }> {
  const bits = (shapes.get({ ...piece, car: undefined }, outdoor)?.userData.bits ?? []) as Bit[]; const size = new Map<string, number>();
  // Out of several materials in one part, the one there is most of.
  for (const { from, material, slot, to } of bits) size.set(`${slot}|${material}`, (size.get(`${slot}|${material}`) ?? 0) + to - from);
  return SLOTS.flatMap((slot) => { const mine = bits.filter((bit) => bit.slot === slot); if (mine.length === 0) return []; const most = mine.reduce((a, b) => (size.get(`${slot}|${b.material}`)! > size.get(`${slot}|${a.material}`)! ? b : a));
    return [{ slot, color: colorOf(piece, slot), hue: lookOf({ kind: piece.kind, t: piece.t }, slot, most.material).color }]; });
}

export function buildPiece(piece: Piece, shapes: Shapes, outdoor = false): THREE.Mesh<THREE.BufferGeometry, THREE.Material> | null {
  const car = piece.car ? shapes.car(piece.car) : null;
  const shape = car ?? shapes.get(piece, outdoor);
  if (!shape) return null;
  const mesh = new THREE.Mesh(shape, (car && carCoat(piece.car!)) || furniture);
  mesh.userData.piece = piece;
  mesh.position.set(piece.x, piece.y ?? 0, piece.z);
  mesh.rotation.y = piece.turn ?? 0;
  mesh.castShadow = !piece.kind.endsWith("rug");
  mesh.receiveShadow = true;
  return mesh;
}

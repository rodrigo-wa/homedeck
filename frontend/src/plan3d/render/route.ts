import * as THREE from "three";
import type { Box } from "../types";

// Where the camera stands at each stop outside, the same for the pictures of the render and for the flight between them,
// and the shape of the roofs, which both of them draw.

/** What the flight sees, and what its pictures take in: some more, for the camera to move within them. */
export const FOV = 27, WIDER = 30.5, SHAPE = 1.6;
export const TAN = Math.tan((FOV * Math.PI) / 360), WIDE_TAN = Math.tan((WIDER * Math.PI) / 360);
/** From one floor to the next, and up to the eave. */
export const FLOOR = 2.6, EAVE = 2.162, GROUND = -0.3;
/** The building: its middle and size over all its floors, how far under our floor the ground is, and its top. `lot`: all of our ground. */
export interface Block { x: number; z: number; w: number; d: number; drop: number; top: number; lot: { x0: number; x1: number; z0: number; z1: number } }
export interface Pose { aim: THREE.Vector3; pol: number; dist: number; az: number; eye: THREE.Vector3 }

const mix = (a: number, b: number, t: number) => a + (b - a) * t;
/** Where a camera is, from its matrix: two rays of the picture meet at the eye. */
export function eyeOf(matrix: number[]) {
  const back = new THREE.Matrix4().fromArray(matrix).invert(); const p = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z).applyMatrix4(back);
  const a = p(0, 0, -1), dir = p(0, 0, 0.9).sub(a).normalize(), c = p(1, 1, -1), other = p(1, 1, 0.9).sub(c).normalize(), w = a.clone().sub(c), k = dir.dot(other);
  return { dir, eye: a.addScaledVector(dir, (k * other.dot(w) - dir.dot(w)) / (1 - k * k)) };
}

/** `matrix`: the one of the render of the open house. `pose(at)`: 0 the open house, 1 its roof or building, 2 the street. */
export function route(matrix: number[], block: Block) {
  const { dir, eye } = eyeOf(matrix); const t = (0.4 - eye.y) / dir.y; const aim = eye.clone().addScaledVector(dir, t);
  const az = Math.atan2(eye.x - aim.x, eye.z - aim.z); const side = ((Math.round((az + 0.42) / (Math.PI / 2)) % 4) + 4) % 4; const { drop, lot, top, x, z } = block;
  const mx = (lot.x0 + lot.x1) / 2, mz = (lot.z0 + lot.z1) / 2, high = top + drop, tall = high > 4;
  const near = [new THREE.Vector3(x, 0, lot.z1 - 1), new THREE.Vector3(lot.x1 - 1, 0, z), new THREE.Vector3(x, 0, lot.z0 + 1), new THREE.Vector3(lot.x0 + 1, 0, z)][side];
  const whole = tall ? Math.max(t * 1.42, ((high + 7) / 2 / WIDE_TAN) * 1.08, ((Math.hypot(block.w, block.d) + 6) / 2 / WIDE_TAN / SHAPE) * 1.2) : t * 1.42;
  const far = tall ? Math.max(t * 4.1, whole * 1.75) : t * 4.1; near.y = tall ? (top - drop) / 2 - high * 0.12 : -drop;
  const stops = [{ aim, dist: t, pol: Math.acos(-dir.y) }, { aim: new THREE.Vector3(x * 0.62 + mx * 0.38, tall ? (top - drop) / 2 : 1.1, z * 0.62 + mz * 0.38), dist: whole, pol: high > 6 ? 1.1 : 0.98 }, { aim: near, dist: far, pol: 0.9 }];
  const pose = (at: number): Pose => {
    const i = at < 1 ? 0 : 1, f = Math.min(1, at - i), a = stops[i], b = stops[i + 1]; const mid = a.aim.clone().lerp(b.aim, f), dist = Math.exp(mix(Math.log(a.dist), Math.log(b.dist), f)), pol = mix(a.pol, b.pol, f);
    return { aim: mid, az, dist, pol, eye: new THREE.Vector3(mid.x + dist * Math.sin(pol) * Math.sin(az), mid.y + dist * Math.cos(pol), mid.z + dist * Math.sin(pol) * Math.cos(az)) };
  };
  return { az, eye, pose, side };
}
export function cameraAt(pose: Pose, aspect = SHAPE, fov = WIDER) { const c = new THREE.PerspectiveCamera(fov, aspect, pose.dist * 0.2, pose.dist * 5); c.position.copy(pose.eye); c.lookAt(pose.aim); c.updateMatrixWorld(); return c; }

/** One slope, from the eave (a to b) up by `run` metres in plan and `rise` in height. `hip`: it narrows as it goes up. */
const slope = (a: number[], b: number[], run: number, rise: number, hip: boolean) => {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / l, uz = (b[1] - a[1]) / l, nx = uz, nz = -ux;
  return { l, run, rise, hip, long: Math.hypot(run, rise), at: (u: number, t: number, y: number, up = 0) => { const k = up / Math.hypot(run, rise); return [a[0] + ux * u + nx * t - nx * rise * k, y + (t / run) * rise + run * k, a[1] + uz * u + nz * t - nz * rise * k]; } };
};
export function slopes({ d, w, x, z }: Box, over: number, pitch: number, gable: boolean) {
  const l = x - over, r = x + w + over, n = z - over, s = z + d + over, run = Math.min(r - l, s - n) / 2, rise = run * pitch, wide = r - l >= s - n, S = [l, s], E = [r, s], N = [r, n], O = [l, n];
  return { rise, run, wide, l, r, n, s, faces: ([[S, E, wide], [E, N, !wide], [N, O, wide], [O, S, !wide]] as const).filter(([, , long]) => long || !gable).map(([a, b]) => slope([...a], [...b], run, rise, !gable)) };
}

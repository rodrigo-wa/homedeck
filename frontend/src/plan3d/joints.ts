import type { Wall } from "./types";

// Where walls meet. Each corner, T or crossing becomes one square post as tall as the tallest wall that
// reaches it, and the walls stop at its faces: nothing overlaps, and no corner is left open.

const NEAR = 0.03;

/** A stretch of wall to draw. `cut`: how much of each end (smaller, larger) belongs to a post or to another wall. */
export interface Run { wall: Wall; along: "x" | "z"; at: number; from: number; to: number; cut: [number, number] }
/** A post where walls meet: its middle, its side and the runs that reach it. */
export interface Post { x: number; z: number; size: number; runs: Run[]; fence: boolean }

const between = (value: number, from: number, to: number) => value > from + NEAR && value < to - NEAR;

export function joinWalls(walls: Wall[], thick: number, thin: number): { runs: Run[]; posts: Post[] } {
  const all: Run[] = walls.map((wall) => {
    const along = Math.abs(wall.x2 - wall.x1) > Math.abs(wall.z2 - wall.z1) ? "x" : "z";
    const ends = along === "x" ? [wall.x1, wall.x2] : [wall.z1, wall.z2];
    return { wall, along, at: along === "x" ? wall.z1 : wall.x1, from: Math.min(...ends), to: Math.max(...ends), cut: [0, 0] };
  });
  // A wall is divided where another one ends against it or crosses it. A window stays in one piece.
  const runs: Run[] = [];
  for (const run of all) {
    const marks = run.wall.door || run.wall.window ? [] : all.filter((other) => !other.wall.door && !other.wall.look && other.along !== run.along && between(other.at, run.from, run.to) && run.at > other.from - NEAR && run.at < other.to + NEAR).map((other) => other.at).sort((a, b) => a - b);
    let from = run.from;
    for (const mark of [...marks, run.to]) {
      if (mark - from < NEAR) continue;
      runs.push({ ...run, from, to: mark, cut: [0, 0] });
      from = mark;
    }
  }

  const posts: Post[] = [];
  const spots: Array<{ x: number; z: number; ends: Array<{ run: Run; end: 0 | 1 }> }> = [];
  for (const run of runs) for (const end of [0, 1] as const) {
    const along = end ? run.to : run.from;
    const x = run.along === "x" ? along : run.at; const z = run.along === "x" ? run.at : along;
    let spot = spots.find((item) => Math.abs(item.x - x) < NEAR && Math.abs(item.z - z) < NEAR);
    if (!spot) { spot = { x, z, ends: [] }; spots.push(spot); }
    spot.ends.push({ run, end });
  }
  for (const { ends, x, z } of spots) {
    const solid = ends.filter(({ run }) => !run.wall.door && !run.wall.look);
    if (ends.every(({ run }) => run.wall.door)) continue;
    // Ending against a window's wall, it stops at its face.
    const pane = runs.find((run) => run.wall.window && Math.abs((run.along === "x" ? z : x) - run.at) < NEAR && between(run.along === "x" ? x : z, run.from, run.to));
    if (pane) { for (const { end, run } of ends) if (run.along !== pane.along) run.cut[end] = thick / 2; continue; }
    // A railing has posts of its own, and stops at the face of a wall it reaches from the side.
    if (!solid.some(({ run }) => run.along === "x") || !solid.some(({ run }) => run.along === "z")) {
      for (const { end, run } of ends) if (run.wall.look && solid.some((other) => other.run.along !== run.along)) run.cut[end] = thick / 2;
      continue;
    }
    const fence = solid.every(({ run }) => run.wall.fence);
    const size = fence ? thin : thick;
    for (const { end, run } of ends) run.cut[end] = size / 2;
    posts.push({ x, z, size, fence, runs: solid.map(({ run }) => run) });
  }
  return { runs, posts };
}

import type { HomeDeckFloorplan, HomeDeckFloorplanRect as Rect, HomeDeckHouse } from "./types/config";

// The background image, the doors and the furniture of the plan are saved by floor, and floors belong to Home
// Assistant: somebody can draw the house first and create the floors later, or rename, change and delete them.
// The plan then goes with its rooms. Nothing is deleted from the floor it came from.

const NO_FLOOR = "__none__";

/** The plan after a change of floors in Home Assistant, or null when there is nothing to move. */
export function followFloors(plan: HomeDeckFloorplan | undefined, rooms: Array<{ id: string; floor_id?: string | null }>): HomeDeckFloorplan | null {
  if (!plan || (!plan.house && Object.keys(plan.images ?? {}).length === 0)) return null;
  const floorOf = new Map(rooms.filter((room) => room.id !== "__unassigned__").map((room) => [room.id, room.floor_id ?? NO_FLOOR]));
  const house: Record<string, HomeDeckHouse> = { ...plan.house };
  const images = { ...plan.images };
  let moved = false;

  // A floor with drawn rooms and nothing of its own takes the image, doors and walls its rooms were drawn with.
  const drawn = new Map<string, Rect[]>();
  for (const [id, floor] of floorOf) {
    const rects = [plan.rooms[id], ...(plan.parts?.[id] ?? [])].filter(Boolean);
    if (plan.rooms[id]) drawn.set(floor, [...(drawn.get(floor) ?? []), ...rects]);
  }
  const used = new Set(floorOf.values());
  const before = [...new Set([NO_FLOOR, ...Object.keys(plan.images ?? {}), ...Object.keys(plan.house ?? {})])].filter((key) => plan.images?.[key] || plan.house?.[key]);
  for (const [floor, rects] of drawn) {
    if (plan.house?.[floor] || plan.images?.[floor]) continue;
    // Rooms drawn on one plan don't lie over each other; rooms of two plans do. A floor still in use only shares
    // its plan when these rooms were part of it.
    const from = before.find((key) => key !== floor && (!used.has(key) || (key === NO_FLOOR && !overlap(rects, drawn.get(key) ?? []))));
    if (!from) continue;
    const image = plan.images?.[from];
    const { covers, height = 1, paint, parts } = plan.house?.[from] ?? {};
    const whole = paint?.["*"];
    if (image) images[floor] = image;
    house[floor] = { height, ...(parts ? { parts } : {}), ...(covers ? { covers } : {}), ...(whole ? { paint: { "*": whole } } : {}) };
    moved = true;
  }

  // What a room is, its furniture and its colors go to the floor the room is on now.
  for (const key of Object.keys(plan.house ?? {})) {
    for (const part of ["kinds", "pieces", "paint"] as const) {
      for (const id of Object.keys(plan.house?.[key]?.[part] ?? {})) {
        const floor = floorOf.get(id);
        if (!floor || floor === key || house[floor]?.[part]?.[id] !== undefined) continue;
        const { [id]: mine, ...rest } = house[key][part] as Record<string, never>;
        house[key] = { ...house[key], [part]: rest };
        house[floor] = { height: house[key].height ?? 1, ...house[floor], [part]: { ...house[floor]?.[part], [id]: mine } };
        moved = true;
      }
    }
  }
  return moved ? { ...plan, house, images } : null;
}

/** Whether two groups of rooms cover each other by more than a sliver. */
function overlap(a: Rect[], b: Rect[]): boolean {
  const area = (list: Rect[]) => list.reduce((sum, rect) => sum + rect.w * rect.h, 0);
  let shared = 0;
  for (const one of a) for (const two of b) shared += Math.max(0, Math.min(one.x + one.w, two.x + two.w) - Math.max(one.x, two.x)) * Math.max(0, Math.min(one.y + one.h, two.y + two.h) - Math.max(one.y, two.y));
  return shared > Math.min(area(a), area(b)) * 0.15;
}

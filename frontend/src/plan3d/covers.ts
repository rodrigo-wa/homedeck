import type { DiscoveredEntity } from "../types/discovery";
import type { CoverKind, House3D, Part } from "./types";

// Which curtain or blind hangs in which window of the 3D house: the ones somebody chose, and the rest by
// themselves, each in the nearest window of its own room.

/** Covers that are not in a window: gates, garage doors, awnings. */
const ELSEWHERE = new Set(["garage", "gate", "door", "damper", "awning", "window"]);
export const hangs = (entity: DiscoveredEntity) => entity.domain === "cover" && !entity.hidden && !ELSEWHERE.has(entity.device_class ?? "");
export const COVER_KINDS: CoverKind[] = ["slats", "vertical", "roller", "zebra", "roman", "shutter", "curtain", "left", "right", "sheer"];
/** How a curtain or blind is drawn: as somebody chose, or by what Home Assistant says it is. */
export const hangsAs = (entity: DiscoveredEntity, chosen?: string): CoverKind => COVER_KINDS.find((kind) => kind === chosen) ?? (entity.device_class === "curtain" || (!entity.device_class && /curtain|cortin|vorhang|gardine|rideau|tend[ae]|gordijn|gardin|zasłon|perde/i.test(entity.name)) ? "curtain" : entity.device_class === "shutter" ? "shutter" : entity.device_class === "shade" ? "roller" : "slats");

/** `placed`: somebody put it on that spot of the plan. */
export interface PlanCover { entity: DiscoveredEntity; room: string; x: number; z: number; placed: boolean }
/** `side`: the side of the wall it hangs on, toward larger (1) or smaller (-1) x or z. `layer`: 1 is in front of another one. */
export interface Dressed { cover: PlanCover; part: Part; side: 1 | -1; layer: number }

const sidesOf = (house: House3D, part: Part) => ([1, -1] as const).map((side) => ({ side, room: part.along === "x" ? house.roomAt(part.x, part.z + side * 0.35) : house.roomAt(part.x + side * 0.35, part.z) }));
/** The rooms a window belongs to. */
export const roomsBy = (house: House3D, part: Part) => sidesOf(house, part).map((item) => item.room?.id);

export function dress(house: House3D, covers: PlanCover[]): Dressed[] {
  const windows = house.parts.filter((part) => part.type === "window");
  const done: Dressed[] = [];
  const count = (part: Part) => done.filter((item) => item.part === part).length;
  const hang = (cover: PlanCover, part: Part) => {
    const sides = sidesOf(house, part);
    const side = (sides.find((item) => item.room?.id === cover.room) ?? sides.find((item) => item.room && item.room.kind !== "outdoor") ?? sides[0]).side;
    done.push({ cover, part, side, layer: count(part) });
  };
  for (const part of windows) for (const id of (part.covers ?? []).slice(0, 2)) { const cover = covers.find((item) => item.entity.entity_id === id); if (cover) hang(cover, part); }
  const free = covers.filter((cover) => !done.some((item) => item.cover === cover));
  const pairs = windows.filter((part) => !part.covers).flatMap((part) => {
    const rooms = roomsBy(house, part);
    return free.filter((cover) => rooms.includes(cover.room)).map((cover) => ({ cover, part, gap: Math.hypot(cover.x - part.x, cover.z - part.z) + (cover.placed ? 0 : 100) }));
  }).sort((a, b) => a.gap - b.gap);
  // One for each window first; what is left goes over another one (a curtain over a blind).
  for (const most of [1, 2]) for (const { cover, part } of pairs) if (count(part) < most && !done.some((item) => item.cover === cover)) hang(cover, part);
  return done;
}

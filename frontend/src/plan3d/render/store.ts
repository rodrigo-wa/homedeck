import type { HomeAssistant } from "../../types/home-assistant";
import { digest } from "../digest";
import type { House3D } from "../types";
import type { OutsideInfo, OutsidePlace, RenderInfo, RenderLamp } from "./files";

// The renders kept in Home Assistant (renders.py), one file for each side of each floor.

/** Goes up when a render of the same house comes out different enough to be worth making again. */
const DRAWN = 1;
const DRAWN_OUT = 2;
/** `out`: its street, seen from outside. */
export interface SavedRender { floor: string; side: number; out?: boolean; key: string; at: number; size: number }
export interface OpenRender extends RenderInfo { key: string; images: ImageBitmap[]; wide: number }

export const floorSlug = (floor: string) => floor.replace(/[^A-Za-z0-9_-]/g, "-").slice(0, 64) || "home";
/** What a render depends on. When it changes, the render on the screen is of a house that isn't this one any more. */
export const renderKey = (house: House3D, lamps: RenderLamp[], raised = false) => {
  const near = (v?: number) => (v == null ? v : Math.round(v * 50) / 50);
  return digest(JSON.stringify([DRAWN, house.rooms.map((room) => [room.kind, room.floor.map((box) => [near(box.x), near(box.z), near(box.w), near(box.d)]), ...(room.paint ? [room.paint] : [])]), house.walls, house.pieces.map(({ id: _, m: _m, c: _c, v: _v, car, ...piece }) => [piece, car && [car.shape, car.color, car.l, car.w, car.h]]), house.parts.map((part) => [part.type, part.x, part.z, part.w, part.flip, part.look, part.high, Boolean(part.covers?.length)]), lamps.map((lamp) => [lamp.source, lamp.room, near(lamp.x), near(lamp.z), lamp.hint]), ...(raised ? ["raised"] : []), ...(house.paint?.door || house.paint?.outside ? [house.paint.door ?? "", house.paint.outside ?? ""] : [])]));
};
/** The house without the colors nobody sees from the street: a new sofa color leaves the outside as it is. */
const fromStreet = (house: House3D): House3D => ({ ...house,
  rooms: house.rooms.map((room) => { const { paint: _, ...rest } = room; return room.kind === "outdoor" ? room : rest; }),
  pieces: house.pieces.map((piece) => { const { p: _p, room: _r, t: _t, ...rest } = piece; return house.roomAt(piece.x, piece.z)?.kind === "outdoor" ? piece : rest; }) });
/** Over other floors, or in a building, the house has no garden. */
export const isRaised = (place: OutsidePlace | null) => Boolean(place && (place.flat || place.others.some((one) => one.at < 0)));
export const outsideRenderKey = (house: House3D, lamps: RenderLamp[], place: OutsidePlace) => digest(JSON.stringify([DRAWN_OUT, renderKey(fromStreet(house), lamps.filter((lamp) => house.rooms.find((room) => room.id === lamp.room)?.kind === "outdoor"), isRaised(place)), place.lat, place.lon, place.flat, place.solar, place.others.map((one) => [one.at, renderKey(fromStreet(one.house), []), ...(one.house.paint?.roof ? [one.house.paint.roof] : [])]), ...(house.paint?.roof ? [house.paint.roof] : [])]));

async function ask(hass: HomeAssistant, path: string, init?: RequestInit) {
  if (!hass.fetchWithAuth) throw new Error("no way to ask");
  const answer = await hass.fetchWithAuth(`/api/homedeck/${path}`, init);
  if (!answer.ok) throw new Error(`${path}: ${answer.status}`);
  return answer;
}
export const listRenders = async (hass: HomeAssistant): Promise<SavedRender[]> => (await ask(hass, "renders")).json();

export async function saveRender(hass: HomeAssistant, floor: string, side: number, key: string, info: RenderInfo, blobs: Blob[], out = false) {
  const head = new TextEncoder().encode(JSON.stringify({ v: 1, key, ...info }));
  const size = new Uint8Array(4); new DataView(size.buffer).setUint32(0, head.length, true);
  await ask(hass, `render/${floorSlug(floor)}/${side}${out ? "o" : ""}`, { method: "POST", body: new Blob([size, head, ...blobs], { type: "application/octet-stream" }) });
}

export interface OpenOutside extends OutsideInfo { key: string; wide: number; images: Map<string, ImageBitmap>; /** 0 is nothing at all; anything else, 1 / metres = low + (it - 1) * step. */ far: Map<string, Uint16Array> }
async function depths(blob: Blob, w: number, h: number) {
  const b = new Uint8Array(await new Response(blob.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()), n = w * h, q = new Uint16Array(n);
  if (b.length !== n * 2) throw new Error("depth");
  for (let y = 0, i = 0; y < h; y += 1) for (let x = 0; x < w; x += 1, i += 1) { const z = b[i] | (b[n + i] << 8), r = z & 1 ? ~(z >> 1) : z >> 1; q[i] = (x ? q[i - 1] : 0) + (y ? q[i - w] : 0) - (x && y ? q[i - w - 1] : 0) + r; }
  return q;
}
export async function openOutside(hass: HomeAssistant, saved: SavedRender, most: number): Promise<OpenOutside> {
  const file = new Uint8Array(await (await ask(hass, `render/${saved.floor}/${saved.side}o?at=${saved.at}`)).arrayBuffer());
  const size = new DataView(file.buffer).getUint32(0, true); const info = JSON.parse(new TextDecoder().decode(file.subarray(4, 4 + size))) as OutsideInfo & { key: string };
  let from = 4 + size; const wide = Math.round(Math.min(info.w, Math.max(1000, most))); const images = new Map<string, ImageBitmap>(), far = new Map<string, Uint16Array>();
  try {
    await Promise.all(info.layers.map(async (layer) => {
      const blob = new Blob([file.slice(from, from += layer.long)], { type: layer.type }); const [shot, name] = layer.name.split(".") as [keyof OutsideInfo["shots"], string];
      if (name === "far") far.set(shot, await depths(blob, info.shots[shot].w, info.shots[shot].h));
      else images.set(layer.name, await createImageBitmap(blob, { imageOrientation: "flipY", ...(wide < info.w * 0.95 ? { resizeWidth: wide, resizeHeight: Math.round((wide * info.h) / info.w), resizeQuality: "high" as const } : {}) }));
    }));
  } catch (error) { for (const image of images.values()) image.close(); throw error; }
  return { ...info, far, images, wide };
}

/** The render, no wider than `most`: a small screen has no use for more, and a tablet little room for it. */
export async function openRender(hass: HomeAssistant, saved: SavedRender, most: number): Promise<OpenRender> {
  const file = new Uint8Array(await (await ask(hass, `render/${saved.floor}/${saved.side}?at=${saved.at}`)).arrayBuffer());
  const size = new DataView(file.buffer).getUint32(0, true);
  const info = JSON.parse(new TextDecoder().decode(file.subarray(4, 4 + size))) as RenderInfo & { key: string };
  let from = 4 + size; const wide = Math.round(Math.min(info.w, Math.max(1100, most))); const less = wide / info.w;
  const images = await Promise.all(info.layers.map((layer) => createImageBitmap(new Blob([file.slice(from, from += layer.long)], { type: layer.type }), less < 0.95 ? { resizeWidth: Math.max(1, Math.round(layer.rect[2] * less)), resizeHeight: Math.max(1, Math.round(layer.rect[3] * less)), resizeQuality: "high" } : undefined)));
  return { ...info, images, wide: less < 0.95 ? wide : info.w };
}

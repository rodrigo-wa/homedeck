import type { HomeDeckFloorplanRect as Rect, HomeDeckHouse, HomeDeckHousePart, HomeDeckHousePiece } from "../types/config";
import { type CarCards, carLook } from "./car-list";
import { highOf, itemOf } from "./catalog";
import { outsidePaint, roomPaint } from "./paint";
import type { Box, House3D, House3DRoom, Line, Part, Piece, RoomKind, Wall, WallLook } from "./types";

// The house of the 3D plan, made from the plan the person drew (or the automatic one): the rooms'
// rectangles become floors, the lines between them walls, each room gets a door toward the rest of the
// house and the furniture its name suggests. Nothing here needs setup; it is all worked out on the spot.

export const COLS = 48;
export const ROWS = 32;
const THICK = 0.2;

/** `covers`: how many curtains and blinds the room has. */
export interface PlanRoom { id: string; name: string; icon?: string; rects: Rect[]; covers?: number }
export const ROOM_KINDS: RoomKind[] = ["living", "kitchen", "dining", "bedroom", "kids", "bath", "office", "laundry", "garage", "hall", "outdoor", "other"];

const KINDS: Array<[RoomKind, RegExp]> = [
  ["bath", /bath|banheir|lavabo|baño|aseo|toilet|\bwc\b|\bbad\b|badezimmer|gäste-?wc|łazienk|toalet|salle de bain|douche|bagno|badkamer|badrum|banyo|tuvalet|shower|ducha/],
  ["laundry", /laundry|lavanderia|lavander[ií]a|área de serviço|waschk|pralni|buanderie|wasruimte|washok|tvättstug|çamaşır|utility/],
  ["garage", /garage|garagem|garaje|garaż|garaj|carport|autorimessa/],
  ["outdoor", /garden|jardi[mn]|jardín|quintal|varanda|sacada|balcon|balcony|terra[cçsz]|patio|pátio|exterior|outdoor|garten|balkon|terrasse|ogród|taras|giardino|tuin|trädgård|uteplats|bahçe|veranda|\byard\b|piscina|\bpool\b/],
  ["kids", /kid|child|criança|infantil|bebê|bebe|baby|niñ|kinder|dzieci|enfant|bambin|barnrum|barnkammare|çocuk|nursery/],
  ["kitchen", /kitchen|cozinha|cocina|küche|kuchnia|cuisine|cucina|keuken|\bkök|mutfak/],
  ["dining", /dining|jantar|comedor|esszimmer|jadalni|salle à manger|pranzo|eetkamer|matsal|yemek/],
  ["office", /office|escrit[oó]|estudo|estudio|study|oficina|despacho|büro|arbeitszimmer|biuro|gabinet|bureau|ufficio|studio|kantoor|werkkamer|kontor|arbetsrum|ofis|çalışma/],
  ["bedroom", /bed ?room|quarto|dorm|habitaci|su[ií]te|schlafzimmer|sypialni|chambre|camera|slaapkamer|sovrum|yatak|master/],
  ["living", /living|sala|lounge|estar|wohnzimmer|sal[oó]n|soggiorno|woonkamer|vardagsrum|oturma|family room|\btv\b|media room|cinema/],
  ["hall", /hall|corredor|entrad|entrance|entry|foyer|pasillo|recibidor|flur|diele|korytarz|przedpok|couloir|entrée|corridoio|ingresso|\bgang\b|koridor|giriş|landing|stairs|escada|escalera|treppe|schody/],
];

/** An icon somebody chose for the room says more than its name ("Sam", with a child on it). */
const ICONS: Record<string, RoomKind> = { sofa: "living", tv: "living", media: "living", game: "living", bed: "bedroom", kitchen: "kitchen", oven: "kitchen", fridge: "kitchen", dining: "dining", bath: "bath", shower: "bath", briefcase: "office", monitor: "office", book: "office", child: "kids", laundry: "laundry", dryer: "laundry", car: "garage", garage: "garage", tree: "outdoor", pool: "outdoor", stairs: "hall", door: "hall" };

export function roomKind(name: string, icon?: string): RoomKind {
  if (icon && ICONS[icon]) return ICONS[icon];
  const plain = name.toLowerCase();
  return KINDS.find(([, words]) => words.test(plain))?.[0] ?? "other";
}

/** Rooms that usually flow into each other: the wall between them stays mostly open. */
const FLOWS = new Set<RoomKind>(["living", "kitchen", "dining", "hall"]);
/** How readily a room leads to others: people walk through a hall, not through a bathroom. */
const THROUGH: Record<RoomKind, number> = { hall: 0, living: 1, dining: 2, kitchen: 3, other: 4, outdoor: 9, office: 6, laundry: 7, garage: 7, bedroom: 7, kids: 8, bath: 10 };

/** A whole wall, in metres, and the low border around a garden. */
export const FULL = 2.1;
const BORDER = 0.5;
/** What can stand in the place of a wall, and how high each one is when nobody says. */
export const WALL_LOOKS: Record<WallLook, number> = { bars: 1.1, rails: 1.1, picket: 0.9, boards: 1.5, glass: 1.1, wire: 1.8, hedge: 1.2 };
export const highOfWall = (part: Part) => part.high ?? (part.look ? WALL_LOOKS[part.look] : part.open ? BORDER : FULL);
const lookOf = (part: Part): Partial<Wall> => (part.look ? { look: part.look, high: highOfWall(part) } : part.high != null && (part.open || part.high < FULL) ? { high: part.high } : {});
/** The width that says "all of it". */
export const ALL = 30;

interface Door extends Box { along: "x" | "z" }
interface Edge { x1: number; z1: number; x2: number; z2: number; a: number; b: number; along: "x" | "z" }

/** `aspect`: how wide a cell of the plan's grid is for its height (a background image can stretch it). */
/** `own`: the doors, walls and furniture somebody changed; the rest is worked out. `others`: the same of the other floors, for the colors of the outside. */
export function buildHouse(list: PlanRoom[], aspect = 1, own?: HomeDeckHouse, cards: CarCards = [], others: Array<HomeDeckHouse | undefined> = []): House3D {
  const rooms = list.filter((room) => room.rects.length > 0);
  const owner = new Int16Array(COLS * ROWS).fill(-1);
  rooms.forEach((room, index) => {
    for (const rect of room.rects) {
      for (let y = Math.max(0, Math.round(rect.y)); y < Math.min(ROWS, Math.round(rect.y + rect.h)); y += 1) {
        for (let x = Math.max(0, Math.round(rect.x)); x < Math.min(COLS, Math.round(rect.x + rect.w)); x += 1) if (owner[y * COLS + x] < 0) owner[y * COLS + x] = index;
      }
    }
  });
  closeGaps(owner);
  const cells = owner.reduce((sum, value) => sum + (value >= 0 ? 1 : 0), 0);
  // Plans have no scale: a home of this many rooms gets a believable area.
  const dz = cells > 0 ? Math.sqrt((9 + 14.5 * rooms.length) / (cells * aspect)) : 0.3;
  const dx = dz * aspect;
  const at = (x: number, y: number) => (x < 0 || y < 0 || x >= COLS || y >= ROWS ? -1 : owner[y * COLS + x]);
  const toBox = (x: number, y: number, w: number, h: number): Box => ({ x: x * dx, z: y * dz, w: w * dx, d: h * dz });

  const made: House3DRoom[] = [];
  const order: number[] = [];
  rooms.forEach((room, index) => {
    const parts = floorOf(owner, index);
    if (parts.length === 0) return;
    const [mx, my, mw, mh] = largest(owner, index, dx, dz);
    // Device spots are kept on the rectangle around the room as drawn.
    const left = Math.min(...room.rects.map((r) => r.x)); const top = Math.min(...room.rects.map((r) => r.y));
    const right = Math.max(...room.rects.map((r) => r.x + r.w)); const bottom = Math.max(...room.rects.map((r) => r.y + r.h));
    order.push(index);
    made.push({ id: room.id, name: room.name, kind: ROOM_KINDS.find((kind) => kind === own?.kinds?.[room.id]) ?? roomKind(room.name, room.icon), box: toBox(left, top, right - left, bottom - top), main: toBox(mx, my, mw, mh), floor: parts.map(([x, y, w, h]) => toBox(x, y, w, h)) });
  });
  const roomOf = (index: number) => (index < 0 ? undefined : made[order.indexOf(index)]);

  const edges = edgesOf(at).map((edge) => ({ ...edge, x1: edge.x1 * dx, x2: edge.x2 * dx, z1: edge.z1 * dz, z2: edge.z2 * dz }));
  const lines: Line[] = edges.map((edge) => ({ along: edge.along, at: edge.along === "x" ? edge.z1 : edge.x1, from: edge.along === "x" ? edge.x1 : edge.z1, to: edge.along === "x" ? edge.x2 : edge.z2, out: edge.a < 0 || edge.b < 0, rooms: [roomOf(edge.a)?.id, roomOf(edge.b)?.id].filter((id): id is string => Boolean(id)), open: [edge.a, edge.b].every((index) => (roomOf(index)?.kind ?? "outdoor") === "outdoor") }));
  const parts: Part[] = [];
  if (own?.parts) own.parts.forEach((part, i) => parts.push({ id: String(i), type: part.t, x: part.x * dx, z: part.y * dz, along: part.s ? "z" : "x", w: part.w, flip: part.f ?? 0, ...(part.c ? { covers: part.c } : {}), ...(part.k && Object.hasOwn(WALL_LOOKS, part.k) ? { look: part.k as WallLook } : {}), ...(part.h ? { high: part.h } : {}) }));
  else {
    const doors = new Map<Edge, [number, number]>();
    placeDoors(edges, (index) => roomOf(index)?.kind, order, doors);
    for (const [edge, [from, to]] of doors) parts.push({ id: String(parts.length), type: "open", along: edge.along, x: edge.along === "x" ? (from + to) / 2 : edge.x1, z: edge.along === "x" ? edge.z1 : (from + to) / 2, w: to - from, flip: 0 });
    // A room with curtains has windows for them.
    for (const room of made) {
      if (room.kind === "outdoor" || room.kind === "garage") continue;
      for (let left = Math.min(3, rooms.find((item) => item.id === room.id)?.covers ?? 0); left > 0; left -= 1) {
        const part = newPart({ rooms: made, lines, parts }, room, "window", true);
        if (part.id === "none") break;
        parts.push({ ...part, id: String(parts.length) });
      }
    }
  }

  // Extra walls reach the ones near their ends and line up with the one they continue.
  for (const part of parts) if (part.type === "wall") Object.assign(part, fitWall({ lines, parts }, part));

  // When the rooms are drawn again, a door left in the air goes to the nearest wall.
  if (own?.parts) {
    const roomNear = (x: number, z: number) => made.some(({ floor }) => floor.some((box) => x > box.x - 0.5 && x < box.x + box.w + 0.5 && z > box.z - 0.5 && z < box.z + box.d + 0.5));
    const spans = [...lines, ...parts.filter((part) => part.type === "wall").map((part) => { const middle = part.along === "x" ? part.x : part.z; return { along: part.along, at: part.along === "x" ? part.z : part.x, from: middle - part.w / 2, to: middle + part.w / 2 }; })];
    for (const part of [...parts]) {
      if (part.type === "wall") { if (!roomNear(part.x, part.z)) parts.splice(parts.indexOf(part), 1); continue; }
      const middle = part.along === "x" ? part.x : part.z; const at = part.along === "x" ? part.z : part.x;
      if (spans.some((line) => line.along === part.along && Math.abs(line.at - at) < Math.max(dx, dz) * 0.5 && middle > line.from && middle < line.to)) continue;
      let least = 1.4;
      let spot: Pick<Part, "along" | "x" | "z"> | null = null;
      for (const line of part.type === "line" ? lines : spans) {
        const half = Math.min(part.w / 2 + 0.1, (line.to - line.from) / 2);
        const along = Math.max(line.from + half, Math.min(line.to - half, line.along === "x" ? part.x : part.z));
        const place = line.along === "x" ? { x: along, z: line.at } : { x: line.at, z: along };
        const gap = Math.hypot(place.x - part.x, place.z - part.z) + (line.along === part.along ? 0 : 0.8);
        if (gap < least) { least = gap; spot = { along: line.along, ...place }; }
      }
      if (spot) Object.assign(part, spot); else parts.splice(parts.indexOf(part), 1);
    }
  }

  // A changed wall between rooms lies on its line, all of it or a stretch.
  for (const part of [...parts]) {
    if (part.type !== "line") continue;
    const middle = part.along === "x" ? part.x : part.z; const at = part.along === "x" ? part.z : part.x;
    const line = lines.find((item) => item.along === part.along && Math.abs(item.at - at) < Math.max(dx, dz) * 0.5 && middle > item.from && middle < item.to);
    if (!line) { parts.splice(parts.indexOf(part), 1); continue; }
    const whole = part.w >= ALL - 1 || part.w >= line.to - line.from - 0.08;
    const from = whole ? line.from : Math.max(line.from, middle - part.w / 2); const to = whole ? line.to : Math.min(line.to, middle + part.w / 2);
    Object.assign(part, { whole, open: line.open, w: to - from }, line.along === "x" ? { x: (from + to) / 2, z: line.at } : { x: line.at, z: (from + to) / 2 });
  }

  const walls: Wall[] = [];
  const openings: Door[] = [];
  const windows: Box[] = parts.filter((part) => part.type === "window").map((part) => (part.along === "x" ? { x: part.x - part.w / 2, z: part.z - 0.5, w: part.w, d: 1 } : { x: part.x - 0.5, z: part.z - part.w / 2, w: 1, d: part.w }));
  const near = Math.max(dx, dz) * 0.5;
  /** Draws a line of wall with its openings cut out. */
  const build = (along: "x" | "z", at: number, start: number, end: number, look: Partial<Wall>) => {
    const cuts = parts.filter((part) => part.type !== "wall" && part.type !== "line" && part.along === along && Math.abs((along === "x" ? part.z : part.x) - at) < near)
      .map((part) => { const middle = along === "x" ? part.x : part.z; return { part, from: Math.max(start, middle - part.w / 2), to: Math.min(end, middle + part.w / 2) }; })
      .filter((cut) => cut.to - cut.from > 0.05).sort((a, b) => a.from - b.from);
    const piece = (from: number, to: number, more: Partial<Wall> = {}) => {
      if (to - from < 0.06) return;
      walls.push({ ...(along === "x" ? { x1: from, z1: at, x2: to, z2: at } : { x1: at, z1: from, x2: at, z2: to }), ...look, ...more });
    };
    let done = start;
    for (const { part, from, to } of cuts) {
      if (to <= done) continue;
      piece(done, from);
      const begin = Math.max(done, from);
      if (part.type === "window") piece(begin, to, look.fence || look.look || look.high ? {} : { window: true });
      else {
        if (part.type === "door") walls.push({ ...(along === "x" ? { x1: begin, z1: at, x2: to, z2: at } : { x1: at, z1: begin, x2: at, z2: to }), ...look, door: true, flip: part.flip });
        openings.push(along === "x" ? { x: begin, z: at - 0.75, w: to - begin, d: 1.5, along } : { x: at - 0.75, z: begin, w: 1.5, d: to - begin, along });
      }
      done = to;
    }
    piece(done, end);
  };
  edges.forEach((edge, i) => {
    const a = roomOf(edge.a); const b = roomOf(edge.b);
    const inA = Boolean(a && a.kind !== "outdoor"); const inB = Boolean(b && b.kind !== "outdoor");
    // `a` is the room on the left of (or above) the line, `b` the one on the right (or below).
    const side: [number, number] = edge.along === "x" ? [0, 1] : [1, 0];
    const out = inA === inB ? undefined : inA ? side : ([-side[0], -side[1]] as [number, number]);
    const line = lines[i]; const look: Partial<Wall> = { ...(out ? { out } : {}), ...(!inA && !inB ? { fence: true } : {}) };
    const changed = parts.filter((part) => part.type === "line" && part.along === line.along && Math.abs((line.along === "x" ? part.z : part.x) - line.at) < 0.001)
      .map((part) => { const middle = line.along === "x" ? part.x : part.z; return { part, from: middle - part.w / 2, to: middle + part.w / 2 }; }).filter(({ from, to }) => from > line.from - 0.01 && to < line.to + 0.01)
      // A stretch goes over what covers more.
      .sort((a, b) => a.part.w - b.part.w);
    const marks = [line.from, line.to];
    for (const { from, to } of changed) for (const mark of [from, to]) if (marks.every((known) => Math.abs(known - mark) > 0.08)) marks.push(mark);
    marks.sort((a, b) => a - b);
    for (let k = 1; k < marks.length; k += 1) { const middle = (marks[k - 1] + marks[k]) / 2; const over = changed.find(({ from, to }) => middle > from && middle < to); build(line.along, line.at, marks[k - 1], marks[k], { ...look, ...(over ? lookOf(over.part) : {}) }); }
  });
  const extra: Array<Pick<Line, "along" | "at" | "from" | "to">> = [];
  for (const part of parts) {
    if (part.type !== "wall") continue;
    const middle = part.along === "x" ? part.x : part.z; const at = part.along === "x" ? part.z : part.x;
    // Over another wall it adds only what sticks out of it.
    let spans: Array<[number, number]> = [[middle - part.w / 2, middle + part.w / 2]];
    for (const line of [...lines, ...extra]) {
      if (line.along !== part.along || Math.abs(line.at - at) > 0.02) continue;
      spans = spans.flatMap(([from, to]): Array<[number, number]> => (line.to <= from || line.from >= to ? [[from, to]] : ([[from, line.from], [line.to, to]] as Array<[number, number]>).filter(([a, b]) => b - a > 0.05)));
    }
    for (const [from, to] of spans) build(part.along, at, from, to, lookOf(part));
    extra.push({ along: part.along, at, from: middle - part.w / 2, to: middle + part.w / 2 });
  }

  const xs = made.flatMap((room) => room.floor.flatMap((part) => [part.x, part.x + part.w]));
  const zs = made.flatMap((room) => room.floor.flatMap((part) => [part.z, part.z + part.d]));
  const bounds = made.length > 0 ? { x: Math.min(...xs), z: Math.min(...zs), w: Math.max(...xs) - Math.min(...xs), d: Math.max(...zs) - Math.min(...zs) } : { x: 0, z: 0, w: 8, d: 6 };
  for (const room of made) { const paint = roomPaint(own, room); if (paint) room.paint = paint; }
  const paint = outsidePaint(own, others);
  return {
    rooms: made, walls, bounds, parts, lines, ...(paint ? { paint } : {}),
    sides: lines.flatMap((line, i): Part[] => {
      const middle = (line.from + line.to) / 2; const spot = line.along === "x" ? { x: middle, z: line.at } : { x: line.at, z: middle };
      if (parts.some((part) => part.type === "line" && part.whole && part.along === line.along && Math.hypot(part.x - spot.x, part.z - spot.z) < 0.01)) return [];
      return [{ id: `line|${i}`, type: "line", along: line.along, ...spot, w: line.to - line.from, flip: 0, whole: true, open: line.open }];
    }), height: own?.height ?? 1, cell: { x: dx, z: dz },
    pieces: lift(withCars(made.flatMap((room) => {
      const mine = own?.pieces?.[room.id];
      return (mine ? mine.map((piece) => placed(piece, room, dx, dz)) : furnish(room, openings, windows)).map((piece, i) => ({ ...piece, id: `${room.id}|${i}`, ...(room.paint?.wood || room.paint?.fabric ? { room: { wood: room.paint.wood, fabric: room.paint.fabric } } : {}) }));
    }), made, cards)),
    roomAt: (x, z) => roomOf(at(Math.floor(x / dx), Math.floor(z / dz))) ?? null,
  };
}

/** The cars somebody chose, in their real measures (smaller only when the garage is too small for them). */
function withCars(pieces: Piece[], rooms: House3DRoom[], cards: CarCards): Piece[] {
  const followed = new Set(pieces.map((piece) => piece.v));
  const free = cards.filter((card) => !followed.has(card.id));
  let turn = 0;
  return pieces.map((piece) => {
    if (piece.kind !== "car" && piece.kind !== "suv") return piece;
    const look = piece.v ? carLook(piece, cards) : carLook(piece, free, piece.m === undefined ? turn++ : 0);
    if (!look) return piece;
    const room = rooms.find((item) => piece.id?.startsWith(`${item.id}|`));
    const size = room && room.kind !== "outdoor" ? Math.min(1, Math.max(0.72, Math.min((Math.max(room.main.w, room.main.d) - 0.3) / look.l, (Math.min(room.main.w, room.main.d) - 0.3) / look.w))) : 1;
    const { h: _h, sx: _x, sy: _y, sz: _z, ...rest } = piece;
    const car = { ...look, l: look.l * size, w: look.w * size, h: look.h * size };
    // A longer car than the one drawn before would go through the wall behind it.
    const main = room?.main; const turn90 = Math.abs(Math.sin(piece.turn ?? 0));
    if (main && (turn90 < 0.05 || turn90 > 0.95) && rest.x > main.x && rest.x < main.x + main.w && rest.z > main.z && rest.z < main.z + main.d) {
      const [w, d] = turn90 > 0.5 ? [car.l, car.w] : [car.w, car.l];
      const within = (at: number, from: number, long: number, long2: number) => (long < long2 + 0.2 ? from + long / 2 : Math.min(from + long - long2 / 2 - 0.1, Math.max(from + long2 / 2 + 0.1, at)));
      rest.x = within(rest.x, main.x, main.w, w); rest.z = within(rest.z, main.z, main.d, d);
    }
    return { ...rest, car };
  });
}

/** How high each piece stands: where somebody put it, on the wall, or on top of what is under it. */
function lift(pieces: Piece[]): Piece[] {
  const tops = pieces.flatMap((piece) => { const { d, flat, w } = itemOf(piece.kind); return flat ? [{ piece, flat, w: (piece.w ?? w) / 2, d: (piece.d ?? d) / 2 }] : []; });
  return pieces.map((piece) => {
    const item = itemOf(piece.kind);
    let y = piece.y ?? item.up ?? 0;
    if (item.small && piece.y == null) for (const top of tops) {
      const dx = piece.x - top.piece.x; const dz = piece.z - top.piece.z;
      const cos = Math.cos(top.piece.turn ?? 0); const sin = Math.sin(top.piece.turn ?? 0);
      if (Math.abs(dx * cos - dz * sin) < top.w && Math.abs(dx * sin + dz * cos) < top.d) y = Math.max(y, (top.piece.y ?? 0) + top.flat * (top.piece.sy ?? 1));
    }
    // Something else raised against a wall hangs on it too.
    return { ...piece, y, hang: Boolean(item.hang || (item.back && !item.small && y > 0.5)) };
  });
}

/** A saved piece, in its room. */
function placed(piece: HomeDeckHousePiece, room: House3DRoom, dx: number, dz: number): Piece {
  const item = itemOf(piece.k);
  const w = piece.w ?? item.w; const d = piece.d ?? item.d;
  return { kind: piece.k, x: room.box.x + piece.x * dx, z: room.box.z + piece.y * dz, turn: ((piece.r ?? 0) * Math.PI) / 180, w, d, ...(item.fit ? {} : { sx: w / item.w }), ...(item.fit === "wd" ? {} : { sz: d / item.d }), ...(piece.h ? { h: piece.h, sy: piece.h / highOf(item, w) } : {}), ...(piece.e == null ? {} : { y: piece.e, raised: true }), ...(piece.m == null ? {} : { m: piece.m }), ...(piece.c ? { c: piece.c } : {}), ...(piece.v ? { v: piece.v } : {}), ...(piece.p ? { p: piece.p } : {}), ...(piece.t ? { t: piece.t } : {}) };
}

const round = (value: number) => Math.round(value * 1000) / 1000;
/** The furniture of a room as it stands, ready to be saved and changed. */
export function keepPieces(house: House3D, roomId: string): HomeDeckHousePiece[] {
  const room = house.rooms.find((item) => item.id === roomId);
  if (!room) return [];
  return house.pieces.filter((piece) => piece.id?.startsWith(`${roomId}|`)).map((piece) => {
    const turn = Math.round(((piece.turn ?? 0) * 180) / Math.PI);
    return { k: piece.kind, x: round((piece.x - room.box.x) / house.cell.x), y: round((piece.z - room.box.z) / house.cell.z), r: ((turn % 360) + 360) % 360, ...(piece.w ? { w: round(piece.w) } : {}), ...(piece.d ? { d: round(piece.d) } : {}), ...(piece.h ? { h: round(piece.h) } : {}), ...(piece.raised ? { e: round(piece.y ?? 0) } : {}), ...(piece.m == null ? {} : { m: piece.m }), ...(piece.c ? { c: piece.c } : {}), ...(piece.v ? { v: piece.v } : {}), ...(piece.p ? { p: piece.p } : {}), ...(piece.t ? { t: piece.t } : {}) };
  });
}
export const keepPart = (part: Part, cell: House3D["cell"]): HomeDeckHousePart => ({ t: part.type, x: round(part.x / cell.x), y: round(part.z / cell.z), s: part.along === "x" ? 0 : 1, w: part.whole ? ALL : round(part.w), ...(part.look ? { k: part.look } : {}), ...(part.high ? { h: round(part.high) } : {}), ...(part.flip ? { f: part.flip } : {}), ...(part.covers ? { c: part.covers } : {}) });

const WALL = 0.11;

/** Where a new piece goes: against the wall it was dropped by, or the emptiest place of the room. */
export function settle(house: House3D, room: House3DRoom, kind: string, drop?: { x: number; z: number }): HomeDeckHousePiece {
  const { back, d, small, w } = itemOf(kind);
  const spots: Array<{ x: number; z: number; turn: number }> = [];
  if (small && !drop) {
    // On a table or a counter of the room that has nothing on it yet.
    const here = house.pieces.filter((piece) => piece.id?.startsWith(`${room.id}|`));
    const free = here.filter((piece) => { const { flat } = itemOf(piece.kind); return flat && flat < 1.2; }).map((piece) => ({ piece, on: here.filter((other) => itemOf(other.kind).small && Math.hypot(other.x - piece.x, other.z - piece.z) < (piece.w ?? 1) / 2).length })).sort((a, b) => a.on - b.on)[0];
    if (free) {
      const { piece, on } = free; const off = (on % 2 ? 1 : -1) * Math.ceil(on / 2) * 0.35;
      const turn = Math.round(((piece.turn ?? 0) * 180) / Math.PI);
      return { k: kind, x: round((piece.x + Math.cos(piece.turn ?? 0) * off - room.box.x) / house.cell.x), y: round((piece.z - Math.sin(piece.turn ?? 0) * off - room.box.z) / house.cell.z), r: ((turn % 360) + 360) % 360 };
    }
  }
  if (back && !(small && drop)) {
    const inner = house.parts.filter((part) => part.type === "wall").map((part) => { const middle = part.along === "x" ? part.x : part.z; return { along: part.along, at: part.along === "x" ? part.z : part.x, from: middle - part.w / 2, to: middle + part.w / 2, rooms: [room.id] }; });
    for (const line of [...house.lines.filter((item) => item.rooms.includes(room.id)), ...inner]) {
      if (line.to - line.from < w * 0.7) continue;
      for (const side of [1, -1]) {
        const off = line.at + side * (WALL + d / 2);
        const turn = line.along === "x" ? (side > 0 ? 0 : 180) : side > 0 ? 90 : 270;
        const half = Math.min(w / 2 + WALL, (line.to - line.from) / 2);
        const places = drop ? [line.along === "x" ? drop.x : drop.z] : [0, 0.25, 0.5, 0.75, 1].map((at) => line.from + half + (line.to - line.from - 2 * half) * at);
        for (const at of places) { const along = Math.min(line.to - half, Math.max(line.from + half, at)); spots.push(line.along === "x" ? { x: along, z: off, turn } : { x: off, z: along, turn }); }
      }
    }
  } else if (!drop) for (const fx of [0.5, 0.25, 0.75]) for (const fz of [0.5, 0.25, 0.75]) spots.push({ x: room.main.x + room.main.w * fx, z: room.main.z + room.main.d * fz, turn: 0 });
  const inside = spots.filter((spot) => house.roomAt(spot.x, spot.z)?.id === room.id);
  let best = drop ? { ...drop, turn: 0 } : { x: room.main.x + room.main.w / 2, z: room.main.z + room.main.d / 2, turn: 0 };
  if (drop) {
    let least = d / 2 + 0.7;
    for (const spot of inside) { const gap = Math.hypot(spot.x - drop.x, spot.z - drop.z); if (gap < least) { least = gap; best = spot; } }
  } else {
    let most = -1;
    const busy = [...house.pieces.filter((piece) => !piece.kind.endsWith("rug")).map((piece) => ({ x: piece.x, z: piece.z, r: Math.max(piece.w ?? itemOf(piece.kind).w, piece.d ?? itemOf(piece.kind).d) / 2 })), ...house.parts.filter((part) => part.type !== "wall" && part.type !== "line").map((part) => ({ x: part.x, z: part.z, r: part.w / 2 }))];
    for (const spot of inside) { const gap = Math.min(3, ...busy.map((item) => Math.hypot(item.x - spot.x, item.z - spot.z) - item.r)); if (gap > most + 0.02) { most = gap; best = spot; } }
  }
  return { k: kind, x: round((best.x - room.box.x) / house.cell.x), y: round((best.z - room.box.z) / house.cell.z), ...(best.turn ? { r: best.turn } : {}) };
}

/** A new door, window, passage or wall for a room, where there is space for it. `auto`: only in a wall to the
 * outside (id "none" without one), better one whose inner side the opening view shows. */
export function newPart(house: Pick<House3D, "rooms" | "lines" | "parts">, room: House3DRoom, type: Part["type"], auto = false): Part {
  if (type === "wall") {
    const { main } = room;
    const across = main.w >= main.d;
    return fitWall(house, { id: "", type, flip: 0, along: across ? "z" : "x", x: main.x + main.w / 2, z: main.z + main.d / 2, w: across ? main.d : main.w });
  }
  const mine = house.lines.filter((line) => line.rooms.includes(room.id));
  const outside = (line: Line) => line.out || line.rooms.some((id) => id !== room.id && house.rooms.find((item) => item.id === id)?.kind === "outdoor");
  const wanted = mine.filter((line) => (type === "window" ? outside(line) : !line.out));
  if (auto && !wanted.some((line) => line.to - line.from > 1)) return { id: "none", type, along: "x", x: 0, z: 0, w: 0, flip: 0 };
  const w = type === "window" ? 1.4 : type === "door" ? 0.85 : 1.2;
  let best: Part = { id: "", type, along: "x", x: room.box.x + room.box.w / 2, z: room.box.z, w, flip: 0 }; let most = -Infinity;
  for (const line of wanted.length ? wanted : mine) for (const at of [0.5, 0.25, 0.75, 0.12, 0.88]) {
    const wide = Math.min(w, (line.to - line.from) * 0.9);
    const half = wide / 2 + 0.1;
    const along = Math.max(line.from + half, Math.min(line.to - half, line.from + (line.to - line.from) * at));
    const spot = line.along === "x" ? { x: along, z: line.at } : { x: line.at, z: along };
    const gap = Math.min(4, ...house.parts.filter((part) => part.type !== "line").map((part) => Math.hypot(part.x - spot.x, part.z - spot.z) - part.w / 2)) + wide - (at === 0.5 ? 0 : 0.2) + (auto && (line.along === "x" ? line.at < room.main.z + 0.5 : line.at > room.main.x + room.main.w - 0.5) ? 1.5 : 0);
    if (gap > most) { most = gap; best = { id: "", type, along: line.along, ...spot, w: wide, flip: 0 }; }
  }
  return best;
}

/** An extra wall reaches the walls near its ends, and lines up with one it continues or runs beside. */
export function fitWall(house: Pick<House3D, "lines" | "parts">, part: Part): Part {
  if (part.type !== "wall") return part;
  const middle = part.along === "x" ? part.x : part.z; const start = part.along === "x" ? part.z : part.x;
  let at = start;
  let from = middle - part.w / 2; let to = middle + part.w / 2;
  const others = [...house.lines, ...house.parts.filter((item) => item.type === "wall" && item.id !== part.id).map((item) => { const mid = item.along === "x" ? item.x : item.z; return { along: item.along, at: item.along === "x" ? item.z : item.x, from: mid - item.w / 2, to: mid + item.w / 2 }; })];
  let near = 0.16;
  for (const line of others) {
    const gap = Math.abs(line.at - start);
    if (line.along === part.along && gap < near && line.from < to + 0.3 && line.to > from - 0.3) { near = gap; at = line.at; }
  }
  const across = others.filter((line) => line.along !== part.along && at > line.from - 0.3 && at < line.to + 0.3);
  const reach = (end: number) => { let best = end; let least = 0.35; for (const line of across) if (Math.abs(line.at - end) < least) { least = Math.abs(line.at - end); best = line.at; } return best; };
  const ends = [reach(from), reach(to)];
  if (ends[1] - ends[0] >= 0.3) [from, to] = ends;
  return { ...part, w: to - from, ...(part.along === "x" ? { x: (from + to) / 2, z: at } : { x: at, z: (from + to) / 2 }) };
}

/** Rooms drawn with a sliver between them are neighbours: the sliver goes to the room before it. */
function closeGaps(owner: Int16Array) {
  const line = (count: number, index: (i: number) => number) => {
    let last = -1;
    for (let i = 0; i < count; i += 1) {
      if (owner[index(i)] < 0) continue;
      if (last >= 0 && i - last > 1 && i - last <= 3) for (let k = last + 1; k < i; k += 1) owner[index(k)] = owner[index(last)];
      last = i;
    }
  };
  for (let y = 0; y < ROWS; y += 1) line(COLS, (x) => y * COLS + x);
  for (let x = 0; x < COLS; x += 1) line(ROWS, (y) => y * COLS + x);
}

type Cells = [number, number, number, number];

/** A room's cells as a few rectangles. */
function floorOf(owner: Int16Array, index: number): Cells[] {
  const done = new Uint8Array(owner.length);
  const free = (x: number, y: number) => owner[y * COLS + x] === index && !done[y * COLS + x];
  const parts: Cells[] = [];
  for (let y = 0; y < ROWS; y += 1) for (let x = 0; x < COLS; x += 1) {
    if (!free(x, y)) continue;
    let w = 1; while (x + w < COLS && free(x + w, y)) w += 1;
    let h = 1; while (y + h < ROWS && Array.from({ length: w }, (_, i) => free(x + i, y + h)).every(Boolean)) h += 1;
    for (let j = 0; j < h; j += 1) done.fill(1, (y + j) * COLS + x, (y + j) * COLS + x + w);
    parts.push([x, y, w, h]);
  }
  return parts;
}

function largest(owner: Int16Array, index: number, dx: number, dz: number): Cells {
  const height = new Int16Array(COLS);
  let best: Cells = [0, 0, 1, 1]; let score = 0;
  for (let y = 0; y < ROWS; y += 1) {
    for (let x = 0; x < COLS; x += 1) height[x] = owner[y * COLS + x] === index ? height[x] + 1 : 0;
    for (let x = 0; x < COLS; x += 1) {
      let low = height[x];
      for (let end = x; end < COLS && height[end] > 0; end += 1) {
        low = Math.min(low, height[end]);
        const w = end - x + 1;
        // Square-ish rooms are easier to furnish than long strips of the same area.
        const value = w * low * Math.min(1, (0.6 * Math.min(w * dx, low * dz)) + 0.2);
        if (value > score) { score = value; best = [x, y - low + 1, w, low]; }
      }
    }
  }
  return best;
}

/** Every line between two different rooms, or a room and the outside, in grid units. */
function edgesOf(at: (x: number, y: number) => number): Edge[] {
  const edges: Edge[] = [];
  const scan = (lines: number, length: number, pair: (line: number, i: number) => [number, number], make: (line: number, from: number, to: number) => Omit<Edge, "a" | "b">) => {
    for (let line = 0; line <= lines; line += 1) {
      let from = 0; let now: [number, number] = [-1, -1];
      for (let i = 0; i <= length; i += 1) {
        const next: [number, number] = i < length ? pair(line, i) : [-1, -1];
        if (next[0] === now[0] && next[1] === now[1]) continue;
        if (now[0] !== now[1]) edges.push({ ...make(line, from, i), a: now[0], b: now[1] });
        from = i; now = next;
      }
    }
  };
  scan(ROWS, COLS, (y, x) => [at(x, y - 1), at(x, y)], (y, from, to) => ({ x1: from, x2: to, z1: y, z2: y, along: "x" }));
  scan(COLS, ROWS, (x, y) => [at(x - 1, y), at(x, y)], (x, from, to) => ({ x1: x, x2: x, z1: from, z2: to, along: "z" }));
  return edges;
}

/** Each room opens once toward the rest of the house, through the rooms people walk through. */
function placeDoors(edges: Edge[], kindOf: (index: number) => RoomKind | undefined, rooms: number[], doors: Map<Edge, [number, number]>) {
  const length = (edge: Edge) => edge.x2 - edge.x1 + edge.z2 - edge.z1;
  const inner = edges.filter((edge) => edge.a >= 0 && edge.b >= 0 && length(edge) > 1.05);
  const longest = new Map<string, Edge>();
  for (const edge of inner) {
    const key = [Math.min(edge.a, edge.b), Math.max(edge.a, edge.b)].join();
    const known = longest.get(key);
    if (!known || length(edge) > length(known)) longest.set(key, edge);
  }
  const links = [...longest.values()];
  const open = (edge: Edge) => {
    const a = kindOf(edge.a)!; const b = kindOf(edge.b)!;
    const size = length(edge);
    const wide = FLOWS.has(a) && FLOWS.has(b) && size > 1.9;
    const width = wide ? Math.min(size - 0.7, 3.4) : 0.95;
    const start = edge.along === "x" ? edge.x1 : edge.z1;
    // A plain door sits near one end of the wall, which leaves the rest of it for furniture.
    const from = wide ? start + (size - width) / 2 : start + Math.min(0.45, (size - width) / 2);
    doors.set(edge, [from, from + width]);
  };
  const reached = new Set<number>();
  for (const first of [...rooms].sort((a, b) => THROUGH[kindOf(a)!] - THROUGH[kindOf(b)!])) {
    if (reached.has(first)) continue;
    reached.add(first);
    for (;;) {
      let best: { edge: Edge; cost: number; to: number } | null = null;
      for (const edge of links) {
        const inA = reached.has(edge.a); if (inA === reached.has(edge.b)) continue;
        const cost = THROUGH[kindOf(inA ? edge.a : edge.b)!] - Math.min(4, length(edge)) * 0.2;
        if (!best || cost < best.cost) best = { edge, cost, to: inA ? edge.b : edge.a };
      }
      if (!best) break;
      open(best.edge);
      reached.add(best.to);
    }
  }
  for (const edge of links) if (!doors.has(edge) && FLOWS.has(kindOf(edge.a)!) && FLOWS.has(kindOf(edge.b)!)) open(edge);
}

/* ---------- furniture ---------- */

type Side = "N" | "S" | "W" | "E";
const TURN: Record<Side, number> = { N: 0, S: Math.PI, W: Math.PI / 2, E: -Math.PI / 2 };
const FACE: Record<Side, [number, number]> = { N: [0, 1], S: [0, -1], W: [1, 0], E: [-1, 0] };
const OPPOSITE: Record<Side, Side> = { N: "S", S: "N", W: "E", E: "W" };
/** Width along the wall and depth of each piece. */
const SIZE: Record<string, [number, number]> = {
  sofa: [2.4, 0.92], bed: [1.8, 2.2], nightstand: [0.5, 0.46], drawers: [1.3, 0.44], shelf: [1.5, 0.36], desk: [1.8, 0.82], counter: [3, 0.66], fridge: [0.84, 0.74], toilet: [0.5, 0.75],
  sink: [0.78, 0.5], tub: [1.7, 0.82], plant: [0.5, 0.5], wardrobe: [1.6, 0.6], washer: [0.64, 0.64], car: [1.9, 4.2], tree: [1.1, 1.1], table: [1.9, 0.9],
};

interface Put { side: Side; piece: Piece; t: number; w: number; d: number }

/** Too tall to stand in front of a window. */
const HIGH = new Set(["shelf", "wardrobe", "fridge"]);

function furnish(room: House3DRoom, doors: Door[], windows: Box[]): Piece[] {
  const half = THICK / 2 + 0.02;
  const inside: Box = { x: room.main.x + half, z: room.main.z + half, w: room.main.w - half * 2, d: room.main.d - half * 2 };
  const pieces: Piece[] = [];
  const taken: Box[] = [];
  const hits = (a: Box, b: Box, air = 0) => a.x < b.x + b.w + air && a.x + a.w > b.x - air && a.z < b.z + b.d + air && a.z + a.d > b.z - air;
  const free = (box: Box, air = 0) => box.x >= inside.x - 0.01 && box.z >= inside.z - 0.01 && box.x + box.w <= inside.x + inside.w + 0.01 && box.z + box.d <= inside.z + inside.d + 0.01
    && !taken.some((item) => hits(box, item, air)) && !doors.some((door) => hits(box, door));
  const sideLength = (side: Side) => (side === "N" || side === "S" ? inside.w : inside.d);
  const boxAt = (side: Side, t: number, w: number, d: number, off = 0): Box => {
    if (side === "N") return { x: inside.x + t - w / 2, z: inside.z + off, w, d };
    if (side === "S") return { x: inside.x + t - w / 2, z: inside.z + inside.d - d - off, w, d };
    if (side === "W") return { x: inside.x + off, z: inside.z + t - w / 2, w: d, d: w };
    return { x: inside.x + inside.w - d - off, z: inside.z + t - w / 2, w: d, d: w };
  };

  /** Puts a piece against a wall, the first place where it fits. `where`: from the middle out, or from the corners. */
  const wall = (kind: string, sides: Side[], options: { w?: number; where?: "middle" | "corner"; back?: boolean; air?: number; near?: number } = {}): Put | null => {
    const w = options.w ?? SIZE[kind][0]; const d = SIZE[kind][1];
    for (const side of sides) {
      const length = sideLength(side);
      if (length < w) continue;
      const spots = Array.from({ length: Math.floor((length - w) / 0.2) + 1 }, (_, i) => w / 2 + i * 0.2).concat(length - w / 2);
      const aim = options.near ?? length / 2;
      spots.sort((a, b) => (options.where === "corner" ? Math.min(a, length - a) - Math.min(b, length - b) : Math.abs(a - aim) - Math.abs(b - aim)));
      for (const t of spots) {
        const box = boxAt(side, t, w, d);
        if (!free(box, options.air) || (HIGH.has(kind) && windows.some((item) => hits(box, item)))) continue;
        taken.push(box);
        const piece = { kind, x: box.x + box.w / 2, z: box.z + box.d / 2, turn: TURN[side] + (options.back ? Math.PI : 0), w };
        pieces.push(piece);
        return { side, piece, t, w, d };
      }
    }
    return null;
  };
  /** The longest size that fits, for pieces that stretch. */
  const stretch = (kind: string, sides: Side[], sizes: number[], options: Parameters<typeof wall>[2] = {}) => {
    for (const w of sizes) { const put = wall(kind, sides, { ...options, w }); if (put) return put; }
    return null;
  };
  /** A free piece in front of one that is against a wall. */
  const front = (put: Put, kind: string, gap: number, w: number, d: number, options: { turn?: number; soft?: boolean } = {}): boolean => {
    const [fx, fz] = FACE[put.side];
    const away = put.d / 2 + gap;
    const across = put.side === "N" || put.side === "S";
    const box: Box = { x: put.piece.x + fx * (away + d / 2) - (across ? w : d) / 2, z: put.piece.z + fz * (away + d / 2) - (across ? d : w) / 2, w: across ? w : d, d: across ? d : w };
    if (!options.soft && !free(box)) return false;
    if (options.soft && (box.x < inside.x || box.z < inside.z || box.x + box.w > inside.x + inside.w || box.z + box.d > inside.z + inside.d)) return false;
    if (!options.soft) taken.push(box);
    pieces.push({ kind, x: box.x + box.w / 2, z: box.z + box.d / 2, w, d, turn: options.turn ?? TURN[put.side] });
    return true;
  };
  /** A table with its chairs where there is room for both. */
  const table = (): boolean => {
    for (const [w, seats] of [[2.3, 3], [1.5, 2], [0.9, 1]] as const) {
      for (const along of inside.w >= inside.d ? [true, false] : [false, true]) {
        const bw = (along ? w : 0.9) + (along ? 0 : 1.2); const bd = (along ? 0.9 : w) + (along ? 1.2 : 0);
        const spots: Box[] = [];
        for (let x = inside.x; x + bw <= inside.x + inside.w + 0.01; x += 0.3) for (let z = inside.z; z + bd <= inside.z + inside.d + 0.01; z += 0.3) spots.push({ x, z, w: bw, d: bd });
        const cx = inside.x + inside.w / 2; const cz = inside.z + inside.d / 2;
        spots.sort((a, b) => Math.hypot(a.x + bw / 2 - cx, a.z + bd / 2 - cz) - Math.hypot(b.x + bw / 2 - cx, b.z + bd / 2 - cz));
        const spot = spots.find((box) => free(box, 0.15));
        if (!spot) continue;
        taken.push(spot);
        const x = spot.x + bw / 2; const z = spot.z + bd / 2;
        pieces.push({ kind: "rug", x, z, w: w + 0.9, d: 1.9, turn: along ? 0 : Math.PI / 2 }, { kind: "table", x, z, w, d: 0.9, turn: along ? 0 : Math.PI / 2 });
        for (let i = 0; i < seats; i += 1) {
          const off = (i - (seats - 1) / 2) * 0.72;
          pieces.push(along ? { kind: "chair", x: x + off, z: z - 0.7 } : { kind: "chair", x: x - 0.7, z: z + off, turn: Math.PI / 2 }, along ? { kind: "chair", x: x + off, z: z + 0.7, turn: Math.PI } : { kind: "chair", x: x + 0.7, z: z + off, turn: -Math.PI / 2 });
        }
        return true;
      }
    }
    return false;
  };
  const deskSet = (sides: Side[], w: number) => {
    const put = wall("desk", sides, { w, back: true, air: 0.05 });
    if (put) front(put, "officechair", 0.06, 0.56, 0.56, { turn: TURN[put.side] + Math.PI });
    return put;
  };
  const area = inside.w * inside.d;

  switch (room.kind) {
    case "living": {
      const sofa = stretch("sofa", inside.w >= inside.d ? ["E", "W", "N", "S"] : ["N", "S", "E", "W"], [2.6, 2.2, 1.7]);
      if (sofa) {
        front(sofa, "rug", -0.25, 2.6, 2.2, { soft: true });
        front(sofa, "coffee", 0.45, Math.min(1.3, sofa.w * 0.55), 0.75);
        stretch("drawers", [OPPOSITE[sofa.side]], [1.9, 1.4], { near: sofa.t });
      }
      stretch("shelf", ["N", "E", "W"], [2.2, 1.5], { where: "corner", air: 0.1 });
      if (area > 24) table();
      wall("plant", ["E", "W", "S", "N"], { where: "corner" });
      break;
    }
    case "kitchen": {
      const fridge = wall("fridge", ["N", "E", "W"], { where: "corner" });
      const main = stretch("counter", ["N", "E", "W", "S"], [5.4, 4.2, 3.4, 2.6, 2, 1.4], { where: "corner" });
      if (main && main.side !== "S") {
        const [fx, fz] = FACE[main.side];
        pieces.push({ ...main.piece, kind: "uppers", w: main.w * 0.72, x: main.piece.x - fx * 0.13, z: main.piece.z - fz * 0.13 });
      }
      if (main) stretch("counter", (["E", "W", "N"] as Side[]).filter((side) => side !== main.side), [2.8, 2, 1.4], { where: "corner" });
      if (area > 8 || !fridge) table();
      break;
    }
    case "dining": table(); stretch("drawers", ["N", "W", "E"], [1.7, 1.2]); wall("plant", ["N", "E", "W", "S"], { where: "corner" }); break;
    case "bedroom":
    case "kids": {
      const kids = room.kind === "kids";
      const bed = stretch("bed", ["W", "N", "E", "S"], kids ? [1.05] : [1.9, 1.5, 1.1], kids ? { where: "corner" } : {});
      if (bed) {
        const length = sideLength(bed.side);
        for (const way of [-1, 1]) {
          const t = bed.t + way * (bed.w / 2 + 0.36);
          const box = boxAt(bed.side, t, 0.5, 0.46);
          if (t < 0.25 || t > length - 0.25 || !free(box)) continue;
          taken.push(box);
          pieces.push({ kind: "nightstand", x: box.x + box.w / 2, z: box.z + box.d / 2, turn: TURN[bed.side] });
        }
        front(bed, "rug", -1.1, Math.min(2.6, bed.w + 0.9), 1.9, { soft: true });
        if (!kids) stretch("drawers", [OPPOSITE[bed.side]], [1.6, 1.1], { near: bed.t });
      }
      if (kids) { deskSet(["N", "E", "W"], 1.2); stretch("shelf", ["N", "E", "W"], [1.5, 0.8], { where: "corner" }); }
      else stretch("wardrobe", ["N", "E", "W"], [2.1, 1.5, 1], { where: "corner", air: 0.05 });
      wall("plant", ["E", "S", "N", "W"], { where: "corner" });
      break;
    }
    case "bath": stretch("tub", ["N", "E", "W"], [1.7, 1.4], { where: "corner" }); wall("toilet", ["N", "W", "E", "S"], { where: "corner" }); stretch("sink", ["W", "N", "E", "S"], [0.78]); break;
    case "office": deskSet(["N", "W", "E"], area > 9 ? 1.9 : 1.4); if (area > 15) deskSet(["E", "W", "S"], 1.7); stretch("shelf", ["N", "E", "W"], [2, 1.5, 0.8], { where: "corner", air: 0.05 }); stretch("drawers", ["W", "E", "S"], [1.1], { where: "corner" }); wall("plant", ["S", "E", "W", "N"], { where: "corner" }); break;
    case "laundry": wall("washer", ["N", "E", "W"], { where: "corner" }); wall("washer", ["N", "E", "W"], { where: "corner" }); stretch("counter", ["N", "E", "W"], [2, 1.4], { where: "corner" }); break;
    case "garage": {
      const car = wall("car", inside.d >= inside.w ? ["N", "S", "W", "E"] : ["W", "E", "N", "S"]);
      stretch("shelf", ["N", "E", "W"], car ? [1.5, 0.8] : [2.2, 1.5], { where: "corner" });
      break;
    }
    case "outdoor": if (area > 9) table(); wall("tree", ["N", "W", "E"], { where: "corner" }); if (area > 14) wall("tree", ["E", "W", "S"], { where: "corner" }); for (const sides of [["N", "S"], ["W", "E"], ["S", "N"]] as Side[][]) wall("plant", sides, { where: "corner", air: 0.2 }); break;
    case "hall": stretch("drawers", ["N", "W", "E"], [1.2, 0.8]); wall("plant", ["N", "E", "W", "S"], { where: "corner" }); break;
    default: stretch("shelf", ["N", "E", "W"], [1.5, 0.8]); if (area > 9) stretch("sofa", ["W", "E", "S"], [1.7]); wall("plant", ["E", "S", "N", "W"], { where: "corner" });
  }
  return pieces;
}

/* ---------- devices ---------- */

/** Places for devices nobody placed yet: spread evenly over the room. */
export function spread(room: House3DRoom, count: number): Array<{ x: number; z: number }> {
  const { x, z, w, d } = room.main;
  const across = Math.max(1, Math.min(count, Math.round(Math.sqrt((count * w) / d))));
  const down = Math.ceil(count / across);
  return Array.from({ length: count }, (_, i) => {
    const row = Math.floor(i / across);
    const inRow = row === down - 1 ? count - row * across : across;
    return { x: x + ((i % across) + 0.5) * (w / inRow), z: z + (row + 0.5) * (d / down) };
  });
}

/** A saved spot (0–1 across and down the room as drawn) in metres. */
export const spotAt = (room: House3DRoom, spot: { x: number; y: number }) => ({ x: room.box.x + spot.x * room.box.w, z: room.box.z + spot.y * room.box.d });

import type { CSSProperties, PointerEvent as ReactPointerEvent, ReactNode } from "react";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { HomeDeckHouse, HomeDeckHousePart, HomeDeckHousePiece } from "../types/config";
import type { HouseText } from "../plan3d-house-i18n";
import { CATALOG, GROUPS, highOf, itemOf, type Group } from "./catalog";
import { clamp, Icon, type PlanIcon } from "./Controls";
import { COVER_KINDS } from "./covers";
import { fitWall, keepPart, keepPieces, newPart, ROOM_KINDS, settle } from "./house";
import type { Drop, PlanScene } from "./scene";
import type { House3D, Part, RoomKind } from "./types";

// Changing the 3D house: furniture, doors, windows, walls and what each room is. What nobody touched stays
// automatic; a room's furniture (and a floor's doors and walls) become a list of their own at the first change.

type Change = (label: string, next: (now: HomeDeckHouse) => HomeDeckHouse) => void;
export type Section = "pieces" | "parts" | "room";

/** The house being changed: what is on the screen at once, saved a moment later, and the way back. */
export function useHouseDraft(floor: string | undefined, saved: HomeDeckHouse | undefined, save: (floor: string, house: HomeDeckHouse) => void) {
  const [draft, setDraft] = useState<{ floor: string; house: HomeDeckHouse } | null>(null);
  const [past, setPast] = useState<Array<{ floor: string; house: HomeDeckHouse }>>([]);
  const waiting = useRef<{ floor: string; house: HomeDeckHouse } | null>(null);
  const timer = useRef<number | undefined>(undefined);
  const last = useRef({ label: "", at: 0 });
  const saver = useRef(save);
  saver.current = save;
  const now = useRef<HomeDeckHouse>({});
  const own = draft && draft.floor === floor ? draft.house : saved;
  now.current = own ?? {};
  const flush = useCallback(() => {
    window.clearTimeout(timer.current);
    const next = waiting.current;
    if (!next) return;
    waiting.current = null;
    saver.current(next.floor, next.house);
    setDraft(null);
  }, []);
  useEffect(() => flush, [flush, floor]);
  const put = (house: HomeDeckHouse) => {
    if (!floor) return;
    now.current = house;
    waiting.current = { floor, house };
    setDraft(waiting.current);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(flush, 500);
  };
  const change: Change = (label, next) => {
    if (!floor) return;
    // A slider being dragged is one change, not fifty.
    const time = Date.now();
    const before = now.current;
    if (label !== last.current.label || time - last.current.at > 900) setPast((list) => [...list.slice(-39), { floor, house: before }]);
    last.current = { label, at: time };
    put(next(before));
  };
  const back = past.filter((item) => item.floor === floor);
  const undo = () => {
    const step = back[back.length - 1];
    if (!step) return;
    last.current = { label: "", at: 0 };
    setPast((list) => list.filter((item) => item !== step));
    put(step.house);
  };
  return { own, change, undo, canUndo: back.length > 0, flush };
}

interface EditorInput {
  active: boolean;
  house: House3D;
  own: HomeDeckHouse | undefined;
  change: Change;
  undo: () => void;
  roomId?: string;
  onRoom: (roomId: string) => void;
}

/** What is selected, and everything that can be done to it. */
export function useHouseEditor({ active, change, house, onRoom, own, roomId, undo }: EditorInput) {
  const [section, setSectionNow] = useState<Section>("pieces");
  const [chosen, setChosen] = useState<string | null>(null);
  useEffect(() => { setChosen(null); }, [active, section]);
  const setSection = (next: Section) => { setChosen(null); setSectionNow(next); };

  const piece = active && section !== "parts" && chosen ? house.pieces.find((item) => item.id === chosen) ?? null : null;
  const part = active && section === "parts" && chosen ? house.parts.find((item) => item.id === chosen) ?? null : null;
  const splitId = (id: string): [string, number] => { const at = id.lastIndexOf("|"); return [id.slice(0, at), Number(id.slice(at + 1))]; };
  const listOf = (now: HomeDeckHouse, room: string) => now.pieces?.[room] ?? keepPieces(house, room);
  const partsOf = (now: HomeDeckHouse) => now.parts ?? house.parts.map((item) => keepPart(item, house.cell));
  const withList = (now: HomeDeckHouse, room: string, list: HomeDeckHousePiece[]): HomeDeckHouse => ({ ...now, pieces: { ...now.pieces, [room]: list } });

  const setPiece = (id: string, patch: Partial<HomeDeckHousePiece>, label: string) => {
    const [room, index] = splitId(id);
    change(label + id, (now) => withList(now, room, listOf(now, room).map((item, i) => (i === index ? { ...item, ...patch } : item))));
  };
  const setPart = (id: string, patch: Partial<HomeDeckHousePart>, label: string) => change(label + id, (now) => ({ ...now, parts: partsOf(now).map((item, i) => (String(i) === id ? { ...item, ...patch } : item)) }));

  const pick = (id: string | null) => { setChosen(id); if (id && section !== "parts") onRoom(splitId(id)[0]); if (id && section === "room") setSectionNow("pieces"); };
  const drop = (id: string, at: Drop) => {
    if (section === "parts") {
      const old = house.parts.find((item) => item.id === id);
      if (!old) return;
      const next = keepPart(fitWall(house, { ...old, x: at.x, z: at.z, along: at.along ?? old.along }), house.cell);
      setPart(id, next, "drag");
      return;
    }
    const [from, index] = splitId(id);
    const home = house.rooms.find((item) => item.id === from);
    if (!home) return;
    // A piece belongs to the room it stands in, so it goes with that room when the plan changes.
    const room = house.roomAt(at.x, at.z) ?? home;
    const spot = { x: Math.round(((at.x - room.box.x) / house.cell.x) * 1000) / 1000, y: Math.round(((at.z - room.box.z) / house.cell.z) * 1000) / 1000 };
    if (room.id === from) { setPiece(id, spot, "drag"); return; }
    const target = listOf(own ?? {}, room.id).length;
    change(`move${id}`, (now) => {
      const list = listOf(now, from);
      const moved = { ...list[index], ...spot };
      return withList(withList(now, from, list.filter((_, i) => i !== index)), room.id, [...listOf(now, room.id), moved]);
    });
    setChosen(`${room.id}|${target}`);
    onRoom(room.id);
  };
  const add = (kind: string, at?: { x: number; z: number }) => {
    const room = at ? house.roomAt(at.x, at.z) : house.rooms.find((item) => item.id === roomId) ?? house.rooms[0];
    if (!room) return;
    const index = listOf(own ?? {}, room.id).length;
    const made = settle(house, room, kind, at);
    change(`add${Date.now()}`, (now) => withList(now, room.id, [...listOf(now, room.id), made]));
    setSectionNow("pieces");
    setChosen(`${room.id}|${index}`);
    onRoom(room.id);
  };
  const addPart = (type: Part["type"]) => {
    const room = house.rooms.find((item) => item.id === roomId) ?? house.rooms[0];
    if (!room) return;
    const made = keepPart(newPart(house, room, type), house.cell);
    const index = partsOf(own ?? {}).length;
    change(`add${Date.now()}`, (now) => ({ ...now, parts: [...partsOf(now), made] }));
    setChosen(String(index));
  };
  const remove = () => {
    if (!chosen) return;
    if (section === "parts") change(`cut${Date.now()}`, (now) => ({ ...now, parts: partsOf(now).filter((_, i) => String(i) !== chosen) }));
    else { const [room, index] = splitId(chosen); change(`cut${Date.now()}`, (now) => withList(now, room, listOf(now, room).filter((_, i) => i !== index))); }
    setChosen(null);
  };
  const turn = () => {
    if (piece?.id) { const angle = degrees(piece.turn); setPiece(piece.id, { r: (Math.floor(angle / 90 + 0.001) * 90 + 90) % 360 }, `turn${Date.now()}`); return; }
    if (!part) return;
    if (part.type === "wall") setPart(part.id, keepPart(fitWall(house, { ...part, along: part.along === "x" ? "z" : "x" }), house.cell), `turn${Date.now()}`);
    else setPart(part.id, { f: (part.flip + 1) % 4 }, `turn${Date.now()}`);
  };
  const copy = () => {
    if (!piece?.id) return;
    const [room, index] = splitId(piece.id);
    const target = listOf(own ?? {}, room).length;
    // Beside the first one, along its own width.
    const wide = (piece.w ?? itemOf(piece.kind).w) + 0.05; const angle = piece.turn ?? 0;
    const step = { x: (Math.cos(angle) * wide) / house.cell.x, y: (-Math.sin(angle) * wide) / house.cell.z };
    const right = house.roomAt(piece.x + Math.cos(angle) * wide, piece.z - Math.sin(angle) * wide)?.id === room;
    const sign = right ? 1 : -1;
    change(`copy${Date.now()}`, (now) => { const list = listOf(now, room); const one = list[index]; return withList(now, room, [...list, { ...one, x: one.x + step.x * sign, y: one.y + step.y * sign }]); });
    setChosen(`${room}|${target}`);
  };
  const undoIt = () => { setChosen(null); undo(); };

  const keys = useRef<(event: KeyboardEvent) => void>(() => undefined);
  keys.current = (event) => {
    const target = event.composedPath()[0];
    if (target instanceof HTMLElement && (target.matches("input:not([type=range]), textarea, select") || target.isContentEditable)) return;
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "z") { event.preventDefault(); undoIt(); } else if (event.metaKey || event.ctrlKey || event.altKey) return;
    else if (event.key === "Delete" || event.key === "Backspace") { if (chosen) { event.preventDefault(); remove(); } } else if (event.key.toLowerCase() === "r") turn();
    else if (event.key === "Escape") setChosen(null);
  };
  useEffect(() => {
    if (!active) return;
    const listen = (event: KeyboardEvent) => keys.current(event);
    window.addEventListener("keydown", listen);
    return () => window.removeEventListener("keydown", listen);
  }, [active]);

  return { section, setSection, chosen, piece, part, pick, drop, add, addPart, remove, turn, copy, setPiece, setPart, setChosen, undo: undoIt };
}
export type HouseEditorState = ReturnType<typeof useHouseEditor>;

/** What a room with somebody's name usually is, first. */
const LIKELY = [...new Set<RoomKind>(["bedroom", "kids", "office", ...ROOM_KINDS])];
const degrees = (turn = 0) => ((Math.round((turn * 180) / Math.PI) % 360) + 360) % 360;

/** The buttons over the selected piece, on the house. */
export function PieceTools({ editor, h, hold }: { editor: HouseEditorState; h: HouseText; hold: (node: HTMLDivElement | null) => void }) {
  const { part, piece } = editor;
  if (!piece && !part) return null;
  const tool = (icon: PlanIcon, label: string, run: () => void) => <button aria-label={label} onClick={run} title={label} type="button"><Icon name={icon} size={19} /></button>;
  return <div className="p3-pieces" ref={hold}><div>
    {(piece || part?.type === "wall") && tool("turn", h("turn"), editor.turn)}
    {part?.type === "door" && tool("flip", h("flip"), editor.turn)}
    {piece && tool("copy", h("copy"), editor.copy)}
    {tool("trash", h("remove"), editor.remove)}
  </div></div>;
}

/** Pictures of the library, drawn one at a time by the 3D engine and kept for this visit. */
const pictures = new Map<string, string>();
function useThumb(kind: string, scene: PlanScene | null, look: string) {
  const key = `${look}|${kind}`;
  const [src, setSrc] = useState(() => pictures.get(key) ?? "");
  useEffect(() => {
    const known = pictures.get(key);
    if (known) { setSrc(known); return; }
    if (!scene) return;
    const index = CATALOG.filter((item) => item.group === itemOf(kind).group).findIndex((item) => item.kind === kind);
    const timer = window.setTimeout(() => { const item = itemOf(kind); const made = scene.thumb(kind, item.w, item.d); pictures.set(key, made); setSrc(made); }, 30 + index * 24);
    return () => window.clearTimeout(timer);
  }, [key, scene]); // eslint-disable-line react-hooks/exhaustive-deps
  return src;
}

function LibraryItem({ h, i, kind, look, onAdd, root, scene }: { h: HouseText; i: number; kind: string; look: string; onAdd: (at?: { x: number; z: number }) => void; root: HTMLElement | null; scene: PlanScene | null }) {
  const src = useThumb(kind, scene, look);
  const start = useRef<{ x: number; y: number; live: boolean } | null>(null);
  const [ghost, setGhost] = useState<{ x: number; y: number } | null>(null);
  const place = (event: ReactPointerEvent) => { const box = root!.getBoundingClientRect(); return { x: event.clientX - box.left, y: event.clientY - box.top }; };
  const move = (event: ReactPointerEvent) => {
    const from = start.current;
    if (!from || !root) return;
    if (!from.live && Math.hypot(event.clientX - from.x, event.clientY - from.y) > 9) { from.live = true; try { event.currentTarget.setPointerCapture(event.pointerId); } catch { /* works without */ } }
    if (from.live) setGhost(place(event));
  };
  const up = (event: ReactPointerEvent) => {
    const from = start.current;
    start.current = null;
    setGhost(null);
    if (!from?.live) return;
    // Let go over the panel: nothing changes.
    const panel = event.currentTarget.closest(".p3-panel")?.getBoundingClientRect();
    if (panel && event.clientX > panel.left && event.clientX < panel.right && event.clientY > panel.top && event.clientY < panel.bottom) return;
    const at = scene?.pointAt(event.clientX, event.clientY);
    if (at) onAdd(at);
  };
  const label = h(`i_${kind}` as Parameters<HouseText>[0]);
  const dragged = useRef(false);
  return <li style={{ "--i": Math.min(i, 14) } as CSSProperties}>
    <button onClick={() => { if (!dragged.current) onAdd(); }} onPointerCancel={() => { start.current = null; setGhost(null); }} onPointerDown={(event) => { dragged.current = false; start.current = { x: event.clientX, y: event.clientY, live: false }; }} onPointerMove={(event) => { move(event); if (start.current?.live) dragged.current = true; }} onPointerUp={up} type="button">
      {src ? <img alt="" draggable={false} src={src} /> : <i />}<span>{label}</span>
    </button>
    {ghost && root && src && createPortal(<img alt="" className="p3-ghost" src={src} style={{ left: ghost.x, top: ghost.y }} />, root)}
  </li>;
}

function Slide({ label, max, min, onChange, step, text, value }: { label: string; max: number; min: number; onChange: (value: number) => void; step: number; text: string; value: number }) {
  const at = clamp((value - min) / (max - min)) * 100;
  return <label className="p3-slide"><span>{label}<b>{text}</b></span>
    <input max={max} min={min} onChange={(event) => onChange(Number(event.target.value))} step={step} style={{ "--at": `${at}%` } as CSSProperties} type="range" value={value} /></label>;
}

interface HouseEditorProps { change: Change; covers: (part: Part) => { list: Array<{ id: string; name: string }>; hung: Array<{ id: string; name: string }> }; editor: HouseEditorState; h: HouseText; house: House3D; language?: string; look: string; own: HomeDeckHouse | undefined; root: HTMLElement | null; roomId?: string; scene: PlanScene | null }

/** The panel while the 3D house is being changed. */
export function HouseEditor({ change, covers, editor, h, house, language, look, own, root, roomId, scene }: HouseEditorProps) {
  const { part, piece, section } = editor;
  const room = house.rooms.find((item) => item.id === roomId);
  const [group, setGroup] = useState<Group>(() => groupOf(room?.kind));
  useEffect(() => { setGroup(groupOf(room?.kind)); setFind(""); }, [room?.id]); // eslint-disable-line react-hooks/exhaustive-deps
  const [find, setFind] = useState("");
  // The chosen group is in sight in its row.
  const chips = useRef<HTMLDivElement>(null);
  useEffect(() => { const on = chips.current?.querySelector<HTMLElement>("[aria-pressed=true]"); const row = chips.current; if (!on || !row || find) return; const at = on.offsetLeft - row.offsetLeft; if (at < row.scrollLeft || at + on.offsetWidth > row.scrollLeft + row.clientWidth) row.scrollTo({ left: at - 50, behavior: "smooth" }); }, [group, section, piece?.id]); // eslint-disable-line react-hooks/exhaustive-deps
  const metres = (value: number) => `${value.toLocaleString(language, { maximumFractionDigits: 2, minimumFractionDigits: 1 })} m`;
  const sections: Array<[Section, string]> = [["pieces", h("pieces")], ["parts", h("walls")], ["room", h("room")]];
  const back = <button className="p3-back" onClick={() => editor.setChosen(null)} type="button"><i><Icon name="chevron" size={18} /></i>{h("back")}</button>;

  let body: ReactNode;
  if (section === "pieces" && piece?.id) {
    const id = piece.id;
    const item = itemOf(piece.kind);
    const w = piece.w ?? item.w; const d = piece.d ?? item.d;
    const range = (size: number) => ({ min: Math.max(0.05, Math.round(size * 10) / 20), max: Math.max(size + 0.5, Math.round(size * 25) / 10), step: 0.05 });
    const angle = degrees(piece.turn);
    const tall = highOf(item, piece.w); const high = piece.h ?? tall; const up = piece.y ?? 0;
    body = <div className="p3-scroll p3-edited" key={id}>
      {back}
      <Picture kind={piece.kind} look={look} scene={scene} /><h3>{h(`i_${piece.kind}` as Parameters<HouseText>[0])}</h3>
      <Slide {...range(item.w)} label={h("width")} onChange={(value) => editor.setPiece(id, { w: value }, "w")} text={metres(w)} value={w} />
      <Slide {...range(item.d)} label={h("depth")} onChange={(value) => editor.setPiece(id, { d: value }, "d")} text={metres(d)} value={d} />
      {/* A rug is flat. */}
      {tall > 0.06 && <Slide {...range(tall)} label={h("tall")} onChange={(value) => editor.setPiece(id, { h: value }, "h")} text={metres(high)} value={high} />}
      <Slide label={h("lift")} max={Math.max(2.4, Math.ceil(up * 2) / 2)} min={0} onChange={(value) => editor.setPiece(id, { e: value }, "e")} step={0.05} text={metres(up)} value={up} />
      <Slide label={h("angle")} max={345} min={0} onChange={(value) => editor.setPiece(id, { r: value }, "r")} step={15} text={`${angle}°`} value={angle} />
      <div className="p3-acts"><Act icon="turn" label={h("turn")} run={editor.turn} /><Act icon="copy" label={h("copy")} run={editor.copy} /><Act icon="trash" label={h("remove")} run={editor.remove} /></div>
    </div>;
  } else if (section === "pieces") {
    // A name like "Sam" says nothing about the room: ask, and furnish it right.
    const unknown = house.rooms.find((item) => item.kind === "other" && !own?.kinds?.[item.id] && !own?.pieces?.[item.id]);
    const wanted = plain(find.trim());
    const shown = CATALOG.filter((item) => (wanted ? plain(h(`i_${item.kind}` as Parameters<HouseText>[0])).includes(wanted) : item.group === group));
    body = <>
      {unknown && <div className="p3-ask" key={unknown.id}><b>{h("ask").replace("{room}", unknown.name)}</b><div className="p3-chips" role="group">{LIKELY.map((kind) => <button key={kind} onClick={() => change(`kind${unknown.id}`, (now) => ({ ...now, kinds: { ...now.kinds, [unknown.id]: kind } }))} type="button">{h(`k_${kind}`)}</button>)}</div></div>}
      <div className="p3-chips" onWheel={(event) => { if (!event.deltaX) event.currentTarget.scrollLeft += event.deltaY; }} ref={chips} role="group">
        <label className="p3-find"><Icon name="search" size={17} /><input aria-label={h("find")} onChange={(event) => setFind(event.target.value)} placeholder={h("find")} type="search" value={find} /></label>
        {GROUPS.map((item) => <button aria-pressed={!wanted && item === group} key={item} onClick={() => { setFind(""); setGroup(item); }} type="button">{h(`g_${item}`)}</button>)}
      </div>
      <div className="p3-scroll"><ul className="p3-library" key={wanted ? "found" : group}>{shown.map((item, i) => <LibraryItem h={h} i={i} key={item.kind} kind={item.kind} look={look} onAdd={(at) => editor.add(item.kind, at)} root={root} scene={scene} />)}</ul>{shown.length === 0 && <p className="p3-tip">{h("nothing")}</p>}</div>
      {!unknown && <p className="p3-tip">{h("hintPieces")}</p>}
    </>;
  } else if (section === "parts") {
    const choice = part?.type === "window" ? covers(part) : null;
    const longest = part?.type === "wall" ? 12 : part?.type === "door" ? 2.4 : 6;
    body = <div className="p3-scroll" key={part?.id ?? "parts"}>
      {part ? <>{back}<h3>{h(part.type)}</h3>
        {part.type !== "wall" && <div className="p3-chips p3-chips--wrap" role="group">{(["door", "window", "open"] as const).map((type) => <button aria-pressed={type === part.type} key={type} onClick={() => editor.setPart(part.id, { t: type }, "type")} type="button">{h(type)}</button>)}</div>}
        <Slide label={h("width")} max={longest} min={0.4} onChange={(value) => editor.setPart(part.id, { w: value }, "w")} step={0.05} text={metres(part.w)} value={Math.min(longest, part.w)} />
        {choice && choice.list.length > 0 && <><h3 className="p3-sub">{h("cover")}</h3><div className="p3-chips p3-chips--wrap" role="group">
          <button aria-pressed={!part.covers} onClick={() => editor.setPart(part.id, { c: undefined }, "cover")} type="button">{h("auto")}{!part.covers && choice.hung.length > 0 && `: ${choice.hung.map((item) => item.name).join(" + ")}`}</button>
          <button aria-pressed={part.covers?.length === 0} onClick={() => editor.setPart(part.id, { c: [] }, "cover")} type="button">{h("none")}</button>
          {/* Two at most: a curtain over a blind. */}
          {choice.list.map(({ id, name }) => { const has = part.covers?.includes(id) ?? false; return <button aria-pressed={has} key={id} onClick={() => editor.setPart(part.id, { c: has ? part.covers!.filter((item) => item !== id) : [...(part.covers ?? []), id].slice(-2) }, "cover")} type="button">{name}</button>; })}
        </div></>}
        {/* How each one is drawn. It belongs to the curtain, not to the window. */}
        {choice?.hung.map(({ id, name }) => { const chosen = own?.covers?.[id]; return <div key={id}><h3 className="p3-sub">{h("model")}{choice.hung.length > 1 && `: ${name}`}</h3><div className="p3-chips p3-chips--wrap" role="group">
          <button aria-pressed={!chosen} onClick={() => change(`model${id}`, (now) => { const { [id]: _, ...covers } = now.covers ?? {}; return { ...now, covers }; })} type="button">{h("auto")}</button>
          {COVER_KINDS.map((kind) => <button aria-pressed={chosen === kind} key={kind} onClick={() => change(`model${id}`, (now) => ({ ...now, covers: { ...now.covers, [id]: kind } }))} type="button">{h(`c_${kind}`)}</button>)}
        </div></div>; })}
        <div className="p3-acts">{part.type === "door" && <Act icon="flip" label={h("flip")} run={editor.turn} />}{part.type === "wall" && <Act icon="turn" label={h("turn")} run={editor.turn} />}<Act icon="trash" label={h("remove")} run={editor.remove} /></div>
      </> : <>
        <p className="p3-tip">{h("hintWalls")}</p>
        <div className="p3-adds">{([["door", "door"], ["window", "window"], ["open", "passage"], ["wall", "wall"]] as Array<[Part["type"], PlanIcon]>).map(([type, icon]) => <button aria-label={`${h("add")}: ${h(type)}`} key={type} onClick={() => editor.addPart(type)} type="button"><Icon name={icon} size={30} /><span>{h(type)}</span></button>)}</div>
        <Slide label={h("height")} max={1.4} min={0.5} onChange={(value) => change("height", (now) => ({ ...now, height: value }))} step={0.05} text={`${Math.round(house.height * 100)}%`} value={house.height} />
        {own?.parts && <Act icon="magic" label={h("autoParts")} run={() => change("autoparts", ({ parts: _, ...rest }) => rest)} />}
      </>}
    </div>;
  } else {
    body = room && <div className="p3-scroll"><h3>{h("what")}</h3>
      <div className="p3-chips p3-chips--wrap" role="group">{ROOM_KINDS.map((kind) => <button aria-pressed={kind === room.kind} key={kind} onClick={() => change(`kind${kind}`, (now) => ({ ...now, kinds: { ...now.kinds, [room.id]: kind } }))} type="button">{h(`k_${kind}`)}</button>)}</div>
      <div className="p3-acts p3-acts--tall">
        {own?.pieces?.[room.id] && <Act icon="magic" label={h("autoPieces")} run={() => change(`auto${Date.now()}`, (now) => { const pieces = { ...now.pieces }; delete pieces[room.id]; return { ...now, pieces }; })} />}
        {house.pieces.some((item) => item.id?.startsWith(`${room.id}|`)) && <Act icon="trash" label={h("empty")} run={() => change(`empty${Date.now()}`, (now) => ({ ...now, pieces: { ...now.pieces, [room.id]: [] } }))} />}
      </div>
    </div>;
  }
  return <div className="p3-editor">
    <div className="p3-tabs p3-tabs--three" style={{ "--at": sections.findIndex(([id]) => id === section) } as CSSProperties}><i />{sections.map(([id, label]) => <button aria-pressed={id === section} key={id} onClick={() => editor.setSection(id)} type="button">{label}</button>)}</div>
    {body}
  </div>;
}

const Act = ({ icon, label, run }: { icon: PlanIcon; label: string; run: () => void }) => <button className="p3-act" onClick={run} type="button"><Icon name={icon} size={20} /><span>{label}</span></button>;
const Picture = ({ kind, look, scene }: { kind: string; look: string; scene: PlanScene | null }) => { const src = useThumb(kind, scene, look); return src ? <img alt="" className="p3-picture" src={src} /> : null; };
const GROUP_OF: Partial<Record<RoomKind, Group>> = { kitchen: "kitchen", dining: "kitchen", bedroom: "bedroom", kids: "kids", bath: "bath", laundry: "laundry", office: "office", outdoor: "outside", garage: "garage", hall: "decor" };
const groupOf = (kind?: RoomKind): Group => GROUP_OF[kind ?? "living"] ?? "sofas";
const plain = (text: string) => text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

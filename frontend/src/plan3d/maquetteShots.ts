import { useEffect, useState } from "react";
import type { MaquetteStudio, Shot } from "./maquette";
import type { MaquetteModel } from "./maquetteRooms";

// The pictures of the miniatures: taken once by the 3D engine, kept on the device, and used from then on without it.

/** Goes up when the rooms are drawn differently, so old pictures are taken again. */
const DRAWN = 1;
const KEPT = 90;
export interface Miniature { shape: number; spot: [number, number]; off: string; on: string }
type Saved = Shot & { key: string; at: number };

const made = new Map<string, Miniature>();
const waiting = new Map<string, Promise<Miniature | null>>();
let studio: MaquetteStudio | null = null;
let line: Promise<unknown> = Promise.resolve();
let idle = 0;
/** The device can't draw them at all: nobody asks again on this visit. */
let broken = 0;

function open(): Promise<IDBDatabase> {
  return new Promise((done, fail) => {
    const ask = indexedDB.open("homedeck-maquette", 1);
    ask.onupgradeneeded = () => ask.result.createObjectStore("shots", { keyPath: "key" });
    ask.onsuccess = () => done(ask.result);
    ask.onerror = () => fail(ask.error);
    ask.onblocked = () => fail(new Error("blocked"));
  });
}
const answer = <T>(ask: IDBRequest<T>) => new Promise<T>((done, fail) => { ask.onsuccess = () => done(ask.result); ask.onerror = () => fail(ask.error); });
async function recall(key: string): Promise<Shot | null> {
  try { const db = await open(); try { return await answer<Saved | undefined>(db.transaction("shots").objectStore("shots").get(key)) ?? null; } finally { db.close(); } } catch { return null; }
}
async function keep(key: string, shot: Shot) {
  try {
    const db = await open();
    try {
      const shots = db.transaction("shots", "readwrite").objectStore("shots");
      await answer(shots.put({ ...shot, key, at: Date.now() } satisfies Saved));
      if (await answer(shots.count()) > KEPT) for (const old of (await answer(shots.getAll()) as Saved[]).sort((a, b) => b.at - a.at).slice(KEPT)) shots.delete(old.key);
    } finally { db.close(); }
  } catch { /* private mode or no room left: the pictures last this visit */ }
}

function digest(text: string): string {
  let a = 0xdeadbeef; let b = 0x41c6ce57;
  for (let i = 0; i < text.length; i += 1) { const c = text.charCodeAt(i); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677); }
  return `${(a >>> 0).toString(36)}${(b >>> 0).toString(36)}${text.length.toString(36)}`;
}
/** Raised when the way a room is drawn or lit changes, so the pictures kept on a device are taken again. */
const DRAWING = 4;
export const modelKey = (model: MaquetteModel) => `${DRAWING}${digest(JSON.stringify(model))}`;

function get(key: string, model: MaquetteModel, day: boolean, width: number): Promise<Miniature | null> {
  const known = waiting.get(key);
  if (known) return known;
  const ready = (shot: Shot): Miniature => { const mini = { shape: shot.w / shot.h, spot: shot.spot, off: URL.createObjectURL(shot.off), on: URL.createObjectURL(shot.on) }; made.set(key, mini); return mini; };
  const job = (async () => {
    const saved = await recall(key);
    if (saved) return ready(saved);
    const turn = line.then(async () => {
      if (broken > 1) return null;
      window.clearTimeout(idle);
      try {
        studio ??= new (await import("./scene")).MaquetteStudio();
        const shot = await studio.photograph(model, day, width);
        void keep(key, shot);
        // The panel answers between one room and the next.
        await new Promise((done) => window.setTimeout(done, 24));
        return ready(shot);
      } catch { broken += 1; studio?.dispose(); studio = null; return null; } finally {
        idle = window.setTimeout(() => { studio?.dispose(); studio = null; }, 4000);
      }
    });
    line = turn;
    return turn;
  })();
  waiting.set(key, job);
  void job.then((mini) => { if (!mini) waiting.delete(key); });
  return job;
}

/** The picture of a room; the one before it stays until the new one is there. `null` while there is none. */
export function useMiniature(model: MaquetteModel, name: string, day: boolean, big: boolean): Miniature | null {
  const width = big ? 1040 : 600;
  const same = `${DRAWN}:${name}:${day ? "d" : "n"}:`;
  const key = `${same}${width}`;
  // The other size of the same picture stands in until this one is there: a room that opens grows at once.
  const [mini, setMini] = useState<Miniature | null>(() => made.get(key) ?? made.get(`${same}${big ? 600 : 1040}`) ?? null);
  useEffect(() => {
    const known = made.get(key);
    if (known) { setMini(known); return; }
    let gone = false;
    void get(key, model, day, width).then((next) => { if (next && !gone) setMini(next); });
    return () => { gone = true; };
  }, [key]); // eslint-disable-line react-hooks/exhaustive-deps
  return mini;
}

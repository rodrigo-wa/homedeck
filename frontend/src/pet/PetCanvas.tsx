import { useEffect, useRef } from "react";
import type { PointerEvent } from "react";
import { motionPrefs } from "../devicePrefs";
import type { PetMood, PetName, PetScene } from "./pets";

export interface PetView { at?: number; tall?: number; wide?: number }

/** The pet, alive. It draws at half the screen's pace, less while it sleeps, and stops with the page hidden; a
 * device that can't keep up gets a softer picture and then a still one. */
export function PetCanvas({ done = false, label, mood, onHead, onMiss, onPet, onPictures, onReady, pet, view }: {
  done?: boolean; label: string; mood: PetMood; pet: PetName; view?: PetView;
  /** Where the top of its head is, across and down the canvas (0 to 1). */
  onHead?: (x: number, y: number) => void;
  /** A touch that wasn't on the pet. */
  onMiss?: () => void;
  /** A touch on the pet. */
  onPet?: () => void;
  onPictures?: (pictures: Partial<Record<PetName, string>>) => void;
  onReady?: (ready: boolean) => void;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const scene = useRef<PetScene | null>(null);
  const redraw = useRef<() => void>(() => undefined);
  const live = useRef({ done, mood, onHead, onPictures, onReady, pet, view });
  live.current = { done, mood, onHead, onPictures, onReady, pet, view };
  useEffect(() => {
    const element = canvas.current;
    if (!element) return;
    let gone = false; let frame = 0; let watcher: ResizeObserver | undefined; let last = 0; let slow = 0; let drawn = 0;
    let still = !motionPrefs().ui || matchMedia("(prefers-reduced-motion: reduce)").matches;
    const tell = () => { const pets = scene.current; if (pets) live.current.onHead?.(...pets.head()); };
    const size = () => { const { clientWidth, clientHeight } = element; scene.current?.size(clientWidth, clientHeight, live.current.view); if (still) scene.current?.still(); tell(); };
    const tick = (time: number) => {
      frame = 0;
      const pets = scene.current;
      if (gone || still || !pets) return;
      frame = requestAnimationFrame(tick);
      const gap = time - last;
      if (gap < (live.current.mood === "night" && pets.stroke <= 0 ? 78 : 30)) return;
      last = time;
      const from = performance.now();
      pets.step(Math.min(gap, 50) / 1000);
      // The first frames build the shaders, so they don't count.
      if ((drawn += 1) < 25 || document.hidden) return;
      slow = Math.max(0, slow + (performance.now() - from > 26 || (gap > 70 && live.current.mood !== "night") ? 1 : -0.5));
      if (slow < 30) return;
      slow = 0;
      if ((pets.sharp ?? 2) > 1) { pets.sharp = 1; size(); } else { still = true; pets.still(); }
    };
    const run = () => { if (still) { scene.current?.still(); return; } if (!frame && !document.hidden) { last = performance.now(); frame = requestAnimationFrame(tick); } };
    const hide = () => { if (document.hidden) { cancelAnimationFrame(frame); frame = 0; } else run(); };
    const lost = () => { cancelAnimationFrame(frame); frame = 0; still = true; live.current.onReady?.(false); };
    void import("../plan3d/scene").then(({ PetScene }) => {
      if (gone) return;
      const now = live.current;
      const made = new PetScene(element, now.pet);
      scene.current = made;
      if (now.onPictures) now.onPictures(Object.fromEntries((["waffle", "mochi", "pesto", "nook", "deck", "phon"] as const).map((name) => [name, made.shot(name, 132)])));
      made.set(now.mood); if (now.done) made.close();
      redraw.current = () => { run(); tell(); };
      size(); run(); now.onReady?.(true);
      watcher = new ResizeObserver(size); watcher.observe(element);
      document.addEventListener("visibilitychange", hide); element.addEventListener("webglcontextlost", lost);
    }).catch(() => { if (!gone) live.current.onReady?.(false); });
    return () => { gone = true; cancelAnimationFrame(frame); watcher?.disconnect(); document.removeEventListener("visibilitychange", hide); element.removeEventListener("webglcontextlost", lost); scene.current?.dispose(); scene.current = null; };
  }, []);
  useEffect(() => { scene.current?.choose(pet); redraw.current(); }, [pet]);
  useEffect(() => { scene.current?.set(mood); if (done) scene.current?.close(); redraw.current(); }, [mood, done]);

  const { at, tall, wide } = view ?? {};
  useEffect(() => { const element = canvas.current; if (element) scene.current?.size(element.clientWidth, element.clientHeight, live.current.view); redraw.current(); }, [at, tall, wide]);

  const spot = (event: PointerEvent<HTMLCanvasElement>) => { const box = event.currentTarget.getBoundingClientRect(); return [(event.clientX - box.left) / box.width, (event.clientY - box.top) / box.height] as const; };
  const look = (event: PointerEvent<HTMLCanvasElement>) => { const pets = scene.current; if (!pets) return; const [x, y] = spot(event); pets.pointer = [x * 2 - 1, 1 - y * 2]; if (event.buttons && pets.touches(x, y)) pets.stroke = 1.1; };
  return <canvas aria-label={label} className="hd-pet__canvas" onPointerDown={(event) => {
    const pets = scene.current; const [x, y] = spot(event);
    if (!pets?.touches(x, y)) { onMiss?.(); return; }
    pets.pointer = [x * 2 - 1, 1 - y * 2]; pets.stroke = 1.6; redraw.current(); onPet?.();
  }} onPointerLeave={() => { if (scene.current) scene.current.pointer = [0, 0]; }} onPointerMove={look} ref={canvas} role="img" />;
}

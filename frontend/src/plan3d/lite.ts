import type { EditMode, SceneOptions } from "./scene";
import type { Box, CoverLook, House3D, Insets, LightLook, LightSource } from "./types";

// The light version of the 3D plan, for devices that can't draw it all the time. The 3D engine runs once, to take
// pictures: the house with every lamp off, and the light of each source by itself, in white. From then on the house is
// those pictures, one over the other, each light in the color and brightness of its lamps. Nothing is drawn unless a
// lamp changes, and moving around only moves the picture. The pictures are kept on the device for the next visit.

/** Goes up when the house is drawn differently, so old pictures are taken again. */
const DRAWN = 1;
const KEPT = 10;
/** The power the light of a source is photographed at; `lampPower` of the layout goes up to this. */
const FULL_POWER = 13.7;
/** Screens are not linear: half the light is far more than half the brightness. */
const CURVE = 0.56;

export interface Picture<T> { w: number; h: number; matrix: number[]; base: T; lights: Array<{ id: string; x: number; y: number; w: number; h: number; image: T }> }
type Drawn = Picture<CanvasImageSource>;
type Saved = Picture<Blob> & { key: string; at: number };

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

/* ---------- the pictures kept on this device ---------- */

function store(): Promise<IDBDatabase> {
  return new Promise((done, fail) => {
    const ask = indexedDB.open("homedeck-plan3d", 1);
    ask.onupgradeneeded = () => ask.result.createObjectStore("pictures", { keyPath: "key" });
    ask.onsuccess = () => done(ask.result);
    ask.onerror = () => fail(ask.error);
    ask.onblocked = () => fail(new Error("blocked"));
  });
}
const answer = <T>(ask: IDBRequest<T>) => new Promise<T>((done, fail) => { ask.onsuccess = () => done(ask.result); ask.onerror = () => fail(ask.error); });

async function recall(key: string): Promise<Drawn | null> {
  try {
    const db = await store();
    try {
      const saved = await answer<Saved | undefined>(db.transaction("pictures").objectStore("pictures").get(key));
      if (!saved) return null;
      const [base, ...images] = await Promise.all([saved.base, ...saved.lights.map((light) => light.image)].map((blob) => createImageBitmap(blob)));
      return { w: saved.w, h: saved.h, matrix: saved.matrix, base, lights: saved.lights.map((light, i) => ({ ...light, image: images[i] })) };
    } finally { db.close(); }
  } catch { return null; }
}

async function keep(key: string, picture: Picture<HTMLCanvasElement>) {
  try {
    const blob = (canvas: HTMLCanvasElement) => new Promise<Blob>((done, fail) => canvas.toBlob((made) => (made ? done(made) : fail(new Error("empty"))), "image/webp", 0.9));
    const saved: Saved = { key, at: Date.now(), w: picture.w, h: picture.h, matrix: picture.matrix, base: await blob(picture.base), lights: [] };
    for (const light of picture.lights) saved.lights.push({ ...light, image: await blob(light.image) });
    const db = await store();
    try {
      const pictures = db.transaction("pictures", "readwrite").objectStore("pictures");
      await answer(pictures.put(saved));
      const all = (await answer(pictures.getAll()) as Saved[]).sort((a, b) => b.at - a.at);
      for (const old of all.slice(KEPT)) pictures.delete(old.key);
    } finally { db.close(); }
  } catch { /* private mode or no room left: the pictures last this visit */ }
}

/** A short name for a long description. */
function digest(text: string): string {
  let a = 0xdeadbeef; let b = 0x41c6ce57;
  for (let i = 0; i < text.length; i += 1) { const c = text.charCodeAt(i); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677); }
  return `${(a >>> 0).toString(36)}${(b >>> 0).toString(36)}${text.length.toString(36)}`;
}

/* ---------- the plan ---------- */

interface LiteOptions extends Pick<SceneOptions, "bare" | "still" | "tint" | "onFrame" | "onTap"> {
  /** The pictures are being taken (true), or are on the screen. */
  onBusy: (busy: boolean) => void;
  /** Not even the pictures could be taken. */
  onGiveUp: () => void;
}
interface View { s: number; x: number; y: number }

export class LitePlan {
  private ctx: CanvasRenderingContext2D;
  private stage: HTMLElement;
  private house?: House3D;
  private sources: LightSource[] = [];
  private looks: CoverLook[] = [];
  private floor = "";
  private picture: Drawn | null = null;
  private shownFloor = "";
  private wanted = "";
  private made = new Map<string, Drawn>();
  private lamps = new Map<string, LightLook>();
  /** Each light in the color it has now. */
  private tinted = new Map<string, { color: string; canvas: HTMLCanvasElement }>();
  private side = 0;
  private turned = false;
  private framed: Box | null = null;
  private touched = false;
  private insets: Insets = { left: 0, right: 0, top: 0, bottom: 0 };
  private now: View = { s: 1, x: 0, y: 0 };
  private from: View = this.now;
  private goal: View = this.now;
  private began = 0;
  private raf = 0;
  private paint = 0;
  private soon = 0;
  private job = 0;
  private gone = false;
  private pointers = new Map<number, { x: number; y: number }>();
  private gesture = { moved: 0, pinch: 0 };
  private watcher: ResizeObserver;

  constructor(private canvas: HTMLCanvasElement, private options: LiteOptions) {
    this.ctx = canvas.getContext("2d")!;
    this.stage = canvas.parentElement!;
    Object.assign(canvas.style, { position: "absolute", left: "0", top: "0", transformOrigin: "0 0", pointerEvents: "none", visibility: "hidden" });
    const { stage } = this;
    stage.addEventListener("pointerdown", this.down);
    stage.addEventListener("pointermove", this.move);
    stage.addEventListener("pointerup", this.up);
    stage.addEventListener("pointercancel", this.up);
    stage.addEventListener("wheel", this.wheel, { passive: false });
    this.watcher = new ResizeObserver(() => this.fit(true));
    this.watcher.observe(stage);
  }

  dispose() {
    this.gone = true;
    this.job += 1;
    cancelAnimationFrame(this.raf); cancelAnimationFrame(this.paint); window.clearTimeout(this.soon);
    this.watcher.disconnect();
    const { stage } = this;
    stage.removeEventListener("pointerdown", this.down);
    stage.removeEventListener("pointermove", this.move);
    stage.removeEventListener("pointerup", this.up);
    stage.removeEventListener("pointercancel", this.up);
    stage.removeEventListener("wheel", this.wheel);
    this.made.clear(); this.tinted.clear(); this.picture = null;
    this.canvas.width = this.canvas.height = 0;
  }

  /* ---------- what it shows ---------- */

  load(house: House3D, sources: LightSource[], floor: string) {
    if (floor !== this.floor) { this.framed = null; this.touched = false; this.turned = false; }
    this.house = house; this.sources = sources; this.floor = floor;
    this.renew();
  }

  setCovers(looks: CoverLook[]) {
    // The pictures show them open: what counts here is which there are.
    const next = looks.map((look) => ({ ...look, open: 1 }));
    if (JSON.stringify(next) === JSON.stringify(this.looks)) return;
    this.looks = next;
    this.renew();
  }

  setTint(tint: SceneOptions["tint"]) { this.options.tint = tint; this.renew(); }
  setStill(still: boolean) { this.options.still = still; }
  // Changing the house is done in the full 3D.
  setEdit(_: EditMode | null) { /* nothing to change here */ }
  select(_: string | null) { /* nothing to select here */ }
  selectedAt() { return null; }
  // A lamp that changes meanwhile costs next to nothing here.
  setAway(_: boolean) { /* nothing to stop */ }

  setLamp(id: string, look: LightLook) {
    const before = this.lamps.get(id);
    if (before && before.color === look.color && before.power === look.power) return;
    this.lamps.set(id, look);
    this.draw();
  }

  /** Looks at the house from its next side. */
  turn() { this.side = (this.side + 1) % 4; this.turned = true; this.touched = false; this.renew(); }

  /** News come in groups (the house, its curtains, the colors): the pictures wait for the last one. */
  private renew() { window.clearTimeout(this.soon); this.soon = window.setTimeout(() => void this.show(), 60); }

  private async show() {
    const { house, looks, sources } = this;
    if (!house || house.rooms.length === 0 || this.gone) return;
    // A wide house on an upright screen turns its long side up the screen.
    if (!this.turned) { const free = this.free(); this.side = free.w / free.h < 0.95 && house.bounds.w > house.bounds.d * 1.25 ? 1 : 0; }
    const { bare, tint } = this.options;
    const key = digest(JSON.stringify([bare ? `${DRAWN}bare` : DRAWN, this.side, house.height, house.bounds, house.rooms.map((room) => [room.kind, room.floor]), house.walls, house.pieces, house.parts, sources, looks, ["#67608c", "#a39be0", "#d6d1ee", "#4f5a78"].map(tint)]));
    if (key === this.wanted) return;
    this.wanted = key;
    const job = ++this.job;
    const late = () => this.gone || job !== this.job;
    if (this.shownFloor !== this.floor) { this.picture = null; this.canvas.style.visibility = "hidden"; }
    let picture = this.made.get(key) ?? null;
    if (!picture) {
      this.options.onBusy(true);
      picture = await recall(key);
      if (late()) return;
      if (!picture) {
        try {
          const { photograph } = await import("./scene");
          if (late()) return;
          const taken = await photograph({ bare, full: FULL_POWER, house, looks, side: this.side, sources, tint }, late);
          if (late()) return;
          if (!taken) throw new Error("no picture");
          picture = taken;
          void keep(key, taken);
        } catch { if (!late()) { this.wanted = ""; this.options.onGiveUp(); } return; }
      }
      this.made.set(key, picture);
      // Four sides of one house at most.
      while (this.made.size > 4) this.made.delete(this.made.keys().next().value!);
    }
    this.picture = picture;
    this.shownFloor = this.floor;
    this.tinted.clear();
    this.canvas.width = picture.w; this.canvas.height = picture.h;
    Object.assign(this.canvas.style, { width: `${picture.w}px`, height: `${picture.h}px`, visibility: "" });
    this.compose();
    this.fit(true);
    this.options.onBusy(false);
  }

  private draw() { if (!this.paint) this.paint = requestAnimationFrame(() => { this.paint = 0; this.compose(); }); }

  private compose() {
    const { ctx, picture } = this;
    if (!picture || this.gone) return;
    ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = 1;
    ctx.clearRect(0, 0, picture.w, picture.h);
    ctx.drawImage(picture.base, 0, 0);
    ctx.globalCompositeOperation = "screen";
    for (const light of picture.lights) {
      const look = this.lamps.get(light.id);
      const source = this.sources.find((item) => item.id === light.id);
      if (!look || !source || look.power <= 0) continue;
      ctx.globalAlpha = clamp((look.power / (FULL_POWER * source.reach ** 1.4)) ** CURVE, 0, 1);
      ctx.drawImage(this.colored(light, look.color), light.x, light.y);
    }
    ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = 1;
  }

  private colored(light: Drawn["lights"][number], color: string) {
    const before = this.tinted.get(light.id);
    if (before?.color === color) return before.canvas;
    const canvas = before?.canvas ?? document.createElement("canvas");
    canvas.width = light.w; canvas.height = light.h;
    const ctx = canvas.getContext("2d")!;
    ctx.drawImage(light.image, 0, 0);
    ctx.globalCompositeOperation = "multiply";
    ctx.fillStyle = color; ctx.fillRect(0, 0, light.w, light.h);
    // Once more, weaker: in 3D, colored light comes out deeper than the plain product.
    ctx.globalAlpha = 0.4; ctx.fillRect(0, 0, light.w, light.h); ctx.globalAlpha = 1;
    // Where there was no light, there still is none.
    ctx.globalCompositeOperation = "destination-in";
    ctx.drawImage(light.image, 0, 0);
    this.tinted.set(light.id, { color, canvas });
    return canvas;
  }

  /* ---------- where it is ---------- */

  focus(box: Box | null, _room: string | null = null) { this.framed = box; this.touched = false; this.fit(); }
  setInsets(insets: Insets) { this.insets = insets; this.fit(); }
  zoom(by: number) { const { h, w, x, y } = this.free(); this.scale(1 / by, x + w / 2, y + h / 2); }

  /** The stage pixel over a point of the house. */
  project(x: number, y: number, z: number) {
    const at = this.onPicture(x, y, z);
    return { x: at.x * this.now.s + this.now.x, y: at.y * this.now.s + this.now.y };
  }

  get center() {
    const box = this.framed ?? this.house?.bounds ?? { x: 0, z: 0, w: 0, d: 0 };
    return { x: box.x + box.w / 2, z: box.z + box.d / 2, az: -0.36 + (this.side * Math.PI) / 2 };
  }

  private free() {
    const { bottom, left, right, top } = this.insets;
    return { x: left, y: top, w: Math.max(40, this.stage.clientWidth - left - right), h: Math.max(40, this.stage.clientHeight - top - bottom) };
  }

  private onPicture(x: number, y: number, z: number) {
    const { picture } = this;
    if (!picture) return { x: -9999, y: -9999 };
    const { h, matrix: m, w } = picture;
    const k = m[3] * x + m[7] * y + m[11] * z + m[15];
    return { x: ((m[0] * x + m[4] * y + m[8] * z + m[12]) / k * 0.5 + 0.5) * w, y: (0.5 - ((m[1] * x + m[5] * y + m[9] * z + m[13]) / k) * 0.5) * h };
  }

  /** Puts the house, or the open room, in the space the panel leaves free. */
  private fit(now = false) {
    if (!this.picture || !this.house || this.touched) return;
    const box = this.framed ?? this.house.bounds;
    const high = this.framed ? 1 : 1.64;
    const spots = [box.x, box.x + box.w].flatMap((x) => [box.z, box.z + box.d].flatMap((z) => [0, high].map((y) => this.onPicture(x, y, z))));
    const x1 = Math.min(...spots.map((spot) => spot.x)); const x2 = Math.max(...spots.map((spot) => spot.x));
    const y1 = Math.min(...spots.map((spot) => spot.y)); const y2 = Math.max(...spots.map((spot) => spot.y));
    const free = this.free();
    const s = Math.min(free.w / (x2 - x1), free.h / (y2 - y1), this.framed ? 2.4 : Infinity) / (this.framed ? 1.2 : 1.1);
    this.fly({ s, x: free.x + free.w / 2 - ((x1 + x2) / 2) * s, y: free.y + free.h / 2 - ((y1 + y2) / 2) * s }, now);
  }

  private fly(goal: View, now = false) {
    this.goal = goal; this.from = this.now;
    cancelAnimationFrame(this.raf); this.raf = 0;
    if (now || this.options.still) { this.place(goal); return; }
    this.began = performance.now();
    const step = (time: number) => {
      const t = clamp((time - this.began) / 420, 0, 1); const k = 1 - (1 - t) ** 3;
      const { from } = this;
      this.place({ s: from.s + (goal.s - from.s) * k, x: from.x + (goal.x - from.x) * k, y: from.y + (goal.y - from.y) * k });
      this.raf = t < 1 ? requestAnimationFrame(step) : 0;
    };
    this.raf = requestAnimationFrame(step);
  }

  private place(view: View) {
    this.now = view;
    this.canvas.style.transform = `translate(${view.x.toFixed(2)}px, ${view.y.toFixed(2)}px) scale(${view.s.toFixed(4)})`;
    this.options.onFrame();
  }

  private scale(by: number, x: number, y: number) {
    if (!this.picture) return;
    this.touched = true;
    const s = clamp(this.goal.s * by, 0.25, 3); const k = s / this.goal.s;
    this.fly(this.hold({ s, x: x - (x - this.goal.x) * k, y: y - (y - this.goal.y) * k }));
  }

  /** The middle of the picture never leaves the stage. */
  private hold(view: View): View {
    const { h, w } = this.picture!;
    return { s: view.s, x: clamp(view.x, (-w * view.s) * 0.8, this.stage.clientWidth - w * view.s * 0.2), y: clamp(view.y, (-h * view.s) * 0.8, this.stage.clientHeight - h * view.s * 0.2) };
  }

  /* ---------- fingers ---------- */

  /** The pins have taps of their own. */
  private mine(event: Event) { const hit = event.composedPath()[0]; return hit === this.stage || hit === this.canvas; }
  private at(event: { clientX: number; clientY: number }) {
    const box = this.stage.getBoundingClientRect();
    return { x: ((event.clientX - box.left) / box.width) * this.stage.clientWidth, y: ((event.clientY - box.top) / box.height) * this.stage.clientHeight };
  }

  private down = (event: PointerEvent) => {
    if (!this.mine(event)) return;
    try { this.stage.setPointerCapture(event.pointerId); } catch { /* a pointer that is already gone */ }
    this.pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (this.pointers.size === 1) this.gesture.moved = 0;
    this.gesture.pinch = 0;
  };

  private move = (event: PointerEvent) => {
    const before = this.pointers.get(event.pointerId);
    if (!before || !this.picture) return;
    const dx = event.clientX - before.x; const dy = event.clientY - before.y;
    this.pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    this.gesture.moved += Math.abs(dx) + Math.abs(dy);
    if (this.gesture.moved <= 6) return;
    this.touched = true;
    const share = 1 / this.pointers.size;
    let next: View = { s: this.now.s, x: this.now.x + dx * share, y: this.now.y + dy * share };
    if (this.pointers.size === 2) {
      const [a, b] = [...this.pointers.values()];
      const gap = Math.max(1, Math.hypot(a.x - b.x, a.y - b.y));
      if (this.gesture.pinch) {
        const s = clamp((next.s * gap) / this.gesture.pinch, 0.25, 3); const k = s / next.s;
        const { x, y } = this.at({ clientX: (a.x + b.x) / 2, clientY: (a.y + b.y) / 2 });
        next = { s, x: x - (x - next.x) * k, y: y - (y - next.y) * k };
      }
      this.gesture.pinch = gap;
    }
    this.fly(this.hold(next), true);
  };

  private up = (event: PointerEvent) => {
    const tap = this.pointers.size === 1 && this.pointers.has(event.pointerId) && this.gesture.moved <= 6 && event.type === "pointerup";
    this.pointers.delete(event.pointerId);
    this.gesture.pinch = 0;
    if (tap) this.options.onTap(this.spot(event));
  };

  private wheel = (event: WheelEvent) => { event.preventDefault(); const { x, y } = this.at(event); this.scale(Math.exp(-event.deltaY * 0.0011), x, y); };

  /** The point of the house under a point of the screen, a little over the floor. */
  private spot(event: PointerEvent): { x: number; z: number } | null {
    const { picture } = this;
    if (!picture) return null;
    const { x: sx, y: sy } = this.at(event);
    const u = ((sx - this.now.x) / this.now.s / picture.w) * 2 - 1; const v = 1 - ((sy - this.now.y) / this.now.s / picture.h) * 2;
    const m = picture.matrix; const y = 0.3;
    // Two lines: across and up the picture, for x and z on that height.
    const a1 = m[0] - u * m[3]; const b1 = m[8] - u * m[11]; const c1 = u * (m[7] * y + m[15]) - m[4] * y - m[12];
    const a2 = m[1] - v * m[3]; const b2 = m[9] - v * m[11]; const c2 = v * (m[7] * y + m[15]) - m[5] * y - m[13];
    const all = a1 * b2 - a2 * b1;
    return Math.abs(all) < 1e-9 ? null : { x: (c1 * b2 - c2 * b1) / all, z: (a1 * c2 - a2 * c1) / all };
  }
}

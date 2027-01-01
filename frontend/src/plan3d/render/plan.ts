import type { HomeAssistant } from "../../types/home-assistant";
import type { Insets } from "../types";
import { LitePlan, type LiteOptions } from "../lite";
import type { Sky, WorldSpec } from "../world/world";
import type { Flight } from "./flight";
import { AGX, lampsOn, Mixer, streetHour, type Daylight, type Glow } from "./mix";
import { floorSlug, openOutside, openRender, type SavedRender } from "./store";

// The 3D plan as photographs: the renders kept in Home Assistant, with the light the house has now. A side that wasn't
// rendered yet shows the pictures of the Light version, which it is built on.

export interface RenderOptions extends LiteOptions {
  hass: () => HomeAssistant;
  /** The side on the screen, and the render it shows, if it has one. */
  onSide: (side: number, shown: SavedRender | null, outside: SavedRender | null) => void;
  /** The same as in the 3D: which stop outside it is at or going to, and how its maps are coming. */
  onStop: (stop: number) => void;
  onGoing: (going: "" | "loading" | "failed") => void;
  onAround: (there: boolean) => void;
}

export class RenderPlan extends LitePlan {
  private saved: SavedRender[] | null = null;
  private broken = new Set<string>();
  private mixer: Mixer | null = null;
  private day: Daylight = { elevation: 30, cloud: 0 };
  /** What the lamps are asked to be, and where they are on the way there. */
  private asked = new Map<string, Glow>();
  private glows = new Map<string, Glow>();
  private easing = 0;
  private everySide = true;
  /** Tries since the graphics card started again: it comes back when it can. */
  private fell = 0; private outFell = 0; private later = 0;
  private spec: WorldSpec | null = null; private lit = new Set<string>(); private away = false;
  private flight: Flight | null = null; private flown = ""; private bad = new Set<string>(); private drawn = ""; private many = 0; private flew = false; private trip = 0;

  constructor(canvas: HTMLCanvasElement, private more: RenderOptions) { super(canvas, more); }

  /** The renders there are; until they are known nothing is drawn. `everySide`: also turns to the sides without one. */
  setRenders(saved: SavedRender[], everySide: boolean) { this.saved = saved; this.everySide = everySide; this.renew(); }

  setGlows(next: Map<string, Glow>) {
    if (JSON.stringify([...next]) === JSON.stringify([...this.asked])) return;
    const first = this.asked.size === 0;
    this.asked = next;
    if (this.mixer) this.ease(first);
  }
  setDaylight(day: Daylight) {
    if (Math.abs(day.elevation - this.day.elevation) < 0.2 && day.cloud === this.day.cloud) return;
    this.day = day;
    if (this.mixer) this.draw();
  }

  private here(side = this.side, out = false) { return this.saved?.find((one) => Boolean(one.out) === out && one.floor === floorSlug(this.floor) && one.side === side && !this.broken.has(`${one.floor}.${one.side}.${one.at}`)) ?? null; }

  /* ---------- outside ---------- */

  setWorld(spec: WorldSpec | null, _key: string) { this.spec = spec; void this.lift(); }
  setSky(sky: Sky) { if (sky.lit.size === this.lit.size && [...sky.lit].every((id) => this.lit.has(id))) return; this.lit = new Set(sky.lit); this.tell(); }
  travel(stop: number) { if (!this.flight) return; if (stop > 1) this.focus(null); this.flight.go(stop); }
  marksOutside() { return this.flight?.marksHere() ?? null; }
  setAway(away: boolean) { this.away = away; this.flight?.setAway(away); }
  setInsets(insets: Insets) { super.setInsets(insets); this.flight?.setFree({ w: this.stage.clientWidth, h: this.stage.clientHeight }, insets); }
  project(x: number, y: number, z: number) { return this.flight?.on ? this.flight.project(x, y, z) : super.project(x, y, z); }
  focus(box: Parameters<LitePlan["focus"]>[0], room: string | null = null) { if (box && this.flight?.on) this.flight.go(1); super.focus(box, room); }

  /** The hour outside follows the one inside. */
  private tell() { if (!this.flight) return; const on = lampsOn(this.glows); this.flight.setHour(streetHour(this.day, on), this.lit); }
  private land() { this.trip += 1; this.flown = ""; const { flight } = this; this.flight = null; flight?.dispose(); if (this.picture) this.canvas.style.visibility = ""; if (flight) { this.more.onStop(1); this.more.onGoing(""); this.more.onAround(false); } }

  /** Brings the outside of the side on the screen, when there is one and it is of this same render. */
  private async lift() {
    const { mixer, spec } = this; const saved = this.here(this.side, true); const inside = this.here(); const key = saved && inside ? `${saved.floor}.${saved.side}.${saved.at}|${inside.at}` : "";
    if (!spec || !saved || !mixer || !this.picture || this.bad.has(key)) { if (this.flight || this.flown) this.land(); return; }
    if (key === this.flown) return;
    // Another floor was chosen and its render is still opening: what is on the screen is the last one's. It lifts once it is there.
    if (this.drawn !== `render:${inside!.floor}.${inside!.side}.${inside!.at}`) { if (this.flight || this.flown) this.land(); return; }
    this.land(); this.flown = key; const trip = this.trip; const late = () => this.gone || trip !== this.trip || mixer !== this.mixer;
    try {
      const small = matchMedia("(pointer: coarse)").matches; const [{ Flight }, outside] = await Promise.all([import("../scene"), openOutside(this.more.hass(), saved, small ? 1400 : 4000)]);
      const { matrix } = this.picture;
      // The plan changed and only the inside was made again: they wouldn't fit.
      if (late() || outside.shots.open.matrix.some((v, i) => Math.abs(v - matrix[i]) > 1e-3 * Math.max(1, Math.abs(v)))) { outside.images.forEach((image) => image.close()); if (!late()) this.bad.add(key); return; }
      const flight = new Flight(this.stage, outside, {
        agx: AGX, spec, still: () => this.options.still, house: () => this.house, open: () => mixer.canvas,
        view: () => { const { now, picture } = this; return { f: ((picture?.h ?? 1) / 2 / Math.tan((13.5 * Math.PI) / 180)) * now.s, x: now.x + ((picture?.w ?? 1) / 2) * now.s, y: now.y + ((picture?.h ?? 1) / 2) * now.s }; },
        onFrame: () => { if (this.canvas.style.visibility !== "hidden" && flight.canvas.style.opacity === "1") window.setTimeout(() => { if (this.flight === flight) this.canvas.style.visibility = "hidden"; }, 520); this.options.onFrame(); },
        onGoing: this.more.onGoing, onStop: this.more.onStop, onLost: () => { if (this.flight === flight) { this.bad.add(key); this.land(); if (this.outFell < 6) { this.outFell += 1; window.setTimeout(() => { this.bad.delete(key); if (!this.gone) void this.lift(); }, 12_000); } } },
      });
      this.flight = flight; this.tell(); flight.setFree({ w: this.stage.clientWidth, h: this.stage.clientHeight }, this.insets); flight.setAway(this.away); this.more.onAround(true);
    } catch (problem) { console.warn("HomeDeck: the outside didn't open", problem); if (!late()) this.bad.add(key); }
  }

  protected place(view: { s: number; x: number; y: number }) { super.place(view); if (this.flight && !this.flight.on) this.flight.wake(); }
  protected beyond(by: number) {
    const { flight } = this; if (!flight) return false; const out = -Math.log(by);
    // Once the flight had this gesture, what is left of it doesn't move the house.
    if (flight.landing(out) || (this.flew && flight.goal <= 1 && out < 0)) return true;
    if (flight.goal > 1 || (by < 1 && this.goal.s * by < this.scope / 1.16)) { if (flight.goal <= 1) this.focus(null); flight.pull(out); this.flew = this.many > 0; return true; }
    return false;
  }
  protected dragged(dx: number, dy: number) { if (!this.flight?.on) return this.flew; if (this.flight.turn(dx, dy)) this.flight.wake(); return true; }
  protected tapped() { if (!this.flight?.on) return false; this.travel(this.flight.closer); return true; }
  protected hands(many: number) { this.many = many; if (!many) this.flew = false; if (this.flight) this.flight.busyHands = many > 1; }

  turn() {
    if (this.flight?.on) return;
    const others = [1, 2, 3].filter((by) => this.here((this.side + by) % 4));
    if (!this.everySide && others.length > 0) this.side = (this.side + others[0] + 3) % 4;
    super.turn();
  }

  protected async show(): Promise<void> {
    const { house } = this;
    if (!house || house.rooms.length === 0 || this.gone || !this.saved) return;
    if (!this.turned) {
      const free = this.free(); const best = free.w / free.h < 0.95 && house.bounds.w > house.bounds.d * 1.25 ? 1 : 0;
      this.side = this.here(best) ? best : [0, 1, 2, 3].find((side) => this.here(side)) ?? best;
    }
    const saved = this.here();
    this.more.onSide(this.side, saved, this.here(this.side, true));
    if (!saved) { if (this.wanted.startsWith("render:")) { this.wanted = ""; this.job += 1; } return super.show().then(() => { if (!this.wanted.startsWith("render:") && this.picture?.base !== this.mixer?.canvas) this.drop(); void this.lift(); }); }
    const key = `render:${saved.floor}.${saved.side}.${saved.at}`;
    if (key === this.wanted) { void this.lift(); return; }
    this.wanted = key;
    const job = ++this.job; const late = () => this.gone || job !== this.job;
    if (this.shownFloor !== this.floor) { this.picture = null; this.canvas.style.visibility = "hidden"; }
    this.options.onBusy(true);
    try {
      const render = await openRender(this.more.hass(), saved, Math.max(screen.width, screen.height) * Math.min(2, window.devicePixelRatio || 1) * 1.25);
      if (late()) { render.images.forEach((image) => image.close()); return; }
      const mixer = new Mixer(render, render.wide, Math.round((render.h * render.wide) / render.w), () => { if (this.mixer === mixer && !this.gone) { this.mixer = null; this.fell = 1; this.retry(); } });
      this.drop(); this.mixer = mixer; this.fell = 0;
      this.picture = { w: mixer.w, h: mixer.h, matrix: render.matrix, base: mixer.canvas, lights: [] }; this.drawn = key;
    } catch {
      if (late()) return;
      if (this.fell > 0 && this.fell < 40) { this.fell += 1; this.retry(); return; }
      // A file that doesn't open: the pictures of the Light version take its place.
      this.broken.add(key.slice(7)); this.wanted = ""; return this.show();
    }
    this.shownFloor = this.floor; this.tinted.clear();
    this.canvas.width = this.picture.w; this.canvas.height = this.picture.h;
    Object.assign(this.canvas.style, { width: `${this.picture.w}px`, height: `${this.picture.h}px`, visibility: "" });
    this.ease(true); this.fit(true);
    this.options.onBusy(false); void this.lift();
  }

  protected compose() {
    const { ctx, mixer, picture } = this;
    if (!mixer || !picture || picture.base !== mixer.canvas) { super.compose(); return; }
    if (this.gone) return;
    mixer.draw(this.day, this.glows);
    ctx.globalCompositeOperation = "copy"; ctx.globalAlpha = 1; ctx.drawImage(mixer.canvas, 0, 0); ctx.globalCompositeOperation = "source-over"; this.tell();
  }

  /** Lamps come on and go off in a third of a second. */
  private ease(now = false) {
    cancelAnimationFrame(this.easing); this.easing = 0;
    const from = new Map(this.glows); const began = performance.now();
    const go = (time: number) => {
      const t = now || this.options.still ? 1 : Math.min(1, Math.max(0, (time - began) / 340)); const k = 1 - (1 - t) ** 2;
      this.glows = new Map([...new Set([...from.keys(), ...this.asked.keys()])].flatMap((id): Array<[string, Glow]> => { const a = from.get(id)?.level ?? 0, to = this.asked.get(id); const level = a + ((to?.level ?? 0) - a) * k; return level > 0.002 ? [[id, { color: to?.color ?? from.get(id)!.color, level }]] : []; }));
      this.compose();
      this.easing = t < 1 && !this.gone ? requestAnimationFrame(go) : 0;
    };
    if (now || this.options.still) go(began); else this.easing = requestAnimationFrame(go);
  }

  private retry() { this.wanted = ""; window.clearTimeout(this.later); this.later = window.setTimeout(() => { if (!this.gone) void this.show(); }, 3000); }
  private drop() { this.land(); const old = this.mixer; this.mixer = null; old?.dispose(); }
  dispose() { this.gone = true; window.clearTimeout(this.later); cancelAnimationFrame(this.easing); super.dispose(); this.drop(); }
}

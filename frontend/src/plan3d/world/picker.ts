import { Desk, merc, metres, unmerc, type Maps, type Pt, type Tile } from "./geo";

// The map where the home is marked: it moves under a pin that stays in the middle. The buttons around it
// belong to the panel (components/PlaceMap.tsx).

export interface MapState { ready: boolean; failed: boolean; /** How many floors the map says the marked building has (0: unknown). */ floors: number }

const ROADS: Record<string, number> = { motorway: 14, trunk: 13, primary: 12, secondary: 10, tertiary: 9, minor: 7 };
const FAR = 3; const NEAR = 19.4;

export class PlaceMap {
  private ink: CanvasRenderingContext2D;
  private desk: Desk;
  private x: number; private y: number; private zoom: number;
  private asked = false;
  private pictures = new Map<string, ImageBitmap | null | undefined>();
  private streets = new Map<string, Tile | undefined>();
  private homes = new Map<string, Tile | undefined>();
  private hands = new Map<number, { x: number; y: number }>();
  private state: MapState = { ready: false, failed: false, floors: 0 };
  private watcher: ResizeObserver;

  constructor(private canvas: HTMLCanvasElement, maps: Maps, start: { lat: number; lon: number }, close: boolean, private onState: (state: MapState) => void) {
    this.ink = canvas.getContext("2d")!; this.desk = new Desk(maps);
    [this.x, this.y] = merc(start.lat, start.lon); this.zoom = close ? 18 : 4;
    canvas.addEventListener("pointerdown", this.down); canvas.addEventListener("pointermove", this.move);
    canvas.addEventListener("pointerup", this.up); canvas.addEventListener("pointercancel", this.up);
    canvas.addEventListener("wheel", this.wheel, { passive: false });
    this.watcher = new ResizeObserver(this.wake); this.watcher.observe(canvas);
    this.wake();
  }

  dispose() {
    this.desk.gone = true; this.watcher.disconnect();
    const { canvas } = this;
    canvas.removeEventListener("pointerdown", this.down); canvas.removeEventListener("pointermove", this.move);
    canvas.removeEventListener("pointerup", this.up); canvas.removeEventListener("pointercancel", this.up); canvas.removeEventListener("wheel", this.wheel);
    for (const one of this.pictures.values()) one?.close();
    this.pictures.clear();
  }

  get spot() { return unmerc(this.x, this.y); }
  /** Near enough to tell one house from the next. */
  get close() { return this.zoom > 14.5; }
  jump(lat: number, lon: number) { [this.x, this.y] = merc(lat, lon); this.zoom = 17.6; this.wake(); }
  retry() { this.pictures.clear(); this.streets.clear(); this.homes.clear(); this.tell({ failed: false }); this.wake(); }

  near(by: number, x = this.canvas.clientWidth / 2, y = this.canvas.clientHeight / 2) {
    const was = 256 * 2 ** this.zoom; this.zoom = Math.min(NEAR, Math.max(FAR, this.zoom + by)); const now = 256 * 2 ** this.zoom;
    const dx = x - this.canvas.clientWidth / 2; const dy = y - this.canvas.clientHeight / 2;
    this.go(this.x + dx / was - dx / now, this.y + dy / was - dy / now);
  }

  private go(x: number, y: number) { this.x = ((x % 1) + 1) % 1; this.y = Math.min(0.97, Math.max(0.03, y)); this.wake(); }
  private tell(news: Partial<MapState>) { const next = { ...this.state, ...news }; if (JSON.stringify(next) === JSON.stringify(this.state)) return; this.state = next; this.onState(next); }
  private wake = () => { if (this.asked || this.desk.gone) return; this.asked = true; requestAnimationFrame(this.draw); };

  private at(event: PointerEvent | WheelEvent) { const box = this.canvas.getBoundingClientRect(); return { x: event.clientX - box.left, y: event.clientY - box.top }; }
  private down = (event: PointerEvent) => { try { this.canvas.setPointerCapture(event.pointerId); } catch { /* already gone */ } this.hands.set(event.pointerId, this.at(event)); };
  private move = (event: PointerEvent) => {
    const was = this.hands.get(event.pointerId);
    if (!was) return;
    const now = this.at(event); const share = 256 * 2 ** this.zoom * this.hands.size;
    if (this.hands.size === 2) {
      const other = [...this.hands.entries()].find(([id]) => id !== event.pointerId)![1];
      const a = Math.hypot(was.x - other.x, was.y - other.y); const b = Math.hypot(now.x - other.x, now.y - other.y);
      if (a > 5 && b > 5) this.near(Math.log2(b / a), (now.x + other.x) / 2, (now.y + other.y) / 2);
    }
    this.hands.set(event.pointerId, now);
    this.go(this.x - (now.x - was.x) / share, this.y - (now.y - was.y) / share);
  };
  private up = (event: PointerEvent) => { this.hands.delete(event.pointerId); };
  private wheel = (event: WheelEvent) => { event.preventDefault(); const { x, y } = this.at(event); this.near(-event.deltaY * 0.004, x, y); };

  private tile(all: Map<string, Tile | undefined>, kind: "streets" | "houses", x: number, y: number) {
    const key = `${x},${y}`;
    if (!all.has(key)) {
      all.set(key, undefined);
      this.desk.tile(kind, x, y).then((one) => { all.set(key, one); this.wake(); }, () => { if (!this.desk.gone && !this.state.ready) this.tell({ failed: true }); });
    }
    return all.get(key);
  }

  private draw = () => {
    this.asked = false;
    if (this.desk.gone) return;
    const { canvas, ink, zoom } = this; const w = canvas.clientWidth; const h = canvas.clientHeight; const dpr = Math.min(2, window.devicePixelRatio || 1);
    if (!w || !h) return;
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) { canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr); }
    ink.setTransform(dpr, 0, 0, dpr, 0, 0); ink.fillStyle = "#3d463c"; ink.fillRect(0, 0, w, h);
    const world = 256 * 2 ** zoom; const X = (x: number) => (x - this.x) * world + w / 2; const Y = (y: number) => (y - this.y) * world + h / 2;
    const tiles = (z: number, each: (x: number, y: number, left: number, top: number, size: number) => void) => {
      const n = 2 ** z; const size = world / n;
      for (let x = Math.floor((this.x - w / 2 / world) * n); x <= (this.x + w / 2 / world) * n; x += 1) for (let y = Math.max(0, Math.floor((this.y - h / 2 / world) * n)); y <= Math.min(n - 1, (this.y + h / 2 / world) * n); y += 1) each(x, y, X(x / n), Y(y / n), size);
    };
    const z = Math.min(14, Math.max(2, Math.round(zoom)));
    tiles(z, (x, y, left, top, size) => {
      const n = 2 ** z; const path = `photo/${z}/${((x % n) + n) % n}/${y}`;
      if (!this.pictures.has(path)) {
        this.pictures.set(path, undefined);
        void this.desk.image(path, true).then((one) => { if (this.desk.gone) { one?.close(); return; } this.pictures.set(path, one); if (one) this.tell({ ready: true, failed: false }); else if (!this.state.ready) this.tell({ failed: true }); this.wake(); });
      }
      const one = this.pictures.get(path);
      if (one) ink.drawImage(one, left, top, size + 0.6, size + 0.6);
    });
    ink.fillStyle = "rgba(255,255,255,.16)"; ink.fillRect(0, 0, w, h);
    if (zoom < 13.4) { this.tell({ floors: 0 }); return; }
    const metre = world / metres(unmerc(0, this.y).lat);
    const path = (rings: Pt[][], x: number, y: number, shut: boolean) => {
      ink.beginPath();
      for (const ring of rings) { ring.forEach(([a, b], i) => { const px = X((x + a) / 16384); const py = Y((y + b) / 16384); if (i) ink.lineTo(px, py); else ink.moveTo(px, py); }); if (shut) ink.closePath(); }
    };
    ink.lineCap = ink.lineJoin = "round";
    let floors = 0;
    if (zoom > 15.4) tiles(14, (x, y) => {
      for (const one of this.tile(this.homes, "houses", x, y)?.building ?? []) {
        const [a, b] = one.rings[0][0]; const px = X((x + a) / 16384); const py = Y((y + b) / 16384);
        if (px < -90 || py < -90 || px > w + 90 || py > h + 90) continue;
        path(one.rings, x, y, true);
        const here = ink.isPointInPath((w / 2) * dpr, (h / 2) * dpr);
        if (here) floors = Number(one.props.num_floors) || Math.round((Number(one.props.height) || 0) / 3);
        ink.fillStyle = here ? "#ffb23f" : "rgba(255,250,240,.72)"; ink.fill();
        ink.strokeStyle = here ? "#8a4b00" : "rgba(60,50,40,.55)"; ink.lineWidth = here ? 2.5 : 1; ink.stroke();
      }
    });
    this.tell({ floors });
    const names: Array<[string, number, number, number]> = [];
    for (const pass of [0, 1]) tiles(14, (x, y) => {
      const tile = this.tile(this.streets, "streets", x, y);
      for (const one of tile?.transportation ?? []) {
        if (one.type !== 2 || one.props.class === "path" || one.props.class === "rail") continue;
        path(one.rings, x, y, false);
        ink.strokeStyle = pass ? "#fff" : "rgba(50,46,50,.4)"; ink.lineWidth = Math.max(1.5, (ROADS[String(one.props.class)] ?? 4) * metre * 0.8) + (pass ? 0 : 2); ink.stroke();
      }
      if (pass && zoom > 15.6) for (const one of tile?.transportation_name ?? []) {
        const line = one.rings[0]; const i = Math.max(1, line.length >> 1);
        if (!one.props.name || line.length < 2) continue;
        const [p, q] = [line[i - 1], line[i]]; let turn = Math.atan2(q[1] - p[1], q[0] - p[0]);
        if (turn > Math.PI / 2) turn -= Math.PI; if (turn < -Math.PI / 2) turn += Math.PI;
        names.push([String(one.props.name), X((x + (p[0] + q[0]) / 2) / 16384), Y((y + (p[1] + q[1]) / 2) / 16384), turn]);
      }
    });
    ink.font = `600 14px ${getComputedStyle(canvas).fontFamily}`; ink.textAlign = "center"; ink.textBaseline = "middle";
    const used: Pt[] = [];
    for (const [name, x, y, turn] of names) {
      if (x < 0 || y < 0 || x > w || y > h || used.some(([a, b]) => Math.hypot(a - x, b - y) < 95)) continue;
      used.push([x, y]); ink.save(); ink.translate(x, y); ink.rotate(turn); ink.lineWidth = 4; ink.strokeStyle = "#fff"; ink.strokeText(name, 0, 0); ink.fillStyle = "#2b2f3a"; ink.fillText(name, 0, 0); ink.restore();
    }
  };
}

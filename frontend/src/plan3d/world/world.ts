import * as THREE from "three";
import type { Box, House3D } from "../types";
import { Building, type Outside } from "./building";
import { Desk, sunNow, type Maps } from "./geo";
import { Globe } from "./globe";
import { clamp, mix, smooth } from "./mass";
import { Place } from "./place";
import { Town } from "./town";

// The home seen from outside: past the whole house the view goes on to its roof, its street, its city and the
// Earth. Nothing here exists until somebody goes out for the first time, and it goes away a while after they
// are back, so the plan alone costs what it always did.

/** 1 the house open, 2 its roof or building, 3 the street, 5 the Earth. The city (4) only goes by, on the way. */
export const STOPS = [1, 2, 3, 5];
export const stopAt = (goal: number) => STOPS.reduce((best, stop) => (Math.abs(stop - goal) < Math.abs(best - goal) ? stop : best));
export type Going = "" | "loading" | "failed";
export interface WorldSpec extends Outside { lat: number; lon: number; maps: Maps }
export interface Sky { condition: string; lit: Set<string> }
export interface Spot { x: number; y: number; show: number }
export interface Marks { /** The house is closed: what is written in its rooms goes. */ closed: boolean; here: Spot; pin: Spot; energy: number; spots: Record<"solar" | "house" | "battery" | "grid", { x: number; y: number }> }
interface View { x: number; z: number; az: number; pol: number; dist: number }

export const HIGH = 9000; // Metres over the city.
export const EARTH = 6371000;
const WIDE = 0.554; // How much the camera takes in at one metre.
/** After this long without a touch the street rests: it is only drawn again as the light changes. */
const REST = 45000;
/** Back in the house for this long, what is outside is let go. */
const LEAVE = 150000;

/** How much of the daylight outside reaches the open house while it is the one being looked at. */
const INDOORS = 0.8;
/** A map that didn't come by itself is asked for again after this. */
const RETRY = 60000;

/** What would stand between the viewer and the open house isn't drawn. */
function seeThrough(look: THREE.Material, uniforms: Record<string, THREE.IUniform>) {
  if (look.userData.seen) return;
  look.userData.seen = true;
  const before = look.onBeforeCompile; const key = String(before);
  look.onBeforeCompile = (shader, renderer) => {
    before.call(look, shader, renderer);
    Object.assign(shader.uniforms, uniforms);
    shader.vertexShader = "varying vec3 seen;\n" + shader.vertexShader.replace("#include <project_vertex>", "#include <project_vertex>\nvec4 seen4=vec4(transformed,1.);\n#ifdef USE_INSTANCING\nseen4=instanceMatrix*seen4;\n#endif\nseen=(modelMatrix*seen4).xyz;");
    // Where the line of sight through this point meets the floor of the house.
    shader.fragmentShader = "varying vec3 seen;uniform vec4 hole;uniform float open;uniform vec3 eye;\n" + shader.fragmentShader.replace("void main() {", "void main() {\nif(open>0.&&seen.y>.2&&seen.y<eye.y){vec2 q=eye.xz+(seen.xz-eye.xz)*eye.y/(eye.y-seen.y);vec2 m=max(hole.xy-q,q-hole.zw);if(smoothstep(0.,.5,max(m.x,m.y))+1.-open<fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)+.001)discard;}");
  };
  look.customProgramCacheKey = () => `seen|${key}`;
  look.needsUpdate = true;
}

export const along = (list: number[], at: number) => { const i = Math.min(list.length - 2, Math.max(0, Math.floor(at))); return mix(list[i], list[i + 1], clamp(at - i)); };
/** The same up to the street; from there to the Earth it speeds up little by little, without a jump over the city. */
export const climb = (list: number[], at: number) => {
  if (at <= 2) return along(list, at);
  const i = at < 3 ? 2 : 3; const t = Math.min(1, at - i); const middle = (list[4] - list[2]) / 2;
  const [a, b] = i === 2 ? [Math.min(list[2] - list[1], middle), middle] : [middle, list[4] - list[3]];
  const t2 = t * t; const t3 = t2 * t;
  return list[i] * (2 * t3 - 3 * t2 + 1) + a * (t3 - 2 * t2 + t) + list[i + 1] * (3 * t2 - 2 * t3) + b * (t3 - t2);
};
const WET = new Set(["rainy", "pouring", "lightning-rainy", "hail", "snowy-rainy"]);
const DULL = new Set(["cloudy", "fog", "lightning", "snowy", "exceptional"]);

export interface WorldHost {
  light: boolean;
  sharp: number;
  renderer: THREE.WebGLRenderer;
  still: () => boolean;
  /** Whether the street shows around the open house too. */
  around: () => boolean;
  house: () => House3D | undefined;
  /** The furniture that stands outside, for the balconies of the other floors. */
  outdoors: () => Array<THREE.Mesh<THREE.BufferGeometry, THREE.Material>>;
  wake: () => void;
  onGoing: (going: Going) => void;
  onStop: (stop: number) => void;
  onAround: (there: boolean) => void;
}

export class World {
  level = 1; goal = 1;
  /** Which way the light comes from, its color, how much night it is and how covered the sky. */
  beam = new THREE.Vector3(0.4, 0.8, 0.4); sunColor = new THREE.Color("#fff"); night = 0; grey = 0;
  protected wet = 0; protected gust = 0.25; protected started = false;
  protected speed = 0; protected held = false; protected from = 1; protected settling = 0;
  protected touched = 0; protected vigor = 1; protected sway = 0; protected lastIn = 0; protected told = 1;
  /** How much of the street is there around the open house. */
  protected near = 0; protected since = 0; protected stale = false; protected retry = 0; protected said = false; protected pictures?: Desk;
  protected hole = { hole: { value: new THREE.Vector4() }, open: { value: 0 }, eye: { value: new THREE.Vector3() } };
  protected wash = "";
  protected scenes?: { town: Town; building: Building; place: Place; globe: Globe; home: Box; desk: Desk; far?: boolean };
  protected desk?: Desk; protected wanted = 0; protected clock = 0; protected dist = 30; protected mid = new THREE.Vector3(); protected high = 0;
  protected sky: Sky = { condition: "", lit: new Set() };
  protected fade = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
    // What is outside comes in over the page behind the canvas: it takes what was drawn down to a share of itself.
    transparent: true, depthTest: false, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.ZeroFactor, blendDst: THREE.SrcAlphaFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.SrcAlphaFactor,
    uniforms: { share: { value: 1 } }, vertexShader: "void main(){gl_Position=vec4(position.xy,0.,1.);}", fragmentShader: "uniform float share;void main(){gl_FragColor=vec4(0.,0.,0.,share);}",
  }));
  protected flat = new THREE.OrthographicCamera();

  constructor(protected spec: WorldSpec, protected host: WorldHost) { this.fade.frustumCulled = false; }

  /** The view is outside, or on its way there or back. */
  get on() { return Boolean(this.scenes) && (this.level > 1.0005 || this.goal > 1); }
  /** How much of the daylight outside reaches the open house. */
  get day() { return this.there ? mix(this.near * INDOORS, 1, smooth(1, 1.35, this.level)) : 0; }
  /** Something of the street is drawn: the view is outside, or the open house stands in it. */
  get there() { return this.on || (Boolean(this.scenes) && this.near > 0); }
  /** For how long (seconds): the first pictures say nothing about the device. */
  get age() { return this.there ? (performance.now() - this.since) / 1000 : 0; }
  protected get share() { return Math.max(this.near * this.near * (3 - 2 * this.near), this.on ? smooth(1, 1.14, this.level) : 0); }
  get covered() { return this.on && this.level > 1.98; }
  get closed() { return this.on && this.level > 3.75; }
  get ground() { return this.there ? 1 - this.share : 1; }

  setSky(sky: Sky) {
    const news = sky.condition !== this.sky.condition || sky.lit.size !== this.sky.lit.size || [...sky.lit].some((id) => !this.sky.lit.has(id));
    this.sky = sky;
    if (news && this.there) this.host.wake();
  }

  /* ---------- hands ---------- */

  touch() { this.touched = performance.now(); }

  /** One pinch moves about one stop; letting go settles on the next one, in the direction it was going. */
  pull(by: number) {
    this.touch();
    if (!this.scenes) { if (by > 0) this.go(2); return; }
    if (!this.held) { this.held = true; this.from = stopAt(this.goal); }
    // From the street to the Earth there are two steps in one.
    this.goal = clamp(this.goal + by * (this.goal > 3 || (this.goal === 3 && by > 0) ? 2 : 1.15), 1, 5); this.beyond();
    if (by < 0 && this.goal <= 1) this.back = performance.now();
    window.clearTimeout(this.settling); this.settling = window.setTimeout(this.settle, 260);
    this.tell();
  }

  /** The gesture that brought the view back ends in the house: what is left of it doesn't go on into a room. */
  protected back = 0;
  landing(by: number) {
    const now = performance.now();
    if (by >= 0 || (!(this.on && this.goal <= 1) && now - this.back > 450)) return false;
    this.back = now;
    return true;
  }

  /** Fingers still on the glass: they have not finished. */
  busyHands = false;
  protected settle = () => {
    if (!this.held) return;
    if (this.busyHands) { this.settling = window.setTimeout(this.settle, 120); return; }
    this.held = false;
    const moved = this.goal - this.from;
    if (Math.abs(moved) < 0.12) this.goal = this.from;
    else { const ahead = STOPS.filter((stop) => (moved > 0 ? stop >= this.goal - 0.35 && stop > this.from : stop <= this.goal + 0.35 && stop < this.from)); this.goal = ahead.length > 0 ? (moved > 0 ? Math.min(...ahead) : Math.max(...ahead)) : stopAt(this.goal); }
    this.tell(); this.host.wake();
  };

  /** The stop before this one, closer to the house. */
  get closer() { return Math.max(1, ...STOPS.filter((stop) => stop < stopAt(this.goal))); }

  go(to: number) {
    this.touch(); this.held = false;
    if (to > 1 && !this.scenes) { this.wanted = to; this.host.onGoing("loading"); void this.load(); return; }
    this.wanted = 0;
    if (to === 5 && this.scenes) this.scenes.globe.turn = this.scenes.globe.lean = 0;
    this.goal = to; this.beyond(); this.tell(); this.host.wake();
  }

  /** Turns the Earth; false when the view is not that far. */
  turn(dx: number, dy: number) {
    this.touch();
    if (!this.on || this.level < 4.6) return false;
    const { globe } = this.scenes!;
    globe.turn -= dx * 0.0045; globe.lean = clamp(globe.lean + dy * 0.0035, -0.9, 0.9);
    return true;
  }

  protected tell() { const stop = stopAt(this.goal); if (stop === this.told) return; this.told = stop; this.host.onStop(stop); }

  /* ---------- what is there ---------- */

  protected get loading() { return Boolean(this.desk) && this.desk !== this.scenes?.desk; }

  /** The house changed, or what is known of the building: the street stays until the new one is ready. */
  renew(spec = this.spec) {
    this.spec = spec;
    if (!this.there) { this.unload(); return; }
    if (this.loading) { this.desk!.gone = true; this.desk = this.scenes?.desk; }
    this.stale = true; this.retry = 0; this.host.wake();
  }

  /** The city and the Earth are only brought when somebody goes that way. */
  protected beyond() {
    const { scenes } = this;
    if (!scenes || scenes.far || this.goal <= 1) return;
    scenes.far = true; scenes.place.beyond();
    if (this.pictures) return;
    this.pictures = new Desk(this.spec.maps);
    void scenes.globe.photo(this.pictures, !this.host.light, this.host.sharp, () => { if (this.on) this.host.wake(); });
  }

  protected async load() {
    if (this.loading) return;
    const house = this.host.house();
    if (!house) return;
    const { host, spec } = this; const was = this.scenes; const desk = new Desk(spec.maps, was?.desk); this.desk = desk; this.stale = false;
    const town = new Town(host.light); const place = new Place(); if (this.wash) place.wash = this.wash; const building = new Building(house, spec, host.outdoors()); const globe = was?.globe ?? new Globe(spec);
    const home = house.bounds;
    const drop = () => { town.dispose(); place.dispose(); building.dispose(); if (!was) globe.dispose(); };
    try {
      await place.load(desk, spec, town, building, home, Boolean(spec.flat), host.light, host.sharp);
      if (desk.gone) { drop(); return; }
      town.scene.add(building.group, place.things);
      building.spots.grid.copy(place.pole); if (spec.flat) building.spots.grid.set(building.x + building.w / 2 + 6, 1 - building.drop, building.z + building.d / 2 + 5);
      this.hole.hole.value.set(home.x - 1.2, home.z - 1.2, home.x + home.w + 1.2, home.z + home.d + 1.2);
      place.things.traverse((one) => { const look = (one as THREE.Mesh).material; if (look instanceof THREE.MeshLambertMaterial || look instanceof THREE.MeshBasicMaterial) seeThrough(look, this.hole); });
      this.scenes = { town, building, place, globe, home, desk };
      if (was) this.drop(was); else { this.started = false; this.touch(); this.since = performance.now(); }
      this.beyond();
      window.clearInterval(this.clock); this.clock = window.setInterval(this.minute, 20000);
      host.onGoing("");
      if (this.wanted) this.go(this.wanted); else host.wake();
    } catch (error) {
      console.warn("HomeDeck: the map didn't come", error);
      drop(); desk.gone = true;
      if (this.desk !== desk) return;
      // Nobody asked for the street around the house: it is tried again later, without a word.
      this.desk = was?.desk; this.stale = Boolean(was); this.retry = performance.now() + RETRY; window.setTimeout(host.wake, RETRY + 100);
      if (this.wanted) { this.wanted = 0; host.onGoing("failed"); }
    }
  }

  /** The light goes on changing while nobody touches it; a while after they are back in the house, all of this goes. */
  protected minute = () => {
    if (this.there) { if (!document.hidden) this.host.wake(); return; }
    if (performance.now() - this.lastIn > LEAVE) this.unload();
  };

  /** Back in the house, with nothing outside. */
  unload() {
    window.clearInterval(this.clock); window.clearTimeout(this.settling);
    if (this.desk) { this.desk.gone = true; if (!this.scenes) this.host.onGoing(""); }
    this.desk = undefined; this.wanted = 0; this.held = false;
    const { scenes } = this;
    this.scenes = undefined; this.level = this.goal = 1; this.speed = 0; this.near = 0; this.stale = false; this.tell(); this.say();
    if (this.pictures) { this.pictures.gone = true; this.pictures = undefined; }
    if (!scenes) return;
    this.drop(scenes); scenes.globe.dispose();
  }

  protected say() { if (this.said !== this.near > 0) { this.said = !this.said; this.host.onAround(this.said); } }

  protected drop(scenes: NonNullable<World["scenes"]>) {
    scenes.desk.gone = true;
    scenes.town.scene.remove(scenes.building.group);
    scenes.town.dispose(); scenes.building.dispose(); scenes.place.dispose();
    scenes.town.scene.traverse((one) => { const mesh = one as THREE.Mesh; mesh.geometry?.dispose(); if (mesh.material && !Array.isArray(mesh.material)) mesh.material.dispose(); });
  }

  dispose() { this.unload(); this.fade.geometry.dispose(); this.fade.material.dispose(); }

  /* ---------- drawing ---------- */

  /** Moves everything on; true while there is more to come. */
  step(dt: number): boolean {
    const around = this.host.around(); const still = this.host.still();
    if ((around || this.on) && (this.stale || (around && !this.scenes)) && !this.loading && performance.now() > this.retry) void this.load();
    if (!this.there && !(around && this.scenes)) { if (this.lastIn === 0 || this.level > 1) this.lastIn = performance.now(); return false; }
    this.lastIn = performance.now();
    const aim = around ? 1 : 0; const coming = this.near !== aim;
    this.near = still ? aim : clamp(this.near + Math.sign(aim - this.near) * Math.min(Math.abs(aim - this.near), dt * 0.8)); this.say();
    const moving = this.follow(dt, still); const changing = this.air(dt, still);
    return moving || coming || this.vigor > 0 || changing;
  }

  /** Quick to follow the fingers, soft to stop. */
  protected follow(dt: number, still: boolean) {
    if (still) { this.level = this.goal; this.speed = 0; }
    else {
      const fast = mix(1.25, 0.5, smooth(2.9, 3.2, this.level)); const want = clamp((this.goal - this.level) * 3.4, -fast, fast);
      this.speed += (want - this.speed) * Math.min(1, dt * (this.held ? 14 : 5)); this.level = clamp(this.level + this.speed * dt, 1, 5);
      if (Math.abs(this.goal - this.level) < 0.002 && Math.abs(this.speed) < 0.01) { this.level = this.goal; this.speed = 0; }
    }
    const moving = this.level !== this.goal || this.speed !== 0;
    this.vigor = still ? 0 : clamp(this.vigor + (performance.now() - this.touched < REST ? dt * 1.5 : -dt * 0.4));
    if (!this.held) this.sway += dt * this.vigor;
    return moving;
  }

  /** The weather and the hour, little by little. */
  protected air(dt: number, still: boolean) {
    const { condition } = this.sky; const wet = WET.has(condition) ? 1 : 0; const windy = condition.startsWith("windy");
    const aims = [wet || DULL.has(condition) ? (condition === "cloudy" || condition === "windy-variant" ? 0.8 : 1) : condition === "partlycloudy" ? 0.3 : windy ? 0.25 : 0, wet, windy ? 1 : wet ? 0.6 : 0.22];
    const share = still || !this.started ? 1 : 1 - Math.exp(-dt * 1.8); this.started = true;
    this.grey += (aims[0] - this.grey) * share; this.wet += (aims[1] - this.wet) * share; this.gust += (aims[2] - this.gust) * share;
    const { lat, lon } = this.spec; const sun = sunNow(Date.now(), lat, lon); const { front } = this.scenes!.place;
    this.scenes!.globe.sunOver(sun.lat, sun.lon);
    this.night = 1 - smooth(-0.1, 0.24, sun.up);
    if (this.night < 0.96) this.beam.set(sun.east * front[1] - sun.south * front[0], Math.max(0.16, sun.up), sun.east * front[0] + sun.south * front[1]).normalize(); else this.beam.set(0.45, 0.8, 0.4).normalize();
    this.sunColor.set("#fff3e0").lerp(new THREE.Color("#ff9a52"), smooth(0.62, 0.12, sun.up) * (1 - this.night) * 0.85).lerp(new THREE.Color("#8ea2ff"), this.night);
    return Math.abs(aims[0] - this.grey) > 0.01;
  }

  /** Takes the camera over from the plan, little by little. `turned`: how far the plan was turned to fit an upright screen. */
  place(camera: THREE.PerspectiveCamera, now: View, size: { w: number; h: number }, shift: { x: number; y: number }, turned: number) {
    const { building, home, place } = this.scenes!; const at = this.level; const flat = Boolean(this.spec.flat);
    const free = { w: Math.max(0.4, 1 - 2 * Math.abs(shift.x)), h: Math.max(0.4, 1 - 2 * Math.abs(shift.y)) };
    const shape = (size.w * free.w) / (size.h * free.h); const wide = WIDE * free.h; const upright = shape < 0.95;
    const high = building.top + building.drop; const tall = high > 4;
    const w = Math.max(home.w, building.w); const d = Math.max(home.d, building.d);
    const whole = upright ? Math.max(d / (wide * shape * 0.74), w / wide) : Math.max(w / (wide * shape), (d * 0.8 + 2.2) / wide) * 1.27;
    const lofty = tall ? Math.max((high + 6) / wide, (w + 8) / (wide * shape * (upright ? 0.72 : 1))) * 1.3 : 0;
    const roof = tall ? Math.max(whole * 1.35, lofty) : whole * 1.5; const street = Math.max(whole * 5, lofty * 1.9);
    const far = (4.9 / Math.min(1, (size.w / size.h) * 1.02) - 1) * EARTH;
    this.dist = Math.exp(climb([now.dist, roof, street, HIGH * place.unit, far * place.unit].map(Math.log), at - 1));
    const out = smooth(1.1, 2, at); const { mid } = this;
    mid.set(mix(now.x, building.x, out), mix(0.3, tall ? (building.top - building.drop) / 2 - smooth(2, 3, at) * high * 0.12 : 1, out), mix(now.z, building.z, out));
    // Seen from straight above, north is up.
    const straight = smooth(3.1, 4, at); const own = now.az - turned * smooth(flat ? 1.1 : 2.1, flat ? 2 : 3, at); const { north } = place;
    const az = own + Math.atan2(Math.sin(north - own), Math.cos(north - own)) * straight;
    const pol = straight >= 1 ? 0.0004 : clamp(mix(along([0.8, tall ? 1.12 : 0.98, tall ? 0.9 : 0.86, 0.12], at - 1) + (now.pol - 0.8) * (1 - smooth(3, 4, at)), 0.02, straight), 0.0004, 1.28);
    const { dist } = this;
    camera.position.set(mid.x + dist * Math.sin(pol) * Math.sin(az), mid.y + dist * Math.cos(pol), mid.z + dist * Math.sin(pol) * Math.cos(az));
    camera.lookAt(mid); camera.near = Math.max(0.8, dist * 0.08); camera.far = dist * 4 + 900;
    const aside = 1 - smooth(3.2, 4, at);
    camera.setViewOffset(size.w, size.h, shift.x * size.w * aside, shift.y * size.h * aside, size.w, size.h);
    camera.updateMatrixWorld();
  }

  /** The Earth and the city, then the street and our building, then the house (`home`), then the clouds. */
  draw(camera: THREE.PerspectiveCamera, size: { w: number; h: number }, shift: { x: number; y: number }, dt: number, home: () => void) {
    const { building, globe, place, town } = this.scenes!; const { renderer } = this.host; const { dist, grey, level, mid, night } = this; const pace = dt * this.vigor;
    const aspect = size.w / size.h; const high = (this.high = dist / place.unit); const over = smooth(700000, 2100000, high);
    town.wind.value = this.gust;
    if (place.post) place.post.visible = level > 1.3;
    this.hole.open.value = 1 - smooth(1.05, 1.5, level); this.hole.eye.value.copy(camera.position);
    const shape = building.update(level, night, this.sky.lit);
    town.update({ level, night, dir: this.beam, grey, rain: this.wet, dist, mid, under: building.drop * (1 - smooth(1.2, 2.4, level)), dt: pace, shape }, this.sunColor, renderer);
    renderer.autoClear = false; renderer.setRenderTarget(null);
    renderer.setClearColor(over > 0 ? "#04060f" : town.fog.color, 1); renderer.clear();
    if (over > 0) {
      const e = smooth(4.62, 5, level);
      globe.update(level - 4, aspect, dt, Math.sin(this.sway * 0.16) * 0.3, high);
      globe.camera.setViewOffset(size.w, size.h, shift.x * size.w * e, (shift.y + 0.03) * size.h * e, size.w, size.h); globe.camera.updateMatrixWorld();
      renderer.render(globe.scene, globe.camera);
    }
    place.update({ dt: pace, night, grey, sun: this.sunColor, fog: town.fog, show: 1 - over, high: smooth(20000, 300000, high), day: globe.day, metres: high });
    if (over < 1) renderer.render(place.scene, camera);
    if (level < 3.9) renderer.render(town.scene, camera);
    const { share } = this;
    if (share < 1) { this.fade.material.uniforms.share.value = share; renderer.render(this.fade, this.flat); }
    if (!this.closed) home();
    const cover = smooth(3.3, 3.75, level) * (1 - smooth(3.8, 4, level)) * mix(0.36, 0.75, grey);
    if (cover > 0.002) {
      const { uniforms } = globe.veil.look;
      uniforms.cover.value = cover * 1.25; uniforms.zoom.value = Math.exp((level - 3) * 1.6) * 1.15; uniforms.aspect.value = aspect; uniforms.time.value += pace;
      uniforms.tone.value.set("#ffffff").lerp(new THREE.Color("#ffcfa6"), smooth(0.62, 0.12, this.beam.y) * (1 - night) * 0.6).lerp(new THREE.Color("#3a4470"), night); uniforms.under.value.set("#a9bdd2").lerp(new THREE.Color("#161b36"), night);
      renderer.render(globe.veil.scene, globe.veil.camera);
    }
    renderer.autoClear = true; renderer.setClearColor(0x000000, 0);
  }

  stir() { this.scenes?.town.stir(); }

  /** Where what is written goes, on the screen. */
  marks(camera: THREE.PerspectiveCamera, size: { w: number; h: number }): Marks | null {
    if (!this.on) return null;
    const { building, globe } = this.scenes!; const { level } = this;
    const on = (p: { x: number; y: number }) => ({ x: (p.x * 0.5 + 0.5) * size.w, y: (0.5 - p.y * 0.5) * size.h });
    const at = (spot: THREE.Vector3) => on(spot.clone().project(camera)); const spots = building.spots;
    const tall = building.top + building.drop > 6;
    const here = at(tall ? new THREE.Vector3(building.x, 1.3, building.z + building.d / 2) : new THREE.Vector3(building.x, building.top + 2.6, building.z));
    const pin = level > 4.7 ? globe.pin() : null;
    return {
      closed: level > 1.12,
      here: { ...here, show: (tall ? smooth(1.75, 2, level) : smooth(2.6, 2.95, level)) * (1 - smooth(4.3, 4.5, level)) },
      pin: pin?.seen ? { ...on(pin), show: smooth(4.72, 4.9, level) } : { x: 0, y: 0, show: 0 },
      energy: tall ? 0 : smooth(1.75, 2, level) * (1 - smooth(2.25, 2.6, level)),
      spots: { solar: at(spots.solar), house: at(spots.house), battery: at(spots.battery), grid: at(spots.grid) },
    };
  }
  /** Metres over the street. */
  get height() { return this.high; }
}

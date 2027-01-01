import * as THREE from "three";
import type { Box, House3D, Insets } from "../types";
import { clamp, mix, smooth } from "../world/mass";
import { stopAt, World, type Going, type Marks, type WorldSpec } from "../world/world";
import { cameraAt, EAVE, eyeOf, FOV, route, SHAPE, slopes, TAN, WIDE_TAN, type Pose } from "./route";
import type { OpenOutside } from "./store";

// The view from outside in photographs. Each picture of the render lies on what it shows (it says how far everything in it
// is), so the camera really moves between them: from the open house, whose walls rise and whose roof comes down, to its
// street, where the way ends: the city and the Earth are only in the drawn views (world.ts).

/** The colors and strengths of the lights now, worked out where the render of the inside is (mix.ts). */
export interface Hour { ex: number; day: number; tones: Record<string, number[]> }
export interface FlightOptions {
  spec: WorldSpec;
  /** How the browser shows light (AGX of mix.ts). */
  agx: string;
  still: () => boolean;
  house: () => House3D | undefined;
  /** How the picture of the open house lies on the stage: pixels for each metre at one metre, and its middle. */
  view: () => { f: number; x: number; y: number };
  /** The open house with its lamps as they are, drawn elsewhere. */
  open: () => HTMLCanvasElement;
  onFrame: () => void;
  onGoing: (going: Going) => void;
  onStop: (stop: number) => void;
  onLost: () => void;
}
/** The stop farthest from the house: its street. */
export const LAST = 3;
type Shot = "open" | "roof" | "street" | "empty";

const CORNER = "varying vec2 s;void main(){s=position.xy;gl_Position=vec4(position.xy,0.,1.);}";
const FAR = `uniform highp usampler2D d;uniform vec2 q;
float inv(ivec2 i,ivec2 m){uint v=texelFetch(d,clamp(i,ivec2(0),m),0).r;return v==0u?1e-4:q.x+float(v-1u)*q.y;}
float far(vec2 u){ivec2 z=textureSize(d,0);vec2 p=clamp(u,0.,1.)*vec2(z)-.5;ivec2 i=ivec2(floor(p)),m=z-1;vec2 f=p-vec2(i);vec4 w=vec4(inv(i,m),inv(i+ivec2(1,0),m),inv(i+ivec2(0,1),m),inv(i+ivec2(1,1),m));
float lo=min(min(w.x,w.y),min(w.z,w.w)),hi=max(max(w.x,w.y),max(w.z,w.w));if(hi-lo>.006*hi){vec2 r=mix(w.xz,w.yw,step(.5,f.x));return 1./mix(r.x,r.y,step(.5,f.y));}return 1./mix(mix(w.x,w.y,f.x),mix(w.z,w.w,f.x),f.y);}
`;
/** A picture laid on what it shows: each ray is followed until it meets what the picture saw there. */
const LAID = `varying vec2 s;uniform sampler2D t;uniform mat4 vp,back,now;uniform vec3 eye;uniform float a,strict,top,ground,bare,ahead,below;uniform vec4 keep;${FAR}
float over(vec3 p,out vec2 u){vec4 c=vp*vec4(p,1.);u=c.xy/c.w*.5+.5;return c.w-far(u);}
void main(){vec4 f=back*vec4(s,1.,1.);vec3 dir=normalize(f.xyz/f.w-eye);float a0=max((top-eye.y)/dir.y,0.),a1=dir.y<-.001?(ground-.05-eye.y)/dir.y:5000.;vec2 u;float prev=a0,best=-1.;bool behind=false;
for(int i=1;i<=STEPS;i++){float k=mix(a0,a1,float(i)/float(STEPS));float o=over(eye+dir*k,u);if(o>0.){if(!behind){float lo=prev,hi=k;for(int j=0;j<9;j++){float m=.5*(lo+hi);if(over(eye+dir*m,u)>0.)hi=m;else lo=m;}if(over(eye+dir*hi,u)<.3){best=hi;break;}behind=true;}}else behind=false;prev=k;}
bool lost=best<0.;vec3 p=eye+dir*(lost?a1:best);over(p,u);vec2 e=min(u,1.-u);float good=p.y>below?0.:strict>.5?smoothstep(0.,.03,min(e.x,e.y)):1.;if(strict>.5&&lost&&!(p.x>keep.x&&p.x<keep.y&&p.z>keep.z&&p.z<keep.w))good=0.;
if(bare>.5&&p.y<ground+.05)good=0.;float out_=strict>.5?0.:clamp(max(max(-u.x,u.x-1.),max(-u.y,u.y-1.)),0.,1.);
vec4 c=out_>0.?textureLod(t,clamp(u,.01,.99),min(9.,4.+out_*60.)):textureGrad(t,u,dFdx(s)*.5,dFdy(s)*.5);float k=a*good;if(k*c.a<.002)discard;gl_FragColor=c*k;vec4 n=now*vec4(p-dir*ahead,1.);gl_FragDepth=clamp(n.z/n.w*.5+.5,0.,1.);}`;
/** What rises or comes down on the way, painted with what the picture of the roof shows there. */
const PAINTED = `varying vec3 w;uniform sampler2D t;uniform mat4 vp;uniform float a,low;uniform vec3 plain;${FAR}
void main(){vec3 p=w;p.y=min(p.y,low);vec4 c=vp*vec4(p,1.);vec2 u=c.xy/c.w*.5+.5;gl_FragColor=vec4(mix(texture2D(t,u).rgb,plain,smoothstep(.12,.35,c.w-far(u))),a);}`;
const ADD = `varying vec2 s;uniform sampler2D t;uniform vec3 k,eye,ahead;uniform mat4 back;uniform vec4 win[24];uniform int many;${FAR}
void main(){vec2 u=s*.5+.5;float g=1.;if(many>0){vec4 f=back*vec4(s,1.,1.);vec3 dir=normalize(f.xyz/f.w-eye);vec3 p=eye+dir*far(u)/dot(dir,ahead);float n=0.,m=1e-9;for(int i=0;i<24;i++){if(i>=many)break;vec3 r=p-win[i].xyz;float w=1./(dot(r,r)+.05);w*=w;n+=w*win[i].w;m+=w;}g=n/m;}
gl_FragColor=vec4(pow(texture2D(t,u).rgb,vec3(2.6))*k*g,1.);}`;

interface Laid { vp: THREE.Matrix4; far: THREE.DataTexture; q: THREE.Vector2; look: THREE.ShaderMaterial; eye: THREE.Vector3; ahead: THREE.Vector3; back: THREE.Matrix4; out?: THREE.WebGLRenderTarget; layers: Array<{ name: string; top: number; map: THREE.Texture }> }

export class Flight extends World {
  readonly canvas = document.createElement("canvas");
  private gl: THREE.WebGLRenderer; private camera = new THREE.PerspectiveCamera(FOV, 1, 1, 160);
  private way: ReturnType<typeof route>; private shots = {} as Record<Shot, Laid>; private sum: THREE.WebGLRenderTarget; private open: THREE.CanvasTexture;
  private quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); private all = new THREE.OrthographicCamera(-1, 1, 1, -1, -1, 1);
  private add: THREE.ShaderMaterial; private end: THREE.ShaderMaterial; private walls: THREE.ShaderMaterial; private lid: THREE.ShaderMaterial; private rising = new THREE.Scene(); private falling = new THREE.Scene();
  private size = { w: 1, h: 1 }; private free = { x: 0, y: 0, w: 1, h: 1 }; private aimed = { ...this.free }; private shift = { x: 0, y: 0 };
  private hour: Hour = { ex: 1, day: 1, tones: {} }; private lit = new Set<string>(); private dim = true; private fresh = true;
  private raf = 0; private last = 0; private gone = false; private coarse = typeof matchMedia === "function" && matchMedia("(pointer: coarse)").matches; private crisp = true; private watcher: ResizeObserver;
  away = false;

  constructor(private stage: HTMLElement, private render: OpenOutside, private options: FlightOptions) {
    const host = { light: true, sharp: 4, renderer: undefined as unknown as THREE.WebGLRenderer, still: options.still, around: () => true, house: options.house, outdoors: () => [], wake: () => this.wake(), onGoing: options.onGoing, onStop: options.onStop, onAround: () => undefined };
    super(options.spec, host);
    const { block, shell, shots } = render; const { canvas } = this;
    const gl = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" }); this.gl = host.renderer = gl;
    gl.toneMapping = THREE.ACESFilmicToneMapping; gl.toneMappingExposure = 1.05; gl.shadowMap.enabled = true; gl.shadowMap.type = THREE.PCFShadowMap; gl.shadowMap.autoUpdate = false; gl.setClearColor(0, 0);
    Object.assign(canvas.style, { position: "absolute", left: "0", top: "0", width: "100%", height: "100%", pointerEvents: "none", opacity: "0", transition: options.still() ? "" : "opacity .5s" });
    canvas.addEventListener("webglcontextlost", this.lost);
    this.way = route(shots.open.matrix, block); this.quad.frustumCulled = false;
    const wide = render.wide, high = Math.round((wide * render.h) / render.w); this.sum = new THREE.WebGLRenderTarget(wide, high, { type: THREE.HalfFloatType, depthBuffer: false });
    const raw = { depthTest: false, depthWrite: false, toneMapped: false } as const;
    this.add = new THREE.ShaderMaterial({ ...raw, transparent: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, uniforms: { t: { value: null }, d: { value: null }, q: { value: null }, k: { value: new THREE.Vector3() }, eye: { value: null }, ahead: { value: null }, back: { value: null }, win: { value: Array.from({ length: 24 }, () => new THREE.Vector4()) }, many: { value: 0 } }, vertexShader: CORNER, fragmentShader: ADD });
    this.end = new THREE.ShaderMaterial({ ...raw, uniforms: { t: { value: this.sum.texture }, ex: { value: 1 } }, vertexShader: CORNER, fragmentShader: `varying vec2 s;uniform sampler2D t;uniform float ex;${options.agx}\nvoid main(){vec3 c=agx(texture2D(t,s*.5+.5).rgb*ex);c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.99,78.23)))*43758.5)-.5)/255.;gl_FragColor=vec4(clamp(c,0.,1.),1.);}` });
    this.open = new THREE.CanvasTexture(options.open()); this.open.premultiplyAlpha = true; this.open.minFilter = THREE.LinearMipmapLinearFilter; this.open.anisotropy = 8;
    const tops: Record<Shot, number> = { open: 3, roof: Math.max(14 - block.drop, block.top + 5), street: Math.max(14 - block.drop, block.top + 5), empty: Math.max(14 - block.drop, 1) };
    for (const name of ["empty", "open", "roof", "street"] as const) {
      const shot = shots[name]; const vp = new THREE.Matrix4().fromArray(shot.matrix); const { dir, eye } = eyeOf(shot.matrix);
      const far = new THREE.DataTexture(render.far.get(name)!, shot.w, shot.h, THREE.RedIntegerFormat, THREE.UnsignedShortType); far.internalFormat = "R16UI"; far.minFilter = far.magFilter = THREE.NearestFilter; far.unpackAlignment = 2; far.needsUpdate = true;
      const out = name === "open" ? undefined : new THREE.WebGLRenderTarget(wide, high, { depthBuffer: false, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, anisotropy: 8 }); const q = new THREE.Vector2(shot.low, shot.step);
      const look = new THREE.ShaderMaterial({ transparent: true, toneMapped: false, premultipliedAlpha: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, defines: { STEPS: Math.round(64 + Math.min(48, (block.top + block.drop) * 1.6)) }, uniforms: { t: { value: out ? out.texture : this.open }, d: { value: far }, q: { value: q }, vp: { value: vp }, back: { value: new THREE.Matrix4() }, now: { value: new THREE.Matrix4() }, eye: { value: new THREE.Vector3() }, a: { value: 1 }, strict: { value: name === "street" ? 0 : 1 }, top: { value: tops[name] }, ground: { value: name === "open" && !block.drop ? -0.3 : render.ground }, bare: { value: 0 }, below: { value: 1e4 }, /* its shadow lies on the ground of the others: it wins */ ahead: { value: name === "open" ? 0.05 : 0 }, keep: { value: new THREE.Vector4() } }, vertexShader: CORNER, fragmentShader: LAID });
      const layers = render.layers.filter((layer) => layer.name.startsWith(`${name}.`) && render.images.has(layer.name)).map((layer) => { const map = new THREE.Texture(render.images.get(layer.name)!); map.flipY = false; map.generateMipmaps = false; map.minFilter = THREE.LinearFilter; map.format = THREE.RGBAFormat; map.needsUpdate = true; return { name: layer.name.split(".")[1], top: layer.top, map }; });
      this.shots[name] = { vp, far, q, look, eye, ahead: dir, back: vp.clone().invert(), out, layers };
    }
    if (!block.drop) this.shots.empty.look.uniforms.keep.value.set(block.lot.x0 - 3, block.lot.x1 + 3, block.lot.z0 - 4, block.lot.z1 + 1);
    const { roof } = this.shots; const painted = (low: number, rise: string) => new THREE.ShaderMaterial({ side: THREE.DoubleSide, transparent: true, toneMapped: false, uniforms: { t: { value: roof.out!.texture }, d: { value: roof.far }, q: { value: roof.q }, vp: { value: roof.vp }, by: { value: 1 }, a: { value: 1 }, low: { value: low }, plain: { value: new THREE.Color() } }, vertexShader: `varying vec3 w;uniform float by;void main(){w=position;vec3 p=position;${rise}gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`, fragmentShader: PAINTED });
    this.walls = painted(1.8, "p.y*=by;"); this.lid = painted(1e3, "p.y+=by;");
    const block_ = (into: THREE.Scene, look: THREE.Material, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number) => { const g = new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0); g.translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); into.add(new THREE.Mesh(g, look)); };
    const facing = [Math.sin(this.way.az), Math.cos(this.way.az)];
    for (const [x1, z1, x2, z2, ox, oz] of shell.walls) if (ox * facing[0] + oz * facing[1] > 0.12) block_(this.rising, this.walls, Math.min(x1, x2) - 0.08, Math.max(x1, x2) + 0.08, 0, EAVE, Math.min(z1, z2) - 0.08, Math.max(z1, z2) + 0.08);
    if (shell.garage) { const [x, z, h] = shell.garage; block_(this.rising, this.walls, x - h - 0.3, x + h + 0.3, 0, EAVE, z - 0.14, z + 0.04); }
    for (const [x0, x1, y0, y1, z0, z1] of shell.boxes) block_(this.falling, this.lid, x0, x1, y0, y1, z0, z1);
    for (const one of shell.roofs) {
      const s = slopes(one as Box, shell.over, shell.pitch, false); const p: number[] = [];
      for (const face of s.faces) { const c = [[0, 0], [face.l, 0], [face.l - face.run, face.run], [face.run, face.run]].map(([u, t]) => face.at(u, t, one.y, 0.04)); p.push(...c[0], ...c[1], ...c[2], ...c[0], ...c[2], ...c[3]); }
      const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); this.falling.add(new THREE.Mesh(g, this.lid)); block_(this.falling, this.lid, s.l - 0.1, s.r + 0.1, one.y - 0.09, one.y + 0.03, s.n - 0.1, s.s + 0.1);
    }
    for (const scene of [this.rising, this.falling]) scene.traverse((one) => { one.frustumCulled = false; });
    stage.insertBefore(canvas, stage.firstElementChild?.nextSibling ?? null);
    this.watcher = new ResizeObserver(() => { this.fresh = true; this.wake(); }); this.watcher.observe(stage); this.since = performance.now(); this.touch(); this.wake();
  }

  private lost = (event: Event) => { event.preventDefault(); this.options.onLost(); };

  /* ---------- what changes ---------- */

  setHour(hour: Hour, lit: Set<string>) { this.hour = hour; this.lit = lit; this.dim = true; this.wake(); }
  setFree(size: { w: number; h: number }, insets: Insets) {
    const next = { x: insets.left, y: insets.top, w: Math.max(40, size.w - insets.left - insets.right), h: Math.max(40, size.h - insets.top - insets.bottom) };
    if (this.free.w === 1 || !this.on) this.free = { ...next }; this.aimed = next; this.wake();
  }
  setAway(away: boolean) { this.away = away; if (!away) this.wake(); }
  wake() { if (!this.raf && !this.gone && !this.away) { this.last = 0; this.raf = requestAnimationFrame(this.tick); } }

  get on() { return this.level > 1.0005 || this.goal > 1; }
  get there() { return true; }

  go(to: number) {
    this.touch(); this.held = false; this.goal = Math.min(to, LAST); this.tell(); this.wake();
  }
  pull(by: number) {
    this.touch();
    if (!this.held) { this.held = true; this.from = stopAt(this.goal); }
    this.goal = clamp(this.goal + by * 1.15, 1, LAST); if (by < 0 && this.goal <= 1) this.back = performance.now();
    window.clearTimeout(this.settling); this.settling = window.setTimeout(this.settle, 260); this.tell(); this.wake();
  }

  /* ---------- drawing ---------- */

  private tick = (time: number) => {
    this.raf = 0; if (this.gone || this.away) return;
    const dt = this.last ? Math.min(0.06, (time - this.last) / 1000) : 0.016; this.last = time;
    const busy = this.step(dt); this.fit(busy); this.stand(); this.paint(); this.options.onFrame();
    if (this.canvas.style.opacity !== "1") this.canvas.style.opacity = "1";
    if (busy) this.raf = requestAnimationFrame(this.tick);
    // Once it stops, one more in full detail.
    else if (!this.crisp) this.raf = requestAnimationFrame(this.tick);
  };

  step(dt: number) {
    const still = this.options.still(); const before = this.free, to = this.aimed, k = still ? 1 : 1 - Math.exp(-dt * 6); let sliding = false;
    for (const side of ["x", "y", "w", "h"] as const) { const gap = to[side] - before[side]; if (Math.abs(gap) < 0.5) before[side] = to[side]; else { before[side] += gap * k; sliding = true; } }
    const moving = this.follow(dt, still);
    return moving || (sliding && this.on);
  }

  private fit(busy: boolean) {
    const w = this.stage.clientWidth || 1, h = this.stage.clientHeight || 1; const most = busy && this.coarse ? 1.1e6 : this.coarse ? 2.2e6 : 3.4e6; const ratio = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(most / (w * h)));
    this.crisp = !busy || !this.coarse; if (!this.fresh && this.size.w === w && this.size.h === h && Math.abs(this.gl.getPixelRatio() - ratio) < 0.01) return;
    this.fresh = false; this.size = { w, h }; this.gl.setPixelRatio(ratio); this.gl.setSize(w, h, false);
  }

  /** Where the camera is, and how what it sees lies on the stage. */
  private stand() {
    const { free, level: at, size, way } = this; const { block } = this.render; const { h, w } = size; const cx = free.x + free.w / 2, cy = free.y + free.h / 2; this.shift = { x: 0.5 - cx / w, y: 0.5 - cy / h };
    const pose = way.pose(Math.min(2, at - 1)); const own = this.options.view();
    // At the roof all of the building fits; over the street its picture fills the screen.
    const near = cameraAt(way.pose(1), 1, FOV); let x1 = 9, x2 = -9, y1 = 9, y2 = -9;
    for (const x of [-0.5, 0.5]) for (const z of [-0.5, 0.5]) for (const y of [-block.drop, block.top + 1]) { const p = new THREE.Vector3(block.x + x * (block.w + 1), y, block.z + z * (block.d + 1)).project(near); x1 = Math.min(x1, p.x * TAN); x2 = Math.max(x2, p.x * TAN); y1 = Math.min(y1, p.y * TAN); y2 = Math.max(y2, p.y * TAN); }
    const fits = Math.min(free.w / (x2 - x1), free.h / (y2 - y1)), fills = Math.max(Math.max(cx, w - cx) / (WIDE_TAN * SHAPE), Math.max(cy, h - cy) / WIDE_TAN) * 1.04, roof = Math.min(Math.max(fits * 0.74, fills), fits * 0.96), street = Math.max(Math.max(cx, w - cx) / (WIDE_TAN * SHAPE), Math.max(cy, h - cy) / WIDE_TAN) * 1.01;
    const stops = [{ f: own.f, x: own.x, y: own.y }, { f: roof, x: cx - (roof * (x1 + x2)) / 2, y: cy + (roof * (y1 + y2)) / 2 }, { f: street, x: cx, y: cy }]; const i = at < 2 ? 0 : 1, t = clamp(at - 1 - i); const a = stops[i], b = stops[i + 1];
    let f = Math.exp(mix(Math.log(a.f), Math.log(b.f), t)), x = mix(a.x, b.x, t), y = mix(a.y, b.y, t); const view: Pose = pose;
    this.mid.copy(pose.aim); this.dist = pose.dist;
    const { camera } = this; camera.fov = (Math.atan(h / 2 / f) * 360) / Math.PI; camera.position.copy(view.eye); camera.lookAt(this.mid); camera.near = Math.max(0.8, this.dist * 0.2); camera.far = this.dist * 5 + 900; camera.setViewOffset(w, h, w / 2 - x, h / 2 - y, w, h); camera.updateMatrixWorld();
  }

  /** Adds up the lights of each picture, in the strength they have now. */
  private light() {
    if (!this.dim) return; this.dim = false; this.open.needsUpdate = true;
    const { add, all, end, gl, hour, quad, render, sum } = this; const { windows } = render; const list = add.uniforms.win.value as THREE.Vector4[]; windows.slice(0, 24).forEach(([x, y, z, room], i) => list[i].set(x, y, z, this.lit.has(room) ? 1 : 0)); const auto = gl.autoClear; gl.autoClear = false;
    for (const name of ["empty", "roof", "street"] as const) {
      const { ahead, back, eye, far, layers, out, q } = this.shots[name]; gl.setRenderTarget(sum); gl.setClearColor(0, 1); gl.clear(); quad.material = add; Object.assign(add.uniforms.eye, { value: eye }); add.uniforms.ahead.value = ahead; add.uniforms.back.value = back; add.uniforms.d.value = far; add.uniforms.q.value = q;
      for (const layer of layers) { const tone = hour.tones[layer.name]; if (!tone || Math.max(...tone) * layer.top < 1e-6) continue; add.uniforms.t.value = layer.map; add.uniforms.k.value.set(tone[0], tone[1], tone[2]).multiplyScalar(layer.top); add.uniforms.many.value = layer.name === "inside" ? Math.min(24, windows.length) : 0; gl.render(quad, all); }
      quad.material = end; end.uniforms.ex.value = hour.ex; gl.setRenderTarget(out!); gl.render(quad, all);
    }
    gl.setRenderTarget(null); gl.setClearColor(0, 0); gl.autoClear = auto;
  }

  private paint() {
    this.light(); const { gl } = this;
    gl.autoClear = false; gl.setRenderTarget(null); gl.setClearColor(0, 0); gl.clear(); this.pictures_(); gl.autoClear = true;
  }

  private pictures_() {
    const { all, camera, falling, gl, hour, lid, quad, rising, shots, walls } = this; const at = this.level - 1; const now = new THREE.Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse), back = now.clone().invert();
    const show = (shot: Laid, a: number) => { if (a < 0.002) return; const { uniforms: u } = shot.look; u.back.value.copy(back); u.now.value.copy(now); u.eye.value.copy(camera.position); u.a.value = a; quad.material = shot.look; gl.render(quad, all); };
    show(shots.street, 1); gl.clearDepth(); if (at > 1) { show(shots.roof, 1 - smooth(1.12, 1.9, at)); return; }
    const rise = smooth(0.12, 0.6, at), down = smooth(0.3, 0.9, at), whole = smooth(0.86, 1, at), tone = 0.12 + 0.63 * hour.day;
    show(shots.empty, 1);
    // The floors under an apartment, from the angle that is coming.
    if (this.render.block.drop) { const { below } = shots.roof.look.uniforms; below.value = -0.35; show(shots.roof, smooth(0.08, 0.5, at)); below.value = 1e4; }
    show(shots.open, 1); walls.uniforms.plain.value.setRGB(tone, tone * 0.97, tone * 0.92); lid.uniforms.plain.value.setRGB(tone * 0.6, tone * 0.58, tone * 0.55);
    if (rise > 0.001) { walls.uniforms.by.value = mix(0.1, 1, rise); gl.render(rising, camera); }
    if (down > 0.001 && whole < 1) { lid.uniforms.by.value = (1 - down) * 5.5; lid.uniforms.a.value = smooth(0, 0.55, down); gl.render(falling, camera); }
    // Last, over the roof that came down: it melts into its picture without showing the rooms again.
    if (whole > 0) { gl.clearDepth(); show(shots.roof, whole); }
  }

  project(x: number, y: number, z: number) { const p = new THREE.Vector3(x, y, z).project(this.camera); return { x: (p.x * 0.5 + 0.5) * this.size.w, y: (0.5 - p.y * 0.5) * this.size.h }; }

  marksHere(): Marks | null {
    if (!this.on) return null;
    const { level, render, size } = this; const { block, spots } = render; const at = (spot: number[]) => this.project(spot[0], spot[1], spot[2]); const tall = block.top + block.drop > 6;
    const here = at(tall ? [block.x, 1.3, block.z + block.d / 2] : [block.x, block.top + 2.4, block.z]);
    return {
      closed: level > 1.12, here: { ...here, show: (tall ? smooth(1.75, 2, level) : smooth(2.6, 2.95, level)) },
      pin: { x: 0, y: 0, show: 0 },
      energy: tall ? 0 : smooth(1.75, 2, level) * (1 - smooth(2.25, 2.6, level)), spots: { solar: at(spots.solar), house: at(spots.house), battery: at(spots.battery), grid: at(spots.grid) },
    };
  }

  dispose() {
    this.gone = true; cancelAnimationFrame(this.raf); window.clearTimeout(this.settling); this.watcher.disconnect(); this.fade.geometry.dispose(); this.fade.material.dispose();
    this.canvas.removeEventListener("webglcontextlost", this.lost);
    for (const { far, layers, look, out } of Object.values(this.shots)) { far.dispose(); look.dispose(); out?.dispose(); for (const { map } of layers) map.dispose(); }
    for (const image of this.render.images.values()) image.close(); for (const scene of [this.rising, this.falling]) scene.traverse((one) => { (one as THREE.Mesh).geometry?.dispose(); });
    for (const one of [this.sum, this.open, this.add, this.end, this.walls, this.lid, this.quad.geometry]) one.dispose(); this.gl.dispose(); this.gl.forceContextLoss(); this.canvas.remove();
  }
}

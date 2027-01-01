import * as THREE from "three";
import type { Desk } from "./geo";
import { clamp, mix, seeded, smooth } from "./mass";
import { lift } from "./place";

// The Earth from space, with the real pictures of its day and its night, and clouds worked out here.
const RAD = Math.PI / 180;
export const onGlobe = (lat: number, lon: number, r = 1) => new THREE.Vector3(r * Math.cos(lat * RAD) * Math.sin(lon * RAD), r * Math.sin(lat * RAD), r * Math.cos(lat * RAD) * Math.cos(lon * RAD));

/** Noise that repeats, for clouds and for the colour of the land. */
function drawNoise(size: number) {
  const rnd = seeded(77); const data = new Uint8Array(size * size * 4);
  const layers = [4, 8, 16, 32, 64].map((cells) => ({ cells, grid: [0, 1].map(() => Float32Array.from({ length: cells * cells }, rnd)) }));
  for (let y = 0; y < size; y += 1) for (let x = 0; x < size; x += 1) for (let channel = 0; channel < 2; channel += 1) {
    let sum = 0, weight = 0.5, total = 0;
    for (const { cells, grid } of layers) { const g = grid[channel]; const fx = (x / size) * cells, fy = (y / size) * cells; const x0 = Math.floor(fx), y0 = Math.floor(fy); const tx = fx - x0, ty = fy - y0; const sx = tx * tx * (3 - 2 * tx), sy = ty * ty * (3 - 2 * ty); const x1 = (x0 + 1) % cells, y1 = (y0 + 1) % cells;
      sum += weight * mix(mix(g[y0 * cells + x0], g[y0 * cells + x1], sx), mix(g[y1 * cells + x0], g[y1 * cells + x1], sx), sy); total += weight; weight *= 0.55; }
    data[(y * size + x) * 4 + channel] = clamp((sum / total - 0.2) / 0.6) * 255;
  }
  for (let i = 3; i < data.length; i += 4) data[i] = 255;
  const map = new THREE.DataTexture(data, size, size); map.wrapS = map.wrapT = THREE.RepeatWrapping; map.magFilter = THREE.LinearFilter; map.minFilter = THREE.LinearMipmapLinearFilter; map.generateMipmaps = true; map.needsUpdate = true; return map;
}

const NOISE = "vec2 tri(sampler2D n,vec3 p,float s){vec3 w=pow(abs(p),vec3(4.));w/=w.x+w.y+w.z;return texture2D(n,p.zy*s).rg*w.x+texture2D(n,p.xz*s+.37).rg*w.y+texture2D(n,p.xy*s+.71).rg*w.z;}";

export class Globe {
  scene = new THREE.Scene(); camera = new THREE.PerspectiveCamera(31, 1, 0.01, 60);
  /** Turned by hand. */
  turn = 0; lean = 0;
  veil: { scene: THREE.Scene; camera: THREE.OrthographicCamera; look: THREE.ShaderMaterial };
  private world = new THREE.Group(); private uniforms; private halo: THREE.Mesh; private stars: THREE.Points; private noise = drawNoise(512);
  private spin = 0; private tip = 0; private gone = false;

  constructor(private home: { lat: number; lon: number }) {
    const empty = new THREE.DataTexture(new Uint8Array([18, 38, 66, 255]), 1, 1); empty.needsUpdate = true; empty.colorSpace = THREE.SRGBColorSpace;
    const black = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1); black.needsUpdate = true;
    this.uniforms = { noise: { value: this.noise }, sun: { value: new THREE.Vector3(1, 0, 0) }, time: { value: 0 }, real: { value: empty as THREE.Texture }, lamps: { value: black as THREE.Texture }, thin: { value: 1 } };
    const vertexShader = "varying vec3 p,v;varying vec2 u;void main(){p=normalize(position);u=uv;vec4 w=modelViewMatrix*vec4(position,1.);v=normalize(-(transpose(mat3(modelViewMatrix))*w.xyz));gl_Position=projectionMatrix*w;}";
    const look = new THREE.ShaderMaterial({ uniforms: this.uniforms, vertexShader, fragmentShader: `uniform sampler2D noise,real,lamps;uniform vec3 sun;uniform float time,thin;varying vec3 p,v;varying vec2 u;${NOISE}
      void main(){vec3 n=normalize(p);vec3 c=texture2D(real,u).rgb;float land=smoothstep(-.012,.012,max(c.r,c.g*.92)-c.b*.9);
      float glow=max(0.,dot(texture2D(lamps,u).rgb,vec3(.45,.4,.15))-.035)*1.5;float d=dot(n,sun);float day=smoothstep(-.12,.28,d);vec3 h=normalize(sun+v);float shine=pow(max(dot(n,h),0.),60.)*(1.-land)*.55;
      vec3 q=n+vec3(time*.0011,0.,time*.0007);vec2 c1=tri(noise,q,.85),c2=tri(noise,q+vec3(c1*.22,.1),2.3);float cl=smoothstep(.5,.86,c1.x*.62+c2.x*.42+.06*c2.y);cl*=.88*thin;
      vec3 q2=q-sun*.014;vec2 s1=tri(noise,q2,.85);float sh=smoothstep(.5,.86,s1.x*.62+c2.x*.42);
      vec3 lit=c*(.05+1.25*day)*(1.-.35*sh*day)+shine*day;lit=mix(lit,vec3(1.)*(.05+1.02*day),cl*(.05+.95*day));
      float dusk=smoothstep(.3,.02,abs(d-.02));lit+=vec3(.32,.12,.02)*dusk*.35*day;float dark=1.-smoothstep(-.16,.06,d);lit+=vec3(1.,.72,.36)*glow*1.5*dark*(1.-cl*.6);lit+=vec3(.012,.02,.045)*dark;
      float rim=pow(1.-max(dot(n,v),0.),2.6);lit=mix(lit,vec3(.36,.62,1.)*(.12+.95*day),rim*.72);gl_FragColor=vec4(lit,1.);
      #include <colorspace_fragment>
      }` });
    // Longitude 0 looks at +z.
    this.world.add(new THREE.Mesh(new THREE.SphereGeometry(1, 128, 72).rotateY(-Math.PI / 2), look));
    this.halo = new THREE.Mesh(new THREE.SphereGeometry(1.14, 96, 56), new THREE.ShaderMaterial({ uniforms: this.uniforms, side: THREE.BackSide, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, vertexShader: vertexShader.replace("p=normalize(position)", "p=position"), fragmentShader: "uniform vec3 sun;varying vec3 p,v;void main(){vec3 r=normalize(v);float b=length(cross(p,r));float t=clamp((1.14-b)/.14,0.,1.);float day=smoothstep(-.45,.5,dot(normalize(p-r*dot(p,r)),sun));gl_FragColor=vec4(vec3(.3,.58,1.)*pow(t,3.2)*(.1+1.1*day),1.);}" }));
    this.world.add(this.halo); this.scene.add(this.world);
    const rnd = seeded(5); const sky: number[] = [], tone: number[] = []; for (let i = 0; i < 1500; i += 1) { const a = rnd() * 6.283, y = rnd() * 2 - 1, r = Math.sqrt(1 - y * y); sky.push(Math.cos(a) * r * 40, y * 40, Math.sin(a) * r * 40); const b = 0.15 + rnd() ** 4 * 0.85; tone.push(b, b, b * 1.08); }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(sky, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(tone, 3));
    this.stars = new THREE.Points(g, new THREE.PointsMaterial({ size: 1.7, sizeAttenuation: false, vertexColors: true })); this.scene.add(this.stars);
    const veil = new THREE.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, uniforms: { noise: this.uniforms.noise, time: this.uniforms.time, cover: { value: 0 }, zoom: { value: 1 }, aspect: { value: 1.6 }, tone: { value: new THREE.Color("#fff") }, under: { value: new THREE.Color("#aac") } }, vertexShader: "varying vec2 u;void main(){u=position.xy;gl_Position=vec4(position.xy,0.,1.);}",
      fragmentShader: "uniform sampler2D noise;uniform float time,cover,zoom,aspect;uniform vec3 tone,under;varying vec2 u;mat2 turn(float r){float c=cos(r),k=sin(r);return mat2(c,k,-k,c);}void main(){vec2 p=u*vec2(aspect,1.);float a=0.,s=0.;for(int i=0;i<3;i++){float f=float(i);float z=zoom*(1.+f*.65);vec2 q=turn(.55+f*1.1)*p*z*.11+vec2(.31*f+time*.004*(1.+f),.17*f);q+=(texture2D(noise,turn(.8)*q*1.7+.4).rg-.5)*.16;float n=(texture2D(noise,q).r+texture2D(noise,turn(.79)*q*1.13+.37).g)*.29+texture2D(noise,turn(1.9)*q*2.7+.2).g*.28+texture2D(noise,turn(2.6)*q*6.3).r*.14;float k=smoothstep(1.02-cover*1.12,1.3-cover*1.05,n+.06*f);s=mix(s,.35+.65*smoothstep(.36,.64,n),k);a=a+(1.-a)*k;}gl_FragColor=vec4(mix(under,tone,s),a);\n#include <colorspace_fragment>\n}" });
    const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), veil); quad.frustumCulled = false; const over = new THREE.Scene(); over.add(quad); this.veil = { scene: over, camera: new THREE.OrthographicCamera(), look: veil };
  }

  /** The real Earth from above: a quick picture first, the sharp one when it is there. */
  async photo(desk: Desk, fine: boolean, sharp: number, ready: () => void) {
    const load = async (kind: "earth" | "earthlights", zoom: number) => {
      const cols = 2 ** (zoom + 1); const rows = 2 ** zoom; const canvas = document.createElement("canvas"); canvas.width = cols * 256; canvas.height = rows * 256;
      const ink = canvas.getContext("2d", { willReadFrequently: true })!; let got = 0;
      await Promise.all(Array.from({ length: cols * rows }, async (_, i) => { const x = i % cols; const y = Math.floor(i / cols); const one = await desk.image(`${kind}/${zoom}/${x}/${y}`, zoom === 1); if (one) { got += 1; ink.drawImage(one, x * 256, y * 256); one.close(); } }));
      return got > cols * rows * 0.9 && !this.gone ? canvas : null;
    };
    const show = (into: "real" | "lamps", canvas: HTMLCanvasElement) => { const map = new THREE.CanvasTexture(canvas); map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = sharp; map.wrapS = THREE.RepeatWrapping; this.uniforms[into].value.dispose(); this.uniforms[into].value = map; };
    for (const zoom of fine ? [1, 2, 3] : [1, 2]) {
      const [day, night] = await Promise.all([load("earth", zoom), zoom < 3 ? load("earthlights", zoom) : null]);
      if (day) { lift(day); show("real", day); }
      if (night) show("lamps", night);
      if (this.gone) return;
      ready();
    }
  }

  /** How much of a day it is over the home. */
  get day() { return smooth(-0.12, 0.28, onGlobe(this.home.lat, this.home.lon).dot(this.uniforms.sun.value)); }
  sunOver(lat: number, lon: number) { this.uniforms.sun.value.copy(onGlobe(lat, lon)); }

  /** `far`: 0 over the city, 1 the whole Earth. `high`: how many metres up the view is. */
  update(far: number, aspect: number, dt: number, sway: number, high: number) {
    this.uniforms.time.value += dt;
    const { lat, lon } = this.home; const e = smooth(0.62, 1, far);
    this.uniforms.thin.value = smooth(0.6, 0.85, far);
    this.spin += (this.turn - this.spin) * Math.min(1, dt * 5); this.tip += (this.lean - this.tip) * Math.min(1, dt * 5);
    const from = onGlobe(clamp(lat * mix(1, 0.62, e) + (this.tip / RAD) * e, -80, 80), lon + ((this.spin + sway * e) / RAD) * e - 14 * e);
    const dist = 1 + high / 6371000; const { camera } = this;
    camera.near = Math.max(0.001, (dist - 1) * 0.3); camera.aspect = aspect; camera.position.copy(from.multiplyScalar(dist)); camera.up.set(0, 1, 0); camera.lookAt(0, 0, 0); camera.updateProjectionMatrix(); camera.updateMatrixWorld();
  }

  pin() { const p = onGlobe(this.home.lat, this.home.lon, 1.004); const seen = p.dot(this.camera.position) > 1.05; p.project(this.camera); return { x: p.x, y: p.y, seen }; }

  dispose() {
    this.gone = true;
    for (const one of [this.uniforms.real, this.uniforms.lamps, this.uniforms.noise]) one.value.dispose();
    for (const scene of [this.scene, this.veil.scene]) scene.traverse((one) => { const mesh = one as THREE.Mesh; mesh.geometry?.dispose(); (mesh.material as THREE.Material | undefined)?.dispose(); });
  }
}

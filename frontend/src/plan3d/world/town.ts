import * as THREE from "three";
import { clamp, Mass, mix, smooth } from "./mass";

// The air of the street: its light, fog, rain, trees, lamps and cars. What stands where comes from place.ts.

const pick = <T>(list: T[], r: number) => list[Math.floor(r * list.length) % list.length];

export interface Air { level: number; night: number; dir: THREE.Vector3; grey: number; rain: number; dist: number; mid: THREE.Vector3; under: number; dt: number; shape: string }

export class Town {
  scene = new THREE.Scene();
  sun = new THREE.DirectionalLight("#fff", 2);
  sky = new THREE.HemisphereLight("#fff", "#888", 1);
  fog = new THREE.Fog("#cfe0ee", 100, 400);
  /** Windows of the neighbours, by day and by night. */
  glow = new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide });
  wind = { value: 0.25 };
  private time = { value: 0 };
  private bulbs?: { halo: THREE.Points<THREE.BufferGeometry, THREE.PointsMaterial>; pools: THREE.InstancedMesh<THREE.BufferGeometry, THREE.MeshBasicMaterial> };
  private carLamp = new THREE.MeshBasicMaterial({ color: "#fff3d0" });
  private carTail = new THREE.MeshBasicMaterial({ color: "#ff4433" });
  private rain: THREE.LineSegments<THREE.BufferGeometry, THREE.ShaderMaterial>;
  private shadowKey = "";

  constructor(light: boolean) {
    const { scene, sun, sky } = this;
    scene.add(sky, sun, sun.target); scene.fog = this.fog;
    sun.castShadow = true; sun.shadow.mapSize.setScalar(light ? 1024 : 2048); sun.shadow.radius = 3; sun.shadow.bias = -0.0008; sun.shadow.normalBias = 0.06;
    const spot: number[] = []; const end: number[] = [];
    for (let i = 0; i < (light ? 900 : 1800); i += 1) { const a = [Math.random(), Math.random(), Math.random()]; spot.push(...a, ...a); end.push(0, 1); }
    const drops = new THREE.BufferGeometry();
    drops.setAttribute("position", new THREE.Float32BufferAttribute(spot, 3)); drops.setAttribute("end", new THREE.Float32BufferAttribute(end, 1));
    this.rain = new THREE.LineSegments(drops, new THREE.ShaderMaterial({
      transparent: true, depthWrite: false,
      uniforms: { time: this.time, wind: this.wind, size: { value: 40 }, mid: { value: new THREE.Vector3() }, amount: { value: 0 }, tone: { value: new THREE.Color("#dfe8f5") } },
      vertexShader: "attribute float end;uniform float time,wind,size;uniform vec3 mid;varying float e;void main(){e=end;vec3 p=position;float fall=fract(p.y-time*(1.1+.3*p.x)*14./size);float y=fall*size*.7;vec3 q=vec3((p.x-.5)*size,y,(p.z-.5)*size)+vec3(mid.x,mid.y-1.,mid.z);float lean=.12+wind*.55;q.x+=lean*y*.5;q+=end*vec3(lean,1.,0.)*size*.022;gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);}",
      fragmentShader: "uniform float amount;uniform vec3 tone;varying float e;void main(){gl_FragColor=vec4(tone,amount*(.2+.5*(1.-e)));}",
    }));
    this.rain.frustumCulled = false;
    scene.add(this.rain);
  }

  /** Street lamps: a pole, a light and its pool on the ground. */
  addLamps(lamps: number[][], parent: THREE.Object3D) {
    this.bulbs = undefined;
    if (lamps.length === 0) return;
    const poles = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.05, 0.08, 4.4, 5).translate(0, 2.2, 0), new THREE.MeshLambertMaterial({ color: "#77747a" }), lamps.length);
    const dot = document.createElement("canvas"); dot.width = dot.height = 64;
    const ink = dot.getContext("2d")!; ink.fillStyle = "#000"; ink.fillRect(0, 0, 64, 64);
    const fade = ink.createRadialGradient(32, 32, 0, 32, 32, 32);
    fade.addColorStop(0, "rgba(255,255,255,1)"); fade.addColorStop(0.3, "rgba(255,255,255,.45)"); fade.addColorStop(1, "rgba(255,255,255,0)");
    ink.fillStyle = fade; ink.fillRect(0, 0, 64, 64);
    const map = new THREE.CanvasTexture(dot);
    const pools = new THREE.InstancedMesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>(new THREE.PlaneGeometry(11, 11).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map, color: "#ffc27a", transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }), lamps.length);
    const m = new THREE.Matrix4();
    lamps.forEach(([x, z], i) => { poles.setMatrixAt(i, m.makeTranslation(x, 0, z)); pools.setMatrixAt(i, m.makeTranslation(x, 0.02, z)); });
    const halo = new THREE.Points(new THREE.BufferGeometry().setAttribute("position", new THREE.Float32BufferAttribute(lamps.flatMap(([x, z]) => [x, 4.4, z]), 3)), new THREE.PointsMaterial({ map, color: "#ffd9a0", size: 2.6, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
    pools.frustumCulled = poles.frustumCulled = false;
    parent.add(poles, pools, halo);
    this.bulbs = { halo, pools };
  }

  addTrees(list: number[][], rnd: () => number, parent: THREE.Object3D) {
    const look = new THREE.MeshLambertMaterial({ vertexColors: true });
    look.onBeforeCompile = (shader) => {
      shader.uniforms.time = this.time; shader.uniforms.wind = this.wind;
      shader.vertexShader = "uniform float time,wind;\n" + shader.vertexShader.replace("#include <begin_vertex>", "vec3 transformed=position;float ph=instanceMatrix[3][0]*.7+instanceMatrix[3][2]*.4;float high=max(0.,position.y-.5);transformed.x+=high*wind*(.16*sin(time*1.9+ph)+.05*sin(time*5.3+ph*2.)+.12*wind);transformed.z+=high*wind*.07*sin(time*2.3+ph);");
    };
    const kinds = [0, 1, 2].map((kind) => {
      const parts: Array<[THREE.BufferGeometry, string]> = [[new THREE.CylinderGeometry(0.09, 0.15, 1.7, 5).translate(0, 0.85, 0), "#7a5f48"]];
      const blob = (r: number, x: number, y: number, z: number, color: string, tall = 1) => parts.push([new THREE.IcosahedronGeometry(r, 1).scale(1, tall, 1).translate(x, y, z), color]);
      if (kind === 0) { blob(1.25, 0, 2.6, 0, "#728a5c"); blob(0.85, 0.75, 2.2, 0.35, "#7d9566"); blob(0.8, -0.6, 2.3, -0.5, "#697f55"); }
      if (kind === 1) { blob(1.1, 0, 2.9, 0, "#8b9a63", 1.35); blob(0.7, 0.4, 2.0, 0.4, "#7e8f5b"); }
      if (kind === 2) for (const [r, y] of [[1.15, 1.7], [0.9, 2.6], [0.6, 3.4]]) parts.push([new THREE.ConeGeometry(r, 1.4, 7).translate(0, y, 0), "#5f7a62"]);
      const p: number[] = []; const n: number[] = []; const c: number[] = []; const tone = new THREE.Color();
      for (const [shape, color] of parts) {
        const flat = shape.index ? shape.toNonIndexed() : shape; tone.set(color);
        p.push(...flat.attributes.position.array); n.push(...flat.attributes.normal.array);
        for (let i = 0; i < flat.attributes.position.count; i += 1) { const lift = 0.82 + 0.3 * clamp((flat.attributes.position.getY(i) - 1) / 2.6); c.push(tone.r * lift, tone.g * lift, tone.b * lift); }
        shape.dispose(); if (flat !== shape) flat.dispose();
      }
      const all = new THREE.BufferGeometry();
      all.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); all.setAttribute("normal", new THREE.Float32BufferAttribute(n, 3)); all.setAttribute("color", new THREE.Float32BufferAttribute(c, 3));
      return all;
    });
    const groups: number[][][] = [[], [], []];
    for (const tree of list) groups[rnd() < 0.5 ? 0 : rnd() < 0.65 ? 1 : 2].push(tree);
    const m = new THREE.Matrix4(); const q = new THREE.Quaternion(); const up = new THREE.Vector3(0, 1, 0);
    groups.forEach((group, kind) => {
      const mesh = new THREE.InstancedMesh(kinds[kind], look, group.length);
      group.forEach(([x, z, size], i) => mesh.setMatrixAt(i, m.compose(new THREE.Vector3(x, -0.08, z), q.setFromAxisAngle(up, rnd() * 6.3), new THREE.Vector3(size, size * (0.9 + rnd() * 0.25), size))));
      mesh.castShadow = true; mesh.frustumCulled = false;
      parent.add(mesh);
    });
  }

  car(rnd: () => number) {
    const mesh = new THREE.Group(); const body = new Mass();
    const color = pick(["#d9534a", "#f1f0ec", "#3d6f9e", "#33363d", "#e0b34c", "#9aa3aa"], rnd());
    body.box(0, 0.28, 0, 4.1, 0.55, 1.75, color); body.box(-0.2, 0.83, 0, 2.2, 0.5, 1.5, "#2c3640", color);
    for (const x of [-1.3, 1.3]) body.box(x, 0, 0, 0.62, 0.45, 1.8, "#1d1d21");
    const car = new THREE.Mesh(body.geometry(), new THREE.MeshLambertMaterial({ vertexColors: true })); car.castShadow = true;
    mesh.add(car);
    for (const [x, look] of [[2.07, this.carLamp], [-2.07, this.carTail]] as const) for (const z of [-0.6, 0.6]) { const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.16, 0.34), look); lamp.position.set(x, 0.58, z); mesh.add(lamp); }
    return mesh;
  }

  /** `shape`: what the building looks like now, for its shadow. */
  update({ dir, dist, dt, grey, level, mid, night, rain, shape, under }: Air, sunColor: THREE.Color, renderer: THREE.WebGLRenderer) {
    const { fog, sky, sun } = this;
    this.time.value += dt;
    const n = smooth(0.15, 0.75, night);
    this.glow.color.setRGB(mix(0.62, 1, n), mix(0.66, 0.96, n), mix(0.72, 0.9, n));
    if (this.bulbs) { const { halo, pools } = this.bulbs; pools.visible = halo.visible = n > 0.01; pools.material.opacity = n * 0.3; halo.material.opacity = n; halo.material.size = 2.4 + dist * 0.012; }
    sun.color.copy(sunColor); sun.intensity = mix(2.35, 0.8, night) * mix(1, 0.22, grey);
    sky.color.set("#dbe9ff").lerp(new THREE.Color("#6f7bab"), night); sky.groundColor.set("#a89b82").lerp(new THREE.Color("#2b2e44"), night); sky.intensity = mix(1.45, 1.25, night) * mix(1, 1.1, grey);
    fog.color.set("#cfdfea").lerp(new THREE.Color("#a7b0ba"), grey).lerp(new THREE.Color("#171c36"), night);
    fog.near = dist * 0.92 + 22 - grey * dist * 0.35 + under; fog.far = dist * 2.1 + 130 - grey * dist * 0.4 + under * 2.2;
    const wet = rain * smooth(1.35, 1.9, level) * (1 - smooth(3.3, 3.8, level)); const { uniforms } = this.rain.material;
    this.rain.visible = wet > 0.01; uniforms.amount.value = wet; uniforms.size.value = clamp(dist * 0.95, 24, 150); (uniforms.mid.value as THREE.Vector3).copy(mid);
    // The sun's shadows follow the light and how much of the street shows.
    const step = Math.round(Math.log(clamp(dist * 0.62, 19, 130)) * 6); const wide = Math.exp((step + 0.5) / 6);
    const key = [step, Math.round(mid.y / 3), dir.x.toFixed(2), dir.y.toFixed(2), shape].join();
    sun.position.copy(mid).addScaledVector(dir, 220); sun.target.position.copy(mid); sun.target.updateMatrixWorld();
    if (key === this.shadowKey) return;
    this.shadowKey = key;
    Object.assign(sun.shadow.camera, { left: -wide, right: wide, top: wide, bottom: -wide, near: 20, far: 460 });
    sun.shadow.camera.updateProjectionMatrix();
    renderer.shadowMap.needsUpdate = true;
  }

  /** The next drawing makes the shadows again. */
  stir() { this.shadowKey = ""; }
  dispose() { this.sun.shadow.dispose(); }
}

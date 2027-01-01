import type { OpenRender } from "./store";

// Adds up the pictures of a render: the sky, the sun and each lamp, in the color and strength they have now, the way light
// adds up, and shows the result the way a camera would (AgX). The ground around the house becomes transparent and keeps
// only the shadow and the light that falls on it, so the house stands on the background of the panel.

export interface Daylight { elevation: number; cloud: number }
export interface Glow { color: string; level: number }

const HEAD = "#version 300 es\nprecision highp float;";
const CORNER = "#version 300 es\nin vec2 p;out vec2 u;";
/** How a camera shows light: written in the language of the graphics card. */
export const AGX = "vec3 agx(vec3 v){const mat3 A=mat3(.842479062253094,.0423282422610123,.0423756549057051,.0784335999999992,.878468636469772,.0784336,.0792237451477643,.0791661274605434,.879142973793104);v=A*v;v=clamp(log2(max(v,1e-10)),-12.47393,4.026069);v=(v+12.47393)/16.5;vec3 x2=v*v,x4=x2*x2;v=15.5*x4*x2-40.14*x4*v+31.96*x4-6.868*x2*v+.4298*x2+.1191*v-.00232;float l=dot(v,vec3(.2126,.7152,.0722));v=pow(max(v,0.),vec3(1.28));l=pow(max(l,0.),1.28);v=l+1.32*(v-l);const mat3 B=mat3(1.19687900512017,-.0528968517574562,-.0529716355144438,-.0980208811401368,1.15190312990417,-.0980434501171241,-.0990297440797205,-.0989611768448433,1.15107367264116);return clamp(B*v,0.,1.);}";

const step = (a: number, b: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
/** How strong each of the three lights of a color is. The browser reads the color, however the panel writes it. */
const known = new Map<string, number[]>(); let reader: CanvasRenderingContext2D | null = null;
function linear(color: string) {
  let parts = known.get(color);
  if (!parts) {
    reader ??= Object.assign(document.createElement("canvas"), { width: 1, height: 1 }).getContext("2d", { willReadFrequently: true })!;
    reader.fillStyle = "#ffcf9c"; reader.fillStyle = color; reader.fillRect(0, 0, 1, 1);
    parts = [...reader.getImageData(0, 0, 1, 1).data].slice(0, 3).map((v) => (v / 255) ** 2.2);
    if (known.size > 200) known.clear();
    known.set(color, parts);
  }
  return parts;
}

/** How strong the sky, the sun and the late sun are now, and how open the eye is. `on`: how many lamps shine. */
export function hour({ cloud, elevation: e }: Daylight, on: number) {
  const day = step(-6, 9, e), night = 1 - day, gold = step(-5, 2, e) * (1 - step(9, 22, e));
  const sun = step(7, 20, e) * (1 - cloud * 0.92), late = step(-0.8, 4, e) * (1 - step(9, 19, e)) * (1 - cloud * 0.92);
  const sky = [0.0085, 0.0118, 0.0205].map((dark, i) => mix(dark, mix([0.62, 0.63, 0.66][i], [0.36, 0.33, 0.38][i], gold * (1 - cloud * 0.5)), day));
  // With every lamp off the eye gets used to the dark.
  const ex = mix(3.1, 1.32 + cloud * 0.3, Math.max(day, late * 0.8)) * mix(1, (1.2 / (1 + 0.07 * on)) * mix(2.4, 1, Math.min(1, on / 0.5)), night);
  return { day, dusk: [0.95, 1.05, 1.12].map((v) => v * late), ex, night, sky, sun: [1.1, 1.067, 1.012].map((v) => v * sun) };
}
/** The same hour for the pictures of the outside, where the moon helps a little and the street lamps come on. */
export function streetHour(now: Daylight, on: number) {
  const { day, dusk, ex, night, sky, sun } = hour(now, Math.max(0.5, on)); const lit = 1 - step(-2, 7, now.elevation), same = (v: number) => [v, v, v];
  return { ex, day, tones: { sky: sky.map((v) => v * mix(1.7, 1, day)), sun: sun.map((v, i) => v + [0.018, 0.028, 0.052][i] * night * (1 - now.cloud * 0.8)), dusk, inside: same(lit * 0.6), street: same(lit * 0.8) } as Record<string, number[]> };
}
export const lampsOn = (lamps: Map<string, Glow>) => { let on = 0; for (const lamp of lamps.values()) on += 0.42 * lamp.level; return on; };

export class Mixer {
  readonly canvas = document.createElement("canvas");
  private gl: WebGL2RenderingContext;
  private add: WebGLProgram; private show: WebGLProgram;
  private sum: WebGLTexture; private frame: WebGLFramebuffer; private mask: WebGLTexture | null = null;
  private pictures = new Map<string, WebGLTexture>();

  /** Takes the pictures of the render; they are let go here. */
  constructor(private render: OpenRender, readonly w: number, readonly h: number, onLost: () => void) {
    const { canvas } = this; canvas.width = w; canvas.height = h;
    const gl = canvas.getContext("webgl2", { alpha: true, antialias: false, premultipliedAlpha: true, preserveDrawingBuffer: true });
    if (!gl || !gl.getExtension("EXT_color_buffer_float") && !gl.getExtension("EXT_color_buffer_half_float")) throw new Error("no webgl");
    this.gl = gl;
    canvas.addEventListener("webglcontextlost", onLost);
    this.add = this.program("#version 300 es\nin vec2 p;uniform vec4 r;out vec2 u;void main(){u=p;vec2 q=r.xy+p*r.zw;gl_Position=vec4(q.x*2.-1.,1.-q.y*2.,0,1);}", `${HEAD}in vec2 u;out vec4 o;uniform sampler2D t;uniform vec3 k;void main(){o=vec4(pow(texture(t,u).rgb,vec3(2.6))*k,1);}`);
    this.show = this.program(`${CORNER}void main(){u=p;gl_Position=vec4(p*2.-1.,0,1);}`, `${HEAD}in vec2 u;out vec4 o;uniform sampler2D t,m;uniform float ex,far,dark;${AGX}
void main(){vec3 c=texture(t,u).rgb;float g=texture(m,vec2(u.x,1.-u.y)).r;vec3 s=agx(c*ex);s+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.99,78.23)))*43758.5)-.5)/255.;
vec2 e=min(u,1.-u)/vec2(.16);float edge=smoothstep(0.,1.,min(e.x,e.y));float l=dot(c,vec3(.2126,.7152,.0722));
float shade=smoothstep(.1,1.,1.-l/max(far,1e-6))*dark*edge;vec3 glow=max(s-agx(vec3(far)*ex)-.04,0.)*edge*smoothstep(.08,.7,l/max(far,1e-6)-1.);float a=max(shade,max(glow.r,max(glow.g,glow.b)));
o=mix(vec4(clamp(s,0.,1.),1.),vec4(glow,a),g);}`);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    this.sum = this.texture(); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, w, h, 0, gl.RGBA, gl.HALF_FLOAT, null);
    this.frame = gl.createFramebuffer()!; gl.bindFramebuffer(gl.FRAMEBUFFER, this.frame); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, this.sum, 0);
    if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) throw new Error("no room to add the lights");
    render.layers.forEach((layer, i) => {
      const made = this.texture(); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB8, gl.RGB, gl.UNSIGNED_BYTE, render.images[i]); render.images[i].close();
      if (layer.name === "ground") this.mask = made; else this.pictures.set(layer.name, made);
    });
  }

  private texture() {
    const { gl } = this; const made = gl.createTexture()!; gl.bindTexture(gl.TEXTURE_2D, made);
    for (const [name, value] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, name, value);
    return made;
  }
  private program(corner: string, dot: string) {
    const { gl } = this; const made = gl.createProgram()!;
    for (const [kind, text] of [[gl.VERTEX_SHADER, corner], [gl.FRAGMENT_SHADER, dot]] as const) { const shader = gl.createShader(kind)!; gl.shaderSource(shader, text); gl.compileShader(shader); gl.attachShader(made, shader); }
    gl.bindAttribLocation(made, 0, "p"); gl.linkProgram(made);
    if (!gl.getProgramParameter(made, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(made) || "shader");
    return made;
  }

  draw(now: Daylight, lamps: Map<string, Glow>) {
    const { gl, render } = this; const { day, dusk, ex, night, sky, sun } = hour(now, lampsOn(lamps));
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.frame); gl.viewport(0, 0, this.w, this.h); gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.useProgram(this.add); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE);
    let far = 0;
    for (const layer of render.layers) {
      const picture = this.pictures.get(layer.name); if (!picture) continue;
      const lamp = lamps.get(layer.name);
      const tone = layer.name === "sky" ? sky : layer.name === "sun" ? sun : layer.name === "dusk" ? dusk : lamp ? linear(lamp.color).map((v) => v * mix(1.25, 1, night) * lamp.level ** 1.8) : [0, 0, 0];
      if (Math.max(...tone) * layer.top < 1e-6) continue;
      far += layer.ground * (tone[0] * 0.2126 + tone[1] * 0.7152 + tone[2] * 0.0722);
      const [x, y, w, h] = layer.rect;
      gl.uniform4f(gl.getUniformLocation(this.add, "r"), x / render.w, y / render.h, w / render.w, h / render.h); gl.uniform3fv(gl.getUniformLocation(this.add, "k"), tone.map((v) => v * layer.top));
      gl.bindTexture(gl.TEXTURE_2D, picture); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }
    gl.disable(gl.BLEND); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.useProgram(this.show);
    const one = (name: string) => gl.getUniformLocation(this.show, name);
    gl.uniform1f(one("ex"), ex); gl.uniform1f(one("far"), far); gl.uniform1f(one("dark"), mix(0.35, 0.6, day)); gl.uniform1i(one("t"), 0); gl.uniform1i(one("m"), 1);
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, this.mask); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.sum); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }

  dispose() { this.gl.getExtension("WEBGL_lose_context")?.loseContext(); this.canvas.width = this.canvas.height = 0; }
}

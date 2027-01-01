import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { build } from "esbuild";
import type { Plugin } from "vite";

// The render's engine is built apart, whole, with its own copy of three.js and of the furniture: it draws the same pieces
// from finer shapes (render/shapes.ts instead of src/plan3d/shapes.ts). The panel only knows its address.
const NAME = "virtual:render-engine";

export function renderEngine(): Plugin {
  const here = (file: string) => resolve(__dirname, file);
  let id = "";
  return {
    name: "homedeck-render-engine",
    resolveId: (source) => (source === NAME ? `\0${NAME}` : undefined),
    async load(source) {
      if (source !== `\0${NAME}`) return undefined;
      const made = await build({
        entryPoints: [here("main.js")], bundle: true, write: false, format: "esm", target: "es2022", minify: true, metafile: true, legalComments: "none",
        define: { "process.env.NODE_ENV": '"production"' },
        plugins: [{
          name: "finer", setup(b) {
            b.onResolve({ filter: /^\.\/shapes$/ }, (file) => (file.importer.includes("/src/plan3d/") ? { path: here("shapes.ts") } : undefined));
            // Rays that come out as no number at all would leave black or white dots, and a few very bright ones, grain.
            b.onLoad({ filter: /PhysicalPathTracingMaterial\.js$/ }, (file) => ({ loader: "js", contents: change(readFileSync(file.path, "utf8"), "gl_FragColor.a *= opacity;", "if ( any( isnan( gl_FragColor.rgb ) ) || any( isinf( gl_FragColor.rgb ) ) ) gl_FragColor.rgb = vec3( 0.0 ); gl_FragColor.rgb *= min( 1.0, 30.0 / max( 1e-6, max( gl_FragColor.r, max( gl_FragColor.g, gl_FragColor.b ) ) ) ); gl_FragColor.a *= opacity;") }));
            // What each point is comes in four numbers (lean.js).
            b.onLoad({ filter: /texture_sample_functions\.glsl\.js$/ }, (file) => ({ loader: "js", contents: change(change(readFileSync(file.path, "utf8"), "vec4 textureSampleBarycoord(", `vec3 wayOf( uint n, float top ) {
		vec2 e = vec2( float( n & 4095u ) / 4095.0, float( ( n >> 12u ) & uint( top ) ) / top ) * 2.0 - 1.0; vec3 v = vec3( e, 1.0 - abs( e.x ) - abs( e.y ) );
		if ( v.z < 0.0 ) v.xy = ( 1.0 - abs( v.yx ) ) * vec2( v.x < 0.0 ? - 1.0 : 1.0, v.y < 0.0 ? - 1.0 : 1.0 ); return normalize( v );
	}
	vec4 pointOf( sampler2DArray tex, int layer, uint index ) {
		if ( layer == ATTR_COLOR ) return textureSize( tex, 0 ).z > 1 ? texelFetch1D( tex, 1, index ) : vec4( 1.0 );
		vec4 v = texelFetch1D( tex, 0, index ); if ( layer == ATTR_UV ) return vec4( v.xy, 0.0, 0.0 ); if ( layer == ATTR_NORMAL ) return vec4( wayOf( uint( v.z ), 4095.0 ), 1.0 );
		if ( v.w < 0.0 ) return vec4( 0.0 ); uint n = uint( v.w ); return vec4( wayOf( n, 2047.0 ), n >= 8388608u ? - 1.0 : 1.0 );
	}
	vec4 textureSampleBarycoord(`), "barycoord.x * texelFetch1D( tex, layer, faceIndices.x ) +", "barycoord.x * texelFetch1D( tex, layer, faceIndices.x ) +").replace(/texelFetch1D\( tex, layer, (faceIndices\.\w) \)/g, "pointOf( tex, layer, $1 )") }));
            b.onLoad({ filter: /ggx_functions\.glsl\.js$/ }, (file) => ({ loader: "js", contents: readFileSync(file.path, "utf8").replace(/acos\( (\w+\.z) \)/g, "acos( clamp( $1, - 1.0, 1.0 ) )") }));
          },
        }],
      });
      for (const file of Object.keys(made.metafile.inputs)) if (!file.includes("node_modules")) this.addWatchFile(resolve(file));
      id = this.emitFile({ type: "asset", name: "homedeck-render.js", source: made.outputFiles[0].contents });
      this.emitFile({ type: "asset", fileName: "render/LICENSE.txt", source: [
        "The furniture models and the textures of this folder come from Poly Haven (https://polyhaven.com), under CC0 1.0\n(https://creativecommons.org/publicdomain/zero/1.0/), made smaller for HomeDeck.\n\nThe engine that makes the renders includes:\n",
        ...["three-gpu-pathtracer", "three-mesh-bvh"].map((name) => `${name}\n${readFileSync(resolve(__dirname, `../node_modules/${name}/LICENSE`), "utf8")}`),
      ].join("\n") });
      return `export default import.meta.ROLLUP_FILE_URL_${id};`;
    },
  };
}
function change(text: string, from: string, to: string) { if (!text.includes(from)) throw new Error(`the tracer changed: "${from}" is gone`); return text.replace(from, to); }

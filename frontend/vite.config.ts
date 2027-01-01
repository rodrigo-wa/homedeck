import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import type { Plugin } from "vite";
import { renderEngine } from "./render/engine";

// The OFL requires the license text to travel with the bundled fonts.
function fontLicenses(): Plugin {
  return {
    name: "homedeck-font-licenses",
    generateBundle() {
      for (const font of ["outfit", "figtree", "fredoka"]) {
        this.emitFile({
          type: "asset",
          fileName: `fonts/${font}-LICENSE.txt`,
          source: readFileSync(resolve(__dirname, `node_modules/@fontsource-variable/${font}/LICENSE`), "utf8"),
        });
      }
    },
  };
}

// So does the MIT license of three.js, the 3D engine of the 3D plan layout.
function threeLicense(): Plugin {
  return {
    name: "homedeck-three-license",
    generateBundle() {
      this.emitFile({ type: "asset", fileName: "homedeck-three-LICENSE.txt", source: readFileSync(resolve(__dirname, "node_modules/three/LICENSE"), "utf8") });
    },
  };
}

// The cars of the 3D plan are CC0: nothing is asked, but where they come from is written beside them.
function carLicense(): Plugin {
  return {
    name: "homedeck-car-license",
    generateBundle() {
      this.emitFile({ type: "asset", fileName: "cars/LICENSE.txt", source: "3D cars from https://mint.gg/free-3d-models, dedicated to the public domain under CC0 1.0\n(https://creativecommons.org/publicdomain/zero/1.0/). Repainted, squeezed and without badges for HomeDeck.\nThey are not models of any brand.\n" });
    },
  };
}

// The panel is loaded as homedeck-panel.js?v=…: a file of its own that imported it back without that
// address would load the whole panel twice, so the build stops if one ever does.
function chunksStandAlone(): Plugin {
  return {
    name: "homedeck-chunks-stand-alone",
    generateBundle(_, bundle) {
      for (const file of Object.values(bundle)) {
        if (file.type === "chunk" && !file.isEntry && file.imports.length > 0) this.error(`${file.fileName} imports ${file.imports.join(", ")}; it must stand alone.`);
      }
    },
  };
}

// App build (not library mode): Vite's lib mode skips minification for ES
// output, which shipped a ~600 kB unminified panel to every wall tablet.
export default defineConfig({
  // Relative base: fonts resolve next to homedeck-panel.js under /homedeck_static/.
  base: "./",
  plugins: [react(), fontLicenses(), threeLicense(), carLicense(), renderEngine(), chunksStandAlone()],
  assetsInclude: ["**/*.car", "**/*.kit"],
  define: {
    "process.env.NODE_ENV": JSON.stringify("production"),
  },
  build: {
    emptyOutDir: true,
    minify: "esbuild",
    target: "es2022",
    modulePreload: false,
    copyPublicDir: false,
    outDir: resolve(
      __dirname,
      "../custom_components/homedeck/frontend",
    ),
    rollupOptions: {
      input: resolve(__dirname, "src/main.tsx"),
      preserveEntrySignatures: "strict",
      output: {
        format: "es",
        entryFileNames: "homedeck-panel.js",
        assetFileNames: ({ names }) => (names[0]?.endsWith(".car") ? "cars/[name]-[hash][extname]" : /\.(kit|webp|js)$/.test(names[0] ?? "") ? "render/[name]-[hash][extname]" : "fonts/[name]-[hash][extname]"),
        // The 3D engine is the only file loaded on demand (by the 3D plan layout).
        chunkFileNames: "homedeck-[name]-[hash].js",
      },
    },
  },
});

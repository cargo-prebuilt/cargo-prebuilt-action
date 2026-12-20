// See: https://rollupjs.org/introduction/

import commonjs from "@rollup/plugin-commonjs";
import { nodeResolve } from "@rollup/plugin-node-resolve";
import { swc } from "@rollup/plugin-swc";

// Sources import siblings as `./foo.js` (NodeNext style), map those to `./foo.ts`.
const resolveTsFromJs = {
  name: "resolve-ts-from-js",
  resolveId(source, importer, options) {
    if (!importer || !source.startsWith(".") || !source.endsWith(".js")) return null;
    return this.resolve(`${source.slice(0, -3)}.ts`, importer, options);
  },
};

const config = {
  input: "src/index.ts",
  output: {
    esModule: true,
    file: "dist/index.js",
    format: "es",
    sourcemap: true,
  },
  plugins: [
    resolveTsFromJs,
    swc({ include: ["src/**/*.ts"], swc: { jsc: { target: "es2022" } } }),
    nodeResolve({ preferBuiltins: true }),
    commonjs(),
  ],
};

export default config;

import { defineConfig } from "vite-plus";

export default defineConfig({
  fmt: {
    ignorePatterns: ["dist/**"],
  },
  lint: {
    categories: {
      correctness: "error",
      suspicious: "error",
      perf: "error",
    },
    ignorePatterns: ["dist/**"],
    jsPlugins: [{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" }],
    rules: { "vite-plus/prefer-vite-plus-imports": "error" },
  },
  test: {
    clearMocks: true,
    include: ["__tests__/**/*.test.ts"],
    coverage: {
      enabled: true,
      provider: "v8",
      include: ["src/**"],
      reportsDirectory: "./coverage",
      reporter: ["json-summary", "text", "lcov"],
    },
  },
  // GitHub Actions run `dist/index.js` directly, so bundle everything into one ESM file.
  pack: {
    entry: { index: "src/index.ts" },
    outDir: "dist",
    format: "esm",
    platform: "node",
    fixedExtension: false,
    // Node does not load source maps for actions, so don't ship one.
    sourcemap: false,
    dts: false,
    // Bundling every dependency is intended here.
    deps: { onlyBundle: false },
  },
});

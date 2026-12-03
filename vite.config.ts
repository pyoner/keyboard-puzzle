import { defineConfig } from "vite-plus";

export default defineConfig({
  staged: {
    "apps/game/**": "vp exec --filter game -- rsvelte format",
    "apps/game/**/*.{js,cjs,mjs,jsx,ts,cts,mts,tsx,svelte}":
      "vp exec --filter game -- rsvelte lint",
  },
  fmt: {
    ignorePatterns: ["apps/game/src/worker-configuration.d.ts"],
  },
  lint: {
    jsPlugins: [{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" }],
    rules: { "vite-plus/prefer-vite-plus-imports": "error" },
    options: { typeAware: true, typeCheck: true },
  },
});

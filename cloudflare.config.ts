import { bindings, defineConfig } from "cf/config";

/**
 * A deploy deletes plain-text dashboard variables (there is no `keep_vars`):
 * keep values that are not in this file as secrets.
 */
export default defineConfig((ctx) => ({
  worker: {
    name: "openstreetmap-gander-pl",
    compatibilityDate: "2026-12-01",
    entrypoint: "worker/index.js",
    workersDev: false,
    previewUrls: true,
    domains: ["openstreetmap.gander.pl"],
    assets: {
      htmlHandling: "drop-trailing-slash",
      notFoundHandling: "404-page",
      runWorkerFirst: ["/*", "!/_astro/*", "!/pagefind/*"],
    },
    env: {
      // Empty in previews: no tracker outside production.
      MEDAMA_SRC: bindings.text(ctx.isPreview ? "" : "https://medama.gander.tools/script.js"),
      MAPILLARY_TOKEN: bindings.text(""),
      MAPILLARY_USERNAME: bindings.text(""),
      ASSETS: bindings.assets(),
    },
  },
}));

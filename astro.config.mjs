// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import icon from "astro-icon";
import { readFileSync } from "node:fs";

import { SITE_URL } from "./src/consts";
import { lastChanged } from "./src/lib/git-dates.mjs";

/**
 * The source files behind each page, so its sitemap <lastmod> is the date its
 * content last changed.
 * @type {Map<string, string[]>}
 */
const SOURCES = new Map([
  ["/", ["src/pages/index.astro"]],
  ["/how-to-replace-a-wheelie-bin-castor/", ["src/pages/how-to-replace-a-wheelie-bin-castor.astro"]],
  ["/privacy/", ["src/pages/privacy.astro"]],
]);
for (const [, litres] of readFileSync("./src/data/bins.ts", "utf8").matchAll(/litres: (\d+)/g)) {
  SOURCES.set(`/${litres}-litre-bin-castors/`, ["src/pages/[bin].astro", "src/data/bins.ts", "src/data/castors.ts"]);
}
for (const [, id] of readFileSync("./src/data/castors.ts", "utf8").matchAll(/^    id: "([^"]+)"/gm)) {
  SOURCES.set(`/castors/${id}/`, ["src/pages/castors/[castor].astro", "src/data/castors.ts"]);
}

// https://astro.build/config
export default defineConfig({
  output: "static",
  site: SITE_URL,
  trailingSlash: "always",
  build: { format: "directory" },
  // Astro 7 defaults to "jsx", which can drop spaces between inline elements.
  compressHTML: true,
  integrations: [
    sitemap({
      serialize(item) {
        item.priority = new URL(item.url).pathname === "/" ? 1.0 : 0.7;
        item.changefreq = /** @type {any} */ ("monthly");
        const sources = SOURCES.get(new URL(item.url).pathname);
        const lastmod = sources && lastChanged(sources);
        if (lastmod) item.lastmod = lastmod;
        return item;
      },
    }),
    icon(),
  ],
  vite: {
    // Cast: Tailwind's plugin is typed against a newer Vite than Astro bundles.
    plugins: [/** @type {any} */ (tailwindcss())],
  },
});

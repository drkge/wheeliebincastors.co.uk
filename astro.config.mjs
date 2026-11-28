// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import icon from "astro-icon";

import { SITE_URL } from "./src/consts";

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
        item.lastmod = new Date().toISOString();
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

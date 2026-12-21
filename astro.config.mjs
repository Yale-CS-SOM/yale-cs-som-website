import { defineConfig } from "astro/config";

// For GitHub Pages under a sub-path, set `site` and `base`, e.g.
//   site: "https://<user>.github.io", base: "/yale-som-cs"
export default defineConfig({
  trailingSlash: "always",
});

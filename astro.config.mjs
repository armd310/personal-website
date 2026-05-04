import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
  site: "https://example.pages.dev",
  integrations: [],
  build: {
    format: "directory",
  },
});

import { defineConfig } from "vite";

// Local preview of the static root pages (privacy.html, terms.html) as Vercel serves them. Not used by the build.
export default defineConfig({
  root: ".",
  server: { port: 5180, strictPort: true },
});

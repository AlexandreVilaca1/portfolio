import { defineConfig } from "vite";

// The site is a GitHub project page served from
// https://alexandrevilaca1.github.io/portfolio/, so every asset URL has to
// start with "/portfolio/". In development Vite serves the same prefix.
export default defineConfig({
  base: "/portfolio/",
});

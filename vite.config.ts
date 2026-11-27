import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

// portfolio1 is served at /portfolio1/ (and copied to / when it is the main design).
// Shared files (photo, resume) live at /shared/ on the site root, built by scripts/build-site.mjs.
export default defineConfig({
  base: "/portfolio1/",
  publicDir: false,
  server: { host: "::", port: 8080 },
  plugins: [react()],
  resolve: {
    alias: { "@": path.resolve(__dirname, "./src") },
  },
  build: { outDir: "dist/portfolio1", emptyOutDir: true },
});

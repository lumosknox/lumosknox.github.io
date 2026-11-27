import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

// Served at /portfolio1/ (and copied to / when it is the main design).
// Content comes from the repo-level content/profile.json; photo and resume are served from /shared/.
export default defineConfig({
  base: "/portfolio1/",
  publicDir: false,
  server: {
    host: "::",
    port: 8080,
    fs: { allow: [path.resolve(__dirname, "../..")] },
  },
  plugins: [react()],
  resolve: {
    alias: { "@": path.resolve(__dirname, "./src") },
  },
  build: { outDir: "dist", emptyOutDir: true },
});

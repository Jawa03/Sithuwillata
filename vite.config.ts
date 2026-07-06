import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // The CMS server (server/index.mjs) handles the API and uploaded images.
    proxy: {
      // 127.0.0.1 (not localhost) — Windows resolves localhost to ::1 first,
      // which the proxy can't reach and fails with ENOBUFS.
      "/api": "http://127.0.0.1:5174",
      "/uploads": "http://127.0.0.1:5174",
    },
  },
});

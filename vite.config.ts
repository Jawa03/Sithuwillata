import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// The CMS server (server/index.mjs) reads PORT; keep the proxy in sync via
// the same variable so `PORT=5175 npm run dev` works when 5174 is taken.
const CMS_PORT = Number(process.env.PORT) || 5174;

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // The CMS server (server/index.mjs) handles the API and uploaded images.
    proxy: {
      // 127.0.0.1 (not localhost) — Windows resolves localhost to ::1 first,
      // which the proxy can't reach and fails with ENOBUFS.
      "/api": `http://127.0.0.1:${CMS_PORT}`,
      "/uploads": `http://127.0.0.1:${CMS_PORT}`,
    },
  },
});

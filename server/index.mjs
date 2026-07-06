// Sithuwillata Athwalak CMS server.
//
// Dev:  `npm run dev` starts this alongside Vite (Vite proxies /api and /uploads here).
// Prod: `npm run build` then `npm start` — this server serves the prerendered
//       site from dist/ plus the CMS API and uploaded images.
//
// Runtime state lives in server/data (content, admin account, subscribers)
// and server/uploads (images uploaded from the dashboard). Both are git-ignored.

import express from "express";
import multer from "multer";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { DEFAULT_CONTENT } from "./defaultContent.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");
const DATA_DIR = path.join(__dirname, "data");
const UPLOADS_DIR = path.join(__dirname, "uploads");
const DIST_DIR = path.join(ROOT, "dist");

const CONTENT_FILE = path.join(DATA_DIR, "content.json");
const AUTH_FILE = path.join(DATA_DIR, "auth.json");
const SUBSCRIBERS_FILE = path.join(DATA_DIR, "subscribers.json");

const PORT = Number(process.env.PORT) || 5174;
const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000; // 7 days

fs.mkdirSync(DATA_DIR, { recursive: true });
fs.mkdirSync(UPLOADS_DIR, { recursive: true });

/* ----------------------------- storage ----------------------------- */

function readJson(file, fallback) {
  try {
    return JSON.parse(fs.readFileSync(file, "utf-8"));
  } catch {
    return fallback;
  }
}

function writeJson(file, data) {
  const tmp = `${file}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(data, null, 2));
  fs.renameSync(tmp, file);
}

if (!fs.existsSync(CONTENT_FILE)) writeJson(CONTENT_FILE, DEFAULT_CONTENT);
if (!fs.existsSync(SUBSCRIBERS_FILE)) writeJson(SUBSCRIBERS_FILE, []);

/* ------------------------------ auth ------------------------------- */

function hashPassword(password, salt = crypto.randomBytes(16).toString("hex")) {
  const hash = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

function verifyPassword(password, stored) {
  const [salt, hash] = String(stored).split(":");
  if (!salt || !hash) return false;
  const candidate = crypto.scryptSync(password, salt, 64).toString("hex");
  return crypto.timingSafeEqual(Buffer.from(hash, "hex"), Buffer.from(candidate, "hex"));
}

if (!fs.existsSync(AUTH_FILE)) {
  const username = process.env.ADMIN_USER || "admin";
  const password = process.env.ADMIN_PASSWORD || "admin123";
  writeJson(AUTH_FILE, { username, password: hashPassword(password) });
  console.log(
    `[cms] Created admin account — username "${username}", password "${password}". ` +
      `Change it from the dashboard (Settings tab).`
  );
}

const sessions = new Map(); // token -> expiry timestamp

function parseCookies(req) {
  const out = {};
  const header = req.headers.cookie;
  if (!header) return out;
  for (const part of header.split(";")) {
    const idx = part.indexOf("=");
    if (idx > 0) out[part.slice(0, idx).trim()] = decodeURIComponent(part.slice(idx + 1).trim());
  }
  return out;
}

function isAuthed(req) {
  const token = parseCookies(req).cms_session;
  if (!token) return false;
  const expiry = sessions.get(token);
  if (!expiry) return false;
  if (Date.now() > expiry) {
    sessions.delete(token);
    return false;
  }
  return true;
}

function requireAuth(req, res, next) {
  if (!isAuthed(req)) return res.status(401).json({ error: "Not signed in" });
  next();
}

/* ------------------------------- app -------------------------------- */

const app = express();
app.use(express.json({ limit: "2mb" }));

app.post("/api/login", (req, res) => {
  const { username, password } = req.body ?? {};
  const auth = readJson(AUTH_FILE, null);
  if (
    !auth ||
    typeof username !== "string" ||
    typeof password !== "string" ||
    username !== auth.username ||
    !verifyPassword(password, auth.password)
  ) {
    return res.status(401).json({ error: "Invalid username or password" });
  }
  const token = crypto.randomBytes(32).toString("hex");
  sessions.set(token, Date.now() + SESSION_TTL_MS);
  res.setHeader(
    "Set-Cookie",
    `cms_session=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${SESSION_TTL_MS / 1000}`
  );
  res.json({ ok: true });
});

app.post("/api/logout", (req, res) => {
  const token = parseCookies(req).cms_session;
  if (token) sessions.delete(token);
  res.setHeader("Set-Cookie", "cms_session=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0");
  res.json({ ok: true });
});

app.get("/api/me", (req, res) => {
  res.json({ authenticated: isAuthed(req) });
});

app.post("/api/change-password", requireAuth, (req, res) => {
  const { current, next } = req.body ?? {};
  const auth = readJson(AUTH_FILE, null);
  if (!auth || typeof current !== "string" || !verifyPassword(current, auth.password)) {
    return res.status(400).json({ error: "Current password is incorrect" });
  }
  if (typeof next !== "string" || next.length < 8) {
    return res.status(400).json({ error: "New password must be at least 8 characters" });
  }
  writeJson(AUTH_FILE, { ...auth, password: hashPassword(next) });
  res.json({ ok: true });
});

/* ----------------------------- content ------------------------------ */

const CONTENT_KEYS = ["hero", "story", "stats", "projects", "gallery"];

app.get("/api/content", (_req, res) => {
  res.json(readJson(CONTENT_FILE, DEFAULT_CONTENT));
});

app.put("/api/content", requireAuth, (req, res) => {
  const body = req.body;
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return res.status(400).json({ error: "Invalid content payload" });
  }
  // Only accept known sections so a bad payload can't grow the file unbounded.
  const current = readJson(CONTENT_FILE, DEFAULT_CONTENT);
  const next = { ...current };
  for (const key of CONTENT_KEYS) {
    if (key in body) next[key] = body[key];
  }
  writeJson(CONTENT_FILE, next);
  res.json({ ok: true, content: next });
});

/* ----------------------------- uploads ------------------------------ */

const IMAGE_EXT = new Set([".jpg", ".jpeg", ".png", ".webp", ".gif", ".avif"]);

const upload = multer({
  storage: multer.diskStorage({
    destination: UPLOADS_DIR,
    filename: (_req, file, cb) => {
      const ext = path.extname(file.originalname).toLowerCase();
      cb(null, `${Date.now()}-${crypto.randomBytes(4).toString("hex")}${ext}`);
    },
  }),
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    if (!IMAGE_EXT.has(ext) || !file.mimetype.startsWith("image/")) {
      return cb(new Error("Only image files (jpg, png, webp, gif, avif) are allowed"));
    }
    cb(null, true);
  },
});

app.post("/api/upload", requireAuth, (req, res) => {
  upload.single("file")(req, res, (err) => {
    if (err) return res.status(400).json({ error: err.message });
    if (!req.file) return res.status(400).json({ error: "No file received" });
    res.json({ ok: true, url: `/uploads/${req.file.filename}` });
  });
});

app.use("/uploads", express.static(UPLOADS_DIR, { maxAge: "7d" }));

/* --------------------------- newsletter ----------------------------- */

app.post("/api/subscribe", (req, res) => {
  const { firstName, email } = req.body ?? {};
  if (typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: "Please enter a valid email address" });
  }
  const list = readJson(SUBSCRIBERS_FILE, []);
  if (!list.some((s) => s.email.toLowerCase() === email.toLowerCase())) {
    list.push({
      firstName: typeof firstName === "string" ? firstName.slice(0, 100) : "",
      email: email.slice(0, 200),
      date: new Date().toISOString(),
    });
    writeJson(SUBSCRIBERS_FILE, list);
  }
  res.json({ ok: true });
});

app.get("/api/subscribers", requireAuth, (_req, res) => {
  res.json(readJson(SUBSCRIBERS_FILE, []));
});

/* ------------------------- static site (prod) ----------------------- */

if (fs.existsSync(DIST_DIR)) {
  app.use(express.static(DIST_DIR));
  // SPA fallback for client-only routes like /admin.
  app.use((req, res, next) => {
    if (req.method !== "GET" || req.path.startsWith("/api/")) return next();
    res.sendFile(path.join(DIST_DIR, "index.html"));
  });
}

app.listen(PORT, () => {
  console.log(`[cms] API listening on http://localhost:${PORT}`);
  if (fs.existsSync(DIST_DIR)) {
    console.log(`[cms] Serving site from dist/ — open http://localhost:${PORT}`);
  } else {
    console.log(`[cms] No dist/ build found — running in API-only mode (use Vite for the site).`);
  }
});

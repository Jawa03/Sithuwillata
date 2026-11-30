// Sithuwillata Athwalak CMS server.
//
// Dev:  `npm run dev` starts this alongside Vite (Vite proxies /api and /uploads here).
// Prod: `npm run build` then `npm start`. This server serves the prerendered
//       site from dist/ plus the CMS API and uploaded images.
//
// Runtime state lives in server/data (content, admin account, subscribers,
// form submissions) and server/uploads (images uploaded from the dashboard).
// Both are git-ignored.
//
// Form mail goes out over SMTP, configured with environment variables:
//   SMTP_HOST, SMTP_PORT (587), SMTP_SECURE ("true" for port 465),
//   SMTP_USER, SMTP_PASS, MAIL_FROM (defaults to SMTP_USER),
//   MAIL_TO (comma-separated; defaults to sithuwillataathwelak@gmail.com).

import express from "express";
import multer from "multer";
import nodemailer from "nodemailer";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { DEFAULT_CONTENT } from "./defaultContent.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");

// Local runs can keep SMTP settings in a .env file at the project root (see
// .env.example). On Coolify, set the same variables in the dashboard instead.
const ENV_FILE = path.join(ROOT, ".env");
if (fs.existsSync(ENV_FILE)) process.loadEnvFile(ENV_FILE);
const DATA_DIR = path.join(__dirname, "data");
const UPLOADS_DIR = path.join(__dirname, "uploads");
const DIST_DIR = path.join(ROOT, "dist");

const CONTENT_FILE = path.join(DATA_DIR, "content.json");
const AUTH_FILE = path.join(DATA_DIR, "auth.json");
const SUBSCRIBERS_FILE = path.join(DATA_DIR, "subscribers.json");
const SUBMISSIONS_FILE = path.join(DATA_DIR, "submissions.json");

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

// Saved content may still point at photos that were replaced: AI-generated
// images (moved out of public/, so they would show as broken) and real
// photos with burned-in overlays (timestamp, Instagram stickers). Swap them
// for the clean versions once, on start.
const IMAGE_REPLACEMENTS = {
  "/images/prep/prep-night-packing.jpg": "/images/prep/prep-night-packing-cropped.jpg",
  "/images/prep/prep-pettah-street.jpg": "/images/prep/prep-pettah-street-cropped.jpg",
  "/images/prep/prep-pettah-street-clean.jpg": "/images/prep/prep-pettah-street-cropped.jpg",
  "/images/prep/prep-rural-handover-new.jpg": "/images/prep/prep-sorting-supplies.jpg",
  "/images/prep/prep-packing-hall-new.jpg": "/images/prep/prep-boy-wrapping.jpg",
  "/images/prep/prep-pettah-market-new.jpg": "/images/prep/prep-market-counter.jpg",
  "/images/prep/prep-boy-wrapping-v2.jpg": "/images/prep/prep-boy-wrapping.jpg",
  "/images/prep/prep-market-counter-v2.jpg": "/images/prep/prep-market-counter.jpg",
  "/images/prep/prep-sorting-supplies-v2.jpg": "/images/prep/prep-sorting-supplies.jpg",
};
{
  const raw = fs.readFileSync(CONTENT_FILE, "utf-8");
  let next = raw;
  for (const [from, to] of Object.entries(IMAGE_REPLACEMENTS)) next = next.split(`"${from}"`).join(`"${to}"`);
  if (next !== raw) {
    fs.writeFileSync(CONTENT_FILE, next);
    console.log("[cms] Updated saved content to use the clean (non-AI, overlay-free) photos.");
  }
}
if (!fs.existsSync(SUBSCRIBERS_FILE)) writeJson(SUBSCRIBERS_FILE, []);
if (!fs.existsSync(SUBMISSIONS_FILE)) writeJson(SUBMISSIONS_FILE, []);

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
    `[cms] Created admin account. Username "${username}", password "${password}". ` +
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
// Coolify (and most hosts) put a reverse proxy in front; trust it so req.ip
// is the visitor's address, which the form rate limit depends on.
app.set("trust proxy", 1);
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

// "projects" is the legacy key for activities; still accepted so old
// dashboards can't lose data, but new saves use "activities".
const CONTENT_KEYS = [
  "hero",
  "story",
  "stats",
  "projects",
  "activities",
  "initiatives",
  "gallery",
  "diary",
  "announcement",
];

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

/* ------------------------------ forms ------------------------------- */

// Every field is required. Labels are what the team reads in the email.
const FORMS = {
  volunteer: {
    title: "Volunteer application",
    subject: (v) => `Volunteer application: ${v.fullName}`,
    fields: {
      fullName: { label: "Full name", max: 120 },
      email: { label: "Email address", max: 200, email: true },
      phone: { label: "Phone / WhatsApp", max: 40 },
      location: { label: "City / district", max: 120 },
      helpType: { label: "How they would like to help", max: 120 },
      availability: { label: "Availability", max: 120 },
      experience: { label: "Relevant skills or experience", max: 1000 },
      message: { label: "Why they would like to volunteer", max: 4000 },
    },
  },
  // The short referral form in the arrival pop-up (announcing the next project).
  refer: {
    title: "Refer a School: next project (pop-up)",
    subject: (v) => `Next project referral: ${v.schoolName}, ${v.district}`,
    fields: {
      name: { label: "Name", max: 120 },
      email: { label: "Email address", max: 200, email: true },
      phone: { label: "Phone / WhatsApp", max: 40 },
      schoolName: { label: "School name", max: 200 },
      area: { label: "Village or town", max: 200 },
      district: { label: "District", max: 80 },
      message: { label: "Why this school should be part of it", max: 4000 },
    },
  },
  recommend: {
    title: "Refer a School",
    subject: (v) => `Refer a School: ${v.schoolName}, ${v.district}`,
    fields: {
      name: { label: "Name", max: 120 },
      email: { label: "Email address", max: 200, email: true },
      phone: { label: "Phone / WhatsApp", max: 40 },
      relationship: { label: "Connection to the area", max: 120 },
      schoolName: { label: "School name", max: 200 },
      area: { label: "Village or town", max: 200 },
      district: { label: "District", max: 80 },
      students: { label: "Approximate number of students", max: 40 },
      needs: { label: "What the students need most", max: 1000 },
      message: { label: "Why this area should be next", max: 4000 },
    },
  },
};

const MAIL_TO = process.env.MAIL_TO || "sithuwillataathwelak@gmail.com";
const smtpConfigured = Boolean(process.env.SMTP_HOST);
const mailer = smtpConfigured
  ? nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT) || 587,
      secure: process.env.SMTP_SECURE === "true",
      auth: process.env.SMTP_USER
        ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
        : undefined,
    })
  : null;

if (!smtpConfigured) {
  console.log("[cms] SMTP_HOST not set. Form submissions are saved but not emailed.");
}

const escapeHtml = (str) =>
  String(str).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

function buildEmail(form, values) {
  const rows = Object.entries(form.fields).map(([key, f]) => [f.label, values[key]]);
  const text = rows.map(([label, value]) => `${label}:\n${value}\n`).join("\n");
  const html = `<!doctype html><html><body style="margin:0;padding:24px;background:#FCF8F0;font-family:Inter,Arial,sans-serif;color:#3A3A37">
<table role="presentation" width="100%" style="max-width:600px;margin:0 auto;background:#fff;border-radius:16px;border-collapse:separate;overflow:hidden">
<tr><td style="background:#2A2A27;padding:20px 28px;color:#F4B400;font-size:12px;letter-spacing:.16em;text-transform:uppercase;font-weight:600">${escapeHtml(form.title)}</td></tr>
${rows
  .map(
    ([label, value]) => `<tr><td style="padding:16px 28px;border-bottom:1px solid #F4EBDA">
<div style="font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:#7A5600;font-weight:600">${escapeHtml(label)}</div>
<div style="margin-top:6px;font-size:15px;line-height:1.55;white-space:pre-wrap">${escapeHtml(value)}</div></td></tr>`
  )
  .join("")}
<tr><td style="padding:16px 28px;font-size:12px;color:#8A8A85">Sent from the Sithuwillata Athwelak website. Reply to this email to answer them directly.</td></tr>
</table></body></html>`;
  return { text, html };
}

// A small in-memory rate limit: enough to stop a bored script, not a botnet.
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 5;
const formHits = new Map(); // ip -> timestamps

function rateLimited(ip) {
  const now = Date.now();
  const hits = (formHits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  hits.push(now);
  formHits.set(ip, hits);
  return hits.length > RATE_MAX;
}

app.post("/api/forms/:type", async (req, res) => {
  const form = FORMS[req.params.type];
  if (!form) return res.status(404).json({ error: "Unknown form" });

  const body = req.body ?? {};
  // Honeypot: a hidden field people never see. Bots fill it; pretend success.
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return res.json({ ok: true });
  }
  if (rateLimited(req.ip)) {
    return res.status(429).json({ error: "Too many submissions. Please try again in a few minutes." });
  }

  const values = {};
  for (const [key, f] of Object.entries(form.fields)) {
    const raw = typeof body[key] === "string" ? body[key].trim() : "";
    if (!raw) return res.status(400).json({ error: `Please fill in: ${f.label}.`, field: key });
    if (raw.length > f.max) {
      return res.status(400).json({ error: `${f.label} is too long.`, field: key });
    }
    if (f.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(raw)) {
      return res.status(400).json({ error: "Please enter a valid email address.", field: key });
    }
    values[key] = raw;
  }

  // Saved first, so a mail outage never loses a submission.
  const entry = {
    id: crypto.randomBytes(8).toString("hex"),
    type: req.params.type,
    date: new Date().toISOString(),
    values,
    emailed: false,
  };
  const list = readJson(SUBMISSIONS_FILE, []);
  list.unshift(entry);
  writeJson(SUBMISSIONS_FILE, list.slice(0, 2000));

  if (mailer) {
    try {
      const { text, html } = buildEmail(form, values);
      await mailer.sendMail({
        from: process.env.MAIL_FROM || process.env.SMTP_USER,
        to: MAIL_TO,
        replyTo: values.email,
        subject: form.subject(values),
        text,
        html,
      });
      const saved = readJson(SUBMISSIONS_FILE, []);
      const match = saved.find((s) => s.id === entry.id);
      if (match) {
        match.emailed = true;
        writeJson(SUBMISSIONS_FILE, saved);
      }
    } catch (err) {
      console.error(`[cms] Could not email ${entry.type} submission ${entry.id}:`, err.message);
    }
  }

  res.json({ ok: true });
});

app.get("/api/submissions", requireAuth, (_req, res) => {
  res.json(readJson(SUBMISSIONS_FILE, []));
});

/* ------------------------- static site (prod) ----------------------- */

// The gallery now lives on the Projects page; keep old links working.
app.get(["/gallery", "/gallery/"], (_req, res) => res.redirect(301, "/activities#gallery"));

if (fs.existsSync(DIST_DIR)) {
  app.use(express.static(DIST_DIR));
  // SPA fallback for client-only routes like /admin.
  app.use((req, res, next) => {
    if (req.method !== "GET" || req.path.startsWith("/api/")) return next();
    // Diary entries added from the dashboard after the build have no
    // prerendered file; the diary index is the closest first paint.
    for (const section of ["diary", "projects"]) {
      const shell = path.join(DIST_DIR, section, "index.html");
      if (req.path.startsWith(`/${section}/`) && fs.existsSync(shell)) {
        return res.sendFile(shell);
      }
    }
    res.sendFile(path.join(DIST_DIR, "index.html"));
  });
}

app.listen(PORT, () => {
  console.log(`[cms] API listening on http://localhost:${PORT}`);
  if (fs.existsSync(DIST_DIR)) {
    console.log(`[cms] Serving site from dist/. Open http://localhost:${PORT}`);
  } else {
    console.log(`[cms] No dist/ build found. Running in API-only mode (use Vite for the site).`);
  }
});

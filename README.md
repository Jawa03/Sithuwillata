# Sithuwillata Athwalak

Homepage UI for a Sri Lankan child-education charity — _“From Small Acts of Kindness to Brighter Futures.”_

Built with **React + Vite + TypeScript + Tailwind CSS + Framer Motion + GSAP**. Layout/feel inspired by newstoryhomes.org, fully rebranded with the charity's yellow + charcoal logo system.

## Run it

```bash
npm install
npm run dev      # site on http://localhost:5173 + CMS API on :5174 (together)
npm run build    # production build → dist/ (prerendered pages)
npm start        # serve the built site + CMS from one server → http://localhost:5174
```

## Content Manager (CMS)

The site has a built-in admin dashboard at **`/admin`** where you can edit the
hero text, projects, gallery photos, impact numbers, and featured story, upload
images from your device, view newsletter subscribers, and change your password.
Changes save to `server/data/content.json` and show on the website immediately
(no rebuild needed).

- **First login:** username `admin`, password `admin123` — change it right away
  in the dashboard's **Settings** tab. (Override the defaults for a fresh
  install with the `ADMIN_USER` / `ADMIN_PASSWORD` env vars.)
- Uploaded images are stored in `server/uploads/` and served at `/uploads/...`.
- `server/data/` and `server/uploads/` are git-ignored runtime state — **back
  them up** when moving hosts.
- In production, run `npm run build` once, then keep `npm start` running
  (e.g. with pm2); it serves the prerendered site, the API, and uploads from
  one Node process.

## Brand colours (from the logo)

| Token                | Hex       | Use                       |
| -------------------- | --------- | ------------------------- |
| `brand-yellow`       | `#F4B400` | Primary / CTAs            |
| `brand-charcoal`     | `#4A4A48` | Text, dark sections       |
| `brand-cream`        | `#FFF8E5` | Soft warm page background |
| `brand-white`        | `#FFFFFF` | Cards                     |

## Things to swap with your real assets

1. **Hero video** — `src/components/Hero.tsx` → `HERO_VIDEO_SRC` (currently a free placeholder clip). Drop your own footage in `/public` and point to `/hero.mp4`. Comments in the file list good free sources.
2. **Logo** — `src/components/Logo.tsx` renders an SVG re-creation of the two-hands mark. To use your exact PNG, save it to `public/logo.png` and follow the comment block at the top of that file.
3. **Section images** — every `<img>` uses a free Unsplash placeholder; replace the URLs with your own photos of school visits, donation drives, and students.

## Section structure

Navbar (transparent → solid, "Get Involved" mega menu) · Hero (video) · Supported By strip · Core Process (3 steps) · Impact Model (2 columns) · Featured Story · Impact Numbers (GSAP count-up) · Partner With Us (3 CTAs) · Newsletter · Footer.

> The newsletter form posts to the CMS (`/api/subscribe`); signups appear in
> the dashboard's **Subscribers** tab.

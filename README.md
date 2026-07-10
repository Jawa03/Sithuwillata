# Sithuwillata Athwelak

Website for a Sri Lankan child-education charity — _“Creating opportunities that unlock potential.”_

Built with **React + Vite + TypeScript + Tailwind CSS + Framer Motion**. Design and copy follow the 2026 brand articulation (deep maroon on warm cream, calm editorial layout, empowering tone — never pity-driven).

## Run it

```bash
npm install
npm run dev      # site on http://localhost:5173 + CMS API on :5174 (together)
npm run build    # production build → dist/ (prerendered pages)
npm start        # serve the built site + CMS from one server → http://localhost:5174
```

If port 5174 is taken by something else, run `PORT=5175 npm run dev` — the
CMS server and the Vite proxy both follow the `PORT` variable.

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

## Brand system (from the brand articulation)

| Token               | Hex       | Use                              |
| ------------------- | --------- | -------------------------------- |
| `brand-maroon`      | `#5E1118` | Primary — headings, CTAs, accents |
| `brand-maroon-deep` | `#480D12` | Hover states, dark bands         |
| `brand-ink`         | `#2F0A0D` | Photo overlays, deepest surfaces |
| `brand-cream`       | `#FBF5F1` | Warm off-white page background   |
| `brand-blush`       | `#F8EEEA` | Soft card fills                  |
| `brand-white`       | `#FFFFFF` | Cards                            |

Typography: **Hanken Grotesk** for headings and body, **Source Serif 4** reserved
for the wordmark and select accents.

Voice (per the brand deck): optimistic but never unrealistic · empowering but
never pity-driven · approachable but never overly emotional · trustworthy but
never complicated.

## Imagery

Every image on the site is the charity's own photography, served locally from
`public/images/prep/` (or uploaded through the CMS to `server/uploads/`). No
stock or hotlinked third-party images. To refresh a section's photo, either
edit it in the `/admin` dashboard or swap the file path in the component.

## Section structure

- **Home** — Hero (photo slideshow) · Belief statement + stats · Our Story ·
  Featured Projects · Testimonials · Get Involved (3 CTAs) · Newsletter.
- **About** — Belief · Vision & Mission · Brand Pillars · Values · Closing quote.
- **Impact** — Numbers · How We Work · Districts · Journey timeline · Featured story.
- Every page closes with the Donate banner and Footer; each section appears on
  exactly one page to keep the site calm.

> The newsletter form posts to the CMS (`/api/subscribe`); signups appear in
> the dashboard's **Subscribers** tab.

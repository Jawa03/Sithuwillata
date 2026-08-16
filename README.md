# Sithuwillata Athwelak

Website for a Sri Lankan child-education charity. _“Creating opportunities that unlock potential.”_

Built with **React + Vite + TypeScript + Tailwind CSS + Framer Motion**. Design and copy follow the 2026 brand articulation: warm cream and charcoal with the logo yellow, a calm editorial layout, and an empowering tone that is never pity-driven.

## Run it

```bash
npm install
npm run dev      # site on http://localhost:5173 + CMS API on :5174 (together)
npm run build    # production build → dist/ (prerendered pages)
npm start        # serve the built site + CMS from one server → http://localhost:5174
```

If port 5174 is taken by something else, run `PORT=5175 npm run dev`. The
CMS server and the Vite proxy both follow the `PORT` variable.

## Content Manager (CMS)

The site has a built-in admin dashboard at **`/admin`** where you can edit the
hero text, projects, gallery photos, impact numbers, and featured story, upload
images from your device, view newsletter subscribers, and change your password.
Changes save to `server/data/content.json` and show on the website immediately
(no rebuild needed).

- **First login:** username `admin`, password `admin123`. Change it right away
  in the dashboard's **Settings** tab. (Override the defaults for a fresh
  install with the `ADMIN_USER` / `ADMIN_PASSWORD` env vars.)
- Uploaded images are stored in `server/uploads/` and served at `/uploads/...`.
- `server/data/` and `server/uploads/` are git-ignored runtime state, so **back
  them up** when moving hosts.
- In production, run `npm run build` once, then keep `npm start` running
  (e.g. with pm2); it serves the prerendered site, the API, and uploads from
  one Node process.

## Brand system (from the brand articulation)

| Token                  | Hex       | Use                                |
| ---------------------- | --------- | ---------------------------------- |
| `brand-yellow`         | `#F4B400` | Primary accent, CTAs, logo yellow  |
| `brand-yellow-deep`    | `#D99A00` | Hover states on yellow             |
| `brand-ochre`          | `#8A6400` | Small text on cream (AA contrast)  |
| `brand-charcoal`       | `#4A4A48` | Headings and body text             |
| `brand-charcoal-deep`  | `#33332F` | Dark statement sections            |
| `brand-ink`            | `#2A2A28` | Photo overlays, deepest surfaces   |
| `brand-cream`          | `#FFF8E5` | Warm page background               |
| `brand-cream-deep`     | `#FCEFC9` | Soft card fills                    |

Typography: **Lora** for display headings and the wordmark, **Inter** for body
and UI text.

Voice (per the brand deck): optimistic but never unrealistic · empowering but
never pity-driven · approachable but never overly emotional · trustworthy but
never complicated.

## Imagery

Every image on the site is the charity's own photography, served locally from
`public/images/prep/` (or uploaded through the CMS to `server/uploads/`). No
stock or hotlinked third-party images. To refresh a section's photo, either
edit it in the `/admin` dashboard or swap the file path in the component.

## Section structure

- **Home:** Hero (photo slideshow) · Belief statement + stats · Our Story ·
  Featured Projects · Testimonials · Get Involved (3 CTAs) · Newsletter.
- **About:** Belief · Vision & Mission · Brand Pillars · Values · Closing quote.
- **Impact:** Numbers · How We Work · Districts · Journey timeline · Featured story.
- Every page closes with the Donate banner and Footer; each section appears on
  exactly one page to keep the site calm.

> The newsletter form posts to the CMS (`/api/subscribe`); signups appear in
> the dashboard's **Subscribers** tab.

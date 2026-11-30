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
hero text, projects, gallery photos, diary entries, impact numbers, and featured
story, upload images from your device, read form submissions (Inbox), view
newsletter subscribers, and change your password.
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

## Forms and email (SMTP)

The **Volunteer** and **Refer a School** forms post to `/api/forms/:type`.
Every field is required. Each submission is saved to
`server/data/submissions.json` (shown in the dashboard's **Inbox** tab) and then
emailed to the team, with Reply-To set to the sender so the team can answer
directly. If email fails, the submission is still in the Inbox, marked
"Not emailed".

Mail goes to **sithuwillataathwelak@gmail.com**. Set these environment variables
in Coolify (Application → Environment Variables). For local runs, copy
`.env.example` to `.env` and fill in `SMTP_PASS`; the server reads it on start.

| Variable      | Example                   | Notes                                            |
| ------------- | ------------------------- | ------------------------------------------------ |
| `SMTP_HOST`   | `smtp.gmail.com`          | Without it, forms are saved but not emailed      |
| `SMTP_PORT`   | `587`                     | Defaults to 587                                  |
| `SMTP_SECURE` | `false`                   | `true` only for port 465                         |
| `SMTP_USER`   | `sithuwillataathwelak@gmail.com` | SMTP login                                |
| `SMTP_PASS`   | (app password)            | For Gmail, use an App Password, not the login    |
| `MAIL_FROM`   | `Sithuwillata <you@...>`  | Defaults to `SMTP_USER`                          |
| `MAIL_TO`     | `team@..., other@...`     | Comma-separated; defaults to sithuwillataathwelak@gmail.com |

In Coolify, also mount a persistent volume on `server/data` and
`server/uploads`, or content, submissions and uploads reset on every deploy.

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
stock, hotlinked, AI-generated or AI-edited images. Earlier AI images are parked
in `images/ai-generated-not-for-use/`, outside `public/`, so they are never
served. Overlays such as camera timestamps are removed by cropping only. To
refresh a section's photo, either edit it in the `/admin` dashboard or swap the
file path in the component.

## Section structure

Every page opens the same way: a full-bleed photo hero (`PageHeader`) with the
nav resting on it. Home has no nav label; the logo links there.

- **Home:** Hero (photo slideshow) · Belief statement + stats · Our Story ·
  Featured Projects · Testimonials · Get Involved (3 CTAs) · Newsletter.
- **Our Impact:** Numbers · How We Work (animated kit route) · Districts
  (animated map) · Journey timeline · Featured story.
- **Activities:** the routine work (market runs, packing, deliveries) as
  numbered rows, no status labels · Gallery (`/gallery` redirects to
  `/activities#gallery`).
- **Projects:** next-project teaser · numbered projects and seminar series,
  each with a page and photos at `/projects/:slug`. Drafts stay hidden until
  "Show on website" is ticked in `/admin` → Projects. Seminar Series 01
  photos live in `public/images/projects/seminar-01/`.
- **Arrival pop-up:** announces the next project and takes a short school
  referral (emailed like the other forms). Edit or switch it off in `/admin`
  → Pop-up.
- **Diary:** Latest entry · Earlier entries · `/diary/:slug` entry pages.
- **About Us:** Belief · Vision & Mission · Brand Pillars · Values · Closing quote.
- **Refer a School** (`/recommend`) and **Volunteer:** form · next steps · ways to help.
- Inner pages close with the Donate banner, and every page with the Footer.

Shared motion lives in `src/components/Motion.tsx` (word reveals, drawn
underline, clip-path image reveals). Pages switch with no transition, nothing
zooms, and reading progress is a yellow rule along the navbar.
Everything respects the reader's reduced-motion setting.

> The newsletter form posts to the CMS (`/api/subscribe`); signups appear in
> the dashboard's **Subscribers** tab.

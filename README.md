# Build a path

The companion site for the ENSA Kénitra talk on professional certifications (2 December 2026).
Students scan a QR code on the last slide and get three roadmaps from the talk, **Cybersecurity**, **AI / Data** and **Soft skills**, with every course on each stage and a label that says exactly what is free.

Plain HTML, CSS and JavaScript. No framework, no build step, about 66 KB gzipped.

## What's inside

| File | What it holds |
| --- | --- |
| `index.html` | The app shell: top bar, tab bar, bottom sheet |
| `assets/app.css` | All styles, light and dark themes |
| `assets/app.js` | Router, views, bottom sheet, saved list |
| `data/roadmaps.json` | **Every roadmap, course, link and label.** Edit this file to change content |
| `sw.js` | Offline support after the first visit |
| `assets/fonts/` | Manrope and Doto, self-hosted (SIL Open Font License) |

## Change a link or a course

Open `data/roadmaps.json`. Each course lives under `resources`:

```json
"kaggle-intro-ml": {
  "provider": "Kaggle Learn",
  "title": "Intro to Machine Learning",
  "url": "https://www.kaggle.com/learn/intro-to-machine-learning",
  "fare": "free",
  "time": "About 3 hours",
  "learn": ["How models work", "Your first model"],
  "earn": "Finish the exercises for a Kaggle certificate.",
  "bestFor": "Your first model, in one evening.",
  "note": "Optional line shown in a grey box."
}
```

`fare` is one of the labels from the talk's "free doesn't always mean free" slide:

| Code | Label on the page |
| --- | --- |
| `free` | Free course and free credential |
| `exam` | Free training, paid exam |
| `learn` | Free to learn, no credential (or it costs extra) |
| `part` | A free start, full access is paid |
| `aid` | Paid, but financial aid can make it free |
| `paid` | Paid professional certification |

To put a course on a stage, add its id to a `groups[].items` list inside that path's `stations`. A course id that is not used anywhere is simply not shown.

## Preview on your laptop

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Put it online

**Netlify, no account setup:** go to https://app.netlify.com/drop and drag this whole folder onto the page. Rename the site in *Site configuration → Change site name* (for example `build-a-path-ensa`).

**Netlify or Vercel from GitHub:** import this repository. There is no build command; the publish directory is the repository root (`.`). `netlify.toml` and `vercel.json` already set the cache headers.

## Make the QR code

Once you have the final address:

```bash
npx qrcode -o qr.png -w 1200 -d "#0a1230" -l "#ffffff" "https://build-a-path-ensa.netlify.app"
```

Test it with two different phones before the talk, from the back row of the amphitheatre.

## Before the talk

- Links were checked on 1 December 2026. Fortinet renamed NSE 1–3 to Fortinet Certified Fundamentals (FCF), UiPath's free-voucher rounds closed in February 2026, and TryHackMe's SOC Level 1 is mostly Premium; the page already says so.
- Saved courses and the 4-week tracker live in each student's own browser. Nothing is sent anywhere.

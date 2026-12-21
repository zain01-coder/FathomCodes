# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

Single-page marketing/portfolio site for fathomcodes. React 19 + Vite 8 + Tailwind CSS v4 (via `@tailwindcss/vite`), plain JSX (no TypeScript), no router, no backend. Fonts are self-hosted through `@fontsource` imports in `src/main.jsx`.

## Commands

Run from this directory (`FathomCodes/fathomcodes`):

- `npm run dev`: Vite dev server on http://localhost:5173
- `npm run build`: production build to `dist/`
- `npm run preview`: serve the built `dist/`
- `npm run lint`: oxlint (config in `.oxlintrc.json`: react rules-of-hooks, only-export-components)

There is no test suite.

**Dev server caveat:** the project lives in a OneDrive folder and the Vite watcher can miss rapid successive edits, serving a broken in-between file (e.g. a symbol used before its import was added → blank page). Put a new import in the same edit as its first use, and if the page looks wrong, compare what `localhost:5173` serves against disk and `touch` the edited files.

## Architecture

- `src/App.jsx` stacks the sections in order: Navbar, Hero, Work, Process, About, Contact, Footer, plus a fixed decorative `DepthRuler` on the left edge.
- **Content lives in `src/data/*.js`, not in components.** Each section component imports its copy (labels, headings, intros, list items) from a matching data file. Edit text there. Section labels follow the depth theme ("1 fathom", "5 fathoms", ...).
- Section subcomponents live in `src/components/<section>/` (e.g. `work/`, `contact/`, `about/`, `process/`).
- **Work section:** pinned, one project at a time. At 1024px+ (with JS) `.work-pin` is a tall wrapper (310vh) whose sticky child holds `work/ProjectList.jsx` (buttons that open to show details) and `work/PreviewStage.jsx` (one 600px panel + progress). `hooks/useActiveProject.js` turns scroll progress through the wrapper into the active index and handles click-to-scroll. Under 1024px (or without the `js` class) `.work-stack` shows every project stacked, using `ScaledPreview` (preview drawn at ≥520×600 and scaled down). The show/hide rules for the two layouts are deliberately unlayered in `index.css` so they beat Tailwind's display utilities. `data/projects.js` holds the text, a `preview` key (`floorPlan`, `storefront`, `gateway`, `popularity`, mapped in `PreviewStage.jsx`) and a `previewLabel`; sample data for each preview lives in `data/previews/*.js`. A project can also carry `image: { src, width, height, position }` to show a screenshot instead of its drawn preview (project 01 does): cropped to fill the pinned panel from `position`, uncropped in the stacked layout. Add a slug to `caseStudyReady` to turn "Case study coming soon" into a `/work/[slug]` link. Projects can be added without layout changes, but the wrapper height assumes four steps.
- **Case study pages (`/work/<slug>`):** `App.jsx` checks the path (no router) and renders `components/CaseStudyPage.jsx` instead of the home sections. Content comes from one file per project in `src/data/caseStudies/` (shape documented in `schema.js`, registered in `index.js`, which also fills empty fields with the `[bracketed]` placeholders from `defaults.js`; `hide` drops sections). Section bodies are in `components/case-study/`; device frames in `components/devices/Device.jsx` (laptop reuses `.laptop-*`, phone is `.phone-*`, `.device-tilt` adds the rest tilt). Nav/footer links are `/#section` so they work from these pages. Hosting must rewrite `/work/*` to `index.html`.
- `components/OrdersScreen.jsx` is the mock product window shown in the Hero.
- `src/lib/submitContact.js` is a **stub** (fake delay, returns `{ ok: true }`). Real backend goes here; keep the contract: resolve `{ ok: true }` on success, `{ ok: false }` or throw on failure. Payload: `{ name, email, projectType, budget, details }`.
- `src/data/contact.js` holds placeholder email/WhatsApp values in `[brackets]`; `isPlaceholder()` keeps them as plain text until replaced with real values, at which point they become links automatically. Footer contacts reuse these values.
- `src/lib/tilt.js` (`makeTilt`) sets `--rx/--ry` CSS vars for pointer-tilt on logos; CSS does the rotation.

## Styling and design system

`src/index.css` is the single stylesheet and opens with a **design brief comment that is the source of truth for visual decisions**. Read it before changing styles. Key rules:

- Colors are Tailwind v4 `@theme` tokens (`bg-base`, `bg-card`, `bg-surface`, `text-high/body/muted`, `line`, one `accent-*` family). Use tokens, not raw hex. `status-*` colors are only for product previews (hero orders screen, Work previews); form errors reuse `danger-text`.
- Fonts: Schibsted Grotesk for headings and UI; Newsreader only for the wordmark and product-screen figures; IBM Plex Mono is also loaded. No italics anywhere.
- Spacing scale 4/8/12/16/24/40/64/96. Radii: 2px controls/tags, 4px Work previews, 6px hero product window. 1px `line` hairlines.
- One button style (`.btn-primary`: accent-dark fill, accent-mid border, 2px radius, hover fill wipes from the left).
- Motion: one easing curve and three durations (CSS vars `--ease`, `--t-fast`/`--t-mid`, 160/280/650ms). All motion sits inside `@media (prefers-reduced-motion: no-preference)` blocks.
- Entrance animations are gated on the `js` class that `main.jsx` adds to `<html>`, so content is visible without JS. Keep that pattern for new animated elements.
- Most layout is Tailwind utilities inline in JSX; reusable/animated pieces are component classes in `@layer components` in `index.css`.

A project-level `human-frontend-design` skill lives at `Portfolio/.claude/SKILLS/` and describes the design approach used here.

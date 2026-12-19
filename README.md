# SASTRA 101 — Student Orientation & Campus Handbook

A structured, interactive freshman orientation and survival handbook website for **SASTRA Deemed University, Thanjavur**, built from the community-maintained [`lonepo/SASTRA101`](https://github.com/lonepo/SASTRA101) repository.

**Live Site:** [https://sastra101.vercel.app](https://sastra101.vercel.app)

## Features

- **7 Structured Chapters**: Before Arrival, Hostel Life & Rules, Campus Map & ID Cards, Academics & Grading, Digital Ecosystem & CUB Banking, Dining/Sports/Wi-Fi, and Campus Culture & Advice.
- **Interactive 3D Orientation Pass**: GSAP pointer-tilt hero pass synchronized live with packing readiness and active hostel track.
- **Persistent Packing & Document Checklist**: 24 items across 5 categories with an SVG progress ring saved in `localStorage`.
- **Synced Boys / Girls Track Switcher**: Dynamically switches room allotments, reference photos, biometric roll-call windows, outings, dress rules, and SAC Gym timings.
- **Searchable 33-Location Campus Directory & 7 ID Card Codes**: Zone-filtered directory table, clickable high-res `<dialog>` map lightbox, and direct `locate.sastra.edu` link.
- **Live SGPA / CGPA Estimator & 75% Per-Course Attendance Simulator**: Interactive credit-weighted GPA builder (seeded with Group I courses) and visual 5-tier policy threshold gauge (effective Jan 28, 2026: `≥75%`, `70–74%`, `65–69%`, `60–64%`, `<60%`).
- **Automated Upstream Sync**: Embeds [`lonepo/SASTRA101`](https://github.com/lonepo/SASTRA101) inside `upstream-sastra101/` via `git subtree`, with a scheduled GitHub Actions workflow (`.github/workflows/sync-upstream.yml`) that pulls new upstream commits daily and pushes them to `main` (and optionally fires a `VERCEL_DEPLOY_HOOK_URL` secret).
- **Instant `Ctrl+K` Command Palette**: Keyboard-accessible search across all handbook topics and campus blocks.
- **Dual Adaptive Themes**: Warm ivory & sunlit yellow Light Mode + true iOS OLED black (`#000000`) Dark Mode with zero-FOUC persistence.

## Tech Stack

- React 19 + TypeScript + Vite
- Tailwind CSS v4 + 3-tier CSS custom property token system (`light-dark()`)
- GSAP + ScrollTrigger
- Lucide React icons

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Attribution & Disclaimer

This is an **unofficial student handbook** based on [`lonepo/SASTRA101`](https://github.com/lonepo/SASTRA101), compiled from student experiences by Gautam & the HOLA FRESHERS group (MIT License). Verify critical academic dates and policies with official university circulars.

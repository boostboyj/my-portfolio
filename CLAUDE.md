# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start dev server at http://localhost:3000
npm run build    # Production build
npm run lint     # ESLint
```

## Architecture

Single-page Next.js 16 (App Router) portfolio site. All content lives in one route (`app/page.tsx`) composed of section components from `components/`.

**Component layout (top → bottom):**
- `Navbar` — fixed, transparent → frosted on scroll, mobile hamburger
- `Hero` — full-screen with CSS grid background, fade-in animations
- `About` — two-column: bio text + stat cards
- `Experience` — vertical timeline, data-driven from inline array
- `Skills` — three-column card grid, data-driven from inline array
- `Education` — single card
- `Contact` — 2×2 grid of contact links
- `Footer`

**Styling:** Tailwind CSS v4 via `@import "tailwindcss"` in `globals.css`. Color palette is `slate-950` backgrounds with `cyan-400/500` accents. Custom fade-in keyframe animation defined in `globals.css` with `.animate-delay-*` utility classes.

**Content:** All resume content (job bullets, skills, dates) is stored as plain arrays/objects at the top of each component file — no CMS or external data source.

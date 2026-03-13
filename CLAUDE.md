# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

BuildCircle is a two-page Angular SPA for a WhatsApp-based community learning platform covering Design, Product, and AI tracks.

## Commands

```bash
npm start          # dev server at localhost:4200
npm run build      # production build → dist/buildcircle-ng
npm test           # run unit tests (vitest)
ng generate component path/to/name  # scaffold new component
```

## Architecture

### Routing
- `/` → `HomeComponent` (lazy-loaded)
- `/resources` → `ResourcesComponent` (lazy-loaded)
- Both routes are lazy via `loadComponent` in [app.routes.ts](src/app/app.routes.ts)

### Components
| Component | Path | Purpose |
|---|---|---|
| `NavComponent` | `src/app/nav/` | Fixed nav; detects current route via Router events to switch between full nav (home) and back-link (resources) |
| `HomeComponent` | `src/app/home/` | Landing page: hero, tracks, how-it-works, resources preview, CTA |
| `ResourcesComponent` | `src/app/resources/` | Resource hub with tab filtering; reads `?track=` query param on init |

### Animations
All animations use the `motion` package (re-exports `framer-motion/dom`). Key rules:
- The option key is **`ease`** (not `easing`) — using `easing` silently falls back to the wrong TS overload
- Pass DOM element arrays as `Element[]` via `Array.from(querySelectorAll(...))` — `NodeListOf<T>` causes overload resolution issues
- Cubic bezier spring: `[0.22, 1, 0.36, 1]` · overshoot spring: `[0.34, 1.4, 0.64, 1]`
- Stagger delay-start option is `startDelay` (not `start`)
- `inView` callback signature: `(element: Element, entry: IntersectionObserverEntry)` — not destructured `{ target }`

### Data
Resource content lives in [resources.data.ts](src/app/resources/resources.data.ts) as a typed constant — edit there to add/remove resources.

### Design System
CSS variables on `:root` in [src/styles.scss](src/styles.scss):

| Variable | Value | Use |
|---|---|---|
| `--cream` | `#FAFAF7` | Page background |
| `--ink` | `#1A1A18` | Primary text & dark sections |
| `--muted` | `#6B6B65` | Secondary text |
| `--design` | `#6B2D8B` | Design track (purple) |
| `--product` | `#1A6B3C` | Product track (green) |
| `--ai` | `#1A3F6B` | AI track (blue) |
| `--accent` | `#FF4D00` | Orange CTA |

Fonts: DM Serif Display (headings) + Poppins (body) via Google Fonts in [src/index.html](src/index.html). Font inlining is disabled in `angular.json` (`optimization.fonts.inline: false`) to avoid network timeouts during build.

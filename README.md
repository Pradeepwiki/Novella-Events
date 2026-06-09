# Motion — Portfolio Photographer (Replica)

A faithful replica of the **Portfolio Photographer** gallery page from
[motionin.design](https://www.motionin.design/gallery/portfolio-photographer),
rebuilt with Next.js (App Router) + React.

The replica reproduces the page's layout, typography, colour system, theme
behaviour, "More sections" grid, footer, the floating prompt card, and the
interactive photography reel (parade → drag / wheel / fling → click-to-expand).

---

## Quick start

```bash
cd motion-replica
npm install
npm run dev      # http://localhost:3000
```

### Build / run production

```bash
npm run build
npm start        # serves the production build on http://localhost:3000
```

### Requirements
- Node.js 18.18+ (developed on Node 20.10)
- npm 10+

---

## Tech stack

| Concern        | Choice                                              |
|----------------|-----------------------------------------------------|
| Framework      | Next.js 16 (App Router) — matches the original stack |
| UI library     | React 19                                            |
| Styling        | Plain CSS with the original's CSS custom-property design tokens |
| Fonts          | `next/font` — Geist Sans/Mono, Poppins, Playfair Display, Caveat Brush, Bodoni Moda |
| Animation      | Hand-written `requestAnimationFrame` + CSS transitions (no external animation lib) |
| Language       | TypeScript                                          |

> The original is a Next.js (Turbopack) app. The reel itself is shipped by the
> original as a **paid, closed-source** client chunk. This replica does **not**
> copy or redistribute that proprietary code — the reel here is an independent
> re-implementation written from the publicly observable behaviour. See
> `ASSUMPTIONS.md`.

---

## Folder structure

```
motion-replica/
├─ app/
│  ├─ globals.css        # design tokens + all component styles (reverse-engineered)
│  ├─ layout.tsx         # <html>, font variables, theme bootstrap, metadata/viewport
│  └─ page.tsx           # page assembly (PillNav → Hero → MoreSections → Footer)
├─ components/
│  ├─ MotionLogo.tsx     # brand mark (SVG)
│  ├─ PillNav.tsx        # fixed top pill nav + light/dark/system theme switch
│  ├─ Hero.tsx           # eyebrow, animated headline, sub-copy, CTAs, stats
│  ├─ PhotographerReel.tsx # the interactive reel (rAF physics, drag/wheel/fling, expand)
│  ├─ PromptCard.tsx     # floating bottom-right "Copy Prompt / Replay" panel
│  ├─ MoreSections.tsx   # "Explore the collection" 4-card video grid + reveal-on-scroll
│  └─ Footer.tsx         # 5-column footer + payment row
├─ next.config.mjs       # remote image hosts (picsum / unsplash)
├─ tsconfig.json
└─ package.json
```

Reverse-engineering artifacts (raw HTML, original JS chunks, original CSS) are
kept one level up in `../_reverse-engineering/` for reference.

---

## Component documentation

### `PillNav`
Fixed, centered, blurred pill navigation. Logo + Gallery/Price links + a
3-way theme radio group (Light / Dark / System) + a pulsing avatar placeholder.
Theme choice is persisted to `localStorage` and applied via the
`data-theme` attribute on `<html>`, mirroring the original runtime.

### `Hero`
- Eyebrow: `SELECTED WORK · 2014 — 2026`
- Headline: *"Every frame, every story."* rendered per-letter with a staggered
  rise-in entrance (`jx-letter`), italic accent on the second line.
- Sub-copy + whisper line.
- Footer row: primary "Book a session →" and ghost "View archive" buttons, plus
  a stats cluster (4.9 ★, 240+ commissioned shoots, "Featured in …").
- Hosts the `PhotographerReel` and the `PromptCard`.

### `PhotographerReel` (the centerpiece)
An independent re-implementation of the original's "reel that breaks formation".
- A continuous `position` float drives every card through a shared layout
  function; cards parade **left → right** on a patient auto-advance.
- Depth-of-field: off-centre cards shrink, dim and blur; the centre card is the
  hero.
- **Drag** to scrub, **wheel** to scrub, **fling** for momentum (exponential,
  zero-bounce damping, clamped), settles to the nearest slot.
- **Hover** pauses the auto-advance ("hover to feel it").
- **Click** a card to call it to centre stage and expand it full, with a
  blurred backdrop; click anywhere to close.
- Honours `prefers-reduced-motion` (no auto-advance).
- Exposes a `replay()` handle used by the prompt card.

### `PromptCard`
The floating bottom-right panel: title/subtitle, "More ↓" and "Replay" controls,
"Copy Prompt" (writes the section description to the clipboard) and a disabled
"Save to my library" button. Minimise collapses it to the corner stamp.
Uses the original's `invert-theme` token inversion.

### `MoreSections`
"Explore the collection" — a responsive 1→2→3→4-column grid of the four sibling
sections (Revolver, Riffle, Console, Aurora) with autoplaying looped video
previews, "New" badges, and a blur-up reveal-on-scroll via `IntersectionObserver`.

### `Footer`
Five-column footer (brand + Product / Categories / Company + subscribe card),
bottom bar with copyright and accepted-payment row.

---

## Design tokens (reverse-engineered)

Default theme is **dark** (matches the original `theme-color: #0a0a0a`).

| Token            | Dark        | Light       |
|------------------|-------------|-------------|
| `--bg`           | `#0a0a0a`   | `#fff`      |
| `--bg-subtle`    | `#141414`   | `#f9f9f9`   |
| `--line`         | `#1e1e1e`   | `#e0e0e0`   |
| `--text`         | `#fafafa`   | `#141615`   |
| `--text-muted`   | `#888`      | `#606767`   |
| `--text-faint`   | `#666`      | `#838383`   |
| `--ink` / invert | `#fafafa` / `#0a0a0a` | `#141615` / `#fff` |

Layout: `--maxw 2240px`, `--maxw-content 1200px`,
`--gutter clamp(24px,5vw,128px)`, radii `card 16px / base 8px / pill 100px`,
easing `cubic-bezier(.16,1,.3,1)`.

See `globals.css` for the complete set and `REPLICATION-REPORT.md` for the
full analysis.

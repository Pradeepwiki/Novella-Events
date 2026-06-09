# Replication Analysis Report

Target: `https://www.motionin.design/gallery/portfolio-photographer`

## Phase 1 — Reverse-engineering findings

### Technical stack (observed)
- **Framework:** Next.js (App Router) bundled with **Turbopack**. Confirmed via
  `/_next/static/chunks/*` assets, `self.__next_s` runtime pushes, RSC streaming
  markers (`<!--$?-->`, `B:0` / `S:0` template-swap runtime), and
  `BAILOUT_TO_CLIENT_SIDE_RENDERING` on the hero container.
- **Rendering:** The page shell, "More sections", and footer are server-rendered
  and streamed; the interactive reel is **client-only** (bails out to CSR) and is
  delivered in a separate, code-split client chunk.
- **Animation:** Hand-rolled `requestAnimationFrame` physics (the marketing copy
  for sibling sections explicitly mentions "critically-damped spring physics",
  "Catmull-Rom station splines", and "GSAP ScrollTrigger" elsewhere). No
  animation library is required for this page's reel.
- **Analytics:** Google Tag Manager (`G-YN0ET8FMJ0`).
- **Assets/CDN:** Cloudflare R2 (`pub-…r2.dev`) for thumbnails and sibling-section
  videos. Logos/favicon served from origin.
- **SEO:** Rich JSON-LD (Organization, WebSite, Product @ $229, BreadcrumbList),
  full OpenGraph/Twitter card set.

### Typography
- **Headings:** Poppins (`--font-heading`); display serif Playfair Display
  (`--font-display`) used for the hero headline.
- **Body/UI:** Geist Sans; **mono/eyebrow:** Geist Mono.
- Also preloaded: Caveat Brush, Bodoni Moda.
- Scale (from CSS): `.v2-h2 clamp(28px,3vw,48px)/1.05`, `.v2-eyebrow 12px` mono
  uppercase `.06em`, `.v2-display clamp(48px,7vw,96px)`, button `15px/500`.

### Colour system
Dark-first (default `theme-color #0a0a0a`). Full light/dark token tables captured
in `README.md`. Theme is switchable Light / Dark / System and stored client-side,
applied through `data-theme` on `<html>`.

### Layout structure
1. **Pill nav** — fixed, centered, `backdrop-blur(10px)`, 44px tall, logo +
   links + theme radio + avatar.
2. **Hero** — eyebrow, big headline ("Every frame, every story."), sub-copy,
   "Hover to feel it; click to see it full.", CTAs + stats, and the reel stage.
3. **Floating prompt card** — bottom-right, `z-999`, theme-inverted, Copy
   Prompt / Replay / Save, collapsible to a corner stamp.
4. **More sections** — `#more-sections`, eyebrow + "Explore the collection" +
   "Show all →", responsive 1→2→3→4 col grid of video cards with reveal-on-scroll.
5. **Footer** — 5-column grid + subscribe card + payment row.

### Interaction map (reel)
| Input            | Behaviour                                              |
|------------------|--------------------------------------------------------|
| idle             | patient auto-advance, cards drift left → right         |
| hover            | auto-advance pauses ("hover to feel it")               |
| drag             | direct 1:1 scrub of reel position                      |
| release (fling)  | momentum with strong exponential damping, no bounce, settles to nearest slot |
| wheel            | scrub position                                         |
| click card       | card is called to centre stage and expands full; backdrop blurs |
| click backdrop   | closes the expanded card                               |
| reduced motion   | auto-advance disabled                                  |

### Responsive behaviour
- Grid: 1 col → `≥640px` 2 → `≥900px` 3 → `≥1200px` 4 (matching the original
  media queries).
- Footer collapses to 2 columns `≤900px` with brand + subscribe spanning full width.
- Hero foot stacks vertically `≤720px`.
- Gutter & most type sizes are fluid `clamp()`-based, copied from the source.

## Phase 2 — Architecture
Component-per-section under `components/`, a single page assembly in
`app/page.tsx`, all design tokens + styles centralised in `app/globals.css`.
State is local React state + mutable refs for the rAF loop (no global store
needed). No data fetching — content is static.

## Phase 3 — Implementation notes
- Tokens, component class names (`v2-*`, `invert-*`), and the exact CSS for nav /
  cards / grid / reveal / footer were transcribed from the original stylesheets so
  those sections match closely.
- The reel is an **independent re-implementation** (see `ASSUMPTIONS.md`).

## Phase 4 — Verification
- `npm run build` — compiles, TypeScript passes, static pages prerender, no errors.
- Editor diagnostics — clean across all components.
- Dev server returns HTTP 200 and renders nav, reel, prompt card, more-sections
  and footer.
- Browser-level pixel diffing was **not** automated (no headless-browser/
  screenshot tooling in this environment); visual parity was matched against the
  captured tokens and DOM. See remaining-differences below.

## Remaining differences
1. **Reel images** — the original ships its own licensed photography in a paid,
   closed chunk. This replica uses stable placeholder photography (picsum) of the
   same portrait ratio. Swap the `SHOTS` array in `PhotographerReel.tsx` to use
   real assets.
2. **Reel physics constants** — re-implemented from observed behaviour, not lifted
   from the original's proprietary code, so spring/fling tuning may differ slightly.
3. **Hero exact composition** — the hero is client-rendered in the original, so
   precise pixel positions of stats/CTA relative to the reel were inferred from the
   rendered text + design tokens.
4. **Auth/analytics/commerce** — sign-in, GTM, Stripe checkout and the "Save to
   library" backend are out of scope (static links / disabled controls).
5. **Next.js version** — built on Next 16 (current secure release) rather than the
   original's pinned build; functionally equivalent for this page.

# Assumptions & scope notes

1. **Independent reel implementation.** The original ships the reel logic as a
   closed-source, code-split client chunk. The reel here is an **original
   re-implementation** built from the live rendered DOM I captured with a headless
   browser (Playwright): the real parade path (sampled control points), the real
   central-cluster card positions/sizes, the real image set, and the real
   typography/geometry. Physics tuning constants are my own, so spring/fling feel
   may differ slightly.

2. **Photography.** The reel uses the **same 32 free-license Unsplash photos** the
   live site hotlinks (extracted from the captured DOM), so the imagery matches.

3. **Default theme = light.** Verified against the live render (`#fafafa`
   background, `#0a0a0a` text). A Light/Dark/System switch is wired and persisted.

4. **Sibling-section videos** in "More sections" are referenced from the original's
   public Cloudflare R2 CDN (same URLs the live site uses). If those ever change or
   block hotlinking, replace them with local copies.

5. **Hero layout** was inferred. Because the hero is client-rendered in the
   original, exact pixel positions weren't in the served HTML; the composition was
   reconstructed from the rendered text content and the extracted design tokens.

6. **Out of scope:** authentication, Google Tag Manager, Stripe checkout, the
   "Save to my library" backend, and other gallery routes. These are present as
   static links or disabled controls.

7. **Framework version.** Built on the current secure Next.js 16 release rather
   than the original's pinned build (an older 15.x flagged by CVE-2025-66478).
   Functionally equivalent for this page.

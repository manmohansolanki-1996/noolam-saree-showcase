# NOOLAM — Kanchipuram Silk Saree Website

A premium, cinematic Indian luxury fashion e-commerce experience for **Women, Men and Kids** — heritage silk showroom storytelling, scroll-driven 3D motion, and a real shopping flow (cart, wishlist, search, filters, checkout handoff).

<p>
<img src="screenshots/01-hero.png" width="49%">
<img src="screenshots/02-six-moods.png" width="49%">
<img src="screenshots/03-try-the-look.png" width="49%">
<img src="screenshots/04-pick-a-silk.png" width="49%">
<img src="screenshots/05-the-rack.png" width="49%">
<img src="screenshots/06-rack-saree-detail.png" width="49%">
<img src="screenshots/07-rack-blouse-detail.png" width="49%">
<img src="screenshots/08-muse-film.png" width="49%">
<img src="screenshots/09-muse-reels.png" width="49%">
<img src="screenshots/10-bridal.png" width="49%">
</p>

Original design reference prompts: [PROMPTS.md](PROMPTS.md) · Process notes: [HOW-WE-MADE.md](HOW-WE-MADE.md)

---

## Tech stack

- **Next.js 16 (App Router) + TypeScript** — static-generated category, collection and product pages with per-route SEO metadata.
- **Tailwind CSS** — design tokens (palette, type scale, spacing) shared across all three categories.
- **Framer Motion** — carousels, drag interactions, quick-view modals, fan-card tilt.
- **GSAP + ScrollTrigger** — pinned cinematic hero scroll-scrub, scroll-scrubbed depth galleries, scroll-reveal entrances.
- **Three.js + React Three Fiber** — a real WebGL 3D scene for the homepage "Three Worlds" moment, with a CSS/image fallback for reduced-motion, narrow viewports, or no-WebGL.
- **Lenis** — smooth scrolling, tuned with a handheld-camera-feeling easing curve.
- **Zustand (+ persist)** — cart and wishlist state, stored in `localStorage` (no backend configured).
- **Lucide React** — icon set.

No unnecessary dependencies were added beyond this list.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Other scripts:

```bash
npm run build   # production build (static-generates every category/collection/product page)
npm start       # serve the production build
npm run lint    # ESLint
```

Type-check directly with `npx tsc --noEmit`.

## Project structure

```text
app/                      Routes (App Router)
  [category]/             women | men | kids landing pages
  [category]/collection/  filterable product listing
  [category]/product/[slug]/   product detail page
  wishlist/ checkout/ new-arrivals/ our-story/ policies/
components/
  global/                 Header, Footer, CartDrawer, SearchDialog, StoreHydrator, SmoothScrollProvider
  shared/                 CinematicHero, ArchCardGrid, StylingStudio, FanCardDiscovery, WardrobeRail,
                           QuickViewModal, MuseFilm, MuseReels, OccasionCarousel, ProductCard, ScrollReveal
  home/                   BrandHero, ThreeWorlds (+ the Three.js scene and its fallback), FeaturedProductTabs,
                           FamilyEdit, NewArrivals, BrandStory, CampaignFilm, StoreFeature
content/catalog.json      Single source of truth for all demo product/collection content
lib/catalog.ts            Shapes catalog.json into typed Product/Collection/Look data
lib/categoryConfig.ts     Per-category copy, nav, filters, hero/muse video paths
state/                    Zustand stores (cart, wishlist, search history, recently viewed, UI)
public/generated/         AI-generated product & editorial photography (one-time script, see below)
public/videos/            Licensed stock video for hero backgrounds and the Muse Film section
scripts/generate-images.mjs   Re-runnable image generation pipeline (requires a Gemini API key)
```

## Image generation

Product and editorial photography under `public/generated/` was produced by `scripts/generate-images.mjs`, which reads every image's description from `content/catalog.json` and calls the Gemini image-generation API. To regenerate or extend the catalogue:

1. Create `.env.local` with `GEMINI_API_KEY=your-key-here` (never commit this file — it's gitignored).
2. `node scripts/generate-images.mjs` — safe to re-run; it skips images that already exist. Pass `--force` to regenerate everything, or `--only=women,hero` to target one category/section.

## Video

`public/videos/` contains short, web-optimized clips used for the Women/Kids hero backgrounds and each category's Muse Film section, sourced under the Pexels License (free for commercial use, no attribution required). A sound toggle is shown only on clips that actually contain audio.

## Notes

This is a demo/showcase catalogue: product names, prices and availability are placeholder data for design purposes, clearly marked as such in the UI (e.g. the checkout flow does not process real payments). Replace `content/catalog.json` with real product data to go to production.

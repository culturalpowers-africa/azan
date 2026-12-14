# High-end elevation pass — v1.2.0 (14 Dec 2026)

## Scan verdict

The repo was a polished Vite SPA with 40 prerendered routes, a smoke suite,
nine CI workflows, and honest care copy — but it read as a prototype at luxury
eye level:

| Area | Finding |
|---|---|
| Imagery | All five photos were **watermarked Unsplash+ comps** (tiled across faces) and 3.9 MB total. Launch blocker per `PRODUCTION_ADVANCEMENT.md` P0 #4. |
| Typography | 7–11px micro-type on eyebrows, footer, brand and form labels — below comfortable reading size. |
| Iconography | Unicode glyphs (✧ ◔ ♧ ⌁) rendered inconsistently per platform — flagged emoji-like in the design-system anti-patterns. |
| Social/SEO | No favicon, no manifest, no JSON-LD; the injected OG image pointed to `/images/heritage-hero.jpg`, which is not a published file. |
| Fonts | CSS `@import` (render-blocking) and the production CSP in `nginx.conf`/`public/_headers` blocked Google Fonts entirely. |
| Header | Static, no blur/shadow state; brand mark was a glyph + spans. |
| Dependencies | Vite 6.4.3 carried a high-severity dev-server advisory. |

## What changed

- **Owned abstract brand art** replaces all watermarked photography:
  dawn savanna hero, gold-weave macro, night-dune dreamscape, sandstone
  light, ember field. No people, no invented ceremony, no text in-image.
  Total imagery: **3.9 MB → 0.64 MB**. See `docs/asset-register.md`.
- **Luxury type & gold system**: gold-foil gradient italics, foil buttons
  with a sheen sweep, hairline rules, film-grain overlay, warm shadows,
  thin gold scrollbar, and a readable type floor (labels ≥11px, body
  links ≥12.5px) with forced-colors/reduced-motion still respected.
- **SVG icon set**: one consistent 1.4–1.5px stroke line set (moon, heart,
  shield, compass, home, spark, sun, waves, diamond, circles, arrow)
  across the home feature cards and the 14-pathway catalogue.
- **Sticky glass header** with blur + gold hairline on scroll, rotating
  diamond brand mark, topbar with the real care promise, and a
  border-ringed theme toggle.
- **Concierge WhatsApp pill**: floating, safe-area aware, prefilled
  greeting — the conversion path is now always one tap away.
- **Hero**: assurance row (private/reflective · you choose what to share ·
  no guaranteed outcomes), meta strip (14 pathways · 40 pages), glass pills.
- **Footer**: four real navigation columns (Guidance / Explore / Company /
  Legal) using existing routes, plus a WhatsApp CTA.
- **Front door completeness**: SVG + PNG favicons, apple-touch-icon,
  `site.webmanifest`, 1200×630 `og-image.jpg`, `en-ZA` locale, and
  Organization/WebSite JSON-LD. Per-route prerendering now injects the
  bundled OG image.
- **Fonts**: preconnect + stylesheet `<link>` in `index.html`; CSP in
  `nginx.conf` and `public/_headers` now allows `fonts.googleapis.com`
  and `fonts.gstatic.com`.
- **Security hygiene**: Vite patched 6.4.3 → 6.4.6 (`npm audit` clean).
  Smoke tests now assert favicon, JSON-LD, concierge pill, and that every
  prerendered route references the bundled OG image.

All 40 routes, the WhatsApp handoff (+27 73 255 2543), theme persistence,
library search, service quick-view dialog, and reduced-motion behaviour
are unchanged and covered by `npm test`.

## Deliberately not done here

Per `PRODUCTION_ADVANCEMENT.md`, these need real inputs — not placeholders:
real booking/calendar, payments, practitioner photography with consent,
legal-operator details, and cultural-review governance. The abstract art
direction above is designed so commissioned photography can slot into the
same frames later without a redesign.

## Suggested next phase

1. Commission/license real brand photography (asset register process).
2. Real enquiry form endpoint (non-WhatsApp path) + consent records.
3. Lighthouse pass on the canonical domain; image `srcset`/WebP once
   final photography exists.
4. Dependabot majors (Vite 8, actions v7) in their own PRs.

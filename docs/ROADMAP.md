# Ancestral Path — Plan: add, change, polish, automate

**Version:** 1.3.0 · **Date:** 14 Dec 2026 · **Status:** this pass shipped items marked ✅

## Separate MUST-HAVE list (nothing here is optional fluff)

### P0 — Must have before public launch
- [x] ✅ No watermarked stock — owned, service-true imagery (see `docs/asset-register.md`)
- [x] ✅ 40 real routes with per-page title/description/canonical/social tags + distinct 404
- [x] ✅ WhatsApp conversion path on every page (header CTA, forms, floating concierge pill)
- [x] ✅ Mobile menu, skip link, focus management, visible focus, reduced-motion support
- [x] ✅ Auto dark/light from the phone/system setting, manual choice remembered
- [ ] Real practitioner photography + written consent/releases (register process) — *needs a shoot/licence decision*
- [ ] Legal operator, privacy contact, full privacy/terms review (SA POPIA) — *needs the real business details*
- [ ] Custom domain + `SITE_ORIGIN` set to it (Vercel or GitHub Pages) — *needs domain choice*
- [ ] Non-WhatsApp contact path (real enquiry endpoint + consent record) — *Stage 2 per PRODUCTION_ADVANCEMENT.md*

### P1 — Should have (trust + conversion)
- [x] ✅ Path finder (“where do I begin?”) → right service + prefilled WhatsApp
- [x] ✅ Private on-device dream journal (nothing leaves the phone unless shared)
- [x] ✅ Guidance catalogue category filters with counts + live announcements
- [x] ✅ Enquiry form: optional name + preferred contact time flow into the WhatsApp message
- [x] ✅ Service quick-view dialog wired on detail pages
- [ ] Real prices/durations/availability — only when the business confirms them (no invented figures)
- [ ] Booking/confirmation flow — *needs calendar + policies (Stage 2)*
- [ ] Testimonials — only real, consented ones

### P2 — Polish & delight
- [x] ✅ Subtle 3D tilt on cards (desktop fine-pointer only)
- [x] ✅ Advanced motion (v1.5.0): hero gold-dust particles, gold marquee, picture-led service cards with photo parallax/glare, magnetic CTAs, route transitions, counting hero stats, auto-compacting concierge pill
- [x] ✅ Hero parallax + drifting gold light, scroll-reveal, gold scroll-progress hairline
- [x] ✅ Gold-foil buttons, film grain, glass sticky header, SVG icon system
- [ ] Service-worker offline shell / install prompt (PWA completion)
- [ ] WebP responsive `srcset` once final photography exists
- [ ] Lighthouse budget enforced in CI against the production domain

## Desktop vs mobile (automation behaviour)

| Behaviour | Desktop (fine pointer) | Mobile / touch (coarse pointer) |
|---|---|---|
| 3D card tilt | ✅ pointermove tilt ≤6°, perspective | ❌ disabled; pressed/hover colour states only |
| Hero parallax | ✅ scroll-driven, rAF-throttled | ✅ subtle (≤36px) or off with reduced motion |
| Theme | follows OS; toggle overrides | follows phone dark/light setting automatically; toggle overrides |
| Touch targets | standard | ≥44px chips, pills, links, finder choices |
| Concierge pill | bottom-right | bottom-right, safe-area inset aware |
| Motion | reveals, sheen, drift | same but calmer; all off under `prefers-reduced-motion` |

## 3D / animation rules (kept honest, kept calm)
- Motion tokens only: 120ms / 180ms / 260ms, `cubic-bezier(.2,.8,.2,1)`; hero drift is ambient-only.
- Tilt max 6° with perspective; never on touch; never under reduced motion; never animates people/ceremony imagery.
- Route changes: title + focus + live announcement first, then the reveal.

## Automation already in place
- Prebuild: route manifest + sitemap + robots sync (`scripts/sync-routes.mjs`)
- Build: 40 prerendered documents + distinct 404 (`scripts/prepare-github-pages.mjs`)
- Tests: content validation, smoke suite (routes/meta/assets/features), bundle budgets, CodeQL, dependency review — 9 GitHub workflows
- Deploy: GitHub Pages (`.github/workflows/pages.yml`) **and** Vercel (`vercel.json`: immutable assets, security headers, CSP with Google Fonts)
- Themes/data: OS-level `prefers-color-scheme` listener; dream journal + theme in `localStorage` only

## Vercel setup steps
1. Project `azan` (Azan Team) connected to `culturalpowers-africa/azan`, framework Vite, build `npm run build`, output `dist` (matches `vercel.json`).
2. Production branch = `main`; feature branches get preview deployments automatically.
3. Add the real domain in Vercel, point DNS, then set env `SITE_ORIGIN=https://<domain>` and redeploy so canonicals/sitemap/robots match.
4. Keep GitHub Pages as-is or retire it once Vercel production is verified — not both as canonical.

## Next sprint suggestion (in order)
1. Domain + `SITE_ORIGIN` + Vercel production verification (this decides canonicals everywhere).
2. Real-photo commission under the asset register; swap file-for-file.
3. Enquiry endpoint (Stage 2) so WhatsApp is a choice, not the only door.
4. PWA offline shell + Lighthouse in CI.
5. Dependabot majors (Vite 8, actions v7) as standalone PRs.
## v1.9.0 — everything from the owner plan, built on the static platform
- [x] ✅ Six divisions public (`/divisions` + home band); all 14 services mapped to plan divisions
- [x] ✅ Own page per service (`/services/catalogue/<id>`): purpose, audience, includes, duration, price, practitioner, delivery, booking/cancellation, FAQs, consent — validated by `check:catalogue`
- [x] ✅ Culture Library structure live (`/culture`, searchable; `check:culture`); zero entries until sourced/reviewed
- [x] ✅ Learning hub (`/learn`), practitioner verification (`/practitioners`), structured booking enquiry (`/booking`), private space (`/account`), trust (`/trust`), operations overview (`/admin`)
- [x] ✅ Booking/cancellation/refund + POPIA sections on terms, privacy and pricing pages
- [x] ✅ Architecture + DB schema + API contract + admin manual blueprinted (`docs/ARCHITECTURE.md`, `architecture/`, `docs/ADMIN.md`)
- [ ] ⏳ Owner approvals still gate publication: prices, named practitioners + verified qualifications, delivery modes, booking terms
- [ ] ⏳ Server phases (accounts, payments, practitioner platform, admin panel): providers/credentials needed — see `docs/ARCHITECTURE.md`

## v1.10.0 — Supabase cloud, 499 pathways, pop-outs, 3D hero
- [x] ✅ Supabase project `azan` live: schema + RLS migration, auth configured (email, redirects)
- [x] ✅ 499 pathways in the database and on the site (14 signature + 485 problem×format pathways with pictures); `check:expanded` guards the matrix
- [x] ✅ Rich pop-out cards for every pathway (meaning, audience, includes, facts, booking CTA)
- [x] ✅ 48 cultural practice/problem guides seeded in Supabase
- [x] ✅ Cloud account in `/account`: sign-up/sign-in, private journal sync, bookings saved to Supabase
- [x] ✅ Real-time 3D hero (rotating sphere + orbit rings, pointer parallax, reduced-motion safe)
- [ ] ⏳ Set `VITE_SUPABASE_URL` + publishable key in Vercel (Production/Preview) and GitHub variables (Pages), then redeploy
- [ ] ⏳ Payments, email notifications, Turnstile, R2 media: providers still to connect (blueprinted)

## v1.11.0 — live Supabase reads, favourites, cloud bookings, Three.js hero
- [x] ✅ Pathway library + guides load live from Supabase when configured (bundled fallback unchanged)
- [x] ✅ Favourites: save any pathway (local + cloud sync via new `favourites` table), Favourites-only filter, account panel
- [x] ✅ Account loads your cloud booking enquiries; practitioner page shows live published count
- [x] ✅ Culture guides are pictured pop-outs with steps + reflection prompts
- [x] ✅ Real Three.js hero (CDN, deferred) over the canvas fallback; CSP fixed for jsDelivr + `*.supabase.co` in vercel.json/nginx/_headers
- [ ] ⏳ Owner: add the 2 GitHub repo variables for Pages; merge PR #23 when ready


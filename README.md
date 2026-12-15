# Ancestral Path / azan

This repository is the production site for Ancestral Path, maintained in `culturalpowers-africa/azan`. It is a dark heritage editorial platform for dream interpretation, relationship clarity, grounded protection practices, prosperity and purpose, ancestral connection, and reflective learning.

## Run locally

```bash
npm ci
npm run dev
```

The Vite development server runs on port 3000. The app is content-driven: hand-authored service pages live in `main.js`, while thirty additional editorial pages live under `content/pages/` as structured JSON files.

## Production verification

```bash
npm test
```

The test command synchronizes the route manifest, builds the production bundle, creates the GitHub Pages `404.html` fallback, starts a preview server, checks all 62 routes, verifies the WhatsApp CTA, and validates the five managed service image references.

## Production routes

The site exposes exactly 62 routes across the home experience, guidance and service pages, journal, resources, about, community, contact, legal, and service-support content. The complete machine-readable route contract is served at `/manus-routes.json`.

Key entry points include `/`, `/guidance`, `/divisions`, `/culture`, `/learn`, `/practitioners`, `/booking`, `/account`, `/trust`, `/dreams`, `/approach`, `/contact`, `/resources`, `/journal`, `/about`, `/community`, `/faq`, `/pricing`, `/privacy`, `/terms`, `/accessibility`, the five signature service pages and all fourteen catalogue service pages under `/services/`. Deeper pages cover dream preparation and follow-up, relationship communication and family boundaries, home grounding, prosperity for business, and ancestral lineage reflection. The guidance catalogue presents **499 pathways** — 14 signature services with full pages plus 485 problem/practice pathways with picture pop-out cards — backed by Supabase (`docs/SUPABASE.md`) with an on-device fallback, and cloud accounts for private journal sync and booking enquiries.

## Vercel (v1.3.0)

`vercel.json` configures Vite builds (`npm run build` → `dist`) with immutable
asset caching and the same security headers/CSP as nginx. Connect
`culturalpowers-africa/azan` in the Azan Team, set `SITE_ORIGIN` to the
production domain once chosen, and preview deployments are automatic per
branch. See `docs/ROADMAP.md` for the full plan and must-have list.

## GitHub Pages

The Pages workflow builds with `VITE_BASE_PATH=/azan/`, generates `dist/404.html` for direct nested-route loading, uploads the artifact, and deploys it with the official GitHub Pages actions. Once enabled for the repository, the site will be available at:

`https://culturalpowers-africa.github.io/azan/`

The same source works in Manus Preview because internal links normalize against `import.meta.env.BASE_URL`.

## Visual assets

Hero and service imagery is bundled under `images/` and imported through Vite, so the published GitHub Pages site does not depend on Manus-only `/manus-storage/` URLs. As of v1.2.0 the site ships owned abstract brand art (landscape, weave, night, stone, ember textures — no people) instead of the previous watermarked stock comps; see `docs/asset-register.md`. Replace with commissioned, rights-cleared brand photography under the register process before a commercial launch. The high-end design pass is documented in `docs/high-end-pass.md`.

## CI and release workflows

The repository contains nine workflows under `.github/workflows/`:

- `ci.yml` — build and smoke tests on pushes and pull requests.
- `release.yml` — tagged/manual production artifact builds.
- `pages.yml` — GitHub Pages build and deployment.
- `html-validation.yml` — required source, manifest, and build-file checks.
- `route-matrix.yml` — matrix verification for all 62 routes.
- `pr-and-production.yml` — full test-all gate on pull requests, then production deploy after merge to `main`.
- `dependency-review.yml` — pull-request dependency review.
- `codeql.yml` — scheduled and change-based JavaScript analysis.
- `link-check.yml` — full preview and conversion smoke suite.
- `performance.yml` — JavaScript and CSS bundle budgets.

All service pages route visitors to WhatsApp at `+27 73 255 2543`. Spiritual content is intentionally framed as reflective guidance and does not promise fixed outcomes or replace professional care.

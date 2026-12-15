# Azan architecture — current (v1.9.0) and target

Adopted from the AZAN platform plan §6. Rule from the plan: *avoid building
unnecessary infrastructure before business requirements are confirmed.* So
everything below is labelled honestly: **Implemented** (live), **Blueprint**
(documented, not connected), or **Blocked** (needs a provider/credential/approval).

## Current implementation (live)
| Layer | Today |
|---|---|
| Frontend | Vite 6 SPA, hand-authored pages + 30 JSON content pages, 62 prerendered routes (`public/manus-routes.json`) |
| Hosting | Vercel (production) + GitHub Pages; deploy only after a green PR merges |
| Private data | Dream journal (`azan-dreams`), enquiry history (`azan-enquiries`), consent preference (`azan-preferences`), theme (`azan-theme`) — all in the visitor's own browser, never uploaded |
| Enquiries/bookings | Structured WhatsApp enquiry (service, practitioner preference, delivery, date, time, time zone) to +27 73 255 2543 |
| Tests | `check:content`, `check:images`, `check:catalogue`, `check:culture`, smoke (62 routes), route matrix, CodeQL, audit, link/perf workflows |
| Monitoring | GitHub Actions status, Vercel deployment history/analytics; error tracking is Blueprint |

## Target architecture (plan §6) — status
| Layer | Recommended | Status |
|---|---|---|
| Frontend | Existing Vite → TypeScript, progressively modularised | 🔵 Blueprint: modularise route-by-route (catalogue/culture data first), never big-bang |
| Backend | TypeScript API | 🔵 Blueprint (`architecture/api-contract.md`) |
| Database | PostgreSQL | ✅ Live: Supabase project `azan` (499 services, 48 guides seeded; see `docs/SUPABASE.md`) |
| DB access | Drizzle ORM | ◐ Website uses PostgREST directly (RLS); Drizzle arrives with the TypeScript API |
| Authentication | Managed auth with MFA | ◐ Live-configured: Supabase email auth (confirm-email, redirect allow-list set); MFA enrolment per staff account in dashboard |
| Images/documents | Cloudflare R2 | 🔵 Blueprint: asset register + validation exist; move files when backend lands |
| Hosting | Vercel or Cloudflare | ✅ Implemented (Vercel) |
| Bot protection | Cloudflare Turnstile | 🔵 Blueprint: add to booking/contact forms with the API (env keys in `.env.example`) |
| Email | Transactional provider | 🔵 Blueprint: booking confirmations/reminders with Phase 3 |
| Payments | SA + international provider | ⛔ Blocked: needs merchant account; no payment UI until live |
| Monitoring | Error tracking, audit logs, uptime | 🔵 Blueprint: uptime via Vercel/GitHub today; Sentry-style tracking + audit table with API |

## Migration order (each step = one PR, tests green, owner merges)
1. ✅ v1.9.0 — complete 14-service pages, divisions, culture/learn/practitioner/booking/account/trust/admin surfaces on the static site
2. Phase 2 content — publish first culture entries (Southern Africa) only with sources + named reviewer; `check:culture` extends to entry validation
3. Read-only API + PostgreSQL for services & culture (site reads catalogue from API, falls back to bundled data)
4. Managed auth (MFA) + customer accounts (server-side journal sync, consent records)
5. Booking engine: practitioner availability, time zones, confirmations, reminders, cancellation/refund workflow
6. Payments (provider webhooks → receipts in account; finance reports in admin)
7. Learning files to R2; practitioner platform (verification workflow, availability, session management); admin panel

## Data protection (POPIA-aware)
- Minimum necessary personal information; purpose-limited use; consent recorded with bookings.
- Private-by-default: restricted cultural knowledge never enters publishable tables
  (`culture_entries.sensitivity = 'restricted'` stays out of the public API).
- Secrets only in deployment-provider env vars (see `.env.example`); never committed.

## v1.10.0 update (15 Dec 2026)
Supabase is now the live cloud backend for data + auth (see `docs/SUPABASE.md`):
499 pathways + 48 guides seeded, RLS on every table, booking enquiries and
private journal sync wired into the site (env-driven, on-device fallback).
Still blueprinted: dedicated TypeScript API, R2 media, Turnstile, email
notifications, payments. The hero 3D sphere is a lightweight canvas renderer
(no library weight) so phones stay fast.

## v1.11.0 update (15 Dec 2026)
- Site now reads services + guides live from Supabase (PostgREST, RLS) with bundled fallback.
- New `favourites` table (owner-only) syncs saved pathways; account page loads cloud bookings.
- Hero gains a real Three.js layer (CDN `three@0.152.2`, deferred) — rotating sphere, wireframe and torus knot with pointer parallax — over the existing lightweight canvas fallback. CSP updated in `vercel.json`, `nginx.conf`, `public/_headers` (`script-src` jsDelivr, `connect-src https://*.supabase.co`) — this also unblocks cloud calls on header-served deployments.
- Practitioner page shows a live published-profile count from Supabase.

## v1.12.0 addendum — operations built
- Role-protected `/admin` dashboard (Supabase `user_roles` + RLS): booking
  lifecycle management with double-booking guard, practitioner verification
  pipeline, 80-service availability control, support queue, review
  moderation, customer roles, finance (provider-blocked), audit trail.
- Practitioner space (in `/account`): applications → verification →
  assigned consultations, private session notes, customer summaries,
  availability windows.
- Customer dashboard: profile + separate marketing consent, cloud booking
  cancel/reschedule requests, consultation summaries, reviews, support /
  privacy / deletion requests.
- Auth hardening: proactive refresh (rotation-aware, single-flight), 401
  retry-once, real logout, recovery-link handling, expired-session UX.
- Journal privacy: explicit opt-in, stable `client_id` upserts, delete
  sync both ways, merge-on-load without duplicates.
- Booking accuracy: preferred date/time + IANA time zone persisted; agreed
  start stored as UTC `starts_at`; past-date validation; consent recorded.
- Catalogue honesty: 80 individually defined services (own pages, statuses)
  sit above the 499-pathway discovery matrix; doubles are labelled as
  pathways, not independent services.
- Still blocked on owner/provider: payments + prices, transactional email
  SMTP, SMS, analytics, legal review, storage buckets, error tracking.

# Azan API contract — blueprint (not yet implemented)

Target: TypeScript API backed by PostgreSQL (Drizzle), hosted alongside the
Vite frontend on Vercel/Cloudflare. Adopt phase-by-phase (see
`docs/ARCHITECTURE.md`). Until then the static site + WhatsApp enquiry is the
real channel — this contract must not be presented to visitors as live.

## Conventions
- Base: `/api/v1` · JSON · errors as `{ error: { code, message } }` with proper HTTP status.
- Public forms are protected by Cloudflare Turnstile + rate limiting.
- Customer/practitioner/admin routes require managed-auth sessions (MFA for staff/admin).
- `sensitivity = 'restricted'` culture entries never appear in any response.

## Public (read-only catalogue phase)
| Method & path | Purpose |
|---|---|
| `GET /services` | Published catalogue (the 14 services, with approved fields only) |
| `GET /services/:slug` | One service page: purpose, audience, includes, duration, practitioner, delivery, booking terms, FAQs |
| `GET /culture?region=&people=&language=&subject=&q=` | Searchable cultural library (published, sourced, reviewed entries only) |
| `GET /culture/:slug` | Entry with sources, reviewer, reviewed date, corrections history |
| `GET /learning` / `GET /events` | Published courses, workshops, interviews, gatherings |

## Customer (Phase 3 — managed auth, MFA optional for customers, required for staff)
| Method & path | Purpose |
|---|---|
| `GET /me` | Profile, consent records, settings |
| `PUT /me/consents` | Grant/withdraw purpose-specific consent (POPIA) |
| `POST /bookings` | Create booking enquiry → `confirmed` only after practitioner + price agreement |
| `GET /bookings` / `GET /bookings/:id` | Booking history + session instructions |
| `POST /bookings/:id/cancel` | Cancellation under the agreed terms; refund via payment provider |
| `GET /payments` / `GET /payments/:id/receipt` | Receipts (files in Cloudflare R2) |
| `GET/PUT /journal` | Private journal sync (only after explicit consent) |

## Practitioner (Phase 4)
`GET /practitioner/profile`, `PUT /practitioner/availability`, `GET /practitioner/sessions`, `POST /practitioner/sessions/:id/complete`.
Profiles are publishable only when `verification_status = verified` and consent to publish is recorded.

## Admin (Phase 3+ — staff only, MFA required, every action audit-logged)
CRUD for services, practitioners (verification workflow), bookings, payments/refunds,
culture entries (source + reviewer required), learning items, media assets (R2);
`GET /admin/reports/finance` for revenue/refund reporting.

## Webhooks & notifications (with providers attached)
- Payment provider webhook → verify signature → mark payment/receipt → booking timeline.
- Transactional email: booking confirmation, reminders (time-zone aware), cancellation/refund notices.
- Calendar invite sync (optional provider) for confirmed online sessions.

## Environment variables
See `.env.example`. Secrets live only in the deployment provider — never in the repo.

# Supabase — Azan cloud backend (live)

Connected 15 Dec 2026. Organisation **AZAN**, project **azan** (EU-West-1),
project URL `https://hkxrxmtqrlgscqphrrav.supabase.co`. The database password
and `service_role` secret key are never used by the website and must never be
shared or committed.

## What lives in Supabase
| Table | Contents | Who can read |
|---|---|---|
| `services` | **499 published pathways** (14 signature + 481 problem×format + 4 specialist) | Public (published only) |
| `guides` | **48 cultural practice/problem guides** (24 practices + 24 problems) | Public (published, non-restricted) |
| `culture_entries` | Scholarly culture entries — **0 by design** until sourced + reviewed | Public except `restricted` |
| `practitioners` | 1 record — verification pending, **no name/qualifications published** | Public only when `published` |
| `learning_items` | 6 learning items (articles published; courses in development) | Public published |
| `profiles` / `consents` | Account profile + POPIA consent records | Owner only (RLS) |
| `journal_entries` | Private cloud dream journal | Owner only (RLS) |
| `bookings` | Booking enquiries (status starts at `enquiry`) | Insert by anyone; read/update owner only |
| `favourites` | Saved pathways per account (added v1.11) | Owner only (RLS) |
| `payments` | Empty — no provider connected, no payment UI anywhere | Service role only |
| `media_assets`, `audit_log` | Asset register + future audit trail | Service role / public register |

**Row Level Security is enabled on every table.** The website only ever uses
the **publishable/anon key** — safe in browsers *because* RLS protects the data.
Never put the `service_role` secret key in the repo, in chat, or in frontend env vars.

## Schema & seeding
- Migration `azan_platform_schema` created the tables + RLS policies (15 Dec 2026).
- Core 14 services + 4 specialist pathways were seeded explicitly; the other
  481 rows were generated in SQL from the same 37 problems × 13 formats matrix
  that the frontend mirrors in `main.js` (`EXPANDED_PROBLEMS`, `EXPANDED_FORMATS`,
  `expandedExtras`) and validates with `npm run check:expanded`.
- Verified after seeding: `services_total = 499`, all published; `guides = 48`.
- `architecture/schema.sql` in the repo is the blueprint; the Supabase migration
  above is the live source of truth (v1.10 addendum appended there).

## Auth (email accounts)
- Email sign-up/sign-in enabled (confirmation email required), JWT 1h, refresh rotation on.
- Site URL: `https://azan-blue.vercel.app`; redirect allow-list: production,
  GitHub Pages, `http://localhost:3000`, Vercel preview subdomains.
- Staff MFA: enable per-user in the dashboard when admin accounts are created
  (Auth → MFA). The website account page handles sign-up, sign-in, sign-out,
  journal sync (`journal_entries`) and booking enquiries (`bookings`).

## Frontend configuration (per deployment, never committed)
```
VITE_SUPABASE_URL=https://hkxrxmtqrlgscqphrrav.supabase.co
VITE_SUPABASE_ANON_KEY=<publishable key from Supabase dashboard → Settings → API>
```
- Vercel: set both as project environment variables (Production + Preview).
- GitHub Pages: the workflow already reads repository *variables*
  (`vars.VITE_SUPABASE_URL`, `vars.VITE_SUPABASE_ANON_KEY`). Add both in
  GitHub → Settings → Secrets and variables → Actions → Variables (repo admin
  click — the Arena GitHub token cannot set them). Until then Pages runs in
  on-device fallback; Vercel (already configured) has full cloud sync.
- Without them the site still works fully on-device (journal, enquiries via
  WhatsApp) — cloud sync simply stays off. CI tests run in this fallback mode.

## POPIA & privacy notes
- Cloud journal/bookings are owner-only via RLS; guests can only *send* a
  booking enquiry (`status = 'enquiry'`), never read anyone's data.
- Deleting an account in the Supabase dashboard cascades to profile, journal
  and consents. Booking rows keep `customer_id` null on delete.
- Region is EU-West-1 (closest Supabase region to South Africa). Revisit when
  volumes grow; document any change in the privacy note first.

## Live site reads (v1.11)
- The Guidance pathway library loads published `services` rows live from
  Supabase when env keys are configured (bundled matrix stays as fallback).
- Culture guides load from `guides` (with steps/prompts) into pop-outs.
- CSP in `vercel.json` / `nginx.conf` / `public/_headers` allows
  `connect-src https://*.supabase.co` and the Three.js CDN script
  (`cdn.jsdelivr.net`); without this, browsers block the cloud calls.

## v1.12.0 operations layer (live)
Migration `v112_operations_roles_and_services` (also version-controlled at
`supabase/migrations/20261215_v112_operations.sql`) added:

- `user_roles` — staff roles: customer, practitioner, support,
  content_editor, booking_admin, finance_admin, practitioner_manager,
  business_manager, super_admin. `handle_new_user` trigger creates the
  profile + `customer` role automatically on sign-up. RLS + `has_any_role()`
  gate every admin table. **Make yourself admin:** create your account on
  /account (confirm email), then either run in the SQL editor
  `update public.user_roles set role='super_admin' where user_id =
  (select id from auth.users where email='YOU');` or have an existing
  super/business admin change it in `/admin`. Never grant roles client-side.
- Booking lifecycle: `enquiry → pending → awaiting_confirmation → confirmed →
  rescheduled/cancel_requested → completed/cancelled/no_show/refund_pending/
  refunded`. Enquiries are never confirmed bookings. `preferred_date`,
  `preferred_time`, `practitioner_preference`, `consent_granted` persist the
  customer's exact ask (with time zone); `starts_at` holds the agreed start.
  A partial unique index blocks double-confirming one practitioner at one
  start time, and a trigger stops customers/practitioners editing fields
  they may not (assignment, price, ownership).
- Journal: `client_id` + unique (user_id, client_id) upsert — re-syncs never
  duplicate; deleting on-device deletes the cloud copy. Cloud sync is
  **opt-in** (`azan-journal-cloud-consent`, off by default).
- `support_requests` (support/feedback/complaint/privacy/deletion/
  safeguarding), `reviews` (pending → moderated), `session_notes` (private,
  practitioner/admin only), `consultation_summaries` (customer-visible),
  `practitioner_availability`, payments compensation/fee/receipt columns,
  `audit_log` policies (actors insert own; admins read).
- `services.record_type` distinguishes the **80 defined services** from the
  499-pathway discovery layer; `availability_status`, `catalogue_group`,
  preparation/receives/limitations/faqs/method/consent/follow-up fields.
- Auth: refresh-token rotation on; frontend refreshes before expiry, retries
  once on 401, calls `/auth/v1/logout` on sign-out, handles recovery links.
  Redirect allow-list includes `https://azan.co.za/**` (add the domain in
  Vercel when connected).

## v1.13 additions (15 Dec 2026)
- **Storage:** private bucket `practitioner-documents` (owner-folder RLS;
  read/update/delete also for `super_admin`/`practitioner_manager` via
  `has_any_role(array[...])`). Practitioner applications may upload ≤5 files
  (PDF/JPG/PNG, ≤10 MB) before submit; paths land in
  `practitioners.document_paths jsonb`.
- **`culture_entries`:** added `sources text[]`, `corrections jsonb`,
  `review_status` (`educational_overview` | `community_reviewed`); 8 Tier-1
  sourced overviews seeded 2026-12-15 (governance: `docs/CULTURE-LIBRARY.md`).
- **`learning_items`:** 12 rows (7 published articles; new articles power the
  `/learn` live library grid).
- **Finance view:** admin shows records, gross/compensation/fee totals and
  counts by status (zeros until a provider connects).
- **Evidence/runbooks:** `docs/SECURITY-REVIEW.md`, `docs/RUNBOOKS.md`,
  `docs/COMMUNICATION-TEMPLATES.md`, `docs/PRACTITIONER-AGREEMENT.md` (draft),
  `docs/PRACTITIONER-TRAINING.md`, `docs/CONTENT-CALENDAR.md`.

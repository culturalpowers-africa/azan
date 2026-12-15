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

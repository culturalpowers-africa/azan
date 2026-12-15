# Azan administration & operations manual

Who does what, where — until the Phase 3+ admin panel exists, GitHub +
WhatsApp + Vercel are the admin office. The rule for everything: **build on a
pull request, tests must pass, the owner merges, deployment follows merge.
Never deploy straight from a feature branch.**

## Daily: enquiries & bookings (WhatsApp +27 73 255 2543)
1. Reply to booking enquiries with: fit check → practitioner → delivery
   (online/in-person) → date/time + time zone → **price** → cancellation terms.
2. Nothing is "booked" or charged until those are agreed in writing on the thread.
3. Send a confirmation + session instructions; a reminder nearer the time.
4. Reschedule/cancel on the same thread, as early as the visitor can.
5. Keep personal details minimal (POPIA-aware): no medical/legal/financial records.

Visitors also see their prepared enquiries under *Your private space* (`/account`)
— that list lives only in their browser; WhatsApp remains the record.

## Weekly: content updates (GitHub)
```bash
git checkout arena/8ad629d6-azan   # the working branch
# edit content/pages/*.json  OR  services/culture data in main.js  OR  images/
npm run check:content && npm run check:images && npm run check:catalogue && npm run check:culture
npm test                          # builds + smoke-tests every route
git commit && git push            # open/update the PR — tests run in GitHub too
```
- Merge only when **all** checks are green (owner or agent, per instruction).
- New/changed pictures: record them in `docs/asset-register.md` first
  (owned/licensed + culturally meaningful, derived from the service copy).
- New routes: add to `scripts/sync-routes.mjs` metadata, `routeMeta` in
  `main.js`, and the route-matrix workflow list — the build fails if they drift.
- Prices, practitioner names/qualifications, delivery modes, booking terms:
  publish **only** when owner-approved and verified (see
  `docs/SERVICE-CATALOGUE.md` checklist). No invented credentials, ever.

## Phase 2 publishing checklist (culture entries)
An entry goes live only when ALL are true: sources listed · named contributor ·
named cultural reviewer · review date · sensitivity checked (sacred/restricted
stays private) · permission for community-owned material · corrections process
agreed. Southern Africa first; then East; then expansion.

## Practitioner verification checklist (Phase 4)
Identity checked · stated qualifications/experience verified against evidence ·
services/languages they can honestly offer confirmed · boundaries & safety
standards agreed in writing · consent to publish name/photo recorded ·
profile status updated (`verification_pending → verified_unpublished → published`).

## Incidents & rollback
- Bad deploy: redeploy the previous good commit on `main` (Vercel: promote the
  previous READY deployment; Pages: revert the merge commit in a new PR).
- Failed checks after merge: fix forward with a new PR — never force-push `main`.
- Content concern/correction: fix + note the corrections history; thank the reporter.

## Reports (monthly, manual until payments exist)
- Vercel Analytics: visits, top pages, countries/devices.
- GitHub: PR/merge history, Actions pass rate, Dependabot advisories.
- WhatsApp: enquiry → confirmed-booking counts (keep counts only, no personal detail lists).
- Finance (once payments launch): provider dashboard + receipts; reconcile with
  the admin finance report; refunds recorded against booking ids.

## Secrets & access
GitHub secrets (e.g. future `VERCEL_TOKEN`), Vercel env vars, and provider keys
live only in those providers — never in chat, commits, or the repo
(`.env.example` documents names only).

## Supabase dashboard (cloud data & accounts)
- Project: **azan** (org AZAN, EU-West-1). Tables/policies/auth: `docs/SUPABASE.md`.
- Weekly: Auth → Users (support sign-in issues), Table Editor → `bookings`
  (new `enquiry` rows to answer on WhatsApp), `journal_entries` counts only.
- **Never** copy the `service_role` secret key into the repo, chat, or any
  frontend env var. The website uses the publishable key + Row Level Security.
- Frontend env (Vercel project env vars; GitHub repo *variables* for Pages):
  `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` (publishable). Redeploy after changing.
- POPIA requests: delete the user in Auth → Users (cascades profile/journal/consents).
- Sanity check (SQL editor): `select count(*) from services where status='published';` → 499.

## Support standards (v1.13)
- Acknowledge every support request within **1 business day** (template §7 in `docs/COMMUNICATION-TEMPLATES.md`).
- **Safeguarding:** same-day escalation to the owner; safety first, always.
- **Complaints:** acknowledge → investigate → outcome in writing → close. Log in-system actions (they hit the audit log automatically).
- **Privacy/deletion requests:** owner fulfilment per `docs/RUNBOOKS.md` §6; confirm completion to the requester in writing.
- Never paste session content into support replies beyond logistics; summaries live in the customer's account.
- Tone: plain and warm, no promises (template rules in `docs/COMMUNICATION-TEMPLATES.md`).
- Finance: monthly reconciliation per `docs/RUNBOOKS.md` §2 once the provider connects.

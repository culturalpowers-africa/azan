# AZAN runbooks — monitoring, backups, reconciliation, incidents

Owner-operated routines. Frequency in brackets. Tick off in the same place
you keep ops notes; optimisation is boring on purpose.

## 1. Weekly monitoring (every Monday, ~20 min)
- [ ] GitHub PR #23/main checks: latest runs green; failures triaged same day.
- [ ] Vercel: latest production deployment READY; no failed builds.
- [ ] Supabase: project health OK; check logs for auth errors / 5xx spikes.
- [ ] Admin dashboard queues: support requests unanswered > 1 business day?
      Practitioner applications waiting > 3 days? Reviews awaiting moderation?
- [ ] Bookings: enquiries stuck in `enquiry`/`pending` > 2 business days?
      Follow up or close politely.
- [ ] Culture corrections inbox (WhatsApp): log + apply (site array + DB).

## 2. Monthly finance reconciliation (once payments are live)
1. Export `payments` (admin finance view / SQL) for the month.
2. Download provider settlement report; match by provider reference +
   `receipt_number`; totals must equal (gross, fees, compensation).
3. Investigate: status `refund_pending` older than provider SLA; rows in
   AZAN but not provider (or vice versa); compensation mismatches.
4. Record: date, mismatches found/fixed, initials — in the ops log and an
   `audit_log`-visible note via admin actions where possible.
5. Hand the reconciled totals to the accountant (owner-appointed).

Until the provider connects this runbook is dormant — the admin finance panel
will honestly show zero records.

## 3. Quarterly access + content review
- [ ] `user_roles` audit: every row still justified? Remove leavers same day.
- [ ] Practitioner verification due dates (`verification_due_at`) acted on.
- [ ] Culture Tier-2 appointments progressed; corrections applied?
- [ ] Service statuses reviewed (coming soon / in development still honest?).
- [ ] Auth config re-check against `docs/SECURITY-REVIEW.md` queries.

## 4. Backup verification + restore drill (quarterly)
1. Dashboard → Database → Backups: record plan level (daily/PITR window).
2. Restore drill: restore latest backup into a **throwaway** branch/project
   (never over production). Verify smoke counts: 80 defined services,
   48 guides, 12 learning items, 8 culture entries, 0 unexpected data loss.
3. Record date/outcome; delete the throwaway. A drill that was never run is
   a backup that may not exist — this item closes only when recorded.

## 5. Incident response
**Suspected breach / compromised account**
1. Suspend affected `user_roles` rows; force password reset comms.
2. Rotate API keys (Dashboard → Settings → API) and update Vercel env vars.
3. Preserve logs; engage legal immediately (POPIA notification duties and
   timelines are legal advice, not website copy).
4. Notify affected users factually via templates (Section: incident notice —
   draft with counsel before use).

**Bad deploy**
1. Vercel → Deployments → previous production build → Promote (instant).
2. `git revert` the offending commit on the feature branch; fix forward
   through PR gates. Never hot-fix production from a laptop-only change.

**Practitioner-caused incident**
1. Suspend assignments/profile in admin (status change is audit-logged).
2. Preserve session notes/summaries; contact affected clients personally.
3. Follow `docs/PRACTITIONER-AGREEMENT.md` §8 process after legal review.

## 6. Account deletion fulfilment (owner + service role)
1. Request arrives (dashboard flag / support `privacy` kind / WhatsApp).
2. Verify identity from the account email; export nothing by default.
3. Delete rows in dependency order (storage objects → journal, favourites,
   reviews, support, bookings anonymised where finance law requires retention,
   consents) then the Auth user via service-role admin API.
4. Confirm to the user in writing what was deleted and what (if anything)
   lawfully remains (e.g. transaction records). Log completion date.

## 7. Key rotation (quarterly or on suspicion)
Publishable key is public-by-design (RLS-protected) — rotate only on misuse
evidence. Secret/service-role key: rotate immediately on any suspected leak;
update only server-side stores (never the repo, never chat).

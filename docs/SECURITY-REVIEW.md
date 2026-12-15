# AZAN security review — evidence snapshot

**Date:** 15 Dec 2026 · **Scope:** live Supabase project `azan`
(`hkxrxmtqrlgscqphrrav`), auth configuration, storage, CI gates.
**Method:** read-only inspection queries + auth-config read; no penetration
testing performed by this review. An independent penetration test remains an
owner-commissioned item (see gaps).

## Verified live (15 Dec 2026)

| Control | Evidence |
|---|---|
| Row Level Security on every public table | 20 of 20 tables have RLS enabled |
| Policy coverage | 49 RLS policies in `public` schema |
| Storage privacy | 1 bucket (`practitioner-documents`), **0 public buckets**; owner-folder policies (owner or practitioner-manager/super-admin roles only) |
| Customer isolation | Journal, bookings, favourites, consents, notes, summaries are owner-scoped by policy; finance and session-notes behind separate role gates |
| Session renewal | Refresh-token rotation **enabled**; access tokens 1 hour; client uses single-flight refresh + one 401-retry |
| Sign-out | Server-side logout endpoint called on sign-out |
| Email confirmation | Required before sign-in (`mailer_autoconfirm = false`); unverified-email sign-ins blocked |
| Email-change security | Secure email change enabled (both addresses confirm) |
| Anonymous users | Disabled |
| MFA | TOTP enrolment + verification available to all users |
| Redirect allow-list | Production domain, `azan.co.za`, GitHub Pages, localhost, Vercel previews, Arena previews — nothing else |
| Double-booking | Partial unique index on confirmed practitioner+start + trigger guard |
| Audit trail | Admin actions written to `audit_log` by the dashboard |
| CI gates | Content/catalogue/culture/images/expanded validators + build + smoke over all routes on every PR |
| Bundle/content budgets | JS < 300 kB, CSS < 150 kB enforced in workflows |

## Client-key safety
Only the **publishable** key ships to browsers (safe with RLS). The secret/
service-role key must never appear in client code, the repo, or chat — it is
used only server-side by the owner (e.g. account-deletion fulfilment).

## Gaps and owner actions (ranked)

1. **Password policy is the platform default minimum (6 characters).**
   Raise to 10+ with complexity in Dashboard → Authentication → Policies.
   (Not settable via the connector API used here.)
2. **CAPTCHA is disabled.** Enable hCaptcha/turnstile when signup abuse or
   spam enquiries appear; harmless to enable early.
3. **Backups/PITR unverified.** Confirm the plan's backup level in
   Dashboard → Database → Backups, then run the restore drill in
   `docs/RUNBOOKS.md`. Postgres-level backups exist by plan; PITR depends on
   plan tier.
4. **No independent penetration test yet.** Commission one before marketing
   spend scales; scope: auth flows, RLS matrix, storage, admin roles, booking
   lifecycle, file upload path.
5. **Custom domain ownership unverified** (`azan.co.za` is allow-listed but
   DNS/ownership confirmation is an owner task).
6. **Transactional email** still sends from the platform default sender;
   move to a branded SMTP provider when chosen (templates ready in
   `docs/COMMUNICATION-TEMPLATES.md`).

## Re-verify (copy-paste)

```sql
-- RLS coverage
select count(*) filter (where c.relrowsecurity) as rls_on, count(*) as tables
from pg_class c join pg_namespace n on n.oid = c.relnamespace
where n.nspname = 'public' and c.relkind = 'r';
-- Policies per table
select tablename, count(*) from pg_policies where schemaname = 'public'
group by tablename order by tablename;
-- Buckets
select id, public from storage.buckets;
-- Defined catalogue integrity
select count(*) from public.services where record_type = 'defined_service';
```

Re-run after every migration; attach results to the PR when schema changes.

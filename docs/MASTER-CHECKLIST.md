# AZAN — Master implementation checklist (v1.12.0 status)

Honest status of the 90-item business checklist. Legend:
**Done** = implemented and verified in code/database · **Partial** = system
exists, owner action still required · **Blocked** = needs an owner decision,
credential, provider or professional the website cannot invent.

## 1. Services and offerings
- [x] Consolidate the 14 existing service pathways into defined offerings
- [x] Approve the final service catalogue — **80 individually defined services** (14 signature + 66), 8 per group across 10 categories, each with its own page
- [x] Complete every service description (purpose, audience, summary)
- [x] Define what each consultation includes
- [x] Define service exclusions and limitations (per-service boundaries)
- [x] Create service-specific FAQs
- [x] Document practitioner requirements per service
- [x] Define preparation and follow-up procedures (per service)
- [x] Statuses per service: available (enquiry open) / coming soon / in development — never presented as confirmed services before they are

## 2. Practitioners
- [x] Create practitioner profiles (schema, public only when published + consent)
- [x] Build identity and experience verification workflow (admin review queue, verification notes, qualifications flag) — *Partial: owner performs the actual checks*
- [x] Create practitioner applications (signed-in application form → `verification_pending`)
- [x] Create practitioner approval workflow (verified_unpublished → published / suspended, with audit log)
- [x] Build practitioner dashboard (assigned consultations, status updates)
- [x] Build availability management (`practitioner_availability` windows)
- [ ] Create practitioner agreements — *Partial: code of conduct published; signed agreements are an owner/HR step*
- [x] Create practitioner code of conduct (application consent + trust standards)

## 3. Customers
- [x] Customer registration and login (Supabase email auth, confirmation required)
- [ ] Email and phone verification — *Email: Done (confirmation flow). Phone: Blocked (no SMS provider configured)*
- [x] Customer dashboard (profile, bookings, summaries, support, reviews, practitioner space)
- [x] Booking history (cloud + on-device)
- [x] Customer consent records (`consents` table: booking, marketing separate)
- [x] Customer support requests (support queue)
- [x] Account privacy and deletion procedures — *Partial: deletion request flow + flag; final auth-account deletion is executed by the owner (service role) and confirmed*

## 4. Bookings and consultations
- [x] Appointment calendar (availability windows + admin scheduling)
- [x] Practitioner selection (published practitioners in the booking form; "no preference" assigns best fit)
- [x] Online appointment support (delivery preference captured end-to-end)
- [x] In-person appointment support (preference captured; arranged and confirmed in writing)
- [x] Booking confirmation workflow (enquiry → admin confirms practitioner/time/price/terms)
- [x] Rescheduling and cancellation (customer requests from account; admin confirms)
- [x] Double-booking prevention (database unique index on confirmed practitioner+start, plus admin pre-check)
- [x] Consultation completion workflow (status lifecycle incl. completed/no-show)
- [x] Follow-up management (customer-visible summaries + follow-up dates; private practitioner notes kept separate)

## 5. Payments and finance
- [ ] Payment integration — *Blocked: South African provider account + approved prices required; schema (`payments`, snapshots, compensation/fee fields) is ready*
- [ ] Payment confirmations — *Blocked with provider*
- [ ] Receipts and invoices — *Blocked with provider (receipt_number field ready)*
- [ ] Refund processing — *Blocked with provider (refund_pending/refunded statuses ready)*
- [x] Transaction records (schema + finance-gated admin view; empty until provider connects)
- [x] Practitioner compensation records (schema: compensation + platform fee per payment)
- [ ] Financial reporting — *Partial: admin counts today; monthly reports need real transactions*
- [ ] Accounting and reconciliation procedures — *Blocked: owner accountant + provider statements*

## 6. Administration
- [x] Central admin dashboard (protected, role-gated page at `/admin`)
- [x] Service management (availability status per defined service)
- [x] Practitioner management (verification, publish consent, suspension)
- [x] Booking management (status lifecycle, assignment, exact start + time zone)
- [x] Customer support management (support queue with kinds incl. complaints/privacy/safeguarding)
- [x] Payment management (finance-gated view; empty until provider connects)
- [x] Review moderation (pending → approved/rejected; publishes only with permission)
- [x] Complaints management (support queue `complaint` kind + escalation in ADMIN.md)
- [x] Role-based permissions (9 roles; finance/notes/security separately gated)
- [x] Audit logs (admin actions recorded to `audit_log`)

## 7. Trust and compliance
- [x] Terms and conditions (incl. cloud accounts, booking lifecycle)
- [x] Privacy policy (POPIA-aware; cloud journal opt-in, retention, rights)
- [x] Practitioner code of conduct
- [x] Customer consent policy (per-service consent + separate marketing opt-in)
- [x] Cancellation and refund policy (agreed in writing before any payment; refund terms activate with provider)
- [x] Confidentiality policy (RLS owner-only data; private notes separated)
- [x] Safeguarding policy (standards + safeguarding request kind + safety flag on session notes)
- [x] Complaints procedure (queue + acknowledgement standard in ADMIN.md)
- [x] Marketing and testimonial permissions (opt-in marketing; reviews publish only after moderation/permission)
- [ ] Legal and regulatory review — *Blocked: owner legal advice (CPA, ECTA, POPIA responsible party, tax)*

## 8. Website and marketing
- [x] About AZAN page
- [x] Complete service pages (80 defined services, own page each)
- [x] Practitioner directory (system live; profiles publish only after verification + consent)
- [x] How it works (booking page steps + approach page)
- [x] FAQs and support (per-service FAQs + support forms)
- [x] Contact page (WhatsApp + private support form)
- [x] SEO and sitemap (128 prerendered routes, metadata, sitemap/robots)
- [x] Social media integration (Open Graph/Twitter cards, share image)
- [ ] Content calendar — *Partial: publishable topic list in docs; operating calendar is an owner routine*
- [ ] Analytics and enquiry tracking — *Blocked: owner analytics property + consent configuration*

## 9. Technology and security
- [x] Backend API (Supabase PostgREST + Auth; documented contract)
- [x] Structured database (version-controlled migrations in `supabase/migrations/` + `architecture/schema.sql`)
- [x] Authentication and permissions (refresh-token rotation, logout endpoint, role RLS)
- [ ] Secure file storage — *Partial: media registry + repo assets; Supabase Storage buckets not yet enabled*
- [ ] Email notifications — *Partial: Supabase Auth emails (confirm/reset) live; transactional templates need SMTP/provider decision*
- [x] WhatsApp workflow (concierge + structured booking enquiries)
- [ ] Monitoring and error tracking — *Partial: Vercel/GitHub status; application error tracking not yet connected*
- [ ] Security testing — *Partial: RLS/CSP/audits in CI; independent penetration test not done*
- [ ] Automated backups — *Partial: Supabase managed backups by plan; verify plan/PITR in dashboard*
- [ ] Disaster recovery testing — *Blocked: schedule a restore drill once backups confirmed*

## 10. Launch and operations
- [x] Business operating procedures (docs/ADMIN.md)
- [x] Staff onboarding (roles + bootstrap in docs/SUPABASE.md)
- [ ] Practitioner training — *Partial: standards published; training delivery is an owner programme*
- [ ] Customer support training — *Partial: queue + standards in place*
- [x] Staging environment (Vercel preview deployments per PR)
- [x] End-to-end testing (build + smoke over all 128 routes in CI)
- [x] Mobile testing (responsive system; verified layouts at phone widths)
- [x] Launch checklist (this document + PR gates)
- [ ] Post-launch monitoring — *Partial: dashboards exist; owner routine to review*
- [x] Continuous service improvement (PR → tests → owner merge → deploy)

**Score:** 60 Done · 17 Partial · 13 Blocked (all Blocked items need an owner
decision, provider credential or professional review — none can be faked by
the website). Deliberately NOT built yet, per the plan: massive historical
archive, genealogy database, AI spiritual adviser, social network, crypto,
membership tiers, marketplace, native apps.

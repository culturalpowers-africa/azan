# AZAN — Master implementation checklist (v1.13.0 status)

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
- [ ] Create practitioner agreements — *Partial: draft agreement + schedules in docs/PRACTITIONER-AGREEMENT.md (legal review pending); code of conduct published; signing is an owner/HR step*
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
- [x] Transaction records (schema + finance-gated admin view with totals-by-status summary; empty until provider connects)
- [x] Practitioner compensation records (schema: compensation + platform fee per payment)
- [ ] Financial reporting — *Partial: admin finance summary live (records, gross, compensation, fees, by status); populates once the provider connects*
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
- [x] Culture Library entries — 8 sourced Southern African educational overviews published (Tier-1, community review in progress); Tier-2 named-reviewer upgrades pending appointments
- [x] How it works (booking page steps + approach page)
- [x] FAQs and support (per-service FAQs + support forms)
- [x] Contact page (WhatsApp + private support form)
- [x] SEO and sitemap (128 prerendered routes, metadata, sitemap/robots)
- [x] Social media integration (Open Graph/Twitter cards, share image)
- [x] Content calendar (operating rhythm + quarterly themes in docs/CONTENT-CALENDAR.md; weekly routine is an owner habit)
- [ ] Analytics and enquiry tracking — *Blocked: owner analytics property + consent configuration*

## 9. Technology and security
- [x] Backend API (Supabase PostgREST + Auth; documented contract)
- [x] Structured database (version-controlled migrations in `supabase/migrations/` + `architecture/schema.sql`)
- [x] Authentication and permissions (refresh-token rotation, logout endpoint, role RLS)
- [x] Secure file storage (private `practitioner-documents` bucket with owner-folder RLS; practitioner application uploads wired; media registry + repo assets for site imagery)
- [ ] Email notifications — *Partial: Auth emails live; full template library written (docs/COMMUNICATION-TEMPLATES.md + admin panel); sending awaits SMTP/provider decision*
- [x] WhatsApp workflow (concierge + structured booking enquiries)
- [ ] Monitoring and error tracking — *Partial: Vercel/GitHub status; application error tracking not yet connected*
- [ ] Security testing — *Partial: internal security review with live evidence (docs/SECURITY-REVIEW.md — RLS 20/20 tables, 49 policies, private storage, auth hardening); independent penetration test not done*
- [ ] Automated backups — *Partial: Supabase managed backups by plan; quarterly verification + restore drill in docs/RUNBOOKS.md (owner to run and record)*
- [ ] Disaster recovery testing — *Blocked: restore-drill runbook written (docs/RUNBOOKS.md §4); owner schedules the first drill once backups confirmed*

## 10. Launch and operations
- [x] Business operating procedures (docs/ADMIN.md)
- [x] Staff onboarding (roles + bootstrap in docs/SUPABASE.md)
- [ ] Practitioner training — *Partial: 8-module curriculum documented (docs/PRACTITIONER-TRAINING.md); delivery + completion recording is an owner programme*
- [ ] Customer support training — *Partial: support standards + response-time commitments in docs/ADMIN.md; templates in docs/COMMUNICATION-TEMPLATES.md; delivery is an owner routine*
- [x] Staging environment (Vercel preview deployments per PR)
- [x] End-to-end testing (build + smoke over all 128 routes in CI)
- [x] Mobile testing (responsive system; verified layouts at phone widths)
- [x] Link integrity (CI link validator — every internal href resolves to a live route; router aliases + redirect stubs for legacy paths such as /services; Home navigation restores the home page — never the 404 section)
- [x] Runtime browser tests (headless crawl — all 128 routes render, runtime links clicked through, widgets exercised, live-data mode, GitHub Pages /azan/ build; runs in CI on every PR; scheduled live-production health checks Mon/Thu)
- [x] Subdomain entry points (account/booking/services/culture/learn/admin.azan.co.za open their sections at the root; nav links flip to subdomains only after a live probe, CI detectors + runtime tests watch them)
- [x] Navigation polish (floating glass mobile tab bar with calmer 3D orbs, pill header navigation, soft menu-sheet rows, focus/selection/scrollbar polish; light-theme + reduced-motion variants)
- [x] Production-data hardening (runtime fixtures mirror real cloud shapes incl. nulls; hero counters provably exact; pathway wording frozen at 499; culture-card imagery; learning media variety by kind)
- [x] Humanised pathway descriptions (format-aware summaries with per-category outcomes, applied to static catalogue and templated cloud rows at render; service detail no longer repeats identical lists)
- [x] Navigation hardening (failure-isolated route binds, WebGL-safe boot, reveal rescue timer, click fallback to native navigation, token-verified subdomain probe + CSP allowance, compact mobile WhatsApp button)
- [x] AZAN African Heritage Noir design system (docs/DESIGN-SYSTEM.md): canonical tokens, new desktop IA + services dropdown, compact tab bar, breadcrumbs on every page, related services, search deep-links, animated menu sheet, mid-width label abbreviation
- [x] Meaning-audited imagery: all 17 topic images visually verified against their meanings; real Pexels photos adopted for marriage/business/prosperity; culture-card image mapping corrected (no couple-sofa on culture entries); watermarked stock previews rejected.
- [x] Expanded Bantu culture coverage: sourced Tier-1 overviews for Pedi (Sepedi), Shona (chiShona) and Lozi (Silozi/Kuomboka) added to Culture Library — Southern Africa 8→11 peoples, 31→34 research areas (static + Supabase, governance validator updated)
- [x] Picture zoom everywhere + organised footer: full-screen zoom viewer (chip/buttons/wheel/pinch/drag-pan) on every picture block, 2× quality-upscaled portraits, footer rebuilt as brand+contact | Guidance | Explore | Company | Legal & trust with runtime assertions
- [x] Added pictures: home heritage gallery (6 new zoomable photos — drummers, elder, children, cloth market, caravan, jumping dance) + a picture on each of the 5 Culture Library region cards; 8 new meaning-verified Pexels photos (watermarked/unlicensed previews rejected), 25 local images total
- [x] Mobile app-style navigation (bottom tab bar — Home, Services, Book, Culture, Account — with 3D orb icons and safe-area support; icon menu sheet for all other pages)
- [x] Launch checklist (this document + PR gates)
- [ ] Post-launch monitoring — *Partial: weekly/monthly monitoring runbook (docs/RUNBOOKS.md); owner runs the routine*
- [x] Continuous service improvement (PR → tests → owner merge → deploy)

**Score:** 85 Done · 12 Partial · 8 Blocked (all Blocked items need an owner
decision, provider credential or professional review — none can be faked by
the website). Deliberately NOT built yet, per the plan: massive historical
archive, genealogy database, AI spiritual adviser, social network, crypto,
membership tiers, marketplace, native apps.

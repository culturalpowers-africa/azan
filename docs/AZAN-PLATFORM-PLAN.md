# AZAN — African Cultural & Ancestral Platform Plan

Adopted 14 Dec 2026 (owner-provided plan, edited only for structure).
Reference/mockup images in the original document are **inspiration only** —
they are not copied, hot-linked, or licensed for use on the platform.

## Vision
Grow beyond a website listing spiritual services into a trusted African
cultural, ancestral, heritage and personal-guidance platform — starting with
the existing 14 services and expanding carefully. Africa's cultures are not
one belief system: Azan must not present all traditions as one, nor claim
authority over traditions without legitimate knowledge and community involvement.

## The six divisions
1. **African Heritage & Culture** — cultural education, traditions, storytelling, preservation, community knowledge.
2. **Ancestral Heritage & Reflection** — family heritage exploration, remembrance, ancestral history, reflective guidance.
3. **Spiritual Reflection & Personal Guidance** — dream interpretation, personal reflection, life direction, spiritual confidence.
4. **Relationships & Family** — love, marriage, family relationships, conflict resolution, household peace.
5. **Purpose & Personal Development** — business reflection, opportunity planning, confidence, personal growth, life transitions.
6. **African Learning & Community** — workshops, cultural courses, educational resources, interviews, community programmes.

These are proposed divisions, not claims that every service is already offered.
Mapping to the existing catalogue categories is in `docs/SERVICE-CATALOGUE.md`.

## Service catalogue (initial 14 — unchanged)
Reflection: dream interpretation, spiritual confidence ·
Relationships: love clarity, marriage support, family peace, new love, jealousy & conflict ·
Ancestral work: ancestral connection ·
Purpose: business & purpose, opportunity & momentum, future direction ·
Grounding: protection, release harmful patterns, peace in the home.

Each service page must eventually carry: description & purpose · who it suits ·
what's included · duration · **approved** price · responsible practitioner ·
online/in-person · booking/cancellation conditions · FAQs · consent & boundaries.
**Do not publish unapproved prices, practitioner qualifications or promises.**

## African cultural knowledge system (Phase 2 structure: `docs/CULTURE-LIBRARY.md`)
Searchable library by region, people, language, subject. Launch-region decision:
**Southern Africa first** (Zulu, Xhosa, Sotho, Tswana, Venda, Tsonga, Swati, Ndebele),
**East Africa second** (Baganda, Banyankole, Basoga, Kikuyu, Luo, Maasai, Oromo, Somali),
then West/Central/North/other communities through verified research and community
participation. Rationale: accuracy, reviewer capacity, and the South African base
(`+27`, POPIA) — expanding without sacrificing cultural accuracy. Every entry needs:
community, country/region, original language + alternative names, history, sources,
contributor/reviewer, review date + corrections history, and publishing restrictions
for sacred/private knowledge. These are research areas, not claims of shared belief.

## Platform features
Public website · customer accounts (bookings, private journal, history, consent,
receipts, settings) · administration (services, practitioners, bookings, payments,
content, enquiries, reports) · learning platform (courses, workshops, interviews, materials).

## Booking journey (Phase 3)
Visit → select service → read details/conditions → choose practitioner & time →
confirm booking + payment → confirmation + session instructions. Supports online and
in-person, availability/time zones, reminders, secure payment, refunds/cancellations,
private records with restricted access. WhatsApp remains an *enquiry* channel until then.

## Technology (only as requirements confirm)
Frontend existing Vite (→ TypeScript, modularised) · TypeScript API · PostgreSQL ·
Drizzle ORM · managed auth with MFA · Cloudflare R2 for images/documents ·
Vercel/Cloudflare hosting · Turnstile bot protection · transactional email ·
SA + international payment provider · error tracking, audit logs, uptime.
Avoid unnecessary infrastructure before business requirements are confirmed.

## Business model (honest revenue only)
Paid consultations · cultural courses · workshops/events · memberships ·
publications/digital resources · community/institutional partnerships.
Never charge for guaranteed spiritual results; disclose prices, refund terms,
and exactly what is purchased.

## Trust, safety & representation (core, not afterthought)
Verify practitioners/qualifications · permission before publishing community-owned
material · never invent rituals, traditions, histories or authority · keep sacred/
restricted knowledge private · no fear-based selling · never promise to control
another person, guarantee wealth, or predict a fixed future · never replace medical,
psychological or legal professionals · POPIA and consumer-protection compliance.

## Roadmap
Phase 1 service foundation → Phase 2 cultural library → Phase 3 customer platform
(accounts/bookings/payments) → Phase 4 practitioner platform → Phase 5 learning &
community → Phase 6 African expansion (countries, languages, verified contributors).

## First priority (this pass)
Turn the existing 14 services into a complete, **approved** catalogue — fields
first, publication only when the owner approves each field (`docs/SERVICE-CATALOGUE.md`).

## Implementation status — v1.9.0 (15 Dec 2026)
| Plan section | Status |
|---|---|
| §1 Six divisions | ✅ Live: /divisions + home band; services mapped by planDivision |
| §2 Service catalogue (14) | ✅ Live pages /services/catalogue/<id> with every §2 field; price/practitioner/delivery shown as confirmed-on-enquiry until owner-approved |
| §3 Cultural knowledge system | ✅ Structure live: /culture searchable research areas (31 peoples, 5 regions), zero entries published until sourced + reviewed (docs/CULTURE-LIBRARY.md) |
| §4 Public website | ✅ Homepage, services, culture library, journal/articles, events, contact; practitioner verification page live, profiles pending verification |
| §4 Customer accounts | ◐ On-device now: private journal, enquiry history, consent, settings (/account); server accounts = Phase 3 blueprint |
| §4 Administration | ◐ Operations overview (/admin) + docs/ADMIN.md; panel arrives with the API |
| §4 Learning platform | ◐ /learn hub live (paths, articles, materials); courses/workshops/interviews in development, none sold yet |
| §5 Booking infrastructure | ◐ Structured booking enquiry live (/booking → WhatsApp, local history); payments/refunds/reminders = Phase 3 blueprint (architecture/) |
| §6 Technology architecture | ✅ Current stack live; target stack blueprinted (docs/ARCHITECTURE.md, architecture/schema.sql, architecture/api-contract.md) |
| §7 Business model | ✅ Transparent on /pricing + terms: disclosed prices before payment, no guaranteed outcomes |
| §8 Trust, safety & representation | ✅ /trust page + privacy POPIA sections + per-service consent/boundaries |
| §9 Roadmap | Phases 1–2 surfaces live; Phases 3–6 blueprinted, gated on confirmed requirements (accounts, payments, practitioners, learning, expansion) |
| §10 Ecosystem | Public site, library structure, services, guidance, private space, practitioner standards, learning, community events, ops overview — server accounts/payments/admin panel pending providers |

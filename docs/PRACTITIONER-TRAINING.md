# Practitioner training curriculum

Standards are published (code of conduct, `/trust`, per-service definitions);
this curriculum turns them into a completable induction. **Delivery is an
owner programme** — AZAN management runs the sessions (live or recorded) and
records completion in the practitioner's profile (`training` field +
verification notes + audit log). No practitioner is assigned bookings before
Modules 1–5 are complete and attested.

## Modules

### 1. AZAN standards and the code of conduct
Reflective-only practice; no fear-based selling; no promised outcomes;
no diagnosis or professional advice outside scope; confidentiality;
safeguarding duties. *Attestation: signed code acknowledgement in application.*

### 2. The 80 defined services and their boundaries
Working from `data/services-additional.mjs` + signature definitions: purpose,
what the practitioner does, what the customer receives, preparation,
limitations/exclusions, consent, follow-up. Practitioners practise **only**
their Schedule-A assigned services. Includes the status system (available /
coming soon / in development) and why unapproved offerings stay unlisted.

### 3. Booking lifecycle and AZAN tools
Enquiry → review → assignment → availability check → customer confirmation →
payment (when live) → confirmed → consultation → completion → follow-up.
Dashboard walkthrough: assigned consultations, status updates, private notes
vs customer summaries, availability windows (`practitioner_availability`),
anti-double-booking rules, audit trail expectations.

### 4. Consent, privacy and POPIA handling
Separate consents (service delivery vs marketing vs cloud journal); recording
off by default + specific written consent; private document handling
(`practitioner-documents` bucket); client data minimisation; breach reporting
within 24 hours; respecting deletion/access requests via management.

### 5. Safeguarding and referrals
Recognising risk (self-harm, abuse, coercion, medical crisis, severe distress);
immediate escalation paths; safety flags on session notes; referral list:
medical, mental-health, legal, financial and crisis services. Rule: safety
first, reflection second — always.

### 6. Cultural humility and the Culture Library
Two-tier publishing (educational overviews vs community-reviewed); never
present another community's tradition as one's own; never improvise rituals;
household practices vs custodian-led rites; corrections culture — invite
correction, log it, thank the contributor.

### 7. Records that protect everyone
Private session notes (continuity + safety), customer summaries (shared,
respectful, jargon-free), follow-up dates, complaint cooperation. What never
goes in writing: speculation about curses/attacks, third-party diagnoses,
promises.

### 8. Complaints and incidents
How complaints arrive (support queue `complaint` kind), acknowledgement within
one business day, investigation cooperation, suspension/removal grounds,
post-incident review. Practitioners surface problems early — no-blame
reporting for honest mistakes, zero tolerance for dishonesty.

## Completion record (per practitioner)
- [ ] Modules 1–5 completed + code attested (required before assignment)
- [ ] Modules 6–8 completed within first 90 days
- [ ] Schedule A services verified individually (manager sign-off)
- [ ] Annual refresher: standards updates + 2 case reviews

Record in: `practitioners.training` (summary), `verification_notes` (dates),
audit log entries by the practitioner manager.

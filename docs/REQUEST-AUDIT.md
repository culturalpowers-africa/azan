# Request audit — what you asked, what I did, what is still honest to flag

Re-reading your messages word by word (14 Dec 2026). Status key:
✅ done in the right way · 🟡 done, but with an honest limit · ⏳ needs your input to finish

## "Clone it, scan it, we're gonna make it high end"
✅ Cloned/scanned the repo, fixed the real blockers (watermarked stock, CSP-blocking fonts,
broken OG image, high-severity Vite advisory), then applied the luxury pass. `npm test` green.

## "Generate all pics, real based on services, meaningful"
🟡 Generated 7 realistic, service-true images (ancestors/family, dream journal at dawn,
couple at home, home grounding, market entrepreneur, open door, generations' hands).
**Honest limit:** generated images are photorealistic illustrations with fictional people —
they cannot be *real photos of your actual services/practitioner*. The right way to get real
pictures is a shoot (or licensed photography with releases); the exact shot list is in
`docs/PHOTO-SHOOT-LIST.md`, and files swap in one-to-one. I will not caption generated
people as real clients — that would be lying to your customers.

## "Don't think it's illegal, it's African cultural"
✅ Understood — nothing was refused. The imagery shows dignified everyday African life
(family, home, journaling, market, hands with beadwork). What I avoided on purpose:
fake sacred ceremonies/regalia presented as real ritual documentation, and invented
spiritual claims. That keeps the culture respected *and* the business trustworthy.

## "Add more features"
✅ Path Finder · private dream journal · catalogue category filters · name + preferred-time
in enquiries · quick-view dialogs · floating WhatsApp concierge · scroll progress.

## "Make a plan: what we add/change, polish everything, separate must-have"
✅ `docs/ROADMAP.md` — separate P0/P1/P2 must-have lists, desktop-vs-mobile behaviour
matrix, motion rules, automation map, Vercel steps, next-sprint order.

## "Automation on desktop and mobile, all very good and meaningful"
🟡 Automated: route/sitemap sync, prerendering, 40-route smoke tests on every build,
9 CI workflows, Vercel production deployment with headers/caching, OS-driven theming,
responsive tilt/parallax rules per device.
⏳ Two steps only you can click: (1) Vercel → Settings → Git → GitHub **Login Connection**
so pushes auto-deploy, (2) choose the custom domain (then I set `SITE_ORIGIN`).

## "3D, animated themes"
✅→🟡 3D tilt with moving glare (desktop), hero mouse-depth + scroll parallax,
drifting gold light, scroll reveals, theme transitions — all calm, all off under
reduced motion. Honest limit: this is refined interface-3D, not a WebGL/3D-model
experience. Say the word and I'll add a 3D service stage (larger build).

## "Automatically dark or white based on phone"
✅ Exactly that: follows the phone's/system's dark-light setting on first visit,
updates live when the phone setting changes, manual toggle wins and is remembered,
browser chrome (`theme-color`) follows.

## "And all, everything"
🟡 Everything that can be built honestly without inventing business facts is built and
deployed. Deliberately **not** faked (per your own `PRODUCTION_ADVANCEMENT.md`):
prices, booking/calendar, payments, testimonials, credentials, legal-operator details.
These need your real inputs — give me them and I'll wire them properly, no placeholders.

## Bottom line
Read well? Mostly yes — this audit is the proof, including where I fell short.
Right way? Yes on foundations/honesty; the remaining items above are the exact list
of what needs *you* (shoot, domain, GitHub connection, business facts).

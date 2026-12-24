# AZAN Design System — African Heritage Noir

**Status: mandatory.** Every page, component and interface on the AZAN platform must
inherit this system. No page may introduce its own colours, typography, spacing or
component styles. If a page violates this document, it is not complete.

Living implementation: `styles.css` (tokens at `:root`, canonical component rules,
responsive overrides appended per release), `index.html` (header/footer shell),
`main.js` (shared renderers, navigation, breadcrumbs). This document describes the
system; the code is the source of truth.

---

## 1. Identity

Premium African heritage. Elegance, calm, cultural respect, trust and privacy,
modern African identity. Luxurious black-and-gold, spacious and uncluttered,
subtle motion. Never fear-based selling, never manipulative urgency, never
promised outcomes.

## 2. Colour tokens

| Token | CSS variable | Value | Use |
| --- | --- | --- | --- |
| Obsidian black | `--obsidian` (alias `--bg`) | `#080909` | Primary background |
| Charcoal | `--charcoal` (alias `--panel-2`) | `#171615` | Secondary surfaces, cards |
| Panel | `--panel` | `#121313` | Raised panels |
| Antique gold | `--gold-antique` (alias `--gold`) | `#d9a84b` | Primary accent, CTAs, focus |
| Soft gold | `--gold-soft` | `#efc979` | Hover, emphasis, active states |
| Warm bronze | `--bronze` | `#a97c2f` | Decorative detail only |
| Ivory | `--ivory` (alias `--text`) | `#f3ead9` | Primary text |
| Champagne | `--champagne` (alias `--muted`) | `#b8b0a2` | Secondary text |
| Faint | `--faint` | `#817b70` | Tertiary text, rules |
| Border | `--line` | `rgba(235,201,125,.24)` | Subtle antique-gold borders |

Rules: cards are dark translucent surfaces (`rgba(23,22,21,.72)` family) with
`--line` borders. Buttons are gold (primary), outlined ivory/gold (secondary),
or text buttons. **Never introduce random colours.** Light theme
(`html[data-theme="light"]`) mirrors the same tokens at warm-ivory lightness;
both themes must pass contrast checks.

## 3. Typography

| Role | Token | Rule |
| --- | --- | --- |
| Headings | `--serif` (Cormorant) | Editorial serif, tight tracking, gold italic `<em>` for selective emphasis only |
| Body / UI | `--sans` (Montserrat) | Highly readable sans; navigation medium weight |
| Eyebrows | — | Uppercase, letter-spaced, small, gold-soft |
| Numbers | — | `font-variant-numeric: tabular-nums` on counters and stat blocks (`[data-count]`, `.admin-stats strong`, `.detail-aside strong`) |

No clipped text: headings scale with `clamp()`, placeholders must fit small
phones, and long words must never be hyphen-split awkwardly (use non-breaking
hyphens in display lines such as the topbar).

## 4. Spacing, radius, elevation

- Space scale: `--space-1` 4px → `--space-8` 64px. Section rhythm follows the
  scale; page shell is `min(1240px, 100% - 52px)` (`.site-shell`).
- Radius: `--radius-s` 10px (inputs, chips), `--radius-m` 16px (cards, modals),
  `--radius-l` 24px (hero, sheets), `--radius-pill` 999px (buttons, search).
- Shadows are deep and soft (ink shadows); gold hairline borders instead of
  heavy elevation. Sticky header blurs the background (`backdrop-filter`).

## 5. Component inventory (shared — extend, never duplicate)

- **Header**: brand mark + wordmark, primary nav, search icon, theme toggle,
  gold CTA ("Book a Session"). Sticky, never covered by other UI.
- **Desktop navigation**: Home · Our Services (dropdown) · Spiritual Guidance ·
  African Culture · Learn & Discover · About AZAN · Contact · Account.
  Mid-widths (821–1240px) abbreviate labels via `data-short` so the header
  stays one row. Active page: gold-soft text/pill (`.is-active`).
- **Services dropdown**: hover/focus-within panel listing signature services +
  "Browse all services". On mobile it renders as a static sub-list in the sheet.
- **Mobile menu sheet**: animated (opacity/transform/visibility), proper
  open/close, `aria-expanded` managed, focus moves to first link on open.
- **Mobile tab bar**: compact floating bar (≤820px) — Home · Explore ·
  Services · Bookings · Account — 34px orbs, gold active orb + indicator dot.
  Body padding reserves its height so it **never covers content**.
- **Breadcrumbs**: in-flow trail on every non-home page
  (`Home › Section › Page`, `aria-current="page"` on the last crumb), rendered
  by `breadcrumbTrail()` in `main.js`. Never fixed-position.
- **Buttons**: `.gold-button` (primary), `.outline-button` (secondary),
  `.text-button` (quiet), `.login-link` (header CTA). Visible `:focus-visible`
  gold ring everywhere. Minimum touch target 42px.
- **Cards**: service, defined-service, culture, learn, topic and related cards
  share image-top + eyebrow + serif title + muted summary anatomy, `--line`
  border → gold on hover/focus.
- **Forms & inputs**: pill search fields, labelled inputs, gold focus ring,
  inline validation messages, success/error feedback, loading/disabled states
  on submit buttons. Search deep-links: `/guidance?q=<text>` filters the
  pathway library.
- **Modals/pop-outs**: native `<dialog>` where possible, guarded APIs,
  labelled headings, Escape/backdrop close, focus returned to trigger.
- **States**: designed empty states (guidance filters, favourites, bookings),
  error/404 page in-brand, form errors in plain language.

## 6. Information architecture

- **Subdomains** (probe-verified, token-gated): `services.` → `/guidance`,
  `culture.` → `/culture`, `learn.` → `/learn`, `booking.` → `/booking`,
  `account.` → `/account`, `admin.` → `/admin`. Links stay as paths until the
  subdomain verifiably serves our probe token.
- **Every page** has a route back home (brand), breadcrumbs, and working
  browser back/forward (`popstate`), direct-URL and refresh support.
- **No dead ends**: every page ends with a next action (related services,
  booking CTA, or footer navigation).

## 7. Page templates

1. **Route page** (`.route-page` + `.route-intro`): eyebrow, serif H1 with gold
   italic emphasis, lead paragraph, then content modules. One H1 per page.
2. **Service detail**: hero image, status chip, who-it-is-for, what happens,
   what you receive (only when distinct), method/preparation/follow-up,
   limitations, FAQs, session-facts aside, **related services**, booking CTA.
   Never promise guaranteed outcomes.
3. **Directory/catalogue**: filterable card grids with images, honest status
   chips ("Enquiry open"), count lines that state true totals.
4. **Hub pages** (Culture, Learn): sourced cards with imagery and review
   status; research-only areas are honestly labelled as such.

## 8. Responsive rules

Breakpoints are deliberate, not accidental:

| Range | Behaviour |
| --- | --- |
| ≥1241px | Full desktop nav labels, multi-column grids |
| 821–1240px | Abbreviated nav labels; tighter header |
| ≤1080px | Theme toggle hidden to protect the header row |
| ≤980px | Compact nav type (pre-existing rule) |
| ≤820px | Hamburger sheet + compact floating tab bar; single-column detail layouts |
| ≤700px | Phone hero proportions (shorter hero, fluid headline) |
| ≤560px | Topbar type reduced so the line never breaks mid-phrase |

Invariants at every width: no horizontal overflow, no clipped or overlapping
text/components, no fixed element covering content, safe-area insets honoured
for the tab bar and WhatsApp button. The mobile WhatsApp button is a compact
54px circle above the tab bar — it must never cover body text.

## 9. Accessibility (WCAG 2.2 AA target)

Semantic landmarks (`header`, `nav`, `main`, `footer`), skip link, visible gold
focus rings, sufficient contrast in both themes, keyboard-operable menus and
modals, `aria-current` on active nav/breadcrumbs/tabs, labelled forms with
associated errors, touch targets ≥42px, `prefers-reduced-motion` disables
non-essential animation and reveals content immediately.

## 10. Imagery & cultural authenticity

Meaningful African heritage photography matched to page content; never random
stock for decoration, never invented symbols, ceremonies, regalia or claims.
Distinguish documented information (sourced Culture Library entries with
reviewer + date) from interpretation. Optimised assets, `cover` crops with
intentional focal points, lazy loading where below the fold, decorative images
hidden from assistive tech (`aria-hidden`).

## 11. Interaction & motion

Subtle and purposeful: route fade, card hover lifts, reveal-on-scroll
(IntersectionObserver with a rescue timer so nothing can stay invisible),
gentle floating orbs. All interactive elements must work with mouse, touch and
keyboard, with clear hover/active/focus feedback and loading states on forms.
Reduced-motion preferences override animation.

## 12. Runtime resilience (part of the design contract)

A visual system that blanks a page is a broken system. Route setup is
failure-isolated (`safeBind`): one broken widget (e.g. WebGL unavailable) must
never block rendering, navigation or other widgets. Tap navigation falls back
to native browser navigation on any render error. Reveal animations always
resolve to visible content.

## 13. QA checklist — required before any page is "complete"

- [ ] Follows African Heritage Noir tokens (no off-system colours/type)
- [ ] Responsive at small phone, large phone, tablet, laptop, desktop
- [ ] Navigation works (desktop, sheet, tab bar, breadcrumbs, back/forward, refresh)
- [ ] All buttons/links lead to real destinations; no dead ends
- [ ] No overlapping elements; nothing hidden behind fixed UI
- [ ] Text readable, unclipped, sufficient contrast, focus visible
- [ ] Images relevant, optimised, honestly captioned/sourced
- [ ] Empty, loading, error and success states designed
- [ ] Keyboard and screen-reader pass (labels, aria-current, focus order)
- [ ] Feels like part of the same platform as every other page

## Picture zoom viewer & footer organisation (v1.17.3)
- Every picture block carries `data-zoom` (+ `data-zoom-src`, `data-zoom-label` where the URL is template-built). A circular ⤢ chip (`.zoom-chip`, bottom layer of `styles.css`) appears on hover/focus-within, always visible on touch. Clicking the chip — capture-phase, before SPA navigation — or clicking a non-link picture opens the full-screen `.image-lightbox` dialog: `object-fit: contain`, wheel/pinch/button/double-click zoom (100–400%), drag pan, live % readout, caption, Esc/backdrop/✕ close, focus returned to the opener. Never a <link> navigation substitute; never opens from inside links, buttons or form fields.
- Footer: brand + mission + WhatsApp CTA + contact block (left), then four balanced link groups — Guidance · Explore · Company · Legal & trust — over a three-part bottom bar (© line · tagline · care disclaimer). Grid collapses 4→2→1 columns; link targets ≥ 40px on touch.
- Home heritage gallery (6 zoomable tiles incl. tall/wide mosaic spans) and Culture Library region-card pictures (`.area-media`, one per region) follow the same `data-zoom` contract (v1.17.4). Pictures are real, meaning-matched photographs — never watermarked stock previews.

*Enforcement: if a change violates this document, correct the change — not the
document — unless the document is updated in the same commit with rationale.*

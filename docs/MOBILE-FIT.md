# Mobile fit — automatically fits any phone

**Problem (v1.3):** on small phones the header row overflowed — the nowrap brand
tagline + Menu button + theme toggle + "Begin a session" CTA is wider than a
320–430px screen. `body { min-width: 320px }` also forced horizontal scroll on
narrower devices (Galaxy Fold closed ≈280px).

**Fix (v1.4, `styles.css` "MOBILE FIT SYSTEM" layer + `viewport-fit=cover`):**

| Width class | What happens automatically |
|---|---|
| All phones | No hard minimum width; `overflow-x: clip` safety net; fluid `clamp()` type & spacing; grids use `minmax(0,1fr)` so cards can shrink; form fields 16px (no iOS focus-zoom) |
| ≤700px | Brand tagline hidden, compact brand/actions, fluid headings (`11–12.5vw`), 2-col feature/topic grids that can shrink |
| ≤560px | Theme toggle yields (phone auto-theme takes over), CTA shortens to "Begin" |
| ≤480px | Tighter shell (12px gutters), smaller detail numbering, safe-area concierge pill |
| ≤380px | Icon-only menu (with proper aria-label), CTA moves into menu + concierge pill, brand mark/name shrink — brand + menu fit in 280px |
| ≤320px | Icon-only circular WhatsApp button, tighter section padding |

**Guaranteed fit classes:** 280px (Fold closed) · 320px (small Android/SE) ·
360px · 375px · 390px · 430px (Pro Max) · 768/1024 tablets · desktop unchanged.
Desktop/tablet header items (theme toggle, full CTA, brand tagline) return at
their breakpoints — nothing is removed, it progressively compacts.

**Verify on your phone:** open the site, scroll any page — no sideways scroll,
header never clips, menu opens full-width below the header, forms don't zoom.
Landscape phones (≈700–900px wide, short height) use the ≤700/≤980 layouts.

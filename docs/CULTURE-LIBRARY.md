# African cultural knowledge library — two-tier publishing model

**Status (18 Dec 2026): Tier-1 educational overviews are live for eleven
Southern African peoples (Zulu, Xhosa, Sotho, Tswana, Pedi, Venda, Tsonga,
Swati, Ndebele, Shona, Lozi). Tier-2 community-reviewed entries: none yet — named reviewers are
being appointed.** Listing a people/region is a *research area*, never a claim
that communities share beliefs or practices.

## The two tiers

Every published entry is one of:

- **Tier 1 — Educational overview** (`review_status = 'educational_overview'`).
  A sourced introduction to a people's history, language and society, written
  by the AZAN research desk from named published references (minimum one,
  target two). Topics are limited to public, non-restricted knowledge — no
  ritual instruction, no sacred or restricted content. Cards display
  "Community review in progress" until a reviewer signs off.
- **Tier 2 — Community-reviewed** (`review_status = 'community_reviewed'`).
  Tier 1 plus a **named** cultural reviewer from the community, a review date,
  and permission where community-owned material is used. Only Tier-2 entries
  may present practice guidance as approved by the community concerned.

The site copy, the database (`culture_entries.review_status`) and
`scripts/validate-culture.mjs` all enforce the same rules. The validator fails
the build if an entry lacks sources, uses a non-public sensitivity, or claims
Tier-2 without naming a real reviewer.

## Launch sequence (decision, 14 Dec 2026)

1. **Southern Africa first** — Zulu, Xhosa, Sotho, Tswana, Pedi, Venda, Tsonga, Swati, Ndebele, Shona, Lozi
   (Tier-1 overviews published 15 Dec 2026, extended 18 Dec 2026; Tier-2 reviewer appointments next)
2. **East Africa second** — Baganda, Banyankole, Basoga, Kikuyu, Luo, Maasai, Oromo, Somali
3. **Then West** (Yoruba, Igbo, Akan, Ewe, Wolof, Mandinka), **Central** (Kongo, Luba,
   Mongo, Fang, Chokwe), **North** (Amazigh, Egyptian, Nubian, Tuareg) — each only
   through verified research and community participation.

## Entry schema (required before any entry can publish)

```ts
export type CultureEntry = {
  slug: string;
  people: string[];              // community/communities concerned
  country: string;
  region: string;                // e.g. "Southern Africa"
  languages: string[];           // original language(s)
  alternateNames: string[];      // alternative spellings/names
  subject: string;               // storytelling, heritage, practice (public domain only)
  history: string;               // sourced summary
  sources: string[];             // references — required, non-empty
  contributor: string;           // named contributor
  culturalReviewer: string;      // named reviewer (may be community reviewer)
  sensitivity: 'public' | 'context-required' | 'restricted';
  reviewStatus: 'educational_overview' | 'community_reviewed';
  reviewedAt: string;            // ISO date
  corrections: { date: string; note: string }[];
};
```

Storage: `public.culture_entries` in Supabase mirrors the site's
`cultureEntries` array in `main.js` (slug, people, country, region, languages,
alternate_names, subject, history, sources, contributor, cultural_reviewer,
sensitivity, reviewed_at, review_status, corrections). The site renders the
in-repo array so search works instantly and offline; the database row is the
admin-editable mirror and must be kept in sync (same change, both places).

## Governance rules

- Permission before publishing community-owned material; sacred/restricted
  knowledge stays private (`sensitivity: restricted` entries never publish).
- No invented rituals, traditions, histories, or claims of authority.
- Every entry shows its sources, reviewer status, review date, and corrections
  history publicly.
- Corrections/takedown: WhatsApp +27 73 255 2543 — corrections are recorded in
  the entry's `corrections` field with date and note, and applied to both the
  site array and the database mirror.
- Language expansion follows the same review path per language.
- **Reviewer appointments:** when a knowledge holder from a community agrees to
  review, set `culturalReviewer` to their name (with their permission to be
  named), set `review_status`/`reviewStatus` to `community_reviewed`, update
  `reviewedAt`, and record the change in `corrections`. Never name a reviewer
  without their consent.

## Build order

1. `/culture` index: regions → peoples (research areas, clearly labelled) ✅ live
2. Tier-1 educational overviews, Southern Africa ✅ live (11 entries)
3. Tier-2 reviewer appointments and upgrades — in progress
4. East Africa Tier-1 overviews, then West, Central, North — same gates
5. Entry pages/pop-outs with full schema display once Tier-2 entries exist

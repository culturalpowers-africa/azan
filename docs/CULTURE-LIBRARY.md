# African cultural knowledge library — Phase 2 structure

**Status (v1.9.0): public research-area index live at `/culture` (searchable, 5 regions, 31 peoples). Zero cultural entries are published.** Nothing below
may be published as cultural fact until it has sources, a named contributor or
cultural reviewer, and a review date. Listing a people/region is a *research
area*, never a claim that communities share beliefs or practices.

## Launch sequence (decision, 14 Dec 2026)
1. **Southern Africa first** — Zulu, Xhosa, Sotho, Tswana, Venda, Tsonga, Swati, Ndebele
   (South African base: `+27` audience, POPIA, reviewer capacity closest to home)
2. **East Africa second** — Baganda, Banyankole, Basoga, Kikuyu, Luo, Maasai, Oromo, Somali
3. **Then West** (Yoruba, Igbo, Akan, Ewe, Wolof, Mandinka), **Central** (Kongo, Luba,
   Mongo, Fang, Chokwe), **North** (Amazigh, Egyptian, Nubian, Tuareg), and other
   communities — each only through verified research and community participation.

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
  reviewedAt: string;            // ISO date
  corrections: { date: string; note: string }[];
};
```

## Governance rules
- Permission before publishing community-owned material; sacred/restricted
  knowledge stays private (`sensitivity: restricted` entries never publish).
- No invented rituals, traditions, histories, or claims of authority.
- Every entry shows its sources, reviewer, review date, and corrections history publicly.
- Corrections/takedown contact: publish on the library page when Phase 2 ships.
- Language expansion follows the same review path per language (Phase 6).

## Build order when Phase 2 starts
1. `/culture` index: regions → peoples (research areas only, clearly labelled)
2. Entry template rendering the schema above + validation script (`check:culture`)
   mirroring `scripts/validate-images.mjs` (fails build on missing sources/reviewer)
3. Search by region/people/language/subject (reuse the resources library-search pattern)
4. First entries only where a named reviewer exists — Southern Africa first

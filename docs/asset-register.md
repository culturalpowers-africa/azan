# Asset register

Every visual asset shipped in `images/` and `public/` should be recorded
here before commercial launch: creator, licence, consent, permitted purpose,
credit line, and review date (`PRODUCTION_ADVANCEMENT.md` P0 #4).

| File | Subject | Source | Rights / consent | Credit | Review |
|---|---|---|---|---|---|
| `images/heritage-hero.jpg` | Ancestors service + site hero: grandmother with grandchildren, golden hour garden | AI-generated illustrative photography for Ancestral Path, Dec 2026 | Owned generation; fictional people — must not be presented as real clients/practitioner | None | Replace with consented real photography |
| `images/heritage-community.jpg` | Prosperity service: entrepreneur at her market stall | AI-generated illustrative photography, Dec 2026 | Owned generation; fictional person | None | Replace with consented real photography |
| `images/heritage-family.jpg` | Protection service: watering plants, calm sunlit home | AI-generated illustrative photography, Dec 2026 | Owned generation; fictional person/hands | None | Replace with consented real photography |
| `images/heritage-portrait.jpg` | Love service: couple holding hands, warm home | AI-generated illustrative photography, Dec 2026 | Owned generation; fictional people | None | Replace with consented real photography |
| `images/heritage-ritual.jpg` | Dreams service: writing in a dream journal at dawn | AI-generated illustrative photography, Dec 2026 | Owned generation; fictional person | None | Replace with consented real photography |
| `images/service-opportunity.jpg` | Topic card: open door, golden light | AI-generated illustrative photography, Dec 2026 | Owned generation; no people | None | With photography pass |
| `images/service-hands.jpg` | Topic card: three generations' hands, beaded bracelet | AI-generated illustrative photography, Dec 2026 | Owned generation; fictional hands | None | With photography pass |
| `public/og-image.jpg` | 1200×630 crop of hero | Derived in-repo | As hero | None | With hero |
| `public/favicon.svg`, `favicon-32.png`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png` | Gold diamond monogram | Drawn in-repo | Owned | None | — |

## Replaced assets

The previous five JPEGs were watermarked Unsplash+ preview comps and were
removed in v1.2.0. v1.3.0 replaced the abstract placeholder art with
service-matched illustrative photography-style images (AI-generated,
Dec 2026). They are owned and watermark-free, and depict fictional people
in everyday service settings (family garden, dream journaling, couple at
home, plant care, market stall) — they must not be captioned as real
clients, the practitioner, or actual ceremonies. Commissioned photography
with releases should replace them file-for-file. They must not be republished. When real photography is
commissioned, add one row per asset with photographer licence, model/property
releases where people appear, permitted purposes, and expiry/review dates,
and replace the generated abstracts file-for-file (filenames are wired into
`main.js` and `styles.css`).

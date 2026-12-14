# Real photography shot list — replacing the generated illustrations

The site currently uses owned, photorealistic AI-generated illustrations (fictional
people, everyday scenes). For a trustworthy high-end launch, replace them with real
photography of the actual practice. Shoot this list, add one row per file to
`docs/asset-register.md` (photographer, licence, model releases, permitted use,
expiry), then swap file-for-file — no code changes needed.

## The shots (half-day commission is enough)
1. **Hero / Ancestors** (`heritage-hero.jpg`) — practitioner/elder with family in a
   garden at golden hour; subjects right of frame, calm shadow space left for text.
2. **Dreams** (`heritage-ritual.jpg`) — real dream journaling at dawn by a window,
   notebook + tea, thoughtful natural light. No readable handwriting needed.
3. **Love & relationships** (`heritage-portrait.jpg`) — a real couple (consented
   models or the practitioner's own setting) talking/holding hands at home, warm lamp light.
4. **Protection & grounding** (`heritage-family.jpg`) — hands-on home care: watering
   plants, opening curtains to morning light, calm ordered home.
5. **Prosperity & purpose** (`heritage-community.jpg`) — the real business/market
   setting: owner at their stall/workspace, confident portrait, rich colour.
6. **Opportunity** (`service-opportunity.jpg`) — a real doorway/space opening to
   morning light (can be the actual practice space).
7. **Ancestral hands** (`service-hands.jpg`) — close-up: elder's hand over younger
   hands, beadwork/ring detail, soft window light. Faces optional.
8. **Practitioner portrait** (new, for `/about/practitioner`) — warm, direct,
   in the real space, looking at camera. This is the single most trust-building photo.
9. **Session space** (new, for `/approach` + contact) — empty calm room/chair,
   notebook and tea ready; invites without showing strangers.

## Rules that keep it right
- Written model release for every identifiable person; property permission for locations.
- Everyday dignity: real life moments, no staged "ceremony" theatre, no sacred items
  used as props without the knowledge-holder's permission.
- Shoot landscape 3:2 or wider, natural/warm light, leave negative space on the left
  for hero text. Deliver RAW/JPEG ≥2400px; we compress + crop in-repo.
- Never caption models as clients; testimonials need separate written consent.

## After the shoot
Drop files over the same names → update the register rows → `npm test` →
push → Vercel auto-deploys (once the GitHub Login Connection is linked).

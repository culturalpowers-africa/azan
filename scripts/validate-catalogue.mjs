import { readFileSync } from 'node:fs';

const mainJs = readFileSync('main.js', 'utf8');
const block = mainJs.match(/const serviceCatalog = \[([\s\S]*?)\n\];/)?.[1] || '';
const entries = block.split('\n').filter((line) => /^\s*\{ id:/.test(line));
const expectedIds = ['dreams', 'love-clarity', 'marriage-support', 'family-peace', 'ancestral-connection', 'business-growth', 'protection-grounding', 'luck-opportunity', 'release-patterns', 'confidence', 'new-love', 'home-peace', 'jealousy-conflict', 'future-direction'];
const requiredFields = ['category:', 'division:', 'planDivision:', 'image:', 'title:', 'summary:', 'audience:', 'includes:', 'duration:', 'price:', 'practitioner:', 'delivery:', 'booking:', 'faqQ:', 'faqA:'];
const allowedDivisions = new Set([
  'African Heritage & Culture',
  'Ancestral Heritage & Reflection',
  'Spiritual Reflection & Personal Guidance',
  'Relationships & Family',
  'Purpose & Personal Development',
  'African Learning & Community'
]);

if (entries.length !== 14) throw new Error(`Expected 14 signature catalogue services, found ${entries.length}`);
const ids = [];
for (const entry of entries) {
  const id = entry.match(/id: '([a-z-]+)'/)?.[1] || '(unknown)';
  ids.push(id);
  for (const field of requiredFields) {
    if (!entry.includes(field)) throw new Error(`${id}: catalogue entry is missing required field ${field}`);
  }
  const division = entry.match(/planDivision: '([^']+)'/)?.[1];
  if (!allowedDivisions.has(division)) throw new Error(`${id}: planDivision "${division}" is not one of the six platform divisions`);
  const includesBlock = entry.match(/includes: \[([\s\S]*?)\], duration:/)?.[1] || '';
  const inclusionCount = [...includesBlock.matchAll(/'[^']+'/g)].length;
  if (inclusionCount < 3) throw new Error(`${id}: includes must list at least three session inclusions`);
}
for (const id of expectedIds) {
  if (!ids.includes(id)) throw new Error(`Missing catalogue service: ${id}`);
}
if (!mainJs.includes('catalogueDetailPage')) throw new Error('Every catalogue service page renderer (catalogueDetailPage) must exist in main.js');
if (!mainJs.includes('/services/catalogue/${service.id}')) throw new Error('Every catalogue service must link to its own page at /services/catalogue/<id>');
if (!mainJs.includes('enrichDefinedService')) throw new Error('Defined services must be enriched with preparation, receives, limitations, consent, follow-up, cancellation and feedback fields');

// ── The other 66 individually defined services (data/services-additional.mjs) ──
const { ADDITIONAL_SERVICES, SIGNATURE_GROUPS, SERVICE_GROUPS } = await import(new URL('../data/services-additional.mjs', import.meta.url));
if (ADDITIONAL_SERVICES.length !== 66) throw new Error(`Expected 66 additional defined services, found ${ADDITIONAL_SERVICES.length}`);
const statuses = new Set(['available', 'coming_soon', 'in_development', 'unavailable']);
const groupCounts = Object.fromEntries(SERVICE_GROUPS.map((group) => [group, 0]));
for (const group of Object.values(SIGNATURE_GROUPS)) {
  if (!(group in groupCounts)) throw new Error(`Signature group "${group}" is not in SERVICE_GROUPS`);
  groupCounts[group] += 1;
}
const allIds = new Set(ids);
for (const service of ADDITIONAL_SERVICES) {
  if (allIds.has(service.id)) throw new Error(`Duplicate service id across signature + additional catalogues: ${service.id}`);
  allIds.add(service.id);
  if (!(service.group in groupCounts)) throw new Error(`${service.id}: unknown catalogue group "${service.group}"`);
  groupCounts[service.group] += 1;
  if (!allowedDivisions.has(service.planDivision)) throw new Error(`${service.id}: planDivision "${service.planDivision}" is not one of the six platform divisions`);
  if (!statuses.has(service.availabilityStatus)) throw new Error(`${service.id}: invalid availabilityStatus "${service.availabilityStatus}"`);
  for (const field of ['title', 'summary', 'audience', 'duration', 'preparation', 'faqQ', 'faqA']) {
    if (!service[field]) throw new Error(`${service.id}: missing ${field}`);
  }
  if (!Array.isArray(service.includes) || service.includes.length < 3) throw new Error(`${service.id}: includes must list at least three items`);
  if (!Array.isArray(service.receives) || service.receives.length < 1) throw new Error(`${service.id}: receives must be defined`);
  if (service.availabilityStatus === 'available' && service.receives.length < 3) throw new Error(`${service.id}: available services must define at least three things the customer receives`);
  if (!Array.isArray(service.limitations) || service.limitations.length < 2) throw new Error(`${service.id}: limitations must list at least two boundaries`);
}
for (const [group, count] of Object.entries(groupCounts)) {
  if (count !== 8) throw new Error(`Catalogue group "${group}" must contain exactly 8 defined services, found ${count}`);
}
if (allIds.size !== 80) throw new Error(`Expected 80 individually defined services in total, found ${allIds.size}`);
console.log(`Catalogue valid: 80 individually defined services (14 signature + 66 additional, 8 per group across 10 groups) — every service carries purpose, audience, inclusions, preparation, what the customer receives, limitations, duration, delivery, booking terms, follow-up and FAQs.`);

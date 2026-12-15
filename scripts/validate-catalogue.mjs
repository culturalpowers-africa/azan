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

if (entries.length !== 14) throw new Error(`Expected 14 catalogue services, found ${entries.length}`);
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
console.log(`Catalogue valid: ${entries.length} services — every service carries purpose, audience, inclusions, duration, price, practitioner, delivery, booking terms and FAQs.`);

import { existsSync, readFileSync } from 'node:fs';

const mainJs = readFileSync('main.js', 'utf8');
const docs = readFileSync('docs/CULTURE-LIBRARY.md', 'utf8');
const block = mainJs.match(/const cultureAreas = \[([\s\S]*?)\n\];/)?.[1] || '';
const areas = [...block.matchAll(/region: '([^']+)', phase: '([^']+)', peoples: \[([^\]]*)\]/g)];
const expected = [
  ['Southern Africa', 8],
  ['East Africa', 8],
  ['West Africa', 6],
  ['Central Africa', 5],
  ['North Africa', 4]
];
if (areas.length !== expected.length) throw new Error(`Expected ${expected.length} culture regions, found ${areas.length}`);
let total = 0;
areas.forEach(([ , region, phase, peoplesRaw], index) => {
  const [expectedRegion, expectedCount] = expected[index];
  if (region !== expectedRegion) throw new Error(`Region ${index + 1}: expected "${expectedRegion}", found "${region}"`);
  if (!phase) throw new Error(`${region}: missing launch phase`);
  const peoples = [...peoplesRaw.matchAll(/'([^']+)'/g)].map((m) => m[1]);
  if (peoples.length !== expectedCount) throw new Error(`${region}: expected ${expectedCount} peoples, found ${peoples.length}`);
  total += peoples.length;
});
if (total !== 31) throw new Error(`Expected 31 culture research areas, found ${total}`);
if (!mainJs.includes('No cultural entries are published yet')) throw new Error('Culture page must honestly state that no cultural entries are published yet');
if (!mainJs.includes('data-culture-search')) throw new Error('Culture library must be searchable (data-culture-search)');
for (const field of ['people', 'country', 'region', 'languages', 'alternateNames', 'history', 'sources', 'contributor', 'culturalReviewer', 'sensitivity', 'reviewedAt', 'corrections']) {
  if (!docs.includes(field)) throw new Error(`docs/CULTURE-LIBRARY.md entry schema is missing field: ${field}`);
}
if (!existsSync('docs/CULTURE-LIBRARY.md')) throw new Error('Culture library governance doc must exist');
console.log(`Culture library valid: ${areas.length} regions, ${total} research areas — structure and governance present, zero entries published.`);

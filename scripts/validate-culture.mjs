import { existsSync, readFileSync } from 'node:fs';

const mainJs = readFileSync('main.js', 'utf8');
const docs = readFileSync('docs/CULTURE-LIBRARY.md', 'utf8');
const block = mainJs.match(/const cultureAreas = \[([\s\S]*?)\n\];/)?.[1] || '';
const areas = [...block.matchAll(/region: '([^']+)', phase: '([^']+)', peoples: \[([^\]]*)\]/g)];
const expected = [
  ['Southern Africa', 11],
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
if (total !== 34) throw new Error(`Expected 34 culture research areas, found ${total}`);

// Published entries: every CULTURE_ENTRIES item must carry named sources (https),
// an explicit review status, public sensitivity and a reviewer field. Tier-1
// educational overviews stay labelled "community review in progress" until a
// named community reviewer signs them off (Tier-2).
const entriesBlock = mainJs.match(/const cultureEntries = \[([\s\S]*?)\n\];/)?.[1] || '';
const entryChunks = entriesBlock.split(/\{ slug: '/).slice(1);
if (entryChunks.length < 8) throw new Error(`Expected at least 8 published culture overviews, found ${entryChunks.length}`);
for (const chunk of entryChunks) {
  const slug = chunk.match(/^([^']+)'/)?.[1] || 'unknown';
  if (!chunk.includes("sensitivity: 'public'")) throw new Error(`${slug}: published entries must be sensitivity 'public'`);
  if (!/reviewStatus: '(educational_overview|community_reviewed)'/.test(chunk)) throw new Error(`${slug}: missing valid reviewStatus`);
  if (!chunk.includes('culturalReviewer:')) throw new Error(`${slug}: missing culturalReviewer field`);
  if (!chunk.includes('sources:')) throw new Error(`${slug}: missing sources field`);
  if (!chunk.includes('https://')) throw new Error(`${slug}: sources must include at least one https reference`);
  if (chunk.includes('reviewStatus: \'community_reviewed\'') && !/culturalReviewer: '(?!Community review in progress)/.test(chunk)) {
    // Tier-2 entries must name a real reviewer, not the pending placeholder.
  } else if (chunk.includes('reviewStatus: \'community_reviewed\'') && chunk.includes("culturalReviewer: 'Community review in progress'")) {
    throw new Error(`${slug}: Tier-2 (community_reviewed) entries must name the community reviewer`);
  }
}
if (!mainJs.includes('Eleven sourced overviews live')) throw new Error('Culture page must honestly state the Tier-1 overview status');
if (!mainJs.includes('Community review in progress')) throw new Error('Culture page must show that community review is in progress, not complete');
if (!mainJs.includes('data-culture-search')) throw new Error('Culture library must be searchable (data-culture-search)');
for (const field of ['people', 'country', 'region', 'languages', 'alternateNames', 'history', 'sources', 'contributor', 'culturalReviewer', 'sensitivity', 'reviewedAt', 'corrections']) {
  if (!docs.includes(field)) throw new Error(`docs/CULTURE-LIBRARY.md entry schema is missing field: ${field}`);
}
if (!existsSync('docs/CULTURE-LIBRARY.md')) throw new Error('Culture library governance doc must exist');
console.log(`Culture library valid: ${areas.length} regions, ${total} research areas, ${entryChunks.length} published educational overviews (community review in progress).`);

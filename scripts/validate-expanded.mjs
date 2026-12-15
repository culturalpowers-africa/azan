import { existsSync, readFileSync } from 'node:fs';

const mainJs = readFileSync('main.js', 'utf8');
const countSlugs = (name) => {
  const block = mainJs.match(new RegExp(`const ${name} = \\[([\\s\\S]*?)\\n\\];`))?.[1] || '';
  return [...block.matchAll(/slug:/g)].length;
};
const problems = countSlugs('EXPANDED_PROBLEMS');
const formats = countSlugs('EXPANDED_FORMATS');
const extras = countSlugs('expandedExtras');
if (problems !== 37) throw new Error(`Expected 37 problem areas, found ${problems}`);
if (formats !== 13) throw new Error(`Expected 13 session formats, found ${formats}`);
if (extras !== 4) throw new Error(`Expected 4 specialist extras, found ${extras}`);
const total = 14 + problems * formats + extras;
if (total !== 499) throw new Error(`Expected 499 total pathways, calculated ${total}`);
if (!mainJs.includes('EXPANDED_PROBLEMS.flatMap')) throw new Error('Expanded pathways must be generated from the problem × format matrix');

const assetsBlock = mainJs.match(/const assets = \{([\s\S]*?)\n\};/)?.[1] || '';
const assetKeys = new Set([...assetsBlock.matchAll(/^\s*([a-z]+):/gm)].map((m) => m[1]));
const problemsBlock = mainJs.match(/const EXPANDED_PROBLEMS = \[([\s\S]*?)\n\];/)?.[1] || '';
for (const [, slug, image] of problemsBlock.matchAll(/slug: '([^']+)', title: '[^']+', division: '[^']+', category: '[^']+', image: '([a-z]+)'/g)) {
  if (!assetKeys.has(image)) throw new Error(`${slug}: image key "${image}" is not in assets { ${[...assetKeys].join(', ')} }`);
}
for (const marker of ['expandedCard', 'data-expanded-search', 'data-expanded-popout', 'openPathwayModal', 'bookingServiceOptions', 'TOTAL_PATHWAYS']) {
  if (!mainJs.includes(marker)) throw new Error(`Missing expanded library feature: ${marker}`);
}
for (const marker of ['VITE_SUPABASE_URL', 'bindSupabaseAccount', 'syncDreamToCloud', 'journal_entries', 'spherePoints', 'bindHeroThree', 'data-favourite', 'openGuideModal', 'data-cloud-bookings-btn', 'bindPractitionerLive', 'rest/v1/services', 'refreshSupabaseSession', 'signOutSupabase', 'journalCloudConsent', 'zonedTimeToUtcIso', 'bindAdminDashboard', 'bindAccountDashboard', 'data-cloud-consent', 'definedServices', 'practitioner_availability']) {
  if (!mainJs.includes(marker)) throw new Error(`Missing Supabase/3D feature: ${marker}`);
}
if (!existsSync('docs/SUPABASE.md')) throw new Error('docs/SUPABASE.md must document the live Supabase setup');
console.log(`Expanded catalogue valid: ${problems} problems × ${formats} formats + ${extras} specialist + 14 signature = ${total} pathways (discovery layer over the 80 individually defined services) — every picture resolves.`);

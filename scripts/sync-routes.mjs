import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const root = new URL('../content/pages/', import.meta.url);
const publicDir = new URL('../public/', import.meta.url);
const siteOrigin = (process.env.SITE_ORIGIN || 'https://culturalpowers-africa.github.io/azan').replace(/\/$/, '');
const special = [
  ['/', 'Ancestral Path — Home', 'Reflective spiritual guidance, cultural learning, and practical care from Ancestral Path.'],
  ['/guidance', 'Ancestral Path — Guidance', 'Explore grounded, reflective guidance for dreams, relationships, protection, prosperity, and ancestral connection.'],
  ['/dreams', 'Ancestral Path — Dream Interpretation', 'Explore dreams through memory, emotion, symbols, and practical reflection.'],
  ['/approach', 'Ancestral Path — Our Approach', 'Learn how Ancestral Path keeps spiritual reflection respectful, grounded, and centered on your agency.'],
  ['/contact', 'Ancestral Path — Contact', 'Begin a private conversation with Ancestral Path and choose the contact path that works for you.'],
  ['/services/dreams', 'Ancestral Path — Dream Interpretation Service', 'A grounded dream interpretation conversation for recurring dreams, symbols, feelings, and reflection.'],
  ['/services/love', 'Ancestral Path — Love & Relationship Guidance', 'Reflective support for relationship uncertainty, communication, boundaries, and your next honest step.'],
  ['/services/protection', 'Ancestral Path — Protection & Clearing', 'Grounded spiritual support for heavy feelings, home-care, daily rhythm, and practical wellbeing.'],
  ['/services/prosperity', 'Ancestral Path — Prosperity & Purpose', 'Reflective support for business decisions, career transitions, purpose, and practical momentum.'],
  ['/services/ancestors', 'Ancestral Path — Ancestral Connection', 'A respectful conversation about family memory, lineage, belonging, grief, and present-day choices.'],
  ['/divisions', 'Ancestral Path — Six Divisions', 'Explore the six Azan platform divisions: heritage, ancestral reflection, spiritual guidance, relationships, purpose, and learning.'],
  ['/culture', 'Ancestral Path — African Cultural Knowledge Library', 'A searchable research structure for African cultures by region and people. Entries publish only when sourced and culturally reviewed.'],
  ['/learn', 'Ancestral Path — Learning', 'Learning paths, courses in development, workshops, interviews, articles and materials for heritage and personal reflection.'],
  ['/practitioners', 'Ancestral Path — Practitioners', 'How Azan verifies practitioners before any profile, qualification or service assignment is published.'],
  ['/booking', 'Ancestral Path — Booking Enquiry', 'Start a booking enquiry: choose a service, practitioner preference, delivery, date and time zone. Nothing is charged until details are agreed.'],
  ['/account', 'Ancestral Path — Your Private Space', 'Your private journal, enquiry history, consent preferences and settings on this device. No password and no payment are taken here.'],
  ['/trust', 'Ancestral Path — Trust, Safety & Representation', 'How Azan protects visitors: verified practitioners, permission for cultural material, no fear-based selling, POPIA-aware privacy.'],
  ['/admin', 'Ancestral Path — Operations Overview', 'How Azan content, services, enquiries and deploys are managed: GitHub pull requests, tests, then deployment after merge.']
];

// Every catalogue service gets its own page, generated from the catalogue in main.js (single source of truth).
const mainJs = await readFile(new URL('../main.js', import.meta.url), 'utf8');
const catalogueBlock = mainJs.match(/const serviceCatalog = \[([\s\S]*?)\n\];/)?.[1] || '';
const catalogueEntries = [...catalogueBlock.matchAll(/id: '([a-z-]+)'[^}]*?title: '([^']+)', summary: '([^']+)'/g)];
if (catalogueEntries.length !== 14) throw new Error(`Expected 14 catalogue services in main.js, found ${catalogueEntries.length}`);
const catalogueRoutes = catalogueEntries.map(([, id, title, summary]) => [`/services/catalogue/${id}`, `Ancestral Path — ${title}`, summary]);

const files = [];
async function collect(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = join(dir.pathname, entry.name);
    if (entry.isDirectory()) await collect(new URL(`file://${full}/`));
    if (entry.isFile() && entry.name.endsWith('.json')) files.push(full);
  }
}
await collect(root);
const pages = await Promise.all(files.map(async (file) => JSON.parse(await readFile(file, 'utf8'))));
pages.sort((a, b) => a.path.localeCompare(b.path));
const routes = [
  ...special.map(([path, title, description]) => ({ path, title, description })),
  ...catalogueRoutes.map(([path, title, description]) => ({ path, title, description })),
  ...pages.map((page) => ({ path: page.path, title: `Ancestral Path — ${page.title}`, description: page.intro }))
];
const uniquePaths = new Set(routes.map((route) => route.path));
if (uniquePaths.size !== routes.length) throw new Error('Duplicate route paths detected');
if (routes.length !== special.length + catalogueRoutes.length + pages.length) throw new Error('Route count mismatch');
await writeFile(new URL('manus-routes.json', publicDir), `${JSON.stringify({ routes }, null, 2)}\n`);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes.map(({ path }) => `  <url><loc>${siteOrigin}${path === '/' ? '/' : path}</loc></url>`).join('\n')}\n</urlset>\n`;
await writeFile(new URL('sitemap.xml', publicDir), sitemap);
await writeFile(new URL('robots.txt', publicDir), `User-agent: *\nAllow: /\nSitemap: ${siteOrigin}/sitemap.xml\n`);
console.log(`Synchronized ${routes.length} routes from ${files.length} content files at ${siteOrigin}.`);

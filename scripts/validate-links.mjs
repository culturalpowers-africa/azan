import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const routes = new Set(JSON.parse(readFileSync('public/manus-routes.json', 'utf8')).routes.map((r) => r.path));
const mainJs = readFileSync('main.js', 'utf8');
const indexHtml = readFileSync('index.html', 'utf8');
const errors = [];

const walk = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
  const full = join(dir, e.name);
  return e.isDirectory() ? walk(full) : [full];
});

// --- What the SPA router can render ---
const handled = new Set(['/']);
for (const m of mainJs.matchAll(/path === '(\/[^']*)'/g)) handled.add(m[1]);
const servicesBlock = mainJs.match(/const services = \{([\s\S]*?)\n\};/)?.[1] || '';
const serviceKeys = [...servicesBlock.matchAll(/^  (\w+): \{/gm)].map((m) => m[1]);
serviceKeys.forEach((k) => handled.add(`/services/${k}`));
const contentFiles = walk('content').filter((f) => f.endsWith('.json'));
for (const file of contentFiles) {
  const data = JSON.parse(readFileSync(file, 'utf8'));
  if (data && typeof data.path === 'string') handled.add(data.path);
}
routes.forEach((r) => { if (r.startsWith('/services/catalogue/')) handled.add(r); });

// --- Aliases registered in the router ---
const aliasBlock = mainJs.match(/const ROUTE_ALIASES = \{([^}]*)\}/)?.[1] || '';
const aliases = {};
for (const m of aliasBlock.matchAll(/'([^']+)':\s*'([^']+)'/g)) aliases[m[1]] = m[2];
for (const [from, to] of Object.entries(aliases)) {
  if (!routes.has(to)) errors.push(`alias ${from} -> ${to}: target is not a real route`);
  handled.add(from);
}

// --- 1. Every prerendered route must be renderable by the router (no in-app 404)
for (const r of routes) if (!handled.has(r)) errors.push(`route rendered as 404 by router: ${r}`);

// --- 2. Every /services/<key> the router serves must be a real route
for (const k of serviceKeys) if (!routes.has(`/services/${k}`)) errors.push(`/services/${k} handled by router but has no route`);

// --- 3. Every catalogue route id must exist in the service data
const dataText = `${mainJs}\n${readFileSync('data/services-additional.mjs', 'utf8')}`;
for (const r of routes) {
  if (!r.startsWith('/services/catalogue/')) continue;
  const id = r.split('/').pop();
  if (!dataText.includes(`'${id}'`) && !dataText.includes(`"${id}"`)) errors.push(`catalogue route without service data: ${id}`);
}

// --- 4. Every literal internal href must resolve
const staticFiles = new Set(['/favicon.ico', '/favicon.svg', '/favicon-32.png', '/apple-touch-icon.png', '/icon-192.png', '/icon-512.png', '/site.webmanifest', '/robots.txt', '/sitemap.xml', '/og-image.jpg']);
for (const f of staticFiles) if (!existsSync(`public${f}`)) errors.push(`static file missing: public${f}`);

const hrefs = new Set();
const collect = (text) => {
  for (const m of text.matchAll(/href="(\/[^"]*)"/g)) hrefs.add(m[1]);
  for (const m of text.matchAll(/href:\s*'(\/[^']*)'/g)) hrefs.add(m[1]);
  for (const m of text.matchAll(/routeHref\('(\/[^']*)'\)/g)) hrefs.add(m[1]);
};
collect(indexHtml); collect(mainJs);
for (const file of contentFiles) {
  const visit = (o) => {
    if (Array.isArray(o)) o.forEach(visit);
    else if (o && typeof o === 'object') for (const [k, v] of Object.entries(o)) {
      if ((k === 'path' || k === 'href') && typeof v === 'string' && v.startsWith('/')) hrefs.add(v);
      visit(v);
    }
  };
  visit(JSON.parse(readFileSync(file, 'utf8')));
}

const normalize = (h) => h.split('?')[0].split('#')[0].replace(/\/{2,}/g, '/').replace(/\/+$/, '').toLowerCase();
let checked = 0;
for (const h of hrefs) {
  if (h.includes('${') || h.startsWith('//') || h.startsWith('/manus-storage')) continue;
  const n = normalize(h);
  if (!n) continue;
  checked += 1;
  if (!routes.has(n) && !handled.has(n) && !staticFiles.has(n)) errors.push(`unresolved href: ${h}`);
}

// --- 5. Template patterns must have backing routes
if (![...routes].some((r) => r.startsWith('/services/catalogue/'))) errors.push('template /services/catalogue/${id} has no backing routes');

// --- 6. Home links must go to /, never #top (which re-renders the current page)
if (indexHtml.includes('href="#top"') || mainJs.includes('href="#top"')) errors.push('href="#top" found — Home links must point to /');

if (errors.length) {
  console.error(`Link validation failed (${errors.length}):\n${errors.map((e) => ` - ${e}`).join('\n')}`);
  process.exit(1);
}
console.log(`Links valid: ${checked} literal internal hrefs resolve; ${routes.size} routes all render (no in-app 404s); ${Object.keys(aliases).length} legacy aliases registered.`);

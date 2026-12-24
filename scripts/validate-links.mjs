import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { ADDITIONAL_SERVICES } from '../data/services-additional.mjs';

const routes = new Set(JSON.parse(readFileSync('public/manus-routes.json', 'utf8')).routes.map((r) => r.path));
const mainJs = readFileSync('main.js', 'utf8');
const indexHtml = readFileSync('index.html', 'utf8');
const errors = [];

const walk = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
  const full = join(dir, e.name);
  return e.isDirectory() ? walk(full) : [full];
});

// --- What the SPA router can render — derived strictly from routeContent's own source ---
const routeContentBody = mainJs.match(/const routeContent = \(path\) => \{([\s\S]*?)\n\};/)?.[1] || '';
if (!routeContentBody) errors.push('could not locate routeContent in main.js — validator cannot prove routes render');
const handled = new Set();
for (const m of routeContentBody.matchAll(/path === '(\/[^']*)'/g)) handled.add(m[1]);
if (!handled.has('/')) errors.push("routeContent does not handle '/' — client-side Home navigation (logo, Home tab, back button) renders the 404 page");
if (handled.has('/') && !/return homeMarkup/.test(routeContentBody)) errors.push("routeContent '/' branch must return homeMarkup (the captured home shell)");

const servicesBlock = mainJs.match(/const services = \{([\s\S]*?)\n\};/)?.[1] || '';
const serviceKeys = [...servicesBlock.matchAll(/^  (\w+): \{/gm)].map((m) => m[1]);
serviceKeys.forEach((k) => handled.add(`/services/${k}`));

// Content pages: mirror the runtime glob exactly (content/pages/**/*.json)
const contentFiles = walk('content/pages').filter((f) => f.endsWith('.json'));
for (const file of contentFiles) {
  const data = JSON.parse(readFileSync(file, 'utf8'));
  if (data && typeof data.path === 'string') handled.add(data.path);
  else errors.push(`content page without a path field: ${file}`);
}

// Defined catalogue services: 14 signature (serviceCatalog in main.js) + 66 additional (data file)
const catalogBlock = mainJs.match(/const serviceCatalog = \[([\s\S]*?)\n\];/)?.[1] || '';
const signatureIds = [...catalogBlock.matchAll(/id: '([^']+)'/g)].map((m) => m[1]);
if (signatureIds.length !== 14) errors.push(`expected 14 signature services in serviceCatalog, found ${signatureIds.length}`);
const definedIds = new Set([...signatureIds, ...ADDITIONAL_SERVICES.map((s) => s.id)]);
definedIds.forEach((id) => handled.add(`/services/catalogue/${id}`));
const routeCatalogueIds = new Set([...routes].filter((r) => r.startsWith('/services/catalogue/')).map((r) => r.split('/').pop()));
for (const id of definedIds) if (!routeCatalogueIds.has(id)) errors.push(`defined service ${id} renders in the app but has no prerendered route`);
for (const id of routeCatalogueIds) if (!definedIds.has(id)) errors.push(`catalogue route ${id} is not a defined service (would 404 in the router)`);

// catalogueByKey targets in detailPage must be real signature services
const byKey = mainJs.match(/const catalogueByKey = \{([^}]*)\}/)?.[1] || '';
for (const m of byKey.matchAll(/'([^']+)'/g)) if (!signatureIds.includes(m[1])) errors.push(`catalogueByKey target ${m[1]} is not in serviceCatalog`);

// Database-driven slugs (481 generated pathways) must never become hrefs — they are not defined services
if (mainJs.includes('/services/catalogue/${entry')) errors.push('expanded pathway slug used as a catalogue href — database slugs are not defined services and 404');
if (mainJs.includes('/services/catalogue/${slug')) errors.push('raw slug used as a catalogue href — database slugs are not defined services and 404');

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

// --- 3. Every literal internal href must resolve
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
      if (k === 'items' && Array.isArray(v)) v.forEach((item) => { if (item && typeof item === 'object' && typeof item.path === 'string' && item.path.startsWith('/')) hrefs.add(item.path); });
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

// --- 4. Template patterns must have backing routes
if (![...routes].some((r) => r.startsWith('/services/catalogue/'))) errors.push('template /services/catalogue/${id} has no backing routes');

// --- 5. Home links must go to /, never #top (which re-renders the current page)
if (indexHtml.includes('href="#top"') || mainJs.includes('href="#top"')) errors.push('href="#top" found — Home links must point to /');

// --- Subdomain entry points: targets must be real, rendering routes ---
const subBlock = mainJs.match(/const SUBDOMAIN_ROUTES = \{([^}]*)\}/)?.[1] || '';
const subdomainRoutes = {};
for (const m of subBlock.matchAll(/(\w+):\s*'([^']+)'/g)) subdomainRoutes[m[1]] = m[2];
if (!Object.keys(subdomainRoutes).length) errors.push('SUBDOMAIN_ROUTES not found in main.js — subdomain entry points are not wired');
for (const [sub, target] of Object.entries(subdomainRoutes)) {
  if (!routes.has(target)) errors.push(`subdomain ${sub}.azan.co.za -> ${target}: target is not a real route`);
  if (!handled.has(target)) errors.push(`subdomain ${sub}.azan.co.za -> ${target}: target does not render in the router`);
}
const usedSubs = new Set();
for (const m of `${indexHtml}\n${mainJs}`.matchAll(/data-subdomain="([^"]+)"/g)) if (/^[a-z][a-z0-9-]*$/.test(m[1])) usedSubs.add(m[1]);
for (const m of mainJs.matchAll(/\bsub: '([^']+)'/g)) usedSubs.add(m[1]);
for (const s of usedSubs) if (!(s in subdomainRoutes)) errors.push(`data-subdomain="${s}" has no entry in SUBDOMAIN_ROUTES`);
if (/href="https:\/\/[a-z]+\.azan\.co\.za\//.test(indexHtml)) errors.push('hardcoded subdomain href in index.html — use data-subdomain + live probe instead');
// Hero counters in index.html must state the true numbers
const heroCounts = [...indexHtml.matchAll(/data-count="(\d+)"/g)].map((m) => Number(m[1]));
if (heroCounts.join() !== [definedIds.size, 499, routes.size].join()) errors.push(`hero data-count values [${heroCounts}] do not match truth [${definedIds.size}, 499, ${routes.size}]`);



if (errors.length) {
  console.error(`Link validation failed (${errors.length}):\n${errors.map((e) => ` - ${e}`).join('\n')}`);
  process.exit(1);
}
console.log(`Links valid: ${checked} literal internal hrefs resolve; ${routes.size} routes all render (incl. / via homeMarkup); ${definedIds.size} defined services match their routes; ${Object.keys(aliases).length} legacy aliases registered; ${Object.keys(subdomainRoutes).length} subdomains map to real routes.`);

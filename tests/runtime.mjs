// Runtime browser test: loads the real built bundle in a simulated browser,
// visits every route directly, clicks every discovered internal link, and
// exercises the interactive widgets. Run twice: offline mode (no cloud keys)
// and live mode (Supabase keys baked in, network stubbed with fixtures).
// Any in-app 404, missing page, or uncaught JS error fails the run.
import { JSDOM, VirtualConsole } from 'jsdom';
import { readFileSync, readdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

const failures = [];
const notes = [];
const fail = (where, problem) => failures.push(`[${where}] ${problem}`);
const note = (msg) => notes.push(msg);

const LIVE_ROUTES = ['/', '/guidance', '/culture', '/learn', '/booking', '/account', '/practitioners', '/admin', '/resources', '/services/love', '/services/catalogue/dreams', '/faq', '/dreams', '/contact', '/trust'];

// --- Fixtures for the stubbed Supabase REST API (live mode) ---
const REAL_DIVISIONS = ['Relationships & Family', 'Spiritual Reflection & Personal Guidance', 'African Heritage & Culture', 'Purpose & Personal Development', 'Ancestral Heritage & Reflection', 'African Learning & Community'];
const REAL_CATEGORIES = ['Relationships', 'Ancestral work', 'Reflection', 'Purpose', 'Grounding', 'Learning'];
const REAL_IMAGE_KEYS = ['ancestors', 'business', 'communication', 'community', 'dreams', 'dreamsnight', 'future', 'gathering', 'hands', 'lineage', 'marriage', 'newlove', 'opportunity', 'protection', 'reflection', 'release'];
const serviceRows = Array.from({ length: 405 }, (_, i) => ({
  slug: `gen-pathway-${i}`,
  title: `Guided pathway ${i} — ${REAL_CATEGORIES[i % 6]}`,
  division: REAL_DIVISIONS[i % 6],
  category: REAL_CATEGORIES[i % 6],
  problem: i % 7 === 0 ? null : `Problem theme ${i}`,
  summary: `Reflective pathway for ${i % 7 === 0 ? 'Guided pathway ' + i : 'Problem theme ' + i}: a calm, culturally respectful conversation and practical next steps.`,
  suitable_for: i % 5 === 0 ? '' : 'Anyone seeking reflective guidance',
  includes: i % 4 === 0 ? [] : ['A guided conversation'],
  duration_minutes: i % 9 === 0 ? 45 : null,
  image_key: REAL_IMAGE_KEYS[i % 16],
}));
const FIXTURES = {
  guides: [{ slug: 'test-guide', kind: 'practice', title: 'Grounding at home', division: 'Reflection', summary: 'A simple grounding practice.', steps: ['Breathe slowly', 'Notice your surroundings'], prompts: ['What feels steady right now?'], cultural_context: '', image_key: 'gathering', sensitivity: 'standard' }],
  learning_items: [
    { kind: 'course', title: 'Beginning with family memory', audience: 'Adults exploring lineage', format: 'Articles and guided prompts', media_key: null },
    { kind: 'workshop', title: 'Boundaries in love and family', audience: 'Couples and families', format: 'Workshop format in development', media_key: null },
    { kind: 'article', title: 'Keeping a dream journal', audience: 'Anyone', format: 'Article with nightly prompts', media_key: 'dreamsnight' },
    { kind: 'article', title: 'A grounding routine for busy weeks', audience: 'Anyone feeling scattered', format: 'Article', media_key: null },
  ],
  services: serviceRows,
  practitioners: [], favourites: [], bookings: [], journal_entries: [], profiles: [],
  support_requests: [], consents: [], user_roles: [], reviews: [], session_notes: [], audit_logs: [],
};
const makeFetch = (probeText = 'AZAN-SUBDOMAIN-OK') => async (url) => {
  const u = String(url);
  if (u.includes('/azan-probe.txt')) return { ok: true, status: 200, headers: { get: () => null }, json: async () => ({}), text: async () => probeText };
  let body = [];
  const table = u.match(/\/rest\/v1\/([a-z_]+)/)?.[1];
  if (table && table in FIXTURES) body = FIXTURES[table];
  else if (u.includes('/auth/v1/')) body = {};
  const text = JSON.stringify(body);
  return { ok: true, status: 200, headers: { get: () => null }, json: async () => JSON.parse(text), text: async () => text };
};

let shellHtml = '';
let URL_BASE = ''; // '/azan' during the GitHub Pages base-path pass
let bundle = '';
const settle = async () => { for (let i = 0; i < 6; i += 1) await new Promise((r) => setTimeout(r, 15)); };
const stripUrlBase = (p) => (URL_BASE && p.startsWith(URL_BASE) ? p.slice(URL_BASE.length) || '/' : p);

function loadPage(path, origin, probeText) {
  const errors = [];
  const opened = [];
  const vc = new VirtualConsole();
  vc.on('jsdomError', (e) => {
    const m = e.detail?.message || e.message || '';
    if (!/not implemented/i.test(m)) errors.push(`jsdom: ${m}`);
  });
  const dom = new JSDOM(shellHtml, {
    url: `${origin || 'http://127.0.0.1:4173'}${URL_BASE}${path}`,
    runScripts: 'outside-only',
    pretendToBeVisual: true,
    virtualConsole: vc,
    beforeParse(window) {
      window.matchMedia = (q) => ({ matches: false, media: q, onchange: null, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {}, dispatchEvent() { return false; } });
      window.scrollTo = () => {};
      if (window.HTMLElement) window.HTMLElement.prototype.scrollIntoView = () => {};
      window.open = (u) => { opened.push(String(u)); return null; };
      window.IntersectionObserver = class { constructor(cb) { this.cb = cb; } observe(el) { try { this.cb([{ isIntersecting: true, target: el }], this); } catch {} } unobserve() {} disconnect() {} takeRecords() { return []; } };
      window.ResizeObserver = class { observe() {} unobserve() {} disconnect() {} };
      const ctx2d = new Proxy({}, { get: (t, p) => (p === 'canvas' ? null : () => undefined), set: () => true });
      window.HTMLCanvasElement.prototype.getContext = (type) => (type === '2d' ? ctx2d : null);
      window.fetch = makeFetch(probeText);
      window.addEventListener('error', (e) => errors.push(e.message || 'window error'));
      window.addEventListener('unhandledrejection', (e) => errors.push(`unhandledrejection: ${e.reason?.message || e.reason}`));
    },
  });
  try { dom.window.eval(bundle); } catch (e) { errors.push(`bundle eval: ${e.message}`); }
  return { dom, window: dom.window, errors, opened };
}

const ROUTE_404 = '.route-not-found';
async function checkPage(path, errors, window) {
  await settle();
  const doc = window.document;
  const main = doc.querySelector('#main-content');
  const problems = [...new Set(errors)];
  if (main?.querySelector(ROUTE_404)) problems.push('renders the in-app 404 page');
  if (!main?.querySelector('h1')?.textContent?.trim()) problems.push('no h1 rendered');
  if (!doc.title?.trim()) problems.push('document title not set');
  return problems;
}

const fillForm = (window, form) => {
  form.querySelectorAll('input, select, textarea').forEach((el) => {
    const type = (el.getAttribute('type') || '').toLowerCase();
    if (el.tagName === 'SELECT') { const opt = [...el.options].find((o) => o.value) || el.options[0]; if (opt) el.value = opt.value; }
    else if (type === 'checkbox' || type === 'radio') el.checked = true;
    else if (type === 'date') el.value = '2027-03-01';
    else if (type === 'time') el.value = '10:00';
    else if (type.startsWith('datetime')) el.value = '2027-03-01T10:00';
    else if (type === 'email') el.value = 'test@example.com';
    else if (type === 'tel') el.value = '+27123456789';
    else if (type !== 'hidden' && type !== 'submit' && type !== 'button') el.value = el.value || 'Test';
    el.dispatchEvent(new window.Event('input', { bubbles: true }));
    el.dispatchEvent(new window.Event('change', { bubbles: true }));
  });
};
const submitForm = (window, form) => form.dispatchEvent(new window.Event('submit', { bubbles: true, cancelable: true }));

async function widgetTests(mode) {
  const where = `${mode} widgets`;
  const fresh = async (path) => { const ctx = loadPage(path); await settle(); return ctx; };
  const done = (ctx) => { [...new Set(ctx.errors)].forEach((e) => fail(where, e)); ctx.dom.window.close(); };

  
  { // Hero counters must settle exactly on their targets (no overshoot)
    const ctx = await fresh('/');
    const counters = [...ctx.window.document.querySelectorAll('[data-count]')];
    if (!counters.length) fail(where, 'no [data-count] elements on home');
    const deadline = Date.now() + 3000;
    while (Date.now() < deadline && !counters.every((el) => el.textContent === el.dataset.count)) {
      await new Promise((r) => setTimeout(r, 100));
    }
    counters.forEach((el) => {
      if (el.textContent !== el.dataset.count) fail(where, `counter settled at "${el.textContent}", expected ${el.dataset.count}`);
    });
    done(ctx);
  }


  { // Service detail must never repeat the same list under two headings
    const ctx = await fresh('/services/catalogue/dreams');
    const groups = [...ctx.window.document.querySelectorAll('.detail-main .detail-notes')].map((el) => el.textContent.replace(/\s+/g, ' ').trim());
    const seen = new Set();
    groups.forEach((g) => { if (seen.has(g)) fail(where, 'service detail repeats an identical list block'); seen.add(g); });
    done(ctx);
  }
  { // Expanded pathway cards must not all share one templated summary
    const ctx = await fresh('/guidance');
    const summaries = [...ctx.window.document.querySelectorAll('.expanded-card h3 + p')].map((el) => el.textContent.trim());
    const distinct = new Set(summaries).size;
    if (distinct < 5) fail(where, `expanded pathway summaries look templated (${distinct} distinct of ${summaries.length})`);
    done(ctx);
  }

  { // Bottom tab bar taps must navigate via the SPA click path (direct loads alone do not prove this)
    const ctx = await fresh('/');
    const doc = ctx.window.document;
    const tabs = [
      ['Explore', '/divisions', 'Six divisions'],
      ['Services', '/guidance', 'Choose the question'],
      ['Bookings', '/booking', 'Choose a service'],
      ['Account', '/account', 'Your space'],
      ['Home', '/', 'inner wisdom'],
    ];
    for (const [tab, href, needle] of tabs) {
      const link = doc.querySelector(`.mobile-tabbar a[data-tab="${tab}"]`);
      if (!link) { fail(where, `mobile tab bar is missing the ${tab} tab`); continue; }
      link.click();
      await settle();
      const h1 = doc.querySelector('main h1')?.textContent || '';
      if (stripUrlBase(ctx.window.location.pathname) !== href) fail(where, `tapping ${tab} left URL at ${ctx.window.location.pathname}, expected ${href}`);
      if (!h1.includes(needle)) fail(where, `tapping ${tab} did not render its page (h1="${h1.replace(/\s+/g, ' ').trim().slice(0, 50)}")`);
    }
    done(ctx);
  }
  { // Breadcrumbs: every non-home page carries a Home trail with aria-current
    const ctx = await fresh('/culture');
    await settle();
    const crumbs = ctx.window.document.querySelectorAll('.breadcrumbs ol li');
    if (crumbs.length < 2) fail(where, 'culture page has no breadcrumb trail');
    if (!ctx.window.document.querySelector('.breadcrumbs [aria-current="page"]')) fail(where, 'breadcrumb is missing aria-current="page"');
    done(ctx);
  }
  { // Picture zoom viewer + organised footer (v1.17.3)
    const ctx = await fresh('/');
    await settle();
    const doc = ctx.window.document;
    const chips = doc.querySelectorAll('.zoom-chip');
    if (chips.length < 8) fail(where, `home pictures have too few zoom buttons (${chips.length})`);
    chips[0]?.click();
    await settle();
    const lb = doc.querySelector('.image-lightbox');
    if (!lb) fail(where, 'picture zoom viewer was not created');
    else {
      if (lb.hidden) fail(where, 'clicking a zoom button did not open the picture viewer');
      const img = lb.querySelector('.lb-img');
      if (!img?.getAttribute('src')) fail(where, 'picture viewer opened without an image');
      lb.querySelector('.lb-close')?.click();
      if (!lb.hidden) fail(where, 'picture viewer did not close');
    }
    const cols = doc.querySelectorAll('.footer-links > div');
    if (cols.length !== 4) fail(where, `footer must be organised into 4 link groups, found ${cols.length}`);
    if (!doc.querySelector('.footer-contact a[href^="https://wa.me/"]')) fail(where, 'footer is missing its WhatsApp contact block');
    [...cols].forEach((col, i) => { if (!col.querySelector('strong') || !col.querySelector('a')) fail(where, `footer group ${i + 1} is missing a heading or links`); });
    if (doc.querySelectorAll('.heritage-gallery figure[data-zoom]').length < 6) fail(where, 'home heritage gallery has fewer than 6 zoomable pictures');
    const ctx2 = await fresh('/culture');
    await settle();
    if (ctx2.window.document.querySelectorAll('.area-media').length < 5) fail(where, 'culture region cards are missing their pictures');
    done(ctx2);
    done(ctx);
  }
  { // Menu toggle + theme toggle + hero form on home
    const ctx = await fresh('/');
    const doc = ctx.window.document;
    const menuBtn = doc.querySelector('.menu-toggle');
    if (menuBtn) {
      menuBtn.click(); await settle();
      if (!doc.querySelector('#primary-navigation')?.classList.contains('is-open')) fail(where, 'menu toggle did not open the navigation');
      menuBtn.click(); await settle();
      if (doc.querySelector('#primary-navigation')?.classList.contains('is-open')) fail(where, 'menu toggle did not close the navigation');
    } else note('no .menu-toggle on home');
    const themeBtn = doc.querySelector('.theme-toggle');
    if (themeBtn) {
      const before = doc.documentElement.dataset.theme || '';
      themeBtn.click(); await settle();
      if ((doc.documentElement.dataset.theme || '') === before) fail(where, 'theme toggle did not change the theme');
    }
    const heroForm = doc.querySelector('[data-hero-form]');
    if (heroForm) {
      fillForm(ctx.window, heroForm);
      submitForm(ctx.window, heroForm);
      await settle();
      if (!ctx.opened.some((u) => u.startsWith('https://wa.me/'))) fail(where, 'hero form did not open the WhatsApp enquiry');
    }
    const inquiryForm = doc.querySelector('[data-inquiry-form]');
    if (inquiryForm) { fillForm(ctx.window, inquiryForm); submitForm(ctx.window, inquiryForm); await settle(); }
    done(ctx);
  }

  { // Popstate back-to-home + logo home (the v1.14.2 regression) + tab bar + header nav
    const ctx = await fresh('/culture');
    const { window } = ctx; const doc = window.document;
    window.history.pushState({}, '', `${URL_BASE}/`);
    window.dispatchEvent(new window.PopStateEvent('popstate'));
    await settle();
    if (doc.querySelector(ROUTE_404)) fail(where, 'browser Back to / rendered the 404 page');
    if (!doc.title.includes('Home')) fail(where, `browser Back to / set wrong title: ${doc.title}`);
    const logo = doc.querySelector('.brand');
    if (logo) { logo.click(); await settle(); if (doc.querySelector(ROUTE_404)) fail(where, 'logo click rendered the 404 page'); }
    done(ctx);
  }
  {
    const ctx = await fresh('/');
    const doc = ctx.window.document;
    for (const a of doc.querySelectorAll('.mobile-tabbar a[href^="/"]')) {
      a.click(); await settle();
      if (doc.querySelector(ROUTE_404)) fail(where, `mobile tab ${a.getAttribute('href')} rendered the 404 page`);
    }
    const navLinks = [...doc.querySelectorAll('.site-nav a[href^="/"]')];
    for (const a of navLinks) {
      a.click(); await settle();
      if (doc.querySelector(ROUTE_404)) fail(where, `header nav ${a.getAttribute('href')} rendered the 404 page`);
    }
    done(ctx);
  }

  { // Guidance: catalogue filter, pop-outs, favourite, path finder
    const ctx = await fresh('/guidance');
    const { window } = ctx; const doc = window.document;
    const chip = doc.querySelector('[data-catalog-filter]:not([data-catalog-filter="All"])');
    if (chip) {
      chip.click(); await settle();
      const hidden = doc.querySelectorAll('[data-catalog-card][hidden]').length;
      if (!hidden) fail(where, 'catalogue filter chip hid no cards');
    } else note('no catalogue filter chips on /guidance');
    const pop = doc.querySelector('[data-catalog-popout]');
    if (pop) {
      pop.click(); await settle();
      const content = doc.querySelector('[data-modal-content]');
      if ((content?.textContent || '').trim().length < 50) fail(where, 'catalogue pop-out did not fill the modal');
      doc.querySelector('[data-modal-close]')?.click(); await settle();
    } else note('no catalogue pop-out on /guidance');
    const exp = doc.querySelector('[data-expanded-popout]');
    if (exp) {
      exp.click(); await settle();
      const content = doc.querySelector('[data-modal-content]');
      if ((content?.textContent || '').trim().length < 50) fail(where, 'expanded pathway pop-out did not fill the modal');
      doc.querySelector('[data-modal-close]')?.click(); await settle();
    } else note('no expanded pop-out on /guidance');
    const fav = doc.querySelector('[data-favourite]');
    if (fav) { fav.click(); await settle(); }
    done(ctx);
  }

  { // Resources library search
    const ctx = await fresh('/resources');
    const doc = ctx.window.document;
    const input = doc.querySelector('[data-library-search]');
    if (input) {
      input.value = 'zzzz-no-match-zzzz';
      input.dispatchEvent(new ctx.window.Event('input', { bubbles: true }));
      await settle();
      const visible = [...doc.querySelectorAll('[data-library-card]')].filter((c) => !c.hidden).length;
      if (visible !== 0) fail(where, `library search no-match still showed ${visible} cards`);
      input.value = '';
      input.dispatchEvent(new ctx.window.Event('input', { bubbles: true }));
      await settle();
    } else note('no library search on /resources');
    done(ctx);
  }

  { // Booking form
    const ctx = await fresh('/booking');
    const form = ctx.window.document.querySelector('[data-booking-form]');
    if (!form) fail(where, 'booking form [data-booking-form] missing on /booking');
    else {
      fillForm(ctx.window, form);
      submitForm(ctx.window, form);
      await settle();
      if (ctx.window.document.querySelector(ROUTE_404)) fail(where, 'booking submit rendered the 404 page');
      note(`booking submit opened: ${ctx.opened.length ? ctx.opened[0].slice(0, 60) : '(no window.open)'}`);
    }
    done(ctx);
  }

  { // Dream journal
    const ctx = await fresh('/dreams');
    const form = ctx.window.document.querySelector('[data-dream-form]');
    if (!form) note('no dream form on /dreams');
    else {
      const before = ctx.window.localStorage.length;
      fillForm(ctx.window, form);
      submitForm(ctx.window, form);
      await settle();
      const after = ctx.window.localStorage.length;
      if (after <= before) note('dream save did not change localStorage length (may use existing key)');
      if (ctx.window.document.querySelector(ROUTE_404)) fail(where, 'dream save rendered the 404 page');
    }
    done(ctx);
  }

  { // Account consent + auth form (live mode exercises the stubbed auth endpoint)
    const ctx = await fresh('/account');
    const doc = ctx.window.document;
    const consent = doc.querySelector('[data-account-consent]');
    if (consent) { consent.click(); await settle(); }
    const authForm = doc.querySelector('[data-auth-form]');
    if (authForm && mode === 'live') {
      fillForm(ctx.window, authForm);
      const signup = authForm.querySelector('[data-auth-action="signup"]');
      (signup || authForm.querySelector('[data-auth-action="signin"]'))?.click();
      await settle();
    }
    done(ctx);
  }

  if (mode === 'live') {
    const ctx = await fresh('/culture');
    const doc = ctx.window.document;
    const guideBtn = doc.querySelector('[data-guide-popout]');
    if (!guideBtn) fail(where, 'live guides grid rendered no guide pop-out button (fixture guides missing)');
    else {
      guideBtn.click(); await settle();
      const content = doc.querySelector('[data-modal-content]');
      if (!(content?.textContent || '').includes('Grounding at home')) fail(where, 'guide pop-out did not show the fixture guide');
    }
    done(ctx);
    const learn = await fresh('/learn');
    if (!learn.window.document.querySelector('.learn-card')) fail(where, 'live learning library rendered no cards (fixture missing)');
    const mediaUrls = new Set([...learn.window.document.querySelectorAll('.learn-card [style]')].map((el) => el.getAttribute('style')));
    if (mediaUrls.size < 2) fail(where, `live learning cards share a single image (${mediaUrls.size} distinct)`);
    done(learn);
  }
}


async function subdomainTests() {
  const src = readFileSync('main.js', 'utf8');
  const block = src.match(/const SUBDOMAIN_ROUTES = \{([^}]*)\}/)?.[1] || '';
  const map = {};
  for (const m of block.matchAll(/(\w+):\s*'([^']+)'/g)) map[m[1]] = m[2];
  const entries = Object.entries(map);
  if (!entries.length) { fail('subdomains', 'SUBDOMAIN_ROUTES not found in main.js'); return; }
  for (const [sub, route] of entries) {
    const expected = loadPage(route);
    await settle();
    const expH1 = expected.window.document.querySelector('#main-content h1')?.textContent?.trim();
    expected.dom.window.close();
    const ctx = loadPage('/', `https://${sub}.azan.co.za`);
    await settle();
    const problems = await checkPage(`${sub}.azan.co.za/`, ctx.errors, ctx.window);
    problems.forEach((pr) => fail(`subdomain ${sub}.azan.co.za`, pr));
    const h1 = ctx.window.document.querySelector('#main-content h1')?.textContent?.trim();
    if (h1 !== expH1) fail(`subdomain ${sub}.azan.co.za`, `root renders "${h1}" but ${route} renders "${expH1}"`);
    ctx.dom.window.close();
  }
  // Probe flip: on the apex host with a reachable subdomain, nav links go pretty.
  const apex = loadPage('/account', 'https://www.azan.co.za');
  await settle(); await settle();
  const flipped = apex.window.document.querySelector('[data-subdomain="account"]');
  if (!flipped) fail('subdomain flip', 'no [data-subdomain="account"] link rendered');
  else if (flipped.getAttribute('href') !== 'https://account.azan.co.za/') fail('subdomain flip', `account link href=${flipped.getAttribute('href')} (expected https://account.azan.co.za/ after live probe)`);
  apex.dom.window.close();
  // Negative: non-AZAN hosts always keep working path links.
  const local = loadPage('/account');
  await settle();
  const localLink = local.window.document.querySelector('[data-subdomain="account"]');
  if (localLink && localLink.getAttribute('href') !== '/account') fail('subdomain flip', `non-AZAN host link unexpectedly flipped: ${localLink.getAttribute('href')}`);
  local.dom.window.close();
  // Negative: a parked answering host (no probe token) must never flip links.
  const parked = loadPage('/account', 'https://www.azan.co.za', 'PARKED - this domain is for sale');
  await settle(); await settle();
  const parkedLink = parked.window.document.querySelector('[data-subdomain="account"]');
  if (parkedLink && parkedLink.getAttribute('href') !== '/account') fail('subdomain flip', `parked host flipped link to ${parkedLink.getAttribute('href')} without probe token`);
  parked.dom.window.close();
  note(`subdomain pass: ${entries.length} entry points render their sections at the root; probe flip verified`);
}

async function runPass(mode) {
  URL_BASE = mode === 'base' ? '/azan' : '';
  shellHtml = readFileSync('dist/index.html', 'utf8');
  const bundleFile = readdirSync('dist/assets').find((f) => /^index-.*\.js$/.test(f));
  if (!bundleFile) { fail(mode, 'no built JS bundle in dist/assets'); return; }
  bundle = readFileSync(`dist/assets/${bundleFile}`, 'utf8');
  const allRoutes = JSON.parse(readFileSync('public/manus-routes.json', 'utf8')).routes.map((r) => r.path);
  const routes = mode === 'live' ? LIVE_ROUTES : allRoutes;
  const discovered = new Map(); // href pathname -> source route

  for (const path of routes) {
    const { dom, window, errors } = loadPage(path);
    const problems = await checkPage(path, errors, window);
    problems.forEach((p) => fail(`${mode} direct ${path}`, p));
    window.document.querySelectorAll('a[href^="/"]').forEach((a) => {
      try {
        const u = new window.URL(a.getAttribute('href'), 'http://127.0.0.1:4173');
        const cleanPath = stripUrlBase(u.pathname);
        if (!discovered.has(cleanPath)) discovered.set(cleanPath, path);
      } catch { /* ignore */ }
    });
    dom.window.close();
  }

  // Click-through: every discovered internal target that is not a canonical route
  // (canonical routes are already proven by direct load; these are runtime-built links)
  const canonical = new Set(allRoutes);
  let clicked = 0;
  for (const [target, source] of discovered) {
    if (canonical.has(target) || target.startsWith('/assets/') || target.startsWith('/manus-storage')) continue;
    const { dom, window, errors } = loadPage(source);
    await settle();
    const anchor = [...window.document.querySelectorAll('a[href^="/"]')].find((a) => {
      try { return stripUrlBase(new window.URL(a.getAttribute('href'), 'http://127.0.0.1:4173').pathname) === target; } catch { return false; }
    });
    if (!anchor) { note(`click-through ${target}: anchor not found on re-render of ${source}`); dom.window.close(); continue; }
    anchor.click();
    const problems = await checkPage(target, errors, window);
    problems.forEach((p) => fail(`${mode} click ${source} -> ${target}`, p));
    clicked += 1;
    dom.window.close();
  }
  note(`${mode} pass: visited ${routes.length} routes directly, click-tested ${clicked} non-canonical runtime links`);

  await widgetTests(mode);
  if (mode === 'offline') await subdomainTests();
}

function build(live, base = false) {
  const env = { ...process.env };
  if (live) { env.VITE_SUPABASE_URL = 'https://runtime-test.supabase.co'; env.VITE_SUPABASE_ANON_KEY = 'runtime-test-anon-key'; }
  else { delete env.VITE_SUPABASE_URL; delete env.VITE_SUPABASE_ANON_KEY; delete env.VITE_SUPABASE_PUBLISHABLE_KEY; }
  if (base) env.VITE_BASE_PATH = '/azan/'; else delete env.VITE_BASE_PATH;
  execFileSync(process.platform === 'win32' ? 'npm.cmd' : 'npm', ['run', 'build'], { stdio: 'pipe', env });
}

const args = process.argv.slice(2);
const doOffline = args.includes('--all') || args.includes('--offline') || (!args.includes('--live') && !args.includes('--offline') && !args.includes('--base'));
const doLive = args.includes('--all') || args.includes('--live');
const doBuild = args.includes('--build') || args.includes('--all');

if (doBuild && doOffline) { console.log('Building offline dist…'); build(false); }
if (doOffline) { console.log('Runtime pass: offline (no cloud config)…'); await runPass('offline'); }
if (doBuild && doLive) { console.log('Building live-mode dist (stubbed cloud)…'); build(true); }
if (doLive) { console.log('Runtime pass: live mode (stubbed Supabase fixtures)…'); await runPass('live'); }
const doBase = args.includes('--base');
if (doBase) {
  if (args.includes('--build')) { console.log('Building GitHub Pages base-path dist (/azan/)…'); build(false, true); }
  console.log('Runtime pass: base-path build (/azan/)…');
  await runPass('base');
}
if (args.includes('--all')) { console.log('Restoring plain dist…'); build(false); }

notes.forEach((n) => console.log(`  note: ${n}`));
if (failures.length) {
  console.error(`\nRUNTIME FAILURES (${failures.length}):`);
  failures.forEach((f) => console.error(` - ${f}`));
  process.exit(1);
}
console.log('\nRuntime tests passed: every visited route renders (no 404s, no JS errors), all runtime links resolve, widgets work.');
process.exit(0);

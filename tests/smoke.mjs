import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { spawn } from 'node:child_process';

const routes = JSON.parse(readFileSync('public/manus-routes.json', 'utf8')).routes;
const expectedRoutes = routes.map((route) => route.path);
assert.equal(expectedRoutes.length, 128, 'route manifest should contain all 128 platform pages (62 + 66 additional defined services)');
assert.ok(routes.every((route) => route.title && route.description), 'every route should include SEO metadata');
assert.ok(expectedRoutes.includes('/resources') && expectedRoutes.includes('/services/ancestors/lineage'), 'expanded content routes should be present');
for (const platformRoute of ['/divisions', '/culture', '/learn', '/practitioners', '/booking', '/account', '/trust', '/admin']) {
  assert.ok(expectedRoutes.includes(platformRoute), `${platformRoute} platform route should be present`);
}
for (const definedId of ['recurring-dream-guidance', 'ancestral-heritage-exploration', 'general-spiritual-consultation', 'spiritual-grounding-consultation', 'marriage-preparation-guidance', 'in-law-relationship-guidance', 'career-direction-guidance', 'personal-renewal-consultation', 'introduction-to-african-spiritual-traditions', 'follow-up-spiritual-consultation', 'buganda-spiritual-heritage-education']) {
  assert.ok(expectedRoutes.includes(`/services/catalogue/${definedId}`), `own service page should exist for ${definedId}`);
}
for (const catalogueId of ['dreams', 'love-clarity', 'marriage-support', 'family-peace', 'ancestral-connection', 'business-growth', 'protection-grounding', 'luck-opportunity', 'release-patterns', 'confidence', 'new-love', 'home-peace', 'jealousy-conflict', 'future-direction']) {
  assert.ok(expectedRoutes.includes(`/services/catalogue/${catalogueId}`), `own service page should exist for ${catalogueId}`);
}
assert.ok(existsSync('dist/index.html'), 'production build should emit dist/index.html');
assert.ok(existsSync('dist/404.html'), 'production build should emit a distinct 404.html');
assert.match(readFileSync('dist/404.html', 'utf8'), /route-not-found/, '404 page should contain the not-found section, not a silent copy of home');
const notFound = readFileSync('dist/404.html', 'utf8');
assert.match(notFound, /Page not found/, '404 page should identify the missing page');
const home = readFileSync('dist/index.html', 'utf8');
assert.match(home, /id="main-content"/, 'page should expose a main landmark');
assert.match(home, /https:\/\/wa\.me\/27732552543/, 'home page should expose the WhatsApp conversion path');
assert.match(home, /id="primary-navigation"/, 'page should expose the mobile navigation target');
assert.match(home, /theme-toggle/, 'page should expose the theme control');
assert.match(home, /route-announcer/, 'page should expose a route announcement region');
assert.match(home, /rel="icon"[^>]*favicon/, 'page should ship a favicon');
assert.match(home, /application\/ld\+json/, 'page should ship structured data');
assert.match(home, /concierge-pill/, 'page should expose the floating WhatsApp concierge pill');
assert.match(home, /og-image\.jpg/, 'page should reference a real social sharing image');
assert.ok(existsSync('public/og-image.jpg'), 'og-image.jpg should be bundled for social sharing');
assert.ok(existsSync('public/favicon.svg'), 'favicon.svg should be bundled');
assert.ok(existsSync('public/site.webmanifest'), 'web manifest should be bundled');
const js = readFileSync('main.js', 'utf8');
assert.match(js, /serviceCatalog/, 'the services catalogue should be data-driven');
assert.match(js, /carePromises/, 'the services hub should publish explicit care promises');
assert.match(js, /OUR REAL PROMISES/, 'the promises section should be rendered in the application');
assert.ok(!js.includes('campaignFlyer'), 'the services hub should not depend on a pushed campaign image');
assert.match(js, /14 cultural service pathways|serviceCatalog/, 'the complete cultural service catalogue should be wired into the client');
assert.match(js, /service-detail-page/, 'service detail pages should be wired into the client router');
assert.match(js, /IntersectionObserver/, 'scroll-reveal motion should use an observer');
assert.match(js, /canonicalizeBrowserPath/, 'repeated project prefixes should be canonicalized on load');
assert.match(js, /while \(hasBasePrefix/, 'base stripping should collapse repeated prefixes');
assert.match(js, /localStorage.*azan-theme|azan-theme.*localStorage/, 'theme preference should persist locally');
assert.match(js, /prefers-color-scheme/, 'theme should follow the phone/system setting automatically');
assert.match(js, /bindDreamJournal/, 'private dream journal should be wired');
assert.match(js, /bindPathFinder/, 'path finder should be wired');
assert.match(js, /data-catalog-filter/, 'catalogue filter chips should be rendered');
assert.match(js, /--tilt-x/, 'desktop 3D tilt should be wired');
assert.match(js, /--glare-x/, 'tilt glare highlight should follow the pointer');
assert.match(js, /bindHeroParallax/, 'hero mouse-depth parallax should be wired');
assert.ok(existsSync('docs/REQUEST-AUDIT.md'), 'request audit should be committed');
assert.ok(existsSync('docs/PHOTO-SHOOT-LIST.md'), 'real photo shoot list should be committed');
const homeCss = readFileSync('styles.css', 'utf8');
assert.match(home, /viewport-fit=cover/, 'viewport should cover notched phones');
assert.match(homeCss, /overflow-x: clip/, 'page should guard against horizontal overflow');
assert.match(homeCss, /MOBILE FIT SYSTEM/, 'mobile fit layer should be present');
assert.ok(existsSync('docs/MOBILE-FIT.md'), 'mobile fit notes should be committed');
assert.match(home, /feature-media/, 'home service cards should carry meaningful imagery');
assert.match(home, /marquee/, 'home should expose the gold marquee');
assert.match(home, /data-hero-particles/, 'hero should expose the particle canvas');
assert.match(js, /bindHeroParticles/, 'hero particles should be animated in JS');
assert.match(js, /bindMagnetic/, 'magnetic CTAs should be wired for desktop');
assert.match(js, /route-enter/, 'route transitions should be wired');
assert.ok(existsSync('.github/workflows/pr-and-production.yml'), 'PR test-all + production deploy workflow should exist');
assert.ok(existsSync('scripts/validate-images.mjs'), 'image validation script should exist');
assert.match(js, /division:/, 'catalogue services should carry platform division tags');
assert.ok(existsSync('docs/AZAN-PLATFORM-PLAN.md'), 'adopted platform plan should be committed');
assert.ok(existsSync('docs/SERVICE-CATALOGUE.md'), 'Phase 1 catalogue worksheet should be committed');
assert.ok(existsSync('docs/CULTURE-LIBRARY.md'), 'Phase 2 culture library structure should be committed');
assert.match(js, /catalogueDetailPage/, 'every catalogue service should render its own full service page');
assert.match(js, /planDivision:/, 'catalogue services should carry their platform-plan division');
assert.match(js, /platformDivisions/, 'the six platform divisions should be wired');
assert.match(js, /cultureAreas/, 'the cultural knowledge library research areas should be wired');
assert.match(js, /learningPaths/, 'the learning platform paths should be wired');
assert.match(js, /bindBookingForm/, 'the structured booking enquiry should be wired');
assert.match(js, /bindAccountTools/, 'the private account space tools should be wired');
assert.match(js, /azan-enquiries/, 'booking enquiry history should be kept on this device');
assert.match(js, /data-culture-search/, 'the culture library should be searchable');
assert.match(js, /mobile-tabbar/, 'mobile bottom tab bar should be wired');
assert.match(js, /tab-orb/, 'mobile tab bar should use 3D orb icons');
assert.match(home, /data-mobile-tabbar/, 'mobile tab bar mount should exist in the shell');
assert.doesNotMatch(home, /href="#top"/, 'Home links must point to / — #top re-renders the current page');
assert.ok(existsSync('dist/services/index.html'), 'legacy /services redirect stub should be built');
assert.match(js, /['"]\/services['"]:\s*['"]\/guidance['"]/, 'router alias /services -> /guidance should be wired');
assert.match(js, /if \(path === '\/'\) return homeMarkup;/, 'routeContent must render the home page for / — Home navigation must never show the 404 section');
assert.match(js, /const homeMarkup = main\?\.innerHTML/, 'home shell snapshot should be captured before the first render');
assert.match(js, /const SUBDOMAIN_ROUTES = \{/, 'subdomain entry points should be defined in main.js');
assert.match(js, /probeSubdomain/, 'subdomain links should flip only after a live probe');
assert.match(js, /AZAN-SUBDOMAIN-OK/, 'subdomain probe must verify our token file, not just any answering host');
assert.match(js, /forEach\(safeBind\)/, 'route binds must be failure-isolated so one broken widget cannot blank a page');
assert.match(js, /breadcrumbTrail/, 'every non-home page should render a breadcrumb trail');
assert.match(js, /related-grid/, 'service detail pages should link related services');
assert.match(js, /p >= 1 \? target : Math\.min\(target/, 'hero counters must be clamped to their exact targets');
assert.match(js, /data-subdomain/, 'subdomain nav attributes should be wired');
assert.match(readFileSync('index.html', 'utf8'), /data-subdomain="booking"/, 'header booking link should carry data-subdomain');
assert.match(home, /platform-band/, 'home should present the six platform divisions');
assert.match(home, /href="\/culture"/, 'home should link to the Culture Library');
assert.match(home, /href="\/learn"/, 'home should link to the learning hub');
assert.ok(existsSync('docs/ARCHITECTURE.md'), 'target architecture blueprint should be committed');
assert.ok(existsSync('docs/ADMIN.md'), 'administration operating manual should be committed');
assert.ok(existsSync('architecture/schema.sql'), 'database schema blueprint should be committed');
assert.ok(existsSync('architecture/api-contract.md'), 'API contract blueprint should be committed');
assert.ok(existsSync('scripts/validate-catalogue.mjs'), 'catalogue validation script should exist');
assert.ok(existsSync('scripts/validate-culture.mjs'), 'culture validation script should exist');
const expandedProblems = js.match(/const EXPANDED_PROBLEMS = \[([\s\S]*?)\n\];/)?.[1] || '';
const expandedFormats = js.match(/const EXPANDED_FORMATS = \[([\s\S]*?)\n\];/)?.[1] || '';
const expandedExtrasBlock = js.match(/const expandedExtras = \[([\s\S]*?)\n\];/)?.[1] || '';
const problemCount = [...expandedProblems.matchAll(/slug:/g)].length;
const formatCount = [...expandedFormats.matchAll(/slug:/g)].length;
const extrasCount = [...expandedExtrasBlock.matchAll(/slug:/g)].length;
assert.equal(problemCount, 37, 'expanded catalogue should carry 37 problem areas');
assert.equal(formatCount, 13, 'expanded catalogue should carry 13 session formats');
assert.equal(14 + problemCount * formatCount + extrasCount, 499, 'full catalogue should present 499 pathways');
assert.match(js, /openPathwayModal/, 'pathway pop-out cards should be wired');
assert.match(js, /data-expanded-popout/, 'expanded pathway cards should open pop-outs');
assert.match(js, /bookingServiceOptions/, 'booking should offer the full pathway library');
assert.match(js, /VITE_SUPABASE_URL/, 'Supabase cloud integration should be env-driven');
assert.match(js, /bindSupabaseAccount/, 'cloud account panel should be wired');
assert.match(js, /bindHeroThree/, 'Three.js hero layer should be wired');
assert.match(js, /data-favourite/, 'favourite pathways should be wired');
assert.match(js, /toggleFavourite/, 'favourite toggling should sync to Supabase when signed in');
assert.match(js, /openGuideModal/, 'culture guides should open as pop-outs');
assert.match(js, /data-cloud-bookings/, 'cloud booking history should be wired');
assert.match(js, /rest\/v1\/services/, 'the pathway library should load live rows from Supabase');
assert.match(home, /data-hero-three/, 'home should carry the Three.js hero canvas');
assert.match(home, /three@0\.152\.2/, 'home should load Three.js from the CDN');
assert.match(readFileSync('vercel.json', 'utf8'), /cdn\.jsdelivr\.net/, 'CSP should allow the Three.js CDN script');
assert.match(readFileSync('vercel.json', 'utf8'), /supabase\.co/, 'CSP should allow Supabase connections from the browser');
assert.match(js, /data-guides-grid/, 'culture page should surface the Supabase guides');
assert.match(js, /bindSupabaseGuides/, 'Supabase guides loader should be wired');
assert.match(js, /syncDreamToCloud/, 'dream journal should sync to the private cloud journal');
assert.match(js, /refreshSupabaseSession/, 'auth should refresh access tokens before expiry');
assert.match(js, /auth\/v1\/logout|signOutSupabase/, 'sign-out should call the Supabase logout endpoint');
assert.match(js, /grant_type=refresh_token/, 'refresh flow should use the refresh-token grant');
assert.match(js, /journalCloudConsent/, 'cloud journal sync should be explicit opt-in');
assert.match(js, /data-cloud-consent/, 'account should expose the cloud journal consent control');
assert.match(js, /zonedTimeToUtcIso/, 'booking times should convert with the chosen time zone');
assert.match(js, /preferred_date/, 'booking should persist the preferred date separately from the confirmed start');
assert.match(js, /bindAdminDashboard/, 'protected admin dashboard should be wired');
assert.match(js, /data-admin-root/, 'admin page should render the protected dashboard shell');
assert.match(js, /bindAccountDashboard/, 'customer dashboard (profile, support, reviews, practitioner space) should be wired');
assert.match(js, /data-support-form/, 'support request forms should be wired');
assert.match(js, /practitioner_availability/, 'practitioner availability should be wired');
assert.match(js, /definedServices/, 'the 80 defined services should drive pages, directory and booking');
assert.ok(existsSync('data/services-additional.mjs'), 'the 66 additional defined services data file should exist');
assert.ok(existsSync('docs/MASTER-CHECKLIST.md'), 'master implementation checklist should exist');
assert.ok(existsSync('supabase/migrations/20261215_v112_operations.sql'), 'v1.12 migration should be version-controlled');
assert.match(js, /spherePoints/, 'hero should render the real-time 3D sphere');
assert.match(home, /data-count="499"/, 'home should show the 499 pathway count');
assert.match(home, /data-count="80"/, 'home should show the 80 defined services count');
assert.match(home, /data-count="128"/, 'home should show the 128 page count');
assert.ok(existsSync('scripts/validate-expanded.mjs'), 'expanded catalogue validation script should exist');
assert.ok(existsSync('docs/SUPABASE.md'), 'Supabase setup documentation should be committed');
assert.match(js, /catalog-media/, 'every catalogue pathway should render a meaningful picture');
for (const serviceImage of ['service-marriage.jpg', 'service-gathering.jpg', 'service-communication.jpg', 'service-newlove.jpg', 'service-reflection.jpg', 'service-future.jpg', 'service-release.jpg', 'service-lineage.jpg', 'service-business.jpg', 'service-dreams-night.jpg']) {
  assert.ok(existsSync(`images/${serviceImage}`), `${serviceImage} should be bundled`);
  assert.match(js, new RegExp(serviceImage.replace('.', '\\.'), 'i'), `${serviceImage} should be wired into the app`);
}
assert.match(home, /data-path-finder/, 'home should expose the path finder');
assert.match(home, /scroll-progress/, 'home should expose the scroll progress hairline');
assert.ok(existsSync('vercel.json'), 'Vercel deployment config should be committed');
for (const extra of ['service-opportunity.jpg', 'service-hands.jpg']) {
  assert.ok(existsSync(`images/${extra}`), `${extra} should be bundled`);
}
assert.match(js, /library-count/, 'resource filtering should announce result counts');
for (const imageName of ['heritage-hero.jpg', 'heritage-community.jpg', 'heritage-family.jpg', 'heritage-portrait.jpg', 'heritage-ritual.jpg']) {
  assert.ok(existsSync(`images/${imageName}`), `${imageName} should be bundled in the repository`);
  assert.match(js, new RegExp(imageName.replace('.', '\\.'), 'i'), `${imageName} should be wired into the app`);
}
assert.equal(new Set(routes.map((route) => route.path)).size, routes.length, 'route paths should be unique');
for (const route of routes) {
  const routeDir = route.path === '/' ? 'dist' : `dist${route.path}`;
  assert.ok(existsSync(`${routeDir}/index.html`), `${route.path} should have a prerendered document`);
  const html = readFileSync(`${routeDir}/index.html`, 'utf8');
  const title = html.match(/<title>(.*?)<\/title>/)?.[1]?.replaceAll('&amp;', '&');
  assert.equal(title, route.title, `${route.path} should have a unique title`);
  assert.match(html, /rel="canonical"/, `${route.path} should have a canonical URL`);
  assert.match(html, /og:image[^>]*og-image\.jpg/, `${route.path} should reference the bundled OG image`);
}

const server = spawn('python3', ['-m', 'http.server', '4174', '--bind', '127.0.0.1'], { cwd: 'dist', stdio: 'ignore' });
const stop = () => server.kill('SIGTERM');
process.on('exit', stop);

let ready = false;
for (let attempt = 0; attempt < 30; attempt += 1) {
  try {
    const response = await fetch('http://127.0.0.1:4174/');
    if (response.ok) { ready = true; break; }
  } catch {}
  await new Promise((resolve) => setTimeout(resolve, 250));
}
assert.ok(ready, 'preview server should become ready');
for (const path of expectedRoutes) {
  const response = await fetch(`http://127.0.0.1:4174${path}`);
  assert.equal(response.status, 200, `${path} should resolve as a real production document`);
}
assert.ok(!existsSync('dist/does-not-exist/index.html'), 'unknown routes should not have generated documents');
const routeResponse = await fetch('http://127.0.0.1:4174/manus-routes.json');
assert.equal(routeResponse.status, 200, 'route manifest should be publicly served');
console.log(`Smoke tests passed: ${expectedRoutes.length} prerendered routes, distinct 404, SEO metadata, assets, and preview behavior.`);
stop();

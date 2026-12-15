import './styles.css';
import heroImage from './images/heritage-hero.jpg';
import communityImage from './images/heritage-community.jpg';
import familyImage from './images/heritage-family.jpg';
import portraitImage from './images/heritage-portrait.jpg';
import ritualImage from './images/heritage-ritual.jpg';
import opportunityImage from './images/service-opportunity.jpg';
import handsImage from './images/service-hands.jpg';
import marriageImage from './images/service-marriage.jpg';
import gatheringImage from './images/service-gathering.jpg';
import communicationImage from './images/service-communication.jpg';
import newloveImage from './images/service-newlove.jpg';
import reflectionImage from './images/service-reflection.jpg';
import futureImage from './images/service-future.jpg';
import releaseImage from './images/service-release.jpg';
import lineageImage from './images/service-lineage.jpg';
import businessImage from './images/service-business.jpg';
import dreamsNightImage from './images/service-dreams-night.jpg';

const BASE_PREFIX = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');
const hasBasePrefix = (path) => BASE_PREFIX && BASE_PREFIX !== '/' && (path === BASE_PREFIX || path.startsWith(`${BASE_PREFIX}/`));
const routeHref = (path) => {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  const cleanPath = stripBase(normalized);
  return `${BASE_PREFIX}${cleanPath}`;
};
const stripBase = (path) => {
  let cleanPath = path;
  while (hasBasePrefix(cleanPath)) cleanPath = cleanPath.slice(BASE_PREFIX.length) || '/';
  return cleanPath;
};
const contentModules = import.meta.glob('./content/pages/**/*.json', { eager: true, query: '?json', import: 'default' });
const contentPages = Object.values(contentModules);
const main = document.querySelector('#main-content');
const homeMarkup = main?.innerHTML || '';
const modal = document.querySelector('#service-modal');
const modalContent = document.querySelector('[data-modal-content]');
const modalClose = document.querySelector('[data-modal-close]');
const announcer = document.querySelector('.route-announcer');
const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('#primary-navigation');
const themeToggle = document.querySelector('.theme-toggle');
let modalTrigger = null;

const assets = {
  dreams: ritualImage,
  love: portraitImage,
  protection: familyImage,
  prosperity: communityImage,
  ancestors: heroImage,
  opportunity: opportunityImage,
  hands: handsImage,
  marriage: marriageImage,
  gathering: gatheringImage,
  communication: communicationImage,
  newlove: newloveImage,
  reflection: reflectionImage,
  future: futureImage,
  release: releaseImage,
  lineage: lineageImage,
  business: businessImage,
  dreamsnight: dreamsNightImage
};

const services = {
  dreams: {
    eyebrow: 'DREAM INTERPRETATION',
    title: 'Understand what your dreams are asking you to notice.',
    short: 'A reflective reading for symbols, recurring dreams, and the feelings that stay after waking.',
    image: assets.dreams,
    duration: '45–60 minutes',
    details: ['Bring one dream, a recurring pattern, or a question about a person or place that keeps appearing.', 'We explore the emotional and symbolic layers together, then identify a practical reflection you can carry forward.', 'You leave with notes and prompts—not a fixed prediction or a promise of a specific outcome.']
  },
  love: {
    eyebrow: 'LOVE & RELATIONSHIPS',
    title: 'Find a calmer, clearer way to meet what is happening in love.',
    short: 'Support for relationship uncertainty, communication patterns, lost connection, and choosing your next honest step.',
    image: assets.love,
    duration: '45–60 minutes',
    details: ['Use this space for a current relationship, a difficult ending, family tension, or the hope of finding new love.', 'The conversation is centered on clarity, boundaries, communication, and the choices within your control.', 'Guidance does not guarantee another person’s behavior. It helps you hear your own needs more clearly.']
  },
  protection: {
    eyebrow: 'PROTECTION & CLEARING',
    title: 'Create a steadier home, mind, and daily rhythm.',
    short: 'Grounded spiritual support for heavy feelings, unwanted energy, conflict at home, and the need to reset.',
    image: assets.protection,
    duration: '60 minutes',
    details: ['We begin with what feels heavy or disruptive, without fear-based language or pressure to purchase materials.', 'The session may include simple grounding, home-care, journaling, and reflective practices that fit your beliefs.', 'If you feel unsafe or unwell, professional medical, mental-health, or emergency support comes first.']
  },
  prosperity: {
    eyebrow: 'PROSPERITY & PURPOSE',
    title: 'Make room for practical momentum and a more focused path.',
    short: 'Support for business owners, career transitions, blocked plans, and the desire to welcome new opportunities.',
    image: assets.prosperity,
    duration: '45–60 minutes',
    details: ['Bring a business decision, a stalled project, or a question about where to place your energy next.', 'We combine reflective insight with practical next steps, so spiritual language stays connected to real life.', 'No outcome is guaranteed. Progress is built through informed decisions, consistent action, and support.']
  },
  ancestors: {
    eyebrow: 'ANCESTRAL CONNECTION',
    title: 'Listen for the wisdom behind you without losing your footing today.',
    short: 'A respectful conversation for family memory, lineage, grief, belonging, and the stories that shape your future.',
    image: assets.ancestors,
    duration: '60 minutes',
    details: ['Bring a family story, a question about your roots, or a feeling of being called back to a tradition.', 'We make room for memory and meaning while staying grounded in your present-day choices and relationships.', 'This is a reflective spiritual service, not a replacement for grief counseling or professional care.']
  }
};

const svgIcon = (inner) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${inner}</svg>`;
const ICONS = {
  moon: '<path d="M20.5 13.5A8.5 8.5 0 1 1 10.5 3.5a7 7 0 0 0 10 10z"/>',
  heart: '<path d="M12 20.5C7 16.5 3.5 13.2 3.5 9.3A4.6 4.6 0 0 1 12 6.4a4.6 4.6 0 0 1 8.5 2.9c0 3.9-3.5 7.2-8.5 11.2z"/>',
  circles: '<circle cx="9" cy="12" r="5.5"/><circle cx="15" cy="12" r="5.5"/>',
  home: '<path d="M4 11.5 12 4l8 7.5"/><path d="M6 9.8V20h12V9.8"/><path d="M10 20v-4.5h4V20"/>',
  spark: '<path d="M12 3l1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7z"/><circle cx="19" cy="18.5" r="1.2"/><circle cx="5" cy="18.5" r="1.2"/>',
  compass: '<circle cx="12" cy="12" r="8.5"/><path d="M15.5 8.5l-1.8 4.7-4.7 1.8 1.8-4.7z"/>',
  shield: '<path d="M12 3l7 2.6V11c0 4.8-3 8-7 10-4-2-7-5.2-7-10V5.6z"/><path d="M9 12l2.2 2.2L15.5 10"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5 5l1.8 1.8M17.2 17.2 19 19M19 5l-1.8 1.8M6.8 17.2 5 19"/>',
  waves: '<path d="M2.5 9c2.2 0 2.2 1.8 4.5 1.8S9.2 9 11.5 9s2.2 1.8 4.5 1.8 2.2-1.8 4.5-1.8"/><path d="M2.5 14.5c2.2 0 2.2 1.8 4.5 1.8s2.2-1.8 4.5-1.8 2.2 1.8 4.5 1.8 2.2-1.8 4.5-1.8"/>',
  diamond: '<path d="M12 3l7 9-7 9-7-9z"/><path d="M12 8.5l3.2 3.5L12 15.5l-3.2-3.5z"/>',
  arrow: '<circle cx="12" cy="12" r="8.5"/><path d="M8 12h7M13 8.5 16.5 12 13 15.5"/>'
};

const serviceCatalog = [
  { id: 'dreams', category: 'Reflection', division: 'Reflection', icon: svgIcon(ICONS['moon']), image: 'dreams', title: 'Dream interpretation', summary: 'Explore recurring images, feelings, symbols, and memories without a one-size-fits-all dictionary.' },
  { id: 'love-clarity', category: 'Relationships', division: 'Relationships', icon: svgIcon(ICONS['heart']), image: 'communication', title: 'Love and relationship clarity', summary: 'Create space for honest communication, boundaries, healing, and your next grounded choice.' },
  { id: 'marriage-support', category: 'Relationships', division: 'Relationships', icon: svgIcon(ICONS['circles']), image: 'marriage', title: 'Marriage and partnership support', summary: 'Reflect on distance, conflict, trust, and the conversations that may help you reconnect.' },
  { id: 'family-peace', category: 'Relationships', division: 'Relationships', icon: svgIcon(ICONS['home']), image: 'gathering', title: 'Family and in-law peace', summary: 'Work through family tension with boundaries, perspective, and practical communication.' },
  { id: 'ancestral-connection', category: 'Ancestral work', division: 'Ancestral heritage', icon: svgIcon(ICONS['spark']), image: 'ancestors', title: 'Ancestral connection', summary: 'Make room for lineage, memory, belonging, grief, and the wisdom you carry forward.' },
  { id: 'business-growth', category: 'Purpose', division: 'Purpose', icon: svgIcon(ICONS['compass']), image: 'business', title: 'Business and purpose', summary: 'Bring a stalled plan or decision and leave with clearer priorities and practical next steps.' },
  { id: 'protection-grounding', category: 'Grounding', division: 'Reflection', icon: svgIcon(ICONS['shield']), image: 'protection', pos: '50% 65%', title: 'Protection and grounding', summary: 'Build calmer daily and home practices without fear, dependency, or pressure to buy materials.' },
  { id: 'luck-opportunity', category: 'Purpose', division: 'Purpose', icon: svgIcon(ICONS['sun']), image: 'opportunity', title: 'Opportunity and momentum', summary: 'Reflect on new doors, readiness, and the real actions that turn possibility into movement.' },
  { id: 'release-patterns', category: 'Grounding', division: 'Reflection', icon: svgIcon(ICONS['waves']), image: 'release', title: 'Release harmful patterns', summary: 'Name what keeps repeating and choose supportive boundaries, habits, and sources of care.' },
  { id: 'confidence', category: 'Reflection', division: 'Reflection', icon: svgIcon(ICONS['diamond']), image: 'reflection', title: 'Spiritual confidence', summary: 'Reconnect with your values, intuition, and agency without fixed-fate predictions.' },
  { id: 'new-love', category: 'Relationships', division: 'Relationships', icon: svgIcon(ICONS['heart']), image: 'newlove', title: 'New love and readiness', summary: 'Clarify what you want, what you will not repeat, and how to approach connection with care.' },
  { id: 'home-peace', category: 'Grounding', division: 'Family & home', icon: svgIcon(ICONS['home']), image: 'protection', pos: '68% 30%', title: 'Peace in the home', summary: 'Create a steadier atmosphere through simple rituals, communication, and practical care.' },
  { id: 'jealousy-conflict', category: 'Relationships', division: 'Relationships', icon: svgIcon(ICONS['waves']), image: 'communication', pos: '74% 30%', title: 'Jealousy and conflict', summary: 'Understand the pattern, protect your boundaries, and prepare a calmer conversation.' },
  { id: 'future-direction', category: 'Purpose', division: 'Purpose', icon: svgIcon(ICONS['arrow']), image: 'future', title: 'Future direction', summary: 'Turn a broad question about your future into one honest, manageable next step.' }
];

const serviceCatalogCard = (service) => `<article class="catalog-card" data-catalog-card data-category="${service.category}"><span class="catalog-media" aria-hidden="true" style="background-image:url('${assets[service.image] || assets.ancestors}');background-position:${service.pos || '50% 50%'}"></span><div class="catalog-icon" aria-hidden="true">${service.icon}</div><div><p class="eyebrow">${(service.division || service.category).toUpperCase()}</p><h3>${service.title}</h3><p>${service.summary}</p><a class="text-button" href="/contact?topic=${encodeURIComponent(service.title.toLowerCase())}">Explore this path <span aria-hidden="true">→</span></a></div></article>`;

const carePromises = [
  { title: 'Respect before interpretation', body: 'We listen to your language, family context, beliefs, and boundaries before offering reflection.' },
  { title: 'Your story remains yours', body: 'You choose what to share, what to keep private, and what action—if any—you take next.' },
  { title: 'Tradition with humility', body: 'Cultural and ancestral language is approached with care, not spectacle, shame, or invented authority.' },
  { title: 'No fear-based pressure', body: 'We will not tell you that you are doomed, demand urgent payment, or make you dependent on repeated sessions.' },
  { title: 'Honest limits', body: 'We do not promise to control another person, guarantee money or love, diagnose illness, or replace professional care.' },
  { title: 'A grounded close', body: 'Every conversation returns to a practical reflection, boundary, resource, or next step you can choose.' }
];
const carePromisesMarkup = () => `<section class="care-promises" aria-labelledby="care-promises-title"><div><p class="eyebrow">OUR REAL PROMISES</p><h2 id="care-promises-title">Culture held with care.<br /><em>Clarity held with you.</em></h2><p class="care-promises-intro">A traditional practice can be meaningful without making claims it cannot keep. These are the standards we can promise in every conversation.</p></div><div class="promise-grid">${carePromises.map((promise, index) => `<article class="promise-card"><span>0${index + 1}</span><h3>${promise.title}</h3><p>${promise.body}</p></article>`).join('')}</div></section>`;

const routeMeta = {
  '/': { title: 'Ancestral Path — Home', description: 'Reflective spiritual guidance, cultural learning, and practical care from Ancestral Path.' },
  '/guidance': { title: 'Ancestral Path — Guidance', description: 'Explore grounded, reflective guidance for dreams, relationships, protection, prosperity, and ancestral connection.' },
  '/dreams': { title: 'Ancestral Path — Dream Interpretation', description: 'Explore dreams through memory, emotion, symbols, and practical reflection.' },
  '/approach': { title: 'Ancestral Path — Our Approach', description: 'Learn how Ancestral Path keeps spiritual reflection respectful, grounded, and centered on your agency.' },
  '/contact': { title: 'Ancestral Path — Contact', description: 'Begin a private conversation with Ancestral Path and choose the contact path that works for you.' },
  '/services/dreams': { title: 'Ancestral Path — Dream Interpretation Service', description: 'A grounded dream interpretation conversation for recurring dreams, symbols, feelings, and reflection.' },
  '/services/love': { title: 'Ancestral Path — Love & Relationship Guidance', description: 'Reflective support for relationship uncertainty, communication, boundaries, and your next honest step.' },
  '/services/protection': { title: 'Ancestral Path — Protection & Clearing', description: 'Grounded spiritual support for heavy feelings, home-care, daily rhythm, and practical wellbeing.' },
  '/services/prosperity': { title: 'Ancestral Path — Prosperity & Purpose', description: 'Reflective support for business decisions, career transitions, purpose, and practical momentum.' },
  '/services/ancestors': { title: 'Ancestral Path — Ancestral Connection', description: 'A respectful conversation about family memory, lineage, belonging, grief, and present-day choices.' }
};
contentPages.forEach((page) => { routeMeta[page.path] = { title: `Ancestral Path — ${page.title}`, description: page.intro }; });

const serviceCard = (key, service) => `
  <article class="route-service-card">
    <div class="route-service-image" style="background-image:url('${service.image}')"></div>
    <div class="route-service-body"><p class="eyebrow">${service.eyebrow}</p><h3>${service.title}</h3><p>${service.short}</p><div class="service-actions"><a class="text-button" href="/services/${key}">Full service page <span aria-hidden="true">↗</span></a><button class="text-button" type="button" data-service-popout="${key}">Quick view <span aria-hidden="true">＋</span></button></div></div>
  </article>`;

const detailPage = (key) => {
  const service = services[key];
  return `<section class="route-page service-detail-page">
    <div class="detail-hero" style="background-image:linear-gradient(90deg, rgba(8,9,9,.95), rgba(8,9,9,.52) 55%, rgba(8,9,9,.1)), url('${service.image}')">
      <div class="detail-hero-copy"><a class="back-link" href="/guidance">← All guidance</a><p class="eyebrow">${service.eyebrow}</p><h1>${service.title}</h1><p>${service.short}</p><a class="gold-button inline-button" href="/contact?topic=${key}">Ask about this service <span>↗</span></a></div>
    </div>
    <div class="detail-layout"><div class="detail-main"><p class="eyebrow">WHAT TO EXPECT</p><h2>A considered conversation, shaped around your question.</h2><div class="detail-notes">${service.details.map((item, index) => `<div class="detail-note"><span>0${index + 1}</span><p>${item}</p></div>`).join('')}</div></div><aside class="detail-aside"><span class="aside-label">Typical session</span><strong>${service.duration}</strong><span class="aside-rule"></span><span class="aside-label">Held with care</span><p>Private, respectful, and grounded in your lived experience. You decide what you are ready to share.</p><a class="outline-button" href="/contact?topic=${key}">Start a conversation <span>→</span></a><button class="text-button" type="button" data-service-popout="${key}">Quick view <span aria-hidden="true">＋</span></button></aside></div>
  </section>`;
};

const guidancePage = () => `<section class="route-page services-hub"><div class="route-intro"><a class="back-link" href="/">← Home</a><p class="eyebrow">PRIVATE SPIRITUAL GUIDANCE</p><h1>Choose the question<br /><em>that is calling you.</em></h1><p>Browse the full catalogue and choose a conversation that keeps your cultural context and agency at the centre.</p></div><div class="services-hub-layout"><div class="catalog-panel"><div class="catalog-toolbar" role="group" aria-label="Filter pathways by category">${['All', ...new Set(serviceCatalog.map((item) => item.category))].map((category, index) => `<button class="filter-chip${index === 0 ? ' is-active' : ''}" type="button" data-catalog-filter="${category}" aria-pressed="${index === 0}">${category}<span>${category === 'All' ? serviceCatalog.length : serviceCatalog.filter((item) => item.category === category).length}</span></button>`).join('')}</div><p class="catalog-status" data-catalog-status role="status" aria-live="polite">14 cultural service pathways · choose the one that speaks to your question</p><div class="catalog-empty" data-catalog-empty hidden>No pathways in this category yet — try All pathways.</div><div class="catalog-grid">${serviceCatalog.map(serviceCatalogCard).join('')}</div></div><aside class="campaign-panel"><div class="campaign-visual" aria-hidden="true"><span>ANCESTRAL<br />PATH</span><b>✣</b><small>ROOTS · SPIRIT · FUTURE</small></div><div><p class="eyebrow">CAMPAIGN ARTWORK</p><h2>Start with the question you can say out loud.</h2><p>Bring only what feels comfortable. This is a reflective service, not a promise to control another person or guarantee an outcome.</p><a class="gold-button inline-button" href="/contact">Start a private conversation <span aria-hidden="true">↗</span></a></div></aside></div>${carePromisesMarkup()}<div class="route-callout"><p class="eyebrow">A NOTE ON CARE</p><h2>You stay in charge of your story.</h2><p>We will never tell you that you are doomed, demand urgent payment, or replace medical, legal, or mental-health care with spiritual language.</p><a class="outline-button" href="/contact">Ask a question <span>→</span></a></div></section>`;

const dreamsPage = () => `<section class="route-page editorial-route"><div class="route-intro"><a class="back-link" href="/">← Home</a><p class="eyebrow">THE LANGUAGE OF NIGHT</p><h1>Dreams leave clues<br /><em>in the morning.</em></h1><p>Start with the dream you remember most clearly. A dream reading gives you a grounded way to explore symbols, emotion, memory, and the choices waiting underneath.</p></div><div class="dream-feature" style="background-image:linear-gradient(90deg, rgba(8,9,9,.92), rgba(8,9,9,.3)), url('${assets.dreams}')"><div><p class="eyebrow">DREAM INTERPRETATION SESSION</p><h2>Bring the image<br />that stayed with you.</h2><a class="gold-button inline-button" href="/contact?topic=dreams">Book a dream conversation <span>↗</span></a></div></div><div class="three-column-notes"><div><span>01</span><h3>Remember</h3><p>Write down the scene, feeling, people, colors, and what happened immediately before waking.</p></div><div><span>02</span><h3>Explore</h3><p>We look for personal meaning rather than applying a one-size-fits-all dream dictionary.</p></div><div><span>03</span><h3>Carry forward</h3><p>Leave with a question or next step you can bring into your everyday life.</p></div></div><section class="dream-journal" aria-labelledby="dream-journal-title"><div><p class="eyebrow">YOUR PRIVATE DREAM JOURNAL</p><h2 id="dream-journal-title">Keep last night<br /><em>with you.</em></h2><p>Write the dream down while it is still warm. It is saved only on this device — nothing is sent anywhere unless you choose to share it in a conversation.</p></div><form data-dream-form class="dream-form"><label for="dream-entry">Last night's dream</label><textarea id="dream-entry" name="dream" rows="4" required placeholder="I was walking through... the feeling that stayed with me was..."></textarea><label for="dream-mood">How did it feel?</label><div class="select-wrap"><select id="dream-mood" name="mood"><option>Calm</option><option>Curious</option><option>Heavy</option><option>Joyful</option><option>Anxious</option><option>Mixed</option></select><span aria-hidden="true">⌄</span></div><button class="gold-button" type="submit"><span>Save dream on this device</span><span aria-hidden="true">↗</span></button><p class="form-status" data-dream-status role="status" aria-live="polite"></p><ul class="dream-list" data-dream-list></ul></form></section></section>`;

const approachPage = () => `<section class="route-page editorial-route"><div class="route-intro"><a class="back-link" href="/">← Home</a><p class="eyebrow">OUR APPROACH</p><h1>Warm guidance.<br /><em>Clear boundaries.</em></h1><p>Spiritual work can be beautiful without being vague. Our approach is reflective, culturally respectful, and connected to practical life.</p></div><div class="principles-route"><div class="principle-route"><span>01</span><h2>Listen first.</h2><p>Your lived experience sets the direction. We ask questions before we offer interpretation.</p></div><div class="principle-route"><span>02</span><h2>Stay grounded.</h2><p>Insight should help you make a clearer decision, not make you more afraid or dependent.</p></div><div class="principle-route"><span>03</span><h2>Respect your agency.</h2><p>You can pause, question, or say no. No service is more important than your wellbeing.</p></div></div><div class="route-callout warm-callout"><p class="eyebrow">A SIMPLE PROMISE</p><h2>No fear. No fixed fate. No pressure.</h2><p>Just a private space to reflect on what you are carrying and choose what to do with it next.</p><a class="gold-button inline-button" href="/contact">Talk with us <span>↗</span></a></div></section>`;

const contactPage = () => `<section class="route-page contact-route"><div class="route-intro"><a class="back-link" href="/">← Home</a><p class="eyebrow">BEGIN YOUR CONVERSATION</p><h1>A simple hello<br /><em>is enough.</em></h1><p>Choose a topic, share only what feels comfortable, and prepare a private WhatsApp message in one step.</p></div><div class="contact-route-grid"><div class="contact-route-image" style="background-image:url('${assets.ancestors}')"></div><div class="contact-route-card"><form class="inquiry-form" data-inquiry-form><label for="client-name">Your name <small>(optional)</small></label><input id="client-name" name="name" type="text" autocomplete="name" placeholder="So we can greet you properly..." /><label for="topic">What would you like guidance on?</label><div class="select-wrap"><select id="topic" name="topic"><option value="dream interpretation">Dream interpretation</option><option value="love or relationships">Love or relationships</option><option value="protection and clearing">Protection and clearing</option><option value="prosperity and purpose">Prosperity and purpose</option><option value="ancestral connection">Ancestral connection</option></select><span>⌄</span></div><label for="message">A little about your question <small>(optional)</small></label><textarea id="message" name="message" rows="6" placeholder="Share only what feels comfortable..."></textarea><label for="client-time">Preferred contact time <small>(optional)</small></label><div class="select-wrap"><select id="client-time" name="time"><option value="">No preference</option><option value="morning">Morning</option><option value="afternoon">Afternoon</option><option value="evening">Evening</option><option value="weekend">Weekend</option></select><span aria-hidden="true">⌄</span></div><button class="gold-button" type="submit"><span data-submit-label>Prepare my WhatsApp message</span><span aria-hidden="true">↗</span></button><p class="form-notice">This opens WhatsApp in a new tab. Please do not send medical records, passwords, or information you would not want processed by Meta.</p><p class="form-status" data-form-status role="status" aria-live="polite"></p></form><div class="contact-route-number"><small>WhatsApp directly</small><a href="https://wa.me/27732552543" target="_blank" rel="noreferrer">+27 73 255 2543</a></div></div></div></section>`;

const imageForPage = (page) => assets[page.imageKey] || assets.ancestors;

const genericPage = (page) => {
  const sections = page.sections.map((section, index) => `<article class="content-section-card"><span>${String(index + 1).padStart(2, '0')}</span><div><h2>${section.heading}</h2><p>${section.body}</p></div></article>`).join('');
  const related = (page.links || []).map((link) => `<a class="outline-button" href="${link.path}">${link.label} <span>→</span></a>`).join('');
  const faq = page.kind === 'faq' ? `<div class="faq-list">${page.sections.map((section) => `<details><summary>${section.heading}<span>＋</span></summary><p>${section.body}</p></details>`).join('')}</div>` : '';
  const directory = page.kind === 'directory' ? `<div class="library-tools"><label for="library-search">Search the library</label><input id="library-search" data-library-search type="search" placeholder="Try dreams, home, relationships..." aria-describedby="library-results" /><p id="library-results" class="library-results" data-library-count role="status" aria-live="polite"></p></div><div class="library-empty" data-library-empty hidden>No pages match that search yet. Try a broader phrase.</div><div class="library-grid">${contentPages.filter((item) => item.path !== '/resources').map((item) => `<a class="library-card" data-library-card href="${item.path}"><span>${item.eyebrow}</span><strong>${item.title}</strong><small>${item.intro}</small></a>`).join('')}</div>` : '';
  return `<section class="route-page content-page"><div class="content-hero" style="background-image:linear-gradient(90deg, rgba(8,9,9,.96), rgba(8,9,9,.57) 58%, rgba(8,9,9,.12)), url('${imageForPage(page)}')"><div class="route-intro"><a class="back-link" href="/">← Home</a><p class="eyebrow">${page.eyebrow}</p><h1>${page.title}</h1><p>${page.intro}</p></div></div>${directory}${faq || `<div class="content-sections">${sections}</div>`}<div class="content-actions">${related}</div></section>`;
};

const routeContent = (path) => {
  if (path === '/guidance') return guidancePage();
  if (path === '/dreams') return dreamsPage();
  if (path === '/approach') return approachPage();
  if (path === '/contact') return contactPage();
  const serviceKey = Object.keys(services).find((key) => path === `/services/${key}`);
  if (serviceKey) return detailPage(serviceKey);
  const contentPage = contentPages.find((page) => page.path === path);
  if (contentPage) return genericPage(contentPage);
  return `<section class="route-page route-not-found"><p class="eyebrow">404 · PAGE NOT FOUND</p><h1>That path has<br /><em>gone quiet.</em></h1><p>Try returning to the home page or begin with guidance.</p><a class="gold-button inline-button" href="/">Return home <span aria-hidden="true">→</span></a></section>`;
};

const setActiveNav = (path) => {
  document.querySelectorAll('.site-nav a').forEach((link) => {
    const target = stripBase(new URL(link.href).pathname);
    const isGuidanceDetail = target === '/guidance' && path.startsWith('/services/');
    link.classList.toggle('is-active', target === path || isGuidanceDetail || (path === '/' && target === '/'));
  });
};

const normalizeInternalLinks = () => {
  document.querySelectorAll('a[href^="/"]').forEach((link) => {
    const raw = link.getAttribute('href');
    if (raw.startsWith('//') || raw.startsWith('/manus-storage')) return;
    link.setAttribute('href', routeHref(raw));
  });
};

const bindLibrarySearch = () => {
  const input = document.querySelector('[data-library-search]');
  if (!input) return;
  const cards = [...document.querySelectorAll('[data-library-card]')];
  const count = document.querySelector('[data-library-count]');
  const empty = document.querySelector('[data-library-empty]');
  const update = () => {
    const query = input.value.trim().toLowerCase();
    const visible = cards.filter((card) => {
      const matches = !query || card.textContent.toLowerCase().includes(query);
      card.hidden = !matches;
      return matches;
    });
    if (count) count.textContent = `${visible.length} ${visible.length === 1 ? 'resource' : 'resources'} shown`;
    if (empty) empty.hidden = visible.length !== 0;
  };
  input.addEventListener('input', update);
  update();
};

const prepareMotionTargets = () => {
  bindHeroParticles();
  bindCounters();
  bindMagnetic();
  const targets = document.querySelectorAll('main > section, .feature-card, .story-panel, .topic-card, .content-section-card, .detail-note, .principle-route, .library-card');
  targets.forEach((target, index) => {
    target.classList.add('reveal-target');
    target.style.setProperty('--reveal-delay', `${Math.min(index % 6, 5) * 45}ms`);
  });
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
    targets.forEach((target) => target.classList.add('is-visible'));
    return;
  }
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.filter((entry) => entry.isIntersecting).forEach((entry) => {
      entry.target.classList.add('is-visible');
      currentObserver.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
  targets.forEach((target) => observer.observe(target));
};

const applyTheme = (theme) => {
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'light' ? '#f3ecdf' : '#080909');
  if (!themeToggle) return;
  const light = theme === 'light';
  themeToggle.setAttribute('aria-pressed', String(light));
  themeToggle.setAttribute('aria-label', light ? 'Switch to dark theme' : 'Switch to light theme');
};
const systemTheme = () => (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
const storedTheme = (() => { try { return localStorage.getItem('azan-theme'); } catch { return null; } })();
applyTheme(storedTheme || systemTheme());
try {
  window.matchMedia('(prefers-color-scheme: light)').addEventListener('change', () => {
    let saved = null;
    try { saved = localStorage.getItem('azan-theme'); } catch {}
    if (!saved) applyTheme(systemTheme());
  });
} catch {}
const siteHeader = document.querySelector('.site-header');
let scrollTicking = false;
const syncHeaderState = () => {
  siteHeader?.classList.toggle('is-scrolled', window.scrollY > 8);
  const doc = document.documentElement;
  const max = doc.scrollHeight - window.innerHeight;
  const progress = document.querySelector('.scroll-progress');
  if (progress) progress.style.width = `${max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0}%`;
  const hero = document.querySelector('.hero-card');
  if (hero && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    hero.style.setProperty('--hero-shift', `${Math.min(36, window.scrollY * 0.06)}px`);
  }
  const pill = document.querySelector('.concierge-pill');
  pill?.classList.toggle('is-compact', window.scrollY > 600);
  scrollTicking = false;
};
const requestScrollSync = () => { if (!scrollTicking) { scrollTicking = true; window.requestAnimationFrame(syncHeaderState); } };
window.addEventListener('scroll', requestScrollSync, { passive: true });
syncHeaderState();
themeToggle?.addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
  applyTheme(next);
  try { localStorage.setItem('azan-theme', next); } catch {}
});


const escapeHtml = (value) => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

const bindCatalogFilter = () => {
  const chips = [...document.querySelectorAll('[data-catalog-filter]')];
  if (!chips.length) return;
  const cards = [...document.querySelectorAll('[data-catalog-card]')];
  const status = document.querySelector('[data-catalog-status]');
  const empty = document.querySelector('[data-catalog-empty]');
  chips.forEach((chip) => chip.addEventListener('click', () => {
    const category = chip.dataset.catalogFilter;
    chips.forEach((item) => { const active = item === chip; item.classList.toggle('is-active', active); item.setAttribute('aria-pressed', String(active)); });
    const visible = cards.filter((card) => { const show = category === 'All' || card.dataset.category === category; card.hidden = !show; return show; });
    if (status) status.textContent = `${visible.length} ${visible.length === 1 ? 'pathway' : 'pathways'} shown${category === 'All' ? '' : ` in ${category}`} · choose the one that speaks to your question`;
    if (empty) empty.hidden = visible.length !== 0;
  }));
};

const PATHFINDER = {
  dreams: { service: '/services/dreams', title: 'Dream interpretation', text: 'Bring the dream that stayed with you. We explore its symbols and feelings together — no dream dictionary, no fixed prediction.', topic: 'dream interpretation' },
  love: { service: '/services/love', title: 'Love & relationship guidance', text: 'A calmer space for honesty, boundaries and your next grounded step in love — whatever is happening right now.', topic: 'love or relationships' },
  protection: { service: '/services/protection', title: 'Protection & clearing', text: 'For a heavy home, a heavy mind, or a season that needs grounding. Practical, calm, no fear-based pressure.', topic: 'protection and clearing' },
  prosperity: { service: '/services/prosperity', title: 'Prosperity & purpose', text: 'For business, work and new doors: reflective insight connected to practical next steps you can actually take.', topic: 'prosperity and purpose' },
  ancestors: { service: '/services/ancestors', title: 'Ancestral connection', text: 'Family memory, lineage and belonging — listened for with respect, and grounded in your life today.', topic: 'ancestral connection' }
};

const bindPathFinder = () => {
  const form = document.querySelector('[data-path-finder]');
  if (!form) return;
  const result = form.querySelector('[data-finder-result]');
  const title = form.querySelector('[data-finder-title]');
  const text = form.querySelector('[data-finder-text]');
  const serviceLink = form.querySelector('[data-finder-service]');
  const whatsappLink = form.querySelector('[data-finder-whatsapp]');
  form.querySelectorAll('input[name="finder-area"]').forEach((radio) => radio.addEventListener('change', () => {
    const path = PATHFINDER[radio.value];
    if (!path || !result) return;
    title.textContent = path.title;
    text.textContent = path.text;
    serviceLink.setAttribute('href', routeHref(path.service));
    whatsappLink.setAttribute('href', `https://wa.me/27732552543?text=${encodeURIComponent(`Hello Ancestral Path, I would like guidance with ${path.topic}. Please let me know how to begin.`)}`);
    result.hidden = false;
  }));
};

const DREAM_KEY = 'azan-dreams';
const loadDreams = () => { try { return JSON.parse(localStorage.getItem(DREAM_KEY) || '[]'); } catch { return []; } };

const bindDreamJournal = () => {
  const form = document.querySelector('[data-dream-form]');
  if (!form) return;
  const list = form.querySelector('[data-dream-list]');
  const status = form.querySelector('[data-dream-status]');
  const render = () => {
    const dreams = loadDreams();
    list.innerHTML = dreams.map((dream, index) => `<li class="dream-item"><div><span class="dream-meta">${escapeHtml(dream.mood)} · ${escapeHtml(new Date(dream.date).toLocaleDateString('en-ZA', { day: 'numeric', month: 'short', year: 'numeric' }))}</span><p>${escapeHtml(dream.text)}</p></div><button type="button" class="dream-delete" data-dream-delete="${index}" aria-label="Delete this dream entry">Delete</button></li>`).join('');
    if (status) status.textContent = dreams.length ? `${dreams.length} ${dreams.length === 1 ? 'dream' : 'dreams'} kept on this device.` : '';
    list.querySelectorAll('[data-dream-delete]').forEach((button) => button.addEventListener('click', () => {
      const dreamsNow = loadDreams();
      dreamsNow.splice(Number(button.dataset.dreamDelete), 1);
      try { localStorage.setItem(DREAM_KEY, JSON.stringify(dreamsNow)); } catch {}
      render();
    }));
  };
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const textValue = String(data.get('dream') || '').trim();
    if (!textValue) return;
    const dreams = [{ text: textValue, mood: String(data.get('mood') || 'Curious'), date: new Date().toISOString() }, ...loadDreams()].slice(0, 50);
    try { localStorage.setItem(DREAM_KEY, JSON.stringify(dreams)); } catch { if (status) status.textContent = 'Storage is unavailable on this device, so the dream could not be kept.'; return; }
    form.reset();
    render();
  });
  render();
};

/* Subtle 3D tilt — desktop fine-pointer only, never under reduced motion. */
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
const bindTilt = () => {
  if (!finePointer.matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelectorAll('.feature-card, .topic-card, .catalog-card, .library-card, .principle-route').forEach((card) => {
    if (card.dataset.tiltBound) return;
    card.dataset.tiltBound = 'true';
    card.setAttribute('data-tilt', '');
    card.addEventListener('pointermove', (event) => {
      const rect = card.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width - 0.5;
      const py = (event.clientY - rect.top) / rect.height - 0.5;
      card.style.setProperty('--tilt-x', `${(-py * 8).toFixed(2)}deg`);
      card.style.setProperty('--tilt-y', `${(px * 8).toFixed(2)}deg`);
      card.style.setProperty('--glare-x', `${((px + 0.5) * 100).toFixed(1)}%`);
      card.style.setProperty('--glare-y', `${((py + 0.5) * 100).toFixed(1)}%`);
      card.style.setProperty('--img-x', `${(px * -10).toFixed(1)}px`);
      card.style.setProperty('--img-y', `${(py * -8).toFixed(1)}px`);
    });
    card.addEventListener('pointerleave', () => { card.style.setProperty('--tilt-x', '0deg'); card.style.setProperty('--tilt-y', '0deg'); card.style.setProperty('--glare-x', '50%'); card.style.setProperty('--glare-y', '50%'); });
  });
};

const bindHeroParallax = () => {
  const hero = document.querySelector('.hero-card');
  if (!hero || hero.dataset.parallaxBound) return;
  hero.dataset.parallaxBound = 'true';
  if (!finePointer.matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  hero.addEventListener('pointermove', (event) => {
    const rect = hero.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    hero.style.setProperty('--hero-mx', `${(px * -14).toFixed(1)}px`);
    hero.style.setProperty('--hero-my', `${(py * -10).toFixed(1)}px`);
  });
  hero.addEventListener('pointerleave', () => { hero.style.setProperty('--hero-mx', '0px'); hero.style.setProperty('--hero-my', '0px'); });
};


let particleObserver = null;
let particleRAF = null;

const bindHeroParticles = () => {
  const canvas = document.querySelector('[data-hero-particles]');
  if (!canvas || canvas.dataset.bound) return;
  canvas.dataset.bound = 'true';
  if (particleObserver) particleObserver.disconnect();
  if (particleRAF) cancelAnimationFrame(particleRAF);
  particleRAF = null;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const hero = canvas.closest('.hero-card');
  const DPR = Math.min(1.5, window.devicePixelRatio || 1);
  let motes = [];
  const resize = () => {
    if (!hero.isConnected) return;
    const rect = hero.getBoundingClientRect();
    canvas.width = Math.round(rect.width * DPR);
    canvas.height = Math.round(rect.height * DPR);
    const count = rect.width < 560 ? 22 : 44;
    motes = Array.from({ length: count }, () => ({
      x: Math.random() * rect.width, y: Math.random() * rect.height,
      r: 0.6 + Math.random() * 1.7, s: 0.12 + Math.random() * 0.35,
      phase: Math.random() * Math.PI * 2, alpha: 0.25 + Math.random() * 0.55
    }));
  };
  const tick = () => {
    particleRAF = null;
    if (document.hidden || !canvas.isConnected) return;
    const rect = hero.getBoundingClientRect();
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.save();
    ctx.scale(DPR, DPR);
    for (const mote of motes) {
      mote.y -= mote.s;
      mote.phase += 0.008;
      if (mote.y < -4) { mote.y = rect.height + 4; mote.x = Math.random() * rect.width; }
      const x = mote.x + Math.sin(mote.phase) * 12;
      ctx.beginPath();
      ctx.arc(x, mote.y, mote.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(239, 201, 121, ${mote.alpha})`;
      ctx.shadowColor = 'rgba(217, 168, 75, .8)';
      ctx.shadowBlur = 6;
      ctx.fill();
    }
    ctx.restore();
    particleRAF = requestAnimationFrame(tick);
  };
  const start = () => { if (!particleRAF && canvas.isConnected) particleRAF = requestAnimationFrame(tick); };
  const stop = () => { if (particleRAF) cancelAnimationFrame(particleRAF); particleRAF = null; };
  resize();
  window.addEventListener('resize', resize, { passive: true });
  particleObserver = new IntersectionObserver((entries) => { entries[0].isIntersecting ? start() : stop(); }, { threshold: 0.05 });
  particleObserver.observe(hero);
  start();
};

const bindCounters = () => {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  counters.forEach((el) => {
    if (el.dataset.counted) return;
    el.dataset.counted = 'true';
    const target = Number(el.dataset.count || 0);
    if (reduce || !('IntersectionObserver' in window)) { el.textContent = String(target); return; }
    const observer = new IntersectionObserver((entries, obs) => {
      if (!entries[0].isIntersecting) return;
      obs.disconnect();
      const t0 = performance.now();
      const step = (now) => {
        const p = Math.min(1, (now - t0) / 900);
        el.textContent = String(Math.round(target * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }, { threshold: 0.4 });
    observer.observe(el);
  });
};

const bindMagnetic = () => {
  if (!finePointer.matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelectorAll('.login-link, .gold-button').forEach((el) => {
    if (el.dataset.magneticBound) return;
    el.dataset.magneticBound = 'true';
    el.addEventListener('pointermove', (event) => {
      const rect = el.getBoundingClientRect();
      const dx = (event.clientX - (rect.left + rect.width / 2)) / rect.width;
      const dy = (event.clientY - (rect.top + rect.height / 2)) / rect.height;
      el.style.transform = `translate(${(dx * 6).toFixed(1)}px, ${(dy * 4).toFixed(1)}px)`;
    });
    el.addEventListener('pointerleave', () => { el.style.transform = ''; });
  });
};

const bindInquiryForms = () => {
  document.querySelectorAll('[data-inquiry-form]').forEach((inquiryForm) => {
    const requestedTopic = new URLSearchParams(window.location.search).get('topic');
    const topicSelect = inquiryForm.querySelector('select[name="topic"]');
    if (requestedTopic && topicSelect && [...topicSelect.options].some((option) => option.value === requestedTopic)) topicSelect.value = requestedTopic;
    inquiryForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const data = new FormData(inquiryForm);
      const submitButton = inquiryForm.querySelector('button[type="submit"]');
      const status = inquiryForm.querySelector('[data-form-status]');
      const topic = data.get('topic');
      const message = String(data.get('message') || '').trim();
      const clientName = String(data.get('name') || '').trim();
      const preferredTime = String(data.get('time') || '').trim();
      const text = [`Hello Ancestral Path, I would like guidance on ${topic}.`, clientName ? `My name is ${clientName}.` : '', message ? `Here is a little about my question: ${message}` : '', preferredTime ? `Preferred contact time: ${preferredTime}.` : '', 'Please let me know how to begin.'].filter(Boolean).join('\n\n');
      if (submitButton) { submitButton.disabled = true; submitButton.setAttribute('aria-busy', 'true'); const label = submitButton.querySelector('[data-submit-label]'); if (label) label.textContent = 'Opening WhatsApp…'; }
      const popup = window.open('https://wa.me/27732552543?text=' + encodeURIComponent(text), '_blank', 'noopener,noreferrer');
      if (status) status.textContent = popup ? 'Your message is ready in WhatsApp — we look forward to hearing from you.' : 'Your browser blocked the new tab. Use the WhatsApp link below to continue.';
      window.setTimeout(() => { if (submitButton) { submitButton.disabled = false; submitButton.removeAttribute('aria-busy'); const label = submitButton.querySelector('[data-submit-label]'); if (label) label.textContent = 'Prepare my WhatsApp message'; } }, 1400);
    });
  });
};

const openModal = (key) => {
  const service = services[key];
  if (!modal || !modalContent || !service) return;
  modalTrigger = document.activeElement;
  modalContent.innerHTML = `<div class="modal-image" style="background-image:url('${service.image}')"></div><div class="modal-copy"><p class="eyebrow">${service.eyebrow}</p><h2 id="service-modal-title">${service.title}</h2><p>${service.short}</p><a class="gold-button inline-button" href="/contact?topic=${key}">Ask about this service <span>↗</span></a></div>`;
  modal.showModal();
  window.requestAnimationFrame(() => modal.classList.add('is-entering'));
  modal.querySelector('.modal-close')?.focus();
};

const closeModal = () => {
  if (!modal) return;
  modal.classList.remove('is-entering');
  modal.close();
  modalTrigger?.focus?.();
  modalTrigger = null;
};

const renderRoute = (path, push = false) => {
  const cleanPath = path.split('?')[0].replace(/\/$/, '') || '/';
  if (push) window.history.pushState({}, '', routeHref(path));
  if (main) { main.innerHTML = routeContent(cleanPath); main.classList.remove('route-enter'); void main.offsetWidth; main.classList.add('route-enter'); }
  const metadata = routeMeta[cleanPath] || { title: 'Ancestral Path — Page not found', description: 'The page you requested could not be found.' };
  document.title = metadata.title;
  document.querySelector('meta[name="description"]')?.setAttribute('content', metadata.description);
  document.querySelector('link[rel="canonical"]')?.setAttribute('href', window.location.href.split('?')[0]);
  normalizeInternalLinks();
  setActiveNav(cleanPath);
  bindInquiryForms();
  bindHeroForm();
  bindLibrarySearch();
  bindCatalogFilter();
  bindPathFinder();
  bindDreamJournal();
  bindTilt();
  bindHeroParallax();
  prepareMotionTargets();
  window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  const heading = main?.querySelector('h1');
  if (heading) { heading.setAttribute('tabindex', '-1'); heading.focus({ preventScroll: true }); }
  if (announcer) announcer.textContent = metadata.title;
  closeMenu();
};

document.addEventListener('click', (event) => {
  const serviceTrigger = event.target.closest('[data-service-popout]');
  if (serviceTrigger) { event.preventDefault(); openModal(serviceTrigger.dataset.servicePopout); return; }
  const link = event.target.closest('a');
  if (!link || link.target === '_blank' || link.origin !== window.location.origin) return;
  if (link.hash && stripBase(link.pathname) === stripBase(window.location.pathname)) return;
  const path = stripBase(link.pathname);
  if (!path.startsWith('/')) return;
  event.preventDefault(); renderRoute(path + link.search, true);
});

modalClose?.addEventListener('click', closeModal);
modal?.addEventListener('click', (event) => { if (event.target === modal) closeModal(); });
const canonicalizeBrowserPath = () => {
  const cleanPath = stripBase(window.location.pathname);
  const canonicalPath = routeHref(cleanPath);
  if (window.location.pathname !== canonicalPath) window.history.replaceState({}, '', `${canonicalPath}${window.location.search}${window.location.hash}`);
  return cleanPath;
};
window.addEventListener('popstate', () => renderRoute(canonicalizeBrowserPath()));

const bindHeroForm = () => document.querySelector('[data-hero-form]')?.addEventListener('submit', (event) => {
  event.preventDefault();
  const heroForm = event.currentTarget;
  const question = String(new FormData(heroForm).get('question') || '').trim();
  const text = question ? `Hello Ancestral Path, I have a question about ${question}. Please let me know how to begin.` : 'Hello Ancestral Path, I would like to begin a guidance conversation.';
  window.open('https://wa.me/27732552543?text=' + encodeURIComponent(text), '_blank', 'noopener,noreferrer');
});

const closeMenu = () => {
  if (!menuToggle || !siteNav) return;
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Open navigation menu');
  siteNav.classList.remove('is-open');
  menuToggle.querySelector('.menu-toggle-label').textContent = 'Menu';
};
menuToggle?.addEventListener('click', () => {
  const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!expanded));
  menuToggle.setAttribute('aria-label', expanded ? 'Open navigation menu' : 'Close navigation menu');
  siteNav?.classList.toggle('is-open', !expanded);
  if (!expanded) siteNav?.querySelector('a')?.focus();
  menuToggle.querySelector('.menu-toggle-label').textContent = expanded ? 'Menu' : 'Close';
});
document.addEventListener('keydown', (event) => { if (event.key === 'Escape') closeMenu(); });

bindInquiryForms();
bindHeroForm();
bindCatalogFilter();
bindPathFinder();
bindDreamJournal();
bindTilt();
bindHeroParallax();
normalizeInternalLinks();
bindLibrarySearch();
prepareMotionTargets();
const initialPath = canonicalizeBrowserPath();
if (initialPath !== '/') renderRoute(initialPath);

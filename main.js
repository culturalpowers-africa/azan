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
import { ADDITIONAL_SERVICES, SIGNATURE_GROUPS, SERVICE_GROUPS } from './data/services-additional.mjs';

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
  arrow: '<circle cx="12" cy="12" r="8.5"/><path d="M8 12h7M13 8.5 16.5 12 13 15.5"/>',
  grid: '<rect x="3.5" y="3.5" width="7" height="7" rx="1.8"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.8"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.8"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.8"/>',
  calendar: '<rect x="3.5" y="5" width="17" height="16" rx="2.5"/><path d="M8 3v4M16 3v4M3.5 10h17"/><path d="M7.5 14.5h2M12 14.5h2M16.5 14.5h.01"/>',
  book: '<path d="M12 7.2C10.4 5.6 7.9 4.9 4 4.9v13.7c3.9 0 6.4.7 8 2.3 1.6-1.6 4.1-2.3 8-2.3V4.9c-3.9 0-6.4.7-8 2.3z"/><path d="M12 7.2v13.7"/>',
  user: '<circle cx="12" cy="8" r="3.6"/><path d="M4.8 20c1.1-3.1 3.9-4.7 7.2-4.7s6.1 1.6 7.2 4.7"/>',
  chat: '<path d="M12 3.5a8.5 8.5 0 0 1 8.5 8.5c0 4.7-3.8 8.5-8.5 8.5-1.1 0-2.2-.2-3.2-.6L4 21l1.1-3.4A8.5 8.5 0 1 1 12 3.5z"/><path d="M8.5 10.5h7M8.5 13.8h4.5"/>',
  bookmark: '<path d="M7 3.5h10V21l-5-4.2L7 21z"/>'
};

const MOBILE_TABS = [
  { href: '/', label: 'Home', icon: 'home', match: (path) => path === '/' || path === '' },
  { href: '/divisions', label: 'Explore', icon: 'compass', match: (path) => path.startsWith('/divisions') },
  { href: '/guidance', label: 'Services', icon: 'grid', sub: 'services', match: (path) => path.startsWith('/guidance') || path.startsWith('/services/') },
  { href: '/booking', label: 'Bookings', icon: 'calendar', sub: 'booking', match: (path) => path.startsWith('/booking') },
  { href: '/account', label: 'Account', icon: 'user', sub: 'account', match: (path) => path.startsWith('/account') }
];

const renderMobileTabBar = () => {
  const bar = document.querySelector('[data-mobile-tabbar]');
  if (!bar || bar.children.length) return;
  bar.innerHTML = MOBILE_TABS.map((tab) => `<a class="tab-item${tab.center ? ' tab-center' : ''}" href="${tab.href}"${tab.sub ? ' data-subdomain="' + tab.sub + '"' : ''} data-tab="${tab.label}" aria-label="${tab.label}"><span class="tab-orb" aria-hidden="true">${svgIcon(ICONS[tab.icon])}</span><span class="tab-label">${tab.label}</span></a>`).join('');
};

const syncMobileTabBar = (path) => {
  const current = path || location.pathname;
  document.querySelectorAll('.mobile-tabbar .tab-item').forEach((link) => {
    const tab = MOBILE_TABS.find((item) => item.label === link.dataset.tab);
    const active = tab ? tab.match(current) : false;
    link.classList.toggle('is-active', active);
    if (active) link.setAttribute('aria-current', 'page'); else link.removeAttribute('aria-current');
  });
};

const NAV_ICONS = { '/': 'home', '/guidance': 'grid', '/culture': 'book', '/learn': 'spark', '/dreams': 'moon', '/journal': 'bookmark', '/approach': 'compass', '/contact': 'chat' };

const decorateNavIcons = () => {
  document.querySelectorAll('.site-nav a').forEach((link) => {
    if (link.querySelector('.nav-ic')) return;
    const raw = link.getAttribute('href') || '';
    let key = NAV_ICONS[raw];
    if (!key) { try { key = NAV_ICONS[stripBase(new URL(link.href).pathname)]; } catch { key = null; } }
    if (!key || !ICONS[key]) return;
    const span = document.createElement('span');
    span.className = 'nav-ic';
    span.setAttribute('aria-hidden', 'true');
    span.innerHTML = svgIcon(ICONS[key]);
    link.prepend(span);
  });
};

renderMobileTabBar();
decorateNavIcons();

const serviceCatalog = [
  { id: 'dreams', category: 'Reflection', division: 'Reflection', icon: svgIcon(ICONS['moon']), image: 'dreams', title: 'Dream interpretation', summary: 'Explore recurring images, feelings, symbols, and memories without a one-size-fits-all dictionary.', planDivision: 'Spiritual Reflection & Personal Guidance', audience: 'For you if a dream keeps returning, or a person, place or symbol stays with you after waking.', includes: ['A guided exploration of the dream scene, feelings and memories it brings up', 'Reflection on personal symbolism rather than a one-size-fits-all dream dictionary', 'Notes and a practical prompt to carry into ordinary life'], duration: '45–60 minutes', price: 'Confirmed before booking', practitioner: 'Assigned and verified before confirmation', delivery: 'Confirmed on enquiry', booking: 'Agreed in writing before any payment', faqQ: 'What if I only remember part of the dream?', faqA: 'Bring what you remember — an image, a feeling, or the moment before waking. Partial dreams are enough to begin.', },
  { id: 'love-clarity', category: 'Relationships', division: 'Relationships', icon: svgIcon(ICONS['heart']), image: 'communication', title: 'Love and relationship clarity', summary: 'Create space for honest communication, boundaries, healing, and your next grounded choice.', planDivision: 'Relationships & Family', audience: 'For you if you feel uncertain in love, stuck in a communication pattern, facing an ending, or hoping for new love.', includes: ['A calm conversation about clarity, boundaries and honest communication', 'Space to hear your own needs without pressure to decide quickly', 'A grounded next step that stays within your control'], duration: '45–60 minutes', price: 'Confirmed before booking', practitioner: 'Assigned and verified before confirmation', delivery: 'Confirmed on enquiry', booking: 'Agreed in writing before any payment', faqQ: 'Can you change what another person does?', faqA: 'No. Guidance helps you understand your needs and choices; it never promises to control another person.', },
  { id: 'marriage-support', category: 'Relationships', division: 'Relationships', icon: svgIcon(ICONS['circles']), image: 'marriage', title: 'Marriage and partnership support', summary: 'Reflect on distance, conflict, trust, and the conversations that may help you reconnect.', planDivision: 'Relationships & Family', audience: 'For couples in a difficult season — distance, conflict, trust questions, or a wish to reconnect.', includes: ['Reflective space for both perspectives where appropriate', 'Conversation prompts for trust, repair and reconnection', 'A practical next step you choose together or alone'], duration: 'Confirmed on enquiry', price: 'Confirmed before booking', practitioner: 'Assigned and verified before confirmation', delivery: 'Confirmed on enquiry', booking: 'Agreed in writing before any payment', faqQ: 'Do both partners need to attend?', faqA: 'No. You can begin alone, and whether a joint conversation is suitable is discussed with you first.', },
  { id: 'family-peace', category: 'Relationships', division: 'Relationships', icon: svgIcon(ICONS['home']), image: 'gathering', title: 'Family and in-law peace', summary: 'Work through family tension with boundaries, perspective, and practical communication.', planDivision: 'Relationships & Family', audience: 'For family or in-law tension, loyalty pressure, boundaries and communication that keeps repeating.', includes: ['A perspective on the family pattern, not blame', 'Boundary and communication reflection', 'Practical language for a calmer family conversation'], duration: 'Confirmed on enquiry', price: 'Confirmed before booking', practitioner: 'Assigned and verified before confirmation', delivery: 'Confirmed on enquiry', booking: 'Agreed in writing before any payment', faqQ: 'Will you take sides?', faqA: 'No. The work stays with patterns, boundaries and choices — not judgement about who is right.', },
  { id: 'ancestral-connection', category: 'Ancestral work', division: 'Ancestral heritage', icon: svgIcon(ICONS['spark']), image: 'ancestors', title: 'Ancestral connection', summary: 'Make room for lineage, memory, belonging, grief, and the wisdom you carry forward.', planDivision: 'Ancestral Heritage & Reflection', audience: 'For questions about family memory, lineage, grief, belonging, or feeling called back to your roots.', includes: ['Respectful space for family stories, names, photographs and memory', 'Reflection connecting memory to present-day choices', 'A grounded way to carry lineage without being weighed down by it'], duration: '60 minutes', price: 'Confirmed before booking', practitioner: 'Assigned and verified before confirmation', delivery: 'Confirmed on enquiry', booking: 'Agreed in writing before any payment', faqQ: 'What can I bring?', faqA: 'A name, a story, a photograph, or simply the feeling you want to explore. You choose what to share.', },
  { id: 'business-growth', category: 'Purpose', division: 'Purpose', icon: svgIcon(ICONS['compass']), image: 'business', title: 'Business and purpose', summary: 'Bring a stalled plan or decision and leave with clearer priorities and practical next steps.', planDivision: 'Purpose & Personal Development', audience: 'For business owners and people in career transition facing a decision, a stalled plan, or unclear priorities.', includes: ['Reflection connected to real numbers, people and deadlines', 'Priority-setting and practical next steps', 'A momentum plan you control — no outcome is guaranteed'], duration: '45–60 minutes', price: 'Confirmed before booking', practitioner: 'Assigned and verified before confirmation', delivery: 'Confirmed on enquiry', booking: 'Agreed in writing before any payment', faqQ: 'Will you guarantee business growth?', faqA: 'No. Reflection can support a decision; growth still depends on informed action and circumstances.', },
  { id: 'protection-grounding', category: 'Grounding', division: 'Reflection', icon: svgIcon(ICONS['shield']), image: 'protection', pos: '50% 65%', title: 'Protection and grounding', summary: 'Build calmer daily and home practices without fear, dependency, or pressure to buy materials.', planDivision: 'Spiritual Reflection & Personal Guidance', audience: 'For heavy feelings, conflict at home, or losing your daily rhythm and needing to reset.', includes: ['Grounding, home-care and journaling practices matched to your beliefs', 'Simple rituals and routines for a steadier home', 'Safety-first guidance — professional care always comes first where needed'], duration: '60 minutes', price: 'Confirmed before booking', practitioner: 'Assigned and verified before confirmation', delivery: 'Confirmed on enquiry', booking: 'Agreed in writing before any payment', faqQ: 'Will I be told something is wrong with my home?', faqA: 'No fear-based language. We focus on practical grounding and calm, never pressure to buy materials.', },
  { id: 'luck-opportunity', category: 'Purpose', division: 'Purpose', icon: svgIcon(ICONS['sun']), image: 'opportunity', title: 'Opportunity and momentum', summary: 'Reflect on new doors, readiness, and the real actions that turn possibility into movement.', planDivision: 'Purpose & Personal Development', audience: 'For new opportunities, open doors, or plans that feel stalled and need real movement.', includes: ['Reflection on readiness and timing in your own terms', 'Concrete actions that create momentum', 'A clear view of what is — and is not — within your control'], duration: 'Confirmed on enquiry', price: 'Confirmed before booking', practitioner: 'Assigned and verified before confirmation', delivery: 'Confirmed on enquiry', booking: 'Agreed in writing before any payment', faqQ: 'Does this guarantee luck?', faqA: 'No. We focus on readiness and action; nobody can guarantee an opportunity or its outcome.', },
  { id: 'release-patterns', category: 'Grounding', division: 'Reflection', icon: svgIcon(ICONS['waves']), image: 'release', title: 'Release harmful patterns', summary: 'Name what keeps repeating and choose supportive boundaries, habits, and sources of care.', planDivision: 'Spiritual Reflection & Personal Guidance', audience: 'For patterns that repeat in relationships, habits or self-talk and you want to choose differently.', includes: ['Naming the pattern with compassion, without shame', 'Supportive boundaries, habits and sources of care', 'A small, repeatable practice to replace the old loop'], duration: 'Confirmed on enquiry', price: 'Confirmed before booking', practitioner: 'Assigned and verified before confirmation', delivery: 'Confirmed on enquiry', booking: 'Agreed in writing before any payment', faqQ: 'How fast will the pattern change?', faqA: 'Change is gradual. We agree on a realistic first practice and review progress honestly with you.', },
  { id: 'confidence', category: 'Reflection', division: 'Reflection', icon: svgIcon(ICONS['diamond']), image: 'reflection', title: 'Spiritual confidence', summary: 'Reconnect with your values, intuition, and agency without fixed-fate predictions.', planDivision: 'Spiritual Reflection & Personal Guidance', audience: 'For self-doubt, decision fog, or wanting to reconnect with your values, intuition and agency.', includes: ['Reflection on values and inner knowing', 'Practical confidence practices for everyday decisions', 'Space to trust your voice without fixed-fate predictions'], duration: 'Confirmed on enquiry', price: 'Confirmed before booking', practitioner: 'Assigned and verified before confirmation', delivery: 'Confirmed on enquiry', booking: 'Agreed in writing before any payment', faqQ: 'Will you tell me what my future holds?', faqA: 'No fixed predictions. We strengthen the clarity you already carry so you can choose your next step.', },
  { id: 'new-love', category: 'Relationships', division: 'Relationships', icon: svgIcon(ICONS['heart']), image: 'newlove', title: 'New love and readiness', summary: 'Clarify what you want, what you will not repeat, and how to approach connection with care.', planDivision: 'Relationships & Family', audience: 'For seeking new love, recovering from an ending, or learning what you will not repeat.', includes: ['Clarity on wants, values and non-negotiables', 'A care-first approach to meeting new people', 'Reflection on old patterns so they are not carried forward blindly'], duration: 'Confirmed on enquiry', price: 'Confirmed before booking', practitioner: 'Assigned and verified before confirmation', delivery: 'Confirmed on enquiry', booking: 'Agreed in writing before any payment', faqQ: 'Can you bring a specific person into my life?', faqA: 'No. Guidance supports readiness and honest choices; it never promises to control another person.', },
  { id: 'home-peace', category: 'Grounding', division: 'Family & home', icon: svgIcon(ICONS['home']), image: 'protection', pos: '68% 30%', title: 'Peace in the home', summary: 'Create a steadier atmosphere through simple rituals, communication, and practical care.', planDivision: 'Relationships & Family', audience: 'For a household that feels tense or unsettled and you want a steadier atmosphere at home.', includes: ['Simple home rituals and rhythms for calm', 'Communication reflection for household members', 'Practical care steps for the spaces you live in'], duration: 'Confirmed on enquiry', price: 'Confirmed before booking', practitioner: 'Assigned and verified before confirmation', delivery: 'Confirmed on enquiry', booking: 'Agreed in writing before any payment', faqQ: 'Do I need materials or products?', faqA: 'No. Practices use ordinary household rhythms; you will never be pressured to buy anything.', },
  { id: 'jealousy-conflict', category: 'Relationships', division: 'Relationships', icon: svgIcon(ICONS['waves']), image: 'communication', pos: '74% 30%', title: 'Jealousy and conflict', summary: 'Understand the pattern, protect your boundaries, and prepare a calmer conversation.', planDivision: 'Relationships & Family', audience: 'For jealousy or conflict affecting a relationship and you want to understand the pattern beneath it.', includes: ['Non-judgemental reflection on triggers and needs', 'Boundaries that protect trust on all sides', 'Preparation for a calmer, honest conversation'], duration: 'Confirmed on enquiry', price: 'Confirmed before booking', practitioner: 'Assigned and verified before confirmation', delivery: 'Confirmed on enquiry', booking: 'Agreed in writing before any payment', faqQ: 'Will this conversation be used against me?', faqA: 'No. What you share stays private, and the session focuses on understanding — not blame.', },
  { id: 'future-direction', category: 'Purpose', division: 'Purpose', icon: svgIcon(ICONS['arrow']), image: 'future', title: 'Future direction', summary: 'Turn a broad question about your future into one honest, manageable next step.', planDivision: 'Purpose & Personal Development', audience: 'For broad future questions, big transitions, or feeling unsure what comes next.', includes: ['Turning a broad question into one honest next step', 'Reflection on priorities, timing and readiness', 'A manageable plan for the next season — not a fixed fate'], duration: 'Confirmed on enquiry', price: 'Confirmed before booking', practitioner: 'Assigned and verified before confirmation', delivery: 'Confirmed on enquiry', booking: 'Agreed in writing before any payment', faqQ: 'Will you predict my future?', faqA: 'No. We make the next step clearer; your choices and actions shape what follows.', }
];


// ── 80 defined services: 14 signature (above) + 66 additional (data file) ──
// Every defined service carries the full professional definition: purpose,
// audience, inclusions, preparation, what the customer receives, method,
// limitations, consent, follow-up, cancellation terms and feedback process.
const STANDARD_LIMITATIONS = [
  'Reflective guidance only — no fixed predictions and no guaranteed outcomes',
  'Never a replacement for medical, mental-health, legal or financial professionals',
  'Never a promise to control another person or guarantee love, wealth, pregnancy, employment or healing'
];
const STANDARD_CANCELLATION = 'Send a booking enquiry first — nothing is booked or charged until availability, practitioner, delivery, price and cancellation terms are agreed with you in writing. If plans change, tell us on WhatsApp as early as you can. Any payment-related refund terms are agreed in writing before any payment exists.';
const STANDARD_FEEDBACK = 'After your consultation we invite honest feedback. Feedback is published only with your permission, never edited into a claim, and complaints can be raised at any time via the support form in your account or on WhatsApp.';
const enrichDefinedService = (service) => ({
  price: 'Confirmed before booking',
  practitioner: 'Assigned and verified before confirmation',
  delivery: 'Confirmed on enquiry',
  booking: 'Agreed in writing before any payment',
  method: 'A private, reflective conversation shaped around your question, in your own spiritual language and cultural context.',
  consent: 'You choose what to share and may pause or stop at any time. Sessions are never recorded without your specific written consent.',
  followup: 'You receive session notes afterwards and may book a follow-up consultation. Follow-up is always your choice — never a condition of safety or blessing.',
  cancellation: STANDARD_CANCELLATION,
  feedback: STANDARD_FEEDBACK,
  practitionerRequirements: 'Verified by AZAN before assignment: identity, stated qualifications/experience and service knowledge checked; bound by the practitioner code of conduct (no fear-based selling, no promised outcomes).',
  preparation: 'Bring your question and anything that feels relevant — a dream, a name, a story or simply the feeling you want to explore. Share only what feels comfortable.',
  limitations: STANDARD_LIMITATIONS,
  availabilityStatus: 'available',
  ...service,
  group: service.group || SIGNATURE_GROUPS[service.id] || 'Spiritual clarity & personal direction',
  availabilityStatus: service.availabilityStatus || 'available',
  receives: service.receives && service.receives.length ? service.receives : (service.includes || []),
  icon: service.icon || svgIcon(ICONS[{ Reflection: 'moon', Relationships: 'heart', Purpose: 'compass', Grounding: 'shield', 'Ancestral work': 'spark', Learning: 'spark' }[service.category] || 'spark'])
});
const definedServices = [
  ...serviceCatalog.map(enrichDefinedService),
  ...ADDITIONAL_SERVICES.map(enrichDefinedService)
];
const definedServiceStatusLabel = (status) => ({ available: 'Enquiry open', coming_soon: 'Coming soon', in_development: 'In development', unavailable: 'Unavailable' }[status] || 'Enquiry open');
const definedToPathway = (service) => ({
  slug: service.id, title: service.title, division: service.planDivision || service.division, category: service.category,
  image: service.image, problem: service.group, format: definedServiceStatusLabel(service.availabilityStatus),
  summary: service.summary, audience: service.audience, includes: service.includes, duration: service.duration,
  preparation: service.preparation, receives: service.receives, limitations: service.limitations, availabilityStatus: service.availabilityStatus
});

const EXPANDED_PROBLEMS = [
  { slug: 'marriage-distance', title: 'Marriage distance and silence', division: 'Relationships & Family', category: 'Relationships', image: 'marriage' },
  { slug: 'money-stress-couple', title: 'Money stress inside a marriage', division: 'Relationships & Family', category: 'Relationships', image: 'communication' },
  { slug: 'in-law-boundaries', title: 'In-law tension and boundaries', division: 'Relationships & Family', category: 'Relationships', image: 'gathering' },
  { slug: 'jealousy-trust', title: 'Jealousy and rebuilding trust', division: 'Relationships & Family', category: 'Relationships', image: 'communication' },
  { slug: 'family-gathering-conflict', title: 'Arguments at family gatherings', division: 'Relationships & Family', category: 'Relationships', image: 'gathering' },
  { slug: 'elder-care-disagreements', title: 'Disagreements about caring for elders', division: 'Relationships & Family', category: 'Relationships', image: 'hands' },
  { slug: 'parenting-disagreements', title: 'Parents disagreeing about discipline', division: 'Relationships & Family', category: 'Relationships', image: 'hands' },
  { slug: 'new-baby-pressure', title: 'Pressure and exhaustion after a new baby', division: 'Relationships & Family', category: 'Relationships', image: 'newlove' },
  { slug: 'teenage-communication', title: 'Talking respectfully with teenagers', division: 'Relationships & Family', category: 'Relationships', image: 'communication' },
  { slug: 'grief-parent', title: 'Grief after losing a parent', division: 'Ancestral Heritage & Reflection', category: 'Ancestral work', image: 'lineage' },
  { slug: 'ancestor-guilt', title: 'Guilt and questions when remembering ancestors', division: 'Ancestral Heritage & Reflection', category: 'Ancestral work', image: 'lineage' },
  { slug: 'family-story-gaps', title: 'Gaps in family stories and identity', division: 'Ancestral Heritage & Reflection', category: 'Ancestral work', image: 'ancestors' },
  { slug: 'tense-home', title: 'A home that feels tense and heavy', division: 'Spiritual Reflection & Personal Guidance', category: 'Grounding', image: 'protection' },
  { slug: 'troubling-dreams', title: 'Troubling dreams and broken sleep', division: 'Spiritual Reflection & Personal Guidance', category: 'Reflection', image: 'dreamsnight' },
  { slug: 'recurring-dreams-person', title: 'Recurring dreams about the same person', division: 'Spiritual Reflection & Personal Guidance', category: 'Reflection', image: 'dreams' },
  { slug: 'dreams-deceased-relatives', title: 'Worrying dreams about relatives who have passed', division: 'Spiritual Reflection & Personal Guidance', category: 'Reflection', image: 'dreams' },
  { slug: 'work-burnout', title: 'Work burnout and loss of purpose', division: 'Purpose & Personal Development', category: 'Purpose', image: 'business' },
  { slug: 'business-pressure', title: 'Pressure around a business decision', division: 'Purpose & Personal Development', category: 'Purpose', image: 'business' },
  { slug: 'opportunity-fear', title: 'Fear of taking a new opportunity', division: 'Purpose & Personal Development', category: 'Purpose', image: 'opportunity' },
  { slug: 'career-transition', title: 'Career transition and starting again', division: 'Purpose & Personal Development', category: 'Purpose', image: 'future' },
  { slug: 'wedding-family-expectations', title: 'Wedding plans and family expectations', division: 'Relationships & Family', category: 'Relationships', image: 'marriage' },
  { slug: 'funeral-obligations', title: 'Funeral duties and family obligation pressure', division: 'Ancestral Heritage & Reflection', category: 'Ancestral work', image: 'gathering' },
  { slug: 'inheritance-disagreements', title: 'Inheritance and family property disagreements', division: 'Relationships & Family', category: 'Relationships', image: 'gathering' },
  { slug: 'elder-respect-communication', title: 'Respectful communication with elders', division: 'African Heritage & Culture', category: 'Ancestral work', image: 'gathering' },
  { slug: 'family-meeting-after-conflict', title: 'Calling a family meeting after conflict', division: 'African Heritage & Culture', category: 'Relationships', image: 'gathering' },
  { slug: 'storytelling-tradition-loss', title: 'Storytelling and oral tradition fading at home', division: 'African Heritage & Culture', category: 'Ancestral work', image: 'gathering' },
  { slug: 'language-loss-family', title: 'Children losing the home language', division: 'African Heritage & Culture', category: 'Ancestral work', image: 'lineage' },
  { slug: 'diaspora-identity', title: 'Cultural identity while living away from home', division: 'African Heritage & Culture', category: 'Reflection', image: 'future' },
  { slug: 'separation-healing', title: 'Healing after separation and starting again', division: 'Relationships & Family', category: 'Relationships', image: 'release' },
  { slug: 'new-love-readiness', title: 'Readiness for new love after hurt', division: 'Relationships & Family', category: 'Relationships', image: 'newlove' },
  { slug: 'trust-after-betrayal', title: 'Rebuilding trust after betrayal', division: 'Relationships & Family', category: 'Relationships', image: 'communication' },
  { slug: 'coparenting-after-separation', title: 'Calm communication when co-parenting', division: 'Relationships & Family', category: 'Relationships', image: 'hands' },
  { slug: 'ageing-parents-burnout', title: 'Exhaustion from caring for ageing parents', division: 'Relationships & Family', category: 'Relationships', image: 'hands' },
  { slug: 'pressure-about-children', title: 'Family pressure about having children', division: 'Relationships & Family', category: 'Relationships', image: 'newlove' },
  { slug: 'loneliness-relocation', title: 'Loneliness after moving or relocating', division: 'Spiritual Reflection & Personal Guidance', category: 'Reflection', image: 'future' },
  { slug: 'spiritual-confidence-loss', title: 'Losing confidence in your inner voice', division: 'Spiritual Reflection & Personal Guidance', category: 'Reflection', image: 'reflection' },
  { slug: 'repeating-patterns', title: 'The same pattern repeating in love and life', division: 'Spiritual Reflection & Personal Guidance', category: 'Grounding', image: 'release' }
];

const EXPANDED_FORMATS = [
  { slug: 'private-guidance', label: 'Private guidance conversation' },
  { slug: 'couple-preparation', label: 'Couple conversation preparation' },
  { slug: 'family-mediation', label: 'Family mediation preparation' },
  { slug: 'dream-reflection', label: 'Dream reflection session' },
  { slug: 'ancestral-memory', label: 'Ancestral memory session' },
  { slug: 'home-grounding', label: 'Home grounding session' },
  { slug: 'purpose-planning', label: 'Purpose and next-steps planning' },
  { slug: 'communication-boundaries', label: 'Communication and boundaries session' },
  { slug: 'grief-reflection', label: 'Grief reflection conversation' },
  { slug: 'new-beginning', label: 'New beginning readiness session' },
  { slug: 'conflict-repair', label: 'Conflict repair conversation' },
  { slug: 'elder-meeting', label: 'Elder and family meeting preparation' },
  { slug: 'follow-up', label: 'Follow-up and accountability session' }
];

const expandedExtras = [
  { slug: 'safety-and-support-home', title: 'Safety and support when home does not feel safe', division: 'Spiritual Reflection & Personal Guidance', category: 'Grounding', image: 'protection', problem: 'Safety at home', format: 'Safety-first support', summary: 'Safety-first reflective support and referral to professional and community help when home does not feel safe.', audience: 'For anyone who does not feel safe at home and wants a steady first step and trusted referrals.', includes: ['Safety-first conversation with no judgement and no pressure', 'Practical steps and professional/community referral options', 'A follow-up plan you control'], duration: 'Confirmed on enquiry' },
  { slug: 'culture-library-consultation', title: 'Culture Library research consultation', division: 'African Heritage & Culture', category: 'Ancestral work', image: 'ancestors', problem: 'Cultural knowledge research', format: 'Research consultation', summary: 'A conversation about contributing to, reviewing, or researching a Culture Library entry with sources and permission.', audience: 'For cultural contributors, reviewers, teachers and community knowledge holders.', includes: ['Discussion of the entry schema: sources, reviewer, review date', 'Permission and sensitivity boundaries agreed up front', 'A corrections process for published entries'], duration: 'Confirmed on enquiry' },
  { slug: 'practitioner-matching', title: 'Practitioner matching conversation', division: 'Spiritual Reflection & Personal Guidance', category: 'Reflection', image: 'hands', problem: 'Choosing the right practitioner', format: 'Matching conversation', summary: 'A short conversation to match your question with a suitable verified practitioner and delivery mode.', audience: 'For anyone unsure which service or practitioner fits their question.', includes: ['A short, no-pressure matching conversation', 'Clear explanation of suitable services and delivery modes', 'Price and terms confirmed before anything is booked'], duration: 'Confirmed on enquiry' },
  { slug: 'learning-path-consultation', title: 'Learning path consultation', division: 'African Learning & Community', category: 'Reflection', image: 'community', problem: 'Choosing a learning path', format: 'Learning consultation', summary: 'Choose a learning path — family memory, dreams, boundaries, grounding at home, or purpose and work.', audience: 'For learners, families, schools and community groups planning reflective learning.', includes: ['A conversation about your learning goal and audience', 'A recommended path from the learning hub', 'Next steps for articles, workshops or group sessions'], duration: 'Confirmed on enquiry' }
];

const EXPANDED_CATEGORY_CLOSERS = {
  'Relationships': 'You leave with words for the conversation you have been avoiding, and a calmer way to hold your boundary.',
  'Ancestral work': 'You leave with a clearer sense of where you stand with those who came before you, and one respectful next step.',
  'Reflection': 'You leave with your thoughts in order, a short written note of what surfaced, and a small practice for the week ahead.',
  'Purpose': 'You leave with the decision clearer, the costs named honestly, and a dated next step you chose yourself.',
  'Grounding': 'You leave with the space feeling calmer, a simple home practice, and a date to check in on how it is holding.',
  'Learning': 'You leave with a reading path, prompts to work through at home, and a way to share what you learn with family.'
};
const pathwaySummary = (problemTitle, formatLabel, category) => {
  const format = String(formatLabel || 'Guidance conversation');
  const article = /^[aeiou]/i.test(format) ? 'An' : 'A';
  return `${article} ${format.toLowerCase()} for ${String(problemTitle || 'your situation').toLowerCase()}. ${EXPANDED_CATEGORY_CLOSERS[category] || 'A calm, culturally respectful conversation and practical next steps.'}`;
};
const isTemplatedSummary = (text) => /^Reflective pathway for /i.test(text || '');

let expandedServices = EXPANDED_PROBLEMS.flatMap((problem) => EXPANDED_FORMATS.map((format) => ({
  slug: `${problem.slug}-${format.slug}`,
  title: `${problem.title} — ${format.label}`,
  division: problem.division,
  category: problem.category,
  image: problem.image,
  problem: problem.title,
  format: format.label,
  summary: pathwaySummary(problem.title, format.label, problem.category),
  audience: `For people facing ${problem.title.toLowerCase()} who want ${format.label.toLowerCase()} with care and clear boundaries.`,
  includes: [`A respectful session focused on ${problem.title.toLowerCase()}`, 'Culturally grounded reflection prompts and a home practice you choose', 'A grounded next step agreed with you — no outcome is guaranteed'],
  duration: 'Confirmed on enquiry'
}))).concat(expandedExtras);

const TOTAL_PATHWAYS = serviceCatalog.length + expandedServices.length;
const GENERATED_PATHWAYS = expandedServices.length;

const expandedCard = (entry) => `<article class="expanded-card"><button type="button" class="expanded-media" data-expanded-popout="${entry.slug}" style="background-image:url('${assets[entry.image] || assets.ancestors}')" aria-label="Open pop-out details for ${entry.title}"><span>${entry.format}</span></button><div class="expanded-body"><p class="eyebrow">${entry.division.toUpperCase()}</p><h3>${entry.title}</h3><p>${entry.summary}</p><div class="expanded-actions"><button class="text-button" type="button" data-expanded-popout="${entry.slug}">Pop-out details <span aria-hidden="true">＋</span></button><button class="text-button fav-button" type="button" data-favourite="${entry.slug}" aria-pressed="false">Save</button><a class="text-button" href="/booking?service=${entry.slug}">Book <span aria-hidden="true">→</span></a></div></div></article>`;

const bookingServiceOptions = () => `${SERVICE_GROUPS.map((group) => `<optgroup label="${group}">${definedServices.filter((service) => service.group === group).map((service) => `<option value="${service.id}">${service.title} — ${definedServiceStatusLabel(service.availabilityStatus)}</option>`).join('')}</optgroup>`).join('')}${[...new Set(expandedServices.map((entry) => entry.division))].map((division) => `<optgroup label="${division} pathways">${expandedServices.filter((entry) => entry.division === division && !definedServices.some((service) => service.id === entry.slug)).map((entry) => `<option value="${entry.slug}">${entry.title}</option>`).join('')}</optgroup>`).join('')}<option value="other">Not sure — help me choose</option>`;

const coreToPathway = (service) => ({
  slug: service.id, title: service.title, division: service.planDivision || service.division, category: service.category,
  image: service.image, problem: service.title, format: 'Signature service', summary: service.summary,
  audience: service.audience, includes: service.includes, duration: service.duration
});

const openPathwayModal = (entry) => {
  if (!modal || !modalContent || !entry) return;
  modalTrigger = document.activeElement;
  modalContent.innerHTML = `<div class="modal-image zoom-host" data-zoom data-zoom-src="${assets[entry.image] || assets.ancestors}" data-zoom-label="${escapeHtml(entry.title)}" style="background-image:url('${assets[entry.image] || assets.ancestors}')"></div><div class="modal-copy"><p class="eyebrow">${entry.division.toUpperCase()}</p><h2 id="service-modal-title">${entry.title}</h2><div class="modal-tags"><span>${entry.problem}</span><span>${entry.format}</span></div><p>${entry.summary}</p><h3>Who this is for</h3><p>${entry.audience}</p><h3>What the session includes</h3><ul>${entry.includes.map((item) => `<li>${item}</li>`).join('')}</ul>${entry.receives && entry.receives.length && entry.receives.join('|') !== entry.includes.join('|') ? `<h3>What you receive</h3><ul>${entry.receives.map((item) => `<li>${item}</li>`).join('')}</ul>` : ''}${entry.preparation ? `<h3>Preparation</h3><p>${entry.preparation}</p>` : ''}${entry.limitations && entry.limitations.length ? `<h3>Limitations</h3><ul>${entry.limitations.map((item) => `<li>${item}</li>`).join('')}</ul>` : ''}<div class="pathway-facts"><div><span>Duration</span><strong>${entry.duration}</strong></div><div><span>Price</span><strong>Confirmed before booking — no payment on this website yet</strong></div><div><span>Practitioner</span><strong>Assigned & verified before confirmation</strong></div><div><span>Delivery</span><strong>Online or in-person, confirmed on enquiry</strong></div></div><p class="form-notice">Reflective guidance only: no fixed predictions, no guaranteed outcomes, and never a replacement for medical, mental-health or legal care. Cancellation terms are agreed with you in writing before any payment.</p><div class="service-actions"><button class="outline-button fav-button" type="button" data-favourite="${entry.slug}" aria-pressed="false">Save pathway</button><a class="gold-button inline-button" href="/booking?service=${entry.slug}" data-close-modal-link>Book this pathway <span aria-hidden="true">↗</span></a><a class="outline-button" href="${whatsappEnquiry(`Hello AZAN, I would like to enquire about ${entry.title}. Please let me know how to begin.`)}" target="_blank" rel="noreferrer">Enquire on WhatsApp ↗</a></div></div>`;
  updateFavouritesButtons();
  if (!modal.open) { try { modal.showModal(); } catch { modal.open = true; } }
  window.requestAnimationFrame(() => modal.classList.add('is-entering'));
  modal.querySelector('.modal-close')?.focus();
};

const openGuideModal = (guide) => {
  if (!modal || !modalContent || !guide) return;
  modalTrigger = document.activeElement;
  const steps = Array.isArray(guide.steps) ? guide.steps : [];
  const prompts = Array.isArray(guide.prompts) ? guide.prompts : [];
  modalContent.innerHTML = `<div class="modal-image zoom-host" data-zoom data-zoom-src="${assets[guide.image_key] || assets.gathering}" data-zoom-label="${escapeHtml(guide.title)}" style="background-image:url('${assets[guide.image_key] || assets.gathering}')"></div><div class="modal-copy"><p class="eyebrow">${guide.kind === 'practice' ? 'CULTURAL PRACTICE' : 'FAMILY PROBLEM GUIDE'} · ${escapeHtml(guide.division)}</p><h2 id="service-modal-title">${escapeHtml(guide.title)}</h2><p>${escapeHtml(guide.summary)}</p>${steps.length ? `<h3>Steps</h3><ol>${steps.map((step) => `<li>${escapeHtml(step)}</li>`).join('')}</ol>` : ''}${prompts.length ? `<h3>Reflect on</h3><ul>${prompts.map((prompt) => `<li>${escapeHtml(prompt)}</li>`).join('')}</ul>` : ''}${guide.cultural_context ? `<p>${escapeHtml(guide.cultural_context)}</p>` : ''}<p class="form-notice">${guide.sensitivity === 'context-required' ? 'Adapt this guide with your family elders and your own traditions.' : 'A reflective guide — adapt with your family elders and your own traditions.'}</p><div class="service-actions"><a class="gold-button inline-button" href="/booking" data-close-modal-link>Book a related conversation <span aria-hidden="true">↗</span></a><a class="outline-button" href="/culture" data-close-modal-link>Back to Culture Library <span aria-hidden="true">→</span></a></div></div>`;
  if (!modal.open) { try { modal.showModal(); } catch { modal.open = true; } }
  window.requestAnimationFrame(() => modal.classList.add('is-entering'));
  modal.querySelector('.modal-close')?.focus();
};

const definedDirectoryMarkup = () => `<section class="defined-directory" aria-labelledby="defined-services-title"><div class="route-intro"><p class="eyebrow">THE 80 DEFINED SERVICES</p><h2 id="defined-services-title">80 services,<br /><em>properly defined.</em></h2><p>Every AZAN service below has its own definition: purpose, audience, what happens, preparation, what you receive, limitations and FAQs. "Enquiry open" means a verified practitioner is assigned before anything is confirmed. Pathways further down help you discover by problem — they are discovery routes into these services, not separate promises.</p></div>${SERVICE_GROUPS.map((group, gi) => `<div class="defined-group"><h3><span>${String(gi + 1).padStart(2, '0')}</span> ${group} <small>· ${definedServices.filter((service) => service.group === group).length} services</small></h3><div class="defined-grid">${definedServices.filter((service) => service.group === group).map((service) => `<article class="defined-card zoom-host" data-zoom data-zoom-src="${assets[service.image] || assets.ancestors}" data-zoom-label="${escapeHtml(service.title)}"><span class="defined-media" aria-hidden="true" style="background-image:url('${assets[service.image] || assets.ancestors}')"></span><div><p class="eyebrow">${group.toUpperCase()}</p><h4>${service.title}</h4><p>${service.summary}</p><p class="status-chip status-${service.availabilityStatus}">${definedServiceStatusLabel(service.availabilityStatus)}</p><div class="defined-actions"><a class="text-button" href="/services/catalogue/${service.id}">Full service page <span aria-hidden="true">→</span></a><button class="text-button" type="button" data-catalog-popout="${service.id}">Pop-out <span aria-hidden="true">＋</span></button><button class="text-button fav-button" type="button" data-favourite="${service.id}" aria-pressed="false">Save</button></div></div></article>`).join('')}</div></div>`).join('')}</section>`;

const serviceCatalogCard = (service) => `<article class="catalog-card zoom-host" data-catalog-card data-category="${service.category}" data-zoom data-zoom-src="${assets[service.image] || assets.ancestors}" data-zoom-label="${escapeHtml(service.title)}"><span class="catalog-media" aria-hidden="true" style="background-image:url('${assets[service.image] || assets.ancestors}');background-position:${service.pos || '50% 50%'}"></span><div class="catalog-icon" aria-hidden="true">${service.icon}</div><div><p class="eyebrow">${(service.division || service.category).toUpperCase()}</p><h3>${service.title}</h3><p>${service.summary}</p><a class="text-button" href="/services/catalogue/${service.id}">View service page <span aria-hidden="true">→</span></a><button class="text-button" type="button" data-catalog-popout="${service.id}">Quick view <span aria-hidden="true">＋</span></button><button class="text-button fav-button" type="button" data-favourite="${service.id}" aria-pressed="false">Save</button><a class="text-button" href="https://wa.me/27732552543?text=${encodeURIComponent('Hello AZAN, I would like to enquire about ' + service.title + '.')}" target="_blank" rel="noreferrer">Enquire ↗</a></div></article>`;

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
  '/': { title: 'AZAN — Home', description: 'Reflective spiritual guidance, cultural learning, and practical care from AZAN.' },
  '/guidance': { title: 'AZAN — Guidance', description: 'Explore grounded, reflective guidance for dreams, relationships, protection, prosperity, and ancestral connection.' },
  '/dreams': { title: 'AZAN — Dream Interpretation', description: 'Explore dreams through memory, emotion, symbols, and practical reflection.' },
  '/approach': { title: 'AZAN — Our Approach', description: 'Learn how AZAN keeps spiritual reflection respectful, grounded, and centered on your agency.' },
  '/contact': { title: 'AZAN — Contact', description: 'Begin a private conversation with AZAN and choose the contact path that works for you.' },
  '/services/dreams': { title: 'AZAN — Dream Interpretation Service', description: 'A grounded dream interpretation conversation for recurring dreams, symbols, feelings, and reflection.' },
  '/services/love': { title: 'AZAN — Love & Relationship Guidance', description: 'Reflective support for relationship uncertainty, communication, boundaries, and your next honest step.' },
  '/services/protection': { title: 'AZAN — Protection & Clearing', description: 'Grounded spiritual support for heavy feelings, home-care, daily rhythm, and practical wellbeing.' },
  '/services/prosperity': { title: 'AZAN — Prosperity & Purpose', description: 'Reflective support for business decisions, career transitions, purpose, and practical momentum.' },
  '/services/ancestors': { title: 'AZAN — Ancestral Connection', description: 'A respectful conversation about family memory, lineage, belonging, grief, and present-day choices.' },
  '/divisions': { title: 'AZAN — Six Divisions', description: 'Explore the six Azan platform divisions: heritage, ancestral reflection, spiritual guidance, relationships, purpose, and learning.' },
  '/culture': { title: 'AZAN — African Cultural Knowledge Library', description: 'A searchable research structure for African cultures by region and people. Entries publish only when sourced and culturally reviewed.' },
  '/learn': { title: 'AZAN — Learning', description: 'Learning paths, courses in development, workshops, interviews, articles and materials for heritage and personal reflection.' },
  '/practitioners': { title: 'AZAN — Practitioners', description: 'How Azan verifies practitioners before any profile, qualification or service assignment is published.' },
  '/booking': { title: 'AZAN — Booking Enquiry', description: 'Start a booking enquiry: choose a service, practitioner preference, delivery, date and time zone. Nothing is charged until details are agreed.' },
  '/account': { title: 'AZAN — Your Private Space', description: 'Your private journal, enquiry history, consent preferences and settings on this device. No password and no payment are taken here.' },
  '/trust': { title: 'AZAN — Trust, Safety & Representation', description: 'How Azan protects visitors: verified practitioners, permission for cultural material, no fear-based selling, POPIA-aware privacy.' },
  '/admin': { title: 'AZAN — Operations Overview', description: 'How Azan content, services, enquiries and deploys are managed: GitHub pull requests, tests, then deployment after merge.' }
};
contentPages.forEach((page) => { routeMeta[page.path] = { title: `AZAN — ${page.title}`, description: page.intro }; });
serviceCatalog.forEach((service) => { routeMeta[`/services/catalogue/${service.id}`] = { title: `AZAN — ${service.title}`, description: service.summary }; });

const serviceCard = (key, service) => `
  <article class="route-service-card">
    <div class="route-service-image zoom-host" data-zoom data-zoom-src="${service.image}" data-zoom-label="${escapeHtml(service.title)}" style="background-image:url('${service.image}')"></div>
    <div class="route-service-body"><p class="eyebrow">${service.eyebrow}</p><h3>${service.title}</h3><p>${service.short}</p><div class="service-actions"><a class="text-button" href="/services/${key}">Full service page <span aria-hidden="true">↗</span></a><button class="text-button" type="button" data-service-popout="${key}">Quick view <span aria-hidden="true">＋</span></button></div></div>
  </article>`;

const detailPage = (key) => {
  const service = services[key];
  const catalogueByKey = { dreams: 'dreams', love: 'love-clarity', protection: 'protection-grounding', prosperity: 'business-growth', ancestors: 'ancestral-connection' };
  const cat = serviceCatalog.find((item) => item.id === catalogueByKey[key]);
  return `<section class="route-page service-detail-page">
    <div class="detail-hero zoom-host" data-zoom data-zoom-src="${service.image}" data-zoom-label="${escapeHtml(service.title)}" style="background-image:linear-gradient(90deg, rgba(8,9,9,.95), rgba(8,9,9,.52) 55%, rgba(8,9,9,.1)), url('${service.image}')">
      <div class="detail-hero-copy"><a class="back-link" href="/guidance">← All guidance</a><p class="eyebrow">${service.eyebrow}</p><h1>${service.title}</h1><p>${service.short}</p><a class="gold-button inline-button" href="/contact?topic=${key}">Ask about this service <span>↗</span></a></div>
    </div>
    <div class="detail-layout"><div class="detail-main"><p class="eyebrow">WHAT TO EXPECT</p><h2>A considered conversation, shaped around your question.</h2><div class="detail-notes">${service.details.map((item, index) => `<div class="detail-note"><span>0${index + 1}</span><p>${item}</p></div>`).join('')}</div></div><aside class="detail-aside"><span class="aside-label">Typical session</span><strong>${service.duration}</strong><span class="aside-rule"></span><span class="aside-label">Held with care</span><p>Private, respectful, and grounded in your lived experience. You decide what you are ready to share.</p><a class="outline-button" href="/contact?topic=${key}">Start a conversation <span>→</span></a><button class="text-button" type="button" data-service-popout="${key}">Quick view <span aria-hidden="true">＋</span></button></aside></div>
    ${cat ? `<div class="detail-layout"><div class="detail-main"><p class="eyebrow">SESSION FACTS</p><h2>Price, practitioner, delivery & booking — up front.</h2><div class="service-facts">${[['Duration', cat.duration], ['Price', `${cat.price} — confirmed before booking; no payment is taken on this website yet.`], ['Practitioner responsible', cat.practitioner], ['Delivery', `${cat.delivery} — online or in-person confirmed on enquiry.`], ['Booking & cancellation', `${cat.booking}. Nothing is confirmed or charged until agreed with you.`], ['Platform division', cat.planDivision]].map(([label, value], index) => `<div class="detail-note"><span>0${index + 1}</span><p><strong>${label}:</strong> ${value}</p></div>`).join('')}</div>
    <p class="eyebrow">FREQUENTLY ASKED QUESTIONS</p><div class="faq-list"><details><summary>${cat.faqQ}<span>＋</span></summary><p>${cat.faqA}</p></details><details><summary>How much does this session cost?<span>＋</span></summary><p>The price is confirmed with you before any booking or payment, and no payment is taken on this website yet.</p></details><details><summary>What are the booking and cancellation terms?<span>＋</span></summary><p>Nothing is booked or charged until availability, practitioner, delivery, price and terms are agreed with you in writing. If plans change, tell us on WhatsApp as early as you can.</p></details></div>
    <div class="trust-note"><p class="eyebrow">CONSENT & BOUNDARIES</p><h2>You stay in charge of your story.</h2><p>Share only what feels comfortable. Reflective guidance only — no fixed predictions, no guaranteed outcomes, and never a replacement for professional care.</p></div>
    <a class="outline-button" href="/services/catalogue/${cat.id}">Open the full catalogue service page <span>→</span></a></div></div>` : ''}
  </section>`;
};

const whatsappEnquiry = (text) => `https://wa.me/27732552543?text=${encodeURIComponent(text)}`;

const catalogueDetailPage = (service) => {
  const image = assets[service.image] || assets.ancestors;
  const open = service.availabilityStatus === 'available';
  const faqs = [
    ...(service.faqQ ? [{ q: service.faqQ, a: service.faqA }] : []),
    { q: 'How much does this session cost?', a: 'The price is confirmed with you before any booking or payment. No payment is taken on this website yet, and you will never be charged without agreeing the price first.' },
    { q: 'Who will I speak with, and how will the session happen?', a: 'A verified practitioner is assigned and the delivery mode — online or in-person — is confirmed with you during your enquiry. Practitioner profiles publish only after verification, with their consent.' },
    { q: 'What are the booking and cancellation terms?', a: service.cancellation },
    { q: 'What happens after the session?', a: service.followup },
    { q: 'What are the boundaries of this service?', a: 'This is reflective guidance only: no fixed predictions, no guaranteed outcomes, never a promise to control another person, and never a replacement for medical, mental-health or legal care.' }
  ];
  const facts = [
    ['Status', `${definedServiceStatusLabel(service.availabilityStatus)}${open ? ' — enquiry open; a verified practitioner is assigned before confirmation' : ' — defined and in preparation; register interest and we will confirm timing honestly'}`],
    ['Duration', service.duration],
    ['Price', `${service.price} — confirmed with you before booking. No payment is taken on this website yet.`],
    ['Practitioner responsible', service.practitioner],
    ['Delivery', `${service.delivery} — online or in-person options are confirmed during your enquiry.`],
    ['Booking & cancellation', `${service.booking}. No booking is confirmed and nothing is charged until the details are agreed with you.`],
    ['Service category', service.group],
    ['Platform division', service.planDivision || service.division]
  ];
  const listBlock = (eyebrow, title, items) => items && items.length ? `<p class="eyebrow">${eyebrow}</p><h2>${title}</h2><div class="detail-notes">${items.map((item, index) => `<div class="detail-note"><span>0${index + 1}</span><p>${item}</p></div>`).join('')}</div>` : '';
  return `<section class="route-page service-detail-page">
    <div class="detail-hero zoom-host" data-zoom data-zoom-src="${image}" data-zoom-label="${escapeHtml(service.title)}" style="background-image:linear-gradient(90deg, rgba(8,9,9,.95), rgba(8,9,9,.52) 55%, rgba(8,9,9,.1)), url('${image}')">
      <div class="detail-hero-copy"><a class="back-link" href="/guidance">← All guidance</a><p class="eyebrow">${(service.group || '').toUpperCase()} · ${(service.planDivision || service.division || '').toUpperCase()}</p><h1>${service.title}</h1><p>${service.summary}</p><p class="status-chip status-${service.availabilityStatus}">${definedServiceStatusLabel(service.availabilityStatus)}</p><a class="gold-button inline-button" href="/booking?service=${service.id}">${open ? 'Book this service' : 'Register interest'} <span aria-hidden="true">↗</span></a><button class="outline-button" type="button" data-catalog-popout="${service.id}">Quick pop-out <span aria-hidden="true">＋</span></button></div>
    </div>
    <div class="detail-layout"><div class="detail-main">
      <p class="eyebrow">WHO THIS IS FOR</p><h2>${service.audience}</h2>
      ${listBlock('WHAT THE PRACTITIONER DOES', 'What happens during the consultation.', service.includes)}
      ${listBlock('WHAT YOU RECEIVE', 'What you take away from the session.', (service.receives || []).join('|') !== (service.includes || []).join('|') ? service.receives : [])}
      <p class="eyebrow">HOW IT WORKS</p><h2>Method, preparation and pace.</h2>
      <p>${service.method}</p>
      <div class="detail-notes"><div class="detail-note"><span>01</span><p><strong>Preparation:</strong> ${service.preparation}</p></div><div class="detail-note"><span>02</span><p><strong>Consent:</strong> ${service.consent}</p></div><div class="detail-note"><span>03</span><p><strong>Follow-up:</strong> ${service.followup}</p></div></div>
      ${listBlock('LIMITATIONS & SAFETY BOUNDARIES', 'What this service does not do.', service.limitations)}
      <p class="eyebrow">FREQUENTLY ASKED QUESTIONS</p><h2>Clear answers before you begin.</h2>
      <div class="faq-list">${faqs.map((faq) => `<details><summary>${faq.q}<span>＋</span></summary><p>${faq.a}</p></details>`).join('')}</div>
      ${(() => { const related = definedServices.filter((item) => item.group === service.group && item.id !== service.id).slice(0, 3); return related.length ? `<p class="eyebrow">RELATED SERVICES</p><h2>Continue exploring.</h2><div class="related-grid">${related.map((item) => `<a class="related-card zoom-host" href="/services/catalogue/${item.id}" data-zoom data-zoom-src="${assets[item.image] || assets.ancestors}" data-zoom-label="${escapeHtml(item.title)}"><span class="related-media" style="background-image:url('${assets[item.image] || assets.ancestors}')"></span><span><strong>${escapeHtml(item.title)}</strong><small>${escapeHtml(item.summary)}</small></span></a>`).join('')}</div>` : ''; })()}
      <div class="trust-note"><p class="eyebrow">CONSENT & BOUNDARIES</p><h2>You stay in charge of your story.</h2><p>Share only what feels comfortable. You may pause or stop at any time. Reflective guidance does not replace professional care, and no outcome is ever guaranteed. ${service.feedback}</p></div>
    </div><aside class="detail-aside"><span class="aside-label">Session facts</span>${facts.map(([label, value]) => `<span class="aside-label">${label}</span><strong>${value}</strong><span class="aside-rule"></span>`).join('')}<span class="aside-label">Held with care</span><p>Private, respectful, and bound by the AZAN practitioner code of conduct: no fear-based selling, no promised outcomes, no pressure to return.</p><a class="gold-button inline-button" href="/booking?service=${service.id}">${open ? 'Begin booking enquiry' : 'Register interest'} <span aria-hidden="true">→</span></a></aside></div>
  </section>`;
};

const platformDivisions = [
  { name: 'African Heritage & Culture', blurb: 'Cultural education, traditions, storytelling, heritage preservation and community knowledge.', href: '/culture', status: 'Culture Library — research structure live', imageKey: 'gathering' },
  { name: 'Ancestral Heritage & Reflection', blurb: 'Family heritage exploration, remembrance, ancestral history and reflective guidance.', href: '/services/catalogue/ancestral-connection', status: 'Service live in the 80-service catalogue', imageKey: 'lineage' },
  { name: 'Spiritual Reflection & Personal Guidance', blurb: 'Dream interpretation, personal reflection, life direction and spiritual confidence.', href: '/guidance', status: 'Services live in the 80-service catalogue', imageKey: 'dreamsnight' },
  { name: 'Relationships & Family', blurb: 'Love, marriage, family relationships, conflict resolution and household peace.', href: '/guidance', status: 'Services live in the 80-service catalogue', imageKey: 'marriage' },
  { name: 'Purpose & Personal Development', blurb: 'Business reflection, opportunity planning, confidence, personal growth and life transitions.', href: '/guidance', status: 'Services live in the 80-service catalogue', imageKey: 'business' },
  { name: 'African Learning & Community', blurb: 'Workshops, cultural courses, educational resources, interviews and community programmes.', href: '/learn', status: 'Learning hub live — courses in development', imageKey: 'community' }
];

const divisionsPage = () => `<section class="route-page editorial-route">
  <div class="route-intro"><a class="back-link" href="/">← Home</a><p class="eyebrow">THE AZAN PLATFORM</p><h1>Six divisions.<br /><em>One trusted home.</em></h1><p>Azan is growing from a guidance website into an African cultural, ancestral, heritage and personal-guidance platform. These are the six divisions that organise everything — services, culture, learning and community. They are proposed divisions, not claims that every service is already offered.</p></div>
  <div class="division-grid">${platformDivisions.map((item, index) => { const count = serviceCatalog.filter((service) => service.planDivision === item.name).length; return `<a class="division-card zoom-host" href="${item.href}" data-zoom data-zoom-src="${assets[item.imageKey] || assets.ancestors}" data-zoom-label="${escapeHtml(item.name)}"><span class="division-media" aria-hidden="true" style="background-image:url('${assets[item.imageKey] || assets.ancestors}')"></span><span class="division-body"><small>DIVISION 0${index + 1} · ${item.status.toUpperCase()}</small><strong>${item.name}</strong><p>${item.blurb}</p><small>${count ? `${count} catalogue ${count === 1 ? 'pathway' : 'pathways'} · ` : ''}Explore <span aria-hidden="true">→</span></small></span></a>`; }).join('')}</div>
  <div class="route-callout"><p class="eyebrow">HOW AZAN GROWS</p><h2>Accuracy first, then expansion.</h2><p>Azan launches with Southern African cultures first, then East Africa, then expands across the continent through verified research and community participation — never by claiming all traditions are the same.</p><a class="outline-button" href="/culture">See the Culture Library plan <span>→</span></a></div>
</section>`;

const cultureAreas = [
  { region: 'Southern Africa', phase: 'Launch first', peoples: ['Zulu', 'Xhosa', 'Sotho', 'Tswana', 'Pedi', 'Venda', 'Tsonga', 'Swati', 'Ndebele', 'Shona', 'Lozi'] },
  { region: 'East Africa', phase: 'Second', peoples: ['Baganda', 'Banyankole', 'Basoga', 'Kikuyu', 'Luo', 'Maasai', 'Oromo', 'Somali'] },
  { region: 'West Africa', phase: 'Expansion', peoples: ['Yoruba', 'Igbo', 'Akan', 'Ewe', 'Wolof', 'Mandinka'] },
  { region: 'Central Africa', phase: 'Expansion', peoples: ['Kongo', 'Luba', 'Mongo', 'Fang', 'Chokwe'] },
  { region: 'North Africa', phase: 'Expansion', peoples: ['Amazigh', 'Egyptian', 'Nubian', 'Tuareg'] }
];

const cultureEntries = [
  { slug: 'zulu-overview', people: ['Zulu'], country: 'South Africa', region: 'Southern Africa', languages: ['isiZulu'], alternateNames: ['amaZulu', 'Zulu people'], subject: 'History and society overview', sensitivity: 'public', reviewStatus: 'educational_overview', reviewedAt: '2026-12-15', contributor: 'AZAN research desk', culturalReviewer: 'Community review in progress', history: "The Zulu (amaZulu) are a Nguni-speaking people centred in KwaZulu-Natal, South Africa, and the country's largest ethnic group. In the early 19th century many independent Nguni clans were united under Shaka into a single Zulu nation, giving the clan name to the whole people. Society was historically organised through patrilineal clans led by chiefs and headmen (izinduna), with age-regiments (impi) formed from age sets. Today isiZulu is widely spoken across South Africa and is an official language. This is a sourced educational introduction — specific customs belong to their communities and knowledge holders.", sources: [['Encyclopaedia Britannica — Zulu', 'https://www.britannica.com/topic/Zulu'], ['Encyclopaedia Britannica — Zulu language', 'https://www.britannica.com/topic/Zulu-language']] },
  { slug: 'xhosa-overview', people: ['Xhosa'], country: 'South Africa', region: 'Southern Africa', languages: ['isiXhosa'], alternateNames: ['amaXhosa', 'Xosa (former spelling)'], subject: 'History and society overview', sensitivity: 'public', reviewStatus: 'educational_overview', reviewedAt: '2026-12-15', contributor: 'AZAN research desk', culturalReviewer: 'Community review in progress', history: "The Xhosa (amaXhosa) are a Nguni-speaking people living primarily in the Eastern Cape, organised into patrilineal clans including the Gcaleka, Rharhabe, Ngqika and Ndlambe. Through the late 18th and 19th centuries, conflicts known as the Cape Frontier Wars with Dutch and British settlers — fought mainly over land and grazing — ended in defeat and annexation by the Cape Colony. A defining national trauma was the cattle-killing of 1856–57, after prophecies associated with the prophetess Nongqawuse urged the slaughter of cattle and destruction of crops; famine followed and weakened resistance. Under apartheid, Transkei and Ciskei were designated homelands; in 1994 they became part of the Eastern Cape.", sources: [['Encyclopaedia Britannica — Xhosa', 'https://www.britannica.com/topic/Xhosa'], ['Encyclopaedia Britannica Kids — Xhosa', 'https://kids.britannica.com/kids/article/Xhosa/602325']] },
  { slug: 'sotho-overview', people: ['Sotho'], country: 'Lesotho & South Africa', region: 'Southern Africa', languages: ['Sesotho'], alternateNames: ['Basotho', 'Basuto (former spelling)'], subject: 'History and society overview', sensitivity: 'public', reviewStatus: 'educational_overview', reviewedAt: '2026-12-15', contributor: 'AZAN research desk', culturalReviewer: 'Community review in progress', history: "The Sotho (Basotho) are a Bantu-speaking people who form the majority population of Lesotho, with additional communities in South Africa. They are historically agriculturalists who settled in the fertile Caledon River valleys from about the 16th century. In the 19th century Moshoeshoe I united many chiefdoms from his defensive stronghold at Thaba Bosiu (occupied in 1824), founding the Sotho nation later called Basutoland. After periods as a British protectorate and under Cape Colony administration, Basutoland became the independent Kingdom of Lesotho in 1966.", sources: [['Encyclopaedia Britannica — Basuto', 'https://www.britannica.com/topic/Basuto'], ['Encyclopaedia Britannica — History of Lesotho', 'https://www.britannica.com/topic/history-of-Lesotho']] },
  { slug: 'tswana-overview', people: ['Tswana'], country: 'Botswana & South Africa', region: 'Southern Africa', languages: ['Setswana'], alternateNames: ['Batswana', 'Bechuana (former spelling)'], subject: 'History and society overview', sensitivity: 'public', reviewStatus: 'educational_overview', reviewedAt: '2026-12-15', contributor: 'AZAN research desk', culturalReviewer: 'Community review in progress', history: "The Tswana (Batswana) are a Sotho-speaking people of Botswana and northern South Africa, historically living in grasslands as cattle-keepers and cultivators of maize and sorghum. Major historic groupings include the Kwena, Kgatla, Hurutshe, Rolong, Tlhaping and Tlokwa. Political life centred on the ward — a self-governing community of related families — led by a chief advised by officials, with major policy requiring the approval of a general council. In 1977 South Africa's apartheid government created the “independent” homeland of Bophuthatswana for Tswana people; it was never internationally recognised and was abolished in 1994.", sources: [['Encyclopaedia Britannica — Tswana', 'https://www.britannica.com/topic/Tswana']] },
  { slug: 'venda-overview', people: ['Venda'], country: 'South Africa', region: 'Southern Africa', languages: ['Tshivenda'], alternateNames: ['Vhavenda', 'Bavenda'], subject: 'History and society overview', sensitivity: 'public', reviewStatus: 'educational_overview', reviewedAt: '2026-12-15', contributor: 'AZAN research desk', culturalReviewer: 'Community review in progress', history: "The Venda (Vhavenda) are a Bantu-speaking people of Limpopo province in South Africa's far northeast, near the Zimbabwe border. Often described as a “composite people”, they migrated through Zimbabwe from the northwest in several waves, with ancestral links reaching back to the medieval Mapungubwe kingdom. Their mountainous, well-watered homeland helped them resist invasion during the 19th century, and they were among the last peoples in the region to come under European control. Chief Thohoyandou (18th century) is remembered as a foundational leader. Tshivenda is related to Shona.", sources: [['Encyclopaedia Britannica — Venda', 'https://www.britannica.com/topic/Venda-people'], ['Encyclopaedia Britannica Kids — Venda', 'https://kids.britannica.com/students/article/Venda/623355']] },
  { slug: 'tsonga-overview', people: ['Tsonga'], country: 'South Africa, Mozambique, Zimbabwe & Eswatini', region: 'Southern Africa', languages: ['Xitsonga'], alternateNames: ['Shangaan', 'amaTsonga'], subject: 'History and society overview', sensitivity: 'public', reviewStatus: 'educational_overview', reviewedAt: '2026-12-15', contributor: 'AZAN research desk', culturalReviewer: 'Community review in progress', history: "The Tsonga (amaTsonga) are a Bantu-speaking people of southern Mozambique, Zimbabwe, Eswatini and South Africa's Limpopo and Mpumalanga provinces. Historically organised in independent groups, many were later conquered by Nguni peoples in the 19th century, when Shangaan migrants from what is now Mozambique joined Tsonga communities. Agriculture and pastoralism — with cassava as a staple crop — anchor rural life, and many Tsonga households also depend on wage labour. Village society is patrilineal and bridewealth is customary. Xitsonga is one of South Africa's official languages.", sources: [['Encyclopaedia Britannica — Shangaan (Tsonga)', 'https://www.britannica.com/topic/Shangaan-people']] },
  { slug: 'swati-overview', people: ['Swati'], country: 'Eswatini & South Africa', region: 'Southern Africa', languages: ['siSwati'], alternateNames: ['amaSwazi', 'Swazi'], subject: 'History and society overview', sensitivity: 'public', reviewStatus: 'educational_overview', reviewedAt: '2026-12-15', contributor: 'AZAN research desk', culturalReviewer: 'Community review in progress', history: "The Swati (amaSwazi) are a Nguni-speaking people of Eswatini (formerly Swaziland), neighbouring Mpumalanga province in South Africa and Mozambique. With the Zulu and Xhosa they form the southern Nguni group. The Swazi nation was strengthened in the 19th century under leaders such as Sobhuza I and Mswati II. Traditional authority is shared between the hereditary king and the Queen Mother, who holds an official position in her own right. Men are also organised through age groups that are reorganised every five to seven years, alongside strong clan structures. Most Swati are agriculturists and pastoralists.", sources: [['Encyclopaedia Britannica — Swazi', 'https://www.britannica.com/topic/Swazi-people']] },
  { slug: 'ndebele-overview', people: ['Ndebele'], country: 'Zimbabwe & South Africa', region: 'Southern Africa', languages: ['isiNdebele', 'Southern Ndebele'], alternateNames: ['amaNdebele', 'Matabele (historical name in Zimbabwe)'], subject: 'History and society overview', sensitivity: 'public', reviewStatus: 'educational_overview', reviewedAt: '2026-12-15', contributor: 'AZAN research desk', culturalReviewer: 'Community review in progress', history: "The name Ndebele covers closely related Nguni peoples of Zimbabwe and South Africa. In Zimbabwe — historically called the Matabele — the Ndebele kingdom was founded by Mzilikazi, a commander under Shaka who broke with the Zulu king in 1823 and led his followers north through Basutoland and the Transvaal. Around 1840 they settled in what became Matabeleland, centred on Bulawayo, where Mzilikazi's son Lobengula succeeded him; the kingdom was defeated by the British South Africa Company in 1893. South Africa's amaNdebele are a distinct but related people, living mainly in Mpumalanga and Gauteng.", sources: [['Encyclopaedia Britannica — Ndebele', 'https://www.britannica.com/topic/Ndebele-Zimbabwean-people'], ['Encyclopaedia Britannica — Mzilikazi', 'https://www.britannica.com/biography/Mzilikazi']] },
  { slug: 'pedi-overview', people: ['Pedi'], country: 'South Africa', region: 'Southern Africa', languages: ['Sepedi'], alternateNames: ['Bapedi', 'Transvaal Sotho (historical name)'], subject: 'History and society overview', sensitivity: 'public', reviewStatus: 'educational_overview', reviewedAt: '2026-12-18', contributor: 'AZAN research desk', culturalReviewer: 'Community review in progress', history: "The Pedi (Bapedi) are a Sotho-speaking (Sotho-Tswana) people of Limpopo, with communities also in Gauteng and Mpumalanga. Their traditional territory, Bopedi, lies between the Olifants and Steelpoort rivers, and their ancestors are thought to have settled there about 500 years ago after migrating from Central Africa. From small chiefdoms, the Maroteng clan built a Pedi paramountcy in the 18th and 19th centuries; resistance to Boer and British encroachment ended in defeat in 1879 under Sekhukhune. The basic social and living unit is the kgoro — a semicircular residential cluster sheltering an extended family around related males — under a chief (kgosi). Sepedi is one of South Africa's official languages, though speakers also use the name Sesotho sa Leboa. The Pedi area was designated the apartheid-era homeland of Lebowa, abolished in 1994.", sources: [['Encyclopaedia Britannica — Pedi', 'https://www.britannica.com/topic/Pedi'], ['South African History Online — Pedi', 'https://sahistory.org.za/article/pedi']] },
  { slug: 'shona-overview', people: ['Shona'], country: 'Zimbabwe & Mozambique', region: 'Southern Africa', languages: ['chiShona'], alternateNames: ['Karanga (historical name)'], subject: 'History and society overview', sensitivity: 'public', reviewStatus: 'educational_overview', reviewedAt: '2026-12-18', contributor: 'AZAN research desk', culturalReviewer: 'Community review in progress', history: "The Shona are a Bantu-speaking people who form the majority population of Zimbabwe, with communities in Mozambique and the wider diaspora. They speak chiShona, a language with several dialect clusters including Zezuru, Karanga, Manyika, Korekore, Ndau and Kalanga. Between the 11th and 15th centuries their ancestors built Great Zimbabwe, the great stone-walled city whose ruins are a UNESCO World Heritage Site, and later Shona states such as Mutapa and Rozvi shaped the region. The mbira thumb piano is central to Shona ceremonial life: mbira dzavadzimu, “mbira of the ancestors”, is played at all-night bira ceremonies honouring ancestral spirits (vadzimu), within a belief system that recognises Mwari as creator. Identity is also carried through mutupo totems, and marriage negotiations (roora) join families, not only individuals.", sources: [['Shona people — Wikipedia', 'https://en.wikipedia.org/wiki/Shona_people'], ['MBIRA — Mbira in Shona culture', 'https://mbira.org/what-is-mbira/mbira-music/the-role-of-mbira-in-shona-culture/']] },
  { slug: 'lozi-overview', people: ['Lozi'], country: 'Zambia', region: 'Southern Africa', languages: ['Silozi'], alternateNames: ['Balozi', 'Barotse (historical name)'], subject: 'History and society overview', sensitivity: 'public', reviewStatus: 'educational_overview', reviewedAt: '2026-12-18', contributor: 'AZAN research desk', culturalReviewer: 'Community review in progress', history: "The Lozi (Balozi) are a Bantu-speaking people of Zambia's Western Province, centred on the Barotse Floodplain of the upper Zambezi River. Unlike most groups they are not divided into clans but united under a single monarchy — the Litunga, “keeper of the earth” — an amalgamation of many peoples held together by the Silozi language. At the height of the annual floods the Litunga leads the Kuomboka ceremony, “to get out of the water”, travelling by royal barge — the Nalikwanda, with its elephant figurehead and a hundred paddlers — from the lowland capital Lealui to the highland capital Limulunga until the waters recede; the reverse dry-season journey is Kufuluhela. Women's traditional dress is the flounced musisi, and the Barotse Cultural Landscape appears on UNESCO's tentative World Heritage List.", sources: [['Lozi people — Wikipedia', 'https://en.wikipedia.org/wiki/Lozi_people'], ['UNESCO — The Barotse Cultural Landscape', 'https://whc.unesco.org/en/tentativelists/5428/']] }
];
const CULTURE_ENTRY_IMAGES = { zulu: 'community', xhosa: 'gathering', sotho: 'protection', tswana: 'hands', venda: 'lineage', tsonga: 'marriage', swati: 'future', ndebele: 'ancestors', pedi: 'gathering', shona: 'lineage', lozi: 'future' };
const cultureEntryImage = (entry) => assets[CULTURE_ENTRY_IMAGES[String((entry.people || [''])[0]).toLowerCase()] || 'ancestors'];

const culturePage = () => `<section class="route-page editorial-route">
  <div class="route-intro"><a class="back-link" href="/divisions">← Six divisions</a><p class="eyebrow">AFRICAN CULTURAL KNOWLEDGE LIBRARY</p><h1>Knowledge with<br /><em>sources attached.</em></h1><p>A searchable library organised by region, people, language and cultural subject. Nothing publishes without named sources — and community cultural review then upgrades each entry in public.</p></div>
  <div class="trust-note"><p class="eyebrow">HONEST STATUS</p><h2>Eleven sourced overviews live — community review in progress.</h2><p>AZAN publishes educational overviews with named references so every claim can be checked. These are introductions, not custodian-approved instruction: named community reviewers are still being appointed, corrections are welcomed from knowledge holders, and an entry is upgraded only when a reviewer from that community signs it off. Listing a people or region is never a claim that communities share the same beliefs or practices, and sacred or restricted knowledge stays private.</p></div>
  <div class="library-tools"><label for="culture-search">Search regions and peoples</label><input id="culture-search" data-culture-search type="search" placeholder="Try Zulu, East Africa, Maasai..." aria-describedby="culture-results" /><p id="culture-results" class="library-results" data-culture-count role="status" aria-live="polite"></p></div>
  <div class="culture-subjects" aria-label="Research subjects"><span>Storytelling</span><span>Family heritage</span><span>Language</span><span>Home & daily life</span><span>Reflection practices</span><span>Community knowledge</span></div>
  <div class="culture-grid">${cultureAreas.map((area) => `<article class="culture-card zoom-host" data-culture-card data-zoom data-search="${`${area.region} ${area.phase} ${area.peoples.join(' ')} storytelling family heritage language home daily life reflection practices community knowledge`.toLowerCase()}"><span class="area-media area-${area.region.toLowerCase().split(' ')[0]}" aria-hidden="true"></span><p class="eyebrow">${area.phase.toUpperCase()}</p><h2>${area.region}</h2><p>${cultureEntries.some((entry) => entry.region === area.region) ? `Published overviews for this region appear below (${cultureEntries.filter((entry) => entry.region === area.region).length}). Research continues for the remaining peoples.` : 'Research area — no entries published yet. Entries publish only with sources and community review.'}</p><div class="people-chips">${area.peoples.map((people) => `<span>${people}</span>`).join('')}</div><small>Research subjects: storytelling · family heritage · language · home & daily life · reflection practices · community knowledge. Entry languages are recorded from the community language name, per entry.</small><small>Every entry shows: community · country & region · original language & alternative names · history · sources · contributor / reviewer · date reviewed · corrections history.</small></article>`).join('')}</div>
  <div class="culture-empty" data-culture-empty hidden>No research areas match that search. Try a region or people name.</div>
  <div class="route-intro" style="margin-top:2.5rem"><p class="eyebrow">PUBLISHED OVERVIEWS</p><h2>Learn before you ask.<br /><em>Sources on every entry.</em></h2><p>Short, sourced introductions to Southern African peoples — history, language and society. Each entry names its references, its contributor, and its review status. Corrections from community knowledge holders are welcomed on WhatsApp.</p></div>
  <div class="culture-grid">${cultureEntries.map((entry) => `<article class="culture-card zoom-host" data-culture-card data-entry-card data-zoom data-zoom-src="${cultureEntryImage(entry)}" data-zoom-label="${escapeHtml(entry.people.join(' · '))} — ${escapeHtml(entry.country)}" data-search="${`${entry.people.join(' ')} ${entry.country} ${entry.region} ${entry.languages.join(' ')} ${entry.alternateNames.join(' ')} ${entry.subject} overview history society language`.toLowerCase()}"><span class="entry-media" style="background-image:url('${cultureEntryImage(entry)}')" aria-hidden="true"></span><p class="eyebrow">${entry.region.toUpperCase()} · ${entry.subject.toUpperCase()}</p><h2>${entry.people.join(' · ')}</h2><p>${entry.history}</p><small><strong>Country:</strong> ${entry.country}<br /><strong>Language:</strong> ${entry.languages.join(' · ')}<br /><strong>Also known as:</strong> ${entry.alternateNames.join(' · ')}</small><small><strong>Sources:</strong> ${entry.sources.map(([label, url]) => `<a href="${url}" target="_blank" rel="noreferrer">${label} ↗</a>`).join(' · ')}</small><small>Contributor: ${entry.contributor} · Cultural reviewer: ${entry.culturalReviewer} · Sources checked ${entry.reviewedAt} · Sensitivity: ${entry.sensitivity}</small></article>`).join('')}</div>
  <div class="route-intro" style="margin-top:2.5rem"><p class="eyebrow">PRACTICE & PROBLEM GUIDES</p><h2>Guides for real<br /><em>family questions.</em></h2><p>24 cultural practices and 24 everyday problems — reflective guides to adapt with your family elders and your own traditions, loaded live from the Azan Supabase library.</p></div>
  <div class="culture-grid" data-guides-grid><article class="culture-card"><h2>Loading guides…</h2><p>The practice and problem library is read from Supabase. The research areas above show the launch plan meanwhile.</p></article></div>
  <div class="route-callout warm-callout"><p class="eyebrow">COMMUNITY KNOWLEDGE</p><h2>Permission comes before publishing.</h2><p>Community-owned material publishes only with permission. If you are a cultural contributor or reviewer for Southern or East African communities, start a conversation with us on WhatsApp.</p><a class="gold-button inline-button" href="${whatsappEnquiry('Hello AZAN, I would like to talk about contributing to or reviewing content for the African Cultural Knowledge Library.')}" target="_blank" rel="noreferrer">Talk about contributing ↗</a></div>
</section>`;

const learningPaths = [
  { title: 'Beginning with family memory', audience: 'For exploring lineage, names, photographs and the stories that shape you.', meta: 'Articles & guided prompts now · course after review', href: '/journal/ancestral-memory', imageKey: 'lineage' },
  { title: 'Understanding your dreams', audience: 'For keeping a dream journal and reading symbols through your own memory and feelings.', meta: 'Private journal now · guided path in development', href: '/dreams', imageKey: 'dreamsnight' },
  { title: 'Boundaries in love & family', audience: 'For communication, in-law peace and saying yes and no with care.', meta: 'Articles now · workshop format in development', href: '/journal/relationship-boundaries', imageKey: 'communication' },
  { title: 'Grounding home & daily rhythm', audience: 'For steadier home atmosphere, morning rituals and calmer days.', meta: 'Articles now · workshop format in development', href: '/journal/grounding-at-home', imageKey: 'protection' },
  { title: 'Purpose, work & momentum', audience: 'For business reflection, opportunity and choosing a meaningful next step.', meta: 'Articles now · course after review', href: '/journal/prosperity-with-purpose', imageKey: 'business' }
];

const learnPage = () => `<section class="route-page editorial-route">
  <div class="route-intro"><a class="back-link" href="/divisions">← Six divisions</a><p class="eyebrow">AFRICAN LEARNING & COMMUNITY</p><h1>Learn at the<br /><em>pace of reflection.</em></h1><p>Learning paths built from the same reflective work as our services — articles and guided prompts today, with cultural courses, workshops and recorded interviews added only after review and permission.</p></div>
  <div class="learn-grid">${learningPaths.map((path, index) => `<article class="learn-card zoom-host" data-zoom data-zoom-src="${assets[path.imageKey] || assets.ancestors}" data-zoom-label="${escapeHtml(path.title)}"><span class="learn-media" aria-hidden="true" style="background-image:url('${assets[path.imageKey] || assets.ancestors}')"></span><div><p class="eyebrow">PATH 0${index + 1} · ${path.meta.toUpperCase()}</p><h2>${path.title}</h2><p>${path.audience}</p><a class="text-button" href="${path.href}">Begin this path <span aria-hidden="true">→</span></a></div></article>`).join('')}</div>
  <div class="route-intro" style="margin-top:2.5rem"><p class="eyebrow">FROM THE LIBRARY</p><h2>Articles you can<br /><em>use today.</em></h2><p>Published learning articles from the AZAN library — reflective, practical, and free to read. Courses and workshops join only after review.</p></div>
  <div class="learn-grid" data-learning-grid><article class="learn-card"><div><h2>Loading articles…</h2><p>The learning library is read from Supabase.</p></div></article></div>
  <div class="three-column-notes">
    <div><span>01</span><h3>Cultural courses</h3><p>In development: structured heritage courses publish only with sourced content and named reviewers. No enrolment or payment is taken yet.</p></div>
    <div><span>02</span><h3>Workshops & gatherings</h3><p>Small circles and practical workshops are announced on the community events page when confirmed. <a href="/community/events">See gatherings →</a></p></div>
    <div><span>03</span><h3>Interviews & materials</h3><p>Recorded interviews publish only with permission from every contributor. Articles and prompts are available now in the <a href="/journal">journal</a> and <a href="/resources">resources library</a>.</p></div>
  </div>
  <div class="trust-note"><p class="eyebrow">LANGUAGES</p><h2>English first — reviewed translations next.</h2><p>Site content launches in English. Southern African language editions (for example isiZulu, isiXhosa, Sesotho and Setswana) will be added per community review — cultural content is never machine-translated and published unchecked.</p></div>
</section>`;

const practitionersPage = () => `<section class="route-page editorial-route">
  <div class="route-intro"><a class="back-link" href="/guidance">← Guidance</a><p class="eyebrow">VERIFIED PRACTITIONER NETWORK</p><h1>Verified before<br /><em>they are listed.</em></h1><p>Azan does not publish practitioner names, photographs or qualifications until they have been checked. This page explains the standard every practitioner must meet before a profile appears.</p></div>
  <div class="principles-route">
    <div class="principle-route"><span>01</span><h2>Identity & qualifications checked</h2><p>Stated qualifications, training and experience are verified — never invented, exaggerated or copied from marketing claims.</p></div>
    <div class="principle-route"><span>02</span><h2>Experience reviewed</h2><p>Relevant practice experience is reviewed against the services they will offer, including their cultural context and limits.</p></div>
    <div class="principle-route"><span>03</span><h2>Community accountability</h2><p>Where work touches community-owned knowledge, permission and accountability come first. Sacred or restricted knowledge is never published.</p></div>
    <div class="principle-route"><span>04</span><h2>Boundaries & safety</h2><p>Practitioners agree to reflective-only practice: no fear-based selling, no promised outcomes, and professional care always comes first.</p></div>
  </div>
  <div class="detail-layout"><div class="detail-main"><p class="eyebrow">WHAT A PUBLISHED PROFILE WILL SHOW</p><h2>Everything you need to choose with confidence.</h2><div class="detail-notes">
    <div class="detail-note"><span>01</span><p>Name and photograph — only with the practitioner’s consent</p></div>
    <div class="detail-note"><span>02</span><p>Verified qualifications and experience, in their own accurate words</p></div>
    <div class="detail-note"><span>03</span><p>Services offered, languages, and online or in-person delivery</p></div>
    <div class="detail-note"><span>04</span><p>How to enquire, and the consent and boundary standards they work to</p></div>
  </div></div><aside class="detail-aside"><span class="aside-label">Current status</span><strong>Verification in progress</strong><p data-practitioner-live>Checking live practitioner records…</p><div data-practitioner-live-list><p>Published verified profiles will appear here once a practitioner consents to publish.</p></div><span class="aside-rule"></span><p>No individual profiles are published yet. When you enquire, a suitable practitioner is matched privately and confirmed with you before anything is booked.</p><a class="outline-button" href="/booking">Make a booking enquiry <span>→</span></a><a class="text-button" href="/trust">Read our trust standards <span>→</span></a></aside></div>
</section>`;

const bookingPage = () => `<section class="route-page editorial-route">
  <div class="route-intro"><a class="back-link" href="/guidance">← Guidance</a><p class="eyebrow">BOOKING ENQUIRY</p><h1>Choose a service.<br /><em>We confirm together.</em></h1><p>Tell us the service, practitioner preference, delivery, date and time zone that suit you. This sends a private WhatsApp enquiry — it is not a confirmed booking, and no payment is taken on this website.</p></div>
  <div class="three-column-notes journey-steps">
    <div><span>01</span><h3>Choose a service</h3><p>Every catalogue service has its own page with purpose, audience, inclusions, duration guide and FAQs.</p></div>
    <div><span>02</span><h3>Share preferences</h3><p>Practitioner preference, online or in-person, preferred date and time zone.</p></div>
    <div><span>03</span><h3>We confirm together</h3><p>Availability, practitioner, delivery, price and cancellation terms are agreed with you before anything is booked or charged.</p></div>
  </div>
  <div class="booking-layout"><form class="booking-form inquiry-form" data-booking-form>
    <label for="booking-service">Service</label>
    <div class="select-wrap"><select id="booking-service" name="service" required>${bookingServiceOptions()}</select><span aria-hidden="true">⌄</span></div>
    <label for="booking-practitioner">Practitioner preference</label>
    <div class="select-wrap"><select id="booking-practitioner" name="practitioner"><option value="">No preference — please assign the best fit</option></select><span aria-hidden="true">⌄</span></div><p class="form-notice" data-booking-practitioner-note>Verified practitioners appear here once published. Until then, we assign the best fit after verification.</p>
    <label for="booking-delivery">Delivery preference</label>
    <div class="select-wrap"><select id="booking-delivery" name="delivery"><option>Please confirm options with me</option><option>Online</option><option>In-person</option><option>Either works</option></select><span aria-hidden="true">⌄</span></div>
    <label for="booking-date">Preferred date <small>(optional)</small></label>
    <input id="booking-date" name="date" type="date" />
    <label for="booking-time">Preferred time of day</label>
    <div class="select-wrap"><select id="booking-time" name="time"><option value="">No preference</option><option>Morning</option><option>Afternoon</option><option>Evening</option><option>Weekend</option></select><span aria-hidden="true">⌄</span></div>
    <label for="booking-clocktime">Specific time <small>(optional — your local time)</small></label>
    <input id="booking-clocktime" name="clocktime" type="time" />
    <label for="booking-timezone">Time zone</label>
    <div class="select-wrap"><select id="booking-timezone" name="timezone"><option value="Africa/Johannesburg">Africa/Johannesburg (SAST)</option></select><span aria-hidden="true">⌄</span></div><p class="form-notice">Your device time zone is used automatically so the agreed time is unambiguous.</p>
    <label for="booking-name">Your name <small>(optional)</small></label>
    <input id="booking-name" name="name" type="text" autocomplete="name" placeholder="So we can greet you properly..." />
    <label for="booking-message">A little about your question <small>(optional)</small></label>
    <textarea id="booking-message" name="message" rows="4" placeholder="Share only what feels comfortable..."></textarea>
    <label class="consent-check"><input type="checkbox" name="consent" required /> I understand this is a booking enquiry — not a confirmed booking — and that reflective guidance guarantees no outcome.</label>
    <button class="gold-button" type="submit"><span>Prepare my booking enquiry on WhatsApp</span><span aria-hidden="true">↗</span></button>
    <p class="form-notice">Nothing is confirmed or charged until availability, practitioner, delivery, price and cancellation terms are agreed with you. Please do not send medical records, passwords, or information you would not want processed by Meta.</p>
    <p class="form-status" data-form-status role="status" aria-live="polite"></p>
  </form>
  <aside class="campaign-panel booking-aside"><div class="campaign-visual" aria-hidden="true"><span>AZAN</span><b>✣</b><small>ROOTS · SPIRIT · FUTURE</small></div><div><p class="eyebrow">WHAT HAPPENS NEXT</p><h2>Confirmed in writing, before payment.</h2><p>We reply on WhatsApp to confirm fit, practitioner, delivery, price and terms. Only then is a session booked, with a confirmation and session instructions. Reminders and rescheduling happen on the same private thread.</p><p class="eyebrow">CANCELLATION</p><p>If plans change, tell us as early as you can on WhatsApp. Any fee or refund term is agreed with you in writing before payment — never invented afterwards.</p><a class="text-button" href="/terms">Read the full terms <span>→</span></a></div></aside></div>
</section>`;

const accountPage = () => `<section class="route-page editorial-route" data-account-tools>
  <div class="route-intro"><a class="back-link" href="/">← Home</a><p class="eyebrow">YOUR PRIVATE SPACE</p><h1>Your space,<br /><em>on this device.</em></h1><p>Your private journal, enquiry history and preferences are kept in this browser on this device — and, if you choose, synced to your own secure Supabase account below. No one else can see your cloud journal or bookings (Row Level Security).</p></div>
  <div class="account-grid">
    <article class="account-panel" data-supabase-account><p class="eyebrow">SECURE CLOUD ACCOUNT · SUPABASE</p><h2>Your private cloud space</h2><p data-auth-state>Loading your account…</p><form class="auth-form" data-auth-form hidden><label for="auth-email">Email</label><input id="auth-email" name="email" type="email" autocomplete="email" required /><label for="auth-password">Password</label><input id="auth-password" name="password" type="password" autocomplete="current-password" required minlength="6" /><div class="account-actions"><button class="gold-button" type="button" data-auth-action="signup"><span>Create account</span></button><button class="outline-button" type="button" data-auth-action="signin"><span>Sign in</span></button><button class="text-button" type="button" data-auth-action="recover">Forgot password?</button><button class="text-button" type="button" data-auth-action="setpassword" hidden>Set new password</button></div></form><div class="account-actions"><button class="outline-button" type="button" data-auth-signout hidden>Sign out</button><button class="text-button" type="button" data-cloud-sync>Sync my journal to cloud</button><button class="text-button" type="button" data-cloud-load>Load my cloud journal</button><button class="text-button" type="button" data-cloud-bookings-btn>Load my cloud bookings</button><button class="text-button" type="button" data-cloud-journal-delete>Delete my cloud journal</button></div><label class="consent-check"><input type="checkbox" data-cloud-consent /> Optional: allow my dream journal to sync to my private cloud account. Off by default — dreams stay on this device until you tick this.</label><div class="account-actions"><label for="reschedule-date">Reschedule to</label><input id="reschedule-date" data-reschedule-date type="date" /><label for="reschedule-time">at</label><input id="reschedule-time" data-reschedule-time type="time" /></div><p>To reschedule, pick a new date/time above, then use Reschedule on the booking below. To cancel, use Cancel on the booking.</p><ul class="account-list" data-cloud-journal></ul><ul class="account-list" data-cloud-bookings></ul><p class="form-status" data-auth-status role="status" aria-live="polite"></p><p>Protected by Row Level Security: your journal and bookings are visible only to your signed-in account. Without signing in, everything stays on this device.</p></article>
    <article class="account-panel"><p class="eyebrow">PRIVATE JOURNAL</p><h2>Dream journal</h2><p data-account-dream-count>No dreams saved yet.</p><p>Write, export or delete your journal. Nothing is sent anywhere unless you choose to share it.</p><div class="account-actions"><a class="gold-button inline-button" href="/dreams">Open journal <span>↗</span></a><button class="outline-button" type="button" data-account-export>Export my journal</button><button class="text-button" type="button" data-account-clear-dreams>Delete journal on this device</button></div></article>
    <article class="account-panel"><p class="eyebrow">ENQUIRY HISTORY</p><h2>Booking enquiries you prepared</h2><ul class="account-list" data-account-enquiries><li class="account-empty">No enquiries prepared on this device yet.</li></ul><p>These are enquiries you prepared here — a booking exists only once Azan confirms it with you on WhatsApp.</p><div class="account-actions"><a class="outline-button" href="/booking">Start a booking enquiry <span>→</span></a><button class="text-button" type="button" data-account-clear-enquiries>Clear this history</button></div></article>
    <article class="account-panel"><p class="eyebrow">CONSENT & PREFERENCES</p><h2>Your boundaries, remembered here</h2><label class="consent-check"><input type="checkbox" data-account-consent /> I understand Azan offers reflective guidance with no guaranteed outcomes, and I will share only what I choose.</label><p>Saved only on this device. Read the <a href="/privacy">privacy note</a> and <a href="/terms">terms</a>.</p></article>
    <article class="account-panel"><p class="eyebrow">RECEIPTS & PAYMENTS</p><h2>Nothing to charge — yet</h2><p>No payments are taken on this website, so there are no receipts here. When secure payments launch, prices, refund terms and receipts will be confirmed before you pay and kept in your account.</p></article>
    <article class="account-panel"><p class="eyebrow">SETTINGS</p><h2>Device settings</h2><p>Theme follows your phone automatically. You can return to that any time, and your journal stays private either way.</p><div class="account-actions"><button class="outline-button" type="button" data-account-theme>Follow my device theme</button><a class="text-button" href="/accessibility">Accessibility <span>→</span></a></div></article>
    <article class="account-panel"><p class="eyebrow">SAVED PATHWAYS</p><h2>Your favourites</h2><ul class="account-list" data-account-favourites><li class="account-empty">No saved pathways yet — tap Save on any pathway card.</li></ul><p>Saved on this device, and synced to your cloud account when you sign in.</p></article>
    <article class="account-panel"><p class="eyebrow">SESSION HISTORY</p><h2>Conversations</h2><p>Confirmed sessions are arranged privately on WhatsApp today. The account platform will keep your booking history, reminders and session notes in one secure place.</p><a class="text-button" href="/booking">Prepare an enquiry <span>→</span></a></article>
  <article class="account-panel"><p class="eyebrow">PROFILE & PREFERENCES</p><h2>Your details, your choices</h2><p>Essential booking messages always reach you. Marketing messages are separate and only ever sent if you opt in here.</p><form data-profile-form><label for="profile-name">Display name</label><input id="profile-name" name="display_name" type="text" autocomplete="name" /><label for="profile-phone">Phone / WhatsApp <small>(optional)</small></label><input id="profile-phone" name="phone" type="tel" autocomplete="tel" /><label class="consent-check"><input type="checkbox" name="marketing" /> Send me occasional AZAN news, learning and workshop invitations. Unsubscribe any time.</label><button class="gold-button inline-button" type="submit"><span>Save profile</span></button><p class="form-status" data-profile-status role="status" aria-live="polite"></p></form></article>
    <article class="account-panel"><p class="eyebrow">SUPPORT & PRIVACY</p><h2>Requests & complaints</h2><p>Questions, complaints, privacy requests or account-deletion requests go to the AZAN support queue — private, never public.</p><form data-support-form><label for="support-kind">Type</label><div class="select-wrap"><select id="support-kind" name="kind"><option value="support">Support question</option><option value="feedback">Feedback</option><option value="complaint">Complaint</option><option value="privacy">Privacy request</option><option value="deletion">Delete my account & data</option><option value="safeguarding">Safeguarding concern</option></select><span aria-hidden="true">⌄</span></div><label for="support-subject">Subject</label><input id="support-subject" name="subject" type="text" required /><label for="support-message">Message</label><textarea id="support-message" name="message" rows="4" required></textarea><input type="text" name="website" tabindex="-1" autocomplete="off" hidden aria-hidden="true" /><button class="gold-button inline-button" type="submit"><span>Send request</span></button><p class="form-status" data-support-status role="status" aria-live="polite"></p></form><h3>Your consultation summaries</h3><ul class="account-list" data-summaries-list><li class="account-empty">Sign in to see summaries your practitioner agreed to share with you.</li></ul></article>
    <article class="account-panel"><p class="eyebrow">REVIEWS</p><h2>Share your experience</h2><p>Reviews publish only after moderation and with your permission. Honest feedback — good or critical — helps AZAN improve.</p><form data-review-form><label for="review-rating">Your rating</label><div class="select-wrap"><select id="review-rating" name="rating" required><option value="5">★★★★★</option><option value="4">★★★★☆</option><option value="3">★★★☆☆</option><option value="2">★★☆☆☆</option><option value="1">★☆☆☆☆</option></select><span aria-hidden="true">⌄</span></div><label for="review-service">Service <small>(optional)</small></label><input id="review-service" name="service_slug" type="text" placeholder="e.g. Dream interpretation" /><label for="review-comment">Your review</label><textarea id="review-comment" name="comment" rows="3" required></textarea><button class="outline-button" type="submit">Submit for moderation</button><p class="form-status" data-review-status role="status" aria-live="polite"></p></form></article>
    <article class="account-panel" data-practitioner-space><p class="eyebrow">PRACTITIONER SPACE</p><h2>For verified practitioners</h2><div data-practitioner-space-body><p>Sign in to apply to practise with AZAN or manage assigned consultations. Verification includes identity, qualifications/experience, service knowledge and agreement to the code of conduct.</p></div></article>
  </div>
  <p class="form-status" data-account-status role="status" aria-live="polite"></p>
</section>`;

const trustPage = () => {
  const items = [
    ['Verified practitioners', 'Qualifications and experience are checked before any profile or service assignment is published. Nothing is invented.'],
    ['Permission first', 'Community-owned cultural material publishes only with permission, with sources, a reviewer and a review date.'],
    ['No invented traditions', 'Azan never invents rituals, histories or cultural authority — and never presents all African traditions as one belief system.'],
    ['Sacred knowledge stays private', 'Restricted or sacred knowledge is not published. When in doubt, Azan keeps it out.'],
    ['No fear-based selling', 'No doom messages, no urgent-payment pressure, no made-up scarcity. Ever.'],
    ['Honest limits', 'No controlling another person, no guaranteed wealth or love, no fixed-future predictions.'],
    ['Professional care first', 'Spiritual guidance never replaces medical, psychological, legal or financial professionals.'],
    ['Privacy & POPIA', 'Share only what is necessary. You may ask us to stop, correct or delete your enquiry information at any time. Read the privacy note.']
  ];
  return `<section class="route-page editorial-route">
  <div class="route-intro"><a class="back-link" href="/approach">← Our approach</a><p class="eyebrow">TRUST, SAFETY & REPRESENTATION</p><h1>Trust is the<br /><em>foundation.</em></h1><p>These standards sit underneath every service, page and conversation — not as marketing, but as the rules Azan works by.</p></div>
  <div class="trust-grid">${items.map((item, index) => `<article class="trust-card"><span>0${index + 1}</span><h2>${item[0]}</h2><p>${item[1]}</p></article>`).join('')}</div>
  <div class="route-callout"><p class="eyebrow">CORRECTIONS & CONCERNS</p><h2>If something is wrong, tell us.</h2><p>Spotted an error, a cultural concern, or a privacy issue? Message us on WhatsApp and it will be reviewed and corrected openly.</p><a class="gold-button inline-button" href="${whatsappEnquiry('Hello AZAN, I would like to raise a correction or concern about something on the website.')}" target="_blank" rel="noreferrer">Raise a correction ↗</a><a class="outline-button" href="/privacy">Privacy note <span>→</span></a><a class="outline-button" href="/terms">Terms <span>→</span></a></div>
</section>`;
};

const adminPage = () => `<section class="route-page editorial-route">
  <div class="route-intro"><a class="back-link" href="/">← Home</a><p class="eyebrow">AZAN OPERATIONS · PROTECTED</p><h1>Run AZAN<br /><em>from here.</em></h1><p>A role-protected management dashboard: bookings and confirmations, practitioner verification, the 80-service catalogue, support queue, review moderation, customer roles, finance (when payments connect) and the audit trail. Access is enforced by Supabase Row Level Security and staff roles — financial records, private session notes and security settings stay behind separate permissions.</p></div>
  <div data-admin-root>
    <p class="form-status" data-admin-state role="status" aria-live="polite">Checking your access…</p>
    <div data-admin-app hidden>
      <div class="admin-stats" data-admin-stats></div>
      <h2 class="admin-heading">Bookings & consultations</h2>
      <p>Enquiries arrive as <em>enquiry</em> — never confirmed. Confirm only after practitioner, exact start time (with time zone), delivery, price and terms are agreed with the customer. Double-booking the same practitioner at the same time is blocked.</p>
      <div data-admin-bookings><p class="account-empty">Loading bookings…</p></div>
      <h2 class="admin-heading">Practitioner verification</h2>
      <p>Verify identity, qualifications/experience and service knowledge before publishing. A profile goes public only when status is <em>published</em> AND the practitioner consented to publish.</p>
      <div data-admin-practitioners><p class="account-empty">Loading practitioners…</p></div>
      <h2 class="admin-heading">Services — the 80 defined catalogue</h2>
      <div data-admin-services><p class="account-empty">Loading services…</p></div>
      <h2 class="admin-heading">Support queue</h2>
      <div data-admin-support><p class="account-empty">Loading support requests…</p></div>
      <h2 class="admin-heading">Reviews awaiting moderation</h2>
      <div data-admin-reviews><p class="account-empty">Loading reviews…</p></div>
      <h2 class="admin-heading">Customers & roles</h2>
      <p>Roles: customer, practitioner, support, content_editor, booking_admin, finance_admin, practitioner_manager, business_manager, super_admin. Only super/business admins change roles.</p>
      <div data-admin-customers><p class="account-empty">Loading customers…</p></div>
      <h2 class="admin-heading">Payments & finance</h2>
      <div data-admin-payments><p class="account-empty">Loading finance…</p></div>
      <h2 class="admin-heading">Message templates</h2>
      <div data-admin-templates><p class="account-empty">Loading templates…</p></div>
      <h2 class="admin-heading">Audit trail</h2>
      <div data-admin-audit><p class="account-empty">Loading audit trail…</p></div>
      <div class="admin-systems" role="table" aria-label="AZAN systems and integrations">
        <div role="row"><strong>Code, content & deploys</strong><span>GitHub pull requests → automated checks → owner merge → Vercel/Pages deploy</span></div>
        <div role="row"><strong>Database & accounts</strong><span>Supabase (PostgreSQL + Auth + RLS) — see docs/SUPABASE.md</span></div>
        <div role="row"><strong>Customer messaging</strong><span>WhatsApp today; transactional email via Supabase Auth templates</span></div>
        <div role="row"><strong>Payments</strong><span>Not connected — provider + approved prices required first (see docs/ADMIN.md)</span></div>
      </div>
    </div>
  </div>
</section>`;

const guidancePage = () => `<section class="route-page services-hub"><div class="route-intro"><a class="back-link" href="/">← Home</a><p class="eyebrow">PRIVATE SPIRITUAL GUIDANCE</p><h1>Choose the question<br /><em>that is calling you.</em></h1><p>Browse the full catalogue and choose a conversation that keeps your cultural context and agency at the centre. Start with a signature service, or search all ${TOTAL_PATHWAYS} pathways by problem, practice and division.</p></div>
<div class="admin-stats"><div><strong>${TOTAL_PATHWAYS}</strong><span>pathways in the full catalogue</span></div><div><strong>${definedServices.length}</strong><span>defined services with full pages</span></div><div><strong>6</strong><span>platform divisions</span></div><div><strong>${cultureAreas.reduce((total, area) => total + area.peoples.length, 0)}</strong><span>culture research areas</span></div></div>
<div class="services-hub-layout"><div class="catalog-panel"><div class="catalog-toolbar" role="group" aria-label="Filter pathways by category">${['All', ...new Set(serviceCatalog.map((item) => item.category))].map((category, index) => `<button class="filter-chip${index === 0 ? ' is-active' : ''}" type="button" data-catalog-filter="${category}" aria-pressed="${index === 0}">${category}<span>${category === 'All' ? serviceCatalog.length : serviceCatalog.filter((item) => item.category === category).length}</span></button>`).join('')}</div><p class="catalog-status" data-catalog-status role="status" aria-live="polite">14 signature cultural service pathways · tap Quick view for a pop-out, or open the full service page</p><div class="catalog-empty" data-catalog-empty hidden>No pathways in this category yet — try All pathways.</div><div class="catalog-grid">${serviceCatalog.map(serviceCatalogCard).join('')}</div></div><aside class="campaign-panel"><div class="campaign-visual" aria-hidden="true"><span>AZAN</span><b>✣</b><small>ROOTS · SPIRIT · FUTURE</small></div><div><p class="eyebrow">CAMPAIGN ARTWORK</p><h2>Start with the question you can say out loud.</h2><p>Bring only what feels comfortable. This is a reflective service, not a promise to control another person or guarantee an outcome.</p><a class="gold-button inline-button" href="/booking">Start a booking enquiry <span aria-hidden="true">↗</span></a></div></aside></div>
${definedDirectoryMarkup()}<section class="expanded-library" aria-labelledby="expanded-library-title"><div class="route-intro"><p class="eyebrow">FULL PATHWAY LIBRARY</p><h2 id="expanded-library-title">Every problem has<br /><em>a pathway.</em></h2><p>Family problems, dreams, grief, work pressure, cultural identity and more — organised by the real-life problem, the cultural practice that supports it, and the session format. Tap any picture for a rich pop-out with meaning, inclusions and booking.</p></div>
<div class="expanded-tools"><label for="expanded-search">Search pathways</label><input id="expanded-search" data-expanded-search type="search" placeholder="Try jealousy, in-law, dreams, grief, business..." aria-describedby="expanded-count" /><label for="expanded-division">Division</label><div class="select-wrap"><select id="expanded-division" data-expanded-division><option value="All">All divisions</option><option>African Heritage & Culture</option><option>Ancestral Heritage & Reflection</option><option>Spiritual Reflection & Personal Guidance</option><option>Relationships & Family</option><option>Purpose & Personal Development</option><option>African Learning & Community</option></select><span aria-hidden="true">⌄</span></div></div>
<p class="catalog-status" data-expanded-count role="status" aria-live="polite"></p>
<div class="expanded-grid" data-expanded-grid>${expandedServices.slice(0, 60).map(expandedCard).join('')}</div>
<div class="catalog-empty" data-expanded-empty hidden>No pathways match that search. Try a broader word like family, dreams or grief.</div>
<button class="outline-button expanded-favs" type="button" data-expanded-favs aria-pressed="false">★ Favourites only</button> <button class="outline-button expanded-more" type="button" data-expanded-more>Show more pathways <span aria-hidden="true">↓</span></button></section>
${carePromisesMarkup()}<div class="route-callout"><p class="eyebrow">A NOTE ON CARE</p><h2>You stay in charge of your story.</h2><p>We will never tell you that you are doomed, demand urgent payment, or replace medical, legal, or mental-health care with spiritual language.</p><a class="outline-button" href="/contact">Ask a question <span>→</span></a></div></section>`;

const dreamsPage = () => `<section class="route-page editorial-route"><div class="route-intro"><a class="back-link" href="/">← Home</a><p class="eyebrow">THE LANGUAGE OF NIGHT</p><h1>Dreams leave clues<br /><em>in the morning.</em></h1><p>Start with the dream you remember most clearly. A dream reading gives you a grounded way to explore symbols, emotion, memory, and the choices waiting underneath.</p></div><div class="dream-feature zoom-host" data-zoom data-zoom-src="${assets.dreams}" data-zoom-label="Dream interpretation session" style="background-image:linear-gradient(90deg, rgba(8,9,9,.92), rgba(8,9,9,.3)), url('${assets.dreams}')"><div><p class="eyebrow">DREAM INTERPRETATION SESSION</p><h2>Bring the image<br />that stayed with you.</h2><a class="gold-button inline-button" href="/contact?topic=dreams">Book a dream conversation <span>↗</span></a></div></div><div class="three-column-notes"><div><span>01</span><h3>Remember</h3><p>Write down the scene, feeling, people, colors, and what happened immediately before waking.</p></div><div><span>02</span><h3>Explore</h3><p>We look for personal meaning rather than applying a one-size-fits-all dream dictionary.</p></div><div><span>03</span><h3>Carry forward</h3><p>Leave with a question or next step you can bring into your everyday life.</p></div></div><section class="dream-journal" aria-labelledby="dream-journal-title"><div><p class="eyebrow">YOUR PRIVATE DREAM JOURNAL</p><h2 id="dream-journal-title">Keep last night<br /><em>with you.</em></h2><p>Write the dream down while it is still warm. It is saved on this device first. It is copied to your private cloud account only if you tick the optional box below and are signed in — and you can delete the cloud copy at any time from your account.</p></div><form data-dream-form class="dream-form"><label for="dream-entry">Last night's dream</label><textarea id="dream-entry" name="dream" rows="4" required placeholder="I was walking through... the feeling that stayed with me was..."></textarea><label for="dream-mood">How did it feel?</label><div class="select-wrap"><select id="dream-mood" name="mood"><option>Calm</option><option>Curious</option><option>Heavy</option><option>Joyful</option><option>Anxious</option><option>Mixed</option></select><span aria-hidden="true">⌄</span></div><label class="consent-check"><input type="checkbox" name="cloud-consent" data-dream-cloud-consent /> Optional: also save a private copy to my AZAN cloud account (only if signed in). Off by default.</label><button class="gold-button" type="submit"><span>Save dream on this device</span><span aria-hidden="true">↗</span></button><p class="form-status" data-dream-status role="status" aria-live="polite"></p><ul class="dream-list" data-dream-list></ul></form></section></section>`;

const approachPage = () => `<section class="route-page editorial-route"><div class="route-intro"><a class="back-link" href="/">← Home</a><p class="eyebrow">OUR APPROACH</p><h1>Warm guidance.<br /><em>Clear boundaries.</em></h1><p>Spiritual work can be beautiful without being vague. Our approach is reflective, culturally respectful, and connected to practical life.</p></div><div class="principles-route"><div class="principle-route"><span>01</span><h2>Listen first.</h2><p>Your lived experience sets the direction. We ask questions before we offer interpretation.</p></div><div class="principle-route"><span>02</span><h2>Stay grounded.</h2><p>Insight should help you make a clearer decision, not make you more afraid or dependent.</p></div><div class="principle-route"><span>03</span><h2>Respect your agency.</h2><p>You can pause, question, or say no. No service is more important than your wellbeing.</p></div></div><div class="route-callout warm-callout"><p class="eyebrow">A SIMPLE PROMISE</p><h2>No fear. No fixed fate. No pressure.</h2><p>Just a private space to reflect on what you are carrying and choose what to do with it next.</p><a class="gold-button inline-button" href="/contact">Talk with us <span>↗</span></a></div></section>`;

const contactPage = () => `<section class="route-page contact-route"><div class="route-intro"><a class="back-link" href="/">← Home</a><p class="eyebrow">BEGIN YOUR CONVERSATION</p><h1>A simple hello<br /><em>is enough.</em></h1><p>Choose a topic, share only what feels comfortable, and prepare a private WhatsApp message in one step.</p></div><div class="contact-route-grid"><div class="contact-route-image" style="background-image:url('${assets.ancestors}')"></div><div class="contact-route-card"><form class="inquiry-form" data-inquiry-form><label for="client-name">Your name <small>(optional)</small></label><input id="client-name" name="name" type="text" autocomplete="name" placeholder="So we can greet you properly..." /><label for="topic">What would you like guidance on?</label><div class="select-wrap"><select id="topic" name="topic"><option value="dream interpretation">Dream interpretation</option><option value="love or relationships">Love or relationships</option><option value="protection and clearing">Protection and clearing</option><option value="prosperity and purpose">Prosperity and purpose</option><option value="ancestral connection">Ancestral connection</option></select><span>⌄</span></div><label for="message">A little about your question <small>(optional)</small></label><textarea id="message" name="message" rows="6" placeholder="Share only what feels comfortable..."></textarea><label for="client-time">Preferred contact time <small>(optional)</small></label><div class="select-wrap"><select id="client-time" name="time"><option value="">No preference</option><option value="morning">Morning</option><option value="afternoon">Afternoon</option><option value="evening">Evening</option><option value="weekend">Weekend</option></select><span aria-hidden="true">⌄</span></div><button class="gold-button" type="submit"><span data-submit-label>Prepare my WhatsApp message</span><span aria-hidden="true">↗</span></button><p class="form-notice">This opens WhatsApp in a new tab. Please do not send medical records, passwords, or information you would not want processed by Meta.</p><p class="form-status" data-form-status role="status" aria-live="polite"></p></form><form class="inquiry-form" data-support-form><h3>Support, feedback or a privacy request</h3><p class="form-notice">Prefer not to use WhatsApp? Send a private request to the AZAN support queue instead — complaints, privacy and account-deletion requests included.</p><label for="guest-support-email">Your email</label><input id="guest-support-email" name="email" type="email" autocomplete="email" required /><label for="guest-support-kind">Type</label><div class="select-wrap"><select id="guest-support-kind" name="kind"><option value="support">Support question</option><option value="feedback">Feedback</option><option value="complaint">Complaint</option><option value="privacy">Privacy request</option><option value="deletion">Delete my account & data</option><option value="safeguarding">Safeguarding concern</option></select><span aria-hidden="true">⌄</span></div><label for="guest-support-subject">Subject</label><input id="guest-support-subject" name="subject" type="text" required /><label for="guest-support-message">Message</label><textarea id="guest-support-message" name="message" rows="4" required></textarea><input type="text" name="website" tabindex="-1" autocomplete="off" hidden aria-hidden="true" /><button class="outline-button" type="submit">Send private request</button><p class="form-status" data-support-status role="status" aria-live="polite"></p></form><div class="contact-route-number"><small>WhatsApp directly</small><a href="https://wa.me/27732552543" target="_blank" rel="noreferrer">+27 73 255 2543</a></div></div></div></section>`;

const imageForPage = (page) => assets[page.imageKey] || assets.ancestors;

const genericPage = (page) => {
  const sections = page.sections.map((section, index) => `<article class="content-section-card"><span>${String(index + 1).padStart(2, '0')}</span><div><h2>${section.heading}</h2><p>${section.body}</p></div></article>`).join('');
  const related = (page.links || []).map((link) => `<a class="outline-button" href="${link.path}">${link.label} <span>→</span></a>`).join('');
  const faq = page.kind === 'faq' ? `<div class="faq-list">${page.sections.map((section) => `<details><summary>${section.heading}<span>＋</span></summary><p>${section.body}</p></details>`).join('')}</div>` : '';
  const directory = page.kind === 'directory' ? `<div class="library-tools"><label for="library-search">Search the library</label><input id="library-search" data-library-search type="search" placeholder="Try dreams, home, relationships..." aria-describedby="library-results" /><p id="library-results" class="library-results" data-library-count role="status" aria-live="polite"></p></div><div class="library-empty" data-library-empty hidden>No pages match that search yet. Try a broader phrase.</div><div class="library-grid">${contentPages.filter((item) => item.path !== '/resources').map((item) => `<a class="library-card" data-library-card href="${item.path}"><span>${item.eyebrow}</span><strong>${item.title}</strong><small>${item.intro}</small></a>`).join('')}</div>` : '';
  return `<section class="route-page content-page"><div class="content-hero zoom-host" data-zoom data-zoom-src="${imageForPage(page)}" data-zoom-label="${escapeHtml(page.title)}" style="background-image:linear-gradient(90deg, rgba(8,9,9,.96), rgba(8,9,9,.57) 58%, rgba(8,9,9,.12)), url('${imageForPage(page)}')"><div class="route-intro"><a class="back-link" href="/">← Home</a><p class="eyebrow">${page.eyebrow}</p><h1>${page.title}</h1><p>${page.intro}</p></div></div>${directory}${faq || `<div class="content-sections">${sections}</div>`}<div class="content-actions">${related}</div></section>`;
};

const routeContent = (path) => {
  if (path === '/') return homeMarkup;
  if (path === '/guidance') return guidancePage();
  if (path === '/dreams') return dreamsPage();
  if (path === '/approach') return approachPage();
  if (path === '/contact') return contactPage();
  if (path === '/divisions') return divisionsPage();
  if (path === '/culture') return culturePage();
  if (path === '/learn') return learnPage();
  if (path === '/practitioners') return practitionersPage();
  if (path === '/booking') return bookingPage();
  if (path === '/account') return accountPage();
  if (path === '/trust') return trustPage();
  if (path === '/admin') return adminPage();
  const catalogueService = definedServices.find((service) => path === `/services/catalogue/${service.id}`);
  if (catalogueService) return catalogueDetailPage(catalogueService);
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
  syncMobileTabBar(path);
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
  bindHeroThree();
  bindCounters();
  bindMagnetic();
  const targets = document.querySelectorAll('main > section, .feature-card, .story-panel, .topic-card, .content-section-card, .detail-note, .principle-route, .library-card, .division-card, .culture-card, .learn-card, .account-panel, .trust-card');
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
  window.setTimeout(() => {
    document.querySelectorAll('main .reveal-target:not(.is-visible)').forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 1.15 && rect.bottom > -80) el.classList.add('is-visible');
    });
  }, 1200);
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
    whatsappLink.setAttribute('href', `https://wa.me/27732552543?text=${encodeURIComponent(`Hello AZAN, I would like guidance with ${path.topic}. Please let me know how to begin.`)}`);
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
  const consentBox = form.querySelector('[data-dream-cloud-consent]');
  if (consentBox) consentBox.checked = journalCloudConsent();
  const render = () => {
    const dreams = loadDreams();
    list.innerHTML = dreams.map((dream, index) => `<li class="dream-item"><div><span class="dream-meta">${escapeHtml(dream.mood)} · ${escapeHtml(new Date(dream.date).toLocaleDateString('en-ZA', { day: 'numeric', month: 'short', year: 'numeric' }))}${dream.client_id ? ' · cloud copy saved' : ''}</span><p>${escapeHtml(dream.text)}</p></div><button type="button" class="dream-delete" data-dream-delete="${index}" aria-label="Delete this dream entry">Delete</button></li>`).join('');
    if (status) status.textContent = dreams.length ? `${dreams.length} ${dreams.length === 1 ? 'dream' : 'dreams'} kept on this device.${journalCloudConsent() ? ' Cloud sync is on — new dreams also save to your private account.' : ' Cloud sync is off — dreams stay on this device.'}` : '';
    list.querySelectorAll('[data-dream-delete]').forEach((button) => button.addEventListener('click', async () => {
      const dreamsNow = loadDreams();
      const [removed] = dreamsNow.splice(Number(button.dataset.dreamDelete), 1);
      try { localStorage.setItem(DREAM_KEY, JSON.stringify(dreamsNow)); } catch {}
      if (removed?.client_id) await deleteDreamFromCloud(removed.client_id);
      render();
    }));
  };
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const textValue = String(data.get('dream') || '').trim();
    if (!textValue) return;
    const cloudWanted = consentBox ? consentBox.checked : journalCloudConsent();
    setJournalCloudConsent(cloudWanted);
    const entry = { client_id: newClientId(), text: textValue, mood: String(data.get('mood') || 'Curious'), date: new Date().toISOString() };
    const dreams = [entry, ...loadDreams()].slice(0, 50);
    try { localStorage.setItem(DREAM_KEY, JSON.stringify(dreams)); } catch { if (status) status.textContent = 'Storage is unavailable on this device, so the dream could not be kept.'; return; }
    form.reset();
    if (consentBox) consentBox.checked = cloudWanted;
    render();
    if (cloudWanted) {
      const saved = await syncDreamToCloud(entry);
      if (status) status.textContent = saved ? 'Saved on this device and in your private cloud journal.' : 'Saved on this device. Cloud save needs sign-in — sign in on the account page with this box ticked to sync.';
      render();
    }
  });
  render();
};

const ENQUIRY_KEY = 'azan-enquiries';
const loadEnquiries = () => { try { return JSON.parse(localStorage.getItem(ENQUIRY_KEY) || '[]'); } catch { return []; } };
const saveEnquiry = (entry) => {
  try { localStorage.setItem(ENQUIRY_KEY, JSON.stringify([{ ...entry, date: new Date().toISOString() }, ...loadEnquiries()].slice(0, 20))); } catch {}
};

const zonedTimeToUtcIso = (dateStr, timeStr, timeZone) => {
  try {
    const [y, mo, d] = dateStr.split('-').map(Number);
    const [hh, mm] = (timeStr || '09:00').split(':').map(Number);
    const guess = Date.UTC(y, mo - 1, d, hh || 0, mm || 0);
    const parts = new Intl.DateTimeFormat('en-US', { timeZone, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }).formatToParts(new Date(guess));
    const map = Object.fromEntries(parts.map((part) => [part.type, part.value]));
    const asUtc = Date.UTC(Number(map.year), Number(map.month) - 1, Number(map.day), Number(map.hour) % 24, Number(map.minute), Number(map.second));
    return new Date(guess + (guess - asUtc)).toISOString();
  } catch { return null; }
};
const bindBookingForm = () => {
  const form = document.querySelector('[data-booking-form]');
  if (!form || form.dataset.bound) return;
  form.dataset.bound = 'true';
  const requested = new URLSearchParams(window.location.search).get('service');
  const select = form.querySelector('select[name="service"]');
  if (requested && select && [...select.options].some((option) => option.value === requested)) select.value = requested;
  const tzSelect = form.querySelector('select[name="timezone"]');
  const detectedTz = (() => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || 'Africa/Johannesburg'; } catch { return 'Africa/Johannesburg'; } })();
  if (tzSelect) {
    if (![...tzSelect.options].some((option) => option.value === detectedTz)) {
      const option = document.createElement('option'); option.value = detectedTz; option.textContent = `${detectedTz} (your device)`; tzSelect.appendChild(option);
    }
    tzSelect.value = detectedTz;
  }
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const get = (key) => String(data.get(key) || '').trim();
    const status = form.querySelector('[data-form-status]');
    const setStatus = (text) => { if (status) status.textContent = text; };
    const serviceTitle = select?.selectedOptions?.[0]?.textContent?.trim() || get('service') || 'Guidance';
    const dateValue = get('date');
    const clockValue = get('clocktime');
    const timeZone = get('timezone') || detectedTz;
    if (dateValue) {
      const today = new Date(); today.setHours(0, 0, 0, 0);
      if (new Date(`${dateValue}T00:00:00`).getTime() < today.getTime()) { setStatus('That date is in the past — please choose a future date, or leave the date open and we will suggest times.'); return; }
    }
    const startsAt = dateValue && clockValue ? zonedTimeToUtcIso(dateValue, clockValue, timeZone) : null;
    const practitionerSelect = form.querySelector('select[name="practitioner"]');
    const practitionerValue = practitionerSelect?.value || '';
    const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(practitionerValue);
    const practitionerPreference = isUuid ? null : (practitionerSelect?.selectedOptions?.[0]?.textContent?.trim() || get('practitioner') || null);
    const lines = [
      'Hello AZAN, I would like to make a booking enquiry.',
      `Service: ${serviceTitle}`,
      practitionerPreference ? `Practitioner preference: ${practitionerPreference}` : (isUuid ? `Practitioner preference: ${practitionerSelect?.selectedOptions?.[0]?.textContent?.trim()}` : ''),
      get('delivery') ? `Delivery preference: ${get('delivery')}` : '',
      dateValue ? `Preferred date: ${dateValue}` : '',
      clockValue ? `Preferred time: ${clockValue} (${timeZone})` : (get('time') ? `Preferred time: ${get('time')} (${timeZone})` : ''),
      get('name') ? `My name is ${get('name')}.` : '',
      get('message') ? `About my question: ${get('message')}` : '',
      'I understand this is an enquiry, not a confirmed booking, and no payment is taken on the website. Please confirm availability, practitioner, delivery, price and terms with me.'
    ].filter(Boolean);
    let cloudSaved = false;
    if (supabaseConfigured) {
      const sessionNow = await ensureFreshSession();
      try {
        await supabaseRequest('/rest/v1/bookings', {
          method: 'POST', accessToken: sessionNow?.access_token,
          body: {
            service_slug: select?.value || serviceTitle,
            customer_id: sessionNow?.user?.id || null,
            guest_name: get('name') || null,
            delivery_mode: get('delivery') === 'Online' ? 'online' : get('delivery') === 'In-person' ? 'in-person' : null,
            practitioner_id: isUuid ? practitionerValue : null,
            practitioner_preference: practitionerPreference,
            starts_at: startsAt,
            preferred_date: dateValue || null,
            preferred_time: clockValue || get('time') || null,
            time_zone: timeZone,
            consent_granted: true,
            notes: lines.join('\n\n'),
            status: 'enquiry'
          }
        });
        cloudSaved = true;
        if (sessionNow?.user?.id) {
          try { await supabaseRequest('/rest/v1/consents', { method: 'POST', accessToken: sessionNow.access_token, body: { customer_id: sessionNow.user.id, purpose: 'booking_enquiry', granted: true } }); } catch {}
        }
      } catch {}
    }
    saveEnquiry({ service: serviceTitle, status: cloudSaved ? 'Booking enquiry saved to your cloud account + WhatsApp ready' : 'Booking enquiry prepared — not yet confirmed' });
    setStatus(`Your booking enquiry is ready in WhatsApp${cloudSaved ? ' and saved in your private cloud account' : ''} and on this device. This is an enquiry, not a confirmed booking — nothing is confirmed or charged until AZAN agrees availability, practitioner, delivery, price and terms with you.`);
    window.open('https://wa.me/27732552543?text=' + encodeURIComponent(lines.join('\n\n')), '_blank', 'noopener,noreferrer');
  });
};
const bindBookingPractitioners = () => {
  const select = document.querySelector('select[name="practitioner"]');
  if (!select || select.dataset.liveBound || !supabaseConfigured) return;
  select.dataset.liveBound = 'true';
  supabaseRequest('/rest/v1/practitioners?select=id,display_name&profile_status=eq.published&public_consent=eq.true&order=display_name')
    .then((rows) => {
      if (!Array.isArray(rows) || !rows.length) return;
      rows.forEach((row) => { const option = document.createElement('option'); option.value = row.id; option.textContent = row.display_name || 'Verified practitioner'; select.appendChild(option); });
      const note = document.querySelector('[data-booking-practitioner-note]');
      if (note) note.textContent = 'Verified practitioners with published profiles are listed. You may also leave “No preference”.';
    })
    .catch(() => {});
};

const bindCultureSearch = () => {
  const input = document.querySelector('[data-culture-search]');
  if (!input) return;
  const cards = [...document.querySelectorAll('[data-culture-card]')];
  const count = document.querySelector('[data-culture-count]');
  const empty = document.querySelector('[data-culture-empty]');
  const update = () => {
    const query = input.value.trim().toLowerCase();
    const visible = cards.filter((card) => {
      const matches = !query || (card.dataset.search || '').includes(query) || card.textContent.toLowerCase().includes(query);
      card.hidden = !matches;
      return matches;
    });
    if (count) count.textContent = `${visible.length} ${visible.length === 1 ? 'region' : 'regions'} shown · research areas only — no entries published yet`;
    if (empty) empty.hidden = visible.length !== 0;
  };
  input.addEventListener('input', update);
  update();
};

const bindAccountTools = () => {
  const root = document.querySelector('[data-account-tools]');
  if (!root || root.dataset.bound) return;
  root.dataset.bound = 'true';
  const status = root.querySelector('[data-account-status]');
  const setStatus = (text) => { if (status) status.textContent = text; };
  const render = () => {
    const dreams = loadDreams();
    const countEl = root.querySelector('[data-account-dream-count]');
    if (countEl) countEl.textContent = dreams.length ? `${dreams.length} ${dreams.length === 1 ? 'dream' : 'dreams'} kept privately on this device.` : 'No dreams saved yet — your journal is empty and private.';
    const list = root.querySelector('[data-account-enquiries]');
    if (list) {
      const enquiries = loadEnquiries();
      list.innerHTML = enquiries.length
        ? enquiries.map((entry) => `<li><strong>${escapeHtml(entry.service)}</strong><span>${escapeHtml(entry.status || 'Enquiry prepared')} · ${escapeHtml(new Date(entry.date).toLocaleDateString('en-ZA', { day: 'numeric', month: 'short', year: 'numeric' }))}</span></li>`).join('')
        : '<li class="account-empty">No enquiries prepared on this device yet. <a href="/booking">Start a booking enquiry</a></li>';
    }
  };
  render();
  renderAccountFavourites();
  root.querySelector('[data-account-export]')?.addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(loadDreams(), null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'azan-private-journal.json';
    anchor.click();
    URL.revokeObjectURL(url);
    setStatus('Your private journal has been downloaded from this device.');
  });
  root.querySelector('[data-account-clear-dreams]')?.addEventListener('click', () => {
    const removedDreams = loadDreams();
    try { localStorage.removeItem(DREAM_KEY); } catch {}
    removedDreams.forEach((dream) => { if (dream.client_id) deleteDreamFromCloud(dream.client_id); });
    render();
    setStatus('Dream journal deleted from this device. Cloud copies (where sync was on) were deleted too. Use “Delete my cloud journal” in the account panel to be certain.');
  });
  root.querySelector('[data-account-clear-enquiries]')?.addEventListener('click', () => {
    try { localStorage.removeItem(ENQUIRY_KEY); } catch {}
    render();
    setStatus('Enquiry history cleared from this device.');
  });
  root.querySelector('[data-account-theme]')?.addEventListener('click', () => {
    try { localStorage.removeItem('azan-theme'); } catch {}
    applyTheme(systemTheme());
    setStatus('Theme now follows your device setting.');
  });
  const consent = root.querySelector('[data-account-consent]');
  if (consent) {
    try { consent.checked = JSON.parse(localStorage.getItem('azan-preferences') || '{}').boundaries === true; } catch {}
    consent.addEventListener('change', () => {
      try { localStorage.setItem('azan-preferences', JSON.stringify({ boundaries: consent.checked })); } catch {}
      setStatus(consent.checked ? 'Preference saved on this device.' : 'Preference cleared on this device.');
    });
  }
};

/* Supabase (optional, env-driven): cloud accounts, private journal sync and booking enquiries.
   The publishable/anon key is safe for browsers ONLY because Row Level Security protects every table.
   Without env vars the site falls back to on-device storage + WhatsApp. */
const SUPABASE_URL = (import.meta.env.VITE_SUPABASE_URL || '').replace(/\/$/, '');
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || '';
const supabaseConfigured = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);
const SUPABASE_SESSION_KEY = 'azan-supabase-session';
const loadSupabaseSession = () => { try { return JSON.parse(localStorage.getItem(SUPABASE_SESSION_KEY) || 'null'); } catch { return null; } };
const saveSupabaseSession = (session) => { try { session ? localStorage.setItem(SUPABASE_SESSION_KEY, JSON.stringify(session)) : localStorage.removeItem(SUPABASE_SESSION_KEY); } catch {} };
let refreshInFlight = null;
const refreshSupabaseSession = () => {
  if (refreshInFlight) return refreshInFlight;
  refreshInFlight = (async () => {
    const session = loadSupabaseSession();
    if (!supabaseConfigured || !session?.refresh_token) return null;
    try {
      const response = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=refresh_token`, {
        method: 'POST',
        headers: { apikey: SUPABASE_ANON_KEY, 'Content-Type': 'application/json' },
        body: JSON.stringify({ refresh_token: session.refresh_token })
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data.access_token) throw new Error('Session refresh failed');
      const next = {
        access_token: data.access_token,
        refresh_token: data.refresh_token || session.refresh_token,
        expires_at: data.expires_at || Math.floor(Date.now() / 1000) + (data.expires_in || 3600),
        user: { id: data.user?.id || session.user?.id, email: data.user?.email || session.user?.email }
      };
      saveSupabaseSession(next);
      return next;
    } catch {
      saveSupabaseSession(null);
      window.dispatchEvent(new CustomEvent('azan-session-expired'));
      return null;
    } finally { refreshInFlight = null; }
  })();
  return refreshInFlight;
};
const ensureFreshSession = async () => {
  const session = loadSupabaseSession();
  if (!session?.refresh_token) return session;
  const expiresMs = session.expires_at ? session.expires_at * 1000 : 0;
  if (expiresMs && expiresMs > Date.now() + 60000) return session;
  return (await refreshSupabaseSession()) || loadSupabaseSession();
};
const signOutSupabase = async () => {
  const session = loadSupabaseSession();
  if (supabaseConfigured && session?.access_token) {
    try {
      await fetch(`${SUPABASE_URL}/auth/v1/logout`, {
        method: 'POST',
        headers: { apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${session.access_token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({})
      });
    } catch {}
  }
  saveSupabaseSession(null);
};
const supabaseRequest = async (path, { method = 'GET', body, accessToken, prefer, _retried } = {}) => {
  let token = accessToken;
  if (path.startsWith('/rest')) {
    const fresh = accessToken ? await ensureFreshSession() : null;
    token = fresh?.access_token || token || SUPABASE_ANON_KEY;
  }
  const response = await fetch(`${SUPABASE_URL}${path}`, {
    method,
    headers: { apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${token}`, 'Content-Type': 'application/json', Prefer: prefer || 'return=minimal' },
    body: body ? JSON.stringify(body) : undefined
  });
  if (response.status === 401 && !_retried && path.startsWith('/rest') && loadSupabaseSession()?.refresh_token) {
    const refreshed = await refreshSupabaseSession();
    if (refreshed?.access_token) return supabaseRequest(path, { method, body, prefer, _retried: true });
  }
  if (!response.ok) throw new Error(`Supabase request failed (${response.status})`);
  if (response.status === 204) return null;
  const text = await response.text();
  return text ? JSON.parse(text) : null;
};
const supabaseAuth = async (endpoint, body, method = 'POST') => {
  const session = loadSupabaseSession();
  const response = await fetch(`${SUPABASE_URL}/auth/v1/${endpoint}`, {
    method,
    headers: { apikey: SUPABASE_ANON_KEY, ...(session?.access_token ? { Authorization: `Bearer ${session.access_token}` } : {}), 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error_description || data.msg || data.message || `Authentication failed (${response.status})`);
  return data;
};
// Dream journal cloud sync is OPT-IN only. A dream reaches Supabase only when
// the user ticked the explicit cloud-consent box and is signed in. Entries
// carry a stable client_id and upsert, so re-syncing never creates duplicates.
const JOURNAL_CONSENT_KEY = 'azan-journal-cloud-consent';
const journalCloudConsent = () => { try { return localStorage.getItem(JOURNAL_CONSENT_KEY) === 'true'; } catch { return false; } };
const setJournalCloudConsent = (value) => { try { localStorage.setItem(JOURNAL_CONSENT_KEY, String(Boolean(value))); } catch {} };
const newClientId = () => (window.crypto?.randomUUID ? window.crypto.randomUUID() : `dream-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`);
const syncDreamToCloud = async (dream) => {
  if (!supabaseConfigured || !dream || !journalCloudConsent()) return false;
  const session = await ensureFreshSession();
  if (!session?.user?.id) return false;
  if (!dream.client_id) dream.client_id = newClientId();
  try {
    await supabaseRequest('/rest/v1/journal_entries?on_conflict=user_id,client_id', {
      method: 'POST', accessToken: session.access_token, prefer: 'resolution=merge-duplicates,return=minimal',
      body: { user_id: session.user.id, client_id: dream.client_id, kind: 'dream', mood: dream.mood || 'Curious', body: dream.text, entry_date: dream.date || new Date().toISOString() }
    });
    return true;
  } catch { return false; }
};
const deleteDreamFromCloud = async (clientId) => {
  if (!supabaseConfigured || !clientId || !journalCloudConsent()) return;
  const session = await ensureFreshSession();
  if (!session?.user?.id) return;
  try { await supabaseRequest(`/rest/v1/journal_entries?user_id=eq.${session.user.id}&client_id=eq.${encodeURIComponent(clientId)}`, { method: 'DELETE', accessToken: session.access_token }); } catch {}
};

let supabaseGuides = [];
const FAVOURITE_KEY = 'azan-favourites';
const loadFavourites = () => { try { return JSON.parse(localStorage.getItem(FAVOURITE_KEY) || '[]'); } catch { return []; } };
const saveFavouritesLocal = (list) => { try { localStorage.setItem(FAVOURITE_KEY, JSON.stringify(list)); } catch {} };
const updateFavouritesButtons = () => { document.querySelectorAll('[data-favourite]').forEach((button) => { const fav = loadFavourites().includes(button.dataset.favourite); button.setAttribute('aria-pressed', String(fav)); button.classList.toggle('is-favourite', fav); button.textContent = fav ? 'Saved ★' : (button.classList.contains('outline-button') ? 'Save pathway' : 'Save'); }); };
const renderAccountFavourites = () => { const list = document.querySelector('[data-account-favourites]'); if (!list) return; const favs = loadFavourites(); list.innerHTML = favs.length ? favs.map((slug) => { const found = serviceCatalog.find((item) => item.id === slug) || expandedServices.find((item) => item.slug === slug); return `<li><strong>${escapeHtml(found ? found.title : slug)}</strong><span><a href="/guidance">View in library</a></span></li>`; }).join('') : '<li class="account-empty">No saved pathways yet — tap Save on any pathway card.</li>'; };
const toggleFavourite = async (slug) => {
  if (!slug) return;
  const list = loadFavourites();
  const has = list.includes(slug);
  saveFavouritesLocal(has ? list.filter((item) => item !== slug) : [slug, ...list]);
  updateFavouritesButtons();
  renderAccountFavourites();
  const session = loadSupabaseSession();
  if (supabaseConfigured && session?.user?.id) {
    try {
      if (!has) await supabaseRequest('/rest/v1/favourites', { method: 'POST', accessToken: session.access_token, body: { user_id: session.user.id, service_slug: slug } });
      else await supabaseRequest(`/rest/v1/favourites?user_id=eq.${session.user.id}&service_slug=eq.${slug}`, { method: 'DELETE', accessToken: session.access_token });
    } catch {}
  }
};
const bindFavourites = async () => {
  updateFavouritesButtons();
  renderAccountFavourites();
  const session = loadSupabaseSession();
  if (!supabaseConfigured || !session?.user?.id) return;
  try {
    const rows = await supabaseRequest(`/rest/v1/favourites?user_id=eq.${session.user.id}&order=created_at.desc`, { accessToken: session.access_token });
    if (Array.isArray(rows)) { saveFavouritesLocal([...new Set([...rows.map((row) => row.service_slug), ...loadFavourites()])]); updateFavouritesButtons(); renderAccountFavourites(); }
  } catch {}
};
const bindPractitionerLive = () => {
  const el = document.querySelector('[data-practitioner-live]');
  if (!el || el.dataset.bound) return;
  el.dataset.bound = 'true';
  if (!supabaseConfigured) { el.textContent = 'Live practitioner records connect in the cloud deployment.'; return; }
  supabaseRequest('/rest/v1/practitioners?select=profile_status&profile_status=eq.published')
    .then((rows) => { const n = Array.isArray(rows) ? rows.length : 0; el.textContent = n ? `${n} verified practitioner profile${n === 1 ? '' : 's'} published — matching happens on the booking page.` : 'Live check: no individual profiles are published yet. Practitioners are matched privately after verification.'; })
    .catch(() => { el.textContent = 'Live practitioner check is unavailable right now — verification status is shown above.'; });
};

const bindExpandedLibrary = () => {
  const grid = document.querySelector('[data-expanded-grid]');
  if (!grid || grid.dataset.bound) return;
  grid.dataset.bound = 'true';
  const search = document.querySelector('[data-expanded-search]');
  try { const q = new URLSearchParams(window.location.search).get('q'); if (q && search) search.value = q; } catch { /* search deep link unsupported */ }
  const divisionSelect = document.querySelector('[data-expanded-division]');
  const count = document.querySelector('[data-expanded-count]');
  const empty = document.querySelector('[data-expanded-empty]');
  const more = document.querySelector('[data-expanded-more]');
  let limit = 60;
  let favouritesOnly = false;
  const matches = () => expandedServices.filter((entry) => {
    const query = (search?.value || '').trim().toLowerCase();
    const division = divisionSelect?.value || 'All';
    return (!favouritesOnly || loadFavourites().includes(entry.slug)) && (division === 'All' || entry.division === division)
      && (!query || `${entry.slug} ${entry.title} ${entry.problem} ${entry.format} ${entry.division} ${entry.category}`.toLowerCase().includes(query));
  });
  const render = () => {
    const list = matches();
    grid.innerHTML = list.slice(0, limit).map(expandedCard).join('');
    if (count) count.textContent = `${list.length} pathways · ${TOTAL_PATHWAYS} in the full catalogue (14 signature + ${GENERATED_PATHWAYS} generated pathways)`;
    if (empty) empty.hidden = list.length !== 0;
    if (more) more.hidden = list.length <= limit;
    normalizeInternalLinks();
    updateFavouritesButtons();
    bindTilt();
  };
  search?.addEventListener('input', () => { limit = 60; render(); });
  divisionSelect?.addEventListener('change', () => { limit = 60; render(); });
  more?.addEventListener('click', () => { limit += 60; render(); });
  const favToggle = document.querySelector('[data-expanded-favs]');
  favToggle?.addEventListener('click', () => { favouritesOnly = !favouritesOnly; favToggle.setAttribute('aria-pressed', String(favouritesOnly)); favToggle.classList.toggle('is-active', favouritesOnly); limit = 60; render(); });
  if (supabaseConfigured) {
    supabaseRequest('/rest/v1/services?select=slug,title,division,category,problem,summary,suitable_for,includes,duration_minutes,image_key&status=eq.published&order=sort_order&limit=600')
      .then((rows) => {
        if (!Array.isArray(rows) || rows.length < 400) return;
        const coreIds = new Set(serviceCatalog.map((item) => item.id));
        const mapped = rows.filter((row) => !coreIds.has(row.slug)).map((row) => ({ slug: row.slug, title: row.title || row.slug || 'Guidance pathway', division: row.division || 'Guidance', category: row.category || '', image: row.image_key || 'ancestors', problem: row.problem || row.title || row.slug || '', format: (row.title || '').includes(' — ') ? row.title.split(' — ').slice(-1)[0] : 'Guidance pathway', summary: isTemplatedSummary(row.summary) ? pathwaySummary(row.problem || row.title, (row.title || '').includes(' — ') ? row.title.split(' — ').slice(-1)[0] : 'Guidance pathway', row.category) : (row.summary || ''), audience: row.suitable_for || '', includes: Array.isArray(row.includes) ? row.includes : [], duration: row.duration_minutes ? `${row.duration_minutes} minutes` : 'Confirmed on enquiry' }));
        if (mapped.length >= 400) { expandedServices = mapped; render(); }
      })
      .catch(() => {});
  }
  render();
};

const bindSupabaseGuides = () => {
  const grid = document.querySelector('[data-guides-grid]');
  if (!grid || grid.dataset.bound) return;
  grid.dataset.bound = 'true';
  if (!supabaseConfigured) {
    grid.innerHTML = '<article class="culture-card"><h2>48 guides stored in Supabase</h2><p>Cultural practices and problem guides live in the cloud library and appear here once the deployment cloud keys are set. The research areas above show the launch plan.</p></article>';
    return;
  }
  supabaseRequest('/rest/v1/guides?select=slug,kind,title,division,summary,steps,prompts,cultural_context,image_key,sensitivity&status=eq.published&order=kind,title')
    .then((rows) => {
      if (!rows?.length) throw new Error('No guides returned');
      supabaseGuides = rows;
      grid.innerHTML = rows.map((guide) => `<article class="culture-card zoom-host" data-zoom data-zoom-src="${assets[guide.image_key] || assets.gathering}" data-zoom-label="${escapeHtml(guide.title)}"><span class="guide-media" aria-hidden="true" style="background-image:url('${assets[guide.image_key] || assets.gathering}')"></span><p class="eyebrow">${guide.kind === 'practice' ? 'PRACTICE' : 'PROBLEM'} · ${escapeHtml(String(guide.division || 'Guidance').toUpperCase())}</p><h2>${escapeHtml(guide.title)}</h2><p>${escapeHtml(guide.summary)}</p><small>${guide.sensitivity === 'context-required' ? 'Adapt with your family elders and your own traditions.' : 'Reflective guide — adapt with your family elders and your own traditions.'}</small><button class="text-button" type="button" data-guide-popout="${guide.slug}">Open guide <span aria-hidden="true">＋</span></button></article>`).join('');
      try { bindPictureZoom(); } catch { /* picture zoom is progressive enhancement */ }
    })
    .catch(() => {
      grid.innerHTML = '<article class="culture-card"><h2>Guides are being connected</h2><p>48 practice and problem guides are stored in Supabase and will appear here once the cloud library loads.</p></article>';
    });
};

const bindSupabaseAccount = () => {
  const root = document.querySelector('[data-supabase-account]');
  if (!root || root.dataset.bound) return;
  root.dataset.bound = 'true';
  const state = root.querySelector('[data-auth-state]');
  const status = root.querySelector('[data-auth-status]');
  const form = root.querySelector('[data-auth-form]');
  const signOutButton = root.querySelector('[data-auth-signout]');
  const setStatus = (text) => { if (status) status.textContent = text; };
  const renderState = () => {
    const session = loadSupabaseSession();
    if (!supabaseConfigured) {
      if (state) state.textContent = 'Cloud accounts are being connected for this deployment. Until then, your journal and enquiries stay privately on this device.';
      if (form) form.hidden = true;
      if (signOutButton) signOutButton.hidden = true;
      return;
    }
    if (session?.user?.email) {
      if (state) state.textContent = `Signed in as ${session.user.email}. Your cloud journal and bookings are private to your account (Row Level Security).`;
      if (form) form.hidden = true;
      if (signOutButton) signOutButton.hidden = false;
    } else {
      if (state) state.textContent = 'Create a free private account or sign in. Your journal syncs only to your own account — never publicly.';
      if (form) form.hidden = false;
      if (signOutButton) signOutButton.hidden = true;
    }
  };
  const credentials = () => ({
    email: String(root.querySelector('[name="email"]')?.value || '').trim(),
    password: String(root.querySelector('[name="password"]')?.value || '')
  });
  const finishAuth = (data, fallback) => {
    if (data.access_token && data.user) {
      saveSupabaseSession({ access_token: data.access_token, refresh_token: data.refresh_token, expires_at: data.expires_at || Math.floor(Date.now() / 1000) + (data.expires_in || 3600), user: { id: data.user.id, email: data.user.email } });
      setStatus('Welcome to your private Azan space. You can now sync your journal to the cloud.');
    } else {
      setStatus(fallback);
    }
    renderState();
    bindAccountDashboard();
  };
  root.querySelector('[data-auth-action="signup"]')?.addEventListener('click', async () => {
    if (!supabaseConfigured) return;
    const { email, password } = credentials();
    if (!email || password.length < 6) { setStatus('Enter an email and a password of at least 6 characters.'); return; }
    try {
      const data = await supabaseAuth('signup', { email, password, options: { emailRedirectTo: `${window.location.origin}${routeHref('/account')}` } });
      finishAuth(data, 'Account created — check your email to confirm your address, then sign in.');
    } catch (error) { setStatus(error.message); }
  });
  root.querySelector('[data-auth-action="signin"]')?.addEventListener('click', async () => {
    if (!supabaseConfigured) return;
    const { email, password } = credentials();
    if (!email || !password) { setStatus('Enter your email and password to sign in.'); return; }
    try {
      const data = await supabaseAuth('token?grant_type=password', { email, password });
      finishAuth(data, 'Signed in.');
    } catch (error) { setStatus(error.message); }
  });
  signOutButton?.addEventListener('click', async () => {
    await signOutSupabase();
    setStatus('Signed out securely. Your on-device journal stays on this device; cloud copies remain in your account until you delete them.');
    renderState();
    bindAccountDashboard();
  });
  root.querySelector('[data-cloud-sync]')?.addEventListener('click', async () => {
    const consentBox = root.querySelector('[data-cloud-consent]');
    if (consentBox?.checked) setJournalCloudConsent(true);
    if (!journalCloudConsent()) { setStatus('Cloud journal sync is off. Tick the optional “allow my dream journal to sync” box first — dreams never leave this device without your tick.'); return; }
    const session = await ensureFreshSession();
    if (!session?.user?.id) { setStatus('Sign in first, then sync your journal.'); return; }
    const dreams = loadDreams();
    if (!dreams.length) { setStatus('No local dreams to sync yet — write one in the dream journal first.'); return; }
    let changed = false;
    dreams.forEach((dream) => { if (!dream.client_id) { dream.client_id = newClientId(); changed = true; } });
    if (changed) { try { localStorage.setItem(DREAM_KEY, JSON.stringify(dreams)); } catch {} }
    let saved = 0;
    for (const dream of dreams) { if (await syncDreamToCloud(dream)) saved += 1; }
    setStatus(`Synced ${saved} of ${dreams.length} dreams to your private cloud journal (no duplicates — re-syncing is safe). Deleting a dream on this device also deletes its cloud copy.`);
  });
  root.querySelector('[data-cloud-load]')?.addEventListener('click', async () => {
    const session = await ensureFreshSession();
    const list = root.querySelector('[data-cloud-journal]');
    if (!session?.user?.id) { setStatus('Sign in first to load your cloud journal.'); return; }
    try {
      const rows = await supabaseRequest(`/rest/v1/journal_entries?user_id=eq.${session.user.id}&order=entry_date.desc&limit=50`, { accessToken: session.access_token });
      const safeRows = Array.isArray(rows) ? rows : [];
      const local = loadDreams();
      const known = new Set(local.map((dream) => dream.client_id).filter(Boolean));
      const merged = [...safeRows.filter((row) => row.client_id && !known.has(row.client_id)).map((row) => ({ client_id: row.client_id, text: row.body, mood: row.mood || 'Curious', date: row.entry_date })), ...local].slice(0, 50);
      try { localStorage.setItem(DREAM_KEY, JSON.stringify(merged)); } catch {}
      if (list) list.innerHTML = safeRows.length
        ? safeRows.map((row) => `<li><strong>${escapeHtml(row.mood || 'Dream')}</strong><span>${escapeHtml(new Date(row.entry_date).toLocaleDateString('en-ZA', { day: 'numeric', month: 'short', year: 'numeric' }))}</span><p>${escapeHtml(row.body)}</p></li>`).join('')
        : '<li class="account-empty">No cloud journal entries yet. Tick the cloud-sync box and sync to copy this device’s dreams up.</li>';
      setStatus(`Cloud journal loaded (${safeRows.length} entries) and merged into this device without duplicates. Visible only to you.`);
    } catch { setStatus('Could not load your cloud journal right now. Your on-device journal is unaffected.'); }
  });
  const renderCloudBookings = async () => {
    const session = await ensureFreshSession();
    const list = root.querySelector('[data-cloud-bookings]');
    if (!session?.user?.id || !list) return;
    try {
      const rows = await supabaseRequest(`/rest/v1/bookings?customer_id=eq.${session.user.id}&order=created_at.desc&limit=20`, { accessToken: session.access_token });
      list.innerHTML = (rows || []).length ? rows.map((row) => {
        const when = row.starts_at ? new Date(row.starts_at).toLocaleString('en-ZA', { dateStyle: 'medium', timeStyle: 'short', timeZone: row.time_zone || undefined }) : (row.preferred_date ? `${escapeHtml(row.preferred_date)}${row.preferred_time ? ` · ${escapeHtml(row.preferred_time)}` : ''} (preferred)` : 'Date to agree');
        const canChange = !['completed', 'cancelled', 'refunded', 'no_show'].includes(row.status);
        return `<li><strong>${escapeHtml(row.service_slug || 'Guidance')}</strong><span>${escapeHtml(row.status.replaceAll('_', ' '))} · ${escapeHtml(when)}</span>${canChange ? `<span class="account-actions"><button class="text-button" type="button" data-booking-reschedule="${row.id}">Reschedule</button><button class="text-button" type="button" data-booking-cancel="${row.id}">Cancel</button></span>` : ''}</li>`;
      }).join('') : '<li class="account-empty">No cloud bookings yet. Send a booking enquiry while signed in and it will appear here.</li>';
    } catch { setStatus('Could not load cloud bookings right now. Your WhatsApp thread remains the record.'); }
  };
  root.querySelector('[data-cloud-bookings-btn]')?.addEventListener('click', async () => {
    const session = await ensureFreshSession();
    if (!session?.user?.id) { setStatus('Sign in first to see your cloud booking enquiries.'); return; }
    await renderCloudBookings();
    setStatus('Cloud bookings loaded — visible only to you. Enquiries are not confirmed bookings until AZAN agrees details with you.');
  });
  root.querySelector('[data-cloud-bookings]')?.addEventListener('click', async (event) => {
    const session = await ensureFreshSession();
    if (!session?.user?.id) return;
    const cancelId = event.target.closest('[data-booking-cancel]')?.dataset.bookingCancel;
    const rescheduleId = event.target.closest('[data-booking-reschedule]')?.dataset.bookingReschedule;
    try {
      if (cancelId) {
        await supabaseRequest(`/rest/v1/bookings?id=eq.${cancelId}&customer_id=eq.${session.user.id}`, { method: 'PATCH', accessToken: session.access_token, body: { status: 'cancel_requested', cancelled_at: new Date().toISOString() } });
        setStatus('Cancellation requested — AZAN will confirm with you. Nothing is charged for enquiries.');
      } else if (rescheduleId) {
        const dateValue = root.querySelector('[data-reschedule-date]')?.value || '';
        const timeValue = root.querySelector('[data-reschedule-time]')?.value || '';
        if (!dateValue) { setStatus('Pick a new date above first, then tap Reschedule on the booking.'); return; }
        await supabaseRequest(`/rest/v1/bookings?id=eq.${rescheduleId}&customer_id=eq.${session.user.id}`, { method: 'PATCH', accessToken: session.access_token, body: { preferred_date: dateValue, preferred_time: timeValue || null, reschedule_requested_at: new Date().toISOString() } });
        setStatus('Reschedule requested — AZAN will confirm the new time with you.');
      } else return;
      await renderCloudBookings();
    } catch { setStatus('That change could not be saved right now. Please use WhatsApp so we can help directly.'); }
  });
  const consentBox = root.querySelector('[data-cloud-consent]');
  if (consentBox) {
    consentBox.checked = journalCloudConsent();
    consentBox.addEventListener('change', () => {
      setJournalCloudConsent(consentBox.checked);
      setStatus(consentBox.checked ? 'Cloud journal sync is ON: new dreams will also save to your private account while signed in. Turn this off any time.' : 'Cloud journal sync is OFF: dreams stay on this device. Existing cloud copies remain until you delete them below.');
    });
  }
  root.querySelector('[data-cloud-journal-delete]')?.addEventListener('click', async () => {
    const session = await ensureFreshSession();
    if (!session?.user?.id) { setStatus('Sign in first to delete your cloud journal.'); return; }
    if (!window.confirm('Delete ALL your cloud journal entries? This cannot be undone. Your on-device journal stays.')) return;
    try {
      await supabaseRequest(`/rest/v1/journal_entries?user_id=eq.${session.user.id}`, { method: 'DELETE', accessToken: session.access_token });
      setJournalCloudConsent(false);
      if (consentBox) consentBox.checked = false;
      const list = root.querySelector('[data-cloud-journal]');
      if (list) list.innerHTML = '<li class="account-empty">Cloud journal deleted.</li>';
      setStatus('Your cloud journal has been deleted. On-device dreams were not touched.');
    } catch { setStatus('Cloud journal could not be deleted right now — please try again or contact support.'); }
  });
  window.addEventListener('azan-session-expired', () => {
    if (!root.isConnected) return;
    renderState();
    setStatus('Your session expired and you were signed out securely. Sign in again to continue — your on-device journal is unaffected.');
  });
  root.querySelector('[data-auth-action="recover"]')?.addEventListener('click', async () => {
    const { email } = credentials();
    if (!email) { setStatus('Enter your email above, then tap “Forgot password?” again.'); return; }
    try {
      await supabaseAuth('recover', { email, options: { emailRedirectTo: `${window.location.origin}${routeHref('/account')}` } });
      setStatus('Password reset email sent. Open the link in that email, then choose a new password here.');
    } catch (error) { setStatus(error.message); }
  });
  root.querySelector('[data-auth-action="setpassword"]')?.addEventListener('click', async () => {
    const { password } = credentials();
    if (password.length < 6) { setStatus('Enter a new password of at least 6 characters above.'); return; }
    try {
      await supabaseAuth('user', { password }, 'PUT');
      root.querySelector('[data-auth-action="setpassword"]').hidden = true;
      setStatus('Password updated. Welcome back.');
      renderState();
    } catch (error) { setStatus(error.message); }
  });
  (async () => {
    const hash = new URLSearchParams(window.location.hash.replace(/^#/, ''));
    if (!hash.get('access_token') || !hash.get('refresh_token')) return;
    saveSupabaseSession({ access_token: hash.get('access_token'), refresh_token: hash.get('refresh_token'), expires_at: Number(hash.get('expires_at')) || undefined, user: { id: '', email: '' } });
    try {
      const userResponse = await fetch(`${SUPABASE_URL}/auth/v1/user`, { headers: { apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${hash.get('access_token')}` } });
      const user = await userResponse.json().catch(() => ({}));
      if (user?.id) saveSupabaseSession({ access_token: hash.get('access_token'), refresh_token: hash.get('refresh_token'), expires_at: Number(hash.get('expires_at')) || undefined, user: { id: user.id, email: user.email } });
    } catch {}
    window.history.replaceState({}, '', window.location.pathname + window.location.search);
    if (hash.get('type') === 'recovery') {
      const setPasswordButton = root.querySelector('[data-auth-action="setpassword"]');
      if (setPasswordButton) setPasswordButton.hidden = false;
      setStatus('Reset link accepted. Enter a new password above, then tap “Set new password”.');
    }
    renderState();
    bindAccountDashboard();
  })();
  renderState();
};


/* ── Account dashboard: profile & preferences, support, reviews,
   consultation summaries and the practitioner space. ── */
const submitSupportRequest = async (form) => {
  const data = new FormData(form);
  const statusEl = form.querySelector('[data-support-status]');
  const setStatus = (text) => { if (statusEl) statusEl.textContent = text; };
  if (String(data.get('website') || '').trim()) return; // honeypot
  const kind = String(data.get('kind') || 'support');
  const subject = String(data.get('subject') || '').trim();
  const message = String(data.get('message') || '').trim();
  if (!subject || !message) { setStatus('Please add a subject and message.'); return; }
  if (!supabaseConfigured) { setStatus('Private requests connect in the cloud deployment. For now, please use WhatsApp: +27 73 255 2543.'); return; }
  const session = await ensureFreshSession().catch(() => null);
  const email = session?.user?.email || String(data.get('email') || '').trim();
  if (!session?.user?.id && !email) { setStatus('Please add your email so support can reply.'); return; }
  try {
    await supabaseRequest('/rest/v1/support_requests', {
      method: 'POST', accessToken: session?.access_token || SUPABASE_ANON_KEY,
      body: { user_id: session?.user?.id || null, contact_email: email || null, kind, subject, message, status: 'open' }
    });
    if (kind === 'deletion' && session?.user?.id) {
      try { await supabaseRequest(`/rest/v1/profiles?id=eq.${session.user.id}`, { method: 'PATCH', accessToken: session.access_token, body: { deletion_requested_at: new Date().toISOString() } }); } catch {}
    }
    form.reset();
    setStatus(kind === 'deletion' ? 'Deletion request received. AZAN will verify your identity, then delete your account data and confirm when done.' : 'Request sent privately to the AZAN support queue. We aim to acknowledge within one business day.');
  } catch { setStatus('That request could not be sent right now. Please use WhatsApp (+27 73 255 2543) so we can help directly.'); }
};
const bindSupportForm = () => {
  document.querySelectorAll('[data-support-form]').forEach((form) => {
    if (form.dataset.supportBound) return;
    form.dataset.supportBound = 'true';
    form.addEventListener('submit', (event) => { event.preventDefault(); submitSupportRequest(form); });
  });
};
const renderPractitionerSpace = async (root, session) => {
  const body = root.querySelector('[data-practitioner-space-body]');
  if (!body) return;
  if (!session?.user?.id) {
    body.innerHTML = '<p>Sign in to apply to practise with AZAN or manage assigned consultations. Verification includes identity, qualifications/experience, service knowledge and agreement to the code of conduct.</p>';
    return;
  }
  let record = null;
  try {
    const rows = await supabaseRequest(`/rest/v1/practitioners?user_id=eq.${session.user.id}&limit=1`, { accessToken: session.access_token });
    record = Array.isArray(rows) ? rows[0] : null;
  } catch {}
  if (!record) {
    body.innerHTML = `<p>No practitioner application found for your account yet. Applications are reviewed by the practitioner manager: identity, qualifications/training, experience, tradition knowledge, references where appropriate, and agreement to AZAN's practitioner code of conduct. Nothing publishes without verification and your consent.</p>
    <form data-practitioner-apply>
      <label>Professional / public name <input name="display_name" type="text" required /></label>
      <label>Tradition / area of practice <input name="tradition" type="text" placeholder="e.g. Dream reflection, ancestral remembrance" /></label>
      <label>Experience (years) <input name="experience_years" type="number" min="0" max="70" /></label>
      <label>Training & qualifications <textarea name="training" rows="2"></textarea></label>
      <label>Verification documents (ID, certificates — optional now) <input name="documents" type="file" multiple accept=".pdf,.jpg,.jpeg,.png" /></label>
      <small>Documents go to a private folder only you and AZAN practitioner management can open (PDF/JPG/PNG, up to 5 files, 10 MB each). You can also send them later through the support form.</small>
      <label>Languages spoken (comma-separated) <input name="languages" type="text" placeholder="English, isiZulu, Sesotho" /></label>
      <label>Region / service area <input name="region" type="text" /></label>
      <label>Biography <textarea name="bio" rows="3"></textarea></label>
      <label class="consent-check"><input type="checkbox" name="conduct" required /> I agree to AZAN's practitioner code of conduct: no fear-based selling, no promised outcomes, no medical/psychological diagnosis, confidentiality, and safeguarding duties.</label>
      <button class="gold-button inline-button" type="submit"><span>Submit application for verification</span></button>
      <p class="form-status" data-practitioner-status role="status" aria-live="polite"></p>
    </form>`;
    body.querySelector('[data-practitioner-apply]')?.addEventListener('submit', async (event) => {
      event.preventDefault();
      const data = new FormData(event.currentTarget);
      const statusEl = body.querySelector('[data-practitioner-status]');
      const toList = (value) => String(value || '').split(',').map((item) => item.trim()).filter(Boolean);
      try {
        const files = [...(data.getAll('documents') || [])].filter((file) => file && file.size > 0).slice(0, 5);
        const documentPaths = [];
        for (const file of files) {
          if (file.size > 10 * 1024 * 1024) continue;
          const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
          const path = `${session.user.id}/${Date.now()}-${safeName}`;
          const fresh = await ensureFreshSession();
          const response = await fetch(`${SUPABASE_URL}/storage/v1/object/practitioner-documents/${path}`, {
            method: 'POST',
            headers: { apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${(fresh && fresh.access_token) || session.access_token}`, 'Content-Type': file.type || 'application/octet-stream', 'x-upsert': 'false' },
            body: file
          });
          if (response.ok) documentPaths.push(path);
        }
        await supabaseRequest('/rest/v1/practitioners', {
          method: 'POST', accessToken: session.access_token,
          body: {
            document_paths: documentPaths,
            user_id: session.user.id, email: session.user.email,
            display_name: String(data.get('display_name') || '').trim(),
            tradition: String(data.get('tradition') || '').trim() || null,
            experience_years: Number(data.get('experience_years')) || null,
            training: String(data.get('training') || '').trim() || null,
            languages: toList(data.get('languages')),
            region: String(data.get('region') || '').trim() || null,
            bio: String(data.get('bio') || '').trim() || null,
            profile_status: 'verification_pending', public_consent: false
          }
        });
        if (statusEl) statusEl.textContent = `Application submitted for verification${documentPaths.length ? ` with ${documentPaths.length} document(s) uploaded securely` : ''}. AZAN will contact you about identity and experience checks.`;
        renderPractitionerSpace(root, session);
      } catch { if (statusEl) statusEl.textContent = 'Application could not be saved right now — please try again or contact support.'; }
    });
    return;
  }
  let bookings = [];
  let availability = [];
  try { bookings = await supabaseRequest(`/rest/v1/bookings?practitioner_id=eq.${record.id}&order=created_at.desc&limit=20`, { accessToken: session.access_token }) || []; } catch {}
  try { availability = await supabaseRequest(`/rest/v1/practitioner_availability?practitioner_id=eq.${record.id}&order=weekday,start_time`, { accessToken: session.access_token }) || []; } catch {}
  const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  body.innerHTML = `<p><strong>${escapeHtml(record.display_name || 'Practitioner')}</strong> · status: <span class="status-chip">${escapeHtml(record.profile_status.replaceAll('_', ' '))}</span>${record.verification_notes ? `<br />Verification note: ${escapeHtml(record.verification_notes)}` : ''}${Array.isArray(record.document_paths) && record.document_paths.length ? `<br />Documents on file: ${record.document_paths.length} (private — only you and practitioner management can open them)` : ''}</p>
    <h3>Assigned consultations</h3>
    ${bookings.length ? bookings.map((booking) => `<div class="admin-row" data-practitioner-booking="${booking.id}">
      <strong>${escapeHtml(booking.service_slug || 'Guidance')}</strong><span>${escapeHtml(booking.status.replaceAll('_', ' '))} · ${escapeHtml(booking.starts_at ? new Date(booking.starts_at).toLocaleString('en-ZA') : (booking.preferred_date || 'date to agree'))}</span>
      <label>Status <select name="status">${['awaiting_confirmation', 'confirmed', 'rescheduled', 'completed', 'no_show'].map((st) => `<option ${st === booking.status ? 'selected' : ''}>${st}</option>`).join('')}</select></label>
      <button class="text-button" type="button" data-practitioner-booking-save>Save status</button>
      <label>Private session notes <textarea name="notes" rows="2" placeholder="Private — visible only to you and AZAN practitioner management"></textarea></label>
      <label class="consent-check"><input type="checkbox" name="safety" /> Flag a safety concern</label>
      <button class="text-button" type="button" data-practitioner-note-save>Save private note</button>
      <label>Customer summary (shared with the customer) <textarea name="summary" rows="2"></textarea></label>
      <label>Follow-up date <input name="follow_up_at" type="datetime-local" /></label>
      <button class="text-button" type="button" data-practitioner-summary-save>Save summary</button>
      <p class="form-status" data-practitioner-row-status role="status" aria-live="polite"></p>
    </div>`).join('') : '<p class="account-empty">No assigned consultations yet. AZAN admin assigns bookings after verification.</p>'}
    <h3>Your availability</h3>
    ${availability.length ? `<ul class="account-list">${availability.map((slot) => `<li><strong>${dayNames[slot.weekday]}</strong><span>${escapeHtml(slot.start_time)}–${escapeHtml(slot.end_time)} (${escapeHtml(slot.time_zone)})</span></li>`).join('')}</ul>` : '<p class="account-empty">No availability set yet — add your weekly windows below.</p>'}
    <form data-availability-form>
      <label>Day <select name="weekday">${dayNames.map((day, i) => `<option value="${i}">${day}</option>`).join('')}</select></label>
      <label>Start <input name="start_time" type="time" required /></label>
      <label>End <input name="end_time" type="time" required /></label>
      <label>Time zone <input name="time_zone" type="text" value="Africa/Johannesburg" /></label>
      <button class="outline-button" type="submit">Add availability</button>
      <p class="form-status" data-availability-status role="status" aria-live="polite"></p>
    </form>`;
  body.querySelector('[data-availability-form]')?.addEventListener('submit', async (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const statusEl = body.querySelector('[data-availability-status]');
    try {
      await supabaseRequest('/rest/v1/practitioner_availability', {
        method: 'POST', accessToken: session.access_token,
        body: { practitioner_id: record.id, weekday: Number(data.get('weekday')), start_time: String(data.get('start_time')), end_time: String(data.get('end_time')), time_zone: String(data.get('time_zone') || 'Africa/Johannesburg'), is_active: true }
      });
      renderPractitionerSpace(root, session);
    } catch { if (statusEl) statusEl.textContent = 'Availability could not be saved — check the times and try again.'; }
  });
  body.querySelectorAll('[data-practitioner-booking]').forEach((row) => {
    const bookingId = row.dataset.practitionerBooking;
    const rowStatus = row.querySelector('[data-practitioner-row-status]');
    row.querySelector('[data-practitioner-booking-save]')?.addEventListener('click', async () => {
      const status = row.querySelector('[name="status"]').value;
      try {
        await supabaseRequest(`/rest/v1/bookings?id=eq.${bookingId}`, { method: 'PATCH', accessToken: session.access_token, body: { status, ...(status === 'completed' ? { completed_at: new Date().toISOString() } : {}) } });
        if (rowStatus) rowStatus.textContent = `Status saved: ${status.replaceAll('_', ' ')}.`;
      } catch { if (rowStatus) rowStatus.textContent = 'Could not save — AZAN admin may need to confirm this change.'; }
    });
    row.querySelector('[data-practitioner-note-save]')?.addEventListener('click', async () => {
      const notes = row.querySelector('[name="notes"]').value.trim();
      if (!notes) { if (rowStatus) rowStatus.textContent = 'Write the private note first.'; return; }
      try {
        await supabaseRequest('/rest/v1/session_notes', { method: 'POST', accessToken: session.access_token, body: { booking_id: bookingId, practitioner_id: record.id, author_id: session.user.id, private_notes: notes, safety_concern: row.querySelector('[name="safety"]').checked } });
        row.querySelector('[name="notes"]').value = '';
        if (rowStatus) rowStatus.textContent = 'Private note saved (strict access controls apply).';
      } catch { if (rowStatus) rowStatus.textContent = 'Private note could not be saved right now.'; }
    });
    row.querySelector('[data-practitioner-summary-save]')?.addEventListener('click', async () => {
      const summary = row.querySelector('[name="summary"]').value.trim();
      const booking = bookings.find((item) => item.id === bookingId);
      if (!summary || !booking?.customer_id) { if (rowStatus) rowStatus.textContent = 'Summary needs text and a linked customer account.'; return; }
      try {
        await supabaseRequest('/rest/v1/consultation_summaries', { method: 'POST', accessToken: session.access_token, body: { booking_id: bookingId, customer_id: booking.customer_id, practitioner_id: record.id, author_id: session.user.id, summary, follow_up_at: row.querySelector('[name="follow_up_at"]').value ? new Date(row.querySelector('[name="follow_up_at"]').value).toISOString() : null } });
        row.querySelector('[name="summary"]').value = '';
        if (rowStatus) rowStatus.textContent = 'Summary shared with the customer.';
      } catch { if (rowStatus) rowStatus.textContent = 'Summary could not be saved right now.'; }
    });
  });
};
const bindAccountDashboard = () => {
  const page = document.querySelector('[data-account-tools]');
  if (!page) return;
  const scope = page;
  const load = async () => {
    if (!supabaseConfigured) return;
    const session = await ensureFreshSession().catch(() => null);
    const profileForm = scope.querySelector('[data-profile-form]');
    if (!session?.user?.id) {
      const list = scope.querySelector('[data-summaries-list]');
      if (list) list.innerHTML = '<li class="account-empty">Sign in to see summaries your practitioner agreed to share with you.</li>';
      renderPractitionerSpace(scope, null);
      return;
    }
    try {
      const rows = await supabaseRequest(`/rest/v1/profiles?id=eq.${session.user.id}`, { accessToken: session.access_token });
      const profile = Array.isArray(rows) ? rows[0] : null;
      if (profile && profileForm && document.activeElement?.form !== profileForm) {
        const nameInput = profileForm.querySelector('[name="display_name"]');
        const phoneInput = profileForm.querySelector('[name="phone"]');
        const marketingInput = profileForm.querySelector('[name="marketing"]');
        if (nameInput) nameInput.value = profile.display_name || '';
        if (phoneInput) phoneInput.value = profile.phone || '';
        if (marketingInput) marketingInput.checked = Boolean(profile.marketing_consent);
      }
    } catch {}
    try {
      const summaries = await supabaseRequest(`/rest/v1/consultation_summaries?customer_id=eq.${session.user.id}&order=created_at.desc&limit=10`, { accessToken: session.access_token }) || [];
      const list = scope.querySelector('[data-summaries-list]');
      if (list) list.innerHTML = summaries.length
        ? summaries.map((item) => `<li><strong>Consultation summary</strong><span>${escapeHtml(new Date(item.created_at).toLocaleDateString('en-ZA', { day: 'numeric', month: 'short', year: 'numeric' }))}${item.follow_up_at ? ` · Follow-up agreed: ${escapeHtml(new Date(item.follow_up_at).toLocaleDateString('en-ZA'))}` : ''}</span><p>${escapeHtml(item.summary)}</p></li>`).join('')
        : '<li class="account-empty">No summaries yet. Summaries appear here after a completed consultation, only where agreed.</li>';
    } catch {}
    renderPractitionerSpace(scope, session);
  };
  if (!scope.dataset.dashboardBound) {
    scope.dataset.dashboardBound = 'true';
    bindSupportForm();
    scope.querySelector('[data-profile-form]')?.addEventListener('submit', async (event) => {
      event.preventDefault();
      const form = event.currentTarget;
      const statusEl = form.querySelector('[data-profile-status]');
      const session = await ensureFreshSession().catch(() => null);
      if (!session?.user?.id) { if (statusEl) statusEl.textContent = 'Sign in first to save your profile.'; return; }
      const data = new FormData(form);
      const marketing = form.querySelector('[name="marketing"]')?.checked || false;
      try {
        await supabaseRequest('/rest/v1/profiles?on_conflict=id', {
          method: 'POST', accessToken: session.access_token, prefer: 'resolution=merge-duplicates,return=minimal',
          body: { id: session.user.id, email: session.user.email, display_name: String(data.get('display_name') || '').trim() || null, phone: String(data.get('phone') || '').trim() || null, marketing_consent: marketing, updated_at: new Date().toISOString() }
        });
        try { await supabaseRequest('/rest/v1/consents', { method: 'POST', accessToken: session.access_token, body: { customer_id: session.user.id, purpose: 'marketing', granted: marketing, ...(marketing ? {} : { withdrawn_at: new Date().toISOString() }) } }); } catch {}
        if (statusEl) statusEl.textContent = marketing ? 'Profile saved. Marketing messages are now opted in (essential booking messages always apply).' : 'Profile saved. Marketing messages are off.';
      } catch { if (statusEl) statusEl.textContent = 'Profile could not be saved right now.'; }
    });
    scope.querySelector('[data-review-form]')?.addEventListener('submit', async (event) => {
      event.preventDefault();
      const form = event.currentTarget;
      const statusEl = form.querySelector('[data-review-status]');
      const session = await ensureFreshSession().catch(() => null);
      if (!session?.user?.id) { if (statusEl) statusEl.textContent = 'Sign in to submit a review.'; return; }
      const data = new FormData(form);
      try {
        await supabaseRequest('/rest/v1/reviews', {
          method: 'POST', accessToken: session.access_token,
          body: { user_id: session.user.id, rating: Number(data.get('rating')), comment: String(data.get('comment') || '').trim(), service_slug: String(data.get('service_slug') || '').trim() || null, status: 'pending' }
        });
        form.reset();
        if (statusEl) statusEl.textContent = 'Thank you — your review is awaiting moderation and will publish only with your permission.';
      } catch { if (statusEl) statusEl.textContent = 'Review could not be submitted right now.'; }
    });
  }
  load();
};
const bindPractitionerDirectory = () => {
  const list = document.querySelector('[data-practitioner-live-list]');
  if (!list || list.dataset.bound) return;
  list.dataset.bound = 'true';
  if (!supabaseConfigured) return;
  supabaseRequest('/rest/v1/practitioners?select=display_name,bio,tradition,languages,region,methods,delivery_modes,experience_years&profile_status=eq.published&public_consent=eq.true&order=display_name')
    .then((rows) => {
      if (!Array.isArray(rows) || !rows.length) {
        list.innerHTML = '<p>No practitioner profiles are published yet. Practitioners appear here only after verification and with their consent to publish.</p>';
        return;
      }
      list.innerHTML = rows.map((practitioner) => `<article class="defined-card"><div><p class="eyebrow">VERIFIED PRACTITIONER</p><h4>${escapeHtml(practitioner.display_name || '')}</h4>${practitioner.tradition ? `<p><strong>${escapeHtml(practitioner.tradition)}</strong></p>` : ''}${practitioner.bio ? `<p>${escapeHtml(practitioner.bio)}</p>` : ''}<p>${[practitioner.experience_years ? `${practitioner.experience_years} years’ experience` : '', (practitioner.languages || []).join(', '), practitioner.region || ''].filter(Boolean).map(escapeHtml).join(' · ')}</p><p class="form-notice">Services and availability are confirmed with you during booking enquiry.</p></div></article>`).join('');
    })
    .catch(() => { list.innerHTML = '<p>Live practitioner profiles could not be loaded right now.</p>'; });
};

/* ── Protected admin dashboard (role-gated by public.user_roles + RLS). ── */
const ADMIN_STAFF_ROLES = ['super_admin', 'business_manager', 'booking_admin', 'finance_admin', 'practitioner_manager', 'support', 'content_editor'];
const ADMIN_BOOKING_STATUSES = ['enquiry', 'pending', 'awaiting_confirmation', 'confirmed', 'rescheduled', 'cancel_requested', 'completed', 'cancelled', 'refund_pending', 'refunded', 'no_show'];
const MESSAGE_TEMPLATES = [
  { name: 'Booking enquiry received', channel: 'Email / WhatsApp', body: 'Sawubona {customer_name}. Thank you — your enquiry for {service} has been received. This is not a confirmed appointment yet. We will reply with a verified practitioner option, an available time (with time zone), delivery method and the confirmed price before anything is booked or charged.' },
  { name: 'Awaiting your confirmation', channel: 'Email / WhatsApp', body: 'To confirm your {service}: practitioner {practitioner_name}, {date} at {time} ({time_zone}), delivered {delivery_method}. Price: {price}. Reply YES to confirm, or suggest another time. Nothing is charged until you confirm.' },
  { name: 'Booking confirmed', channel: 'Email / WhatsApp', body: 'Confirmed — {service} with {practitioner_name} on {date} at {time} ({time_zone}), {delivery_method}. Please keep this message; your booking reference is {booking_ref}. To reschedule or cancel, reply here or use your AZAN account. Sessions are never recorded without your specific written consent.' },
  { name: 'Reschedule proposal', channel: 'Email / WhatsApp', body: 'We cannot keep {date} {time} ({time_zone}) for your {service}. The next option is {new_date} at {new_time} ({time_zone}) with {practitioner_name}. Reply YES to accept or propose another time — your original booking stays in place until you agree.' },
  { name: 'Cancellation acknowledged', channel: 'Email / WhatsApp', body: 'Your {service} booking ({booking_ref}) is cancelled as requested. {refund_line} You are welcome back any time — a new enquiry is all it takes. If anything about this booking concerned you, please tell us; complaints are read personally.' },
  { name: 'Consultation completed', channel: 'Email / WhatsApp', body: 'Thank you for your {service} session. Your written summary is in your AZAN account. If you would like to share honest feedback, it helps us improve — published only with your permission. Follow-up sessions are always your choice, never an obligation.' },
  { name: 'Support request received', channel: 'Email / WhatsApp', body: 'Thank you for contacting AZAN about “{subject}”. Your reference is {ticket_ref}. We acknowledge within one business day and keep your message private. If your matter is urgent or about safety, please also message WhatsApp +27 73 255 2543.' },
  { name: 'Review moderation outcome', channel: 'Email', body: 'Thank you for your review of {service}. {outcome_line} Reviews publish only when the author permits and never with private session details.' }
];

const bindLearningLibrary = async () => {
  const grid = document.querySelector('[data-learning-grid]');
  if (!grid) return;
  if (!supabaseConfigured) { grid.innerHTML = '<article class="learn-card"><div><h2>Articles live in the AZAN library</h2><p>Published learning articles are stored in Supabase and appear here once cloud keys are set on this deployment.</p></div></article>'; return; }
  try {
    const rows = await supabaseRequest('/rest/v1/learning_items?status=eq.published&select=kind,title,audience,format,media_key&order=title.asc');
    if (Array.isArray(rows) && rows.length) {
      grid.innerHTML = rows.map((item) => `<article class="learn-card zoom-host" data-zoom data-zoom-src="${assets[item.media_key] || assets[({ article: 'reflection', course: 'lineage', workshop: 'gathering' })[item.kind] || 'ancestors']}" data-zoom-label="${escapeHtml(item.title || 'Learning article')}"><span class="learn-media" aria-hidden="true" style="background-image:url('${assets[item.media_key] || assets[({ article: 'reflection', course: 'lineage', workshop: 'gathering' })[item.kind] || 'ancestors']}')"></span><div><p class="eyebrow">${escapeHtml(String(item.kind || 'article').toUpperCase())}</p><h2>${escapeHtml(item.title)}</h2><p>${escapeHtml(item.audience || '')}</p><small>${escapeHtml(item.format || '')}</small></div></article>`).join('');
      try { bindPictureZoom(); } catch { /* picture zoom is progressive enhancement */ }
    } else {
      grid.innerHTML = '<article class="learn-card"><div><h2>Articles are being prepared</h2><p>New learning articles publish here after review.</p></div></article>';
    }
  } catch {
    grid.innerHTML = '<article class="learn-card"><div><h2>Library unavailable right now</h2><p>Please try again shortly.</p></div></article>';
  }
};

const bindAdminDashboard = () => {
  const root = document.querySelector('[data-admin-root]');
  if (!root) return;
  const stateEl = root.querySelector('[data-admin-state]');
  const appEl = root.querySelector('[data-admin-app]');
  const load = async () => {
    if (!supabaseConfigured) { if (stateEl) stateEl.textContent = 'The protected admin dashboard connects where Supabase keys are configured. Operations continue via GitHub, WhatsApp and the Supabase dashboard meanwhile.'; return; }
    const session = await ensureFreshSession().catch(() => null);
    if (!session?.user?.id) { if (stateEl) stateEl.innerHTML = 'Sign in with a staff account on the <a href="/account">account page</a> to open the dashboard.'; return; }
    let role = 'customer';
    try {
      const rows = await supabaseRequest(`/rest/v1/user_roles?user_id=eq.${session.user.id}`, { accessToken: session.access_token });
      role = Array.isArray(rows) && rows[0] ? rows[0].role : 'customer';
    } catch {}
    if (!ADMIN_STAFF_ROLES.includes(role)) {
      if (stateEl) stateEl.textContent = `Signed in as ${session.user.email} (role: ${role}). This area is for AZAN staff only. The owner grants roles in Supabase — see docs/SUPABASE.md (“Make yourself admin”).`;
      return;
    }
    if (stateEl) stateEl.textContent = `Signed in as ${session.user.email} · role: ${role}. Financial records, private notes and security settings are role-restricted.`;
    if (appEl) appEl.hidden = false;
    const token = session.access_token;
    const audit = async (action, entity, entityId, detail = {}) => {
      try { await supabaseRequest('/rest/v1/audit_log', { method: 'POST', accessToken: token, body: { actor: session.user.id, action, entity, entity_id: String(entityId || ''), detail } }); } catch {}
    };
    const get = async (path) => { try { const rows = await supabaseRequest(path, { accessToken: token }); return Array.isArray(rows) ? rows : []; } catch { return []; } };
    const [bookings, practitioners, support, reviewsPending, profiles, roles, payments, auditRows] = await Promise.all([
      get('/rest/v1/bookings?order=created_at.desc&limit=100&select=id,service_slug,customer_id,guest_name,status,preferred_date,preferred_time,starts_at,time_zone,practitioner_id,delivery_mode,created_at'),
      get('/rest/v1/practitioners?order=created_at.desc&limit=100&select=id,display_name,email,tradition,profile_status,public_consent,qualifications_verified,verification_notes,experience_years,languages,region'),
      get('/rest/v1/support_requests?order=created_at.desc&limit=50'),
      get('/rest/v1/reviews?status=eq.pending&order=created_at.desc&limit=50'),
      get('/rest/v1/profiles?order=created_at.desc&limit=100&select=id,email,display_name,phone,marketing_consent,deletion_requested_at,created_at'),
      get('/rest/v1/user_roles?limit=200'),
      get('/rest/v1/payments?order=created_at.desc&limit=50'),
      get('/rest/v1/audit_log?order=created_at.desc&limit=20')
    ]);
    const stats = root.querySelector('[data-admin-stats]');
    if (stats) {
      const openSupport = support.filter((row) => row.status === 'open').length;
      const pendingPractitioners = practitioners.filter((row) => row.profile_status === 'verification_pending').length;
      const upcoming = bookings.filter((row) => row.status === 'confirmed').length;
      if (stats) stats.innerHTML = `<div><strong>${bookings.length}</strong><span>bookings / enquiries</span></div><div><strong>${upcoming}</strong><span>confirmed</span></div><div><strong>${pendingPractitioners}</strong><span>practitioners awaiting verification</span></div><div><strong>${openSupport}</strong><span>open support requests</span></div><div><strong>${reviewsPending.length}</strong><span>reviews awaiting moderation</span></div><div><strong>${payments.length}</strong><span>payment records</span></div>`;
    }
    const practitionerOptions = (selectedId) => `<option value="">Unassigned</option>${practitioners.map((practitioner) => `<option value="${practitioner.id}" ${practitioner.id === selectedId ? 'selected' : ''}>${escapeHtml(practitioner.display_name || practitioner.email || 'Practitioner')} (${escapeHtml(practitioner.profile_status)})</option>`).join('')}`;
    const bookingsEl = root.querySelector('[data-admin-bookings]');
    if (bookingsEl) bookingsEl.innerHTML = bookings.length ? bookings.map((booking) => `<div class="admin-row" data-admin-row="booking">
      <strong>${escapeHtml(booking.service_slug || 'Guidance')}</strong><span>${escapeHtml(booking.guest_name || booking.customer_id || 'Guest')} · ${escapeHtml(booking.delivery_mode || 'delivery TBC')}<br />${escapeHtml(booking.starts_at ? new Date(booking.starts_at).toLocaleString('en-ZA') : `${booking.preferred_date || 'date open'} ${booking.preferred_time || ''}`.trim())} (${escapeHtml(booking.time_zone || 'Africa/Johannesburg')})</span>
      <label>Status <select name="status">${ADMIN_BOOKING_STATUSES.map((st) => `<option ${st === booking.status ? 'selected' : ''}>${st}</option>`).join('')}</select></label>
      <label>Practitioner <select name="practitioner_id">${practitionerOptions(booking.practitioner_id)}</select></label>
      <label>Confirmed start <input name="starts_at" type="datetime-local" value="${booking.starts_at ? booking.starts_at.slice(0, 16) : ''}" /></label>
      <button class="text-button" type="button" data-admin-save-booking="${booking.id}">Save</button>
      <p class="form-status" data-admin-row-status role="status"></p></div>`).join('') : '<p class="account-empty">No bookings yet.</p>';
    const practitionersEl = root.querySelector('[data-admin-practitioners]');
    if (practitionersEl) practitionersEl.innerHTML = practitioners.length ? practitioners.map((practitioner) => `<div class="admin-row" data-admin-row="practitioner">
      <strong>${escapeHtml(practitioner.display_name || 'Unnamed')}</strong><span>${escapeHtml(practitioner.email || '')} · ${escapeHtml(practitioner.tradition || '—')}<br />${escapeHtml(practitioner.verification_notes || 'No verification notes yet.')}</span>
      <label>Verification <select name="profile_status">${['verification_pending', 'verified_unpublished', 'published', 'suspended'].map((st) => `<option ${st === practitioner.profile_status ? 'selected' : ''}>${st}</option>`).join('')}</select></label>
      <label class="consent-check"><input type="checkbox" name="qualifications_verified" ${practitioner.qualifications_verified ? 'checked' : ''} /> Qualifications verified</label>
      <label class="consent-check"><input type="checkbox" name="public_consent" ${practitioner.public_consent ? 'checked' : ''} /> Consent to publish profile</label>
      <label>Verification notes <input name="verification_notes" type="text" value="${escapeHtml(practitioner.verification_notes || '')}" /></label>
      <button class="text-button" type="button" data-admin-save-practitioner="${practitioner.id}">Save</button>
      <p class="form-status" data-admin-row-status role="status"></p></div>`).join('') : '<p class="account-empty">No practitioner applications yet.</p>';
    const servicesEl = root.querySelector('[data-admin-services]');
    if (servicesEl) servicesEl.innerHTML = definedServices.map((service) => `<div class="admin-row" data-admin-row="service">
      <strong>${escapeHtml(service.title)}</strong><span>${escapeHtml(service.group)}</span>
      <label>Availability <select name="availability_status">${['available', 'coming_soon', 'in_development', 'unavailable'].map((st) => `<option ${st === service.availabilityStatus ? 'selected' : ''}>${st}</option>`).join('')}</select></label>
      <button class="text-button" type="button" data-admin-save-service="${service.id}">Save</button>
      <p class="form-status" data-admin-row-status role="status"></p></div>`).join('');
    const supportEl = root.querySelector('[data-admin-support]');
    if (supportEl) supportEl.innerHTML = support.length ? support.map((ticket) => `<div class="admin-row" data-admin-row="support">
      <strong>${escapeHtml(ticket.kind)} — ${escapeHtml(ticket.subject)}</strong><span>${escapeHtml(ticket.contact_email || ticket.user_id || 'Guest')} · ${escapeHtml(new Date(ticket.created_at).toLocaleDateString('en-ZA'))}<br />${escapeHtml(ticket.message)}</span>
      <label>Status <select name="status">${['open', 'in_progress', 'resolved', 'closed'].map((st) => `<option ${st === ticket.status ? 'selected' : ''}>${st}</option>`).join('')}</select></label>
      <button class="text-button" type="button" data-admin-save-support="${ticket.id}">Save</button>
      <p class="form-status" data-admin-row-status role="status"></p></div>`).join('') : '<p class="account-empty">No support requests yet.</p>';
    const reviewsEl = root.querySelector('[data-admin-reviews]');
    if (reviewsEl) reviewsEl.innerHTML = reviewsPending.length ? reviewsPending.map((review) => `<div class="admin-row"><strong>${'★'.repeat(review.rating)} — ${escapeHtml(review.service_slug || 'AZAN')}</strong><span>${escapeHtml(review.comment)}</span><button class="text-button" type="button" data-admin-review="${review.id}:approved">Approve & publish</button><button class="text-button" type="button" data-admin-review="${review.id}:rejected">Reject</button></div>`).join('') : '<p class="account-empty">No reviews awaiting moderation.</p>';
    const customersEl = root.querySelector('[data-admin-customers]');
    if (customersEl) {
      const roleByUser = Object.fromEntries(roles.map((row) => [row.user_id, row.role]));
      const canManageRoles = ['super_admin', 'business_manager'].includes(role);
      customersEl.innerHTML = profiles.length ? profiles.map((profile) => `<div class="admin-row" data-admin-row="customer">
        <strong>${escapeHtml(profile.display_name || profile.email || profile.id)}</strong><span>${escapeHtml(profile.email || '')}${profile.deletion_requested_at ? ' · DELETION REQUESTED' : ''} · marketing ${profile.marketing_consent ? 'opted in' : 'off'}</span>
        <label>Role <select name="role" ${canManageRoles ? '' : 'disabled'}>${['customer', 'practitioner', 'support', 'content_editor', 'booking_admin', 'finance_admin', 'practitioner_manager', 'business_manager', 'super_admin'].map((r) => `<option ${r === (roleByUser[profile.id] || 'customer') ? 'selected' : ''}>${r}</option>`).join('')}</select></label>
        ${canManageRoles ? `<button class="text-button" type="button" data-admin-save-role="${profile.id}">Save role</button>` : '<span>Only super/business admins change roles.</span>'}
        <p class="form-status" data-admin-row-status role="status"></p></div>`).join('') : '<p class="account-empty">No customer accounts yet.</p>';
    }
    const templatesEl = root.querySelector('[data-admin-templates]');
    if (templatesEl) templatesEl.innerHTML = MESSAGE_TEMPLATES.map((tpl) => `<details class="admin-row"><summary><strong>${escapeHtml(tpl.name)}</strong> · ${escapeHtml(tpl.channel)}</summary><pre>${escapeHtml(tpl.body)}</pre></details>`).join('');
    const paymentsEl = root.querySelector('[data-admin-payments]');
    if (paymentsEl) {
      const financeAllowed = ['super_admin', 'business_manager', 'finance_admin'].includes(role);
      const sumCents = (key) => payments.reduce((total, payment) => total + (Number(payment[key]) || 0), 0);
      const money = (cents) => `R${(cents / 100).toFixed(2)}`;
      const byStatus = payments.reduce((acc, payment) => { const key = payment.status || 'unknown'; acc[key] = (acc[key] || 0) + 1; return acc; }, {});
      paymentsEl.innerHTML = `<p class="form-notice">No payment provider is connected and no prices are set — AZAN takes no payments on this website yet. When a South African provider is integrated, transactions, refunds, receipts, practitioner compensation and platform fees will appear here under finance-only access.</p>`
        + (financeAllowed ? (payments.length ? `<div class="admin-stats"><div><strong>${payments.length}</strong><span>payment records</span></div><div><strong>${money(sumCents('amount_cents'))}</strong><span>gross recorded</span></div><div><strong>${money(sumCents('practitioner_compensation_cents'))}</strong><span>practitioner compensation</span></div><div><strong>${money(sumCents('platform_fee_cents'))}</strong><span>platform fees</span></div></div><p class="form-notice">By status: ${Object.entries(byStatus).map(([status, count]) => `${escapeHtml(status)} × ${count}`).join(' · ')}. Reconciliation: match these records against provider statements monthly (see docs/RUNBOOKS.md).</p>` + payments.map((payment) => `<div class="admin-row"><strong>${escapeHtml(payment.provider || 'Provider')} · ${escapeHtml(payment.status)}</strong><span>${escapeHtml(payment.currency || '')} ${payment.amount_cents != null ? (payment.amount_cents / 100).toFixed(2) : '—'} · compensation ${payment.practitioner_compensation_cents != null ? (payment.practitioner_compensation_cents / 100).toFixed(2) : '—'} · fee ${payment.platform_fee_cents != null ? (payment.platform_fee_cents / 100).toFixed(2) : '—'}</span></div>`).join('') : '<p class="account-empty">No payment records yet. Provider integration and approved prices come first (see docs/ADMIN.md).</p>') : '<p class="account-empty">Financial records are restricted to finance roles.</p>');
    }
    const auditEl = root.querySelector('[data-admin-audit]');
    if (auditEl) auditEl.innerHTML = auditRows.length ? `<ul class="account-list">${auditRows.map((row) => `<li><strong>${escapeHtml(row.action)}</strong><span>${escapeHtml(row.entity)} ${escapeHtml(row.entity_id || '')} · ${escapeHtml(new Date(row.created_at).toLocaleString('en-ZA'))}</span></li>`).join('')}</ul>` : '<p class="account-empty">No admin actions audited yet.</p>';
    root._adminAudit = audit;
    root._adminToken = token;
  };
  if (!root.dataset.bound) {
    root.dataset.bound = 'true';
    root.addEventListener('click', async (event) => {
      const audit = root._adminAudit || (async () => {});
      const token = root._adminToken;
      const rowStatus = (element) => element.closest('[data-admin-row]')?.querySelector('[data-admin-row-status]');
      const bookingSave = event.target.closest('[data-admin-save-booking]');
      const practitionerSave = event.target.closest('[data-admin-save-practitioner]');
      const serviceSave = event.target.closest('[data-admin-save-service]');
      const supportSave = event.target.closest('[data-admin-save-support]');
      const roleSave = event.target.closest('[data-admin-save-role]');
      const reviewButton = event.target.closest('[data-admin-review]');
      try {
        if (bookingSave) {
          const row = bookingSave.closest('[data-admin-row]');
          const status = row.querySelector('[name="status"]').value;
          const practitionerId = row.querySelector('[name="practitioner_id"]').value || null;
          const startsValue = row.querySelector('[name="starts_at"]').value;
          const startsAt = startsValue ? new Date(startsValue).toISOString() : null;
          if (status === 'confirmed' && practitionerId && startsAt) {
            const conflicts = await supabaseRequest(`/rest/v1/bookings?status=eq.confirmed&practitioner_id=eq.${practitionerId}&starts_at=eq.${encodeURIComponent(startsAt)}&id=neq.${bookingSave.dataset.adminSaveBooking}`, { accessToken: token });
            if (Array.isArray(conflicts) && conflicts.length) { const el = rowStatus(bookingSave); if (el) el.textContent = 'Blocked: this practitioner already has a confirmed booking at that exact time (double-booking prevention).'; return; }
          }
          const body = { status, practitioner_id: practitionerId, starts_at: startsAt, ...(status === 'confirmed' ? { confirmed_at: new Date().toISOString() } : {}), ...(status === 'completed' ? { completed_at: new Date().toISOString() } : {}), ...(status === 'cancelled' ? { cancelled_at: new Date().toISOString() } : {}) };
          await supabaseRequest(`/rest/v1/bookings?id=eq.${bookingSave.dataset.adminSaveBooking}`, { method: 'PATCH', accessToken: token, body });
          await audit('booking_status_update', 'booking', bookingSave.dataset.adminSaveBooking, body);
          const el = rowStatus(bookingSave); if (el) el.textContent = 'Saved.';
        } else if (practitionerSave) {
          const row = practitionerSave.closest('[data-admin-row]');
          const body = {
            profile_status: row.querySelector('[name="profile_status"]').value,
            qualifications_verified: row.querySelector('[name="qualifications_verified"]').checked,
            public_consent: row.querySelector('[name="public_consent"]').checked,
            verification_notes: row.querySelector('[name="verification_notes"]').value.trim() || null,
            ...(row.querySelector('[name="profile_status"]').value === 'published' ? { approved_at: new Date().toISOString() } : {})
          };
          await supabaseRequest(`/rest/v1/practitioners?id=eq.${practitionerSave.dataset.adminSavePractitioner}`, { method: 'PATCH', accessToken: token, body });
          await audit('practitioner_verification_update', 'practitioner', practitionerSave.dataset.adminSavePractitioner, body);
          const el = rowStatus(practitionerSave); if (el) el.textContent = body.profile_status === 'published' && body.public_consent ? 'Saved — profile now publishable.' : 'Saved.';
        } else if (serviceSave) {
          const row = serviceSave.closest('[data-admin-row]');
          const slug = serviceSave.dataset.adminSaveService;
          const availabilityStatus = row.querySelector('[name="availability_status"]').value;
          const service = definedServices.find((item) => item.id === slug);
          const matched = await supabaseRequest(`/rest/v1/services?slug=eq.${slug}`, { method: 'PATCH', accessToken: token, prefer: 'return=representation', body: { availability_status: availabilityStatus } }).catch(() => []);
          if (!Array.isArray(matched) || !matched.length) {
            await supabaseRequest('/rest/v1/services', { method: 'POST', accessToken: token, body: { slug, title: service?.title || slug, division: service?.planDivision || service?.division || 'Spiritual Reflection & Personal Guidance', category: service?.category || 'Reflection', summary: service?.summary || '', record_type: 'defined_service', catalogue_group: service?.group || null, availability_status: availabilityStatus, status: 'published', image_key: service?.image || 'ancestors' } });
          }
          await audit('service_availability_update', 'service', slug, { availability_status: availabilityStatus });
          const el = rowStatus(serviceSave); if (el) el.textContent = 'Saved.';
        } else if (supportSave) {
          const row = supportSave.closest('[data-admin-row]');
          const status = row.querySelector('[name="status"]').value;
          await supabaseRequest(`/rest/v1/support_requests?id=eq.${supportSave.dataset.adminSaveSupport}`, { method: 'PATCH', accessToken: token, body: { status, updated_at: new Date().toISOString() } });
          await audit('support_status_update', 'support_request', supportSave.dataset.adminSaveSupport, { status });
          const el = rowStatus(supportSave); if (el) el.textContent = 'Saved.';
        } else if (roleSave) {
          const session = await ensureFreshSession().catch(() => null);
          const row = roleSave.closest('[data-admin-row]');
          const role = row.querySelector('[name="role"]').value;
          await supabaseRequest('/rest/v1/user_roles?on_conflict=user_id', { method: 'POST', accessToken: token, prefer: 'resolution=merge-duplicates,return=minimal', body: { user_id: roleSave.dataset.adminSaveRole, role, granted_by: session?.user?.id || null, granted_at: new Date().toISOString() } });
          await audit('user_role_update', 'user', roleSave.dataset.adminSaveRole, { role });
          const el = rowStatus(roleSave); if (el) el.textContent = 'Role saved.';
        } else if (reviewButton) {
          const [id, decision] = reviewButton.dataset.adminReview.split(':');
          const session = await ensureFreshSession().catch(() => null);
          await supabaseRequest(`/rest/v1/reviews?id=eq.${id}`, { method: 'PATCH', accessToken: token, body: { status: decision, moderated_by: session?.user?.id || null, moderated_at: new Date().toISOString() } });
          await audit('review_moderation', 'review', id, { decision });
          load();
        }
      } catch { const el = rowStatus(event.target) || root.querySelector('[data-admin-state]'); if (el) el.textContent = 'That change could not be saved — check the role permissions for this section in docs/SUPABASE.md.'; }
    });
  }
  load();
};

/* Subtle 3D tilt — desktop fine-pointer only, never under reduced motion. */
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
const bindTilt = () => {
  if (!finePointer.matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelectorAll('.feature-card, .topic-card, .catalog-card, .library-card, .principle-route, .division-card, .learn-card').forEach((card) => {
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

const bindHeroThree = () => {
  const canvas = document.querySelector('[data-hero-three]');
  const hero = canvas?.closest('.hero-card');
  if (!canvas || !hero || canvas.dataset.bound || !window.THREE || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  canvas.dataset.bound = 'true';
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true }); } catch { canvas.style.display = 'none'; return; }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
  camera.position.set(0, 0, 7);
  const group = new THREE.Group();
  scene.add(group);
  const points = new THREE.Points(new THREE.SphereGeometry(1.35, 40, 26), new THREE.PointsMaterial({ color: 0xefc979, size: 0.04, transparent: true, opacity: 0.95 }));
  group.add(points);
  group.add(new THREE.Mesh(new THREE.SphereGeometry(1.4, 22, 15), new THREE.MeshBasicMaterial({ color: 0xd9a84b, wireframe: true, transparent: true, opacity: 0.15 })));
  const knot = new THREE.Mesh(new THREE.TorusKnotGeometry(1.95, 0.05, 110, 10), new THREE.MeshBasicMaterial({ color: 0xd9a84b, transparent: true, opacity: 0.55 }));
  knot.rotation.x = Math.PI / 2.3;
  group.add(knot);
  const threeMouse = { mx: 0, my: 0 };
  hero.addEventListener('pointermove', (event) => { const r = hero.getBoundingClientRect(); threeMouse.mx = (event.clientX - r.left) / (r.width || 1) - 0.5; threeMouse.my = (event.clientY - r.top) / (r.height || 1) - 0.5; });
  const resize = () => { if (!canvas.isConnected) return; const r = hero.getBoundingClientRect(); renderer.setSize(Math.max(r.width, 1), Math.max(r.height, 1), false); camera.aspect = r.width / Math.max(r.height, 1); camera.updateProjectionMatrix(); group.position.x = r.width < 640 ? 0 : 2.0; group.position.y = r.width < 640 ? 0.9 : 0.15; };
  resize();
  window.addEventListener('resize', resize, { passive: true });
  let raf = null;
  const clock = new THREE.Clock();
  const tick = () => {
    raf = null;
    if (!canvas.isConnected) return;
    const t = clock.getElapsedTime();
    group.rotation.y = t * 0.16;
    points.rotation.x = t * 0.05;
    knot.rotation.z = t * 0.1;
    camera.position.x += (threeMouse.mx * 0.9 - camera.position.x) * 0.045;
    camera.position.y += (-threeMouse.my * 0.6 - camera.position.y) * 0.045;
    camera.lookAt(group.position.x, group.position.y, 0);
    renderer.render(scene, camera);
    raf = requestAnimationFrame(tick);
  };
  const start = () => { if (!raf && canvas.isConnected) raf = requestAnimationFrame(tick); };
  const stop = () => { if (raf) cancelAnimationFrame(raf); raf = null; };
  const observer = new IntersectionObserver((entries) => { entries[0].isIntersecting ? start() : stop(); }, { threshold: 0.05 });
  observer.observe(hero);
  start();
};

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
  hero?.addEventListener('pointermove', (event) => { const rect = hero.getBoundingClientRect(); hero3d.mx = (event.clientX - rect.left) / (rect.width || 1) - 0.5; hero3d.my = (event.clientY - rect.top) / (rect.height || 1) - 0.5; });
  const DPR = Math.min(1.5, window.devicePixelRatio || 1);
  let motes = [];
  const spherePoints = Array.from({ length: 170 }, (_, i) => { const phi = Math.acos(1 - (2 * (i + 0.5)) / 170); const theta = Math.PI * (1 + Math.sqrt(5)) * i; return { x: Math.sin(phi) * Math.cos(theta), y: Math.cos(phi), z: Math.sin(phi) * Math.sin(theta) }; });
  let sphereAngle = 0;
  const hero3d = { mx: 0, my: 0 };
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
    const cx3 = rect.width * 0.76; const cy3 = rect.height * 0.44; const rad3 = Math.min(rect.width, rect.height) * 0.36;
    const tilt3 = 0.38 + hero3d.my * 0.9; const cosT = Math.cos(tilt3); const sinT = Math.sin(tilt3);
    const cosA = Math.cos(sphereAngle); const sinA = Math.sin(sphereAngle);
    ctx.save();
    ctx.beginPath(); ctx.ellipse(cx3, cy3, rad3 * 1.5, rad3 * 0.44, -0.35 + hero3d.mx * 0.6, 0, Math.PI * 2); ctx.strokeStyle = 'rgba(217,168,75,.35)'; ctx.lineWidth = 1; ctx.stroke();
    ctx.beginPath(); ctx.ellipse(cx3, cy3, rad3 * 1.22, rad3 * 1.22, 0, 0, Math.PI * 2); ctx.strokeStyle = 'rgba(239,201,121,.16)'; ctx.stroke();
    for (const pt of spherePoints) { const x1 = pt.x * cosA - pt.z * sinA; const z1 = pt.x * sinA + pt.z * cosA; const y1 = pt.y * cosT - z1 * sinT; const z2 = pt.y * sinT + z1 * cosT; const scale3 = 1.25 / (1.7 + z2 * 0.55); const sx3 = cx3 + x1 * rad3 * scale3; const sy3 = cy3 + y1 * rad3 * scale3; const depth3 = (z2 + 1) / 2; ctx.beginPath(); ctx.arc(sx3, sy3, Math.max(0.5, 1.9 * scale3 * (0.5 + depth3)), 0, Math.PI * 2); ctx.fillStyle = `rgba(239,201,121,${(0.12 + depth3 * 0.8).toFixed(3)})`; ctx.fill(); }
    ctx.restore();
    sphereAngle += 0.0032;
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
        const p = Math.max(0, Math.min(1, (now - t0) / 900));
        el.textContent = String(p >= 1 ? target : Math.min(target, Math.round(target * (1 - Math.pow(1 - p, 3)))));
        if (p < 1) requestAnimationFrame(step);
        else el.textContent = String(target);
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
      const text = [`Hello AZAN, I would like guidance on ${topic}.`, clientName ? `My name is ${clientName}.` : '', message ? `Here is a little about my question: ${message}` : '', preferredTime ? `Preferred contact time: ${preferredTime}.` : '', 'Please let me know how to begin.'].filter(Boolean).join('\n\n');
      if (submitButton) { submitButton.disabled = true; submitButton.setAttribute('aria-busy', 'true'); const label = submitButton.querySelector('[data-submit-label]'); if (label) label.textContent = 'Opening WhatsApp…'; }
      saveEnquiry({ service: String(topic || 'Guidance'), status: 'Enquiry prepared — not yet confirmed' });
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
  if (!modal.open) { try { modal.showModal(); } catch { modal.open = true; } }
  window.requestAnimationFrame(() => modal.classList.add('is-entering'));
  modal.querySelector('.modal-close')?.focus();
};

const closeModal = () => {
  if (!modal) return;
  modal.classList.remove('is-entering');
  if (modal.open) { try { modal.close(); } catch { modal.open = false; } }
  modalTrigger?.focus?.();
  modalTrigger = null;
};

const ROUTE_ALIASES = { '/services': '/guidance', '/services/catalogue': '/guidance', '/catalogue': '/guidance', '/home': '/' };

const SUBDOMAIN_ROUTES = { account: '/account', booking: '/booking', services: '/guidance', culture: '/culture', learn: '/learn', admin: '/admin' };

const subdomainLabel = (host = window.location.hostname) => {
  if (!host.endsWith('azan.co.za')) return '';
  const parts = host.split('.');
  return parts.length > 2 ? parts[0] : '';
};
const subdomainRouteForHost = () => SUBDOMAIN_ROUTES[subdomainLabel()] || '';

const SUBDOMAIN_PROBE_KEY = 'azan-subdomain-live';
const SUBDOMAIN_PROBE_TOKEN = 'AZAN-SUBDOMAIN-OK';
const probeSubdomain = async (sub, apex) => {
  let cache = {};
  try { cache = JSON.parse(sessionStorage.getItem(SUBDOMAIN_PROBE_KEY) || '{}'); } catch { cache = {}; }
  if (sub in cache) return cache[sub];
  let live = false;
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 2500);
    const res = await fetch(`https://${sub}.${apex}/azan-probe.txt`, { mode: 'cors', cache: 'no-store', signal: controller.signal });
    clearTimeout(timer);
    live = Boolean(res && res.ok && (await res.text()).includes(SUBDOMAIN_PROBE_TOKEN));
  } catch { live = false; }
  cache[sub] = live;
  try { sessionStorage.setItem(SUBDOMAIN_PROBE_KEY, JSON.stringify(cache)); } catch { /* private mode */ }
  return live;
};

// Nav links carry data-subdomain="<label>". They stay as fast in-app paths until
// that subdomain verifiably answers, then flip to the pretty subdomain URL —
// so the site can never link anyone to a subdomain that does not exist yet.
const applySubdomainLinks = () => {
  const host = window.location.hostname;
  if (!host.endsWith('azan.co.za')) return;
  const apex = host.replace(/^www\./, '');
  const bySub = {};
  document.querySelectorAll('[data-subdomain]').forEach((link) => { (bySub[link.dataset.subdomain] ||= []).push(link); });
  Object.keys(bySub).forEach(async (sub) => {
    if (await probeSubdomain(sub, apex)) bySub[sub].forEach((link) => link.setAttribute('href', `https://${sub}.${apex}/`));
  });
};

const normalizePath = (path) => path.replace(/\/{2,}/g, '/').replace(/\/+$/, '').toLowerCase() || '/';

const CRUMB_LABELS = { services: 'Services', catalogue: 'Catalogue', journal: 'Journal', dreams: 'Dreams', love: 'Love', prosperity: 'Prosperity', protection: 'Protection', ancestors: 'Ancestors', about: 'About AZAN', method: 'Method', practitioner: 'Practitioner', values: 'Values', community: 'Community', events: 'Events', stories: 'Stories', contact: 'Contact', divisions: 'Explore AZAN', guidance: 'Spiritual Guidance', culture: 'African Culture', learn: 'Learn & Discover', booking: 'Bookings', account: 'Account', admin: 'Admin', trust: 'Trust', resources: 'Resources', approach: 'Our Approach', accessibility: 'Accessibility', privacy: 'Privacy', terms: 'Terms', pricing: 'Pricing', faq: 'FAQ' };
const crumbLabel = (segment) => CRUMB_LABELS[segment] || segment.split('-').map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
const breadcrumbTrail = (path) => {
  if (!path || path === '/') return '';
  const segments = path.split('/').filter(Boolean);
  if (!segments.length) return '';
  const metaTitle = (((routeMeta[path] || {}).title) || '').replace(/^AZAN — /, '');
  const items = ['<li><a href="/">Home</a></li>'];
  let acc = '';
  segments.forEach((segment, index) => {
    acc += `/${segment}`;
    const isLast = index === segments.length - 1;
    const label = isLast && metaTitle ? metaTitle : crumbLabel(segment);
    items.push(isLast ? `<li><span aria-current="page">${escapeHtml(label)}</span></li>` : `<li><a href="${acc}">${escapeHtml(label)}</a></li>`);
  });
  return `<nav class="breadcrumbs" aria-label="Breadcrumb"><ol>${items.join('')}</ol></nav>`;
};

/* Picture zoom viewer (v1.17.3): every [data-zoom] picture gets a chip button
   and click-to-enlarge into a full-screen viewer (wheel / pinch / buttons /
   double-click zoom, drag pan, Esc closes). Capture-phase delegation runs
   before SPA navigation so chips inside linked cards zoom instead of
   navigating. Fully failure-isolated — must never break routing. */
function bindPictureZoom() {
  try {
    let lb = document.querySelector('.image-lightbox');
    if (!lb) {
      lb = document.createElement('dialog');
      lb.className = 'image-lightbox';
      lb.hidden = true;
      lb.setAttribute('aria-label', 'Picture viewer');
      lb.innerHTML = '<button type="button" class="lb-close" aria-label="Close picture viewer">✕</button>'
        + '<div class="lb-stage"><img class="lb-img" alt="" draggable="false" /></div>'
        + '<p class="lb-caption"></p>'
        + '<div class="lb-tools" role="group" aria-label="Zoom controls">'
        + '<button type="button" data-lb="out" aria-label="Zoom out">−</button>'
        + '<span class="lb-level" aria-live="polite">100%</span>'
        + '<button type="button" data-lb="in" aria-label="Zoom in">+</button>'
        + '<button type="button" data-lb="reset">Reset</button></div>'
        + '<p class="lb-hint">Scroll, pinch or double-click to zoom · drag to pan · Esc to close</p>';
      document.body.appendChild(lb);
    }
    const img = lb.querySelector('.lb-img');
    const caption = lb.querySelector('.lb-caption');
    const level = lb.querySelector('.lb-level');
    let scale = 1, tx = 0, ty = 0, opener = null;
    const apply = () => {
      img.style.transform = `translate(${tx}px, ${ty}px) scale(${scale})`;
      if (level) level.textContent = `${Math.round(scale * 100)}%`;
      img.classList.toggle('is-zoomed', scale > 1);
    };
    const clampPan = () => {
      const mx = Math.max(80, (img.clientWidth * (scale - 1)) / 2 + 60);
      const my = Math.max(80, (img.clientHeight * (scale - 1)) / 2 + 60);
      tx = Math.max(-mx, Math.min(mx, tx));
      ty = Math.max(-my, Math.min(my, ty));
    };
    const setScale = (next) => {
      scale = Math.max(1, Math.min(4, next));
      if (scale === 1) { tx = 0; ty = 0; }
      clampPan();
      apply();
    };
    const resolveUrl = (host) => {
      if (!host) return '';
      if (host.dataset && host.dataset.zoomSrc) return host.dataset.zoomSrc;
      try {
        const fromStyle = (el) => {
          const bg = window.getComputedStyle(el).backgroundImage || '';
          const hits = [...bg.matchAll(/url\(["']?([^"')]+)["']?\)/g)];
          return hits.length ? hits[hits.length - 1][1] : '';
        };
        let url = fromStyle(host);
        if (!url) {
          const inner = host.querySelector('[data-zoom-src], .entry-media, .guide-media, .feature-media, .catalog-media, .defined-media, .learn-media, .division-media, .related-media, .topic-image, .modal-image, .area-media, .gal-img');
          if (inner) url = (inner.dataset && inner.dataset.zoomSrc) || fromStyle(inner);
        }
        return url;
      } catch { return ''; }
    };
    const resolveLabel = (host) => {
      if (!host) return '';
      if (host.dataset && host.dataset.zoomLabel) return host.dataset.zoomLabel;
      const heading = host.querySelector('h1, h2, h3, h4, strong');
      return heading ? heading.textContent.trim() : '';
    };
    const openViewer = (src, label, from) => {
      if (!src) return;
      opener = from || null;
      img.src = src;
      img.alt = label || '';
      if (caption) caption.textContent = label || '';
      scale = 1; tx = 0; ty = 0;
      apply();
      lb.hidden = false;
      if (!lb.open) { try { lb.showModal(); } catch { lb.open = true; } }
      document.body.classList.add('lb-open');
      const closeBtn = lb.querySelector('.lb-close');
      try { closeBtn && closeBtn.focus(); } catch { /* noop */ }
    };
    const closeViewer = () => {
      if (lb.open) { try { lb.close(); } catch { lb.open = false; } }
      lb.hidden = true;
      document.body.classList.remove('lb-open');
      if (opener && typeof opener.focus === 'function') { try { opener.focus(); } catch { /* noop */ } }
      opener = null;
    };
    const enhanceChips = () => {
      document.querySelectorAll('[data-zoom]').forEach((host) => {
        let hasChip = false;
        host.childNodes.forEach((node) => { if (node.nodeType === 1 && node.classList && node.classList.contains('zoom-chip')) hasChip = true; });
        if (hasChip) return;
        const chip = document.createElement('button');
        chip.type = 'button';
        chip.className = 'zoom-chip';
        chip.textContent = '⤢';
        const label = resolveLabel(host);
        chip.setAttribute('aria-label', label ? `View larger picture: ${label}` : 'View larger picture');
        if (label) chip.dataset.zoomLabel = label;
        if (host.dataset && host.dataset.zoomSrc) chip.dataset.zoomSrc = host.dataset.zoomSrc;
        host.appendChild(chip);
      });
    };
    if (lb.dataset.bound === '1') { enhanceChips(); return; }
    lb.dataset.bound = '1';
    lb.querySelector('.lb-close').addEventListener('click', closeViewer);
    lb.addEventListener('click', (event) => {
      if (event.target === lb || (event.target.classList && event.target.classList.contains('lb-stage'))) closeViewer();
    });
    lb.addEventListener('close', () => { lb.hidden = true; document.body.classList.remove('lb-open'); });
    lb.addEventListener('cancel', () => { lb.hidden = true; document.body.classList.remove('lb-open'); });
    lb.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeViewer();
      else if (event.key === '+' || event.key === '=') setScale(scale + 0.25);
      else if (event.key === '-' || event.key === '_') setScale(scale - 0.25);
      else if (event.key === '0') setScale(1);
    });
    lb.querySelectorAll('[data-lb]').forEach((btn) => btn.addEventListener('click', () => {
      if (btn.dataset.lb === 'in') setScale(scale + 0.25);
      else if (btn.dataset.lb === 'out') setScale(scale - 0.25);
      else setScale(1);
    }));
    const stage = lb.querySelector('.lb-stage');
    stage.addEventListener('wheel', (event) => { event.preventDefault(); setScale(scale * Math.exp(-event.deltaY * 0.0012)); }, { passive: false });
    img.addEventListener('dblclick', () => setScale(scale > 1.05 ? 1 : 2.25));
    const pointers = new Map();
    let pinchDist = 0;
    const endPointer = (event) => {
      pointers.delete(event.pointerId);
      if (pointers.size < 2) pinchDist = 0;
      if (!pointers.size) img.classList.remove('dragging');
    };
    img.addEventListener('pointerdown', (event) => {
      pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
      try { img.setPointerCapture(event.pointerId); } catch { /* noop */ }
      if (pointers.size === 1) img.classList.add('dragging');
      if (pointers.size === 2) { const [a, b] = [...pointers.values()]; pinchDist = Math.hypot(a.x - b.x, a.y - b.y); }
    });
    img.addEventListener('pointermove', (event) => {
      if (!pointers.has(event.pointerId)) return;
      const prev = pointers.get(event.pointerId);
      pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
      if (pointers.size === 1) { tx += event.clientX - prev.x; ty += event.clientY - prev.y; clampPan(); apply(); }
      else if (pointers.size === 2) {
        const [a, b] = [...pointers.values()];
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (pinchDist > 0 && dist > 0) setScale(scale * (dist / pinchDist));
        pinchDist = dist;
      }
    });
    img.addEventListener('pointerup', endPointer);
    img.addEventListener('pointercancel', endPointer);
    document.addEventListener('click', (event) => {
      const target = event.target;
      if (!target || typeof target.closest !== 'function') return;
      const chip = target.closest('.zoom-chip');
      if (chip) {
        event.preventDefault();
        event.stopPropagation();
        const host = chip.closest('[data-zoom]');
        openViewer(chip.dataset.zoomSrc || resolveUrl(host), chip.dataset.zoomLabel || resolveLabel(host), chip);
        return;
      }
      if (lb.hidden === false) return;
      const host = target.closest('[data-zoom]');
      if (!host) return;
      const mediaHit = target === host
        || (typeof target.className === 'string' && /(media|image|img)/.test(target.className))
        || host.matches('.content-hero, .detail-hero, .dream-feature, .hero-card, .wisdom-banner, .dream-panel, .culture-image');
      if (mediaHit && !target.closest('a, button, input, select, textarea, label, summary')) {
        event.preventDefault();
        openViewer(resolveUrl(host), resolveLabel(host), host);
      }
    }, true);
    enhanceChips();
  } catch { /* picture zoom must never break routing */ }
}

const safeBind = (fn) => { try { fn(); } catch { /* a broken widget must never blank a page */ } };

const renderRoute = (path, push = false) => {
  const [rawPath, rawQuery] = path.split('?');
  let cleanPath = normalizePath(rawPath || '/');
  const aliasTarget = ROUTE_ALIASES[cleanPath];
  if (aliasTarget) {
    cleanPath = aliasTarget;
    window.history.replaceState({}, '', `${routeHref(cleanPath)}${rawQuery ? `?${rawQuery}` : ''}`);
  } else if (push) {
    window.history.pushState({}, '', `${routeHref(cleanPath)}${rawQuery ? `?${rawQuery}` : ''}`);
  }
  if (main) { main.innerHTML = routeContent(cleanPath); main.classList.remove('route-enter'); void main.offsetWidth; main.classList.add('route-enter'); const crumbs = breadcrumbTrail(cleanPath); if (crumbs) main.insertAdjacentHTML('afterbegin', crumbs); }
  const metadata = routeMeta[cleanPath] || { title: 'AZAN — Page not found', description: 'The page you requested could not be found.' };
  document.title = metadata.title;
  document.querySelector('meta[name="description"]')?.setAttribute('content', metadata.description);
  const canonicalParts = window.location.hostname.split('.');
  const canonicalHost = canonicalParts.length > 2 && window.location.hostname.endsWith('azan.co.za') ? `www.${canonicalParts.slice(1).join('.')}` : window.location.hostname;
  document.querySelector('link[rel="canonical"]')?.setAttribute('href', `${window.location.protocol}//${canonicalHost}${window.location.pathname}`);
  normalizeInternalLinks();
  setActiveNav(cleanPath);
  [bindInquiryForms, bindHeroForm, bindLibrarySearch, bindCatalogFilter, bindPathFinder, bindDreamJournal, bindBookingForm, bindCultureSearch, bindAccountTools, bindExpandedLibrary, bindSupabaseAccount, bindAccountDashboard, bindAdminDashboard, bindSupportForm, bindPractitionerDirectory, bindBookingPractitioners, bindLearningLibrary, bindSupabaseGuides, bindPractitionerLive, bindFavourites, bindTilt, bindHeroParallax, bindPictureZoom, prepareMotionTargets].forEach(safeBind);
  window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  const heading = main?.querySelector('h1');
  if (heading) { heading.setAttribute('tabindex', '-1'); try { heading.focus({ preventScroll: true }); } catch { /* heading not focusable here */ } }
  if (announcer) announcer.textContent = metadata.title;
  applySubdomainLinks();
  closeMenu();
};

document.addEventListener('click', (event) => {
  if (!event.target || typeof event.target.closest !== 'function') return;
  const closeLink = event.target.closest('[data-close-modal-link]');
  if (closeLink) closeModal();
  const favouriteTrigger = event.target.closest('[data-favourite]');
  if (favouriteTrigger) { event.preventDefault(); toggleFavourite(favouriteTrigger.dataset.favourite); return; }
  const guideTrigger = event.target.closest('[data-guide-popout]');
  if (guideTrigger) { event.preventDefault(); const guide = supabaseGuides.find((item) => item.slug === guideTrigger.dataset.guidePopout); if (guide) openGuideModal(guide); return; }
  const catalogTrigger = event.target.closest('[data-catalog-popout]');
  if (catalogTrigger) { event.preventDefault(); const found = definedServices.find((item) => item.id === catalogTrigger.dataset.catalogPopout); if (found) openPathwayModal(definedToPathway(found)); return; }
  const expandedTrigger = event.target.closest('[data-expanded-popout]');
  if (expandedTrigger) { event.preventDefault(); const foundExpanded = expandedServices.find((item) => item.slug === expandedTrigger.dataset.expandedPopout); if (foundExpanded) openPathwayModal(foundExpanded); return; }
  const serviceTrigger = event.target.closest('[data-service-popout]');
  if (serviceTrigger) { event.preventDefault(); openModal(serviceTrigger.dataset.servicePopout); return; }
  const link = event.target.closest('a');
  if (!link || link.target === '_blank' || link.origin !== window.location.origin) return;
  if (link.hash && stripBase(link.pathname) === stripBase(window.location.pathname)) return;
  if (link.dataset.subdomain && subdomainLabel() === link.dataset.subdomain && SUBDOMAIN_ROUTES[link.dataset.subdomain]) { try { event.preventDefault(); renderRoute(SUBDOMAIN_ROUTES[link.dataset.subdomain]); } catch { window.location.href = SUBDOMAIN_ROUTES[link.dataset.subdomain]; } return; }
  const path = stripBase(link.pathname);
  if (!path.startsWith('/')) return;
  try { event.preventDefault(); renderRoute(path + link.search, true); } catch { window.location.href = path + link.search; }
});

modalClose?.addEventListener('click', closeModal);
modal?.addEventListener('click', (event) => { if (event.target === modal) closeModal(); });
const canonicalizeBrowserPath = () => {
  const cleanPath = normalizePath(stripBase(window.location.pathname));
  const canonicalPath = routeHref(cleanPath);
  if (window.location.pathname !== canonicalPath) window.history.replaceState({}, '', `${canonicalPath}${window.location.search}${window.location.hash}`);
  return cleanPath;
};
window.addEventListener('popstate', () => renderRoute(canonicalizeBrowserPath()));

const bindHeroForm = () => document.querySelector('[data-hero-form]')?.addEventListener('submit', (event) => {
  event.preventDefault();
  const heroForm = event.currentTarget;
  const question = String(new FormData(heroForm).get('question') || '').trim();
  const text = question ? `Hello AZAN, I have a question about ${question}. Please let me know how to begin.` : 'Hello AZAN, I would like to begin a guidance conversation.';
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

[bindInquiryForms, bindHeroForm, bindCatalogFilter, bindPathFinder, bindDreamJournal, bindBookingForm, bindCultureSearch, bindAccountTools, bindExpandedLibrary, bindSupabaseAccount, bindAccountDashboard, bindAdminDashboard, bindSupportForm, bindPractitionerDirectory, bindBookingPractitioners, bindLearningLibrary, bindSupabaseGuides, bindPractitionerLive, bindFavourites, bindTilt, bindHeroParallax, bindPictureZoom, normalizeInternalLinks, bindLibrarySearch, prepareMotionTargets].forEach(safeBind);
const initialPath = canonicalizeBrowserPath();
if (initialPath !== '/') renderRoute(initialPath);
else if (subdomainRouteForHost()) renderRoute(subdomainRouteForHost());
applySubdomainLinks();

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

let expandedServices = EXPANDED_PROBLEMS.flatMap((problem) => EXPANDED_FORMATS.map((format) => ({
  slug: `${problem.slug}-${format.slug}`,
  title: `${problem.title} — ${format.label}`,
  division: problem.division,
  category: problem.category,
  image: problem.image,
  problem: problem.title,
  format: format.label,
  summary: `Reflective pathway for ${problem.title.toLowerCase()}: a calm, culturally respectful conversation and practical next steps.`,
  audience: `For people facing ${problem.title.toLowerCase()} who want ${format.label.toLowerCase()} with care and clear boundaries.`,
  includes: [`A respectful session focused on ${problem.title.toLowerCase()}`, 'Culturally grounded reflection prompts and a home practice you choose', 'A grounded next step agreed with you — no outcome is guaranteed'],
  duration: 'Confirmed on enquiry'
}))).concat(expandedExtras);

const TOTAL_PATHWAYS = serviceCatalog.length + expandedServices.length;

const expandedCard = (entry) => `<article class="expanded-card"><button type="button" class="expanded-media" data-expanded-popout="${entry.slug}" style="background-image:url('${assets[entry.image] || assets.ancestors}')" aria-label="Open pop-out details for ${entry.title}"><span>${entry.format}</span></button><div class="expanded-body"><p class="eyebrow">${entry.division.toUpperCase()}</p><h3>${entry.title}</h3><p>${entry.summary}</p><div class="expanded-actions"><button class="text-button" type="button" data-expanded-popout="${entry.slug}">Pop-out details <span aria-hidden="true">＋</span></button><button class="text-button fav-button" type="button" data-favourite="${entry.slug}" aria-pressed="false">Save</button><a class="text-button" href="/booking?service=${entry.slug}">Book <span aria-hidden="true">→</span></a></div></div></article>`;

const bookingServiceOptions = () => `<optgroup label="Signature services">${serviceCatalog.map((service) => `<option value="${service.id}">${service.title}</option>`).join('')}</optgroup>${[...new Set(expandedServices.map((entry) => entry.division))].map((division) => `<optgroup label="${division}">${expandedServices.filter((entry) => entry.division === division).map((entry) => `<option value="${entry.slug}">${entry.title}</option>`).join('')}</optgroup>`).join('')}<option value="other">Not sure — help me choose</option>`;

const coreToPathway = (service) => ({
  slug: service.id, title: service.title, division: service.planDivision || service.division, category: service.category,
  image: service.image, problem: service.title, format: 'Signature service', summary: service.summary,
  audience: service.audience, includes: service.includes, duration: service.duration
});

const openPathwayModal = (entry) => {
  if (!modal || !modalContent || !entry) return;
  modalTrigger = document.activeElement;
  modalContent.innerHTML = `<div class="modal-image" style="background-image:url('${assets[entry.image] || assets.ancestors}')"></div><div class="modal-copy"><p class="eyebrow">${entry.division.toUpperCase()}</p><h2 id="service-modal-title">${entry.title}</h2><div class="modal-tags"><span>${entry.problem}</span><span>${entry.format}</span></div><p>${entry.summary}</p><h3>Who this is for</h3><p>${entry.audience}</p><h3>What the session includes</h3><ul>${entry.includes.map((item) => `<li>${item}</li>`).join('')}</ul><div class="pathway-facts"><div><span>Duration</span><strong>${entry.duration}</strong></div><div><span>Price</span><strong>Confirmed before booking — no payment on this website yet</strong></div><div><span>Practitioner</span><strong>Assigned & verified before confirmation</strong></div><div><span>Delivery</span><strong>Online or in-person, confirmed on enquiry</strong></div></div><p class="form-notice">Reflective guidance only: no fixed predictions, no guaranteed outcomes, and never a replacement for medical, mental-health or legal care. Cancellation terms are agreed with you in writing before any payment.</p><div class="service-actions"><button class="outline-button fav-button" type="button" data-favourite="${entry.slug}" aria-pressed="false">Save pathway</button><a class="gold-button inline-button" href="/booking?service=${entry.slug}" data-close-modal-link>Book this pathway <span aria-hidden="true">↗</span></a><a class="outline-button" href="${whatsappEnquiry(`Hello Ancestral Path, I would like to enquire about ${entry.title}. Please let me know how to begin.`)}" target="_blank" rel="noreferrer">Enquire on WhatsApp ↗</a></div></div>`;
  updateFavouritesButtons();
  if (!modal.open) modal.showModal();
  window.requestAnimationFrame(() => modal.classList.add('is-entering'));
  modal.querySelector('.modal-close')?.focus();
};

const openGuideModal = (guide) => {
  if (!modal || !modalContent || !guide) return;
  modalTrigger = document.activeElement;
  const steps = Array.isArray(guide.steps) ? guide.steps : [];
  const prompts = Array.isArray(guide.prompts) ? guide.prompts : [];
  modalContent.innerHTML = `<div class="modal-image" style="background-image:url('${assets[guide.image_key] || assets.gathering}')"></div><div class="modal-copy"><p class="eyebrow">${guide.kind === 'practice' ? 'CULTURAL PRACTICE' : 'FAMILY PROBLEM GUIDE'} · ${escapeHtml(guide.division)}</p><h2 id="service-modal-title">${escapeHtml(guide.title)}</h2><p>${escapeHtml(guide.summary)}</p>${steps.length ? `<h3>Steps</h3><ol>${steps.map((step) => `<li>${escapeHtml(step)}</li>`).join('')}</ol>` : ''}${prompts.length ? `<h3>Reflect on</h3><ul>${prompts.map((prompt) => `<li>${escapeHtml(prompt)}</li>`).join('')}</ul>` : ''}${guide.cultural_context ? `<p>${escapeHtml(guide.cultural_context)}</p>` : ''}<p class="form-notice">${guide.sensitivity === 'context-required' ? 'Adapt this guide with your family elders and your own traditions.' : 'A reflective guide — adapt with your family elders and your own traditions.'}</p><div class="service-actions"><a class="gold-button inline-button" href="/booking" data-close-modal-link>Book a related conversation <span aria-hidden="true">↗</span></a><a class="outline-button" href="/culture" data-close-modal-link>Back to Culture Library <span aria-hidden="true">→</span></a></div></div>`;
  if (!modal.open) modal.showModal();
  window.requestAnimationFrame(() => modal.classList.add('is-entering'));
  modal.querySelector('.modal-close')?.focus();
};

const serviceCatalogCard = (service) => `<article class="catalog-card" data-catalog-card data-category="${service.category}"><span class="catalog-media" aria-hidden="true" style="background-image:url('${assets[service.image] || assets.ancestors}');background-position:${service.pos || '50% 50%'}"></span><div class="catalog-icon" aria-hidden="true">${service.icon}</div><div><p class="eyebrow">${(service.division || service.category).toUpperCase()}</p><h3>${service.title}</h3><p>${service.summary}</p><a class="text-button" href="/services/catalogue/${service.id}">View service page <span aria-hidden="true">→</span></a><button class="text-button" type="button" data-catalog-popout="${service.id}">Quick view <span aria-hidden="true">＋</span></button><button class="text-button fav-button" type="button" data-favourite="${service.id}" aria-pressed="false">Save</button><a class="text-button" href="https://wa.me/27732552543?text=${encodeURIComponent('Hello Ancestral Path, I would like to enquire about ' + service.title + '.')}" target="_blank" rel="noreferrer">Enquire ↗</a></div></article>`;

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
  '/services/ancestors': { title: 'Ancestral Path — Ancestral Connection', description: 'A respectful conversation about family memory, lineage, belonging, grief, and present-day choices.' },
  '/divisions': { title: 'Ancestral Path — Six Divisions', description: 'Explore the six Azan platform divisions: heritage, ancestral reflection, spiritual guidance, relationships, purpose, and learning.' },
  '/culture': { title: 'Ancestral Path — African Cultural Knowledge Library', description: 'A searchable research structure for African cultures by region and people. Entries publish only when sourced and culturally reviewed.' },
  '/learn': { title: 'Ancestral Path — Learning', description: 'Learning paths, courses in development, workshops, interviews, articles and materials for heritage and personal reflection.' },
  '/practitioners': { title: 'Ancestral Path — Practitioners', description: 'How Azan verifies practitioners before any profile, qualification or service assignment is published.' },
  '/booking': { title: 'Ancestral Path — Booking Enquiry', description: 'Start a booking enquiry: choose a service, practitioner preference, delivery, date and time zone. Nothing is charged until details are agreed.' },
  '/account': { title: 'Ancestral Path — Your Private Space', description: 'Your private journal, enquiry history, consent preferences and settings on this device. No password and no payment are taken here.' },
  '/trust': { title: 'Ancestral Path — Trust, Safety & Representation', description: 'How Azan protects visitors: verified practitioners, permission for cultural material, no fear-based selling, POPIA-aware privacy.' },
  '/admin': { title: 'Ancestral Path — Operations Overview', description: 'How Azan content, services, enquiries and deploys are managed: GitHub pull requests, tests, then deployment after merge.' }
};
contentPages.forEach((page) => { routeMeta[page.path] = { title: `Ancestral Path — ${page.title}`, description: page.intro }; });
serviceCatalog.forEach((service) => { routeMeta[`/services/catalogue/${service.id}`] = { title: `Ancestral Path — ${service.title}`, description: service.summary }; });

const serviceCard = (key, service) => `
  <article class="route-service-card">
    <div class="route-service-image" style="background-image:url('${service.image}')"></div>
    <div class="route-service-body"><p class="eyebrow">${service.eyebrow}</p><h3>${service.title}</h3><p>${service.short}</p><div class="service-actions"><a class="text-button" href="/services/${key}">Full service page <span aria-hidden="true">↗</span></a><button class="text-button" type="button" data-service-popout="${key}">Quick view <span aria-hidden="true">＋</span></button></div></div>
  </article>`;

const detailPage = (key) => {
  const service = services[key];
  const catalogueByKey = { dreams: 'dreams', love: 'love-clarity', protection: 'protection-grounding', prosperity: 'business-growth', ancestors: 'ancestral-connection' };
  const cat = serviceCatalog.find((item) => item.id === catalogueByKey[key]);
  return `<section class="route-page service-detail-page">
    <div class="detail-hero" style="background-image:linear-gradient(90deg, rgba(8,9,9,.95), rgba(8,9,9,.52) 55%, rgba(8,9,9,.1)), url('${service.image}')">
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
  const faqs = [
    { q: service.faqQ, a: service.faqA },
    { q: 'How much does this session cost?', a: 'The price is confirmed with you before any booking or payment. No payment is taken on this website yet, and you will never be charged without agreeing the price first.' },
    { q: 'Who will I speak with, and how will the session happen?', a: 'A verified practitioner is assigned and the delivery mode — online or in-person — is confirmed with you during your enquiry. Practitioner profiles publish only after verification.' },
    { q: 'What are the booking and cancellation terms?', a: 'Send a booking enquiry first — nothing is booked or charged until availability, price, practitioner, delivery and terms are agreed with you in writing. If plans change, tell us on WhatsApp as early as you can so the time can be offered to someone else.' },
    { q: 'What are the boundaries of this service?', a: 'This is reflective guidance only: no fixed predictions, no guaranteed outcomes, never a promise to control another person, and never a replacement for medical, mental-health or legal care.' }
  ];
  const facts = [
    ['Duration', service.duration],
    ['Price', `${service.price} — confirmed with you before booking. No payment is taken on this website yet.`],
    ['Practitioner responsible', service.practitioner],
    ['Delivery', `${service.delivery} — online or in-person options are confirmed during your enquiry.`],
    ['Booking & cancellation', `${service.booking}. No booking is confirmed and nothing is charged until the details are agreed with you.`],
    ['Platform division', service.planDivision || service.division]
  ];
  return `<section class="route-page service-detail-page">
    <div class="detail-hero" style="background-image:linear-gradient(90deg, rgba(8,9,9,.95), rgba(8,9,9,.52) 55%, rgba(8,9,9,.1)), url('${image}')">
      <div class="detail-hero-copy"><a class="back-link" href="/guidance">← All guidance</a><p class="eyebrow">${(service.planDivision || service.division).toUpperCase()}</p><h1>${service.title}</h1><p>${service.summary}</p><a class="gold-button inline-button" href="/booking?service=${service.id}">Start a booking enquiry <span>↗</span></a></div>
    </div>
    <div class="detail-layout"><div class="detail-main">
      <p class="eyebrow">WHO THIS IS FOR</p><h2>${service.audience}</h2>
      <p class="eyebrow">WHAT THE SESSION INCLUDES</p><h2>A considered conversation, shaped around your question.</h2>
      <div class="detail-notes">${service.includes.map((item, index) => `<div class="detail-note"><span>0${index + 1}</span><p>${item}</p></div>`).join('')}</div>
      <p class="eyebrow">FREQUENTLY ASKED QUESTIONS</p><h2>Clear answers before you begin.</h2>
      <div class="faq-list">${faqs.map((faq) => `<details><summary>${faq.q}<span>＋</span></summary><p>${faq.a}</p></details>`).join('')}</div>
      <div class="trust-note"><p class="eyebrow">CONSENT & BOUNDARIES</p><h2>You stay in charge of your story.</h2><p>Share only what feels comfortable. You may pause or stop at any time. Reflective guidance does not replace professional care, and no outcome is ever guaranteed.</p></div>
    </div><aside class="detail-aside"><span class="aside-label">Session facts</span>${facts.map(([label, value]) => `<span class="aside-label">${label}</span><strong>${value}</strong><span class="aside-rule"></span>`).join('')}<span class="aside-label">Held with care</span><p>Private, respectful, and grounded in your lived experience. You decide what you are ready to share.</p><a class="outline-button" href="/booking?service=${service.id}">Start a booking enquiry <span>→</span></a><a class="text-button" href="${whatsappEnquiry(`Hello Ancestral Path, I would like to enquire about ${service.title}. Please let me know how to begin.`)}" target="_blank" rel="noreferrer">Enquire on WhatsApp ↗</a><a class="text-button" href="/practitioners">How practitioners are verified <span>→</span></a></aside></div>
  </section>`;
};

const platformDivisions = [
  { name: 'African Heritage & Culture', blurb: 'Cultural education, traditions, storytelling, heritage preservation and community knowledge.', href: '/culture', status: 'Culture Library — research structure live', imageKey: 'gathering' },
  { name: 'Ancestral Heritage & Reflection', blurb: 'Family heritage exploration, remembrance, ancestral history and reflective guidance.', href: '/services/catalogue/ancestral-connection', status: 'Service live in catalogue', imageKey: 'lineage' },
  { name: 'Spiritual Reflection & Personal Guidance', blurb: 'Dream interpretation, personal reflection, life direction and spiritual confidence.', href: '/guidance', status: 'Services live in catalogue', imageKey: 'dreamsnight' },
  { name: 'Relationships & Family', blurb: 'Love, marriage, family relationships, conflict resolution and household peace.', href: '/guidance', status: 'Services live in catalogue', imageKey: 'marriage' },
  { name: 'Purpose & Personal Development', blurb: 'Business reflection, opportunity planning, confidence, personal growth and life transitions.', href: '/guidance', status: 'Services live in catalogue', imageKey: 'business' },
  { name: 'African Learning & Community', blurb: 'Workshops, cultural courses, educational resources, interviews and community programmes.', href: '/learn', status: 'Learning hub live — courses in development', imageKey: 'community' }
];

const divisionsPage = () => `<section class="route-page editorial-route">
  <div class="route-intro"><a class="back-link" href="/">← Home</a><p class="eyebrow">THE AZAN PLATFORM</p><h1>Six divisions.<br /><em>One trusted home.</em></h1><p>Azan is growing from a guidance website into an African cultural, ancestral, heritage and personal-guidance platform. These are the six divisions that organise everything — services, culture, learning and community. They are proposed divisions, not claims that every service is already offered.</p></div>
  <div class="division-grid">${platformDivisions.map((item, index) => { const count = serviceCatalog.filter((service) => service.planDivision === item.name).length; return `<a class="division-card" href="${item.href}"><span class="division-media" aria-hidden="true" style="background-image:url('${assets[item.imageKey] || assets.ancestors}')"></span><span class="division-body"><small>DIVISION 0${index + 1} · ${item.status.toUpperCase()}</small><strong>${item.name}</strong><p>${item.blurb}</p><small>${count ? `${count} catalogue ${count === 1 ? 'pathway' : 'pathways'} · ` : ''}Explore <span aria-hidden="true">→</span></small></span></a>`; }).join('')}</div>
  <div class="route-callout"><p class="eyebrow">HOW AZAN GROWS</p><h2>Accuracy first, then expansion.</h2><p>Azan launches with Southern African cultures first, then East Africa, then expands across the continent through verified research and community participation — never by claiming all traditions are the same.</p><a class="outline-button" href="/culture">See the Culture Library plan <span>→</span></a></div>
</section>`;

const cultureAreas = [
  { region: 'Southern Africa', phase: 'Launch first', peoples: ['Zulu', 'Xhosa', 'Sotho', 'Tswana', 'Venda', 'Tsonga', 'Swati', 'Ndebele'] },
  { region: 'East Africa', phase: 'Second', peoples: ['Baganda', 'Banyankole', 'Basoga', 'Kikuyu', 'Luo', 'Maasai', 'Oromo', 'Somali'] },
  { region: 'West Africa', phase: 'Expansion', peoples: ['Yoruba', 'Igbo', 'Akan', 'Ewe', 'Wolof', 'Mandinka'] },
  { region: 'Central Africa', phase: 'Expansion', peoples: ['Kongo', 'Luba', 'Mongo', 'Fang', 'Chokwe'] },
  { region: 'North Africa', phase: 'Expansion', peoples: ['Amazigh', 'Egyptian', 'Nubian', 'Tuareg'] }
];

const culturePage = () => `<section class="route-page editorial-route">
  <div class="route-intro"><a class="back-link" href="/divisions">← Six divisions</a><p class="eyebrow">AFRICAN CULTURAL KNOWLEDGE LIBRARY</p><h1>Knowledge with<br /><em>sources attached.</em></h1><p>A searchable library organised by region, people, language and cultural subject — built so nothing is published without sources, a named contributor or cultural reviewer, and a review date.</p></div>
  <div class="trust-note"><p class="eyebrow">HONEST STATUS</p><h2>No cultural entries are published yet.</h2><p>Below are research areas only. Listing a people or region is never a claim that communities share the same beliefs or practices. An entry publishes only when it has references, a contributor and cultural reviewer, a review date and corrections history — and sacred or restricted knowledge stays private.</p></div>
  <div class="library-tools"><label for="culture-search">Search regions and peoples</label><input id="culture-search" data-culture-search type="search" placeholder="Try Zulu, East Africa, Maasai..." aria-describedby="culture-results" /><p id="culture-results" class="library-results" data-culture-count role="status" aria-live="polite"></p></div>
  <div class="culture-subjects" aria-label="Research subjects"><span>Storytelling</span><span>Family heritage</span><span>Language</span><span>Home & daily life</span><span>Reflection practices</span><span>Community knowledge</span></div>
  <div class="culture-grid">${cultureAreas.map((area) => `<article class="culture-card" data-culture-card data-search="${`${area.region} ${area.phase} ${area.peoples.join(' ')} storytelling family heritage language home daily life reflection practices community knowledge`.toLowerCase()}"><p class="eyebrow">${area.phase.toUpperCase()}</p><h2>${area.region}</h2><p>Research area — no entries published yet. Entries publish only with sources and a named cultural reviewer.</p><div class="people-chips">${area.peoples.map((people) => `<span>${people}</span>`).join('')}</div><small>Research subjects: storytelling · family heritage · language · home & daily life · reflection practices · community knowledge. Entry languages are recorded from the community language name, per entry.</small><small>Every future entry will show: community · country & region · original language & alternative names · history · sources · contributor / reviewer · date reviewed · corrections history.</small></article>`).join('')}</div>
  <div class="culture-empty" data-culture-empty hidden>No research areas match that search. Try a region or people name.</div>
  <div class="route-intro" style="margin-top:2.5rem"><p class="eyebrow">PRACTICE & PROBLEM GUIDES</p><h2>Guides for real<br /><em>family questions.</em></h2><p>24 cultural practices and 24 everyday problems — reflective guides to adapt with your family elders and your own traditions, loaded live from the Azan Supabase library.</p></div>
  <div class="culture-grid" data-guides-grid><article class="culture-card"><h2>Loading guides…</h2><p>The practice and problem library is read from Supabase. The research areas above show the launch plan meanwhile.</p></article></div>
  <div class="route-callout warm-callout"><p class="eyebrow">COMMUNITY KNOWLEDGE</p><h2>Permission comes before publishing.</h2><p>Community-owned material publishes only with permission. If you are a cultural contributor or reviewer for Southern or East African communities, start a conversation with us on WhatsApp.</p><a class="gold-button inline-button" href="${whatsappEnquiry('Hello Ancestral Path, I would like to talk about contributing to or reviewing content for the African Cultural Knowledge Library.')}" target="_blank" rel="noreferrer">Talk about contributing ↗</a></div>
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
  <div class="learn-grid">${learningPaths.map((path, index) => `<article class="learn-card"><span class="learn-media" aria-hidden="true" style="background-image:url('${assets[path.imageKey] || assets.ancestors}')"></span><div><p class="eyebrow">PATH 0${index + 1} · ${path.meta.toUpperCase()}</p><h2>${path.title}</h2><p>${path.audience}</p><a class="text-button" href="${path.href}">Begin this path <span aria-hidden="true">→</span></a></div></article>`).join('')}</div>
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
  </div></div><aside class="detail-aside"><span class="aside-label">Current status</span><strong>Verification in progress</strong><p data-practitioner-live>Checking live practitioner records…</p><span class="aside-rule"></span><p>No individual profiles are published yet. When you enquire, a suitable practitioner is matched privately and confirmed with you before anything is booked.</p><a class="outline-button" href="/booking">Make a booking enquiry <span>→</span></a><a class="text-button" href="/trust">Read our trust standards <span>→</span></a></aside></div>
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
    <div class="select-wrap"><select id="booking-practitioner" name="practitioner"><option>No preference — please assign the best fit</option><option>I have a preference to discuss</option></select><span aria-hidden="true">⌄</span></div>
    <label for="booking-delivery">Delivery preference</label>
    <div class="select-wrap"><select id="booking-delivery" name="delivery"><option>Please confirm options with me</option><option>Online</option><option>In-person</option><option>Either works</option></select><span aria-hidden="true">⌄</span></div>
    <label for="booking-date">Preferred date <small>(optional)</small></label>
    <input id="booking-date" name="date" type="date" />
    <label for="booking-time">Preferred time</label>
    <div class="select-wrap"><select id="booking-time" name="time"><option>No preference</option><option>Morning</option><option>Afternoon</option><option>Evening</option><option>Weekend</option></select><span aria-hidden="true">⌄</span></div>
    <label for="booking-timezone">Time zone</label>
    <div class="select-wrap"><select id="booking-timezone" name="timezone"><option>Africa/Johannesburg (SAST)</option><option>Other — I will tell you</option></select><span aria-hidden="true">⌄</span></div>
    <label for="booking-name">Your name <small>(optional)</small></label>
    <input id="booking-name" name="name" type="text" autocomplete="name" placeholder="So we can greet you properly..." />
    <label for="booking-message">A little about your question <small>(optional)</small></label>
    <textarea id="booking-message" name="message" rows="4" placeholder="Share only what feels comfortable..."></textarea>
    <label class="consent-check"><input type="checkbox" name="consent" required /> I understand this is a booking enquiry — not a confirmed booking — and that reflective guidance guarantees no outcome.</label>
    <button class="gold-button" type="submit"><span>Prepare my booking enquiry on WhatsApp</span><span aria-hidden="true">↗</span></button>
    <p class="form-notice">Nothing is confirmed or charged until availability, practitioner, delivery, price and cancellation terms are agreed with you. Please do not send medical records, passwords, or information you would not want processed by Meta.</p>
    <p class="form-status" data-form-status role="status" aria-live="polite"></p>
  </form>
  <aside class="campaign-panel booking-aside"><div class="campaign-visual" aria-hidden="true"><span>ANCESTRAL<br />PATH</span><b>✣</b><small>ROOTS · SPIRIT · FUTURE</small></div><div><p class="eyebrow">WHAT HAPPENS NEXT</p><h2>Confirmed in writing, before payment.</h2><p>We reply on WhatsApp to confirm fit, practitioner, delivery, price and terms. Only then is a session booked, with a confirmation and session instructions. Reminders and rescheduling happen on the same private thread.</p><p class="eyebrow">CANCELLATION</p><p>If plans change, tell us as early as you can on WhatsApp. Any fee or refund term is agreed with you in writing before payment — never invented afterwards.</p><a class="text-button" href="/terms">Read the full terms <span>→</span></a></div></aside></div>
</section>`;

const accountPage = () => `<section class="route-page editorial-route" data-account-tools>
  <div class="route-intro"><a class="back-link" href="/">← Home</a><p class="eyebrow">YOUR PRIVATE SPACE</p><h1>Your space,<br /><em>on this device.</em></h1><p>Your private journal, enquiry history and preferences are kept in this browser on this device — and, if you choose, synced to your own secure Supabase account below. No one else can see your cloud journal or bookings (Row Level Security).</p></div>
  <div class="account-grid">
    <article class="account-panel" data-supabase-account><p class="eyebrow">SECURE CLOUD ACCOUNT · SUPABASE</p><h2>Your private cloud space</h2><p data-auth-state>Loading your account…</p><form class="auth-form" data-auth-form hidden><label for="auth-email">Email</label><input id="auth-email" name="email" type="email" autocomplete="email" required /><label for="auth-password">Password</label><input id="auth-password" name="password" type="password" autocomplete="current-password" required minlength="6" /><div class="account-actions"><button class="gold-button" type="button" data-auth-action="signup"><span>Create account</span></button><button class="outline-button" type="button" data-auth-action="signin"><span>Sign in</span></button></div></form><div class="account-actions"><button class="outline-button" type="button" data-auth-signout hidden>Sign out</button><button class="text-button" type="button" data-cloud-sync>Sync my journal to cloud</button><button class="text-button" type="button" data-cloud-load>Load my cloud journal</button><button class="text-button" type="button" data-cloud-bookings-btn>Load my cloud bookings</button></div><ul class="account-list" data-cloud-journal></ul><ul class="account-list" data-cloud-bookings></ul><p class="form-status" data-auth-status role="status" aria-live="polite"></p><p>Protected by Row Level Security: your journal and bookings are visible only to your signed-in account. Without signing in, everything stays on this device.</p></article>
    <article class="account-panel"><p class="eyebrow">PRIVATE JOURNAL</p><h2>Dream journal</h2><p data-account-dream-count>No dreams saved yet.</p><p>Write, export or delete your journal. Nothing is sent anywhere unless you choose to share it.</p><div class="account-actions"><a class="gold-button inline-button" href="/dreams">Open journal <span>↗</span></a><button class="outline-button" type="button" data-account-export>Export my journal</button><button class="text-button" type="button" data-account-clear-dreams>Delete journal on this device</button></div></article>
    <article class="account-panel"><p class="eyebrow">ENQUIRY HISTORY</p><h2>Booking enquiries you prepared</h2><ul class="account-list" data-account-enquiries><li class="account-empty">No enquiries prepared on this device yet.</li></ul><p>These are enquiries you prepared here — a booking exists only once Azan confirms it with you on WhatsApp.</p><div class="account-actions"><a class="outline-button" href="/booking">Start a booking enquiry <span>→</span></a><button class="text-button" type="button" data-account-clear-enquiries>Clear this history</button></div></article>
    <article class="account-panel"><p class="eyebrow">CONSENT & PREFERENCES</p><h2>Your boundaries, remembered here</h2><label class="consent-check"><input type="checkbox" data-account-consent /> I understand Azan offers reflective guidance with no guaranteed outcomes, and I will share only what I choose.</label><p>Saved only on this device. Read the <a href="/privacy">privacy note</a> and <a href="/terms">terms</a>.</p></article>
    <article class="account-panel"><p class="eyebrow">RECEIPTS & PAYMENTS</p><h2>Nothing to charge — yet</h2><p>No payments are taken on this website, so there are no receipts here. When secure payments launch, prices, refund terms and receipts will be confirmed before you pay and kept in your account.</p></article>
    <article class="account-panel"><p class="eyebrow">SETTINGS</p><h2>Device settings</h2><p>Theme follows your phone automatically. You can return to that any time, and your journal stays private either way.</p><div class="account-actions"><button class="outline-button" type="button" data-account-theme>Follow my device theme</button><a class="text-button" href="/accessibility">Accessibility <span>→</span></a></div></article>
    <article class="account-panel"><p class="eyebrow">SAVED PATHWAYS</p><h2>Your favourites</h2><ul class="account-list" data-account-favourites><li class="account-empty">No saved pathways yet — tap Save on any pathway card.</li></ul><p>Saved on this device, and synced to your cloud account when you sign in.</p></article>
    <article class="account-panel"><p class="eyebrow">SESSION HISTORY</p><h2>Conversations</h2><p>Confirmed sessions are arranged privately on WhatsApp today. The account platform will keep your booking history, reminders and session notes in one secure place.</p><a class="text-button" href="/booking">Prepare an enquiry <span>→</span></a></article>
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
  <div class="route-callout"><p class="eyebrow">CORRECTIONS & CONCERNS</p><h2>If something is wrong, tell us.</h2><p>Spotted an error, a cultural concern, or a privacy issue? Message us on WhatsApp and it will be reviewed and corrected openly.</p><a class="gold-button inline-button" href="${whatsappEnquiry('Hello Ancestral Path, I would like to raise a correction or concern about something on the website.')}" target="_blank" rel="noreferrer">Raise a correction ↗</a><a class="outline-button" href="/privacy">Privacy note <span>→</span></a><a class="outline-button" href="/terms">Terms <span>→</span></a></div>
</section>`;
};

const adminPage = () => `<section class="route-page editorial-route">
  <div class="route-intro"><a class="back-link" href="/">← Home</a><p class="eyebrow">OPERATIONS OVERVIEW</p><h1>How Azan<br /><em>is managed.</em></h1><p>A transparent look at the machinery: content is edited in GitHub, every pull request is tested automatically, and production deploys only after a green merge. No visitor data is collected by this page.</p></div>
  <div class="admin-stats">
    <div><strong>${serviceCatalog.length}</strong><span>catalogue services</span></div>
    <div><strong>${cultureAreas.reduce((total, area) => total + area.peoples.length, 0)}</strong><span>culture research areas</span></div>
    <div><strong>${Object.keys(routeMeta).length}</strong><span>live routes</span></div>
    <div><strong>14</strong><span>service pictures validated</span></div>
  </div>
  <div class="three-column-notes">
    <div><span>01</span><h3>Content & services</h3><p>Services, pages and pictures are edited in the repository and checked by automated validation (content, pictures, catalogue fields, culture governance).</p></div>
    <div><span>02</span><h3>Pull request → tests</h3><p>Every change is built on a pull request. All test workflows must pass — routes, links, bundles, security scans — before anyone merges.</p></div>
    <div><span>03</span><h3>Merge → deploy</h3><p>After a green merge, GitHub Pages and Vercel deploy automatically. The site owner merges; deployment never happens straight from a feature branch.</p></div>
  </div>
  <div class="admin-systems" role="table" aria-label="Azan management systems">
    <div role="row"><strong>Code, content & services</strong><span>GitHub repository — pull requests, reviews, full history</span></div>
    <div role="row"><strong>Hosting & performance</strong><span>Vercel + GitHub Pages — analytics and uptime monitoring</span></div>
    <div role="row"><strong>Enquiries & bookings</strong><span>WhatsApp today — booking platform blueprint in docs/ARCHITECTURE.md</span></div>
    <div role="row"><strong>Payments & reports</strong><span>Manual until a payment provider is connected — no payment is taken on the website yet</span></div>
  </div>
  <div class="route-callout warm-callout"><p class="eyebrow">FOR THE OWNER</p><h2>Operate from GitHub & WhatsApp.</h2><p>The full operating manual is in <code>docs/ADMIN.md</code> in the repository.</p><a class="gold-button inline-button" href="https://github.com/culturalpowers-africa/azan" target="_blank" rel="noreferrer">Open the repository ↗</a></div>
</section>`;

const guidancePage = () => `<section class="route-page services-hub"><div class="route-intro"><a class="back-link" href="/">← Home</a><p class="eyebrow">PRIVATE SPIRITUAL GUIDANCE</p><h1>Choose the question<br /><em>that is calling you.</em></h1><p>Browse the full catalogue and choose a conversation that keeps your cultural context and agency at the centre. Start with a signature service, or search all ${TOTAL_PATHWAYS} pathways by problem, practice and division.</p></div>
<div class="admin-stats"><div><strong>${TOTAL_PATHWAYS}</strong><span>pathways in the full catalogue</span></div><div><strong>${serviceCatalog.length}</strong><span>signature services with full pages</span></div><div><strong>6</strong><span>platform divisions</span></div><div><strong>${cultureAreas.reduce((total, area) => total + area.peoples.length, 0)}</strong><span>culture research areas</span></div></div>
<div class="services-hub-layout"><div class="catalog-panel"><div class="catalog-toolbar" role="group" aria-label="Filter pathways by category">${['All', ...new Set(serviceCatalog.map((item) => item.category))].map((category, index) => `<button class="filter-chip${index === 0 ? ' is-active' : ''}" type="button" data-catalog-filter="${category}" aria-pressed="${index === 0}">${category}<span>${category === 'All' ? serviceCatalog.length : serviceCatalog.filter((item) => item.category === category).length}</span></button>`).join('')}</div><p class="catalog-status" data-catalog-status role="status" aria-live="polite">14 signature cultural service pathways · tap Quick view for a pop-out, or open the full service page</p><div class="catalog-empty" data-catalog-empty hidden>No pathways in this category yet — try All pathways.</div><div class="catalog-grid">${serviceCatalog.map(serviceCatalogCard).join('')}</div></div><aside class="campaign-panel"><div class="campaign-visual" aria-hidden="true"><span>ANCESTRAL<br />PATH</span><b>✣</b><small>ROOTS · SPIRIT · FUTURE</small></div><div><p class="eyebrow">CAMPAIGN ARTWORK</p><h2>Start with the question you can say out loud.</h2><p>Bring only what feels comfortable. This is a reflective service, not a promise to control another person or guarantee an outcome.</p><a class="gold-button inline-button" href="/booking">Start a booking enquiry <span aria-hidden="true">↗</span></a></div></aside></div>
<section class="expanded-library" aria-labelledby="expanded-library-title"><div class="route-intro"><p class="eyebrow">FULL PATHWAY LIBRARY</p><h2 id="expanded-library-title">Every problem has<br /><em>a pathway.</em></h2><p>Family problems, dreams, grief, work pressure, cultural identity and more — organised by the real-life problem, the cultural practice that supports it, and the session format. Tap any picture for a rich pop-out with meaning, inclusions and booking.</p></div>
<div class="expanded-tools"><label for="expanded-search">Search pathways</label><input id="expanded-search" data-expanded-search type="search" placeholder="Try jealousy, in-law, dreams, grief, business..." aria-describedby="expanded-count" /><label for="expanded-division">Division</label><div class="select-wrap"><select id="expanded-division" data-expanded-division><option value="All">All divisions</option><option>African Heritage & Culture</option><option>Ancestral Heritage & Reflection</option><option>Spiritual Reflection & Personal Guidance</option><option>Relationships & Family</option><option>Purpose & Personal Development</option><option>African Learning & Community</option></select><span aria-hidden="true">⌄</span></div></div>
<p class="catalog-status" data-expanded-count role="status" aria-live="polite"></p>
<div class="expanded-grid" data-expanded-grid>${expandedServices.slice(0, 60).map(expandedCard).join('')}</div>
<div class="catalog-empty" data-expanded-empty hidden>No pathways match that search. Try a broader word like family, dreams or grief.</div>
<button class="outline-button expanded-favs" type="button" data-expanded-favs aria-pressed="false">★ Favourites only</button> <button class="outline-button expanded-more" type="button" data-expanded-more>Show more pathways <span aria-hidden="true">↓</span></button></section>
${carePromisesMarkup()}<div class="route-callout"><p class="eyebrow">A NOTE ON CARE</p><h2>You stay in charge of your story.</h2><p>We will never tell you that you are doomed, demand urgent payment, or replace medical, legal, or mental-health care with spiritual language.</p><a class="outline-button" href="/contact">Ask a question <span>→</span></a></div></section>`;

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
  if (path === '/divisions') return divisionsPage();
  if (path === '/culture') return culturePage();
  if (path === '/learn') return learnPage();
  if (path === '/practitioners') return practitionersPage();
  if (path === '/booking') return bookingPage();
  if (path === '/account') return accountPage();
  if (path === '/trust') return trustPage();
  if (path === '/admin') return adminPage();
  const catalogueService = serviceCatalog.find((service) => path === `/services/catalogue/${service.id}`);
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
    syncDreamToCloud(dreams[0]);
    form.reset();
    render();
  });
  render();
};

const ENQUIRY_KEY = 'azan-enquiries';
const loadEnquiries = () => { try { return JSON.parse(localStorage.getItem(ENQUIRY_KEY) || '[]'); } catch { return []; } };
const saveEnquiry = (entry) => {
  try { localStorage.setItem(ENQUIRY_KEY, JSON.stringify([{ ...entry, date: new Date().toISOString() }, ...loadEnquiries()].slice(0, 20))); } catch {}
};

const bindBookingForm = () => {
  const form = document.querySelector('[data-booking-form]');
  if (!form || form.dataset.bound) return;
  form.dataset.bound = 'true';
  const requested = new URLSearchParams(window.location.search).get('service');
  const select = form.querySelector('select[name="service"]');
  if (requested && select && [...select.options].some((option) => option.value === requested)) select.value = requested;
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const get = (key) => String(data.get(key) || '').trim();
    const serviceTitle = select?.selectedOptions?.[0]?.textContent?.trim() || get('service') || 'Guidance';
    const lines = [
      'Hello Ancestral Path, I would like to make a booking enquiry.',
      `Service: ${serviceTitle}`,
      get('practitioner') ? `Practitioner preference: ${get('practitioner')}` : '',
      get('delivery') ? `Delivery preference: ${get('delivery')}` : '',
      get('date') ? `Preferred date: ${get('date')}` : '',
      get('time') ? `Preferred time: ${get('time')}` : '',
      get('timezone') ? `Time zone: ${get('timezone')}` : '',
      get('name') ? `My name is ${get('name')}.` : '',
      get('message') ? `About my question: ${get('message')}` : '',
      'I understand this is an enquiry, not a confirmed booking, and no payment is taken on the website. Please confirm availability, practitioner, delivery, price and terms with me.'
    ].filter(Boolean);
    let cloudSaved = false;
    if (supabaseConfigured) {
      const sessionNow = loadSupabaseSession();
      try {
        await supabaseRequest('/rest/v1/bookings', { method: 'POST', accessToken: sessionNow?.access_token, body: { service_slug: select?.value || serviceTitle, customer_id: sessionNow?.user?.id || null, guest_name: get('name') || null, delivery_mode: get('delivery') === 'Online' ? 'online' : get('delivery') === 'In-person' ? 'in-person' : null, starts_at: get('date') ? new Date(`${get('date')}T09:00:00`).toISOString() : null, time_zone: get('timezone') || 'Africa/Johannesburg', notes: lines.join('\n\n'), status: 'enquiry' } });
        cloudSaved = true;
      } catch {}
    }
    saveEnquiry({ service: serviceTitle, status: cloudSaved ? 'Booking enquiry saved to your cloud account + WhatsApp ready' : 'Booking enquiry prepared — not yet confirmed' });
    const status = form.querySelector('[data-form-status]');
    if (status) status.textContent = `Your booking enquiry is ready in WhatsApp — and saved in Your private space${cloudSaved ? ' and your private cloud account' : ''} on this device. Nothing is confirmed or charged until Azan agrees the details with you.`;
    window.open('https://wa.me/27732552543?text=' + encodeURIComponent(lines.join('\n\n')), '_blank', 'noopener,noreferrer');
  });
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
    try { localStorage.removeItem(DREAM_KEY); } catch {}
    render();
    setStatus('Dream journal deleted from this device.');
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
const supabaseRequest = async (path, { method = 'GET', body, accessToken } = {}) => {
  const response = await fetch(`${SUPABASE_URL}${path}`, {
    method,
    headers: { apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${accessToken || SUPABASE_ANON_KEY}`, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
    body: body ? JSON.stringify(body) : undefined
  });
  if (!response.ok) throw new Error(`Supabase request failed (${response.status})`);
  if (response.status === 204) return null;
  const text = await response.text();
  return text ? JSON.parse(text) : null;
};
const supabaseAuth = async (endpoint, body) => {
  const response = await fetch(`${SUPABASE_URL}/auth/v1/${endpoint}`, {
    method: 'POST',
    headers: { apikey: SUPABASE_ANON_KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error_description || data.msg || data.message || `Authentication failed (${response.status})`);
  return data;
};
const syncDreamToCloud = async (dream) => {
  const session = loadSupabaseSession();
  if (!supabaseConfigured || !session?.user?.id || !dream) return;
  try {
    await supabaseRequest('/rest/v1/journal_entries', {
      method: 'POST', accessToken: session.access_token,
      body: { user_id: session.user.id, kind: 'dream', mood: dream.mood || 'Curious', body: dream.text, entry_date: dream.date || new Date().toISOString() }
    });
  } catch {}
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
    if (count) count.textContent = `${list.length} pathways · ${TOTAL_PATHWAYS} in the full catalogue (14 signature + ${expandedServices.length} pathways)`;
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
        const mapped = rows.filter((row) => !coreIds.has(row.slug)).map((row) => ({ slug: row.slug, title: row.title, division: row.division, category: row.category, image: row.image_key || 'ancestors', problem: row.problem || row.title, format: row.title.includes(' — ') ? row.title.split(' — ').slice(-1)[0] : 'Guidance pathway', summary: row.summary, audience: row.suitable_for || '', includes: Array.isArray(row.includes) ? row.includes : [], duration: row.duration_minutes ? `${row.duration_minutes} minutes` : 'Confirmed on enquiry' }));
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
      grid.innerHTML = rows.map((guide) => `<article class="culture-card"><span class="guide-media" aria-hidden="true" style="background-image:url('${assets[guide.image_key] || assets.gathering}')"></span><p class="eyebrow">${guide.kind === 'practice' ? 'PRACTICE' : 'PROBLEM'} · ${escapeHtml(guide.division.toUpperCase())}</p><h2>${escapeHtml(guide.title)}</h2><p>${escapeHtml(guide.summary)}</p><small>${guide.sensitivity === 'context-required' ? 'Adapt with your family elders and your own traditions.' : 'Reflective guide — adapt with your family elders and your own traditions.'}</small><button class="text-button" type="button" data-guide-popout="${guide.slug}">Open guide <span aria-hidden="true">＋</span></button></article>`).join('');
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
      saveSupabaseSession({ access_token: data.access_token, refresh_token: data.refresh_token, user: { id: data.user.id, email: data.user.email } });
      setStatus('Welcome to your private Azan space. You can now sync your journal to the cloud.');
    } else {
      setStatus(fallback);
    }
    renderState();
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
  signOutButton?.addEventListener('click', () => {
    saveSupabaseSession(null);
    setStatus('Signed out. Your on-device journal stays on this device.');
    renderState();
  });
  root.querySelector('[data-cloud-sync]')?.addEventListener('click', async () => {
    const session = loadSupabaseSession();
    if (!session?.user?.id) { setStatus('Sign in first, then sync your journal.'); return; }
    const dreams = loadDreams();
    if (!dreams.length) { setStatus('No local dreams to sync yet — write one in the dream journal first.'); return; }
    let saved = 0;
    for (const dream of dreams) {
      try {
        await supabaseRequest('/rest/v1/journal_entries', {
          method: 'POST', accessToken: session.access_token,
          body: { user_id: session.user.id, kind: 'dream', mood: dream.mood || 'Curious', body: dream.text, entry_date: dream.date || new Date().toISOString() }
        });
        saved += 1;
      } catch {}
    }
    setStatus(`Synced ${saved} of ${dreams.length} dreams to your private cloud journal.`);
  });
  root.querySelector('[data-cloud-load]')?.addEventListener('click', async () => {
    const session = loadSupabaseSession();
    const list = root.querySelector('[data-cloud-journal]');
    if (!session?.user?.id) { setStatus('Sign in first to load your cloud journal.'); return; }
    try {
      const rows = await supabaseRequest(`/rest/v1/journal_entries?user_id=eq.${session.user.id}&order=entry_date.desc&limit=20`, { accessToken: session.access_token });
      if (list) list.innerHTML = (rows || []).length
        ? rows.map((row) => `<li><strong>${escapeHtml(row.mood || 'Dream')}</strong><span>${escapeHtml(new Date(row.entry_date).toLocaleDateString('en-ZA', { day: 'numeric', month: 'short', year: 'numeric' }))}</span><p>${escapeHtml(row.body)}</p></li>`).join('')
        : '<li class="account-empty">No cloud journal entries yet. Sync your local journal to copy them up.</li>';
      setStatus('Cloud journal loaded — visible only to you.');
    } catch { setStatus('Could not load your cloud journal right now. Your on-device journal is unaffected.'); }
  });
  root.querySelector('[data-cloud-bookings-btn]')?.addEventListener('click', async () => {
    const session = loadSupabaseSession();
    const list = root.querySelector('[data-cloud-bookings]');
    if (!session?.user?.id) { setStatus('Sign in first to see your cloud booking enquiries.'); return; }
    try {
      const rows = await supabaseRequest(`/rest/v1/bookings?customer_id=eq.${session.user.id}&order=created_at.desc&limit=20`, { accessToken: session.access_token });
      if (list) list.innerHTML = (rows || []).length ? rows.map((row) => `<li><strong>${escapeHtml(row.service_slug || 'Guidance')}</strong><span>${escapeHtml(row.status)} · ${escapeHtml(new Date(row.created_at).toLocaleDateString('en-ZA', { day: 'numeric', month: 'short', year: 'numeric' }))}</span></li>`).join('') : '<li class="account-empty">No cloud bookings yet. Enquiries you send while signed in will appear here.</li>';
      setStatus('Cloud bookings loaded — visible only to you.');
    } catch { setStatus('Could not load cloud bookings right now. Your WhatsApp thread remains the record.'); }
  });
  renderState();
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
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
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
  bindBookingForm();
  bindCultureSearch();
  bindAccountTools();
  bindExpandedLibrary();
  bindSupabaseAccount();
  bindSupabaseGuides();
  bindPractitionerLive();
  bindFavourites();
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
  const closeLink = event.target.closest('[data-close-modal-link]');
  if (closeLink) closeModal();
  const favouriteTrigger = event.target.closest('[data-favourite]');
  if (favouriteTrigger) { event.preventDefault(); toggleFavourite(favouriteTrigger.dataset.favourite); return; }
  const guideTrigger = event.target.closest('[data-guide-popout]');
  if (guideTrigger) { event.preventDefault(); const guide = supabaseGuides.find((item) => item.slug === guideTrigger.dataset.guidePopout); if (guide) openGuideModal(guide); return; }
  const catalogTrigger = event.target.closest('[data-catalog-popout]');
  if (catalogTrigger) { event.preventDefault(); const found = serviceCatalog.find((item) => item.id === catalogTrigger.dataset.catalogPopout); if (found) openPathwayModal(coreToPathway(found)); return; }
  const expandedTrigger = event.target.closest('[data-expanded-popout]');
  if (expandedTrigger) { event.preventDefault(); const foundExpanded = expandedServices.find((item) => item.slug === expandedTrigger.dataset.expandedPopout); if (foundExpanded) openPathwayModal(foundExpanded); return; }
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
bindBookingForm();
bindCultureSearch();
bindAccountTools();
  bindExpandedLibrary();
  bindSupabaseAccount();
  bindSupabaseGuides();
  bindPractitionerLive();
  bindFavourites();
bindTilt();
bindHeroParallax();
normalizeInternalLinks();
bindLibrarySearch();
prepareMotionTargets();
const initialPath = canonicalizeBrowserPath();
if (initialPath !== '/') renderRoute(initialPath);

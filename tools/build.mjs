// Builds index.html and work/*.html from the content below. Run: node tools/build.mjs
import { writeFileSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const sizes = JSON.parse(readFileSync(join(root, 'tools/sizes.json'), 'utf8'));
const SITE = 'https://chimmydee.github.io/Portfolio/';
const EMAIL = 'chimdemian@gmail.com';
const LINKEDIN = 'https://www.linkedin.com/in/chimdi-nwawueze-783690b4/';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const icon = {
  arrow: '<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4.5 11.5L11.5 4.5M5.5 4.5H11.5V10.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  left: '<svg viewBox="0 0 18 18" fill="none" aria-hidden="true"><path d="M11 4L6 9L11 14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  right: '<svg viewBox="0 0 18 18" fill="none" aria-hidden="true"><path d="M7 4L12 9L7 14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  plus: '<svg viewBox="0 0 18 18" fill="none" aria-hidden="true"><path d="M9 3V15M3 9H15" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
  menu: '<svg viewBox="0 0 18 18" fill="none" aria-hidden="true"><path d="M3 6.5H15M3 11.5H15" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
  close: '<svg viewBox="0 0 18 18" fill="none" aria-hidden="true"><path d="M4.5 4.5L13.5 13.5M13.5 4.5L4.5 13.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
  download: '<svg viewBox="0 0 18 18" fill="none" aria-hidden="true"><path d="M9 3V12M5 8.5L9 12.5L13 8.5M3.5 15H14.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
};
const img = (base, name, alt, { cls = '', eager = false, v = '' } = {}) => {
  const [w, h] = sizes[`${name}.webp`] || [0, 0];
  return `<img src="${base}assets/img/${name}.webp${v ? `?v=${v}` : ''}" width="${w}" height="${h}" alt="${esc(alt)}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async"${cls ? ` class="${cls}"` : ''}>`;
};

const projects = [
  { slug: 'mapii', name: 'Mapii', brand: 'var(--mapii)', layout: 'phones', idx: '01',
    badge: 'UX / Project Lead · 2024 — Now', meta: 'Mobile · Admin portal · Website',
    cardSummary: 'Led product design for an indoor navigation app, its admin portal and website — privacy-first, accessible by default, and backed by a survey of 82 people about getting lost in large buildings.',
    cardShots: [['mapii-map-home', 'Mapii map home screen'], ['mapii-navigation', 'Mapii turn-by-turn navigation'], ['mapii-access-help', 'Mapii access and help settings']],
    tags: ['Mobile app', 'Admin portal', 'Website', 'Accessibility', 'Privacy'],
    title: ['Mapii: indoor wayfinding that ', 'feels calm.'],
    summary: 'Mapii helps people find their way inside hospitals, campuses and event venues — scan a sign, see where you are, follow step-by-step directions. I lead product design across the mobile app, the admin portal venues use to map their spaces, and the website.',
    facts: [['Role', 'UX / Project Lead'], ['Timeline', 'Jan 2024 — Present'], ['Platforms', 'iOS & Android app, admin portal, website'], ['Research', 'Survey of 82 people, Apr — May 2026'], ['Scope', '36 app screens in light and dark, admin portal, website']],
    hero: [['mapii-welcome-privacy', 'Mapii welcome screen with privacy promise'], ['mapii-map-home', 'Mapii map home'], ['mapii-navigation', 'Mapii navigation']],
    chapters: [['Context', 'Large indoor spaces are hard to navigate — especially when you’re unwell, in a hurry or somewhere new. Visitors rely on signs and staff, and venue teams have no simple way to publish an indoor map people can actually use.'], ['The challenge', 'How might we help anyone find their way indoors in seconds — without making an account, without being tracked, and in a way that works for people with access needs?']],
    role: ['Facilitated discovery workshops to define user needs and the product vision', 'Wrote and ran a user research survey (82 responses) and analysed the results', 'Ran usability testing across devices to improve accessibility and navigation clarity', 'Owned the design lifecycle from concept to prototype to delivery', 'Worked closely with developers to keep designs feasible and the experience consistent'],
    research: {
      intro: 'Before designing more, I wanted to know how people actually experience large buildings. I wrote and ran an online survey in April and May 2026. 82 people responded; I analysed the 80 who agreed to take part and were over 18.',
      stats: [['91%', 'had struggled to find a department inside a hospital'], ['78%', 'had missed, or nearly missed, an appointment because they got lost'], ['89%', 'said finding their way makes them more anxious before an appointment'], ['90%', 'want indoor navigation that doesn’t track their personal data']],
      charts: [
        ['How getting lost made people feel', [['Frustrated', 60], ['Stressed', 55], ['Late for an appointment', 39], ['Anxious', 35], ['Needed help from staff', 35], ['Embarrassed', 22]]],
        ['Who people think it would help most', [['First-time visitors', 91], ['People with mobility challenges', 68], ['People with anxiety conditions', 68], ['People facing language barriers', 65], ['Older adults', 52], ['People with visual difficulty', 50], ['People living with dementia', 45]]],
      ],
      chartNote: 'Share of the 80 respondents. People could pick more than one answer.',
      themes: ['Signs that were unclear, faded or missing, and buildings or floors that all look alike', 'Going to the wrong floor or department, sometimes twice, before finding the right one', 'Asking staff or strangers for directions, who couldn’t always help', 'Running late for appointments that had taken months to get', 'Departments that had moved during renovations, with no way to find the new spot', 'Getting around while injured, or alongside a wheelchair user, made it much harder'],
      mapping: [['72% would use QR-code navigation without installing an app, and 95% would at least consider it', 'No sign-up: scan a Mapii sign or type a venue code to start'], ['90% want navigation that doesn’t track them', 'A privacy promise on welcome, a privacy centre and one-tap delete'], ['Two-thirds said it would help people with mobility challenges or anxiety, and 65% said so for people facing language barriers', 'Step-free routes, quiet low-sensory routes and read-aloud languages'], ['35% had needed staff to help them find their way', 'An ‘ask staff for help’ option inside the app']],
      limit: 'Most respondents (88%) were aged 18–34, so older adults and people with access needs are under-represented. They are the people to test with next.',
    },
    decisions: [['No sign-up — just scan', 'Start by scanning a Mapii QR sign or typing a venue code, with friendly recovery when a scan isn’t clear or a code isn’t found.'], ['Privacy you can see', 'A privacy promise on welcome, clear choices, a privacy centre showing what’s stored on the phone, and one tap to delete everything.'], ['Access built in', 'Step-free routes, simple directions, text size and contrast, voice and sounds, quiet low-sensory routes, read-aloud languages and ‘ask staff for help’.'], ['One system, three products', 'A shared design system across the app (light and dark), the admin portal and the website, plus a map rendering spec for developers.']],
    phones: [['mapii-map-home', 'Map home'], ['mapii-place-details', 'Place details'], ['mapii-access-help', 'Access and help'], ['mapii-map-home-dark', 'Map home in dark mode'], ['mapii-welcome-privacy', 'Welcome and privacy promise']],
    web: [['mapii-admin-overview', 'Mapii admin portal overview'], ['mapii-website-home', 'Mapii website home page']],
    impact: 'Improved navigation efficiency and reduced usability friction across multi-device interfaces, informed by usability testing across devices.',
    stats: [['36', 'App screens, each in light and dark'], ['7', 'Accessibility features, from step-free routes to low-sensory mode'], ['3', 'Products on one design system']] },
  { slug: 'cliqki', name: 'Cliqki', brand: 'var(--cliqki)', layout: 'phones', idx: '02',
    badge: 'Product designer · 2022 — 2025', meta: 'Mobile · Web · Gamification',
    cardSummary: 'Designed a social app that pays people to engage with brands — balancing rewards, trust and engagement — then returned in 2025 to build its survey and trivia features.',
    cardShots: [['cliqki-home-feed', 'Cliqki home feed'], ['cliqki-share-to-earn', 'Cliqki share to earn sheet'], ['cliqki-survey', 'Cliqki sponsored survey']],
    tags: ['Mobile app', 'Web app', 'Gamification', 'Behavioural research', 'Admin tools'],
    title: ['Cliqki: social rewards people ', 'can trust.'],
    summary: 'Cliqki is a social platform where people earn money for engaging with brand videos, images and ads. I designed its core user flows from 2022 to 2024, then came back on contract in 2025 to design survey and trivia games for brands.',
    facts: [['Role', 'UI/UX Designer, then Product Designer (contract)'], ['Timeline', 'Jun 2022 — Dec 2024 · Jan — Sep 2025'], ['Platforms', 'Mobile app, web app, admin portal'], ['Focus', 'Rewards, trust, retention, gamification']],
    hero: [['cliqki-share-to-earn', 'Share to earn'], ['cliqki-home-feed', 'Home feed'], ['cliqki-survey', 'Sponsored survey']],
    chapters: [['Context', 'Cliqki began as a way to help artists and brands reach more people by rewarding fans for engaging. Unlike traditional social media, people earn for their time — which also means some try to game the system, and early designs had grown inconsistent.'], ['The challenge', 'Make rewards feel clear and fair, keep people coming back without feeling spammed, and give the team the tools to manage users and abuse.']],
    role: ['Designed user flows that balance engagement, reward clarity and trust', 'Ran behavioural research into what motivates people and keeps them coming back', 'Worked with stakeholders on the journey between brands and users', 'Designed an admin portal to view, search, filter, update, deactivate and blacklist users', '2025: designed survey and trivia games for brands, from creation to insights'],
    decisions: [['Rewards you can see', 'Reward visibility and interaction feedback were iterated so people always know what a post pays and when it lands.'], ['An admin portal for fair play', 'Admins can see every user, search and filter, update details, activate or deactivate accounts and blacklist defaulters.'], ['Games brands can build in minutes', 'Single-question or time-bound multi-question games, with survey and trivia add-ons, tags and a publish step.'], ['Insights for every format', 'Earnings, cliqks, visitors, subscribers, shares and impressions across video, audio, image and game content.']],
    phones: [['cliqki-home-feed', 'Home feed'], ['cliqki-share-to-earn', 'Share to earn'], ['cliqki-survey', 'Survey'], ['cliqki-trivia', 'Trivia game']],
    web: [['cliqki-create-survey', 'Create a game: survey add-on for brands'], ['cliqki-landing', 'Cliqki landing page']],
    impact: 'A trust-first reward experience across mobile and web, an admin portal for managing users, and — in 2025 — a new survey and trivia format that gives brands another way to reach people.',
    stats: [['2', 'Contracts: 2022–2024 and 2025'], ['4', 'Content formats tracked in Insights'], ['2', 'Game types: single-question and time-bound']] },
  { slug: 'veestore', name: 'VeeStore', cardName: 'VeeStore by Veemost', brand: 'var(--veestore)', layout: 'web', idx: '03',
    badge: 'PM / UI-UX designer · 2023 — 2024', meta: 'E-commerce · B2B · Web',
    cardSummary: 'Led UX and delivery of a full-scale B2B IT store — from search, compare and quotes to team approvals — with a 95% on-time delivery rate.',
    cardShots: [['veestore-home', 'VeeStore home page']],
    tags: ['E-commerce', 'B2B', 'Web', 'Journey mapping', 'Delivery'],
    title: ['VeeStore: buying IT hardware, ', 'made simple.'],
    summary: 'VeeStore is Veemost Technologies’ e-commerce platform for networking, computing and IT hardware. As project manager and UI/UX designer I led its design and delivery, and worked on the Veemost corporate website alongside it.',
    facts: [['Role', 'Project Manager / UI-UX Designer'], ['Timeline', 'Dec 2023 — Nov 2024'], ['Platforms', 'Responsive web store and corporate website'], ['Team', 'Design, engineering and QA at Veemost']],
    hero: [['veestore-home', 'VeeStore home page']],
    chapters: [['Context', 'Business buyers need to find exact parts fast, compare specs, get quotes and approvals and order on account terms — while individual buyers want a simple store they can trust.'], ['The challenge', 'Design one store that serves both — and deliver it on time with a small team.']],
    role: ['Led UI/UX design and delivery of VeeStore end to end', 'Mapped user journeys and aligned business goals with customer needs', 'Standardised design documentation and asset tracking, cutting workflow inefficiencies by 40%', 'Built QA into every design cycle to reach 95% on-time product delivery'],
    decisions: [['Shop by department', 'A clear department structure with compare, search suggestions and search by image gets buyers to the right part.'], ['Built for business buyers', 'Company accounts, request a quote, team approvals, saved lists, quick order and invoices on net terms.'], ['Help when it gets technical', '‘Ask VeeStore’ pairs AI answers with an engineer, and buyers can upload a parts list to match products.'], ['A process that ships', 'Standardised docs and asset tracking, with QA inside each design cycle rather than after it.']],
    phones: [],
    web: [['veestore-product', 'VeeStore product page'], ['veestore-ask-ai', 'Ask VeeStore: AI and engineer conversation'], ['veemost-home', 'Veemost corporate website home page']],
    impact: 'A store designed around real buyer journeys, and a delivery process the team could rely on.',
    stats: [['95%', 'On-time product delivery'], ['40%', 'Fewer workflow inefficiencies'], ['2', 'Products: VeeStore and the Veemost website']] },
  { slug: 'concilium', name: 'Concilium Search', brand: 'var(--phenix)', layout: 'web', idx: '04',
    badge: 'UX designer · Phenix Solutions · 2023', meta: 'Web · Redesign · Recruitment',
    cardSummary: 'Redesigned a recruitment firm’s website in 8 weeks as the sole UI designer at Phenix Solutions — a sharper job search and a new form for stakeholder enquiries.',
    cardShots: [['concilium-showcase', 'Concilium Search website redesign']],
    tags: ['Web redesign', 'Recruitment', 'Phenix Solutions', 'Personas', 'Forms'],
    title: ['Concilium Search: a faster route to ', 'the right role.'],
    summary: 'At Phenix Solutions I designed client and in-house products part-time. For Concilium Search, a global executive search and interim-contracts firm, I redesigned the website in 8 weeks as the sole UI designer.',
    facts: [['Role', 'UX Designer, Phenix Solutions (part-time)'], ['Timeline', '8 weeks, 2023'], ['Platform', 'Responsive website'], ['Also at Phenix', 'Phenix website and booking flow, Opex Solutions brand identity']],
    hero: [['concilium-showcase', 'Concilium Search home and job page']],
    chapters: [['Context', 'Concilium connects companies with executives, specialist consultants and interim leaders. Its website needed to help candidates find relevant roles quickly and give stakeholders an easy way to get in touch.'], ['The challenge', 'Improve the job search, add a new form for stakeholders to share their details, and make the whole site more usable and visually appealing — in 8 weeks.']],
    role: ['Sole UI designer on the redesign, working with the Phenix team', 'Built personas across demographic, psychological and social traits', 'Redesigned the job search, job detail pages and the stakeholder enquiry form', 'Also designed Phenix Solutions’ own website and multi-step booking flow, and Opex Solutions’ brand identity'],
    decisions: [['Search first', 'Job title and location search sits right in the hero, so candidates can start looking straight away.'], ['Job pages that answer questions', 'Department, location, salary range and apply sit up front, before the full description.'], ['A form for stakeholders', 'A new enquiry form lets companies share what they need without a back-and-forth by email.'], ['Booking without the back-and-forth', 'On Phenix’s own site, a step-by-step booking flow: date, personal details, company, project and summary.']],
    phones: [],
    web: [['concilium-showcase-2', 'Concilium Search job page and insights'], ['phenix-home', 'Phenix Solutions website home page'], ['phenix-booking', 'Phenix Solutions consultation booking flow']],
    impact: 'A cleaner, faster site for candidates and clients, delivered in 8 weeks — and at Phenix, a live company website at phenixsolutions.co.uk.',
    stats: [['8 wks', 'From brief to redesign'], ['1', 'Sole UI designer on the project'], ['3', 'Phenix projects: Concilium, Phenix site, Opex brand']] },
  { slug: 'everyone-gets-in', name: 'Everyone Gets In', brand: 'var(--book)', layout: 'book', idx: '05',
    badge: 'Author & designer · 2026', meta: 'Picture book · Accessible PDF · Research',
    cardSummary: 'Wrote and designed a free picture book about inclusive design, built from my Mapii research and my own story of getting lost in big buildings — comics, plain words and an accessible PDF.',
    cardShots: [['ego-p05', 'Page 5: Lost from day one'], ['ego-cover', 'Cover of Everyone Gets In'], ['ego-p14', 'Page 14: It’s not you, it’s the design']],
    tags: ['Picture book', 'Inclusive design', 'Accessibility', 'Visual storytelling', 'UX research'],
    title: ['Everyone Gets In: a picture book about ', 'inclusive design.'],
    summary: 'Everyone Gets In is a free illustrated book about why the world works better when it’s built for all of us. I wrote it from my own story of getting lost in UK buildings, my Mapii user research and my health and social care degree, then designed every page to be easy to read.',
    cta: ['Read it free on Payhip', 'https://payhip.com/b/VIYzS'],
    facts: [['Role', 'Author, researcher and designer'], ['Published', 'December 2026 · free, pay what you like'], ['Format', '24-page illustrated PDF, tagged for screen readers'], ['Series', 'Designed for Everyone · Picture edition, Book 1']],
    hero: [['ego-p05', 'Page 5: Lost from day one'], ['ego-cover', 'Cover of Everyone Gets In'], ['ego-p14', 'Page 14: It’s not you, it’s the design']],
    chapters: [['Context', 'Big buildings are hard to find your way around, and the people who struggle most — someone unwell, new to the country or using a wheelchair — are often the ones a design forgets. Most writing about inclusive design is made for designers, not for the patients, students and carers who live with the results.'], ['The challenge', 'How might I explain inclusive design to anyone in a few minutes, without jargon — and make the book itself something everyone can read?']],
    role: ['Wrote the stories from my own experience of getting lost on campus and in hospital', 'Turned my Mapii survey results into simple charts and quotes anyone can read', 'Linked inclusive design to the NHS 6Cs from my health and social care degree', 'Art-directed the illustrations (made with AI tools) and laid out all 24 pages', 'Produced a tagged, accessible PDF and published it on Payhip'],
    decisions: [['Comics first', 'Each story starts as four comic panels, so the point lands before you read a paragraph.'], ['Hyperlegible type', 'Body text is set in Atkinson Hyperlegible, a typeface made to be easy to read with low vision.'], ['Plain words', 'Short sentences and everyday words, so new English speakers and younger readers can follow.'], ['An accessible PDF', 'Headings and reading order are tagged, so screen readers can follow the book.']],
    phones: [],
    pages: [['ego-p02', 'Page 2: Hi, I’m Chimdi'], ['ego-p05', 'Page 5: Lost from day one'], ['ego-p06', 'Page 6: The hospital maze'], ['ego-p07', 'Page 7: So I asked people'], ['ego-p08', 'Page 8: What people told me'], ['ego-p14', 'Page 14: It’s not you, it’s the design'], ['ego-p15', 'Page 15: It could be any of us'], ['ego-p18', 'Page 18: The 6Cs, for everyone'], ['ego-p21', 'Page 21: Made for some, used by all']],
    web: [],
    impact: 'A free book anyone can read in ten minutes, published on Payhip with pay-what-you-like pricing. It takes the research behind Mapii to people who will never open a design file.',
    stats: [['24', 'Illustrated pages'], ['4', 'Parts, from my story to small changes'], ['£0+', 'Free, or pay what you like']] },
];

const roles = [
  ['Jan 2025 — Sep 2025', 'Cliqki Technologies', 'Product Designer (contract) — surveys & trivia', 'Contract · Remote', 'Came back after my first contract ended to design Cliqki’s survey and trivia features. Brands can now build single-question or time-bound quiz games, attach surveys and trivia as add-ons, publish them to the feed and track results in Insights.', 'Feature design · Gamification · Brand tools · Insights', true],
  ['Jan 2024 — Present', 'Mapii', 'UX / Project Lead', 'Remote · UK', 'Leading product design for an indoor mapping and navigation platform for event organisers and indoor businesses. I facilitate discovery workshops, ran a survey of 82 people about getting lost in large buildings, run usability tests across devices to improve accessibility and navigation clarity, and own the design lifecycle from concept to prototype to delivery, working closely with developers.', 'Discovery workshops · Usability testing · Accessibility · Design systems'],
  ['Dec 2023 — Nov 2024', 'Veemost Technologies', 'Project Manager / UI-UX Designer', 'Remote', 'Led UI/UX design and delivery of VeeStore, a full-scale e-commerce platform. Mapped user journeys to align business goals with customer needs, standardised design documentation and asset tracking (cutting workflow inefficiencies by 40%) and built QA into design cycles for 95% on-time delivery.', 'E-commerce · Journey mapping · Delivery · QA'],
  ['Dec 2022 — Aug 2024', 'Phenix Solutions', 'User Experience Designer', 'Part-time · Remote, UK', 'Designed client and in-house products for a digital agency: an 8-week redesign of the Concilium Search recruitment website as the sole UI designer, Phenix Solutions’ own website and booking flow, and brand identity work for Opex Solutions.', 'Web redesign · Personas · Forms · Brand identity'],
  ['Jun 2022 — Dec 2024', 'Cliqki Technologies', 'UI/UX Designer', 'Contract · Remote', 'Designed UX for a social platform where people earn rewards for engaging with brand videos, images and ads. Shaped flows that balance engagement, reward clarity and trust, ran behavioural research into motivation and retention, and designed an admin portal for managing users.', 'User flows · Behavioural research · Admin tools · Mobile'],
  ['Sep 2021 — Nov 2025', 'TradeBuza (AgriTech)', 'Software Tester — working with the UI/UX team', 'Full-time · Remote', 'Tested TradeBuza’s web and mobile platforms while working side by side with the UI/UX designers: structured usability testing, brainstorming feature flows, gathering feedback from field agents and researching competitors. Cut release errors by 35% and wrote onboarding guides that lifted adoption by 50%.', 'Usability testing · QA & UAT · UX research · Onboarding'],
];
// [company, role, colour, startMonthIndex(Jan 2021 = 0), endMonthIndex, label, style]
const bars = [
  ['Mapii', 'UX / Project Lead', 'var(--mapii)', 36, 72, 'Jan 2024 — Now', 'now'],
  ['Cliqki', 'Product Designer (contract)', 'var(--cliqki)', 48, 57, 'Jan — Sep 2025', ''],
  ['Veemost · VeeStore', 'PM / UI-UX Designer', 'var(--veestore)', 35, 47, 'Dec 2023 — Nov 2024', ''],
  ['Phenix Solutions', 'UX Designer · part-time', 'var(--phenix)', 23, 44, 'Dec 2022 — Aug 2024', 'light'],
  ['Cliqki', 'UI/UX Designer', 'var(--cliqki)', 17, 48, 'Jun 2022 — Dec 2024', ''],
  ['TradeBuza', 'Software Tester · UX support', 'var(--tradebuza)', 8, 59, 'Sep 2021 — Nov 2025', 'dashed'],
];

function head(base, { title, desc, path }) {
  return `<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="claude:search" content="Personal portfolio website of a product designer, with selected case studies, an experience timeline, an about section and contact details. Visitors browse project cards, open case studies with screen galleries, expand roles and download a CV as PDF or Word. Dark, editorial look with lime accents and phone and browser mock-ups.">
<meta name="description" content="${esc(desc)}">
<meta name="theme-color" content="#0b0b0c">
<link rel="canonical" href="${SITE}${path}">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${SITE}${path}">
<meta property="og:image" content="${SITE}assets/img/og.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${base}favicon.svg" type="image/svg+xml">
<link rel="preload" href="${base}assets/fonts/Geist-Medium.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${base}assets/css/style.css">
</head>
<body>
<a class="skip" href="#main">Skip to content</a>`;
}

const cvDialog = (base) => `
<dialog class="dialog" id="cv-dialog" aria-labelledby="cv-title">
  <div class="dialog__head">
    <h2 class="h3" id="cv-title">Download my CV</h2>
    <button class="icon-btn" type="button" data-dialog-close aria-label="Close">${icon.close}</button>
  </div>
  <p>Choose the format that works best for you.</p>
  <div class="formats">
    <a class="format" href="${base}assets/cv/Chimdi_Nwawueze_CV.pdf" download>
      <span class="format__icon format__icon--pdf">PDF</span>
      <span><b>PDF</b><span>Best for reading and printing</span></span>${icon.download}
    </a>
    <a class="format" href="${base}assets/cv/Chimdi_Nwawueze_CV.docx" download>
      <span class="format__icon format__icon--doc">DOC</span>
      <span><b>Word document</b><span>Best if you need to edit or upload it</span></span>${icon.download}
    </a>
  </div>
</dialog>`;

const foot = (base) => `${cvDialog(base)}
<p class="sr-only" id="copy-status" aria-live="polite"></p>
<script src="${base}assets/js/main.js" defer></script>
</body>
</html>
`;

function phones(base, shots, eager = false) {
  return `<div class="phones">${shots.map(([n, a]) => `<div class="phone">${img(base, n, a, { eager })}</div>`).join('')}</div>`;
}

function bookPages(base, shots, eager = false) {
  return `<div class="pages">${shots.map(([n, a]) => `<div class="bookpage">${img(base, n, a, { eager })}</div>`).join('')}</div>`;
}

function card(p) {
  const base = '';
  const visual = p.layout === 'phones'
    ? phones(base, p.cardShots)
    : p.layout === 'book' ? bookPages(base, p.cardShots)
    : `<div class="browser"><div class="browser__bar"><i></i><i></i><i></i></div>${img(base, p.cardShots[0][0], p.cardShots[0][1])}</div>`;
  return `
      <a class="project" href="work/${p.slug}.html" style="--brand:${p.brand}">
        <div class="project__cover">
          <span class="glow" aria-hidden="true"></span>
          ${visual}
          <span class="badge">${esc(p.badge)}</span>
          <span class="view" aria-hidden="true">View case study ${icon.arrow}</span>
        </div>
        <div class="project__info">
          <div>
            <h3 class="h2">${esc(p.cardName || p.name)}</h3>
            <p class="lead">${esc(p.cardSummary)}</p>
          </div>
          <div class="project__aside">
            <span class="mono">${esc(p.meta)}</span>
            <span class="arrow" aria-hidden="true">${icon.arrow}</span>
          </div>
        </div>
      </a>`;
}

function homePage() {
  const base = '';
  const chartRows = bars.map(([co, ro, c, s, e, label, style]) => {
    const cls = ['bar', style === 'dashed' && 'bar--dashed', style === 'now' && 'bar--now', style === 'light' && 'bar--light'].filter(Boolean).join(' ');
    return `
          <div class="chart__row">
            <div class="chart__label"><b>${esc(co)}</b><small>${esc(ro)}</small></div>
            <div class="chart__track"><span class="${cls}" style="--c:${c};left:${(s / 72 * 100).toFixed(3)}%;width:${((e - s) / 72 * 100).toFixed(3)}%">${esc(label)}</span></div>
          </div>`;
  }).join('');
  const roleItems = roles.map(([d, co, ro, ty, de, sk, open], i) => `
        <div class="role${open ? ' is-open' : ''}">
          <button class="role__btn" type="button" aria-expanded="${open ? 'true' : 'false'}" aria-controls="role-${i}">
            <span class="mono role__dates">${esc(d)}</span>
            <span class="role__main"><span class="role__company">${esc(co)}</span><span class="role__title">${esc(ro)}</span></span>
            <span class="role__type">${esc(ty)}</span>
            <span class="toggle" aria-hidden="true">${icon.plus}</span>
          </button>
          <div class="role__panel" id="role-${i}"><div><div class="role__body"><p class="muted">${esc(de)}</p><p class="mono">${esc(sk)}</p></div></div></div>
        </div>`).join('');

  return `${head(base, { title: 'Chimdi Nwawueze — Product Designer', desc: 'Product designer in Sheffield, UK. 4 years designing indoor navigation, social rewards, B2B e-commerce and agency websites — research-led, accessible and built with developers.', path: '' })}
<nav class="nav" aria-label="Main">
  <a class="logo" href="#top">chimdi<span>.</span></a>
  <ul class="nav__links">
    <li><a href="#work">Work</a></li>
    <li><a href="#experience">Experience</a></li>
    <li><a href="#about">About</a></li>
    <li><a href="#contact">Contact</a></li>
  </ul>
  <a class="btn btn--primary btn--sm" href="#contact">Let’s talk ${icon.arrow}</a>
</nav>
<header class="mbar">
  <a class="logo" href="#top">chimdi<span>.</span></a>
  <button class="icon-btn" type="button" data-menu-open aria-expanded="false" aria-controls="menu" aria-label="Open menu">${icon.menu}</button>
</header>
<div class="menu" id="menu" aria-hidden="true">
  <div class="menu__top">
    <span class="logo">chimdi<span>.</span></span>
    <button class="icon-btn icon-btn--lime" type="button" data-menu-close aria-label="Close menu">${icon.close}</button>
  </div>
  <ul class="menu__links">
    ${['Work', 'Experience', 'About', 'Contact'].map((l, i) => `<li><a href="#${l.toLowerCase()}" data-menu-close><span class="mono">0${i + 1}</span>${l}${icon.arrow}</a></li>`).join('\n    ')}
  </ul>
  <div class="menu__bottom">
    <span class="pill"><span class="dot"></span>Open to product design roles</span>
    <a class="btn btn--primary" href="#contact" data-menu-close>Let’s talk ${icon.arrow}</a>
    <div class="menu__foot"><span>${EMAIL}</span><a href="${LINKEDIN}" target="_blank" rel="noopener">LinkedIn</a></div>
  </div>
</div>

<main id="main">
  <section class="hero wrap" id="top" aria-label="Introduction">
    <div class="bento">
      <div class="card intro">
        <span class="pill" style="justify-self:start;width:fit-content"><span class="dot"></span>Open to product design roles</span>
        <h1 class="display">Product designer making complex products <span class="serif">feel simple.</span></h1>
        <div class="intro__bottom">
          <p class="lead">I’m Chimdi Nwawueze, a product designer in Sheffield, UK. For 4 years I’ve designed indoor navigation, social rewards, B2B e-commerce and agency websites — research-led, accessible, and built with developers.</p>
          <div class="ctas">
            <a class="btn btn--primary" href="#work">See my work ${icon.arrow}</a>
            <a class="btn btn--secondary" href="assets/cv/Chimdi_Nwawueze_CV.pdf" data-cv>Download CV</a>
          </div>
        </div>
      </div>
      <figure class="card portrait" style="margin:0">
        <picture>
          <source media="(max-width: 760px)" srcset="assets/img/chimdi-portrait-mobile.webp?v=2">
          ${img(base, 'chimdi-portrait', 'Portrait of Chimdi Nwawueze', { eager: true, v: 2 })}
        </picture>
        <figcaption class="portrait__cap"><b>Chimdi Demian Nwawueze</b><span>Product Designer · UX Researcher</span></figcaption>
      </figure>
      <div class="card tile tile--now">
        <span class="tile__label"><i></i><span class="mono">Currently</span></span>
        <div><p class="h3">UX / Project Lead at Mapii</p><small>Indoor navigation for hospitals, campuses and events — privacy-first and accessible by default.</small></div>
      </div>
      <div class="card tile tile--stat"><span class="tile__value tile__value--lime">4 yrs</span><small>Designing digital products, on top of a QA and testing background</small></div>
      <div class="card tile tile--stat"><span class="tile__value">−35%</span><small>Release errors at TradeBuza after structured testing and research</small></div>
      <div class="card tile tile--loc"><span class="tile__value" style="font-size:44px">Sheffield</span><small>United Kingdom · GMT<br>Open to remote &amp; hybrid</small></div>
      <div class="card toolkit"><span class="mono">Toolkit</span>${['Figma', 'FigJam', 'Adobe XD', 'Photoshop', 'Canva', 'Jira', 'Trello', 'HTML & CSS', 'AI-assisted design'].map((t) => `<span class="tag">${esc(t)}</span>`).join('')}</div>
    </div>
    <div class="teams">
      <span class="mono">Teams I’ve designed with</span>
      <ul>${['Mapii', 'Cliqki', 'Veemost', 'VeeStore', 'Phenix Solutions', 'Concilium Search', 'TradeBuza'].map((t) => `<li>${t}</li>`).join('')}</ul>
    </div>
  </section>

  <section class="section" id="work" aria-labelledby="work-title">
    <div class="wrap">
      <div class="section__head">
        <div><span class="mono">Selected work</span><h2 class="h1" id="work-title">Work I’m <span class="serif">proud of</span></h2></div>
        <p class="lead">Four products from the last four years — each one a real team, real users and real constraints — and a picture book I wrote from my research.</p>
      </div>
      <div class="projects">${projects.map(card).join('')}
      </div>
    </div>
  </section>

  <section class="section" id="experience" aria-labelledby="exp-title">
    <div class="wrap">
      <div class="section__head">
        <div><span class="mono">Experience</span><h2 class="h1" id="exp-title">4 years, <span class="serif">5 product teams</span></h2></div>
        <p class="lead">Product design across mobile, web and B2B — built on a QA background that makes me obsessive about the details. Several roles overlapped as contracts and part-time work.</p>
      </div>
      <div class="card chart" role="img" aria-label="Timeline of roles from 2021 to 2026">
        <div class="chart__inner">
          <div></div>
          <div class="chart__years mono">${[2021, 2022, 2023, 2024, 2025, 2026].map((y) => `<span>${y}</span>`).join('')}</div>${chartRows}
          <div class="chart__now" style="left:calc(var(--lw) + (100% - var(--lw)) * 0.993)"><span>Now</span></div>
        </div>
        <p class="mono chart__legend">Dashed bar: QA and testing role alongside design</p>
      </div>
      <div class="roles">${roleItems}
      </div>
    </div>
  </section>

  <section class="section section--raised" aria-labelledby="how-title">
    <div class="wrap">
      <div class="section__head">
        <div><span class="mono">How I work</span><h2 class="h1" id="how-title">Design starts with <span class="serif">listening</span></h2></div>
        <p class="lead">I understand people, context, constraints and behaviour before proposing anything — then design for clarity, accessibility and impact I can measure.</p>
      </div>
      <ol class="steps" style="list-style:none;margin:0;padding:0">
        ${[['Listen', 'Discovery workshops, interviews and behavioural research to understand what people actually need.'], ['Map', 'User journeys, service flows and competitor research turn messy requirements into a clear plan.'], ['Make', 'Wireframes to high-fidelity prototypes, on design systems that are accessible by default.'], ['Measure', 'Usability tests, UAT and evidence-based iteration — my QA roots keep every release tight.']].map(([t, d], i) => `<li class="step"><span class="mono">0${i + 1}</span><div><h3 class="h3">${t}</h3><p>${d}</p></div></li>`).join('\n        ')}
      </ol>
    </div>
  </section>

  <section class="section" id="about" aria-labelledby="about-title">
    <div class="wrap about">
      <div class="about__left">
        <span class="mono">About</span>
        <h2 class="h1" id="about-title">I’m a designer who <span class="serif">listens first.</span></h2>
        <p class="lead">I started out testing software, sitting between engineers, designers and the people using the product. That taught me how small UX gaps turn into real-world frustration — and pulled me into product design.</p>
        <p class="lead">Today I lead discovery, research and design end to end, and I use AI-powered tools for research synthesis, ideation and rapid prototyping.</p>
      </div>
      <div class="about__right">
        <div>
          <span class="mono">Education &amp; certification</span>
          <div class="edu">
            <div><b class="h4">BSc (Hons) Health &amp; Social Care Studies</b><span>Sheffield Hallam University · First Class Honours</span></div>
            <div><b class="h4">UX Design Certification</b><span>Microsoft</span></div>
          </div>
        </div>
        <div>
          <span class="mono">Core expertise</span>
          <div class="tags">${['UX research', 'Journey mapping', 'Service flows', 'Wireframing', 'Hi-fi prototyping', 'Usability testing', 'Design systems', 'Accessibility', 'Competitor research', 'Agile collaboration', 'Manual testing & UAT', 'AI-assisted workflows'].map((t) => `<span class="tag">${esc(t)}</span>`).join('')}</div>
        </div>
      </div>
    </div>
  </section>

  <section class="contact" id="contact" aria-labelledby="contact-title">
    <div class="wrap">
      <span class="mono">Contact</span>
      <h2 class="display" id="contact-title">Have a product that needs clarity? <span class="serif">Let’s talk.</span></h2>
      <div class="contact__actions">
        <button class="copy" type="button" data-copy="${EMAIL}" aria-label="Copy email address ${EMAIL}">${EMAIL}<span class="copy__chip">Copy</span></button>
        <a class="btn btn--secondary" href="${LINKEDIN}" target="_blank" rel="noopener">LinkedIn ${icon.arrow}</a>
        <a class="btn btn--secondary" href="assets/cv/Chimdi_Nwawueze_CV.pdf" data-cv>Download CV</a>
      </div>
      <footer class="footer">
        <span>© 2026 Chimdi Nwawueze · Sheffield, UK</span>
        <a class="btn btn--ghost" href="#top">Back to top ${icon.arrow}</a>
      </footer>
    </div>
  </section>
</main>
${foot(base)}`;
}

function research(r, brand) {
  const bars = (title, rows) => `
        <figure class="rchart">
          <figcaption class="h4">${esc(title)}</figcaption>
          <ul>${rows.map(([l, v]) => `<li title="${esc(l)}: ${v}%"><span class="rchart__label">${esc(l)}</span><span class="rchart__track"><span class="rchart__bar" style="width:${v}%"></span></span><span class="rchart__value">${v}%</span></li>`).join('')}</ul>
        </figure>`;
  return `<p class="lead">${esc(r.intro)}</p>
        <div class="rstats">${r.stats.map(([v, l]) => `<div class="card"><span class="h1" style="color:${brand}">${esc(v)}</span><p>${esc(l)}</p></div>`).join('')}</div>
        <div class="rcharts" style="--brand:${brand}">${r.charts.map(([t, rows]) => bars(t, rows)).join('')}</div>
        <p class="mono rnote">${esc(r.chartNote)}</p>
        <h3 class="h3 rhead">What people told me</h3>
        <p class="muted">Themes from 57 written stories about getting lost in a hospital or other large building.</p>
        <ul class="points">${r.themes.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
        <h3 class="h3 rhead">How the findings show up in the product</h3>
        <ol class="rmap">${r.mapping.map(([f, d]) => `<li class="card"><p>${esc(f)}</p><span class="rmap__arrow" aria-hidden="true">${icon.right}</span><p><b>${esc(d)}</b></p></li>`).join('')}</ol>
        <p class="muted rlimit">${esc(r.limit)}</p>`;
}

function casePage(p, i) {
  const base = '../';
  const next = projects[(i + 1) % projects.length];
  const cover = p.layout === 'phones'
    ? phones(base, p.hero, true)
    : p.layout === 'book' ? bookPages(base, p.hero, true)
    : `<div class="browser"><div class="browser__bar"><i></i><i></i><i></i></div><div class="scroller" tabindex="0" aria-label="${esc(p.hero[0][1])}, scrollable">${img(base, p.hero[0][0], p.hero[0][1], { eager: true })}</div></div>`;
  let n = 1;
  const chapter = (h, body) => `
    <div class="chapter">
      <div class="chapter__label"><span class="mono">0${n++}</span><h2 class="h2">${esc(h)}</h2></div>
      <div class="chapter__body">${body}</div>
    </div>`;
  const browsers = p.web.map(([k, a]) => `
    <div class="stage stage--gallery" style="--brand:${p.brand}"><span class="glow" aria-hidden="true"></span>
      <div class="browser"><div class="browser__bar"><i></i><i></i><i></i></div><div class="scroller" tabindex="0" aria-label="${esc(a)}, scrollable">${img(base, k, a)}</div></div>
    </div>`).join('');
  return `${head(base, { title: `${p.name} case study — Chimdi Nwawueze`, desc: p.summary, path: `work/${p.slug}.html` })}
<nav class="cbar" aria-label="Case study">
  <a class="btn btn--ghost" href="../index.html#work">${icon.left}<span>All work</span></a>
  <a class="logo" href="../index.html">chimdi<span>.</span></a>
  <span class="cbar__name">${esc(p.name)}</span>
  <a class="btn btn--secondary btn--sm" href="${next.slug}.html" aria-label="Next case study: ${esc(next.name)}"><span>Next: ${esc(next.name)}</span>${icon.right}</a>
</nav>
<main id="main" class="wrap">
  <header class="case-hero">
    <span class="mono">Case study ${p.idx} / ${String(projects.length).padStart(2, '0')}</span>
    <div class="tags">${p.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join('')}</div>
    <h1 class="display">${esc(p.title[0])}<span class="serif">${esc(p.title[1])}</span></h1>
    <p class="lead">${esc(p.summary)}</p>${p.cta ? `
    <div class="ctas"><a class="btn btn--primary" href="${p.cta[1]}" target="_blank" rel="noopener">${esc(p.cta[0])} ${icon.arrow}</a></div>` : ''}
    <dl class="meta">${p.facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
  </header>
  <div class="stage stage--cover" style="--brand:${p.brand}"><span class="glow" aria-hidden="true"></span>${cover}</div>
  <div class="story">${p.chapters.map(([h, b]) => chapter(h, `<p class="lead">${esc(b)}</p>`)).join('')}${p.research ? chapter('Research', research(p.research, p.brand)) : ''}${chapter('My role', `<ul class="points">${p.role.map((r) => `<li>${esc(r)}</li>`).join('')}</ul>`)}${chapter('Key decisions', '<p class="lead">The calls that shaped the product.</p>')}
    <div class="decisions">${p.decisions.map(([t, d], j) => `<div class="card decision"><span class="mono">0${j + 1}</span><h3 class="h3">${esc(t)}</h3><p>${esc(d)}</p></div>`).join('')}</div>${chapter(p.pages ? 'The book' : 'The product', `<p class="lead">${p.pages ? 'Swipe through some of the pages.' : p.phones.length ? 'Swipe through the screens, then scroll inside the web views to see full pages.' : 'Scroll inside each browser window to see the full page.'}</p>`)}${p.pages ? `
    <div>
      <div class="stage" style="--brand:${p.brand}"><span class="glow" aria-hidden="true"></span><div class="carousel" tabindex="0" aria-label="${esc(p.name)} pages, scroll sideways">${p.pages.map(([k, a]) => `<div class="bookpage">${img(base, k, a)}</div>`).join('')}</div></div>
      <p class="mono carousel-hint">Swipe for more pages</p>
    </div>` : ''}
    ${p.phones.length ? `<div>
      <div class="stage" style="--brand:${p.brand}"><span class="glow" aria-hidden="true"></span><div class="carousel" tabindex="0" aria-label="${esc(p.name)} screens, scroll sideways">${p.phones.map(([k, a]) => `<div class="phone">${img(base, k, a)}</div>`).join('')}</div></div>
      <p class="mono carousel-hint">Swipe for more screens</p>
    </div>` : ''}${browsers}${chapter('Impact', `<p class="lead" style="color:var(--text)">${esc(p.impact)}</p><div class="stats">${p.stats.map(([v, l]) => `<div><span class="h1">${esc(v)}</span><small>${esc(l)}</small></div>`).join('')}</div>${p.cta ? `<div class="ctas" style="margin-top:32px"><a class="btn btn--primary" href="${p.cta[1]}" target="_blank" rel="noopener">${esc(p.cta[0])} ${icon.arrow}</a></div>` : ''}`)}
  </div>
  <a class="card next" href="${next.slug}.html">
    <span><span class="mono">Next case study</span><span class="h1" style="display:block;margin-top:10px">${esc(next.name)}</span></span>
    <span class="next__arrow" aria-hidden="true">${icon.arrow}</span>
  </a>
  <footer class="footer" style="margin-top:0;margin-bottom:48px">
    <span>© 2026 Chimdi Nwawueze · Sheffield, UK</span>
    <span style="display:flex;gap:24px;flex-wrap:wrap"><a href="mailto:${EMAIL}">${EMAIL}</a><a href="../assets/cv/Chimdi_Nwawueze_CV.pdf" data-cv>Download CV</a></span>
  </footer>
</main>
${foot(base)}`;
}

mkdirSync(join(root, 'work'), { recursive: true });
writeFileSync(join(root, 'index.html'), homePage());
projects.forEach((p, i) => writeFileSync(join(root, 'work', `${p.slug}.html`), casePage(p, i)));
writeFileSync(join(root, '404.html'), `${head('/Portfolio/', { title: 'Page not found — Chimdi Nwawueze', desc: 'This page does not exist.', path: '404.html' })}
<main id="main" class="wrap case-hero" style="min-height:80vh;align-content:center">
  <span class="mono">404</span>
  <h1 class="display">This page doesn’t exist.</h1>
  <p class="lead">The link may be old or mistyped. Head back to the portfolio to see my work.</p>
  <div class="ctas"><a class="btn btn--primary" href="/Portfolio/">Go to the portfolio ${icon.arrow}</a></div>
</main>
</body></html>
`);
console.log('built', 1 + projects.length + 1, 'pages');

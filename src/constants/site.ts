/**
 * Single source of truth for the marketing site's content.
 * Section order and information architecture mirror the reference layout;
 * all identity, contact and project details are Achivora's own.
 */

import { PROJECTS } from '@/data/projects';

/**
 * The one place contact details are defined. Every phone number, email,
 * WhatsApp link and `tel:` / `mailto:` href on the site derives from here —
 * nothing is hard-coded in a component or page.
 */
const PHONE_DISPLAY = '+91 90261 70655';
const PHONE_E164 = '+919026170655';
const ADDRESS = 'A Block, Sector 62, Noida, Uttar Pradesh 201301, India';
const EMAIL = 'achivora9026@gmail.com';

/** WhatsApp chat on the one business number, opening with `message` typed in. */
export function whatsappLink(message = 'Hi Achivora, I want a quote for my project.') {
  return `https://wa.me/${PHONE_E164.replace('+', '')}?text=${encodeURIComponent(message)}`;
}

/** Main call to action, and the only thing the site says about price. */
export const CTA_LABEL = 'Get a Free Consultation';
export const PRICE_NOTE =
  'Price depends on your requirement — share your project and get a written estimate within 2 working days.';

export const SITE = {
  name: 'Achivora',
  legalName: 'Achivora Technologies Pvt. Ltd.',
  tagline: 'Transforming ideas into innovation',

  /** Display form, e.g. inside a link label. */
  phone: PHONE_DISPLAY,
  /** Dial form, for `tel:` hrefs. */
  phoneHref: `tel:${PHONE_E164}`,

  email: EMAIL,
  /** Kept as separate keys so copy can still say "sales" / "careers". */
  salesEmail: EMAIL,
  careerEmail: EMAIL,
  emailHref: `mailto:${EMAIL}`,

  /** General chat link, with a message ready to send. */
  whatsapp: whatsappLink(),

  businessHours: 'Monday - Friday: 9:00 AM - 6:00 PM',
  /** The one address format used everywhere, matching the Google Business Profile. */
  address: ADDRESS,
  /** Block-level pin supplied by the owner; there is no building number yet. */
  mapEmbed: 'https://www.google.com/maps?q=28.6262876,77.375038&z=16&output=embed',
  mapLink:
    'https://www.google.com/maps/place//data=!4m2!3m1!1s0x390ce5fe4a0b75d9:0x67dc41848d748a7c?entry=s&sa=X&ved=2ahUKEwiLtJGrhPOYAxUwUGwGHbjLEsMQ4kB6BAggEAA&hl=en',
  reviewLink: 'https://g.page/r/CXyKdI2EQdxnECE/review',
  offices: [
    {
      country: 'Head Office',
      icon: 'MapPin',
      address: ADDRESS,
    },
  ],
  /**
   * Only profiles that exist and are in use. Checked 27 Dec 2026: the
   * LinkedIn and X addresses had no page behind them and the YouTube channel
   * was empty, so they are left out until there is something to open.
   */
  social: {
    facebook: 'https://www.facebook.com/people/Achivora/61595656210489/',
    instagram: 'https://www.instagram.com/achivora9026/',
  },
};

/* ── Hero ────────────────────────────────────────────────────────────────── */

export const HERO = {
  /** Page H1: the local search phrase the home page targets. */
  h1: 'Website & App Development Company in Noida',
  body:
    'Custom websites, mobile apps, AI solutions and business software — designed, built and supported by one in-house team.',
  primaryCta: { label: 'Our Services', path: '/services' },
  secondaryCta: { label: CTA_LABEL, path: '/contact' },
};

/* ── About + stats ───────────────────────────────────────────────────────── */

export const VALUE_PROP = {
  eyebrow: 'About Achivora',
  title: 'Your website, app and software team in Noida',
  paragraphs: [
    'Achivora is a web design and software development company in Sector 62, Noida, working with businesses across India. Since 2024 we have helped startups and growing businesses launch websites, mobile apps, AI tools and business software that customers actually enjoy using.',
    'We start with your business goal, design around it, and only then pick the technology — so what we build is fast, secure, SEO-ready and yours to own.',
  ],
  highlights: [
    'Senior engineers on every project',
    'Fixed quotes agreed before work starts',
    'You own the code, design and hosting',
  ],
};

/**
 * Facts a visitor can check for themselves, not tallies. Client counts,
 * ratings and retention figures come back here once there is proof to link.
 */
export const FACTS = [
  { value: '2024', label: 'Building since' },
  { value: String(PROJECTS.length), label: 'Case studies to open' },
  { value: '2 days', label: 'To a written estimate' },
  { value: 'Yours', label: 'Code, design and hosting' },
];

/* ── Services (home page cards) ──────────────────────────────────────────── */

export const SERVICES = [
  {
    icon: 'Globe',
    title: 'Website Development & Design',
    description: 'Fast, mobile-friendly, SEO-ready websites and web applications built to bring in enquiries.',
    path: '/services/web-development',
    links: [
      { label: 'Web & UI/UX Design', path: '/services/web-design' },
      { label: 'WordPress & CMS', path: '/services/wordpress-development' },
      { label: 'E-commerce Stores', path: '/industries/e-commerce-development' },
    ],
  },
  {
    icon: 'Smartphone',
    title: 'Mobile App Development',
    description: 'Android, iOS, Flutter and React Native apps — from first idea to Play Store and App Store.',
    path: '/services/mobile-app-development',
    links: [
      { label: 'Food & Grocery Delivery Apps', path: '/industries/food-delivery-app-development' },
      { label: 'Taxi & Logistics Apps', path: '/industries/transportation-logistics' },
      { label: 'On-Demand Service Apps', path: '/industries/on-demand-app-development' },
    ],
  },
  {
    icon: 'Brain',
    title: 'AI Development',
    description: 'AI apps, chatbots, agents and automation that save time and make your software smarter.',
    path: '/solutions/ai-software-development',
    links: [
      { label: 'AI Agents & Chatbots', path: '/solutions/ai-agent-development' },
      { label: 'AI Integration & Automation', path: '/solutions/ai-software-development' },
    ],
  },
  {
    icon: 'Building2',
    title: 'CRM & Business Software',
    description: 'WhatsApp CRM, ERP, HRMS and custom software shaped around how your team actually works.',
    path: '/solutions',
    links: [
      { label: 'WhatsApp CRM', path: '/solutions/whatsapp-crm' },
      { label: 'Custom Software Development', path: '/solutions/custom-software-development' },
      { label: 'CRM Software', path: '/solutions/crm-development' },
      { label: 'ERP Software', path: '/solutions/custom-erp-software' },
      { label: 'HRMS & Payroll', path: '/solutions/hr-management-system' },
    ],
  },
  {
    icon: 'Boxes',
    title: 'SaaS & Product Development',
    description: 'MVPs, SaaS platforms and enterprise apps — validated fast, then built to scale.',
    path: '/solutions/software-product-development',
    links: [
      { label: 'Hire Dedicated Developers', path: '/solutions/it-staff-augmentation' },
      { label: 'Cloud & DevOps', path: '/services/cloud-consulting' },
    ],
  },
  {
    icon: 'TrendingUp',
    title: 'SEO & Digital Marketing',
    description: 'Technical and local SEO, Google and Meta ads and social media that turn traffic into leads.',
    path: '/services/seo-services',
    links: [
      { label: 'SEO Services', path: '/services/seo-services' },
      { label: 'Digital Marketing', path: '/services/digital-marketing' },
    ],
  },
];

/* ── Process ─────────────────────────────────────────────────────────────── */

export const PROCESS = [
  {
    title: 'Strategic Planning',
    description:
      'We understand your needs and create a clear plan before a single line of code is written.',
  },
  {
    title: 'UI/UX Design',
    description:
      'We design a clean, user-friendly layout that makes the product obvious to use.',
  },
  {
    title: 'Development',
    description:
      'Our team uses the right framework, features and tools to build it properly the first time.',
  },
  {
    title: 'Testing & QA',
    description:
      'We check everything carefully to make sure it is fast, secure and genuinely bug-free.',
  },
  {
    title: 'Launch & Support',
    description:
      'We launch your product and stay available for updates, monitoring and ongoing improvements.',
  },
];

/* ── FAQ (home page shows the first six, /faq shows all) ─────────────────── */

export const FAQS = [
  {
    q: 'What services does Achivora offer?',
    a: 'Website design and development, Android and iOS app development, AI development, custom business software (CRM, ERP, HRMS, POS), SaaS products, SEO and digital marketing — all from one in-house team in Noida.',
  },
  {
    q: 'How much does a website or app cost?',
    a: `${PRICE_NOTE} The quote is fixed before work starts, with no hidden costs.`,
  },
  {
    q: 'How long does a project take?',
    a: 'A business website usually takes 3–6 weeks. A mobile app or custom platform typically takes 2–6 months. You get a clear timeline in the proposal.',
  },
  {
    q: 'How does your development process work?',
    a: 'Five stages: planning, UI/UX design, development, testing and launch. You get one point of contact, a demo every two weeks and access to the working build throughout.',
  },
  {
    q: 'Do you provide support and maintenance after launch?',
    a: 'Yes. Support plans cover monitoring, bug fixes, security updates, backups and new features, with response times agreed in advance.',
  },
  {
    q: 'Will I own the code and design?',
    a: 'Yes. The code, designs, domain and hosting accounts are yours from day one. There is no lock-in.',
  },
  {
    q: 'Can we start small with an MVP?',
    a: 'Absolutely. We scope a focused first version, put it in front of real users and grow the product once the direction is proven.',
  },
  {
    q: 'Do you offer fixed-price or hourly billing?',
    a: 'Both. Fixed price suits a clearly defined scope; monthly or hourly billing suits ongoing development and changing requirements.',
  },
  {
    q: 'Can I hire dedicated developers?',
    a: 'Yes. You can hire full-time developers who join your stand-ups and tools, and scale the team up or down monthly.',
  },
  {
    q: 'Can you integrate with our existing systems?',
    a: 'Yes. We regularly connect CRMs, ERPs, Tally, payment gateways, WhatsApp and third-party APIs.',
  },
  {
    q: 'How do you make sure the software is secure and bug-free?',
    a: 'Code review on every change, automated tests, real-device QA, vulnerability scanning and load testing before launch.',
  },
  {
    q: 'How do I get started?',
    a: 'Fill in the contact form, call or WhatsApp us. We follow up with a short discovery call, then send a written proposal with scope, timeline and cost.',
  },
];

/* ── Enquiry form (same on Home and Contact) ─────────────────────────────── */

/** Service the visitor is after. Required field. */
export const SERVICE_OPTIONS = [
  'Website',
  'E-commerce',
  'App',
  'WhatsApp CRM',
  'CRM/ERP',
  'Custom software',
  'AI chatbot',
  'SEO/Marketing',
  'Other',
] as const;

/** Budget band, in rupees. Optional field. */
export const BUDGET_OPTIONS = [
  'Under ₹25,000',
  '₹25,000 – 1 lakh',
  '₹1 – 3 lakh',
  'Above ₹3 lakh',
] as const;

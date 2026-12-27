/**
 * Real apps Achivora has shipped, with screenshots from the live builds.
 * Each project lists the catalogue slugs it is shown on; the Industries index
 * shows all of them. Screenshots live in public/showcase/projects and have
 * any customer names, phone numbers, GST numbers and addresses blurred.
 */
export interface Project {
  key: string;
  name: string;
  industry: string;
  summary: string;
  platforms: string[];
  highlights: string[];
  screens: { src: string; label: string }[];
  /** Optional wide admin/web screenshot. */
  desktop?: { src: string; label: string };
  slugs: string[];
  /* Case-study facts only the client or owner can confirm. A section shows on
     the page once its field is filled in; nothing here is ever guessed. */
  client?: string;
  problem?: string;
  result?: string;
  liveUrl?: string;
}

const shot = (file: string, label: string) => ({ src: `/showcase/projects/${file}.webp`, label });

export const PROJECTS: Project[] = [
  {
    key: 'employee-portal',
    name: 'Employee Portal',
    industry: 'HR & Telecalling CRM',
    summary:
      'Attendance, live work timer and lead CRM for a telecalling team, with an admin panel for approvals, roles and audit logs.',
    platforms: ['Android app', 'Installable web app', 'Admin panel'],
    highlights: [
      'Check-in with live active / inactive work timer and break tracking',
      'Lead pipeline with new, follow-up, interested and converted stages',
      'Assigned work, leave approvals, late check-in requests and scores',
      'Admin dashboard with conversions, department data and audit log',
    ],
    screens: [
      shot('employee-portal-1', 'Employee dashboard'),
      shot('employee-portal-3', 'Live work timer'),
      shot('employee-portal-4', 'My leads'),
      shot('employee-portal-2', 'Assigned work'),
      shot('employee-portal-5', 'App menu'),
    ],
    desktop: shot('employee-portal-admin', 'Admin dashboard'),
    slugs: ['custom-software-development', 'hr-management-system', 'crm-development', 'whatsapp-crm', 'finance-insurance', 'small-business-website-design'],
  },
  {
    key: 'jyotessa',
    name: 'Jyotessa',
    industry: 'E-commerce · Handmade Candles',
    summary:
      'A branded shopping app for a handmade candle label: collections, product pages, wishlist, bag, coupons and order tracking.',
    platforms: ['Android app', 'Website', 'Store admin'],
    highlights: [
      'Branded splash, festive collections and category browsing',
      'Product pages with packs, ratings, add to bag and buy now',
      '"Follow & save" coupons and first-order discount codes',
      'Account with orders, wishlist, payment status and support',
    ],
    screens: [
      shot('jyotessa-1', 'Splash screen'),
      shot('jyotessa-2', 'Home'),
      shot('jyotessa-3', 'Categories'),
      shot('jyotessa-4', 'Product page'),
      shot('jyotessa-5', 'Account & orders'),
    ],
    slugs: ['e-commerce-development', 'small-business-website-design', 'mobile-app-development'],
  },
  {
    key: 'subkamyaab',
    name: 'Subkamyaab',
    industry: 'Jobs & Freelance Marketplace',
    summary:
      'A hiring platform with separate recruiter and candidate apps: job posts, internships, freelance projects, escrow wallet and chat.',
    platforms: ['Recruiter app', 'Candidate app', 'Admin panel'],
    highlights: [
      'Recruiters post jobs and projects and track applicants to hire',
      'Candidates find jobs, internships and freelance work',
      'Wallet with escrow balance and milestone payments',
      'In-app chat with voice and video call',
    ],
    screens: [
      shot('subkamyaab-1', 'Splash screen'),
      shot('subkamyaab-2', 'Recruiter home'),
      shot('subkamyaab-3', 'Job posts'),
      shot('subkamyaab-4', 'Projects'),
      shot('subkamyaab-6', 'Candidate home'),
      shot('subkamyaab-7', 'Jobs & internships'),
      shot('subkamyaab-8', 'Freelance projects'),
      shot('subkamyaab-9', 'Profile'),
      shot('subkamyaab-5', 'Chat'),
    ],
    slugs: ['on-demand-app-development', 'software-product-development', 'mobile-app-development'],
  },
  {
    key: 'dealer-orders',
    name: 'Dealer & Order Manager',
    industry: 'Manufacturing & B2B Distribution',
    summary:
      'Order management for a sanitaryware distributor: channel partners, company master, order approvals and team messaging.',
    platforms: ['Android app', 'Admin panel'],
    highlights: [
      'Channel partner and company records with GST and bank details',
      'Search, filters, PDF / Excel export and print',
      'Order created and approved notifications',
      'Built-in messaging between sales, partners and admin',
    ],
    screens: [
      shot('dealer-orders-1', 'Channel partners'),
      shot('dealer-orders-2', 'Company list'),
      shot('dealer-orders-3', 'Messages'),
    ],
    slugs: ['custom-software-development', 'manufacturing-website-design', 'custom-erp-software', 'crm-development'],
  },
  {
    key: 'whatsapp-sender',
    name: 'WhatsApp Bulk Sender',
    industry: 'Marketing Automation',
    summary:
      'An admin panel on the official WhatsApp Cloud API for approved-template campaigns, inbox replies and a marketing planner.',
    platforms: ['Installable web app'],
    highlights: [
      'Meta-approved templates and custom messages',
      'Paste or Excel import of numbers, with daily limits',
      'Inbox with delivered and read status',
      'Social media post planner and task calendar',
    ],
    screens: [shot('whatsapp-sender-1', 'Send campaign')],
    slugs: ['whatsapp-crm', 'digital-marketing', 'small-business-website-design'],
  },
];

/** Smaller copy of a screenshot, for cards and thumbnails. */
export const smallShot = (src: string) => src.replace('/projects/', '/projects/sm/');

export const projectPath = (p: Pick<Project, 'key'>) => `/portfolio/${p.key}`;

export const projectsFor = (slug: string) => PROJECTS.filter((p) => p.slugs.includes(slug));

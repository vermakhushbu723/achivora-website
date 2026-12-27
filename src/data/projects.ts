type WideShot = { src: string; label: string; height: number };

/**
 * Real apps and websites Achivora has built, with their own screenshots.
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
  /** Optional wide admin/web screenshot, with its pixel height at 1400 wide. */
  desktop?: WideShot;
  /** More wide screenshots, for projects that are websites. */
  webScreens?: WideShot[];
  slugs: string[];
  /* Case-study facts only the client or owner can confirm. A section shows on
     the page once its field is filled in; nothing here is ever guessed. */
  client?: string;
  problem?: string;
  result?: string;
  liveUrl?: string;
}

const wide = (file: string, label: string, height: number): WideShot => ({ ...shot(file, label), height });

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
    desktop: wide('employee-portal-admin', 'Admin dashboard', 428),
    slugs: ['custom-software-development', 'hr-management-system', 'crm-development', 'whatsapp-crm', 'finance-insurance', 'small-business-website-design'],
  },
  {
    key: 'iceclub',
    name: 'IceClub',
    industry: 'Ice Ordering & Delivery',
    summary:
      'Three connected apps for an ice supply business: customers order ice, dealers buy in bulk on credit, and riders handle pickup, delivery and collection.',
    platforms: ['Customer app', 'Dealer app', 'Rider app'],
    highlights: [
      'Customers shop by ice type, use offers and a wallet, plan quantities and subscribe',
      'Dealers see their own prices, repeat orders, and track credit limit and dues',
      'Dealer payments by UPI, bank, cheque or cash, with GST bills and ledger',
      'Riders manage factory pickup, deliveries, cash and UPI collection, and handover',
    ],
    screens: [
      shot('iceclub-home', 'Customer: home'),
      shot('iceclub-dealer-home', 'Dealer: dashboard'),
      shot('iceclub-rider-home', 'Rider: dashboard'),
      shot('iceclub-shop', 'Customer: shop'),
      shot('iceclub-wallet', 'Customer: wallet'),
      shot('iceclub-account', 'Customer: account'),
      shot('iceclub-dealer-products', 'Dealer: products'),
      shot('iceclub-dealer-orders', 'Dealer: orders'),
      shot('iceclub-dealer-payments', 'Dealer: payments'),
      shot('iceclub-dealer-menu', 'Dealer: menu'),
      shot('iceclub-rider-pickup', 'Rider: factory pickup'),
      shot('iceclub-rider-collection', 'Rider: collection'),
      shot('iceclub-rider-menu', 'Rider: menu'),
    ],
    slugs: ['mobile-app-development', 'on-demand-app-development', 'transportation-logistics', 'custom-software-development'],
  },
  {
    key: 'rai-group-erp',
    name: 'Rai Group ERP',
    industry: 'Custom Software · Multi-company ERP',
    summary:
      'Custom ERP software that runs several manufacturing and bullion companies from one login, covering production, stock, dispatch, accounts and staff.',
    platforms: ['Web software', 'Installable web app'],
    highlights: [
      'One dashboard for all companies, with new companies added any time',
      'Production, stock and warehouse, sales, dispatch and bag tracking',
      'Customer ledgers with credit limits, payments, purchases and expenses',
      'Employee and gold bullion records, on desktop and phone',
    ],
    screens: [
      shot('rai-erp-app-1', 'Dashboard on phone'),
      shot('rai-erp-app-2', 'Sales & dispatch'),
      shot('rai-erp-app-3', 'Customers'),
      shot('rai-erp-app-4', 'Companies'),
      shot('rai-erp-app-5', 'Add customer'),
    ],
    desktop: wide('rai-erp-admin', 'Group dashboard', 748),
    webScreens: [
      wide('rai-erp-customers', 'Customers and credit limits', 748),
      wide('rai-erp-stock', 'Add stock item', 748),
    ],
    slugs: ['custom-software-development', 'custom-erp-software', 'manufacturing-website-design'],
  },
  {
    key: 'mybillwill',
    name: 'mybillwill',
    industry: 'Custom Software · GST Billing',
    summary:
      'GST billing software for businesses that run more than one company: invoices, quotations, challans, payments and accounts in one place.',
    platforms: ['Web software', 'Installable web app'],
    highlights: [
      'Invoices, quotations, delivery challans and credit notes',
      'Several companies in one login, each with its own customers and products',
      'Payments by cash, UPI and bank, with expenses and an account book',
      'Alerts for due and overdue payments, plus reports and export',
    ],
    screens: [
      shot('mybillwill-app-1', 'Dashboard on phone'),
      shot('mybillwill-app-2', 'Invoices on phone'),
      shot('mybillwill-app-3', 'Payments received'),
      shot('mybillwill-app-4', 'More menu'),
    ],
    desktop: wide('mybillwill-admin', 'Billing dashboard', 783),
    webScreens: [
      wide('mybillwill-invoices', 'Invoices', 783),
      wide('mybillwill-products', 'Products and GST rates', 783),
    ],
    slugs: ['custom-software-development', 'custom-erp-software', 'small-business-website-design'],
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
    key: 'acharika',
    name: 'Acharika',
    industry: 'E-commerce · Homemade Pickles',
    summary:
      'An online store and app for homemade pickles with product search, combo packs, a shopping cart and order tracking. Traditional flavours meet modern web design.',
    platforms: ['Website', 'Mobile app'],
    highlights: [
      'Shop menu, combo packs and product search',
      'Checkout without an account, plus WhatsApp support',
      'Shopping cart and order tracking',
      'Food pairing and "how it is made" sections in Hinglish',
    ],
    screens: [
      shot('acharika-app-1', 'App home'),
      shot('acharika-app-2', 'Food pairing in the app'),
      shot('acharika-app-3', 'Process in the app'),
    ],
    desktop: wide('acharika-1', 'Acharika home page', 691),
    webScreens: [
      wide('acharika-3', 'Food pairing guide', 694),
      wide('acharika-2', 'How the pickle is made', 682),
    ],
    slugs: ['e-commerce-development', 'mobile-app-development', 'small-business-website-design', 'web-development', 'web-design'],
  },
  {
    key: 'gahna',
    name: 'Gahna',
    industry: 'E-commerce · Jewellery',
    summary:
      'A jewellery store website with gold, diamond and bridal collections, category browsing, wishlist and shopping bag.',
    platforms: ['Website'],
    highlights: [
      'Menu by gold, diamond, bridal and gifting',
      'Category pages for necklaces, earrings, rings, bangles and bracelets',
      'New arrivals with metal type, price and discount on every card',
      'Search, customer account, wishlist and bag',
    ],
    screens: [],
    desktop: wide('gahna-1', 'Gahna home page', 620),
    webScreens: [
      wide('gahna-2', 'Shop by category', 623),
      wide('gahna-3', 'New arrivals', 623),
    ],
    slugs: ['e-commerce-development', 'web-development', 'web-design'],
  },
  {
    key: 'roomrd',
    name: 'ROOMRD',
    industry: 'Rooms & Flatmates',
    summary:
      'A room and flatmate finder where people explore available rooms, check rent and details, match with a flatmate and chat in the app.',
    platforms: ['Mobile app', 'Installable web app'],
    highlights: [
      'Rooms with monthly rent, area, furnishing and bathroom details',
      'Match percentage based on lifestyle, such as food, sleep and pets',
      'Like or skip profiles, with a match when both sides agree',
      'In-app chat, plus location and filter options',
    ],
    screens: [
      shot('roomrd-2', 'Discover rooms'),
      shot('roomrd-1', 'Welcome'),
      shot('roomrd-3', 'Match'),
      shot('roomrd-4', 'Chat'),
    ],
    slugs: ['real-estate-web-development', 'mobile-app-development', 'on-demand-app-development'],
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

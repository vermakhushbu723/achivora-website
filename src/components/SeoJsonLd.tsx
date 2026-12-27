import { useRouterState } from '@tanstack/react-router';
import { useJsonLd, breadcrumbLd, type Crumb } from '@/lib/jsonLd';
import { findEntry, type CatalogSection } from '@/data/catalog';
import { CITIES } from '@/data/cities';
import { PROJECTS } from '@/data/projects';

/** Readable names for the fixed first path segment. */
const SECTION_NAME: Record<string, string> = {
  about: 'About',
  services: 'Services',
  solutions: 'Solutions',
  industries: 'Industries',
  locations: 'Locations',
  blog: 'Blog',
  portfolio: 'Portfolio',
  careers: 'Careers',
  contact: 'Contact',
  faq: 'FAQ',
  'new-year-offer': 'New Year Offer',
  'refund-policy': 'Refund & Cancellation Policy',
  'privacy-policy': 'Privacy Policy',
  'terms-conditions': 'Terms & Conditions',
  'thank-you': 'Thank You',
};

const titleCase = (slug: string) =>
  slug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

/** Prefer the hand-written label for a known catalogue or city slug. */
function leafName(section: string, slug: string): string {
  const entry = findEntry(section as CatalogSection, slug);
  if (entry) return entry.label;
  if (section === 'locations') {
    const city = CITIES.find((c) => c.slug === slug);
    if (city) return `Web Development in ${city.city}`;
  }
  if (section === 'portfolio') {
    const project = PROJECTS.find((p) => p.key === slug);
    if (project) return project.name;
  }
  return titleCase(slug);
}

/**
 * Emits a BreadcrumbList for every inner page from one place, so each route
 * gets structured breadcrumbs without repeating the markup. The home page and
 * admin panel are left out.
 */
export default function SeoJsonLd() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const clean = pathname.replace(/\/+$/, '') || '/';
  const segments = clean.split('/').filter(Boolean);

  let data: ReturnType<typeof breadcrumbLd> | null = null;
  if (segments.length && segments[0] !== 'admin') {
    const crumbs: Crumb[] = [{ name: 'Home', path: '/' }];
    const [section, slug] = segments;
    crumbs.push({ name: SECTION_NAME[section] ?? titleCase(section), path: `/${section}` });
    if (slug) crumbs.push({ name: leafName(section, slug), path: `/${section}/${slug}` });
    data = breadcrumbLd(crumbs);
  }

  useJsonLd('ld-breadcrumb', data);
  return null;
}

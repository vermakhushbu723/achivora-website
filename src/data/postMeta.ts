import type { Scene } from '@/components/media/Art';
import { CATALOG, entryPath, type CatalogEntry } from './catalog';
import type { BlogPost } from './blog';

/** Byline for posts that do not name a writer. */
const DEFAULT_AUTHOR = 'Achivora Team';

/** Illustration and matching service page for each blog category. */
const BY_CATEGORY: Record<string, { scene: Scene; service: string }> = {
  AI: { scene: 'ai', service: 'ai-software-development' },
  Blockchain: { scene: 'chain', service: 'blockchain-development' },
  Business: { scene: 'article', service: 'web-development' },
  'CRM and Automation': { scene: 'inbox', service: 'whatsapp-crm' },
  Design: { scene: 'design', service: 'web-design' },
  Development: { scene: 'code', service: 'web-development' },
  Ecommerce: { scene: 'shop', service: 'e-commerce-development' },
  IoT: { scene: 'iot', service: 'iot-app-development' },
  Marketing: { scene: 'ads', service: 'digital-marketing' },
  SEO: { scene: 'search', service: 'seo-services' },
  Social: { scene: 'chat', service: 'digital-marketing' },
};

/** Posts whose subject is narrower than their category. */
const BY_SLUG: Record<string, { scene: Scene; service: string }> = {
  'how-to-rank-leads-lead-scoring-for-indian-small-businesses-2026': { scene: 'crm', service: 'whatsapp-crm' },
  'crm-vs-excel-for-indian-small-businesses-2026': { scene: 'crm', service: 'crm-development' },
  'how-much-does-a-website-cost-in-india-in-2026': { scene: 'site', service: 'web-development' },
  'why-every-business-needs-a-website-in-2026': { scene: 'store', service: 'small-business-website-design' },
  'how-to-create-a-website-for-your-business': { scene: 'store', service: 'small-business-website-design' },
  'advantages-of-wordpress-for-business-websites': { scene: 'cms', service: 'wordpress-development' },
  'best-wordpress-plugins-for-e-commerce': { scene: 'cms', service: 'wordpress-development' },
  'digital-marketing-for-real-estate-in-india': { scene: 'property', service: 'real-estate-web-development' },
  'how-to-hire-the-right-web-developers': { scene: 'people', service: 'it-staff-augmentation' },
  'website-performance-optimization-techniques': { scene: 'tests', service: 'quality-assurance' },
  'what-is-a-single-page-application': { scene: 'saas', service: 'custom-software-development' },
  'how-to-make-your-website-fully-responsive': { scene: 'mobile', service: 'web-design' },
};

export function postMeta(post: BlogPost): {
  scene: Scene;
  author: string;
  service: CatalogEntry;
  servicePath: string;
} {
  const { scene, service } = BY_SLUG[post.slug] ?? BY_CATEGORY[post.category] ?? BY_CATEGORY.Business;
  const entry = CATALOG.find((e) => e.slug === service) ?? CATALOG[0];
  return { scene, author: post.author ?? DEFAULT_AUTHOR, service: entry, servicePath: entryPath(entry) };
}

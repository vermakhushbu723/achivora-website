import { useEffect } from 'react';
import { isServer, ssrHead } from './ssrHead';

export const ORIGIN = 'https://achivora.com';

/**
 * Inject a JSON-LD <script> for the current page and remove it on unmount or
 * when the data changes, so structured data never leaks from one route to the
 * next. `id` keeps multiple blocks (e.g. Service + BreadcrumbList) apart and
 * replaces any stale block with the same id.
 */
export function useJsonLd(id: string, data: unknown | null | undefined): void {
  const json = data ? JSON.stringify(data) : '';
  if (isServer && json) ssrHead.current.jsonLd.push({ id, json });
  useEffect(() => {
    if (!json) return;
    document.getElementById(id)?.remove();
    const el = document.createElement('script');
    el.type = 'application/ld+json';
    el.id = id;
    el.text = json;
    document.head.appendChild(el);
    return () => el.remove();
  }, [id, json]);
}

export type Crumb = { name: string; path: string };

/** schema.org BreadcrumbList from Home down to the current page. */
export function breadcrumbLd(crumbs: Crumb[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: `${ORIGIN}${c.path === '/' ? '/' : c.path.replace(/\/$/, '')}`,
    })),
  };
}

/** schema.org Service, tied to the organisation declared in index.html. */
export function serviceLd({
  name,
  serviceType,
  description,
  path,
}: {
  name: string;
  serviceType: string;
  description: string;
  path: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    serviceType,
    description,
    url: `${ORIGIN}${path}`,
    provider: { '@id': `${ORIGIN}/#organization` },
    areaServed: { '@type': 'Country', name: 'India' },
  };
}

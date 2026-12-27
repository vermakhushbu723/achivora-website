/**
 * Head tags collected while a page is rendered to static HTML. Effects do not
 * run there, so `usePageMeta` and `useJsonLd` leave their data here and
 * `scripts/build.mjs` writes it into the page. Unused in the browser.
 */
export interface SsrHead {
  title?: string;
  description?: string;
  url?: string;
  jsonLd: { id: string; json: string }[];
}

export const isServer = typeof window === 'undefined';

export const ssrHead: { current: SsrHead } = { current: { jsonLd: [] } };

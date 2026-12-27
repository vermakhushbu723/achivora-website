/**
 * Production build: the client bundle, then a static HTML file for
 * every URL in the sitemap, so page text and
 * links are in the source for search engines and for visitors without
 * JavaScript. React takes over the same markup's place once it loads.
 *
 * Pages are saved as `about.html`. `app.html` is the empty shell for routes
 * with no static page (admin, thank-you, unknown addresses), so nginx needs:
 *
 *   location = / { try_files /index.html =404; }
 *   location /   { try_files $uri $uri.html /app.html; }
 *
 *   npm run build -- [--outDir dist]
 */
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { build } from 'vite';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const flag = process.argv.indexOf('--outDir');
const OUT = resolve(ROOT, flag > -1 ? process.argv[flag + 1] : 'dist');
const SSR_DIR = resolve(ROOT, 'node_modules/.cache/achivora-ssr');

await build({ root: ROOT, build: { outDir: OUT, emptyOutDir: true } });
await build({
  root: ROOT,
  logLevel: 'warn',
  build: { ssr: 'src/entry-server.tsx', outDir: SSR_DIR, emptyOutDir: true, copyPublicDir: false },
});
const { render } = await import(pathToFileURL(resolve(SSR_DIR, 'entry-server.js')).href);

const template = readFileSync(resolve(OUT, 'index.html'), 'utf8');
writeFileSync(resolve(OUT, 'app.html'), template);
const paths = [...readFileSync(resolve(OUT, 'sitemap.xml'), 'utf8').matchAll(/<loc>https:\/\/[^/]+([^<]*)<\/loc>/g)].map(
  ([, path]) => path || '/',
);

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

function swap(html, pattern, value) {
  if (!pattern.test(html)) throw new Error(`prerender: index.html has no match for ${pattern}`);
  return html.replace(pattern, (_, before, after) => before + value + after);
}

for (const path of paths) {
  const { html, head } = await render(path);
  if (!head.title || !html.includes('<h1')) throw new Error(`prerender: ${path} rendered without a title or h1`);

  let page = swap(template, /(<title>)[^<]*(<\/title>)/, esc(head.title));
  page = swap(page, /(<link rel="canonical" href=")[^"]*(")/, esc(head.url));
  for (const [key, value] of [
    ['name="description"', head.description],
    ['property="og:url"', head.url],
    ['property="og:title"', head.title],
    ['property="og:description"', head.description],
    ['name="twitter:title"', head.title],
    ['name="twitter:description"', head.description],
  ]) {
    page = swap(page, new RegExp(`(<meta\\s+${key}\\s+content=")[^"]*(")`), esc(value));
  }
  const ld = head.jsonLd
    .map(({ id, json }) => `<script type="application/ld+json" id="${id}">${json.replace(/</g, '\\u003c')}</script>`)
    .join('\n');
  page = page.replace('</head>', () => `${ld}\n</head>`);
  page = page.replace('<div id="root"></div>', () => `<div id="root">${html}</div>`);

  const file = resolve(OUT, path === '/' ? 'index.html' : `${path.slice(1)}.html`);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, page);
}

rmSync(SSR_DIR, { recursive: true, force: true });
console.log(`prerender: ${paths.length} pages`);

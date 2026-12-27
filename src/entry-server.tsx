import { renderToString } from 'react-dom/server';
import { createMemoryHistory } from '@tanstack/react-router';
import App, { makeRouter } from './App';
import { ssrHead, type SsrHead } from './lib/ssrHead';

/** Render one public route to HTML, with the head tags its page asked for. */
export async function render(path: string): Promise<{ html: string; head: SsrHead }> {
  const router = makeRouter(createMemoryHistory({ initialEntries: [path] }));
  await router.load();
  ssrHead.current = { jsonLd: [] };
  const html = renderToString(<App router={router} />);
  return { html, head: ssrHead.current };
}

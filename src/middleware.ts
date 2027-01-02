import { defineMiddleware } from 'astro:middleware';
import { parseHTML } from 'linkedom';
// @ts-ignore - plain JS module
import { colorblock } from './theme/colorblock.mjs';
// @ts-ignore - plain JS module
import { i18n, langOf } from './i18n/i18n.mjs';
import { UNLISTED } from './data/unlisted';
// @ts-ignore - plain JS module
import { addLoader } from './theme/loader.mjs';

// Applies the color-block layout to every rendered HTML page.
// Runs per request in `astro dev` and once per page at build, so production stays static HTML.
export const onRequest = defineMiddleware(async (context, next) => {
  const response = await next();
  const type = response.headers.get('content-type') ?? '';
  if (!type.includes('text/html')) return response;
  const html = await response.text();
  const { document } = parseHTML(html);
  if (!document.body || !document.querySelector('main')) return new Response(html, response);
  // Hebrew pages (/he/...) are built from the English page, so the theme sees the English path
  const { he, path } = langOf(context.url.pathname);
  colorblock(document, he ? path : context.url.pathname);
  if (!UNLISTED.includes(path.replace(/^\//, ''))) i18n(document, context.url.pathname);
  addLoader(document, he);
  const out = '<!doctype html>\n' + document.documentElement.outerHTML;
  const headers = new Headers(response.headers);
  headers.delete('content-length');
  return new Response(out, { status: response.status, statusText: response.statusText, headers });
});

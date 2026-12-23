import type { APIRoute } from 'astro';
import { UNLISTED } from '../data/unlisted';

// Lists every page in src/pages so search engines can find each case study.
// New .astro pages are picked up on the next build with no change here.
const pages = import.meta.glob('./**/*.astro');

export const GET: APIRoute = () => {
  const urls = Object.keys(pages)
    .map((file) => file.replace(/^\.\//, '').replace(/\.astro$/, ''))
    .filter((path) => !path.split('/').some((part) => part.startsWith('_') || part.startsWith('[')) && path !== '404' && !UNLISTED.includes(path.replace(/\/index$/, '')))
    .map((path) => (path === 'index' ? '' : path.replace(/\/index$/, '') + '/'))
    .sort()
    .map((path) => `  <url><loc>https://jeremyhoover.ai/${path}</loc></url>`)
    .join('\n');

  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};

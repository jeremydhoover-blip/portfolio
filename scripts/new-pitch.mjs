// Starts an unlisted company page at public/<slug>/index.html from templates/pitch.html.
// Usage: node scripts/new-pitch.mjs <slug> "<page title>" ["<Company>"] ["<Role>"] ["#accent"]
// The page is served at https://jeremyhoover.ai/<slug>/ with noindex, no nav link, and no sitemap entry.
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';

const [slug, title, company = 'COMPANY', role = 'ROLE', accent = '#3b2fa6'] = process.argv.slice(2);
if (!slug || !title || !/^[a-z0-9-]+$/.test(slug)) {
  console.error('Usage: node scripts/new-pitch.mjs <slug> "<page title>" ["<Company>"] ["<Role>"] ["#accent"]\nThe slug is lowercase letters, digits and hyphens.');
  process.exit(1);
}
const dir = new URL(`../public/${slug}/`, import.meta.url);
const out = new URL('index.html', dir);
if (existsSync(out)) {
  console.error(`public/${slug}/index.html already exists. Edit it directly.`);
  process.exit(1);
}
const html = readFileSync(new URL('../templates/pitch.html', import.meta.url), 'utf8')
  .replaceAll('{{SLUG}}', slug)
  .replaceAll('{{TITLE}}', title)
  .replaceAll('{{COMPANY}}', company)
  .replaceAll('{{ROLE}}', role)
  .replaceAll('{{ACCENT}}', accent);
mkdirSync(dir, { recursive: true });
writeFileSync(out, html);
console.log(`Created public/${slug}/index.html. It will be live at https://jeremyhoover.ai/${slug}/ after merge.`);

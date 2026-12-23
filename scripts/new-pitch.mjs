// Starts an unlisted company page at src/pages/<slug>.astro from templates/pitch.astro.
// Usage: node scripts/new-pitch.mjs <slug> "<Company>" "<Role>"
// The page uses the site's colour-block design (src/components/Pitch.astro) and is served at
// https://jeremyhoover.ai/<slug>/ with noindex, no nav link, and no sitemap entry.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';

const [slug, company = 'COMPANY', role = 'ROLE'] = process.argv.slice(2);
if (!slug || !/^[a-z0-9-]+$/.test(slug)) {
  console.error('Usage: node scripts/new-pitch.mjs <slug> "<Company>" "<Role>"\nThe slug is lowercase letters, digits and hyphens.');
  process.exit(1);
}
const out = new URL(`../src/pages/${slug}.astro`, import.meta.url);
if (existsSync(out)) { console.error(`src/pages/${slug}.astro already exists. Edit it directly.`); process.exit(1); }
const page = readFileSync(new URL('../templates/pitch.astro', import.meta.url), 'utf8')
  .replaceAll('{{SLUG}}', slug).replaceAll('{{COMPANY}}', company).replaceAll('{{ROLE}}', role);
writeFileSync(out, page);
const listUrl = new URL('../src/data/unlisted.ts', import.meta.url);
const list = readFileSync(listUrl, 'utf8');
if (!list.includes(`'${slug}'`)) writeFileSync(listUrl, list.replace(/\];/, (m) => `, '${slug}'];`).replace("[, '", "['"));
console.log(`Created src/pages/${slug}.astro and listed it in src/data/unlisted.ts. Live at https://jeremyhoover.ai/${slug}/ after merge.`);

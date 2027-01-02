// English/Hebrew switch for the site.
// English pages stay as they are and get the talking-globe link in the header.
// Hebrew pages (/he/, /he/film, /he/about) render the English page, then this file swaps in the Hebrew text from he-text.mjs,
// turns the page right to left, points links at the Hebrew pages where one exists, and plays the Hebrew-subtitled film.
// Runs server-side from src/middleware.ts after the color-block theme, so the shipped HTML is static.
import { HE } from './he-text.mjs';

// English paths that have a Hebrew version. Anything else (case studies, company pages) stays English only.
export const HE_PAGES = ['/', '/film', '/about'];
export const HE_FILM = '/film/the-silent-treatment-v10b-he.mp4';
// the trailer with Hebrew subtitles; empty until it's ready, and then the Hebrew pages show the full film only, with no Trailer / Full film switch
export const HE_TRAILER = '/film/the-silent-treatment-trailer-v11-he.mp4';
const TITLES = {
  '/': 'ג׳רמי הובר | מעצב תוכן בכיר ל-AI ולכלים למפתחים',
  '/film': 'טיפול בשתיקה | סרט קצר מאת ג׳רמי הובר',
  '/about': 'עליי | ג׳רמי הובר',
};
const DESCRIPTION = 'ג׳רמי הובר הוא מעצב תוכן בכיר ל-AI במיקרוסופט. הוא מעצב שיחות, פרומפטים, סקילז לסוכנים ותוכן לסוכני AI ולכלים למפתחים.';
const SITE = 'https://jeremyhoover.ai';

// '/he/film/' -> { he: true, path: '/film' }; '/work/x/' -> { he: false, path: '/work/x' }
export function langOf(pathname) {
  const p = pathname.replace(/\.html$/, '').replace(/\/index$/, '').replace(/\/$/, '') || '/';
  if (p === '/he' || p.startsWith('/he/')) return { he: true, path: p.slice(3) || '/' };
  return { he: false, path: p };
}
const heUrl = (p) => (p === '/' ? '/he/' : `/he${p}`);

// The talking globe: a stained-glass globe with a speech bubble holding the first letter of the other language.
let gid = 0;
export function globeSvg(letter) {
  const id = `lg${gid++}`;
  const font = letter === 'A' ? "'Fraunces',Georgia,serif" : "'Frank Ruhl Libre',serif";
  return `<svg class="lg" viewBox="0 0 66 58" width="48" height="42" aria-hidden="true" focusable="false"><clipPath id="${id}"><circle cx="23" cy="34" r="19"/></clipPath><circle cx="23" cy="34" r="21.2" fill="#f6eedf"/><circle cx="23" cy="34" r="19" fill="#2d62c9"/><g clip-path="url(#${id})" stroke="#141414" stroke-width="2.2" stroke-linejoin="round"><path d="M23 13.3Q12.6 34 23 54.7" fill="none" stroke-width="1.7"/><polygon points="6.6,24.4 14.4,21.8 17.9,27 13.5,32.1 17,38.2 14.4,47.7 10.9,46 7.5,37.3 4,32.1" fill="#78b13b"/><polygon points="25.6,16.2 34.3,17.1 37.7,23.2 31.7,25.8 33.4,34.4 28.2,43.1 25.6,36.2 26.5,28.4 23.9,22.3" fill="#78b13b"/><polygon points="35.1,26.7 42,25.8 42,33.6 36.8,32.7" fill="#f4c21b"/></g><circle cx="23" cy="34" r="19" fill="none" stroke="#141414" stroke-width="2.8"/><path d="M38 3L63 5L61 26L49 26L41 34L43 26L37 25Z" fill="#f4c21b" stroke="#141414" stroke-width="3" stroke-linejoin="round"/><text x="50" y="22" text-anchor="middle" font-family="${font}" font-weight="900" font-size="18" fill="#141414">${letter}</text></svg>`;
}

export function i18n(document, pathname) {
  const { he, path } = langOf(pathname);
  const nav = document.querySelector('.nav__inner');
  const has = HE_PAGES.includes(path);
  const head = document.head;
  if (!he) {
    if (!nav) return;
    // English page: globe to the Hebrew version of this page, or to the Hebrew home page when this page has none yet
    nav.insertAdjacentHTML('beforeend', `<a class="lang-globe" href="${has ? heUrl(path) : '/he/'}" hreflang="he" lang="he" aria-label="עברית: לאתר בעברית">${globeSvg('א')}<span>עברית</span></a>`);
    head.insertAdjacentHTML('beforeend', '<link href="https://fonts.googleapis.com/css2?family=Frank+Ruhl+Libre:wght@900&text=%D7%90&display=swap" rel="stylesheet" />');
    if (has) head.insertAdjacentHTML('beforeend', `<link rel="alternate" hreflang="en" href="${SITE}${path === '/' ? '/' : path + '/'}" /><link rel="alternate" hreflang="he" href="${SITE}${heUrl(path)}${path === '/' ? '' : '/'}" />`);
    return;
  }

  // Hebrew page
  const html = document.documentElement;
  html.setAttribute('lang', 'he');
  html.setAttribute('dir', 'rtl');
  // the globe already leads to English: keep browsers from machine-translating the Hebrew pages
  html.setAttribute('translate', 'no');
  head.insertAdjacentHTML('beforeend', '<meta name="google" content="notranslate" />');
  document.body.classList.add('lang-he');
  head.insertAdjacentHTML('beforeend', '<link href="https://fonts.googleapis.com/css2?family=Frank+Ruhl+Libre:wght@700;900&family=Heebo:wght@400;500;600;700;800&display=swap" rel="stylesheet" />');
  // the wording is still a draft: keep search engines off the Hebrew pages for now
  if (!head.querySelector('meta[name="robots"]')) head.insertAdjacentHTML('beforeend', '<meta name="robots" content="noindex" />');
  const title = TITLES[path];
  if (title) {
    const t = head.querySelector('title'); if (t) t.textContent = title;
    head.querySelectorAll('meta[property="og:title"], meta[name="twitter:title"]').forEach((m) => m.setAttribute('content', title));
  }
  // the film page keeps its own description, in Hebrew from he-text.mjs; every other page uses DESCRIPTION
  head.querySelectorAll('meta[name="description"], meta[property="og:description"], meta[name="twitter:description"]').forEach((m) => m.setAttribute('content', path === '/film' ? (HE[(m.getAttribute('content') || '').trim()] ?? m.getAttribute('content')) : DESCRIPTION));
  head.insertAdjacentHTML('beforeend', '<meta property="og:locale" content="he_IL" />');

  // headings split over several text nodes first, before the single words in them are swapped one by one
  document.querySelectorAll('h1, h2, h3').forEach((h) => { if (h.textContent.replace(/\s+/g, ' ').trim() === 'Education & recognition') h.textContent = HE['Education & recognition']; });
  // swap text: every text node whose trimmed text is a key in HE
  const walker = document.createTreeWalker(document.body, 4);
  const nodes = []; let n;
  while ((n = walker.nextNode())) nodes.push(n);
  for (const node of nodes) {
    const parent = node.parentElement;
    if (!parent || parent.closest('script,style,svg')) continue;
    const t = node.textContent.trim();
    if (!t) continue;
    if (HE[t] !== undefined) {
      // a word joiner after "ב-" keeps the prefix on the same line as the English word it joins
      let h = HE[t].replace(/([\u05D0-\u05EA])-([A-Za-z0-9])/g, '$1-\u2060$2');
      // a right-to-left mark keeps lines that start with an English word or a number in Hebrew order
      if (/^[A-Za-z0-9]/.test(h) || /^· [A-Za-z]/.test(h)) h = '\u200F' + h;
      node.textContent = node.textContent.replace(t, h);
    } else if (/[A-Za-z]{3}/.test(t) && parent.tagName !== 'BDI') {
      // English left as is (quotes, article titles, names): isolate it so it reads left to right
      // while the line itself stays right-aligned with the Hebrew around it
      const bdi = document.createElement('bdi');
      node.replaceWith(bdi);
      bdi.appendChild(node);
    }
  }
  const name = HE['Jeremy Hoover'];
  document.querySelectorAll('img[alt="Jeremy Hoover"]').forEach((i) => i.setAttribute('alt', name));
  document.querySelector('.nav__logo')?.setAttribute('aria-label', `${name}, דף הבית`);
  const tog = document.querySelector('.nav__toggle'); if (tog) tog.setAttribute('aria-label', 'פתיחת התפריט');

  // links: to the Hebrew page where there is one; case studies and other pages stay English
  document.querySelectorAll('a[href^="/"]').forEach((a) => {
    const href = a.getAttribute('href');
    const m = href.match(/^([^#?]*)([#?].*)?$/);
    const p = (m[1].replace(/\/$/, '') || '/');
    if (HE_PAGES.includes(p) && !href.startsWith('/he')) a.setAttribute('href', heUrl(p) + (m[2] || ''));
  });

  // the film plays the copy with Hebrew subtitles
  if (!HE_TRAILER) document.querySelectorAll('.pz-tg').forEach((t) => t.remove());
  document.querySelectorAll('.pz-tg__b[data-v="full"]').forEach((b) => b.setAttribute('data-src', HE_FILM));
  document.querySelectorAll('.pz-tg__b[data-v="trailer"]').forEach((b) => b.setAttribute('data-src', HE_TRAILER));
  document.querySelectorAll('video.pz-film__v').forEach((v) => { v.setAttribute('src', document.querySelector('.pz-tg__b[data-v="trailer"][aria-pressed="true"]') ? HE_TRAILER : HE_FILM); v.setAttribute('aria-label', 'טיפול בשתיקה, סרט קצר מאת ג׳רמי הובר'); });
  document.querySelectorAll('.pz-film__play').forEach((b) => b.setAttribute('aria-label', 'הפעלת הסרט טיפול בשתיקה'));
  document.querySelectorAll('[data-film]').forEach((b) => b.setAttribute('data-loading', 'טוען את הסרט'));
  document.querySelectorAll('[data-pz-copy]').forEach((b) => b.setAttribute('aria-label', 'העתקת הפרומפט לסוכן ה-AI שלכם'));

  head.insertAdjacentHTML('beforeend', `<link rel="alternate" hreflang="en" href="${SITE}${path === '/' ? '/' : path + '/'}" /><link rel="alternate" hreflang="he" href="${SITE}${heUrl(path)}${path === '/' ? '' : '/'}" />`);
  if (nav) nav.insertAdjacentHTML('beforeend', `<a class="lang-globe" href="${path === '/' ? '/' : path}" hreflang="en" lang="en" aria-label="English: switch to English">${globeSvg('A')}<span>English</span></a>`);
}

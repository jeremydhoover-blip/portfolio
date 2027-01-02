// Puzzle home: the whole home page is one sheet of flat-color glass pieces held together by black lead.
// Each section is a piece. Neighboring pieces share corners, so they lock together with no filler.
// Built server-side from the page's own copy (src/pages/index.astro); PUZZLE_JS draws the glass in the browser.

import { filmBlock } from '../data/film.mjs';

const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const firstSentence = (t) => (t || '').trim().split(/(?<=[.!?])\s/)[0];

export function puzzleHome(document, { prompt, icons, name, pitch }) {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const txt = (s, r) => ($(s, r)?.textContent || '').trim();
  const main = $('main');
  const cards = $$('.projects__grid .project');
  const card = (c) => ({ href: c.getAttribute('href'), title: txt('h3', c), point: ($('.project__points li', c)?.innerHTML.trim() || '').replace(/<\/?(strong|b)>/g, '') });
  const [c0, c1, ...rest] = cards.map(card);
  const hcs = $('.hcs'), hcsPs = $$('.hcs__content > p', hcs);
  const hcsLinks = $$('.hcs__links a', hcs).map((a) => a.getAttribute('href'));
  const prog = $('.program'), progLink = $('.section-header__link', prog)?.getAttribute('href') || '#';
  const orgP = $('.program__org p', prog);
  const orgRole = orgP ? orgP.childNodes[0].textContent.trim() : 'Creator and instructor';
  const orgName = txt('.program__org p span', prog);
  const topics = $$('.program__topics li', prog).map((li) => li.textContent.trim());
  const pqs = $$('.pq', prog).map((f) => ({ q: txt('blockquote', f), name: txt('figcaption strong', f), role: txt('figcaption small', f) }));
  const groups = $$('.writing__group').map((g) => ({
    src: txt('.writing__src', g),
    items: $$(':scope > ul > li > a', g).map((a) => ({ href: a.getAttribute('href'), t: txt('span', a) || a.textContent.trim() })),
    more: $('.writing__more', g), dialog: $('dialog', g),
  }));
  const exp = $$('.exp__item').map((it) => ({ co: txt('.exp__company', it), when: txt('.exp__period', it), title: txt('.exp__title', it), desc: txt('.exp__desc', it) }));
  const expLink = $('.experience .section-header__link')?.getAttribute('href') || '/about';
  const edu = $$('.cred-card dl > div').map((d) => ({ dt: txt('dt', d), dd: txt('dd', d) }));
  const recs = $$('.recommendation-card').map((f) => ({ q: firstSentence(txt('blockquote p', f)).replace(/^Jeremy Hoover is/, 'Jeremy is'), name: txt('figcaption strong', f), role: txt('figcaption small', f).replace(' · ', ', ') }));
  const contact = $('.contact'), mail = $('.contact__cta a[href^="mailto:"]', contact)?.getAttribute('href') || '#', li = $('.contact__cta a[href*="linkedin"]', contact)?.getAttribute('href') || '#';
  const contactP = txt('.contact__inner p', contact);
  const recUrl = 'https://www.linkedin.com/in/jeremydhoover/details/recommendations/';
  const ext = 'target="_blank" rel="noopener"';
  const chip = '<span class="pz-chip" aria-hidden="true"><svg viewBox="0 0 132 34" preserveAspectRatio="none"><polygon points="6,3 129,1 126,31 2,33" fill="#141414" stroke="#141414" stroke-width="3" stroke-linejoin="round"/></svg><span>Case study</span></span>';
  const read = (label = 'Read case study') => `<span class="pz-link">${label} ↗</span>`;

  const pieces = [
    // reading order matches the screen: Hi, the lead case study, the film, the agent, then More case studies
    `<div class="pc pz-note" data-mw="r" data-c="Y" data-mc="B" data-mshape="C:62%,-40 r-40,-40 r-40,b30" data-keep="1" data-alt="C" style="grid-area:N"><h1 class="pz-serif pz-note__h1">Hi, I’m Jeremy</h1><p class="pz-note__p">${esc(name.replace(/\.$/, '') + ': ' + pitch.charAt(0).toLowerCase() + pitch.slice(1))}</p><p class="pz-note__links"><a class="pz-btn" href="#projects">See the work ↓</a><a class="pz-btn pz-btn--light" href="/about">About me</a></p></div>`,
    `<a class="pc pz-feat" data-c="B" data-alt="R" style="grid-area:F" href="${esc(c0.href)}">${chip}<h2 class="pz-serif pz-feat__h">${esc(c0.title)}</h2><p class="pz-sub">${c0.point.replace("engineers use", "engineers at Microsoft use")}</p>${read()}</a>`,
    // the film: plays in its own block, after the hero row
    filmBlock(),
    // beside the film: a link to the film page and a colored shard
    `<a class="pc pz-filmlink" data-c="Y" data-keep="1" data-dshape=";" data-jg="film" data-mshape="G:-40,-40 54,-40 22,b-40 -40,b-40" style="grid-area:fl" href="/film"><h2 class="pz-serif pz-it pz-h2">My short film</h2><p class="pz-sub">The story of a seemingly ordinary man in a seemingly ordinary town, where everyone knows the next word. They’re as polite as they are confident and could go on all day. The only problem is, nobody knows what they’re saying.</p><span class="pz-link">See the film page ↗</span></a>`,
    `<div class="pc pz-filmshard" data-c="R" data-dmerge="1" style="grid-area:fs" aria-hidden="true"></div>`,
    `<div class="pc pz-agent" data-c="R" data-calm="1" style="grid-area:A" role="button" tabindex="0" data-pz-copy="${esc(prompt)}" aria-label="Copy the Jeremy Hoover portfolio skill prompt for your AI agent">
      <div class="pz-agent__row"><div class="z pz-agent__tag" data-z="Y">Give this to<br>your AI agent</div><div class="z pz-agent__icons" data-z="B"><span class="pz-agent__works">Works with</span>${icons}</div></div>
      <div class="pz-agent__row pz-agent__row--cmd"><div class="z pz-agent__cmd" data-z="C"><code class="pz-agent__code"><span class="pz-agent__dollar" aria-hidden="true">$</span> <span class="pz-agent__line">${esc(prompt.replace('https://', ''))}</span></code></div><div class="z pz-agent__copy" data-z="R"><i class="pz-agent__key"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M8 8h11v13H8zM5 3h11v3H8a3 3 0 0 0-3 3v9H5z" fill="currentColor"/></svg><span>Copy</span></i></div></div>
    </div>`,
    `<div class="pc pz-title" data-mw="r" data-c="B" data-dcut="0.78,0.86,-0.45,C" style="grid-area:T" id="projects"><h2 class="pz-serif pz-it pz-h2">More case studies</h2></div>`,
    // the hackathon card is the first of More case studies
    `<a class="pc pz-case" data-c="Y" data-mw="r" data-dshape="${H_SHAPE}" style="grid-area:H" href="${esc(c1.href)}">${chip}<h3 class="pz-serif">${esc(c1.title)}</h3><p class="pz-sub">${c1.point.replace("Best Use of AI,", "Best Use of AI at Microsoft,")}</p>${read()}</a>`,
    ...rest.slice(0, 4).map((c, i) => `<a class="pc pz-case" data-mw="${['t', 'b', 'r', 't'][i]}" data-c="${'RYGB'[i]}"${CASE_SHAPE[i] ? ' data-dshape="' + CASE_SHAPE[i] + '"' : ''}${i === 1 ? ' data-mshape="B:-40,-40 l44,-40 l18,b-40 -40,b-40"' : ''} style="grid-area:m${i + 1}" href="${esc(c.href)}">${chip}<h3 class="pz-serif">${esc(c.title)}</h3><p class="pz-sub">${c.point}</p>${read('Read case study')}</a>`),
    `<div class="pc pz-group pz-group--prog" data-c="Y" style="grid-area:P" id="program"><div class="z pz-zone pz-zone--prog" data-z="Y" data-mpanes="1" style="grid-area:P"><h2 class="pz-serif pz-prog__h">Technical Content Designer Program</h2><p class="pz-small"><b>${esc(orgRole)}</b> · ${esc(orgName)}</p>
      <p class="pz-sub">${esc(txt('.program__summary', prog))}</p><p class="pz-tags">${topics.map((t) => `<span class="pz-tag">${esc(t)}</span>`).join('')}</p><p class="pz-prog__more"><a class="pz-btn" href="${esc(progLink)}" ${ext}>Explore the program ↗</a></p></div>
      ${pqs.slice(0, 2).map((q, i) => `<figure class="z pz-zone pz-pq" data-z="${i ? 'B' : 'C'}"${i ? ' data-mpanes="1"' : ''} style="grid-area:${i ? 'R' : 'Q'}"><p class="pz-stars" aria-label="5 out of 5 stars">★★★★★</p><blockquote class="pz-serif pz-q">${esc(q.q)}</blockquote><figcaption class="pz-small"><b>${esc(q.name)}</b> · ${esc(q.role)}</figcaption></figure>`).join('')}</div>`,
    `<div class="pc" data-mw="b" data-c="G" data-keep="1" style="grid-area:W" id="writing"><h2 class="pz-serif pz-it pz-h2">Published articles</h2><div class="pz-cols">${groups.map((g, i) => `<div class="pz-col" data-g="${i}">${g.items.map((a) => `<a class="pz-art" href="${esc(a.href)}" ${ext}>${esc(a.t)} <span aria-hidden="true">↗</span></a>`).join('')}</div>`).join('')}</div></div>`,
    `<div class="pc" data-mw="t" data-c="Y" data-keep="1" style="grid-area:X" id="experience"><div class="pz-head"><h2 class="pz-serif pz-it pz-h2">Experience</h2><a class="pz-link" href="${esc(expLink)}">Full background ↗</a></div>
      ${exp.map((e) => `<div class="pz-exp"><p class="pz-exp__top"><b class="pz-serif">${esc(e.co)}</b><b>${esc(e.when)}</b></p><p class="pz-exp__title">${esc(e.title)}</p><p class="pz-exp__desc">${esc(e.desc)}</p></div>`).join('')}</div>`,
    `<div class="pc" data-mw="r" data-c="B" data-keep="1" style="grid-area:D" id="education"><h3 class="pz-serif pz-it pz-edu__h">Education &amp; recognition</h3>${edu.map((e) => `<p class="pz-edu__dt">${esc(e.dt)}</p><p class="pz-edu__dd">${esc(e.dd)}</p>`).join('')}</div>`,
    ...recs.slice(0, 2).map((r, i) => `<figure class="pc pz-rec" data-c="${i ? 'R' : 'B'}" data-mpanes="1" style="grid-area:${i ? 'L' : 'K'}"${i ? '' : ' id="recommendations"'}>${i ? '' : '<h2 class="pz-serif pz-it pz-h2">From colleagues</h2>'}<blockquote class="pz-serif pz-rec__q">“${esc(r.q)}”</blockquote><figcaption class="pz-small"><b>${esc(r.name)}</b> · ${esc(r.role)}</figcaption><a class="pz-link" href="${recUrl}" ${ext}>Read recommendation ↗</a></figure>`),
    // Things I've built: Fievel and the Content Design Report share one piece.
    `<div class="pc pz-built__intro" data-c="C" style="grid-area:V" id="open-source"><h2 class="pz-serif pz-it pz-h2">Things I’ve built</h2><p class="pz-built__lede">Side projects for the content design community. I design, build, and maintain both with AI coding agents.</p></div>`,
    `<div class="pc pz-built" data-c="G" style="grid-area:S"><h3 class="pz-serif pz-built__h"><img class="pz-fv__logo" src="/images/fievel-logo.png" alt="" width="56" height="56">Fievel</h3><p class="pz-built__p">Your AI content systems architect. A plugin for Claude Code, Codex, and GitHub Copilot that helps content designers turn their standards, sources, and AI behavior into a content system they own.</p><p class="pz-built__facts"><span>6 skills</span><span>7-stage workflow</span><span>MCP server</span></p><p><a class="pz-btn" href="${esc(hcsLinks[0] || 'https://fievel.ai/')}" ${ext}>Visit fievel.ai ↗</a><a class="pz-btn pz-btn--light" href="${esc(hcsLinks[1] || '#')}" ${ext}>View on GitHub</a></p></div>`,
    `<div class="pc pz-built" data-c="B" style="grid-area:U" id="content-design-report"><h3 class="pz-serif pz-built__h"><span class="pz-cdr__logo" aria-hidden="true"><svg viewBox="0 0 122 122"><g transform="translate(-9.66 -9.66) scale(1.1040)"><path d="M52 20.81A40 40 0 0 0 52 99.19L52 88.91A30 30 0 0 1 52 31.09Z" fill="#141414" stroke="#141414" stroke-width="8" stroke-linejoin="round"/><path d="M68 20.81A40 40 0 0 1 68 99.19Z" fill="#2d62c9" stroke="#141414" stroke-width="8" stroke-linejoin="round"/></g></svg></span>Content Design Report</h3><p class="pz-built__p">An ongoing analysis of content design, built from job postings, surveys, research, and voices from the community. It answers what content designers keep asking: is the field growing, what does it pay, and where can I go next?</p><p class="pz-built__facts"><span>Quick answers</span><span>Sources A–Z</span><span>Agent-ready</span></p><p><a class="pz-btn pz-btn--y" href="https://contentdesignreport.com" ${ext}>Read the report ↗</a></p></div>`,
    `<div class="pc" data-mw="r" data-c="R" data-alt="B" style="grid-area:Z" id="contact"><h2 class="pz-serif pz-it pz-cta__h">Let’s build something together</h2><p class="pz-sub">${esc(contactP)}</p><p><a class="pz-btn pz-btn--y" href="${esc(mail)}">Email me</a><a class="pz-btn pz-btn--light" href="${esc(li)}" ${ext}>Connect on LinkedIn</a></p></div>`,
  ];

  const pz = document.createElement('div');
  pz.className = 'pz'; pz.dataset.seed = '7';
  pz.innerHTML = pieces.join('\n');
  // blocks that belong together become one piece: each block turns into a zone (one pane) of a shared piece
  [['K', 'L'], ['V', 'S', 'U']].forEach((names) => {
    const els = names.map((n) => pz.querySelector(`:scope > .pc[style*="grid-area:${n}"]`)).filter(Boolean);
    if (els.length < 2) return;
    const grp = document.createElement('div');
    grp.className = `pc pz-group pz-group--${names[0]}`; grp.dataset.c = els[0].dataset.c; grp.setAttribute('style', `grid-area:${names[0]}`);
    els[0].before(grp);
    els.forEach((e) => { e.classList.remove('pc'); e.classList.add('z', 'pz-zone'); e.dataset.z = e.dataset.c; e.removeAttribute('data-c'); grp.appendChild(e); });
  });
  // keep the "Show all 8 articles" button and its dialog working
  groups.forEach((g, i) => { const col = pz.querySelector(`.pz-col[data-g="${i}"]`); if (g.more && col) { g.more.className = 'pz-btn pz-btn--sm'; col.appendChild(g.more); } if (g.dialog && col) col.appendChild(g.dialog); });
  [...main.children].forEach((k) => { if (k.tagName !== 'SCRIPT') k.remove(); });
  main.prepend(pz);
  const s = document.createElement('script'); s.textContent = PUZZLE_JS; document.body.appendChild(s);
}

// Browser side: measure each piece, move every shared corner once so neighbors stay locked,
// then cut each piece into a few panes of its color family with lines that stay off the words.
// hand-set glass on two case study cards (desktop), so neighbors never repeat a pattern
const H_SHAPE = 'B:r62,-40 r-40,-40 r-40,b-40 r24,b-40|B:r50,-40 r-40,-40 r-40,b-40 r20,b-40';
const CASE_SHAPE = [
  'G:-40,-40 r-40,-40 r-40,t78 -40,t14|G:-40,-40 r-40,-40 r-40,t56 -40,t10',
  'R:-40,-40 r-40,-40 r-40,t36 72%,t84 -40,t30|R:-40,-40 r-40,-40 r-40,t30 72%,t70 -40,t24|R:-40,-40 r-40,-40 r-40,t22 62%,t60 -40,t34',
  'R:-40,b72 r-40,b36 r-40,b-40 -40,b-40|R:-40,b58 r-40,b30 r-40,b-40 -40,b-40',
  'R:r58,-40 r-40,-40 r-40,b-40 r26,b-40'];
export const PUZZLE_JS = `(() => {
const COL = { B: '#2d62c9', R: '#d63e2c', Y: '#f4c21b', G: '#78b13b', C: '#f6eedf', K: '#141414' };
const FAM = { Y: ['Y', 'G', 'C'], G: ['G', 'Y', 'C'], C: ['C', 'Y', 'G'], B: ['B', 'R'], R: ['R', 'B'] };
const rng = (s) => () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;
const area = (P) => Math.abs(P.reduce((s, q, i) => { const n = P[(i + 1) % P.length]; return s + q[0] * n[1] - n[0] * q[1]; }, 0)) / 2;
const cen = (P) => [P.reduce((s, q) => s + q[0], 0) / P.length, P.reduce((s, q) => s + q[1], 0) / P.length];
const pts = (P) => P.map((q) => q.map((v) => v.toFixed(1)).join(',')).join(' ');
const inside = (P, q) => { let o = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const a = P[i], b = P[j]; if ((a[1] > q[1]) !== (b[1] > q[1]) && q[0] < ((b[0] - a[0]) * (q[1] - a[1])) / (b[1] - a[1]) + a[0]) o = !o; } return o; };
const cut = (P, o, t) => { const d = [Math.cos(t), Math.sin(t)], side = (q) => (q[0] - o[0]) * d[1] - (q[1] - o[1]) * d[0];
  const A = [], B = [], M = []; for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i + 1) % P.length], sa = side(a), sb = side(b);
    (sa >= 0 ? A : B).push(a); if ((sa >= 0) !== (sb >= 0)) { const k = sa / (sa - sb), m = [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]; A.push(m); B.push(m); M.push(m); } }
  return [A, B, M]; };
const poly = (P, c, w) => '<polygon points="' + pts(P) + '" fill="' + COL[c] + '" stroke="#141414" stroke-width="' + w + '" stroke-linejoin="round"/>';
const segHits = (a, b, bx) => { for (let s = 0; s <= 1; s += 0.005) { const x = a[0] + (b[0] - a[0]) * s, y = a[1] + (b[1] - a[1]) * s; if (x > bx[0] && x < bx[2] && y > bx[1] && y < bx[3]) return true; } return false; };
function draw(comp) {
  comp.querySelector(':scope > svg')?.remove();
  // a piece with data-mc takes that color on the phone and keeps data-c on desktop
  comp.querySelectorAll(':scope > [data-mc]').forEach((el) => { el.dataset.dc ||= el.dataset.c; el.dataset.c = innerWidth > 900 ? el.dataset.dc : el.dataset.mc; });
  const r = rng(+comp.dataset.seed || 1), cr = comp.getBoundingClientRect();
  const W = Math.round(cr.width), H = Math.round(cr.height), k = Math.min(1, W / 1280), narrow = W < 760;
  const jx = narrow ? 36 : 130 * k, jy = narrow ? 44 : 100;
  const pcs = [...comp.querySelectorAll(':scope > .pc')].filter((el) => el.getClientRects().length).map((el) => { const b = el.getBoundingClientRect(); return { el, x0: Math.round(b.left - cr.left), y0: Math.round(b.top - cr.top), x1: Math.round(b.right - cr.left), y1: Math.round(b.bottom - cr.top) }; });
  const moved = new Map(), corners = [];
  pcs.forEach((p) => corners.push([p.x0, p.y0], [p.x1, p.y0], [p.x1, p.y1], [p.x0, p.y1]));
  // a calm piece (the agent piece) keeps its corners near level, so its panes hug the content with no empty glass
  const calm = new Set(); pcs.filter((p) => p.el.dataset.calm).forEach((p) => corners.forEach(([x, y]) => { if ((y === p.y0 || y === p.y1) && x >= p.x0 && x <= p.x1) calm.add(x + ',' + y); }));
  // a still piece (the film) keeps its outline nearly square, so the lead never cuts into the picture
  const still = new Set(); pcs.filter((p) => p.el.dataset.still).forEach((p) => corners.forEach(([x, y]) => { if (((y === p.y0 || y === p.y1) && x >= p.x0 && x <= p.x1) || ((x === p.x0 || x === p.x1) && y >= p.y0 && y <= p.y1)) still.add(x + ',' + y); }));
  // a piece with data-xcalm keeps its side cuts gentle, so slanted lines stay clear of its words and pictures
  const xcalm = new Set(); pcs.filter((p) => p.el.dataset.xcalm && !narrow).forEach((p) => corners.forEach(([x, y]) => { if ((x === p.x0 || x === p.x1) && y >= p.y0 && y <= p.y1) xcalm.add(x + ',' + y); }));
  corners.forEach(([x, y]) => { const key = x + ',' + y; if (moved.has(key)) return; const ex = x <= 0 || x >= W, ey = y <= 0 || y >= H, st = still.has(key) ? 0.12 : 1, cy = calm.has(key) ? 0.2 : 1, cx = xcalm.has(key) ? 0.25 : 1;
    moved.set(key, [x + (r() - 0.5) * (ex ? (narrow ? 12 : 50) : jx) * st * cx, y + (r() - 0.5) * (ey ? 40 : jy) * Math.min(cy, st)]); });
  const outline = (p) => { const c = [[p.x0, p.y0], [p.x1, p.y0], [p.x1, p.y1], [p.x0, p.y1]], out = [];
    for (let i = 0; i < 4; i++) { const a = c[i], b = c[(i + 1) % 4]; out.push(a);
      const on = corners.filter(([x, y]) => (a[1] === b[1] ? y === a[1] && x > Math.min(a[0], b[0]) && x < Math.max(a[0], b[0]) : x === a[0] && y > Math.min(a[1], b[1]) && y < Math.max(a[1], b[1])));
      const uniq = [...new Map(on.map((q) => [q.join(','), q])).values()].sort((u, v) => (a[1] === b[1] ? (u[0] - v[0]) * Math.sign(b[0] - a[0]) : (u[1] - v[1]) * Math.sign(b[1] - a[1])));
      out.push(...uniq); }
    return out.map((q) => moved.get(q.join(','))); };
  // every piece is one unit: thin lead between its own panes, the full lead only around its outside,
  // and a hidden shadow that shows when the piece is hovered
  const unit = (p, idx, P, inner) => { p.el.dataset.g = 'pzu' + idx;
    const ox = (p.x0 + p.x1) / 2, oy = (p.y0 + p.y1) / 2;
    return '<g id="pzu' + idx + '" class="pz-unit" style="transform-origin:' + ox + 'px ' + oy + 'px"><polygon class="lift" points="' + pts(P) + '" fill="#141414" transform="translate(9,9)"/>' + inner
      + edges(p, idx, P) + '</g>'; };
  // the outside lead is thick; where two pieces of one group (data-jg, desktop) meet, that edge is thin, like the lead inside a piece
  const edges = (p, idx, P) => { const jg = innerWidth > 900 && p.el.dataset.jg;
    const mates = jg ? pcs.map((q, i) => (i !== idx && q.el.dataset.jg === jg ? outlines[i] : null)).filter(Boolean) : [];
    const shared = (a, b) => mates.some((M) => M.some((u, i) => { const v = M[(i + 1) % M.length]; return (u === a && v === b) || (u === b && v === a); }));
    if (!mates.length) return '<polygon points="' + pts(P) + '" fill="none" stroke="#141414" stroke-width="7" stroke-linejoin="round"/>';
    let thick = '', thin = '';
    P.forEach((a, i) => { const b = P[(i + 1) % P.length], d = 'M' + a[0].toFixed(1) + ' ' + a[1].toFixed(1) + 'L' + b[0].toFixed(1) + ' ' + b[1].toFixed(1); if (shared(a, b)) thin += d; else thick += d; });
    return '<path d="' + thick + '" fill="none" stroke="#141414" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>' + (thin ? '<path d="' + thin + '" fill="none" stroke="#141414" stroke-width="3" stroke-linecap="round"/>' : ''); };
  // a pane filled with a photo instead of a color
  const imgPane = (q, src, idx, mid) => { const xs = q.map((v) => v[0]), ys = q.map((v) => v[1]), x0 = Math.min(...xs), y0 = Math.min(...ys), w = Math.max(...xs) - x0, h = Math.max(...ys) - y0, id = 'pzimg' + idx;
    return '<clipPath id="' + id + '"><polygon points="' + pts(q) + '"/></clipPath><image' + (mid ? ' class="pz-poster"' : '') + ' href="' + src + '" x="' + x0 + '" y="' + y0 + '" width="' + w + '" height="' + h + '" preserveAspectRatio="xMidY' + (mid ? 'Mid' : 'Min') + ' slice" clip-path="url(#' + id + ')"/>'
      + '<polygon points="' + pts(q) + '" fill="none" stroke="#141414" stroke-width="3" stroke-linejoin="round"/>'; };
  // text boxes of an element, padded, so no lead line ever crosses a word
  const textBoxes = (el) => { const boxes = []; const tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); let tn;
    while ((tn = tw.nextNode())) { if (!tn.textContent.trim() || tn.parentElement.closest('dialog')) continue; const rg = document.createRange(); rg.selectNodeContents(tn); const clip = tn.parentElement.closest('.pz-agent__line'), cb = clip && clip.getBoundingClientRect(); for (let q of rg.getClientRects()) { if (cb) q = { left: Math.max(q.left, cb.left), right: Math.min(q.right, cb.right), top: q.top, bottom: q.bottom }; if (q.right <= q.left) continue; boxes.push([q.left - cr.left - 12, q.top - cr.top - 10, q.right - cr.left + 12, q.bottom - cr.top + 10]); } }
    el.querySelectorAll('.pz-btn,.pz-tag,svg,img,video').forEach((e) => { const q = e.getBoundingClientRect(); if (q.width) boxes.push([q.left - cr.left - 12, q.top - cr.top - 12, q.right - cr.left + 16, q.bottom - cr.top + 16]); });
    return boxes; };
  // cut a piece into its main pane plus up to n more. Returns panes; only the main one has a color yet.
  // keep: all the words stay in one pane, so the other pane is an empty corner of glass
  const perim = (P) => P.reduce((s, q, i) => { const n = P[(i + 1) % P.length]; return s + Math.hypot(n[0] - q[0], n[1] - q[1]); }, 0);
  const panes = (P, c, n, boxes, keep, alt, minT = 46, sd = false) => { const parts = [P];
    for (let m = 0; m < n; m++) {
      parts.sort((u, v) => area(v) - area(u));
      for (let tries = 0; tries < 800; tries++) {
        const big = parts[0], ce = cen(big), steep = sd || r() < 0.5, t = steep ? Math.PI / 2 + (r() - 0.5) * 1.0 : (r() - 0.5) * (innerWidth <= 900 ? 1.1 : 0.6);
        const ys = big.map((q) => q[1]), o = [ce[0] + (r() - 0.5) * 800 * k, ce[1] + (r() - 0.5) * (innerWidth <= 900 ? Math.max(400, Math.max(...ys) - Math.min(...ys)) : 400)];
        const [A, B, seg] = cut(big, o, t);
        if (A.length < 3 || B.length < 3 || seg.length !== 2) continue;
        const small = Math.min(area(A), area(B)) === area(A) ? A : B;
        // no thin slivers: the smaller pane must be a real shape, not a strip
        if (area(small) < area(big) * (innerWidth <= 900 ? 0.03 : 0.14) || (2 * area(small)) / perim(small) < minT) continue;
        if (boxes.some((bx) => segHits(seg[0], seg[1], bx))) continue;
        if (keep) { const ctr = boxes.map((bx) => [(bx[0] + bx[2]) / 2, (bx[1] + bx[3]) / 2]); if (!ctr.every((q) => inside(A, q)) && !ctr.every((q) => inside(B, q))) continue; }
        parts.shift(); parts.push(A, B); break;
      }
    }
    const ctr = boxes.map((bx) => [(bx[0] + bx[2]) / 2, (bx[1] + bx[3]) / 2]);
    const nT = (q) => ctr.filter((t) => inside(q, t)).length;
    parts.sort((u, v) => nT(v) - nT(u) || area(v) - area(u)); // the main color goes to the pane with the words
    return parts.map((q, i) => ({ q, c: i === 0 ? c : null, alt, fam: nT(q) ? FAM[c] : ['B', 'R', 'Y', 'G'] })); };
  // split a piece between its zones (blocks that belong together), cutting along the gaps between them
  const zoneSplit = (part, zz, boxes) => {
    if (zz.length <= 1) return [[part, zz[0]]];
    for (const ax of ['y', 'x']) {
      const s = [...zz].sort((u, v) => u[ax + '0'] - v[ax + '0']);
      for (let i = 1; i < s.length; i++) {
        const m = Math.max(...s.slice(0, i).map((z) => z[ax + '1'])), n = Math.min(...s.slice(i).map((z) => z[ax + '0']));
        if (m > n + 1) continue;
        const A = s.slice(0, i), B = s.slice(i), mid = (m + n) / 2;
        const zb = [Math.min(...zz.map((z) => z.x0)), Math.min(...zz.map((z) => z.y0)), Math.max(...zz.map((z) => z.x1)), Math.max(...zz.map((z) => z.y1))];
        const pt = ax === 'x' ? [mid, (zb[1] + zb[3]) / 2] : [(zb[0] + zb[2]) / 2, mid];
        const has = (Q, Z) => Z.every((z) => inside(Q, [(z.x0 + z.x1) / 2, (z.y0 + z.y1) / 2]));
        for (let tries = 0; tries < 60; tries++) {
          const tilt = (r() - 0.5) * (ax === 'x' ? 0.5 : 0.08) * (1 - tries / 60), t = ax === 'x' ? Math.PI / 2 + tilt : tilt;
          const [P1, P2, seg] = cut(part, pt, t);
          if (P1.length < 3 || P2.length < 3 || seg.length !== 2 || boxes.some((bx) => segHits(seg[0], seg[1], bx))) continue;
          const [QA, QB] = has(P1, A) ? [P1, P2] : [P2, P1];
          if (!has(QA, A) || !has(QB, B)) continue;
          return [...zoneSplit(QA, A, boxes), ...zoneSplit(QB, B, boxes)];
        }
      }
    }
    return [[part, zz[0]]];
  };
  // 1) cut every piece into panes
  const all = [], outlines = [], outlineMerged = new Set();
  pcs.forEach((p, idx) => {
    const P = outline(p); p.el.dataset.poly = JSON.stringify(P); outlines.push(P);
    // keep the case study chip well inside the glass: nudge it in from the corner until all its corners clear the outline
    const ch = p.el.querySelector(':scope > .pz-chip');
    if (ch) { ch.style.transform = ''; ch.style.marginTop = ''; let dx = 0, ok = false;
      const fits = (dx) => { const q = ch.getBoundingClientRect(), x0 = q.left - cr.left - dx - 16, x1 = q.right - cr.left - dx + 16, y0 = q.top - cr.top - 16, y1 = q.bottom - cr.top + 16; return [[x0, y0], [x1, y0], [x1, y1], [x0, y1]].every((c) => inside(P, c)); };
      for (let dy = 0; dy <= 48 && !ok; dy += 8) { if (dy) ch.style.marginTop = dy + 'px'; for (dx = 0; dx <= 200; dx += 5) if (fits(dx)) { ok = true; break; } }
      if (!ok) dx = 0; ch.style.transform = 'translateX(' + -dx + 'px) rotate(-2deg)'; }
    const boxes = textBoxes(p.el);
    const zs = [...p.el.querySelectorAll('.z')].map((e) => { const q = e.getBoundingClientRect(); return { el: e, c: e.dataset.z, x0: q.left - cr.left, y0: q.top - cr.top, x1: q.right - cr.left, y1: q.bottom - cr.top }; });
    const pimg = p.el.dataset.img && (innerWidth <= 900 && p.el.dataset.imgM ? p.el.dataset.imgM : p.el.dataset.img);
    const fbox = pimg && p.el.querySelector('.pz-film__box'), fb = fbox && fbox.getBoundingClientRect();
    if (pimg && fb && p.y1 - (fb.bottom - cr.top) > 30) {
      // the poster fills the glass over the picture; the room under it becomes two colored shards, like the other pieces
      const yb = fb.bottom - cr.top, mid = yb + 2, tilt = 0; // a level cut right under the picture keeps the poster at 16:9, uncropped
      const [A, B] = cut(P, [(p.x0 + p.x1) / 2, mid], tilt), top = cen(A)[1] < cen(B)[1] ? A : B, bot = top === A ? B : A;
      all.push({ idx, q: top, c: 'C', img: pimg, mid: true });
      const [b1, b2] = cut(bot, [p.x0 + (p.x1 - p.x0) * (0.3 + r() * 0.4), (yb + p.y1) / 2], Math.PI / 2 + (r() - 0.5) * 0.9);
      // the switch strip under the picture is one plain dark band
      if (p.el.querySelector('.pz-tg')) all.push({ idx, q: bot, c: 'K' }); else (b1.length > 2 && b2.length > 2 ? [b1, b2] : [bot]).forEach((q) => all.push({ idx, q, c: null, fam: ['B', 'R', 'Y', 'G'] }));
    } else if (pimg) all.push({ idx, q: P, c: 'C', img: pimg, mid: true });
    else if (zs.length) zoneSplit(P, zs, boxes).forEach(([q, z]) => { const zp = z && (z.el.dataset.panes || (innerWidth <= 900 && z.el.dataset.mpanes));
      if (!zp) return all.push({ idx, q, c: z ? z.c : p.el.dataset.c, img: z && z.el.dataset.img });
      const zb = boxes.filter((bx) => bx[0] >= z.x0 - 4 && bx[2] <= z.x1 + 4 && bx[1] >= z.y0 - 4 && bx[3] <= z.y1 + 4);
      panes(q, z.c, +zp, zb, true, z.el.dataset.alt, +z.el.dataset.thick || 46).forEach((o) => all.push({ idx, ...o })); });
    else if (((p.el.dataset.dcut || p.el.dataset.dshape) && innerWidth > 900) || ((p.el.dataset.mcut || p.el.dataset.mshape) && innerWidth <= 900)) {
      // a fixed accent on desktop: the usual random cut is still made and colored (hidden), so every other piece keeps the same shapes and colors
      // data-gshift: the words are slid over by CSS on desktop; the hidden cut uses where they would sit unslid, so it stays the same
      const gs = innerWidth > 900 ? +p.el.dataset.gshift || 0 : 0, gboxes = gs ? boxes.map((bx) => [bx[0] - gs, bx[1], bx[2] - gs, bx[3]]) : boxes;
      panes(P, p.el.dataset.c, 1, gboxes, !!p.el.dataset.keep, p.el.dataset.alt).forEach((o) => all.push({ idx, ...o, ghost: true }));
      // dcut (desktop): x and y as fractions of the piece, angle, color. mcut (phone): side, two offsets in px, color
      // a piece marked data-dmerge joins the piece before it on desktop: one outline, one accent, no lead between them
      const nx = pcs[idx + 1], merge = innerWidth > 900 && nx && nx.el.dataset.dmerge != null && nx.x0 === p.x0 && nx.x1 === p.x1 && nx.y0 === p.y1;
      let Q = P, y1 = p.y1;
      if (merge) { const N = outline(nx), at = (x, y) => moved.get(x + ',' + y), iBR = P.indexOf(at(p.x1, p.y1)), iBL = P.indexOf(at(p.x0, p.y1)), j = N.indexOf(at(nx.x1, nx.y0));
        if (iBR > 0 && iBL > iBR && j > 0) { Q = [...P.slice(0, iBR + 1), ...N.slice(j + 1), ...P.slice(iBL)]; outlines[idx] = Q; outlineMerged.add(idx); y1 = nx.y1; } }
      // several specs may be given, split by |: the first one that clears the text is used
      const w = p.x1 - p.x0, h = y1 - p.y0; let done = false;
      // hand-drawn shapes: "C:x,y x,y ...;G:..." in px from the left/top, rN/bN from the right/bottom, or N%; drawn over the main color, clipped to the piece
      const shp = innerWidth > 900 ? p.el.dataset.dshape : p.el.dataset.mshape;
      const val = (v, size) => v.slice(-1) === '%' ? size * parseFloat(v) / 100 : v[0] === 'r' || v[0] === 'b' ? size - parseFloat(v.slice(1)) : parseFloat(v);
      // tN / uN: N px below the glass's top edge / above its bottom edge at that x; lN / eN: N px in from its left / right edge at that y
      const hits = (vert, at) => { const out = []; Q.forEach((u, i) => { const v = Q[(i + 1) % Q.length], a = vert ? 0 : 1, b = 1 - a;
        if ((u[a] - at) * (v[a] - at) <= 0 && u[a] !== v[a]) out.push(u[b] + ((at - u[a]) * (v[b] - u[b])) / (v[a] - u[a])); }); return out.length ? out : [vert ? p.y0 : p.x0, vert ? y1 : p.x1]; };
      const pt = (t) => { const [a, b] = t.split(','), cl = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
        const rel = (v) => 'tule'.includes(v[0]);
        let x = rel(a) ? null : p.x0 + val(a, w), y = rel(b) ? null : p.y0 + val(b, h);
        const mx = Math.min(70, w / 4), my = Math.min(70, h / 4);
        if (y === null) { const e = hits(true, cl(x, p.x0 + mx, p.x1 - mx)); y = b[0] === 't' ? Math.min(...e) + parseFloat(b.slice(1)) : Math.max(...e) - parseFloat(b.slice(1)); }
        if (x === null) { const e = hits(false, cl(y, p.y0 + my, y1 - my)); x = a[0] === 'l' ? Math.min(...e) + parseFloat(a.slice(1)) : Math.max(...e) - parseFloat(a.slice(1)); }
        return [x, y]; };
      if (shp) for (const alt of shp.split('|')) {
        const polys = alt.split(';').filter((v) => v.trim()).map((v) => { const [c, ps] = v.split(':'); return { c: c.trim(), q: ps.trim().split(' ').filter(Boolean).map(pt) }; });
        const clash = polys.some(({ q }) => boxes.some((bx) => q.some((u, i) => segHits(u, q[(i + 1) % q.length], bx)) || inside(q, [(bx[0] + bx[2]) / 2, (bx[1] + bx[3]) / 2])));
        if (clash) continue;
        all.push({ idx, q: Q, c: p.el.dataset.c, fixed: true }); polys.forEach(({ q, c }) => all.push({ idx, q, c, fixed: true, clip: Q }));
        all.forEach((o) => { if (o.idx === idx && o.ghost) o.hide = true; }); done = true; break; }
      if (!shp) for (const sp of (innerWidth > 900 ? p.el.dataset.dcut : p.el.dataset.mcut).split('|')) { const spec = sp.split(','); let o, t, fc;
        if (!isNaN(+spec[0])) { o = [p.x0 + w * +spec[0], p.y0 + h * +spec[1]]; t = +spec[2]; fc = spec[3]; }
        else { const [sd, a0, b0, c] = spec, a = +a0, b = +b0; fc = c;
          const L = { top: [[0, a], [w, b]], bottom: [[0, h - a], [w, h - b]], left: [[a, 0], [b, h]], right: [[w - a, 0], [w - b, h]], tl: [[a, 0], [0, b]], tr: [[w - a, 0], [w, b]], bl: [[0, h - a], [b, h]], br: [[w - a, h], [w, h - b]] }[sd];
          o = [p.x0 + (L[0][0] + L[1][0]) / 2, p.y0 + (L[0][1] + L[1][1]) / 2]; t = Math.atan2(L[1][1] - L[0][1], L[1][0] - L[0][0]); }
        const [A, B, seg] = cut(Q, o, t);
        if (A.length > 2 && B.length > 2 && seg.length === 2 && !boxes.some((bx) => segHits(seg[0], seg[1], bx))) { const big = area(A) > area(B) ? A : B; all.push({ idx, q: big, c: p.el.dataset.c, fixed: true }, { idx, q: big === A ? B : A, c: fc, fixed: true }); all.forEach((o) => { if (o.idx === idx && o.ghost) o.hide = true; }); done = true; break; } }
      if (done);
      else { console.warn('pz: fixed accent skipped, it would cross the text', p.el.style.gridArea); if (Q !== P) all.push({ idx, q: Q, c: p.el.dataset.c, fixed: true }), all.forEach((o) => { if (o.idx === idx && o.ghost) o.hide = true; }); else all.forEach((o) => { if (o.idx === idx) o.ghost = false; }); }
    }
    else panes(P, p.el.dataset.c, (innerWidth > 900 && p.el.dataset.dpanes != null) ? +p.el.dataset.dpanes : p.el.dataset.panes != null ? +p.el.dataset.panes : 1, boxes, !!p.el.dataset.keep, p.el.dataset.alt, +p.el.dataset.thick || 46, !!p.el.dataset.steep && innerWidth > 900).forEach((o) => all.push({ idx, ...o }));
  });
  // 2) color the free panes so no two touching panes share a color, and the colors stay evenly spread
  const near = (a, b) => { let hits = 0;
    for (let i = 0; i < a.length; i++) { const u = a[i], v = a[(i + 1) % a.length], L = Math.hypot(v[0] - u[0], v[1] - u[1]);
      for (let t = 0; t <= L; t += 10) { const x = u[0] + ((v[0] - u[0]) * t) / L, y = u[1] + ((v[1] - u[1]) * t) / L;
        for (let j = 0; j < b.length; j++) { const p1 = b[j], p2 = b[(j + 1) % b.length], dx = p2[0] - p1[0], dy = p2[1] - p1[1], l2 = dx * dx + dy * dy || 1;
          const s2 = Math.max(0, Math.min(1, ((x - p1[0]) * dx + (y - p1[1]) * dy) / l2)); if (Math.hypot(x - p1[0] - s2 * dx, y - p1[1] - s2 * dy) < 9) { hits++; break; } } } }
    return hits >= 4; };
  const used = { B: 0, R: 0, Y: 0, G: 0, C: 0 }; all.forEach((o) => { if (o.c && !o.fixed && used[o.c] != null) used[o.c] += area(o.q); });
  all.filter((o) => !o.c).sort((u, v) => cen(u.q)[1] - cen(v.q)[1]).forEach((o) => {
    const taken = new Set(all.filter((x) => x !== o && x.c && !x.fixed && near(o.q, x.q)).map((x) => x.c));
    const ok = o.fam.filter((c) => !taken.has(c));
    const pick = o.alt && !taken.has(o.alt) ? o.alt : (ok.length ? ok : ['C']).slice().sort((u, v) => used[u] - used[v])[0];
    o.c = pick; used[pick] += area(o.q);
  });
  // 3) draw
  let svg = '';
  pcs.forEach((p, idx) => { let g = '';
    if (p.el.dataset.dmerge != null && idx > 0 && outlineMerged.has(idx - 1)) return;
    let kk = 0; all.filter((o) => o.idx === idx && !o.hide).forEach((o) => { if (o.clip) { const id = 'pzc' + idx + '_' + kk++; g += '<clipPath id="' + id + '"><polygon points="' + pts(o.clip) + '"/></clipPath><g clip-path="url(#' + id + ')">' + poly(o.q, o.c, 3) + '</g>'; return; } g += o.img ? imgPane(o.q, o.img, idx, o.mid) : poly(o.q, o.c, 3); });
    svg += unit(p, idx, outlines[idx], g); });
  comp.insertAdjacentHTML('afterbegin', '<svg class="pz-svg" width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + ' ' + H + '" aria-hidden="true" focusable="false">' + svg + '</svg>');
  // line the header up with the glass: its left with the first piece's top-left corner, its right with the sheet's top-right corner
  const nav = document.querySelector('.nav__inner');
  if (nav && comp === document.querySelector('.pz')) { const top = outlines.flat().filter((q) => q[1] < 60);
    if (top.length) { const L0 = Math.min(...top.map((q) => q[0])), R0 = Math.max(...top.map((q) => q[0])), pr = nav.parentElement.getBoundingClientRect();
      nav.style.width = (R0 - L0) + 'px'; nav.style.marginLeft = (cr.left + L0 - pr.left) + 'px'; nav.style.marginRight = '0'; } }
}
const comps = [...document.querySelectorAll('.pz')];
let lastW = 0;
const run = () => { const w = window.innerWidth; if (w === lastW) return; lastW = w; comps.forEach(draw); };
// once the glass is drawn, the loading screen (src/theme/loader.mjs) can go
(document.fonts ? document.fonts.ready : Promise.resolve()).then(run).finally(() => document.dispatchEvent(new Event('pz-ready')));
let tm; window.addEventListener('resize', () => { clearTimeout(tm); tm = setTimeout(run, 150); });
// hover (or keyboard focus): the whole piece, glass and words together, lights up and grows a little.
// Both scale around the piece's own center, so the glass and the text stay lined up; neighbors don't move.
const hover = matchMedia('(hover: hover)').matches;
document.querySelectorAll('.pz > .pc:not(.pz-film)').forEach((u) => {
  const g = () => document.getElementById(u.dataset.g);
  const on = (v) => { const e = g(); if (!e) return; if (v) e.parentNode.appendChild(e); e.classList.toggle('on', v); u.classList.toggle('on', v); };
  if (hover) { u.addEventListener('mouseenter', () => on(true)); u.addEventListener('mouseleave', () => on(false)); }
  u.addEventListener('focusin', () => on(true)); u.addEventListener('focusout', () => on(false));
});
// the agent piece: a click anywhere on it copies the command
document.querySelectorAll('.pz-agent').forEach((u) => {
  const g = () => document.getElementById(u.dataset.g);
  const copy = async () => { const label = u.querySelector('.pz-agent__copy span');
    try { await navigator.clipboard.writeText(u.dataset.pzCopy); } catch { return; }
    const e = g(); e && e.classList.add('done'); label.textContent = 'Copied!';
    setTimeout(() => { e && e.classList.remove('done'); label.textContent = 'Copy'; }, 1600); };
  u.addEventListener('click', copy); u.addEventListener('keydown', (ev) => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); copy(); } });
});
// the film: a click or tap anywhere on the poster plays it right there, with sound; full screen is in the player's own controls
document.querySelectorAll('[data-film]').forEach((box) => {
  const v = box.querySelector('video'), play = box.querySelector('.pz-film__play');
  // the switch: same player, same size; picking the other version stops this one and, if the player is on, starts the other from the top
  document.querySelectorAll('.pz-tg__b').forEach((b) => b.addEventListener('click', () => {
    if (b.getAttribute('aria-pressed') === 'true') return;
    document.querySelectorAll('.pz-tg__b').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    const on = box.classList.contains('is-on'); v.pause(); v.src = b.dataset.src; v.load();
    play.setAttribute('aria-label', play.getAttribute('aria-label').replace(/\(\d+:\d+\)/, '(' + b.dataset.len + ')'));
    if (on) v.play().catch(() => {}); }));
  // loading: the poster stays up after the tap; if the film isn't playing within 300 ms, an old-movie 3-2-1 countdown plays in the box
  // until it does. It comes back the same way if the film stops to load more. Reduced motion: the countdown holds still.
  let cd = null, tmr = 0;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const count = () => { if (cd) return cd;
    const o = document.createElement('div'); o.className = 'pz-film__cd'; o.setAttribute('aria-hidden', 'true');
    const cv = document.createElement('canvas'), lab = document.createElement('p'); lab.textContent = box.dataset.loading || 'Loading the film';
    o.append(cv, lab); box.appendChild(o); const x = cv.getContext('2d'); let t0 = 0;
    const draw = (now) => { if (!box.classList.contains('is-wait')) { t0 = 0; return; } if (!t0) t0 = now;
      const q = cv.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1), W = Math.round(q.width * d), H = Math.round(q.height * d);
      if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
      const t = (now - t0) / 1000, n = 3 - Math.floor(t % 3), ph = still ? 0 : t % 1, fl = still ? 1 : 0.92 + Math.random() * 0.08, cx = W / 2, cy = H / 2, R = H * 0.38;
      x.fillStyle = 'rgb(' + Math.round(196 * fl) + ',' + Math.round(178 * fl) + ',' + Math.round(140 * fl) + ')'; x.fillRect(0, 0, W, H);
      if (ph) { x.fillStyle = 'rgba(60,48,32,.55)'; x.beginPath(); x.moveTo(cx, cy); x.arc(cx, cy, W, -Math.PI / 2, -Math.PI / 2 + ph * 2 * Math.PI); x.closePath(); x.fill(); }
      x.strokeStyle = '#2b2216'; x.lineWidth = Math.max(2, H / 90); x.beginPath(); x.moveTo(0, cy); x.lineTo(W, cy); x.moveTo(cx, 0); x.lineTo(cx, H); x.stroke();
      x.lineWidth = Math.max(3, H / 66); [R, R * 0.82].forEach((r) => { x.beginPath(); x.arc(cx, cy, r, 0, 7); x.stroke(); });
      x.fillStyle = '#1c160e'; x.font = '900 ' + Math.round(R * 1.15) + 'px Georgia,serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(n, cx, cy + R * 0.06);
      if (!still) { for (let i = 0; i < 500; i++) { x.fillStyle = 'rgba(' + (Math.random() < 0.5 ? 0 : 255) + ',' + (Math.random() < 0.5 ? 0 : 240) + ',200,' + Math.random() * 0.12 + ')'; x.fillRect(Math.random() * W, Math.random() * H, d * 1.5, d * 1.5); }
        if (Math.random() < 0.5) { x.strokeStyle = 'rgba(30,22,12,.5)'; x.lineWidth = d; const sx = Math.random() * W; x.beginPath(); x.moveTo(sx, 0); x.lineTo(sx + Math.random() * 6 - 3, H); x.stroke(); } }
      const g = x.createRadialGradient(cx, cy, H * 0.3, cx, cy, W * 0.62); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.6)'); x.fillStyle = g; x.fillRect(0, 0, W, H);
      requestAnimationFrame(draw); };
    cd = { start: () => requestAnimationFrame(draw) }; return cd; };
  const wait = () => { clearTimeout(tmr); tmr = setTimeout(() => { if (v.paused && !box.classList.contains('is-wait') && !v.dataset.wanted) return; box.classList.add('is-wait'); count().start(); }, 300); };
  const ready = () => { clearTimeout(tmr); box.classList.remove('is-wait'); };
  v.addEventListener('playing', () => { v.dataset.wanted = ''; ready(); });
  v.addEventListener('waiting', () => { if (box.classList.contains('is-on')) wait(); });
  ['pause', 'error', 'ended'].forEach((e) => v.addEventListener(e, () => { if (e !== 'pause' || !v.dataset.wanted) ready(); }));
  play.addEventListener('click', () => { box.classList.add('is-on', 'is-starting'); box.closest('.pz').classList.add('pz--filmon'); v.controls = true; v.dataset.wanted = '1'; wait();
    v.play().catch(() => { v.dataset.wanted = ''; ready(); }); v.focus({ preventScroll: true });
    v.addEventListener('playing', () => box.classList.remove('is-starting'), { once: true }); });
});
})();`;

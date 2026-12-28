// Puzzle case study: the same glass-and-lead sheet as the home page, built from a case study page's own copy.
// Hero: title + at-a-glance + outcomes + chapter links. Body: each section is a colored heading piece
// locked beside a reading piece; figures become pieces whose steps are panes. Ends with the next case study.
import { PUZZLE_JS } from './puzzle.mjs';

const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const RING = ['R', 'G', 'Y', 'B'];

export function puzzleCase(document) {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const T = (e) => (e ? e.textContent.trim() : '');
  const art = $('article.case-study'); if (!art) return false;
  const hm = $('.case-hero__main'), shell = $('.case-shell');
  const back = $('.back', hm)?.getAttribute('href') || '/#projects';
  const h1 = T($('h1', hm)), lede = T($('.lede', hm));
  const outcomes = $$('.outcomes-strip .outcome').map((o) => ({ n: T($('.outcome__num', o)), l: T($('.outcome__label', o)) }));
  const glance = $$('.glance > div').map((d) => ({ dt: T($('dt', d)), dd: T($('dd', d)) }));
  const disc = T($('.disclosure p', shell));
  const toc = $$('.case-toc a', shell).map((a) => ({ href: a.getAttribute('href'), t: T(a) }));
  const nextSys = $('.next-system', shell);
  const pag = $('.case-pagination', shell);
  const nx = pag && $('.case-pagination__link--next', pag);

  const P = []; // pieces: [html]
  const piece = (cls, c, span, inner, extra = '') => `<div class="pc ${cls}" data-c="${c}" style="grid-column:span ${span}"${extra}>${inner}</div>`;
  const group = (cls, c, span, zones, extra = ' data-calm="1"') => `<div class="pc pz-group ${cls}" data-c="${c}" style="grid-column:span ${span}"${extra}>${zones.map(([z, h, zc = '']) => `<div class="z pz-zone ${zc}" data-z="${z}">${h}</div>`).join('')}</div>`;

  // HERO
  P.push(piece('pzc-title', 'B', 8, `<div class="pzc-secbody pzc-titlebody"><a class="pzc-back" href="${esc(back)}">← All work</a><h1 class="pz-serif pzc-h1">${esc(h1)}</h1><p class="pzc-lede lede">${esc(lede)}</p></div>`, ' data-keep="1" data-thick="80" data-alt="R" data-steep="1"'));
  P.push(piece('pzc-glance', 'Y', 4, `<dl class="glance">${glance.map((g) => `<div><dt>${esc(g.dt)}</dt><dd>${esc(g.dd)}</dd></div>`).join('')}</dl>${disc ? `<p class="pzc-disc">${esc(disc)}</p>` : ''}`, ' data-keep="1"'));
  const oc = ['R', 'G', 'B'];
  outcomes.slice(0, 3).forEach((o, i) => P.push(piece('pzc-out outcome', oc[i], 4, `<p class="pz-serif pzc-out__n outcome__num">${esc(o.n)}</p><p class="pzc-out__l outcome__label">${esc(o.l)}</p>`, ' data-thick="70"')));
  if (toc.length) P.push(group('pzc-toc', 'Y', 12, toc.map((t, i) => [['Y', 'C', 'Y', 'C', 'Y', 'C'][i % 6], `<a href="${esc(t.href)}"><b>${String(i + 1).padStart(2, '0')}</b>${esc(t.t)}</a>`])));

  // BODY
  let n = 0, f = 0;
  const kids = [...shell.children];
  const SKIP = ['case-toc', 'disclosure', 'case-pagination', 'divider', 'next-system'];
  const isNum = (e) => e && /^\s*\d+\s*$/.test(e.textContent);
  // one item of a flow or grid: number, title, description
  const item = (e, i) => { const kidsE = [...e.children]; const num = kidsE.find(isNum); const st = $('strong, h3', e);
    const desc = kidsE.filter((c) => c !== num && c !== st && !c.contains(st)).map(T).join(' ');
    return { n: T(num) || String(i + 1), t: T(st), d: desc }; };
  const capOf = (fig) => { const cap = $(':scope > figcaption', fig); if (!cap) return ''; const st = $('strong', cap); const rest = T(cap).replace(T(st), '').trim();
    return `<p class="pzc-cap">${st ? `<strong>${esc(T(st))}</strong> ` : ''}${esc(rest)}</p>`; };
  const steps = (els, cls) => els.map((e, i) => { const it = item(e, i); return [RING[(i + f) % 4], `<b class="pzc-step__n">${esc(it.n.padStart(2, '0'))}</b><strong>${esc(it.t)}</strong><small>${esc(it.d)}</small>`, 'pzc-step']; });
  const withCap = (cap, zones) => (cap ? [['C', cap, 'pzc-capz'], ...zones] : zones);
  const gridGroup = (els, cap) => group('pzc-flow pzc-flow--' + els.length, 'C', 12, withCap(cap, steps(els)));
  const btns = (scope) => $$('a', scope).map((a, i) => `<a class="pz-btn${i ? ' pz-btn--light' : ''}" href="${esc(a.getAttribute('href'))}"${a.getAttribute('target') ? ' target="_blank" rel="noopener"' : ''}>${esc(T(a))} ↗</a>`).join('');
  // a block that isn't plain reading text becomes its own piece (or pieces)
  const block = (k) => {
    const cl = k.classList;
    if (cl.contains('impact-grid') || cl.contains('conditions-grid') || cl.contains('evolution-grid')) return [gridGroup([...k.children], '')];
    if (cl.contains('proof-list')) return [group('pzc-proof pzc-flow--' + k.children.length, 'C', 12, [...k.children].map((a, i) => [RING[(i + 1) % 4], `<a href="${esc(a.getAttribute('href'))}" target="_blank" rel="noopener"><span class="pzc-tag">${esc(T($('span', a)))}</span><strong>${esc(T($('strong', a)))} ↗</strong><small>${esc(T($('small', a)))}</small></a>`, 'pzc-step']))];
    if (cl.contains('response-quote')) return [piece('pzc-quote', 'Y', 12, `<blockquote class="pz-serif">${esc(T($('blockquote', k)))}</blockquote><p class="pzc-quote__by"><strong>${esc(T($('figcaption strong', k)))}</strong> · ${esc(T($('figcaption span', k)))}</p>`)];
    if (k.tagName === 'FIGURE') {
      const cap = capOf(k); f++;
      const ol = $('ol', k), cmp = $('.workflow-compare, .before-after', k), grid = $('.architecture, .system-grid', k), chat = $('.conversation', k), img = $('img', k);
      if (ol && !cmp) return [gridGroup([...ol.children], cap)];
      if (grid) return [gridGroup([...grid.children], cap)];
      if (cmp) { const side = (p) => `<span class="pzc-tag">${esc(T($('.diagram-label, .ba-label', p)))}</span><h3 class="pz-serif">${esc(T($('h3', p)))}</h3>${$$('.tool-row span', p).length ? `<p class="pzc-tools">${$$('.tool-row span', p).map((t) => `<span>${esc(T(t))}</span>`).join('')}</p>` : ''}<ul>${$$('li', p).map((li) => `<li>${esc(T(li))}</li>`).join('')}</ul>`;
        const [b, a] = $$('.workflow-panel, .ba-panel', cmp); return [group('pzc-ba', 'C', 12, withCap(cap, [['R', side(b), 'pzc-ba__b'], ['G', side(a), 'pzc-ba__a']]))]; }
      if (chat) { const rows = [...chat.children].map((m) => m.classList.contains('report-preview')
          ? `<div class="pzc-chat__rep"><span class="pzc-tag">${esc(T($('span', m)))}</span><strong>${esc(T($('strong', m)))}</strong><p>${esc(T($('p', m)))}</p></div>`
          : `<div class="pzc-chat__row${m.classList.contains('message--agent') ? ' is-agent' : ''}"><b>${esc(T($('span', m)))}</b><p>${esc(T($('p', m)))}</p></div>`).join('');
        return [group('pzc-chat', 'C', 12, withCap(cap, [['B', rows, 'pzc-chat__z']]))]; }
      if (img) return [group('pzc-img', 'C', 12, [['C', '', 'pzc-img__z'], ['Y', cap, 'pzc-img__cap']]).replace('class="z pz-zone pzc-img__z" data-z="C"', `class="z pz-zone pzc-img__z" data-z="C" data-img="${esc(img.getAttribute('src'))}" role="img" aria-label="${esc(img.getAttribute('alt'))}"`)];
      return [];
    }
    if (cl.contains('closing-panel') || cl.contains('inspect-work') || cl.contains('pattern-cta')) return [piece('pzc-nextsys', RING[n % 4], 12, `<h2 class="pz-serif pzc-h2">${esc(T($('h2', k)))}</h2><p class="pzc-lede">${esc(T($('p', k)))}</p>${btns(k) ? `<p class="pzc-btns">${btns(k)}</p>` : ''}`)];
    return null; // plain reading content
  };
  // sections are laid out like the home page: two side by side in uneven widths, or one wide piece
  // whose wedge falls on a different side each time, so the page reads as one puzzle, not a stack.
  const pend = []; let rowN = 0, oneN = 0;
  const ONE = ['pzc-sec2--l', 'pzc-sec2--b', 'pzc-sec2--r', 'pzc-sec2--t'];
  const flush = () => {
    if (pend.length === 2) {
      const [x, y] = pend, big = x.len >= y.len, ratio = Math.max(x.len, y.len) / Math.max(1, Math.min(x.len, y.len));
      const wide = ratio > 1.8 ? 8 : rowN++ % 2 ? 7 : 6, sp = big ? [wide, 12 - wide] : [12 - wide, wide];
      pend.forEach((o, i) => P.push(piece('pzc-sec2 pzc-sec2--pair', o.c, sp[i], o.inner, o.attr)));
    } else if (pend.length === 1) P.push(piece('pzc-sec2 ' + ONE[oneN++ % 4], pend[0].c, 12, pend[0].inner, pend[0].attr + (oneN % 2 ? ' data-steep="1"' : '')));
    pend.length = 0;
  };
  const SPECIAL = '.impact-grid, .conditions-grid, .evolution-grid, .proof-list, .response-quote, figure';
  const section = (k) => {
    const h2 = $('h2', k); const head = T(h2); if (h2) h2.remove();
    const extra = []; $$(SPECIAL, k).forEach((x) => { if (x.parentElement.closest(SPECIAL)) return; extra.push(...(block(x) || [])); x.remove(); });
    const text = k.innerHTML.trim();
    const sid = k.id ? ` id="${esc(k.id)}"` : '';
    if (head) {
      const c = ['Y', 'B', 'G', 'R'][n % 4];
      const one = { c, len: T(k).length, inner: `<div class="pzc-secbody"><span class="pzc-num">${String(n + 1).padStart(2, '0')}</span><h2 class="pz-serif pzc-h2">${esc(head)}</h2><div class="pzc-prose">${text}</div></div>`, attr: ' data-keep="1" data-thick="70"' + sid }; n++;
      if (!extra.length) { pend.push(one); if (pend.length === 2) flush(); return; }
      flush(); pend.push(one); flush();
    } else if (T(k)) { flush(); pend.push({ c: ['C', 'Y'][n % 2], len: 0, inner: `<div class="pzc-secbody"><div class="pzc-prose">${text}</div></div>`, attr: ' data-keep="1" data-thick="70"' }); flush(); }
    P.push(...extra);
  };
  kids.forEach((k) => {
    if (k.tagName === 'HR' || SKIP.some((c) => k.classList.contains(c))) return;
    if (k.classList.contains('content-section') || k.classList.contains('reading-column')) return section(k);
    const b = block(k); if (b) { flush(); P.push(...b); }
  });
  flush();
  if (nextSys) P.push(piece('pzc-nextsys', RING[n % 4], 12, `<h2 class="pz-serif pzc-h2">${esc(T($('h2', nextSys)))}</h2><p class="pzc-lede">${esc(T($('p', nextSys)))}</p>`));
  // NEXT: all work, previous and next case study
  const links = pag ? $$('.case-pagination__link', pag).map((l) => ({ href: l.getAttribute('href'), dir: T($('.case-pagination__direction', l)), t: T($('.case-pagination__title', l)), next: l.classList.contains('case-pagination__link--next') })) : [];
  const prev = links.find((l) => /previous/i.test(l.dir)), nxt = links.find((l) => l.next);
  const navZ = [['Y', `<a class="pzc-back" href="/#projects">← All work</a>`, 'pzc-next__back']];
  if (prev) navZ.push(['B', `<a class="pzc-next__a pzc-next__a--prev" href="${esc(prev.href)}"><span>Previous case study</span><strong class="pz-serif">← ${esc(prev.t)}</strong></a>`, 'pzc-next__prev']);
  if (nxt) navZ.push(['R', `<a class="pzc-next__a" href="${esc(nxt.href)}"><span>Next case study</span><strong class="pz-serif">${esc(nxt.t)} →</strong></a>`, 'pzc-next__go']);
  P.push(group('pzc-next pzc-next--' + navZ.length, 'R', 12, navZ));

  const pz = document.createElement('div');
  pz.className = 'pz pz--case'; pz.dataset.seed = '11';
  pz.innerHTML = P.join('\n');
  art.replaceWith(pz);
  document.body.classList.add('cb-home', 'pz-casepage');
  const s = document.createElement('script'); s.textContent = PUZZLE_JS; document.body.appendChild(s);
  return true;
}

// Puzzle About page: intro, story, experience, education and contact as glass pieces on one sheet.
export function puzzleAbout(document) {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const T = (e) => (e ? e.textContent.trim() : '');
  const page = $('.about-page'); if (!page) return false;
  const body = $('.about-body');
  const name = T($('.about-hero h1')), sub = T($('.about-hero .subtitle'));
  const ps = []; for (const n of [...body.children]) { if (n.tagName === 'P') ps.push(T(n)); else break; }
  const blocks = {}; $$('h2', body).forEach((h) => { blocks[T(h).toLowerCase().replace(/ &.*$/, '')] = h.nextElementSibling; });
  const exp = blocks.experience ? $$('.experience__item', blocks.experience) : [];
  const edu = blocks.education ? $$('.experience__item', blocks.education) : [];
  const mail = $('.cta-row a[href^="mailto:"]', body)?.getAttribute('href') || '#';
  const para = (p) => { const a = $('a', p); return a ? `<p class="pza-link"><a href="${esc(a.getAttribute('href') || '#')}" target="_blank" rel="noopener">${esc(T(a))} ↗</a></p>` : `<p>${esc(T(p))}</p>`; };
  const pic = (it) => { const im = $('.experience__img', it); return im ? `<img class="pza-img" src="${esc(im.getAttribute('src'))}" alt="${esc(im.getAttribute('alt') || '')}" width="${esc(im.getAttribute('width') || '')}" height="${esc(im.getAttribute('height') || '')}" loading="lazy">` : ''; };
  // compact: date and role share one quiet line under the name (Education block)
  const subline = (it) => { const d = T($('.experience__meta span', it)), r = T($('.experience__role', it)); return `<p class="pza-subline">${d ? `<span>${esc(d)}</span>` : ''}${d && r ? '<span class="pza-dot" aria-hidden="true"> · </span>' : ''}${r ? `<span>${esc(r)}</span>` : ''}</p>`; };
  const itemC = (it) => `<div class="pza-item pza-item--c">${pic(it)}<p class="pza-meta"><strong class="pz-serif">${esc(T($('.experience__meta strong', it)))}</strong></p>${subline(it)}${$$(':scope > p:not(.experience__role)', it).map(para).join('')}</div>`;
  const item = (it) => `<div class="pza-item">${pic(it)}<p class="pza-meta"><strong class="pz-serif">${esc(T($('.experience__meta strong', it)))}</strong> <span>${esc(T($('.experience__meta span', it)))}</span></p><p class="pza-role">${esc(T($('.experience__role', it)))}</p>${$$(':scope > p:not(.experience__role)', it).map(para).join('')}</div>`;
  const piece = (cls, c, span, inner, extra = '') => `<div class="pc ${cls}" data-c="${c}" style="grid-column:span ${span}"${extra}>${inner}</div>`;
  const group = (cls, c, span, zones, extra = ' data-calm="1"') => `<div class="pc pz-group ${cls}" data-c="${c}" style="grid-column:span ${span}"${extra}>${zones.map(([z, h, zc = '']) => `<div class="z pz-zone ${zc}" data-z="${z}">${h}</div>`).join('')}</div>`;
  const P = [];
  const body2 = (h, cls = '') => `<div class="pzc-secbody ${cls}">${h}</div>`;
  const W = ' data-keep="1" data-thick="60"';
  P.push(piece('pzc-title pza-title', 'B', 8, body2(`<a class="pzc-back" href="/">← Home</a><h1 class="pz-serif pzc-h1">${esc(name)}</h1><p class="pza-sub">${esc(sub)}</p><p class="pzc-lede pza-lede">${esc(ps[0] || '')}</p>`, 'pzc-titlebody'), ' data-keep="1" data-thick="80" data-alt="R" data-steep="1"'));
  if (ps[1]) P.push(piece('pza-side', 'Y', 4, `<div class="pza-cols"><p class="pza-p">${esc(ps[1])}</p></div>`, ' data-keep="1" data-thick="70"'));
  const st = ps.slice(2), sp = st.length === 2 ? (st[0].length >= st[1].length ? [7, 5] : [5, 7]) : st.map(() => 12);
  st.forEach((t, i) => P.push(piece('pzc-sec2 pza-sec ' + (st.length === 2 ? 'pzc-sec2--pair' : 'pzc-sec2--b'), ['G', 'R', 'Y'][i % 3], sp[i], body2(`<div class="pza-cols"><p class="pza-p">${esc(t)}</p></div>`), ' data-keep="1" data-thick="70"')));
  const EC = ['Y', 'B', 'G', 'C', 'R', 'Y'], ES = [8, 6, 6, 6, 6, 6];
  if (exp.length) P.push(piece('pza-exp__h', 'R', 4, `<h2 class="pz-serif pz-it pzc-h2">Experience</h2>`, ' data-keep="1" data-thick="60"'));
  exp.forEach((it, i) => P.push(piece('pza-exp__i', EC[i % 6], ES[i] || 6, body2(itemC(it)), W)));
  if (edu.length) P.push(piece('pza-exp__i pza-edu', 'R', (exp.length - 1) % 2 ? 6 : 12, body2(`<h2 class="pz-serif pz-it pzc-h2">Education &amp; recognition</h2>${edu.map(itemC).join('')}`), W));
  P.push(piece('pzc-sec2 pzc-sec2--t pza-cta', 'Y', 12, body2(`<h2 class="pz-serif pz-it pzc-h2">Let’s build something together</h2><p class="pza-p">Questions about content design, AI systems or developer tools are always welcome.</p><p class="pzc-btns"><a class="pz-btn" href="${esc(mail)}">Get in touch</a></p>`), ' data-keep="1" data-thick="80" data-steep="1"'));
  const pz = document.createElement('div');
  pz.className = 'pz pz--case pz--about'; pz.dataset.seed = '5';
  pz.innerHTML = P.join('\n');
  page.replaceWith(pz);
  document.body.classList.add('cb-home', 'pz-casepage');
  const s = document.createElement('script'); s.textContent = PUZZLE_JS; document.body.appendChild(s);
  return true;
}

// The loading screen for the glass pages (home, film pages, about, case studies), English and Hebrew.
// A tile of glass wedges in the site's colors keeps building and coming apart over "Loading portfolio..." until the page's own glass is drawn.
// Rules it keeps:
// - Only shows when the page is slow. It's in the HTML from the first paint, but it stays plain black (the page's own background)
//   for the first 350 ms, so a fast load never shows it.
// - Never traps anyone. Without scripts it never appears. It goes away when the glass is drawn (the pz-ready event from PUZZLE_JS),
//   1.5 s after the page's load event if the glass never got drawn, or after 8 seconds, whichever comes first.
// - With reduced motion the wedges hold still and the screen simply fades out.
// Runs server-side from src/middleware.ts, after the theme, on pages that have the glass (.pz).
// The way out is one function (lzOut) so it can later hand its wedges over to the page's own pieces.

const TEXT = { en: 'Loading portfolio', he: 'טוען את תיק העבודות' };
// the three dots come in one at a time, then start again; their room is kept so the words don't move

const CSS = `#lz{display:none}
.lz-on #lz{display:flex;position:fixed;inset:0;z-index:10000;background:#141414;flex-direction:column;align-items:center;justify-content:center;gap:34px}
.lz-on body{overflow:hidden}
#lz>*{opacity:0;animation:lz-in .3s .35s forwards}
#lz svg{width:min(64vw,300px);height:auto;rotate:-4deg;overflow:visible}
#lz polygon{stroke:#141414;stroke-width:5;stroke-linejoin:round;transition:fill .5s}
#lz p{margin:0;color:#fff;font:700 22px/1.2 Inter,system-ui,sans-serif}
#lz p i{font-style:normal;opacity:0;animation:lz-dot 1.6s infinite}#lz p i:nth-child(2){animation-delay:.3s}#lz p i:nth-child(3){animation-delay:.6s}
@keyframes lz-dot{0%,15%{opacity:0}20%,85%{opacity:1}100%{opacity:0}}
#lz.lz-out{transition:opacity .45s ease-in .15s;opacity:0;pointer-events:none}
#lz.lz-out svg{transition:transform .6s ease-in;transform:scale(3.2)}
@keyframes lz-in{to{opacity:1}}
@media (prefers-reduced-motion:reduce){#lz.lz-out svg{transform:none}#lz p i{animation:none;opacity:1}}`;

// Kept small and plain: it runs before the rest of the page has arrived.
const JS = `(() => {
  const html = document.documentElement, box = document.getElementById('lz');
  if (!box) return;
  const t0 = performance.now(), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const svg = box.querySelector('svg'), NS = 'http://www.w3.org/2000/svg';
  const C = ['#2d62c9', '#d63e2c', '#f4c21b', '#78b13b', '#f6eedf', '#2d62c9', '#f4c21b'];
  // a 3 x 3 grid cut into triangles; corners stay put, edge points slide along their edge, inside points wander
  const N = 3, S = 200 / N, base = [];
  for (let j = 0; j <= N; j++) for (let i = 0; i <= N; i++) base.push([i * S, j * S]);
  const rnd = () => base.map(([x, y], k) => { const i = k % (N + 1), j = (k / (N + 1)) | 0, a = S * 0.42, m = (v) => v > 0 && v < N;
    return [x + (m(i) ? (Math.random() * 2 - 1) * a : 0), y + (m(j) ? (Math.random() * 2 - 1) * a : 0)]; });
  const tris = [];
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const a = j * (N + 1) + i, b = a + 1, c = a + N + 1, d = c + 1; (i + j) % 2 ? tris.push([a, b, d], [a, d, c]) : tris.push([a, b, c], [b, d, c]); }
  const polys = tris.map((t, k) => { const p = document.createElementNS(NS, 'polygon'); p.setAttribute('fill', C[(k * 3) % C.length]); svg.appendChild(p); return p; });
  const put = (pts) => polys.forEach((p, k) => p.setAttribute('points', tris[k].map((i) => pts[i][0].toFixed(1) + ',' + pts[i][1].toFixed(1)).join(' ')));
  // the wedges build the tile and take it apart: each one flies in from outside and locks into place, the tile holds,
  // then they fly off again and come back as a new tile. f per wedge: 0 = locked in place, 1 = thrown out and gone.
  const M = polys.length, ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  let fly = [], f = polys.map(() => 1), live = true, ending = null;
  const shape = () => { const pts = rnd(); put(pts);
    fly = tris.map((t) => { const cx = (pts[t[0]][0] + pts[t[1]][0] + pts[t[2]][0]) / 3, cy = (pts[t[0]][1] + pts[t[1]][1] + pts[t[2]][1]) / 3, an = Math.atan2(cy - 100, cx - 100) + (Math.random() - 0.5) * 0.8, d = 150 + Math.random() * 90;
      return { cx, cy, dx: Math.cos(an) * d, dy: Math.sin(an) * d, r: (Math.random() - 0.5) * 220 }; });
    const a = (Math.random() * M) | 0, b = (Math.random() * M) | 0, c = polys[a].getAttribute('fill'); polys[a].setAttribute('fill', polys[b].getAttribute('fill')); polys[b].setAttribute('fill', c); };
  const place = () => polys.forEach((p, k) => { const v = f[k], o = fly[k];
    p.setAttribute('transform', v ? 'translate(' + (o.dx * v).toFixed(1) + ' ' + (o.dy * v).toFixed(1) + ') rotate(' + (o.r * v).toFixed(1) + ' ' + o.cx.toFixed(1) + ' ' + o.cy.toFixed(1) + ')' : '');
    p.style.opacity = String(Math.max(0, 1 - v * 1.4)); });
  // one round: build 0-1000 ms (wedges one after another), hold to 1700, come apart 1700-2400, then a new tile
  const IN = 1000, HOLD = 1700, OUT = 2400, ONE = 460, lag = (IN - ONE) / M;
  const order = polys.map((_, k) => k).sort(() => Math.random() - 0.5);
  let rs = t0;
  const tick = (now) => { if (!live) return;
    if (ending) { const e = Math.min(1, (now - ending.t) / 350); f = ending.f.map((v) => v * (1 - ease(e))); place(); if (e < 1) requestAnimationFrame(tick); else ending.done(); return; }
    let t = now - rs; if (t >= OUT) { rs = now; t = 0; shape(); order.sort(() => Math.random() - 0.5); }
    order.forEach((k, i) => { const s = t < HOLD ? (t - i * lag) / ONE : (t - HOLD - i * lag) / ONE, e = ease(Math.max(0, Math.min(1, s))); f[k] = t < HOLD ? 1 - e : e; });
    place(); requestAnimationFrame(tick); };
  shape();
  if (still) { f = f.map(() => 0); place(); } else requestAnimationFrame(tick);
  // when the page is ready: every wedge goes straight to its place (350 ms at most), so the tile is whole before it opens
  const settle = () => new Promise((r) => { if (still || !live || f.every((v) => v === 0)) return r(); ending = { t: performance.now(), f: f.slice(), done: r }; });
  let gone = false;
  const end = () => { live = false; box.remove(); html.classList.remove('lz-on'); };
  // the way out: the tile opens up past the edges of the screen and the page shows through
  const lzOut = () => { if (gone) return; gone = true;
    if (performance.now() - t0 < 350) return end(); // never became visible, so just take it away
    settle().then(() => { live = false; box.classList.add('lz-out'); html.classList.remove('lz-on'); setTimeout(end, 650); }); };
  // ready = the glass is drawn, plus the pictures in the first screen (the film poster), which get at most 2.5 more seconds
  const pics = () => { const h = innerHeight, srcs = new Set();
    document.querySelectorAll('.pz-svg image').forEach((i) => { const q = i.getBoundingClientRect(); if (q.top < h && q.bottom > 0) srcs.add(i.getAttribute('href')); });
    document.querySelectorAll('main img').forEach((i) => { const q = i.getBoundingClientRect(); if (q.top < h && q.bottom > 0 && !i.complete) srcs.add(i.currentSrc || i.src); });
    return Promise.race([Promise.all([...srcs].map((s) => new Promise((r) => { const im = new Image(); im.onload = im.onerror = r; im.src = s; }))), new Promise((r) => setTimeout(r, 2500))]); };
  let drawn = false;
  document.addEventListener('pz-ready', () => { drawn = true; pics().then(lzOut); }, { once: true });
  // a backstop in case the glass script never runs: once everything else has loaded, give it 1.5 more seconds
  addEventListener('load', () => setTimeout(() => { if (!drawn) lzOut(); }, 1500), { once: true });
  setTimeout(lzOut, 8000);
})();`;

export function addLoader(document, he) {
  const body = document.body;
  if (!body || !document.querySelector('.pz') || document.getElementById('lz')) return;
  const t = he ? TEXT.he : TEXT.en;
  const html = `<script>document.documentElement.classList.add('lz-on')</script><style>${CSS}</style>`
    + `<div id="lz" role="status" aria-label="${t}..."><svg viewBox="-4 -4 208 208" aria-hidden="true" focusable="false"></svg><p>${t}<i>.</i><i>.</i><i>.</i></p></div>`
    + `<script>${JS}</script>`;
  body.insertAdjacentHTML('afterbegin', html);
}

// The loading screen for the glass pages (home, film pages, about, case studies), English and Hebrew.
// A small tile of glass wedges in the site's colors keeps changing shape over "Loading portfolio" until the page's own glass is drawn.
// Rules it keeps:
// - Only shows when the page is slow. It's in the HTML from the first paint, but it stays plain black (the page's own background)
//   for the first 350 ms, so a fast load never shows it.
// - Never traps anyone. Without scripts it never appears. It goes away when the glass is drawn (the pz-ready event from PUZZLE_JS),
//   1.5 s after the page's load event if the glass never got drawn, or after 8 seconds, whichever comes first.
// - With reduced motion the wedges hold still and the screen simply fades out.
// Runs server-side from src/middleware.ts, after the theme, on pages that have the glass (.pz).
// The way out is one function (lzOut) so it can later hand its wedges over to the page's own pieces.

const TEXT = { en: 'Loading portfolio', he: 'טוען את תיק העבודות' };

const CSS = `#lz{display:none}
.lz-on #lz{display:flex;position:fixed;inset:0;z-index:10000;background:#141414;flex-direction:column;align-items:center;justify-content:center;gap:34px}
.lz-on body{overflow:hidden}
#lz>*{opacity:0;animation:lz-in .3s .35s forwards}
#lz svg{width:min(64vw,300px);height:auto;rotate:-4deg;overflow:visible}
#lz polygon{stroke:#141414;stroke-width:5;stroke-linejoin:round;transition:fill .5s}
#lz p{margin:0;color:#fff;font:700 22px/1.2 Inter,system-ui,sans-serif}
#lz.lz-out{transition:opacity .45s ease-in .15s;opacity:0;pointer-events:none}
#lz.lz-out svg{transition:transform .6s ease-in;transform:scale(3.2)}
@keyframes lz-in{to{opacity:1}}
@media (prefers-reduced-motion:reduce){#lz.lz-out svg{transform:none}}`;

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
  let from = rnd(), to = rnd(), ts = t0, live = true;
  const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const tick = (now) => { if (!live) return; let t = (now - ts) / 900;
    if (t >= 1) { from = to; to = rnd(); ts = now; t = 0; const a = (Math.random() * polys.length) | 0, b = (Math.random() * polys.length) | 0, f = polys[a].getAttribute('fill'); polys[a].setAttribute('fill', polys[b].getAttribute('fill')); polys[b].setAttribute('fill', f); }
    const e = ease(Math.min(t / 0.7, 1)); put(from.map((p, k) => [p[0] + (to[k][0] - p[0]) * e, p[1] + (to[k][1] - p[1]) * e])); requestAnimationFrame(tick); };
  put(from); if (!still) requestAnimationFrame(tick);
  let gone = false;
  const end = () => { live = false; box.remove(); html.classList.remove('lz-on'); };
  // the way out: the tile opens up past the edges of the screen and the page shows through
  const lzOut = () => { if (gone) return; gone = true;
    if (performance.now() - t0 < 350) return end(); // never became visible, so just take it away
    box.classList.add('lz-out'); html.classList.remove('lz-on'); setTimeout(end, 650); };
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
    + `<div id="lz" role="status" aria-label="${t}"><svg viewBox="-4 -4 208 208" aria-hidden="true" focusable="false"></svg><p>${t}</p></div>`
    + `<script>${JS}</script>`;
  body.insertAdjacentHTML('afterbegin', html);
}

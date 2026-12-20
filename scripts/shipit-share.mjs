// Renders the 1200x627 LinkedIn/Open Graph share cards for the Ship-It 500 pages into
// public/ship-it-500/share/. Run after changing season data or art:
//   node --experimental-strip-types scripts/shipit-share.mjs
// Each card: black masthead with the Lap Tops Racing logo, a flat color field with art,
// a big Fraunces headline, and a yellow footer with the URL. Text stays inside a safe area
// so LinkedIn's crop never cuts it.
import { createRequire } from 'node:module';
import { mkdirSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const root = resolve(import.meta.dirname, '..');
// Playwright is not a project dependency: use whichever install is on the machine (NODE_PATH or global).
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH || 'playwright');
const D = await import(pathToFileURL(resolve(root, 'src/data/shipit.ts')).href);
const { DRIVERS, RACERS, BY, NEWS, DONE, STANDINGS, LEGS, carNo } = D;
const out = resolve(root, 'public/ship-it-500/share');
mkdirSync(out, { recursive: true });

// Images are inlined as data URIs: a page made with setContent cannot load file:// URLs.
const pub = (p) => {
  const f = resolve(root, 'public' + p);
  const type = p.endsWith('.png') ? 'image/png' : p.endsWith('.svg') ? 'image/svg+xml' : 'image/jpeg';
  return `data:${type};base64,${readFileSync(f).toString('base64')}`;
};
const art = (id, e = 'neutral') => pub(`/ship-it-500/img/${id}_${e}.png`);
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const logo = readFileSync(resolve(root, 'public/ship-it-500/brand/lap-tops-logo.svg'), 'utf8');

const css = `
* { box-sizing: border-box; margin: 0; padding: 0; }
body { width: 1200px; height: 627px; overflow: hidden; font-family: Inter, sans-serif; background: #141414; }
.card { position: relative; width: 1200px; height: 627px; display: grid; grid-template-rows: 84px 1fr 64px; }
.top { background: #141414; display: flex; align-items: center; justify-content: space-between; padding: 0 56px; border-bottom: 6px solid var(--accent, #f4c21b); }
.top svg { height: 50px; width: auto; }
.tag { font: italic 700 24px 'Archivo Narrow'; color: #f6eedf; text-transform: uppercase; letter-spacing: .02em; }
.field { position: relative; background: var(--c); color: var(--ink); overflow: hidden; display: grid; grid-template-columns: minmax(500px, 1fr) auto; align-items: center; padding: 0 56px; gap: 24px; }
.txt { display: flex; flex-direction: column; gap: 14px; max-width: 680px; }
.kicker { align-self: flex-start; background: #141414; color: #fff; font: 700 20px Inter; letter-spacing: .08em; text-transform: uppercase; padding: 6px 14px; }
h1 { font-family: Fraunces, serif; font-style: italic; font-weight: 900; font-size: 64px; line-height: 1.02; }
h1.s { font-size: 52px; } h1.xs { font-size: 44px; }
p { font-size: 28px; line-height: 1.3; font-weight: 600; max-width: 30ch; }
.num { font-family: Fraunces, serif; font-style: italic; font-weight: 900; font-size: 150px; line-height: .8; color: #fff; -webkit-text-stroke: 5px #141414; paint-order: stroke; text-shadow: 6px 6px 0 #141414; }
.foot { background: #f4c21b; color: #141414; display: flex; align-items: center; justify-content: space-between; padding: 0 56px; font: 700 24px Inter; }
.foot b { font: italic 700 26px 'Archivo Narrow'; text-transform: uppercase; }
.art { align-self: end; display: flex; align-items: flex-end; gap: 0; height: 100%; }
.art img { display: block; }
.row { display: flex; align-items: flex-end; }
.row img { width: 150px; margin-left: -34px; filter: drop-shadow(4px 0 0 rgba(0,0,0,.25)); }
.grid { display: grid; grid-template-columns: repeat(5, 92px); gap: 12px; align-self: center; }
.grid span { width: 92px; height: 92px; border-radius: 50%; border: 4px solid #141414; background: var(--b); overflow: hidden; display: block; }
.grid img { width: 100%; height: 100%; object-fit: cover; object-position: 50% 18%; }
.scene { position: absolute; inset: 0 0 0 auto; width: 46%; height: 100%; object-fit: cover; border-left: 6px solid #141414; }
.play { width: 96px; height: 96px; border-radius: 50%; background: #f4c21b; border: 5px solid #141414; display: grid; place-items: center; box-shadow: 6px 6px 0 #141414; }
.tbl { background: #fff; border: 5px solid #141414; box-shadow: 8px 8px 0 #141414; min-width: 400px; align-self: center; }
.tbl div { display: grid; grid-template-columns: 40px 56px 1fr auto; align-items: center; gap: 12px; padding: 10px 18px; font: 700 26px Inter; color: #141414; border-bottom: 3px solid #e4dccb; }
.tbl div:last-child { border: 0; }
.tbl i { font: italic 900 30px Fraunces; }
.tbl span { width: 52px; height: 52px; border-radius: 50%; border: 3px solid #141414; overflow: hidden; background: var(--b); }
.tbl img { width: 100%; height: 100%; object-fit: cover; object-position: 50% 18%; }
.tbl em { font: 700 30px 'Archivo Narrow'; font-style: normal; }
`;

const page = ({ c = '#d63e2c', ink = '#fff', accent = '#f4c21b', tag = 'The Ship-It 500', kicker, title, size = '', sub, right = '', extra = '', url = 'jeremyhoover.ai/ship-it-500' }) => `<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@600;700&family=Fraunces:ital,opsz,wght@1,9..144,900&family=Archivo+Narrow:ital,wght@0,700;1,700&display=block" rel="stylesheet">
<style>${css}</style></head><body><div class="card" style="--c:${c};--ink:${ink};--accent:${accent}">
<div class="top">${logo}<span class="tag">${esc(tag)}</span></div>
<div class="field">${extra}<div class="txt">${kicker ? `<span class="kicker">${esc(kicker)}</span>` : ''}<h1 class="${size}">${esc(title)}</h1>${sub ? `<p>${esc(sub)}</p>` : ''}</div>${right}</div>
<div class="foot"><span>${esc(url)}</span><b>Lap Tops Racing</b></div></div></body></html>`;

const row = (ids, e = 'triumph', w = 150) => `<div class="art"><div class="row" style="padding-left:34px">${ids.map((id) => `<img src="${art(id, e)}" style="width:${w}px">`).join('')}</div></div>`;
const faces = (ids) => `<div class="grid">${ids.map((id) => `<span style="--b:${BY[id].color}"><img src="${art(id, 'smug')}"></span>`).join('')}</div>`;
const top3 = (rows) => `<div class="tbl">${rows.map((r, i) => `<div><i>${i + 1}</i><span style="--b:${BY[r.id].color}"><img src="${art(r.id, 'smug')}"></span>${esc(BY[r.id].name)}<em>${r.v}</em></div>`).join('')}</div>`;

const cards = {};
const leader = STANDINGS[0];
cards.home = page({ c: '#2d62c9', kicker: 'Season 1', title: 'The Ship-It 500', sub: 'Standings, racer pages and the trailer for the most chaotic race in tech.', right: row(['clara', 'blaze', 'sue', 'auto9'], 'triumph', 180) });
cards.standings = page({ c: '#f4c21b', ink: '#141414', accent: '#d63e2c', kicker: `After Leg ${DONE.length} of 10`, title: 'Season 1 standings', size: 's', sub: `${BY[leader.id].name} leads with ${leader.pts} points.`, right: top3(STANDINGS.slice(0, 3).map((s) => ({ id: s.id, v: `${s.pts} pts` }))) });
cards.schedule = page({ c: '#78b13b', ink: '#141414', kicker: '10 legs', title: 'Schedule and results', size: 's', sub: `Leg ${DONE.length + 1}: ${LEGS[DONE.length].title} is next.`, right: row(['pete', 'chad', 'stella'], 'smug', 230) });
cards.stats = page({ c: '#d63e2c', kicker: 'Season 1', title: 'Stat leaders', sub: 'Laps led, wins, top fives and each racer’s own dysfunction count.', right: row(['auto9', 'stella', 'pingpong'], 'smug', 230) });
cards.drivers = page({ c: '#141414', accent: '#f4c21b', kicker: 'Meet the field', title: '10 racers. 0 roadmaps.', size: 's', sub: 'Every driver, car and design file.', right: faces(DRIVERS.map((d) => d.id)) });
cards.news = page({ c: '#f6eedf', ink: '#141414', kicker: 'News', title: 'Recaps, previews and features', size: 's', right: row(['murk', 'pat', 'blaze'], 'panic', 230) });
cards.design = page({ c: '#f6eedf', ink: '#141414', accent: '#2d62c9', kicker: 'Design system', title: 'How the Ship-It 500 is built', size: 's', sub: 'Characters, cars, color, type and the Synergy Cola brand.', right: `<div class="art"><img src="${art('sue', 'car')}" style="width:420px;align-self:center"></div>` });
cards.watch = page({ c: '#7a3fc4', kicker: 'Season 1 trailer', title: 'Racers, start your deploys.', size: 's', sub: 'Watch the Ship-It 500 trailer.', right: `<div class="art" style="align-items:center;position:relative"><img src="${pub('/ship-it-500/video/poster.jpg')}" style="height:440px;border:5px solid #141414;box-shadow:8px 8px 0 #141414"><div class="play" style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%)"><svg width="40" height="40" viewBox="0 0 10 10"><path d="M3 2l5 3-5 3z" fill="#141414"/></svg></div></div>` });
cards.vote = page({ c: '#f4c21b', ink: '#141414', accent: '#d63e2c', tag: 'Fan poll', kicker: 'Vote now', title: 'Who’s your favorite racer?', size: 's', sub: 'Pick one. See how everyone else voted.', right: `<div class="grid" style="grid-template-columns:repeat(3,92px)">${RACERS.map((d) => `<span style="--b:${d.color}"><img src="${art(d.id, 'smug')}"></span>`).join('')}</div>` });

for (const d of DRIVERS) {
  const s = STANDINGS.find((x) => x.id === d.id);
  const sub = d.id === 'murk' ? 'Starts every leg. Finishes none.' : `${s.rank === 1 ? '1st' : s.rank === 2 ? '2nd' : s.rank === 3 ? '3rd' : s.rank + 'th'} in the standings, ${s.pts} points.`;
  cards[`driver-${d.id}`] = page({ c: d.color, ink: d.ink, kicker: `${d.role} · ${d.car}`, title: d.name, size: d.name.length > 14 ? 's' : '', sub,
    extra: '', right: `<div class="art" style="position:relative;gap:0"><span class="num" style="position:absolute;left:-40px;top:40px;z-index:2">${carNo(d)}</span><img src="${art(d.id, 'smug')}" style="width:370px"></div>` });
}
for (const n of NEWS) {
  const size = n.title.length > 70 ? 'xs' : n.title.length > 40 ? 's' : '';
  cards[`news-${n.slug}`] = page({ c: BY[n.art[0]].color, ink: BY[n.art[0]].ink, kicker: n.kind, title: n.title, size,
    extra: `<img class="scene" src="${pub(`/ship-it-500/news/${n.slug}.jpg`)}">`, right: '<div style="width:500px"></div>' });
}
for (const l of DONE) {
  const w = l.void ? 'clara' : l.order[0];
  if (l.void) { cards[`results-leg-${l.n}`] = page({ c: '#141414', kicker: `Leg ${l.n}: ${l.title}`, title: 'No winner. The finish line drove off.', size: 's', sub: 'It was on a truck marked v2.', right: `<div class="art" style="align-items:center"><img src="${pub('/ship-it-500/img/finish-truck.png')}" style="width:420px"></div>` }); continue; }
  cards[`results-leg-${l.n}`] = page({ c: BY[w].color, ink: BY[w].ink, kicker: `Leg ${l.n} results`, title: `${BY[w].name} wins at ${l.cp}`, size: 's', sub: l.title,
    right: top3(l.order.slice(0, 3).map((id, i) => ({ id, v: i === 0 ? 'Win' : `P${i + 1}` }))) });
}

const browser = await chromium.launch();
const pg = await browser.newPage({ viewport: { width: 1200, height: 627 }, deviceScaleFactor: 1 });
for (const [k, html] of Object.entries(cards)) {
  await pg.setContent(html, { waitUntil: 'networkidle' });
  await pg.evaluate(() => document.fonts.ready);
  await pg.screenshot({ path: `${out}/${k}.jpg`, type: 'jpeg', quality: 90 });
}
await browser.close();
console.log(Object.keys(cards).length, 'cards');

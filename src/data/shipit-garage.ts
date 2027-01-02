// The Lap Tops Garage: where things stand in each racer's bay, and where the camera looks.
// Units are the All Access garage kit's. A bay picture covers x -460 to 1600 and y 180 to 1880.
import { ASSET, BASE, BY } from './shipit';
export const GARAGE = `${ASSET}/garage`;
// The break room TV, the only one that plays. When an episode comes out, point this at it and replace garage/latest.mp4 (silent, 480 x 330) and latest.jpg.
export const LATEST = { show: 'Trailer', title: 'Season 1 trailer: Start Your Engines', blurb: 'Meet all ten racers and their cars, so you know who to root for.', src: `${ASSET}/video/trailer`, poster: `${ASSET}/video/poster.jpg`, page: `${BASE}/watch/` };
export type Cam = [cx: number, cy: number, w: number];
const CAR: Record<string, Cam> = { pat: [690, 1080, 760], sue: [540, 1250, 1000], pete: [540, 1390, 960], clara: [540, 1400, 800], chad: [545, 1310, 1090], pingpong: [540, 1190, 1090], stella: [560, 1230, 1060], blaze: [490, 1230, 800], auto9: [560, 1400, 860], murk: [540, 1330, 1080] };
const WALL: Record<string, Cam> = { pat: [540, 770, 1080], sue: [540, 880, 900], pete: [540, 740, 1080], clara: [540, 740, 1080], chad: [540, 720, 1080], pingpong: [540, 1000, 1140], stella: [540, 770, 1080], blaze: [540, 770, 1080], auto9: [540, 800, 1080], murk: [540, 1000, 1080] };
// where each racer stands, so nobody touches the frame or their car
export const STAND: Record<string, number> = { pat: -112, sue: -112, pete: -99, clara: -112, chad: -112, pingpong: -97, stella: -74, blaze: -64, auto9: -120, murk: -112 };
export const FRONT: Cam = [575, 975, 1780];
export const WHOLE: Cam = [570, 1003, 1760];
// Racers whose bay has an object for every section (being tried on Sue first). Each section zooms in on its own object,
// the racer page opens on the whole bay, and every object can be tapped there. spot: x, y, width, height of the tappable area
export const NEAR: Record<string, Record<string, { cam: Cam; spot: [number, number, number, number]; what: string }>> = {
  sue: {
    '': { cam: [-110, 1236, 600], spot: [-248, 1036, 262, 572], what: 'the racer' },
    stats: { cam: [345, 706, 530], spot: [118, 542, 454, 242], what: 'the scoreboard' },
    results: { cam: [794, 754, 630], spot: [672, 538, 244, 326], what: 'the clipboard' },
    car: { cam: [540, 1250, 1000], spot: [170, 1090, 700, 290], what: 'the car' },
    design: { cam: [1222, 1370, 716], spot: [1040, 1124, 364, 520], what: 'the easel' },
  },
};
// Each racer page section looks at a different part of the bay
export const camFor = (id: string, tab: string): Cam => {
  if (tab && NEAR[id]) return NEAR[id][tab].cam;
  const y = id === 'murk' ? 1200 : Math.max(WALL[id][1], 820);
  return tab === 'car' ? CAR[id] : tab === 'design' ? WALL[id] : tab === 'stats' ? [id === 'murk' ? 330 : 300, y, 660] : tab === 'results' ? [745, y, 660] : FRONT;
};
export const camCss = ([cx, cy, w]: Cam, ar: number) => {
  const h = w / ar, x = Math.max(-460, Math.min(1600 - w, cx - w / 2)), y = Math.max(180, Math.min(1880 - h, cy - h / 2));
  return `scale(${(2060 / w).toFixed(4)}) translate(${(-(x + 460) / 20.6).toFixed(3)}%,${(-(y - 180) / 17).toFixed(3)}%)`;
};
const SHORT: Record<string, string> = { pingpong: 'Ping & Pong', auto9: 'AUTO-9', murk: 'Murk', sue: 'Sue', pete: 'Pete' };
export const short = (id: string) => SHORT[id] ?? BY[id].first;
export const own = (id: string) => `${short(id)}’s`;
// The Car section's two lines: what the shape says about the racer, and the sponsor's slogan
export const CAR_COPY: Record<string, { shape: string; sponsor: string }> = {
  pat: { shape: 'The front arrives a full quarter before the back.', sponsor: 'Always on time. Eventually.' },
  sue: { shape: 'Every patch is covering an older patch.', sponsor: 'Temporary since forever.' },
  pete: { shape: 'One smooth curve from nose to tail, and no way in.', sponsor: 'Looks fine from here.' },
  clara: { shape: 'Small, clear and easy to park. Nothing extra.', sponsor: 'It’s ink.' },
  chad: { shape: 'Long enough to fit every promise he’s made.', sponsor: 'Now with 40% more synergy.' },
  pingpong: { shape: 'Room for two drivers and one argument.', sponsor: 'It worked when we tested it.' },
  stella: { shape: 'Built for speed, according to the data.', sponsor: 'Twisted, salted and significant.' },
  blaze: { shape: 'One wheel, because two felt like a compromise.', sponsor: 'There’s always another round.' },
  auto9: { shape: 'No corners, no edges and no seat for a second opinion.', sponsor: 'Ask nicely.' },
  murk: { shape: 'The shape of every rental car at every offsite.', sponsor: 'Decision expected next quarter.' },
};

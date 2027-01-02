// The Lap Tops Garage: where things stand in each racer's bay, and where the camera looks.
// Units are the All Access garage kit's. A bay picture covers x -460 to 1600 and y 180 to 1880.
import { ASSET, BASE, BY } from './shipit';
export const GARAGE = `${ASSET}/garage`;
// The break room TV, the only one that plays. When an episode comes out, point this at it and replace garage/latest.mp4 (silent, 480 x 330) and latest.jpg.
export const LATEST = { show: 'Trailer', title: 'Season 1 trailer: Start Your Engines', blurb: 'Meet all ten racers and their cars, so you know who to root for.', src: `${ASSET}/video/trailer`, poster: `${ASSET}/video/poster.jpg`, page: `${BASE}/watch/` };
export type Cam = [cx: number, cy: number, w: number];
const CAR: Record<string, Cam> = { pat: [690, 1180, 760], sue: [540, 1250, 1000], pete: [540, 1390, 960], clara: [540, 1400, 800], chad: [545, 1310, 1090], pingpong: [540, 1190, 1090], stella: [560, 1230, 1060], blaze: [490, 1262, 800], auto9: [560, 1400, 860], murk: [540, 1330, 1080] };
// where each racer stands, so nobody touches the frame or their car
export const STAND: Record<string, number> = { pat: -112, sue: -112, pete: -99, clara: -112, chad: -112, pingpong: -97, stella: -74, blaze: -64, auto9: -120, murk: -112 };
export const FRONT: Cam = [575, 975, 1780];
export const WHOLE: Cam = [570, 1003, 1760];
// Every racer page section zooms in on its own object in the bay: the racer (Bio), a scoreboard (Stats), a clipboard (Results), the car, and the
// racer's drawing sheet (Design), on an easel, or pinned to the wall where there's no floor for one. The page opens on the whole bay, where the
// racer and the car can be tapped. The other three show up only in their own close-up, so the garage never looks busy.
type Put = [x: number, y: number, scale: number];
type Spot = [x: number, y: number, w: number, h: number];
type Props = { board: Put; clip: Put; sheet: Put; pinned?: boolean };
const SIDE: Props = { board: [-270, 420, 0.68], clip: [-225, 606, 0.9], sheet: [1036, 1128, 1] };
export const PROPS: Record<string, Props> = Object.fromEntries(Object.keys(STAND).map((id) => [id, SIDE]));
PROPS.sue = { board: [122, 546, 1], clip: [676, 542, 1], sheet: [1030, 1128, 1] };
// Ping and Pong stand on both sides, so their sheet hangs on the wall and Bio keeps the whole bay in view
PROPS.pingpong = { board: [384, 506, 0.7], clip: [-236, 740, 0.84], sheet: [-298, 410, 0.84], pinned: true };
// top of each racer's hair, and how far the car reaches: x, y, width, height
const HAIR: Record<string, number> = { murk: 1102, sue: 1041, pete: 1040, pat: 1061, clara: 1093, chad: 1077, blaze: 961, stella: 1086, auto9: 1043 };
const CARS: Record<string, Spot> = { murk: [140, 1050, 860, 440], sue: [170, 1090, 700, 290], pete: [210, 1290, 680, 170], pat: [470, 1120, 530, 150], clara: [340, 1200, 420, 250], chad: [130, 1180, 920, 180], pingpong: [20, 1050, 1040, 270], stella: [190, 1040, 850, 320], blaze: [270, 1000, 330, 400], auto9: [350, 1250, 470, 230] };
export const NEAR: Record<string, Record<string, { cam: Cam; spot?: Spot; what?: string }>> = Object.fromEntries(Object.entries(PROPS).map(([id, { board: [bx, by, b], clip: [kx, ky, k], sheet: [sx, sy, s] }]) => {
  const top = (HAIR[id] ?? 22) - 22, tall = (1344 - top) / 0.75;
  return [id, {
    ...(top && { '': { cam: [STAND[id], top + tall / 2, tall * 1.378], spot: [STAND[id] - 136, top + 17, 262, 1590 - top], what: 'the racer' } }),
    stats: { cam: [bx + 223 * b, by + 160 * b, 530 * b] },
    results: { cam: [kx + 118 * k, ky + 212 * k, 630 * k] },
    car: { cam: CAR[id], spot: CARS[id], what: 'the car' },
    design: { cam: [sx + 192 * s, sy + 242 * s, 716 * s] },
  } as Record<string, { cam: Cam; spot?: Spot; what?: string }>];
}));
// Recurring, on Murk's table, has a close-up and a page of its own. The tap area is bigger than the drawing, so a finger can hit it.
NEAR.murk.recurring = { cam: [455, 1445, 380], spot: [341, 1296, 228, 228], what: 'the little calendar on the table' };
// Each racer page section looks at a different part of the bay
export const camFor = (id: string, tab: string): Cam => (tab ? NEAR[id][tab].cam : FRONT);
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

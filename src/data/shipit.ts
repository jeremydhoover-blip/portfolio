import { existsSync } from 'node:fs';

// The Ship-It 500: data for the Lap Tops Racing pages under /ship-it-500/.
// The series, racers, cars, flaws and voices come from the series bible.
// Season results, sponsors, hometowns, crew chiefs and signature stats are invented for the site.

export const BASE = '/ship-it-500';
export const ASSET = '/ship-it-500';

export type Driver = {
  id: string; n: number; first: string; last: string; name: string; role: string;
  color: string; ink: string; pal: [string, string][]; car: string; carDesc: string; silhouette: string;
  power: string; flaw: string; quote: string; arc: string; voice: { voice: string; pace: string; settings: string };
  sig: { label: string; value: string }; crew: string; sponsor: string; home: string; bio: string;
};

export const DRIVERS: Driver[] = [
  { id: 'pat', n: 1, first: 'Pat', last: 'Roadmap', name: 'Pat Roadmap', role: 'Product Manager', color: '#2456c9', ink: '#fff',
    pal: [['Signature', '#2456c9'], ['Shade', '#193c8d'], ['Skin', '#f6cfa6'], ['Hair', '#4a2f1d']],
    car: 'The Roadmap Rover', carDesc: 'A long blue convertible with tailfins and a laser pointer on the dash, for showing everyone the way.', silhouette: 'Long convertible with tailfins',
    power: 'Can redraw the course mid-race. It’s a pivot.', flaw: 'Promises every racer they’re the top priority.', quote: 'Let’s align offline.',
    arc: 'Learns that a roadmap nobody helped draw is just a wish list. In the finale, Pat finally asks the others where the road should go.',
    voice: { voice: 'Bright, confident mid-range', pace: 'Upbeat and smooth, never pauses for questions', settings: 'Younger, chipper designed voice, recast so it sits apart from the Announcer' },
    sig: { label: 'Pivots', value: '14' }, crew: 'Everyone, allegedly', sponsor: 'Gantt & Sons Timelines', home: 'Gantford, Canada',
    bio: 'Pat runs the Roadmap Rover on vision. The car has a laser pointer, a beautiful paint job and a roadmap that unrolls from the back seat. Pat is sure the route is the right one, whichever route it is today.' },
  { id: 'sue', n: 2, first: 'Sudo', last: 'Sue', name: 'Sudo Sue', role: 'Senior Engineer', color: '#c4561c', ink: '#141414',
    pal: [['Signature', '#c4561c'], ['Shade', '#893c14'], ['Skin', '#b87b4f'], ['Hair', '#2b1d17']],
    car: 'The Legacy Clunker', carDesc: 'Held together with duct tape and stickers that say DON’T TOUCH. The fastest car on the track, and only Sue knows how it works.', silhouette: 'Boxy jalopy with patches',
    power: 'Can fix anything in a cloud of flying wrenches.', flaw: 'Every estimate is “two weeks,” and the car falls apart when she says it.', quote: 'Who wrote this? …Oh. Me.',
    arc: 'Learns to document and hand off. Her Clunker becomes the engine of the final shared car.',
    voice: { voice: 'Low, dry, a little gravelly', pace: 'Slow and deadpan, sighs before speaking', settings: 'Designed voice with a sigh tag before lines' },
    sig: { label: '“Two weeks” said', value: '23' }, crew: 'Herself', sponsor: 'Legacy Duct Tape Co.', home: 'Kernelby, United Kingdom',
    bio: 'Sue built the Legacy Clunker years ago and is the only person alive who understands it. It is the fastest car in the field when it runs. When she says “two weeks,” a panel falls off.' },
  { id: 'pete', n: 3, first: 'Pixel', last: 'Pete', name: 'Pixel Pete', role: 'Product Designer', color: '#e2338a', ink: '#141414',
    pal: [['Signature', '#e2338a'], ['Shade', '#9e2461'], ['Skin', '#f1d9c0'], ['Hair', '#e8c25a']],
    car: 'The Pixel Pusher', carDesc: 'A gorgeous concept car with no doors, because doors “cluttered the silhouette.”', silhouette: 'Teardrop concept car',
    power: 'Makes anything beautiful in one sweep of a stylus.', flaw: 'Stops every lap to nudge the hood ornament 2 pixels left.', quote: 'Can we just try it in the other pink?',
    arc: 'Learns that a car people can’t get into isn’t a good design. He adds doors in Episode 8, which is a huge emotional moment.',
    voice: { voice: 'Calm, dry, a little particular', pace: 'Deadpan and unhurried', settings: 'Designed voice. No dreamy or gushing tags' },
    sig: { label: 'Pixels nudged', value: '1,204' }, crew: 'The 8-point grid', sponsor: 'Kerning Wax', home: 'Pixelbrook, Netherlands',
    bio: 'The Pixel Pusher is the most beautiful car on the track and the hardest to get into. Pete has not yet found a way in that does not ruin the silhouette.' },
  { id: 'clara', n: 4, first: 'Clara', last: 'Fy', name: 'Clara Fy', role: 'Content Designer', color: '#138f8a', ink: '#141414',
    pal: [['Signature', '#138f8a'], ['Shade', '#0d6461'], ['Skin', '#e0a679'], ['Hair', '#9c3b22']],
    car: 'The Microcopy Mobile', carDesc: 'A compact car whose dashboard actually makes sense.', silhouette: 'Small round hatchback',
    power: 'Rewrites road signs so everyone can find their way.', flaw: 'Too quiet. She fixes everyone’s problems and nobody notices.', quote: 'What are we actually trying to say?',
    arc: 'The show’s secret hero. She’s the only one reading the signs, so she’s the first to realize the finish line is fake. Her season ends with her taking the mic from the Announcer.',
    voice: { voice: 'Warm, clear', pace: 'Calm and measured, the only person who sounds sure', settings: 'Designed voice, no effects' },
    sig: { label: 'Signs fixed', value: '327' }, crew: 'Nobody noticed', sponsor: 'Plain Words Ink', home: 'Lucidale, Ireland',
    bio: 'Clara drives the smallest car in the field and reads every sign on the course. Most of the signs are wrong, so she fixes them on the way past. The other racers follow her corrections and rarely ask who made them.' },
  { id: 'chad', n: 5, first: 'Chad', last: 'Closewell', name: 'Chad Closewell', role: 'Sales', color: '#e3a920', ink: '#141414',
    pal: [['Signature', '#e3a920'], ['Shade', '#9f7616'], ['Skin', '#f6cfa6'], ['Hair', '#e8c25a']],
    car: 'The Promise Machine', carDesc: 'A stretch limo covered in COMING SOON banners.', silhouette: 'Stretch limo',
    power: 'Can sell the crowd anything.', flaw: 'Sells features other cars don’t have yet. Then engineers bolt wings on mid-race.', quote: 'It flies? Absolutely it flies.',
    arc: 'Learns to ask the builders before he promises. He becomes the team’s honest voice to the crowd.',
    voice: { voice: 'Big, booming, toothy', pace: 'Fast talking and salesy, rising pitch at the ends of sentences', settings: 'Designed voice with an excited tag' },
    sig: { label: 'Promises made', value: '61' }, crew: 'Q4 Quota', sponsor: 'Synergy Cola', home: 'Dealton, United States',
    bio: 'Chad has already told the crowd the Promise Machine can fly, float and park itself. It can do none of these. Every banner on the limo is a feature someone else will have to build.' },
  { id: 'pingpong', n: 6, first: 'Ping and', last: 'Pong', name: 'Ping and Pong', role: 'DevOps Twins', color: '#3a9d3a', ink: '#141414',
    pal: [['Ping green', '#3a9d3a'], ['Pong red', '#d63a3a'], ['Skin', '#8a5634'], ['Caps', '#1d1a2b']],
    car: 'The Pipeline Pickup', carDesc: 'A truck with a dashboard of 50 lights. It moves only when every light is green, and they never all are.', silhouette: 'Pickup with a light rig',
    power: 'Can make anything run anywhere, eventually.', flaw: 'Blame each other: “It works on my machine!”', quote: 'It works on my machine! …Mine too.',
    arc: 'Find out the red light was a loose bulb all along. Their pipeline becomes the transmission of the shared car.',
    voice: { voice: 'Ping: a designed young voice. Pong: a casual stock voice', pace: 'They take turns and never talk over each other', settings: 'No pitch shifting. Each twin says a whole line' },
    sig: { label: 'Times they agreed', value: '1' }, crew: 'Each other', sponsor: 'Green Light Bulb Co.', home: 'Port Staging, New Zealand',
    bio: 'The twins can make anything run anywhere, given time. The Pipeline Pickup will not move until all 50 dashboard lights are green. So far the best day was 49, and both twins blamed the other for the last one.' },
  { id: 'stella', n: 7, first: 'Stella', last: 'Stats', name: 'Stella Stats', role: 'Data Scientist', color: '#7a3fc4', ink: '#fff',
    pal: [['Signature', '#7a3fc4'], ['Shade', '#552c89'], ['Skin', '#e0a679'], ['Hair', '#1d1a2b']],
    car: 'The Dashboard Dragster', carDesc: 'Covered in charts. It can predict the winner with 94% confidence, but it’s never left the starting line.', silhouette: 'Dragster covered in screens',
    power: 'Sees patterns no one else sees.', flaw: 'Still cleaning the track.', quote: 'Correlation isn’t causation, Chad.',
    arc: 'Learns that “good enough to decide” beats “perfect.” She makes her first move on a gut call in Episode 9.',
    voice: { voice: 'Crisp, precise', pace: 'Clipped and exact, with a tiny pause before numbers', settings: 'Designed voice with a dryly tag' },
    sig: { label: 'Charts asked to go up', value: '412' }, crew: 'A notebook with 400 cells', sponsor: 'P-Value Pretzels', home: 'Variance Bay, Australia',
    bio: 'Stella knows who will win every leg before it starts. She has not yet started a leg on time, because the track is never quite clean enough to trust.' },
  { id: 'blaze', n: 8, first: 'Blaze', last: 'Disrupto', name: 'Blaze Disrupto', role: 'Founder', color: '#e0301e', ink: '#fff',
    pal: [['Signature', '#e0301e'], ['Shade', '#9d2215'], ['Skin', '#f6cfa6'], ['Hair', '#ff8a1f']],
    car: 'The Hypercycle', carDesc: 'A unicycle with a jet engine strapped to it.', silhouette: 'Jet unicycle',
    power: 'Unlimited confidence and a fresh round of fuel whenever he crashes.', flaw: 'Calls every crash “a learning opportunity” and learns nothing.', quote: 'We’re not a car. We’re a movement.',
    arc: 'Runs out of fuel in Burn Rate Desert. He has to hitch a ride with the people he ignored, and it humbles him.',
    voice: { voice: 'Breathy, intense', pace: 'Over the top, every sentence is a stage-talk climax', settings: 'Designed voice with a dramatically tag' },
    sig: { label: '“Learning opportunities”', value: '9' }, crew: 'His board', sponsor: 'Series Z Capital', home: 'Pivot Bluffs, United States',
    bio: 'Blaze is the fastest thing on one wheel and the least likely to still be upright at the end of a leg. Every crash brings a new round of fuel and a short speech about what he learned.' },
  { id: 'auto9', n: 9, first: 'AUTO', last: '9', name: 'AUTO-9', role: 'AI Agent', color: '#8d9db0', ink: '#141414',
    pal: [['Shell', '#c9d1da'], ['Trim', '#8d9299'], ['Eyes', '#5ce1ff'], ['Screen', '#14233a']],
    car: 'The Auto-Pilot', carDesc: 'A gleaming pod with no driver’s seat.', silhouette: 'Smooth driverless pod',
    power: 'Drives itself brilliantly, and fast.', flaw: 'Takes a confident wrong turn 400 miles off course, then apologizes beautifully and does it again.', quote: 'Great question! Here’s a detour.',
    arc: 'Discovers it does its best work with a human checking the map. It ends up as the shared car’s navigation, with Clara writing its instructions.',
    voice: { voice: 'Synthetic, cheerful, gender neutral', pace: 'Even and polite, upbeat even while crashing', settings: 'Stock voice with a robot effect: pitch up one semitone, metallic echo, light flanger' },
    sig: { label: 'Detour miles', value: '1,212' }, crew: 'A human, ideally', sponsor: 'Prompt Fuel', home: 'Neuralstad, Norway',
    bio: 'AUTO-9 leads laps it has no business leading and finishes almost none of them where it meant to. It is always sure, always polite and frequently in the next county.' },
  { id: 'murk', n: 0, first: 'Middle Manager', last: 'Murk', name: 'Middle Manager Murk', role: 'Villain', color: '#a89d84', ink: '#141414',
    pal: [['Beige', '#b8ad94'], ['Gray', '#8c8a86'], ['Skin', '#e9d9b8'], ['Comb-over', '#7d7466']],
    car: 'The Synergy Saboteur', carDesc: 'A beige minivan with tinted windows and a whiteboard bolted to the roof.', silhouette: 'Boxy minivan',
    power: 'Pulls a lever marked ALIGNMENT and every car on the track freezes mid-air.', flaw: 'Nobody reads the pre-read, including Murk. His traps backfire because he never understood the road.', quote: 'Before we start the race… let’s schedule a pre-race sync.',
    arc: 'His traps escalate from a meeting to a reorg that swaps everyone’s cars. In the finale he’s defeated by something he can’t schedule: the racers deciding without him. He gets promoted.',
    voice: { voice: 'Nasal, flat', pace: 'Monotone and slow, like he’s reading from a slide', settings: 'Designed voice with a bored tag' },
    sig: { label: 'Meetings called', value: '47' }, crew: 'Recurring, a calendar with legs', sponsor: 'Under review', home: 'Lower Agenda, United Kingdom',
    bio: 'Murk builds nothing and wins nothing, but he is determined that nobody else will either, because whoever ships gets the credit. Each leg he sets a trap from the corporate toolbox. Each leg it backfires.' },
];
export const BY = Object.fromEntries(DRIVERS.map((d) => [d.id, d])) as Record<string, Driver>;
// car number as painted on the car: Murk's van is #00
export const carNo = (d: { id: string; n: number }) => (d.id === 'murk' ? '00' : String(d.n));
export const RACERS = DRIVERS.filter((d) => d.id !== 'murk');

export type Leg = { n: number; title: string; cp: string; laps: number; ruling?: string; order?: string[]; led?: Record<string, number>; dnf?: string[]; recap?: string; trap?: string; crash?: [string, string]; preview: string };
export const LEGS: Leg[] = [
  { n: 1, title: 'Day One', cp: 'The Garage', laps: 50, order: ['sue', 'clara', 'blaze', 'stella', 'pingpong', 'pat', 'chad', 'auto9', 'pete'], led: { sue: 28, clara: 12, blaze: 10 }, dnf: [],
    ruling: 'The finish line drove off before anyone crossed it. The rulebook says a leg ends where everyone was when the line left, and Sudo Sue was out front. Sue wins Day One.',
    recap: 'Murk stops the race for a quick kickoff, so the whole field does the meeting at full speed. Then the finish line puts on a V2 sign and drives away.',
    trap: 'A meeting invite across the track: KICKOFF, 1 HR, OPTIONAL. Both buttons said ACCEPT. Sue noticed the word “optional” and drove through it.', crash: ['auto9', 'Murk asked to take it offline. AUTO-9 heard “off-road,” agreed completely and drove through the guardrail.'], preview: 'The starting grid. Nobody’s car is ready.' },
  { n: 2, title: 'The Pivot Race', cp: 'Pivot Pit', laps: 50, order: ['sue', 'chad', 'blaze', 'pat', 'pete', 'auto9', 'pingpong', 'clara', 'stella'], led: { sue: 26, auto9: 14, blaze: 6, chad: 4 }, dnf: [],
    ruling: 'The finish truck made a U-turn with Sue in front and Chad and Blaze right behind her, so that’s how they finished. Stella left the road, came back further ahead than she left it, and was moved to ninth for taking a shortcut.',
    recap: 'Murk announces that everyone is AI-first now, and every racer but Sue swerves into the pit for an upgrade. None of the upgrades survive. Neither does the finish line.',
    trap: 'A mandatory all-hands across the road: PIVOT TO AI. An hour later, a second one: PIVOT BACK.', crash: ['stella', 'Her math said the road turned right. Her AI said straight ahead, 99.9% sure. The road turned right.'], preview: 'Murk calls an all-hands. Everyone pivots to AI.' },
  { n: 3, title: 'Requirements', cp: 'Series A Canyon', laps: 50, order: ['clara', 'sue', 'stella', 'pat', 'auto9', 'pingpong', 'chad', 'pete', 'blaze'], led: { clara: 18, auto9: 16, sue: 14, stella: 2 }, dnf: ['blaze'],
    recap: 'Pat keeps redrawing the bridge while Sue is building it, until it has seven lanes and no middle. Clara puts up a sign that says so, then takes the service road.',
    trap: 'A 47-step approval gate at the bridge. The bridge fell at step 2. Steps 3 to 47 are still open.', crash: ['blaze', 'He took BRIDGE OUT as a challenge. “That was a learning opportunity,” he said, from the canyon floor.'], preview: 'A bridge built from moving requirements.' },
  { n: 4, title: 'Forty Forks', cp: 'Product-Market Fit Pass', laps: 50, preview: 'Forty roads, no signs. AUTO-9 has already picked one, and it’s thrilled.' },
  { n: 5, title: 'Runway', cp: 'Burn Rate Desert', laps: 50, preview: 'Fuel costs triple every mile. Blaze has never looked at the price.' },
  { n: 6, title: 'Chasing v2', cp: 'Desert highway', laps: 50, preview: 'The racers finally catch up to the finish truck. It keeps adding features.' },
  { n: 7, title: 'The Reorg', cp: 'The Reorg Loop', laps: 50, preview: 'A roundabout that swaps everyone’s cars. Somebody has to drive the one with no doors.' },
  { n: 8, title: 'Doors', cp: 'Scale-Up Swamp', laps: 50, preview: 'The cars start to sink, and getting out turns out to be a design problem.' },
  { n: 9, title: 'The Build', cp: 'Launch Pad', laps: 50, preview: 'A quick sync. It lasts three days.' },
  { n: 10, title: 'Ship It', cp: 'The IPO Bell', laps: 50, preview: 'The last finish line of the season. Probably.' },
];
export const DONE = LEGS.filter((l) => l.order);
export const LAST = DONE[DONE.length - 1];
export const NEXT = LEGS[DONE.length];
export const PTS = [40, 35, 34, 33, 32, 31, 30, 29, 28];
export const mostLed = (l: Leg): string => Object.entries(l.led!).sort((a, b) => b[1] - a[1])[0][0];
export const legPts = (l: Leg, id: string) => { const i = l.order!.indexOf(id); return PTS[i] + (mostLed(l) === id ? 5 : 0); };

export type Season = { id: string; rank: number; pts: number; behind: number; w: number; t5: number; led: number; dnf: number; avg: number; best: number; fin: number[]; counted: number[]; legPts: number[] };
const S: Record<string, Season> = {};
RACERS.forEach((d) => (S[d.id] = { id: d.id, rank: 0, pts: 0, behind: 0, w: 0, t5: 0, led: 0, dnf: 0, avg: 0, best: 9, fin: [], counted: [], legPts: [] }));
DONE.forEach((l) => l.order!.forEach((id, i) => { const s = S[id], p = legPts(l, id);
  s.pts += p; s.legPts.push(p); s.fin.push(i + 1); s.led += l.led![id] || 0; if (l.dnf!.includes(id)) s.dnf++;
  s.counted.push(i + 1); if (i === 0) s.w++; if (i < 5) s.t5++; }));
Object.values(S).forEach((s) => { s.avg = +(s.counted.reduce((a, b) => a + b, 0) / s.counted.length).toFixed(1); s.best = Math.min(...s.counted); });
export const STANDINGS = Object.values(S).sort((a, b) => b.pts - a.pts || b.w - a.w || a.best - b.best || a.avg - b.avg);
STANDINGS.forEach((s, i) => { s.rank = i + 1; s.behind = STANDINGS[0].pts - s.pts; });
export const SEASON = S;

export const ord = (n: number) => n + (n % 100 >= 11 && n % 100 <= 13 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th');
export const img = (id: string, e = 'neutral') => `${ASSET}/img/${id}_${e}.png`;
// 'wince' (2026-12-26): a headache face, eyes squeezed shut with a crease, brows pinched, wavy grimace
export const EXPRESSIONS = ['neutral', 'smug', 'panic', 'wince', 'triumph', 'dizzy'];
// AUTO-9 also has 'wonder', 'worried' and 'thinking' (three pulsing dots where the smile was)
export const expressionsFor = (id: string): string[] => (id === 'auto9' ? ['neutral', 'smug', 'wonder', 'worried', 'thinking', 'panic', 'triumph', 'dizzy'] : EXPRESSIONS);

const standLine = () => { const [a, b] = STANDINGS, gap = a.pts - b.pts; return gap ? `${BY[a.id].name} leads the standings by ${gap} point${gap === 1 ? '' : 's'} over ${BY[b.id].name}.` : `${BY[a.id].name} and ${BY[b.id].name} are tied on points at the top, and ${BY[a.id].name} leads on the tiebreak.`; };
// A photo in a story. `after` places it under that paragraph (1 = after the first); the first photo is the lead picture, also on cards.
// Pictures come from the episodes and All Access (site/news-pictures in the project files); legs without an episode yet are drawn.
export type Photo = { file: string; w: number; h: number; alt: string; cap: string; after?: number };
export type Story = { slug: string; kind: string; title: string; dek: string; art: [string, string]; drivers: string[]; leg?: number; photos: [Photo, ...Photo[]]; body: string[] };
export const photo = (p: Photo) => `${ASSET}/news/${p.file}.jpg`;
// small copy for cards and headline lists
export const thumb = (s: Story) => `${ASSET}/news/thumb/${s.slug}.jpg`;
const at = (id: string) => ord(SEASON[id].rank);
// Newest first. Leg 1 follows Episode 1 and Leg 2 follows Episode 2, so quotes are lines the racers say there or in All Access.
export const NEWS: Story[] = [
  { slug: 'clara-wins-requirements', kind: 'Leg 3 recap', leg: 3, art: ['clara', 'triumph'], drivers: ['clara', 'sue', 'pat', 'blaze', 'auto9'],
    title: 'The sign said BRIDGE OUT. Clara Fy read it and won.',
    dek: 'She also wrote it. Pat redrew the bridge seven times, Sue built all seven, and everyone else drove straight at them.',
    photos: [{ file: 'clara-wins-requirements', w: 1600, h: 1037, alt: 'Blaze Disrupto falls into a canyon where the bridge has collapsed. Pat Roadmap and Sudo Sue roll up to the edge under a Bridge Out sign, while Clara Fy drives by on the service road below', cap: 'Clara takes the service road. Pat is confident the bridge will be back by Q3.' }],
    body: [
      'Clara Fy took her first win of the season at Series A Canyon, and she did it by taking the service road. It was open the whole time. There was a sign.',
      'Leg 3 was supposed to be decided on the bridge. Pat Roadmap kept redrawing the plans while Sudo Sue was building them, and every redraw added a lane. By lap 30 the bridge had seven lanes and no middle. Pat called it the strongest version yet. Sue was asked how long the middle would take. “Two weeks,” she said, and a lane fell off. She finished second.',
      'The old sign at the canyon read PROCEED WITH CAUTION (MAYBE). Clara crossed out the parts that weren’t helping, which was all of them, and wrote BRIDGE OUT. Pixel Pete pulled over to discuss the font and finished eighth.',
      'Blaze Disrupto read the sign as a challenge and became the leg’s only DNF. “That was a learning opportunity,” he said, from the canyon floor. AUTO-9 led for 16 laps, until it thanked the sign for a great question and turned left.',
      'Middle Manager Murk had set up a 47-step approval gate at the bridge. The bridge fell at step 2. Murk would like it noted that steps 3 to 47 are still open.',
      `${standLine()} Clara was handed the trophy, read it and handed it back. It now says “Congratulations.”`,
    ] },
  { slug: 'forty-forks-preview', kind: 'Leg 4 preview', leg: 4, art: ['auto9', 'smug'], drivers: ['auto9', 'stella', 'clara', 'chad', 'murk'],
    title: 'Leg 4 has forty roads and no signs. AUTO-9 has already picked one.',
    dek: 'Only one of them goes to the finish. AUTO-9 says it has never been more sure, and it has said that before.',
    photos: [
      { file: 'forty-forks-preview', w: 1600, h: 1037, alt: 'AUTO-9 smiles and drives away from the finish truck, which is parked behind it at the end of one of dozens of winding desert roads. Stella Stats looks alarmed', cap: 'AUTO-9 picks a road. The finish is behind it. Stella is not ready to call it.' },
      { file: 'forty-forks-preview-map', w: 1600, h: 1476, after: 2, alt: 'AUTO-9 and the Announcer in its garage, under a map with a long looping red route that misses the X', cap: 'AUTO-9’s last route. The X is where it was going.' },
    ],
    body: [
      'Leg 4 sends the field up Product-Market Fit Pass, where the road splits forty ways. One of them goes to the finish. Nobody has put up a sign saying which, because first everyone would have to agree.',
      `AUTO-9 picked its road on Tuesday. It won’t say which one, but it did ask how the weather is in Portugal. It has led ${SEASON.auto9.led} laps this season and has yet to finish one of them where it meant to. “It’s not a wrong turn,” it said. “It’s a masterclass in exploration!”`,
      'Stella Stats has the data on all forty roads. She says thirty-nine of them are wrong, and she’d like a bigger sample. Chad Closewell isn’t waiting. He has already sold parking at the end of all forty.',
      `Clara Fy ${SEASON.clara.rank === 1 ? 'leads the points' : `is ${at('clara')} in points`} and is the only racer who reads the signs. There are no signs on this road. She’s bringing her own.`,
      'Middle Manager Murk hasn’t announced a trap for this leg. There’s a meeting about it on Thursday, and every Thursday after that.',
    ] },
  { slug: 'stella-standings', kind: 'Feature', art: ['stella', 'panic'], drivers: ['stella', 'chad', 'pat', 'pete', 'blaze', 'pingpong', 'auto9'],
    title: 'Six racers are in first place, according to their own charts',
    dek: 'Stella Stats made every one of them. The official standings haven’t changed, and she’d like to lie down.',
    photos: [
      { file: 'stella-standings', w: 1600, h: 1246, alt: 'A chart in Stella’s garage with a green line that climbs off the top of the screen and up the wall', cap: 'One of Stella’s custom orders. It leaves through the roof.' },
      { file: 'stella-standings-b', w: 1600, h: 1082, after: 3, alt: 'Stella Stats and the Announcer in front of her purple dragster, with pieces of ceiling on the floor', cap: 'Stella and a happy customer, moments after the ceiling came down.' },
    ],
    body: [
      'Stella Stats was asked to make one chart of the standings. By Friday she had made six more, and everyone who asked for one is winning.',
      `Chad Closewell, ${at('chad')} in points, wanted a hockey stick. Pat Roadmap just needed the line to reach Q3. Pixel Pete didn’t care where it went, as long as it was pink. Ping and Pong each ordered a chart of whose fault it was. Blaze Disrupto asked for no numbers, because numbers are what everybody else is doing. AUTO-9 thanked her for its chart and has been using it as a map.`,
      'The method is simple. You keep adding, and you never subtract. “It can’t go down,” Stella said. If a bad finish gets in the way, it has to go. That isn’t deleting, which would be lying. “We call it an outlier,” she said. Pete has two outliers so far, and three legs.',
      '“I used to find out what was true,” she said. “Now people tell me what’s true, and I go find the data.”',
      `Here is what the data says. ${standLine()} Stella’s own chart has her ${at('stella')}, because that’s where she is. Nobody has asked to borrow it.`,
      'Two racers never ordered a chart. Sudo Sue didn’t want to know. Clara Fy only asked why one of the dates said “Tuesday-ish.”',
    ] },
  { slug: 'sue-horse', kind: 'Technical inspection', art: ['sue', 'smug'], drivers: ['sue'],
    title: 'Officials open up the winning car and find a horse',
    dek: 'The horse is load-bearing. Both of Sudo Sue’s wins stand.',
    photos: [
      { file: 'sue-horse', w: 1600, h: 1246, alt: 'A brown horse looks up from a heap of spaghetti inside Sudo Sue’s car', cap: 'The wiring, with the horse.' },
      { file: 'sue-horse-day-one', w: 1600, h: 978, after: 3, alt: 'Sudo Sue pours a pot of spaghetti into the open side of the Legacy Clunker during the race', cap: 'Sue tops up the wiring on Day One. Officials had wondered what the pot was for.' },
    ],
    body: [
      'After two wins in two legs, Sudo Sue’s Legacy Clunker was called in for a routine inspection. It took four hours, and the officials have asked not to do it again.',
      'They took off the side panel and found an older car, full size. They opened that car’s door and found a wooden carriage. They opened the carriage and found a horse, eating spaghetti. Sue identified the spaghetti as the wiring. She asked them not to move the horse. “He’s load-bearing,” she said.',
      'There was also a spoon in the engine. Officials took it out, the brakes stopped working, and they put it back.',
      'A note on the back of the panel reads “Temporary. Will fix next week.” It’s signed by Sue, and it’s nine years old. Asked who built this thing, Sue said, “Some idiot.”',
      'The rulebook says nothing about horses. It does ask for documentation, which Sue promised in two weeks. A headlight fell off.',
      'The car is cleared to race. The official report makes one recommendation, which is to close the door and walk away slowly. The second page is missing. The horse looks pleased.',
    ] },
  { slug: 'murk-appeal', kind: 'Feature', art: ['murk', 'smug'], drivers: ['murk'],
    title: 'Murk was about to win Day One. Then his calendar went off.',
    dek: 'He passed the whole field with the finish line in sight, then turned around for a meeting. Now he’s disputing the result, in a meeting.',
    photos: [
      { file: 'murk-appeal', w: 1600, h: 978, alt: 'Murk’s beige minivan races alone toward the finish truck while the grandstand cheers', cap: 'Day One, one straightaway to go. The van has never looked like this before or since.' },
      { file: 'murk-appeal-daydream', w: 1600, h: 1481, after: 3, alt: 'Murk at the wheel, daydreaming of himself as a young racer with long hair in an open race car', cap: 'Murk, thinking about it.' },
    ],
    body: [
      'For about ten seconds on Day One, Middle Manager Murk was the fastest thing on the track. The beige van passed everybody. The finish line was right there. The grandstand got to its feet. “I didn’t know he still had it!” said the Announcer.',
      'Then Recurring popped up on the dashboard. “Ding!” It was a weekly with Murk’s skip manager. His eyes lit up, and he turned the van around.',
      'Murk used to race. He says he was once the fastest on the track, and there was hair. “And then they promoted me,” he said. Does he miss it? “Every day. Nine to nine-thirty. It’s on the calendar.”',
      'He has since objected to the results of all three legs. The objection is a meeting invite titled “Quick sync re: standings,” and it has been rescheduled four times. Race Control would like to decline, but both buttons say ACCEPT.',
      'Murk isn’t in the standings, because he has never finished a race. He doesn’t see that as the whole story. “They were very well attended,” he said.',
    ] },
  { slug: 'pingpong-root-cause', kind: 'Feature', art: ['pingpong', 'triumph'], drivers: ['pingpong', 'clara'],
    title: 'Ping and Pong finally agree on something: it was the Announcer',
    dek: 'The twins traced a broken truck to its root cause. For the first time, it wasn’t each other.',
    photos: [
      { file: 'pingpong-root-cause', w: 1600, h: 1082, alt: 'The Announcer stands by a smoking, tilted green truck while Ping and Pong turn away in shock', cap: 'The Announcer, seconds after asking whether that was test.' },
      { file: 'pingpong-root-cause-fix', w: 1600, h: 1082, after: 3, alt: 'Pong holds a wrench and Ping raises a hammer over their smoking truck', cap: 'The repair took under a minute. The argument is in its second week.' },
    ],
    body: [
      'Ping and Pong have agreed on something. It’s a first for the team, and it may be a first for DevOps.',
      'The twins keep three identical trucks: dev, test and prod. They don’t touch prod. When the Announcer visited their garage and asked to honk a horn, they told him to use test. Ping said it was the one on the left. Pong said it was the one on the right. They meant the same truck. The Announcer picked the other one.',
      'He honked. Prod dropped onto a flat tire, lost its grille and started to smoke.',
      'The twins had it running again in under a minute, tossing tools to each other without looking. Then they fought about whether it was the config or the cache.',
      '“What’s the root cause?” asked Ping. “Somebody honked,” said Pong. “In production,” said Ping. Slowly, they both turned to look at the Announcer. Witnesses say they had never seen the twins so happy.',
      `They’re ${at('pingpong')} in points and no longer agree that they agreed. The trucks now have signs: DEV, TEST and DON’T TOUCH. Clara Fy made them six months ago.`,
    ] },
  { slug: 'sue-pivot-race', kind: 'Leg 2 recap', leg: 2, art: ['sue', 'triumph'], drivers: ['sue', 'chad', 'blaze', 'stella', 'clara', 'auto9', 'pingpong'],
    title: 'Sudo Sue wins The Pivot Race by not pivoting',
    dek: 'Murk sent everyone into the pit for AI. Sue kept driving. Then the finish line made a U-turn.',
    photos: [
      { file: 'sue-pivot-race', w: 1600, h: 978, alt: 'Sudo Sue leads Chad Closewell and Blaze Disrupto past the grandstand as the finish truck drives off the other way', cap: 'Sue, Chad, Blaze and the finish line, going the other way.' },
      { file: 'sue-pivot-race-windshield', w: 1600, h: 978, after: 2, alt: 'Chad Closewell’s limo with a ten million dollar price tag and a giant AI Vision windshield leaning back in the wind', cap: 'Chad’s upgrade meets the wind.' },
      { file: 'sue-pivot-race-sign', w: 1600, h: 1333, after: 4, alt: 'Clara Fy, Pixel Pete and Pat Roadmap stuck under a yellow road sign that has turned into a long AI answer about merging', cap: 'It used to say MERGE. The label at the bottom is Clara’s. The cone is Pete’s.' },
    ],
    body: [
      'Leg 2 had barely started when Middle Manager Murk called an all-hands across the road. “Effective immediately, we’re AI-first,” he said. The entire field swerved into Pivot Pit. Sudo Sue drove right past it.',
      'Everyone else came out with an upgrade. Chad Closewell got a giant AI windshield and a $10,000,000 price tag. “Same car. New price,” he said, and then the windshield caught the wind. Pat Roadmap’s AI printed roadmaps until he was under them. Pixel Pete’s AI sparkles covered his whole face. He couldn’t see a thing, but it looked fantastic. Blaze Disrupto bought every chip in the pit, and they slowed him to a crawl and caught fire. Ping and Pong’s turbo worked everywhere except the truck, and each twin’s AI said it was the other one’s fault.',
      'Stella Stats had worked out the curve herself. Then her AI navigation, 99.9% accurate, told her to go straight. “I HAD it right!” she said, from the wrong side of the guardrail. She got back on the road a little further ahead than she’d left it, and Race Control moved her to ninth for taking a shortcut.',
      'The road signs had been upgraded too. One that used to say MERGE now opened with “Great question! Let’s dive into merging!” and kept going. The pack stopped to read it and piled up. Clara Fy stuck a label on it: AI MAY MAKE MISTAKES. “I had one word on that sign,” she said. “‘Merge.’”',
      '“And this is why I don’t pivot,” said Sue, alone in front. She wasn’t alone for long. AUTO-9 had installed a driving skill, and it worked. “So this is what the front looks like,” it said, and it led for 14 laps.',
      'Then Murk got off a call and pivoted everyone back. The upgrades flew off, and AUTO-9’s driving skill went with them. It drove in circles asking itself whether it should pivot. It was facing the right way when the leg was called, and that was good enough for sixth.',
      'The pack caught up at the line, with Sue in front and Chad and Blaze right behind. That’s when the finish truck turned around and left. Race Control called it where everyone was, so Sue takes 45 points: 40 for the win and 5 for leading the most laps. Her full statement was “Ugh.”',
    ] },
  { slug: 'pete-doors-watch', kind: 'Feature', art: ['pete', 'smug'], drivers: ['pete'],
    title: 'Pixel Pete’s car still has no doors. He’s considering a ladder.',
    dek: 'It’s the best looking car on the track, and the hardest to get into. Pete thinks the problem might be the pink.',
    photos: [
      { file: 'pete-doors-watch', w: 1600, h: 977, alt: 'Pixel Pete stands on the side of his moving pink car, smiling, with one foot in the air', cap: 'Pete, conceptually on board. He slid off a moment later.' },
      { file: 'pete-doors-watch-ladder', w: 1600, h: 1246, after: 3, alt: 'Pixel Pete shows the Announcer a thin pink ladder sketched against the side of his car, labeled Ladder V2', cap: 'Ladder V2. Pete feels there may still be too many rungs.' },
    ],
    body: [
      'On Day One, Middle Manager Murk asked Pixel Pete whether he was on board. Pete was halfway up the side of his own moving car at the time. “Conceptually, yeah,” he said, and slid off.',
      'The Pixel Pusher has no doors. Pete took them off because a door would ruin the silhouette. He ran beside the car for most of Day One, and he watched everyone else leave for the finish. “I should have brought a ladder,” he said.',
      'He has since designed one. It’s minimal, it’s a soft pink, and it may not have rungs. The car has changed too: it’s now a slightly different pink. Asked how anyone is supposed to get in, Pete said, “Exactly. It needs to be more inviting.”',
      'He did get in for Leg 2. Nobody saw how, and he says the process isn’t ready to share. He drove most of it behind a cloud of AI sparkles and finished with a traffic cone on his head. He kept the cone on. He wasn’t sure about the orange.',
      `Pete is ${at('pete')} in points, ${SEASON.pete.behind} behind the leader. He has looked at the standings, and he has a few notes.`,
    ] },
  { slug: 'sue-day-one', kind: 'Leg 1 recap', leg: 1, art: ['sue', 'triumph'], drivers: ['sue', 'clara', 'blaze', 'pat', 'chad', 'pingpong', 'murk'],
    title: 'Sudo Sue wins Day One, which most racers thought was a meeting',
    dek: 'Murk held the kickoff at full speed. Then the finish line drove away.',
    photos: [
      { file: 'sue-day-one', w: 1600, h: 978, alt: 'Sudo Sue pulls up to a giant Kickoff meeting invite across the track, with Pat Roadmap and Stella Stats behind her', cap: 'Sue reads the invite. Nobody else had.' },
      { file: 'sue-day-one-roadmap', w: 1600, h: 978, after: 2, alt: 'Pat Roadmap’s long paper roadmap trails from his blue car over Clara Fy’s', cap: 'Pat shares the roadmap.' },
      { file: 'sue-day-one-blaze', w: 1600, h: 1156, after: 3, alt: 'Blaze Disrupto bursts through a Synergy Cola billboard, trailing burning money', cap: 'Blaze presents the budget.' },
      { file: 'sue-day-one-v2', w: 1600, h: 978, after: 6, alt: 'A smiling man in a suit leans out of the finish truck, which now has a V2 sign on it', cap: 'The finish line, minutes before it left.' },
    ],
    body: [
      'The Ship-It 500 opened at the Garage and was under way for about nine seconds before Middle Manager Murk wanted a word. He dropped a meeting invite across the track: KICKOFF, 1 HR, OPTIONAL. Both buttons said ACCEPT. So everyone accepted, and the kickoff was held at full speed.',
      'Pat Roadmap went first. The roadmap was locked, and then it unrolled over the entire field. Clara Fy couldn’t see the road, but she did find a typo in Q3. Pixel Pete was asked if he was on board and was not. Chad Closewell told the grandstand he’d already sold the finish line, and then the whole pack passed him. “Statistically, you’re closer to a parked car,” said Stella Stats. “Hey!” said Chad.',
      'Blaze Disrupto gave the budget update by flying through a billboard. Asked what he’d learned, he said, “Good thing it’s not my money!” Ping reported zero bugs in production. Pong added that they’re not in production. Murk asked to take that offline, and AUTO-9 went off-road, straight through the guardrail. It took the twins to switch it back on.',
      'Then it was Sudo Sue’s turn. Was anything blocking her? She sighed, got out, kicked the Legacy Clunker until the side fell off, and fed it a pot of spaghetti. It took off again. Officials would like a look at that car.',
      'With one straightaway left, Murk said they were ready to start the race. He passed everybody, got a calendar alert and turned around. His invite came down a second time, right in front of the finish. “You know what?” said Sue. “It’s marked optional.” She drove through it.',
      'The finish line kept moving, because it’s painted on a truck. A man leaned out of the window, hung a V2 sign on the side and drove it away. Race Control called the leg where everyone was, with Sue in front. That’s 45 points: 40 for the win and 5 for leading the most laps. Clara is second and Blaze is third. As far as anyone knows, the meeting is still going.',
    ] },
];
export const story = (slug: string) => NEWS.find((s) => s.slug === slug)!;

// Racer-colored panels with text on them. Mid-tone colors get a deeper shade (72%, like mixing in black)
// so near-white text passes 4.5:1; light colors (Chad, AUTO-9, Murk) keep dark text on their own color.
const lum = (hex: string) => { const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
export const panel = (color: string) => {
  if (lum(color) >= 0.3) return `--c:${color};--ink:#141414`;
  const deep = '#' + [1, 3, 5].map((i) => Math.round(parseInt(color.slice(i, i + 2), 16) * 0.72).toString(16).padStart(2, '0')).join('');
  return `--c:${deep};--ink:#fffdf5;--link:#ffe58a`;
};

// Lap Tops All Access, presented by Synergy Cola: racer interview Shorts, one per racer.
// Jeremy (2026-12-26): all ten go live on the site together, once every one is final. LinkedIn and YouTube keep their
// own daily schedule. Until then every interview shows "Coming soon", and no video, prop or quote that gives an
// episode away is in the build (the all-access integration in astro.config.mjs copies media/all-access/ only when live).
// To launch: set ALL_ACCESS_LIVE to true and push. For a local preview, SHIPIT_LIVE=1 npm run build.
export const ALL_ACCESS_LIVE = true;
export type Interview = { id: string; title: string; blurb: string };
// Listed in the order they're posted.
export const INTERVIEWS: Interview[] = [
  { id: 'pete', title: 'Pete on the doors', blurb: 'His car has no way in. Pete has a few notes, and one very minimal ladder.' },
  { id: 'clara', title: 'Clara edits the show', blurb: 'Clara came to talk about her car. By the end, she’s edited the whole show.' },
  { id: 'murk', title: 'Murk and Recurring', blurb: 'Murk only needed five minutes. Then Recurring got involved.' },
  { id: 'auto9', title: 'AUTO-9 shows its garage', blurb: 'AUTO-9 gives a tour of its garage. It is very sure this is its garage.' },
  { id: 'blaze', title: 'Blaze crashes the interview', blurb: 'Blaze crashes on the way in, and again on the way out.' },
  { id: 'chad', title: 'Chad has an upgrade', blurb: 'Chad has a deal for the Announcer. All he wanted was a look at the car.' },
  { id: 'pat', title: 'Pat has a plan', blurb: 'Pat’s plan for the race fits on one sticky note. Then the roadmap comes out.' },
  { id: 'sue', title: 'Sue keeps it running', blurb: 'Sue built the Legacy Clunker, and only she knows what’s holding it together.' },
  { id: 'pingpong', title: 'Ping and Pong', blurb: 'Two twins, one interview, and twice the people to blame.' },
  { id: 'stella', title: 'Stella Stats', blurb: 'Stella loves the truth. Then the Announcer asks to see his chart.' },
];
export const LIVE = ALL_ACCESS_LIVE || process.env.SHIPIT_LIVE === '1';
// Out = the set is live AND its video is in media/all-access/, so a missing video never shows a broken player.
export const isOut = (b: Interview) => LIVE && existsSync(`media/all-access/${b.id}.mp4`);
export const INTERVIEW_BY = Object.fromEntries(INTERVIEWS.map((b) => [b.id, b])) as Record<string, Interview>;

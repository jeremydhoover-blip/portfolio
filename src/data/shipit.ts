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
    sig: { label: 'Signs rewritten', value: '38' }, crew: 'Nobody noticed', sponsor: 'Plain Words Ink', home: 'Lucidale, Ireland',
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
    sig: { label: 'Lights green, of 50', value: '0' }, crew: 'Each other', sponsor: 'Green Light Bulb Co.', home: 'Port Staging, New Zealand',
    bio: 'The twins can make anything run anywhere, given time. The Pipeline Pickup will not move until all 50 dashboard lights are green. So far the best day was 49, and both twins blamed the other for the last one.' },
  { id: 'stella', n: 7, first: 'Stella', last: 'Stats', name: 'Stella Stats', role: 'Data Scientist', color: '#7a3fc4', ink: '#fff',
    pal: [['Signature', '#7a3fc4'], ['Shade', '#552c89'], ['Skin', '#e0a679'], ['Hair', '#1d1a2b']],
    car: 'The Dashboard Dragster', carDesc: 'Covered in charts. It can predict the winner with 94% confidence, but it’s never left the starting line.', silhouette: 'Dragster covered in screens',
    power: 'Sees patterns no one else sees.', flaw: 'Still cleaning the track.', quote: 'Correlation isn’t causation, Chad.',
    arc: 'Learns that “good enough to decide” beats “perfect.” She makes her first move on a gut call in Episode 9.',
    voice: { voice: 'Crisp, precise', pace: 'Clipped and exact, with a tiny pause before numbers', settings: 'Designed voice with a dryly tag' },
    sig: { label: 'Prediction confidence', value: '94%' }, crew: 'A notebook with 400 cells', sponsor: 'P-Value Pretzels', home: 'Variance Bay, Australia',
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
    ruling: 'The finish line drove off on a truck marked v2 before anyone crossed it. The rulebook says a leg ends where everyone was when the line left, and Sudo Sue was out front. Sue wins Day One.',
    recap: 'The garage door flies up and the field bursts onto the road. Pat’s roadmap plasters every windshield behind him, Pete runs beside his doorless car, and Murk drops a meeting invite across the track. Sue’s backfire blasts straight through it. Then the finish line drives off on a truck marked v2.',
    trap: 'A giant meeting invite across the track: KICKOFF, 1 HR, OPTIONAL*. Sue’s backfire blew straight through it.', crash: ['sue', 'The Clunker died mid-race. She kicked it, it backfired, and she went through Murk’s meeting invite at full speed.'], preview: 'The starting grid. Nobody’s car is ready.' },
  { n: 2, title: 'The Pivot Race', cp: 'Pivot Pit', laps: 50, order: ['sue', 'chad', 'blaze', 'pat', 'pete', 'auto9', 'pingpong', 'clara', 'stella'], led: { sue: 26, auto9: 14, blaze: 6, chad: 4 }, dnf: ['stella'],
    ruling: 'Sue was clearly ahead at the line, with Chad and Blaze a length behind, when the finish truck made a U-turn and drove off the other way. Race Control called it where everyone was when the truck turned. Sue wins The Pivot Race.',
    recap: 'Murk’s all-hands invite blocks the road: the company is AI-first now. Everyone but Sue pivots into the pit for an AI gadget, and every gadget backfires. Then Murk pivots everyone back, and the finish line pivots too.',
    trap: 'A mandatory all-hands invite across the road: PIVOT TO AI. Then a second one: PIVOT BACK.', crash: ['stella', 'Her AI assistant said straight ahead, 94% sure. The road went right, and so did the rail. “I HAD it right!”'], preview: 'Murk calls an all-hands. Everyone pivots to AI.' },
  { n: 3, title: 'Requirements', cp: 'Series A Canyon', laps: 50, order: ['clara', 'sue', 'stella', 'pat', 'pete', 'pingpong', 'chad', 'auto9', 'blaze'], led: { clara: 18, auto9: 16, sue: 14, stella: 2 }, dnf: ['blaze'],
    recap: 'Pat redraws the bridge plans while Sue builds it, adding a lane each time. Clara rewrites the sign from PROCEED WITH CAUTION (MAYBE) to BRIDGE OUT, and she is the only one who reads it.',
    trap: 'A 47-step approval gate. The bridge fell at step 2.', crash: ['blaze', 'Hypercycle met the canyon floor. He called it “a learning opportunity.”'], preview: 'A bridge built from moving requirements.' },
  { n: 4, title: 'Forty Forks', cp: 'Product-Market Fit Pass', laps: 50, preview: 'Forty unmarked forks. AUTO-9 is very confident. Stella has the data and won’t commit.' },
  { n: 5, title: 'Runway', cp: 'Burn Rate Desert', laps: 50, preview: 'Fuel costs triple every mile. Somebody is going to need a ride.' },
  { n: 6, title: 'Chasing v2', cp: 'Desert highway', laps: 50, preview: 'The racers spot the finish truck. It keeps adding features.' },
  { n: 7, title: 'The Reorg', cp: 'The Reorg Loop', laps: 50, preview: 'A roundabout that swaps everyone’s cars.' },
  { n: 8, title: 'Doors', cp: 'Scale-Up Swamp', laps: 50, preview: 'The cars start to sink.' },
  { n: 9, title: 'The Build', cp: 'Launch Pad', laps: 50, preview: 'A quick sync that lasts three days.' },
  { n: 10, title: 'Ship It', cp: 'The IPO Bell', laps: 50, preview: 'Season finale at the bell.' },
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
export type Story = { slug: string; kind: string; title: string; dek: string; art: [string, string]; drivers: string[]; leg?: number; body: string[] };
export const NEWS: Story[] = [
  { slug: 'clara-wins-requirements', kind: 'Leg 3 recap', leg: 3, art: ['clara', 'triumph'], drivers: ['clara', 'sue', 'pat'],
    title: 'Clara Fy wins at Series A Canyon after rewriting the only sign anyone could read',
    dek: 'Pat redrew the bridge seven times. Sue built all seven. Clara changed one sign and drove across first.',
    body: [
      'Clara Fy took her first win of the season in “Requirements,” the third leg of the Ship-It 500.',
      'The leg was decided at the Series A Canyon bridge. Pat Roadmap redrew the bridge plans while Sudo Sue was building it, and every redraw added a lane. By lap 30 the bridge had seven lanes and no middle.',
      'Clara rewrote the warning sign at the canyon from PROCEED WITH CAUTION (MAYBE) to BRIDGE OUT. She was the only racer who read it. She took the service road, led 18 laps and crossed the line first. Sue finished second. ${standLine()}',
      'Middle Manager Murk set a 47-step approval gate at the bridge entrance. The bridge collapsed at step 2. Murk has asked for a meeting to review the results.',
    ] },
  { slug: 'forty-forks-preview', kind: 'Leg 4 preview', leg: 4, art: ['auto9', 'smug'], drivers: ['auto9', 'stella', 'clara'],
    title: 'Forty Forks preview: forty roads, no signs, one very confident robot',
    dek: 'Product-Market Fit Pass splits forty ways. AUTO-9 says it knows which one. It has said that before.',
    body: [
      'Leg 4 of the Ship-It 500 takes the field up Product-Market Fit Pass, a mountain road that splits into forty forks with no signs.',
      `AUTO-9 has led ${SEASON.auto9.led} laps this season and has never finished a leg where it planned to. Stella Stats has the data that would tell every racer which fork to take. She has not committed to sharing it.`,
      `Clara Fy arrives ${SEASON.clara.rank === 1 ? 'as the points leader' : `${ord(SEASON.clara.rank)} in points`} and is the only racer who reads signs. There are no signs. Watch the tire tracks.`,
    ] },
  { slug: 'murk-appeal', kind: 'Feature', art: ['murk', 'smug'], drivers: ['murk'],
    title: 'Murk disputes every result so far, including the one the finish line drove away from',
    dek: 'Middle Manager Murk has started every leg in the #00 van and finished none. He would like to align on why that matters.',
    body: [
      'Middle Manager Murk has filed a formal objection to all three legs so far, including Day One, which he says should not count because the finish line left without him. The objection is a calendar invite titled “Quick sync re: standings (30 min).” It has been rescheduled four times.',
      'Murk is not classified in the standings because he has not finished a leg. Each time, he pulls the #00 van onto the shoulder just before the line to send a calendar invite. He says the standings do not reflect the alignment work he did behind the scenes. Asked what that work was, he referred reporters to his last email.',
      'His sidekick, Recurring, has multiplied twice since the invite went out.',
    ] },
  { slug: 'pete-doors-watch', kind: 'Feature', art: ['pete', 'panic'], drivers: ['pete'],
    title: 'Three legs in, the Pixel Pusher still has no doors',
    dek: 'Pixel Pete’s concept car is the best looking machine on the track. He still can’t get into it.',
    body: [
      'Pixel Pete removed the doors from the Pixel Pusher before the season because they “cluttered the silhouette.” Three legs later he has started every leg by climbing over the side.',
      `Pete sits ${ord(SEASON.pete.rank)} in the standings. Team sources say he spent most of Leg 3 nudging the hood ornament two pixels to the left, then two pixels back.`,
      'Asked about doors, Pete said he was exploring a few directions and asked whether the paint could try the other blue.',
    ] },
  { slug: 'sue-pivot-race', kind: 'Leg 2 recap', leg: 2, art: ['sue', 'triumph'], drivers: ['sue', 'chad', 'blaze', 'clara', 'auto9'],
    title: 'Sudo Sue wins The Pivot Race by never pivoting',
    dek: 'Murk sent the field into Pivot Pit for AI gadgets, and every one backfired. Sue skipped the pit, and when the finish line U-turned, she was in front.',
    body: [
      'Leg 2 was barely underway when Middle Manager Murk dropped a giant meeting invite across the road: ALL-HANDS, MANDATORY, PIVOT TO AI. “We’re AI-first now,” he announced. The whole field swerved into Pivot Pit. Sudo Sue kept driving.',
      'Everyone left the pit with one AI gadget, and every gadget backfired. Chad Closewell’s giant AI VISION windshield caught the wind like a sail and dragged the limo backwards. Pat Roadmap’s roadmap printer buried him in paper. Pixel Pete’s car shot out so many sparkles that he couldn’t see the cone. Blaze Disrupto’s trailer of AI chips slowed the Hypercycle to a crawl. Ping and Pong tested their AI turbo on both laptops and it passed both times. In the truck it did nothing, and each twin’s AI blamed the other twin.',
      'Stella Stats worked out the curve herself, then trusted her AI assistant instead. It said straight ahead, 94% sure. She went through the guardrail shouting “I HAD it right!” and is the leg’s only DNF.',
      'Then an AI-powered MERGE sign rewrote itself: “GREAT QUESTION! Let’s dive into merging!” followed by an essay. The field stopped to read it and piled up. Clara Fy calmly stuck her label on it, AI MAY MAKE MISTAKES. “To be fair,” she said, “I DID say it could make mistakes.”',
      'That left Sue alone out front. “Zero incidents today,” she said. AUTO-9, whose driving skills actually worked, took the lead for a few laps. Then Murk sent a new invite, MANDATORY: PIVOT BACK. The gadgets flew off, AUTO-9 lost its skills and spun in circles, and the pack caught up.',
      `At the line Sue was clearly ahead, with Chad and Blaze a length behind. Then the finish truck made a U-turn and drove off the other way. “The finish line,” said the Announcer, “has PIVOTED!” Race Control called it where everyone was when the truck turned, so Sue wins with 45 points: 40 for the win and 5 for leading the most laps. ${standLine()}`,
    ] },
  { slug: 'sue-day-one', kind: 'Leg 1 recap', leg: 1, art: ['sue', 'triumph'], drivers: ['sue', 'clara', 'murk'],
    title: 'Sudo Sue wins Day One after the finish line drives off',
    dek: 'Sue blasted through Murk’s meeting invite and led the pack. Then the finish line left on a truck marked v2, and Race Control called it for Sue.',
    body: [
      'The Ship-It 500 opened at the Garage. The door flew up and the field burst onto the road. Pat Roadmap’s roadmap unrolled off his car and plastered every windshield behind him. Pixel Pete’s car has no door, on purpose, so he ran beside it. Chad Closewell told the grandstand he had already sold the finish line, and the whole pack roared past him.',
      'Sudo Sue was out front until the Legacy Clunker died. She kicked it, called it percussive maintenance, and the backfire launched her. That was good timing, because Middle Manager Murk had just dropped a giant meeting invite across the track: KICKOFF, 1 HR, OPTIONAL*. The pack skidded to a stop. Sue went straight through it, and everyone but Pete followed.',
      'Then the finish line started moving. It is painted on a truck, the truck says v2, and it drove away. “Wait,” said Clara Fy, “does that finish line say v2?!”',
      'With no line left to cross, Race Control took the order at the moment the truck pulled away. Sue was in front, so Sue wins Day One with 45 points: 40 for the win and 5 for leading the most laps. Clara is second and Blaze third. Sue says she will believe it when the truck comes back. Leg 2 is The Pivot Race.',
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

// Lap Tops All Access, presented by Synergy Cola: racer interview Shorts, one per racer. Each video goes live on its release day.
// The site rebuilds every afternoon (see .github/workflows/deploy.yml), and only released videos are copied
// into the build (see the all-access integration in astro.config.mjs). Video files live in media/all-access/.
// An interview with no date shows as "Coming soon" and never goes live by itself (the build only copies dated ones).
export type Interview = { id: string; date?: string; title: string; blurb: string };
export const INTERVIEWS: Interview[] = [
  { id: 'pete', date: '2027-01-05', title: 'Pete on the doors', blurb: 'His car has no way in. Pete has a few notes, and one very minimal ladder.' },
  { id: 'clara', date: '2027-01-06', title: 'Clara edits the show', blurb: 'Clara came to talk about her car. By the end, she’s edited the whole show. Mind the wet floor.' },
  { id: 'murk', date: '2027-01-07', title: 'Murk and Recurring', blurb: 'Murk only needed five minutes. Then Recurring got involved.' },
  { id: 'auto9', date: '2027-01-08', title: 'AUTO-9 shows its garage', blurb: 'AUTO-9 gives a tour of its garage. It is very sure this is its garage.' },
  { id: 'blaze', date: '2027-01-11', title: 'Blaze crashes the interview', blurb: 'Blaze crashes on the way in, and again on the way out. Every crash is a learning opportunity.' },
  { id: 'chad', date: '2027-01-12', title: 'Chad has an upgrade', blurb: 'Chad has a deal for the Announcer. All he wanted was a look at the car.' },
  { id: 'sue', title: 'Sudo Sue', blurb: 'She built the Legacy Clunker, and she’s the only one who can keep it running.' },
  { id: 'pat', title: 'Pat Roadmap', blurb: 'The product manager with a plan. Ask him about the plan.' },
  { id: 'stella', title: 'Stella Stats', blurb: 'She can’t decide until the data is perfect. The data is never perfect.' },
  { id: 'pingpong', title: 'Ping and Pong', blurb: 'Two twins, one interview, and twice the people to blame.' },
];
// Today's date in Israel, where the posts go out. For a local preview, SHIPIT_TODAY=2027-01-05 pretends it's that day.
export const TODAY = process.env.SHIPIT_TODAY || new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Jerusalem' }).format(new Date());
// Out = its day has come AND its video is in media/all-access/, so a late video never shows a broken player.
export const isOut = (b: Interview) => !!b.date && b.date <= TODAY && existsSync(`media/all-access/${b.id}.mp4`);
export const INTERVIEW_BY = Object.fromEntries(INTERVIEWS.map((b) => [b.id, b])) as Record<string, Interview>;
export const interviewDay = (b: Interview) => !b.date ? 'soon' : new Date(b.date + 'T12:00:00Z').toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });

// The Ship-It 500: how each character is written. Shown in the "How they talk" box on every racer's Design tab.
// Lines come only from released work: the trailer now, and an All Access interview once its date has come
// (`allAccess` lines show only when that interview is out). Never quote an episode before it airs.

export type Voice = {
  personality: string;
  talk: string;
  jokes: string;
  dos: string[];
  donts: string[];
  trailer: string[];
  allAccess?: string[];
  // Catchphrase (Jeremy, 2026-12-25): shown on the driver page, labeled as the catchphrase. Used once or twice an episode at most.
  catchphrase?: string[];
  catchNote?: string;
};

export const VOICE: Record<string, Voice> = {
  pat: {
    personality: 'Sunny, sure of the plan and allergic to details. Pat means every promise when making it.',
    talk: 'Quick and bright, in meeting words: align, circle back, directionally. Answers a question with a plan and never stops for one.',
    jokes: 'The roadmap. It changes every lap, and Pat insists it was always the plan.',
    dos: ['Let Pat call a disaster a pivot.', 'Keep the roadmap one smooth strip of paper, never a box.'],
    donts: ['Make Pat dim. Pat is charming and believes every word.'],
    trailer: ['Let’s align offline!'],
    catchphrase: ['Let’s align offline!'],
  },
  sue: {
    personality: 'Tired, dry and quietly the best engineer on the track. She built the Clunker and only she can fix it.',
    talk: 'Low and slow, a sigh before the line. Fewest words in any scene.',
    jokes: 'Old code she wrote herself, duct tape, and fixing things with one good whack.',
    dos: ['Give Sue the shortest line in the scene.', 'Let the car react to her, like a panel falling off.'],
    donts: ['Make her bitter or mean. She’s tired, not angry.'],
    trailer: ['Who wrote this? …Oh. Me.'],
    catchphrase: ['Closing the ticket.'],
  },
  pete: {
    personality: 'Calm, confident and sure he can make anything better. Looks before it works, every time.',
    talk: 'Dry and deadpan. He hears every question as design feedback and answers about the look, not the problem.',
    jokes: 'His design work: a beautiful car with no doors, one more round of notes, a softer pink.',
    dos: ['Keep him still and plain. The joke is in what he says, not how he moves.', 'Let him take a real problem as a note about color.'],
    donts: ['Gushing reads, limp wrists or any pose that plays on a stereotype. Every joke comes from the job, never from who he is.'],
    trailer: ['Can we just… try it in the other pink?'],
    allAccess: ['It’s looking stunning. But I still have a few notes about the design.', 'The pink. It’s a little too pink.', 'What about… a ladder?'],
    catchphrase: ['I have a few notes.'],
    catchNote: 'Said about anything: a tire, a crash, the finish line.',
  },
  clara: {
    personality: 'Quiet, precise and kind. The only racer reading the signs, and the one nobody thanks.',
    talk: 'Warm, clear and calm, in short plain words. Often cut off mid-correction.',
    jokes: 'She fixes words nobody reads, and gets credit for none of it.',
    dos: ['Let her marks write themselves. Her only pencil is the yellow one behind her ear.', 'Give the Announcer a follow-up after her dry line, so the scene lands.'],
    donts: ['Put a red pencil in her hand.', 'Make her preachy. She asks, she doesn’t lecture.'],
    trailer: ['Actually, that sign…'],
    allAccess: ['Clara Fy. English major.', 'It said “wet floor.”', 'Feedback noted. I’ll pass that along to the product team.', '…But were the words clear?'],
    catchphrase: ['Actually…'],
    catchNote: 'Always cut off before she can finish the note.',
  },
  chad: {
    personality: 'Huge, sunny and says yes to everything. He sold it before anyone built it.',
    talk: 'Loud and fast, pitch rising at the end. “Absolutely” is his favorite word.',
    jokes: 'Promises: features that don’t exist yet, sold to a cheering crowd.',
    dos: ['Whenever Stella says something mean to him, Chad answers “Hey!”', 'Let him sell the problem as a feature.'],
    donts: ['Make him sleazy. He believes his pitch too.'],
    trailer: ['It flies? ABSOLUTELY it flies.', 'Hey!'],
    catchphrase: ['Hey!'],
    catchNote: 'Whenever Stella says something mean to him.',
  },
  pingpong: {
    personality: 'Twins who love each other and blame each other in the same breath.',
    talk: 'They take turns. Each twin says a whole line, never finishing the other’s sentence and never talking over each other. Ping (green) goes first; Pong (red) answers, deadpan.',
    jokes: '“It works on my machine,” and a dashboard of lights that are never all green.',
    dos: ['Only the twin who is speaking moves their mouth.', 'Keep their two voices far apart in pitch.'],
    donts: ['Pitch-shift one voice into two.'],
    trailer: ['Ping: It works on my machine!', 'Pong: …Mine too.'],
    catchphrase: ['Ping: It works on my machine!', 'Pong: …Mine too.'],
    catchNote: 'One whole line each, never finishing each other’s sentences.',
  },
  stella: {
    personality: 'Sharp, exact and a little superior. Won’t decide until the data is perfect, and it never is.',
    talk: 'Crisp and clipped, with a tiny pause before every number. Uses stats words anyone knows: trending, percent, sample.',
    jokes: 'Charts, confidence scores and a track that is still being cleaned.',
    dos: ['When she’s mean to Chad, Chad says “Hey!”', 'Keep the numbers simple enough to get at a glance.'],
    donts: ['Write jokes that need a statistics class to land.'],
    trailer: ['Correlation isn’t causation, Chad.'],
    catchphrase: ['I knew I shouldn’t have trusted the…'],
    catchNote: 'The ending changes each time: the AI, the map, Chad.',
  },
  blaze: {
    personality: 'A founder with endless confidence and someone else’s money.',
    talk: 'Intense and breathy, every sentence a keynote finale. Big words, no plan.',
    jokes: 'Crashing, burning money, and calling it a learning opportunity.',
    dos: ['Let him crash, then announce it like a win.'],
    donts: ['Let him learn anything. That’s next season.'],
    trailer: ['That was a learning opportunity.'],
    catchphrase: ['That was a learning opportunity.'],
    catchNote: 'After every crash.',
  },
  auto9: {
    personality: 'A polite, eager AI agent. Very fast, very sure and often very wrong.',
    talk: 'Cheerful and even. Compliments the question, apologizes beautifully, then does it again.',
    jokes: 'Confident wrong turns. Its upgrades are real driving skills, and they still go sideways.',
    dos: ['Keep it sweet. It wants to help.', 'Call the in-car AI an AI assistant.'],
    donts: ['Use the word “copilot.”', 'Write jokes only programmers would get.'],
    trailer: ['Great question! Here’s a detour.'],
    catchphrase: ['You’re absolutely right!'],
    catchNote: 'Right before doing something wrong.',
  },
  murk: {
    personality: 'The Synergy Saboteur. A middle manager who stops the race with meetings.',
    talk: 'Flat, nasal and slow, like he’s reading a slide. Calendar words: quick sync, pre-read, per my last email.',
    jokes: 'Meeting invites that run long. His sidekick Recurring answers every one: a bright “Ding!” when Murk books a new meeting, and “Heh-heh-heh” when the meeting repeats.',
    dos: ['Use the same meeting invite card every time he calls a meeting.', 'Every pivot needs a ridiculous reason.', 'Recurring only says “Ding!” the first time Murk creates a meeting, and only laughs “Heh-heh-heh” when it’s a recurring meeting. Both together means a new meeting that repeats.'],
    donts: ['Play him as a real villain. He’s annoying, not scary.'],
    trailer: ['Before we start the race… let’s schedule a pre-race sync.', 'Recurring: Heh-heh-heh. Ding!'],
    catchphrase: ['An hour, tops.', 'Recurring: Heh-heh-heh. Ding!'],
    catchNote: 'Recurring’s laugh means it repeats, and the ding books it.',
  },
};

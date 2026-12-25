// "AUTO-9's Closets" on AUTO-9's page: what's in the two closets from his All Access episode, explained by AUTO-9
// with total confidence. It gives the closet joke away, so it shows only once his interview is out (isOut), and the
// pictures live in media/all-access/auto9-closet-<key>.png, copied into the build on release day.
// Lines are a first draft (2026-12-25): change them here.
export type ClosetItem = { key: string; name: string; line: string; alt: string };
export const CLOSETS: { title: string; color: string; items: ClosetItem[] }[] = [
  {
    title: 'The first closet (left door)', color: '#4a4163',
    items: [
      { key: 'duck', name: 'Rubber duck', line: 'Senior engineer. Has solved more bugs than anyone on the team. Never interrupts.', alt: 'A big yellow rubber duck' },
      { key: 'mop', name: 'Mop', line: 'Great question! It’s not a mop. It’s a data cleaning solution.', alt: 'A mop with a shaggy white head on a wooden handle' },
      { key: 'bucket', name: 'Yellow bucket', line: 'This is where I keep my buckets.', alt: 'A yellow bucket full of water' },
      { key: 'paper', name: 'Toilet paper', line: 'Long-term memory. Please don’t get it wet.', alt: 'Three rolls of toilet paper stacked in a pyramid' },
      { key: 'spray', name: 'Spray bottles', line: 'One is glass cleaner. One is also confident it’s glass cleaner.', alt: 'Two spray bottles, one blue and one pink' },
    ],
  },
  {
    title: 'The second closet (right door)', color: '#6d7a4e',
    items: [
      { key: 'coats', name: 'Coats', line: 'Four coats. I counted them twice and got five.', alt: 'Four coats on hangers on a rail: teal, orange, purple and cream' },
      { key: 'boxes', name: 'Moving boxes', line: 'Everything I need to move to Portugal.', alt: 'Two cardboard moving boxes, a small one stacked on a big one' },
      { key: 'flamingo', name: 'Lawn flamingo', line: 'You’re absolutely right, that’s a flamingo. I had it listed as the car.', alt: 'A pink plastic lawn flamingo on thin legs' },
    ],
  },
];

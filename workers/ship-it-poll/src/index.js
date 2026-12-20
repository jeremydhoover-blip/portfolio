// Vote counter for the Ship-It 500 fan poll ("Who's your favorite racer?").
// GET  /  -> { pat: 12, sue: 9, ... }
// POST /  { racer }  -> same totals after the vote.
// One vote per visitor: a visitor is a salted hash of their IP, so no IP is stored. Voting again moves the vote.
const RACERS = ['pat', 'sue', 'pete', 'clara', 'chad', 'pingpong', 'stella', 'blaze', 'auto9'];
const ORIGINS = ['https://jeremyhoover.ai', 'https://www.jeremyhoover.ai', 'http://localhost:4321'];

const cors = (req) => {
  const o = req.headers.get('origin');
  return {
    'access-control-allow-origin': ORIGINS.includes(o) ? o : ORIGINS[0],
    'access-control-allow-methods': 'GET, POST, OPTIONS',
    'access-control-allow-headers': 'content-type',
    'access-control-max-age': '86400',
    vary: 'origin',
  };
};
const json = (req, body, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store', ...cors(req) } });

const readTotals = async (env) => {
  const t = (await env.VOTES.get('totals', 'json')) || {};
  return Object.fromEntries(RACERS.map((r) => [r, Math.max(0, t[r] || 0)]));
};
const visitor = async (req, env) => {
  const ip = req.headers.get('cf-connecting-ip') || 'unknown';
  const data = new TextEncoder().encode(`${env.SALT || 'lap-tops'}:${ip}`);
  const hash = await crypto.subtle.digest('SHA-256', data);
  return 'v:' + [...new Uint8Array(hash)].map((b) => b.toString(16).padStart(2, '0')).join('');
};

export default {
  async fetch(req, env) {
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors(req) });
    if (req.method === 'GET') return json(req, await readTotals(env));
    if (req.method !== 'POST') return json(req, { error: 'method' }, 405);

    const origin = req.headers.get('origin');
    if (origin && !ORIGINS.includes(origin)) return json(req, { error: 'origin' }, 403);
    let racer;
    try { ({ racer } = await req.json()); } catch { return json(req, { error: 'body' }, 400); }
    if (!RACERS.includes(racer)) return json(req, { error: 'racer' }, 400);

    const key = await visitor(req, env);
    const prev = await env.VOTES.get(key);
    const totals = await readTotals(env);
    if (prev === racer) return json(req, totals);
    if (prev && RACERS.includes(prev)) totals[prev] = Math.max(0, totals[prev] - 1);
    totals[racer] += 1;
    await env.VOTES.put('totals', JSON.stringify(totals));
    await env.VOTES.put(key, racer, { expirationTtl: 60 * 60 * 24 * 365 });
    return json(req, totals);
  },
};

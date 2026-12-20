# Ship-It 500 fan poll counter

A Cloudflare Worker that counts votes for "Who's your favorite racer?" on /ship-it-500/.

- `GET /` returns totals, for example `{"pat": 12, "sue": 9, ...}`.
- `POST /` with `{"racer": "sue"}` records a vote and returns the totals. One vote per visitor (a salted hash of their IP; no IP is stored). Voting again moves the vote.
- Only https://jeremyhoover.ai (and localhost:4321 for dev) may post.
- Votes live in a KV namespace bound as `VOTES`. Wrangler creates it on the first deploy.

## Setup (once)
1. Create a free Cloudflare account.
2. Create an API token from the "Edit Cloudflare Workers" template. Copy your Account ID from the Workers & Pages overview.
3. In the GitHub repo, add the Actions secrets `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`.
4. Run the "Deploy fan poll counter" workflow (Actions tab). Its summary prints the worker URL.
5. Add the Actions variable `POLL_ENDPOINT` with that URL, then re-run "Deploy to GitHub Pages".
6. Optional: add a Worker secret `SALT` (any random text) in the Cloudflare dashboard.

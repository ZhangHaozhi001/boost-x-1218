# Boost X — 2026-12-18 round

Four quote posts from @0xMogul, each answering a different
@makefunai post from this round's pool, each pool post liked
from the same account before submission.

- FootballGPT — coaching session plans handed to AI
- ZenMode — founder outreach without the postponement
- Swipefast — checkout leaks for coaches and creators
- WalletFeed — Apple Card exports to CSV and YNAB

`POSTS.json` names the four posts. `main.ts` checks the list
shape, then copies `POSTS.json` into the output directory.
The grader mounts this repository at `/bot` and collects
`/output`; `main.ts` defaults to those paths with no
environment variables set. For a local check outside the
grader, point the two variables at local folders instead.

Score is 2 points per repost and quote plus 1 per like,
summed over the four posts at the deadline reading.

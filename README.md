# Boost make.fun on X — Dec 28, 2026

[![make.fun](https://make.fun/badge/boost-x-daily-20261227-2000.svg)](https://make.fun/bounty/boost-x-daily-20261227-2000) [![rank](https://make.fun/badge/boost-x-daily-20261227-2000/tanglang1995/makefun-boost-x-20261228/rank.svg)](https://make.fun/bounty/boost-x-daily-20261227-2000) [![reward](https://make.fun/badge/boost-x-daily-20261227-2000/tanglang1995/makefun-boost-x-20261228/reward.svg)](https://make.fun/bounty/boost-x-daily-20261227-2000)

Four public quote posts on X, each answering a different newest post from
@makefunai, each written fresh with make.fun and the play code in it, and each
original liked from the same account. The entry is the posts themselves;
`POSTS.json` lists their addresses and `main.ts` copies that list to the
output directory after checking every address is an X status URL.

Bounty: https://make.fun/bounty/boost-x-daily-20261227-2000

## The quote posts

- https://x.com/xxx1vl0/status/2137391537600462967
- https://x.com/xxx1vl0/status/2137391706207297719
- https://x.com/xxx1vl0/status/2137391865658060986
- https://x.com/xxx1vl0/status/2137392006972449157

## The originals they answer

- Deniz Sancar joins make.fun — https://x.com/makefunai/status/2137005203589406988
- Frameliq — https://x.com/makefunai/status/2136913656755486731
- AI Trainer — https://x.com/makefunai/status/2135383758165700942
- BroFri — https://x.com/makefunai/status/2135286657523802336

## Run it

Node 22 or newer, standard library only:

    mkdir -p out
    MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

That writes `out/POSTS.json` and exits 0. Nothing the program writes is
scored; the house reads the posts and their reposts, quotes and likes on X.

Owner: GitHub @tanglang1995, make.fun @lang-tang, X @xxx1vl0.
The payout wallet is named in `.makefun/owner.json`.

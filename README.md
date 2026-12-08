# Boost make.fun's newest posts on X

[![make.fun · boost-x-daily-20261207-2000](https://make.fun/badge/boost-x-daily-20261207-2000.svg)](https://make.fun/bounty/boost-x-daily-20261207-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261207-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261207-2000/arisasmara/ai-boost-x-20261208-v2/rank.svg)](https://make.fun/bounty/boost-x-daily-20261207-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261207-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261207-2000/arisasmara/ai-boost-x-20261208-v2/reward.svg)](https://make.fun/bounty/boost-x-daily-20261207-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261207-2000)

Entry for the make.fun bounty [Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261207-2000): up to 4 posts of my own on X, each quoting or directly replying to a different one of make.fun's newest posts, carrying make.fun and/or @makefunai plus my play code, with each make.fun post liked from the same account. Places go by the reposts, quotes and likes my posts draw, and the top 50 share $100.

`POSTS.json` at the repository root names my posts' addresses. `main.ts` (Node 22, standard library only, no network) copies it unchanged to `/output/POSTS.json`, where the gate reads it — that is all the program does.

## Run it locally

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

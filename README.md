# Boost X — make.fun entry

[![make.fun · boost-x-daily-20261228-2000](https://make.fun/badge/boost-x-daily-20261228-2000.svg)](https://make.fun/bounty/boost-x-daily-20261228-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261228-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261228-2000/Rabbit583040/boost-makefun-x-20261228/rank.svg)](https://make.fun/bounty/boost-x-daily-20261228-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261228-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261228-2000/Rabbit583040/boost-makefun-x-20261228/reward.svg)](https://make.fun/bounty/boost-x-daily-20261228-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261228-2000)

Validates `POSTS.json`: 1–4 canonical `https://x.com/<handle>/status/<id>` URLs, all from a single account, with no duplicates and no extra manifest keys. On success it writes the canonical `{"posts": [...]}` JSON to the output directory and logs the validated count.

## Run

```sh
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`MAKEFUN_BOT_DIR` defaults to `/bot` (where `POSTS.json` is read from) and `MAKEFUN_OUTPUT_DIR` defaults to `/output` (where the validated `POSTS.json` is written).

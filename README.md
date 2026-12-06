# Boost make.fun's newest posts on X

[![make.fun · boost-x-daily-20261205-0800](https://make.fun/badge/boost-x-daily-20261205-0800.svg)](https://make.fun/bounty/boost-x-daily-20261205-0800?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261205-0800)
[![rank](https://make.fun/badge/boost-x-daily-20261205-0800/Tayuya69/boost-x-daily-20261205-0800/rank.svg)](https://make.fun/bounty/boost-x-daily-20261205-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261205-0800)
[![reward](https://make.fun/badge/boost-x-daily-20261205-0800/Tayuya69/boost-x-daily-20261205-0800/reward.svg)](https://make.fun/bounty/boost-x-daily-20261205-0800?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261205-0800)

Entry for the make.fun bounty [Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261205-0800).

The entry is four posts on X, each quoting a different one of
[@makefunai](https://x.com/makefunai)'s newest posts, listed in
`POSTS.json`. The house reads each post's public counts on X and scores
2 points per repost and quote plus 1 point per like, summed over the
four posts.

`main.ts` (Node 22, no dependencies) validates the list in `POSTS.json`
and copies it byte for byte to the output directory:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).

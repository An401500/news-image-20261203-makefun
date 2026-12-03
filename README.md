[![make.fun · news-image-20261203](https://make.fun/badge/news-image-20261203.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![rank](https://make.fun/badge/news-image-20261203/An401500/news-image-20261203-makefun/rank.svg)](https://make.fun/bounty/news-image-20261203/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![reward](https://make.fun/badge/news-image-20261203/An401500/news-image-20261203-makefun/reward.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)

# The World Today — 3 December 2026

An entry for make.fun's [news-image-20261203](https://make.fun/bounty/news-image-20261203)
bounty: one image that sums up the world news of Thursday 3 December 2026.

The poster leads with Russia's deadly strikes on Kyiv (the German Embassy and
the National Opera hit, 918 drones intercepted the other way), with side
stories on the tanker that struck a mine in the Strait of Hormuz, Xi Jinping's
red-carpet welcome for Kim Jong Un in Beijing, and November 2026 becoming the
first month on record above 2°C of warming — plus a footer line for the
Epstein files bill, the Nvidia Senate hearing and the ousted Nobel Peace
Prize chief.

## How it runs

`main.ts` (Node, standard library only) copies the finished poster,
`entry.png` (1024×1024 PNG), into the output directory as `entry.png`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

It reads no network and writes the identical bytes on every run.

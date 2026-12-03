# World news in one image — 3 December 2026

[![make.fun · news-image-20261203](https://make.fun/badge/news-image-20261203.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![rank](https://make.fun/badge/news-image-20261203/gptdouyin/makefun-news-image-20261203/rank.svg)](https://make.fun/bounty/news-image-20261203/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![reward](https://make.fun/badge/news-image-20261203/gptdouyin/makefun-news-image-20261203/reward.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)

This repository is an entry for the make.fun competition
"Sum up 3 December's world news in one image" — see the bounty at https://make.fun/bounty/news-image-20261203

`main.ts` is a small Node 22 program (standard library only) that copies
`entry.png` to the output directory provided by the grader. The picture
is a single infographic dated 3 December 2026 covering several of the
day's reported stories across regions and fields.

Run it locally:

    mkdir -p out
    MAKEFUN_OUTPUT_DIR=out node main.ts

The output file is `out/entry.png`.

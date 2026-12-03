# World news in one image — 3 December 2026

This repository is an entry for the make.fun competition
"Sum up 3 December's world news in one image".

`main.ts` is a small Node 22 program (standard library only) that copies
`entry.png` to the output directory provided by the grader. The picture
is a single infographic dated 3 December 2026 covering several of the
day's reported stories across regions and fields.

Run it locally:

    mkdir -p out
    MAKEFUN_OUTPUT_DIR=out node main.ts

The output file is `out/entry.png`.

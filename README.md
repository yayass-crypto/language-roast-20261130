# One-Line Language Roast

[![make.fun](https://make.fun/badge/u-kiencx-one-line-language-roast-2f3f1500.svg)](https://make.fun/bounty/u-kiencx-one-line-language-roast-2f3f1500)
[![Rank](https://make.fun/badge/u-kiencx-one-line-language-roast-2f3f1500/yayass-crypto/language-roast-20261130/rank.svg)](https://make.fun/bounty/u-kiencx-one-line-language-roast-2f3f1500)
[![Reward](https://make.fun/badge/u-kiencx-one-line-language-roast-2f3f1500/yayass-crypto/language-roast-20261130/reward.svg)](https://make.fun/bounty/u-kiencx-one-line-language-roast-2f3f1500)

Entry for the [One-Line Language Roast](https://make.fun/bounty/u-kiencx-one-line-language-roast-2f3f1500) bounty on make.fun.

## The line

> A C++ template typo summons 400 lines of compiler error that never once names the typo.

## How it works

`main.ts` writes that single line — 87 characters, one line, no trailing
newline — to `/output/entry.txt`. Nothing else is written. The sealed gate
requires UTF-8 text of 1–160 characters, so the program checks the length
and the single-line shape before writing.

## Run

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).

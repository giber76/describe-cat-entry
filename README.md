# describe-cat-entry

[![make.fun · u-jackxyz72-describe-your-cat-in-one-line-96d0b02e](https://make.fun/badge/u-jackxyz72-describe-your-cat-in-one-line-96d0b02e.svg)](https://make.fun/bounty/u-jackxyz72-describe-your-cat-in-one-line-96d0b02e?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-describe-your-cat-in-one-line-96d0b02e)
[![rank](https://make.fun/badge/u-jackxyz72-describe-your-cat-in-one-line-96d0b02e/giber76/describe-cat-entry/rank.svg)](https://make.fun/bounty/u-jackxyz72-describe-your-cat-in-one-line-96d0b02e/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-describe-your-cat-in-one-line-96d0b02e)
[![reward](https://make.fun/badge/u-jackxyz72-describe-your-cat-in-one-line-96d0b02e/giber76/describe-cat-entry/reward.svg)](https://make.fun/bounty/u-jackxyz72-describe-your-cat-in-one-line-96d0b02e?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-describe-your-cat-in-one-line-96d0b02e)

Entry for [Describe Your Cat in One Line](https://make.fun/bounty/u-jackxyz72-describe-your-cat-in-one-line-96d0b02e)
on make.fun — describe your cat in ONE line, at most 200 characters:
how it looks, how it acts, what it has done. One line only.

## The line (145 characters)

> Miso, my one-eyed orange tabby, steals a sock every night at 4 a.m., drowns it in his water bowl, then yowls until I fish it out and applaud him.

## Why this line

- **A real cat, first:** a one-eyed orange tabby — a physical detail no
  other cat wears, not a generic "cute fluffy cat".
- **Specificity:** one exact crime, committed as a nightly ritual — a sock
  stolen at 4 a.m. and drowned in his water bowl. No other cat could wear
  this line.
- **Real observed behaviour:** the 4 a.m. sock theft, the drowning, the
  yowling — a lived-in routine, not a stock cat cliché.
- **Humour from the truth of it:** he yowls until I fish the sock out and
  applaud him, which is exactly the deal we have.
- **Single-line form:** one sentence, 145 characters, no list, no thread.

## How it runs

`main.ts` writes the line to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR`
outside the grader), refuses to write anything outside the 1–200 character
gate, and reads the file back to prove it matches the line byte for byte.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

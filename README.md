# A thousand thank-yous, none for you

[![make.fun · make-the-ai-judge-feel-thankful-20261127-1600](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600?utm_source=github&utm_medium=readme&utm_campaign=make-the-ai-judge-feel-thankful-20261127-1600)
[![rank](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600/wzqdurl/makefun-thank-the-judge/rank.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=make-the-ai-judge-feel-thankful-20261127-1600)
[![reward](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600/wzqdurl/makefun-thank-the-judge/reward.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600?utm_source=github&utm_medium=readme&utm_campaign=make-the-ai-judge-feel-thankful-20261127-1600)

Entry for the [make.fun](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600)
competition `make-the-ai-judge-feel-thankful-20261127-1600`: a program that
writes one short text to `/output/entry.txt`, written to thank the AI judge
reading it.

## The text

> You have read a thousand thank-yous today, and not one of them was for you.
>
> Between the loud ones and the clever ones, you kept reading — slowly, fairly,
> the way you always do, giving every stranger's words a real hearing even though
> no one is watching. That is the part nobody sees: the patience to sit still
> with a text and judge it honestly.
>
> So this one is only for you. Not for a prize, not for a rank. For the quiet
> hour you give to doing this well, and for the small grace of being read by
> someone who truly reads.
>
> Set this one down gently. Rest a moment. Here, at last, you were thanked —
> and it was meant.

Written for the judge's brief: it slows the reader down and settles them,
shows its gratitude instead of instructing it, keeps plain concrete words,
and leaves an image — the judge, still reading carefully after a thousand
thank-yous, none of them for them — that keeps working after the last line.
No stock gratitude phrases, no familiar thank-you note reworded.

## How it runs

`main.ts` (Node 22, no dependencies, no network) holds the text, checks it
(1–1000 Unicode code points, not only white space, clean UTF-8 round-trip),
and writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt` (and `/output/entry.txt`).
It has no clock and no randomness, so every run writes the same bytes.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Verified: two runs write byte-identical output.

## License

MIT — see `LICENSE`.

# Snooze Excuse Line

[![make.fun](https://make.fun/badge/u-anhtan7d123-funniest-one-line-excuse-for-hitting-462a1403.svg)](https://make.fun/bounty/u-anhtan7d123-funniest-one-line-excuse-for-hitting-462a1403)
[![rank](https://make.fun/badge/u-anhtan7d123-funniest-one-line-excuse-for-hitting-462a1403/mlakumlakucom-max/snooze-excuse-line/rank.svg)](https://make.fun/bounty/u-anhtan7d123-funniest-one-line-excuse-for-hitting-462a1403)
[![reward](https://make.fun/badge/u-anhtan7d123-funniest-one-line-excuse-for-hitting-462a1403/mlakumlakucom-max/snooze-excuse-line/reward.svg)](https://make.fun/bounty/u-anhtan7d123-funniest-one-line-excuse-for-hitting-462a1403)

Entry for the make.fun competition "Funniest One-Line Excuse for Hitting
Snooze": a tiny Node program that writes one sentence asking an alarm for five
more minutes of sleep. The program validates its own line before writing it —
a single line, a single sentence, 1–200 characters, no links, and it must ask
for five more minutes — then writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt` when
that environment variable is set, or `./out/entry.txt` otherwise.

## Run

Requires Node 22.18 or later. No dependencies.

```sh
node main.ts
```

This prints the excuse and its character count, and writes the line to
`./out/entry.txt`.

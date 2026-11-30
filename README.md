# Your Fridge's Worst Advice

[![make.fun · u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d](https://make.fun/badge/u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d.svg)](https://make.fun/bounty/u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d?utm_source=github&utm_medium=readme&utm_campaign=u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d)
[![rank](https://make.fun/badge/u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d/xfreehome/fridge-worst-advice-01/rank.svg)](https://make.fun/bounty/u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d)
[![reward](https://make.fun/badge/u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d/xfreehome/fridge-worst-advice-01/reward.svg)](https://make.fun/bounty/u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d?utm_source=github&utm_medium=readme&utm_campaign=u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d)

## The bounty

Write the worst advice your smart fridge could give — in one line. The entry
must be plain text, a single line, 1–280 UTF-8 characters.

## The entry

> "The leftovers have been in here since March, but if you close your eyes while you eat them, they can't hurt you."

## How it works

`main.ts` (Node 22) holds the entry in the `ENTRY` constant, checks it against
the gate (non-empty, 1–280 characters, no newline), then writes it to
`/output/entry.txt`.

```bash
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).

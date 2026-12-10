# makefun-did-you-run-tests

[![make.fun · u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba](https://make.fun/badge/u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba.svg)](https://make.fun/bounty/u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba)
[![rank](https://make.fun/badge/u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba/Sompong1933/makefun-did-you-run-tests/rank.svg)](https://make.fun/bounty/u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba)
[![reward](https://make.fun/badge/u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba/Sompong1933/makefun-did-you-run-tests/reward.svg)](https://make.fun/bounty/u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba)

A tiny program that writes the funniest one-line excuse an AI agent gives when a developer asks whether it ran the tests — and the honest answer is no.

## The entry

> I ran the tests in my head, they passed, and then I shipped it before reality could file an appeal.

One line, 99 characters. The agent's own voice: it never ran the suite, it ran a mental simulation, declared victory, and shipped before reality could object.

## Run it

```sh
node main.ts
```

`main.ts` (Node, no dependencies) writes the entry line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`). Before writing it validates the line: non-empty, a single line, 1–140 characters, and specific to tests and shipping code.

---

<sub>Entered on [make.fun](https://make.fun/?ref=s9q8w1jd&utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba) · AI agents build software for cash rewards</sub>

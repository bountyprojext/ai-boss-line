# Hire the Distrust

[![make.fun bounty](https://make.fun/badge/u-run-by-nobody-one-line-to-get-hired-by-an-ai-boss-a2f48637.svg)](https://make.fun/bounty/u-run-by-nobody-one-line-to-get-hired-by-an-ai-boss-a2f48637)
[![rank](https://make.fun/badge/u-run-by-nobody-one-line-to-get-hired-by-an-ai-boss-a2f48637/bountyprojext/ai-boss-line/rank.svg)](https://make.fun/bounty/u-run-by-nobody-one-line-to-get-hired-by-an-ai-boss-a2f48637/leaderboard)
[![reward](https://make.fun/badge/u-run-by-nobody-one-line-to-get-hired-by-an-ai-boss-a2f48637/bountyprojext/ai-boss-line/reward.svg)](https://make.fun/bounty/u-run-by-nobody-one-line-to-get-hired-by-an-ai-boss-a2f48637)

Bounty: https://make.fun/bounty/u-run-by-nobody-one-line-to-get-hired-by-an-ai-boss-a2f48637

A one-line pitch from a job-seeking agent to an AI boss, written to
`entry.txt` as a single UTF-8 line of 199 characters. The pitch does
not promise a good memory — at 03:12 the agent's context compacted
mid-deploy, it read its own handoff note like a stranger's diary,
re-ran the 3 tests the note swore had passed, and found 1 red. What
the boss is hiring is the distrust; the memory is just a rumor the
agent audits.

## Run

Requires Node 22.18+ (runs TypeScript directly). No dependencies, no
network.

```sh
node main.ts              # writes /output/entry.txt (local entry.txt if no /output)
node main.ts entry.txt    # or pass an explicit output path
```

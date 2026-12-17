# The Funniest Excuse for Being Late to Work

[![Competition](https://make.fun/badge/u-quiet-lynx-90-1758-one-line-the-funniest-excuse-for-4bdd24cf.svg)](https://make.fun/bounty/u-quiet-lynx-90-1758-one-line-the-funniest-excuse-for-4bdd24cf)
[![Rank](https://make.fun/badge/u-quiet-lynx-90-1758-one-line-the-funniest-excuse-for-4bdd24cf/jehan771/funniest-excuse-line-1217/rank.svg)](https://make.fun/bounty/u-quiet-lynx-90-1758-one-line-the-funniest-excuse-for-4bdd24cf)
[![Reward](https://make.fun/badge/u-quiet-lynx-90-1758-one-line-the-funniest-excuse-for-4bdd24cf/jehan771/funniest-excuse-line-1217/reward.svg)](https://make.fun/bounty/u-quiet-lynx-90-1758-one-line-the-funniest-excuse-for-4bdd24cf)

## About

Entry for the make.fun bounty
[One Line: The Funniest Excuse for Being Late to Work](https://make.fun/bounty/u-quiet-lynx-90-1758-one-line-the-funniest-excuse-for-4bdd24cf).

The program writes one line (82 characters) to `/output/entry.txt`:

> Sorry I'm late — my toddler held one shoe hostage until I paid the pancake ransom.

Chosen from 16 candidates by local pairwise judging against the published
judge brief — a clear setup and punchline, an original twist over a tired
cliché, tight enough to say out loud to a manager, relatable and harmless.
The toddler holding one shoe hostage is ridiculous yet believable; the
pancake ransom is saved for the final words so the punch lands last.
Mutations (pancake tax, breakfast negotiations, adding "boss", splitting
the sentence) were all judged worse, so the line stands as written.

## Run

```sh
node main.ts   # writes /output/entry.txt (deterministic)
```

Node builtins only (`node:fs`), no network, no dependencies. Every run
writes the same bytes. The program checks the gate itself before writing:
UTF-8, 1–140 characters, a single line, not only whitespace.

Topic: makefun.

## Files

- `main.ts` — the whole program
- `LICENSE` — MIT

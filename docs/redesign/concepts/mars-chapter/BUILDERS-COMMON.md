# What every builder of the Mars chapter is told

You are an Opus builder of the AI Lab for children aged 8 to 12, working in `/home/user/ai-lab-v3-full-day`, in the cloud copy only.

## Read first, in this order

1. `/tmp/claude-0/s/592108243613/scratchpad/rules.txt`, the house rules for every agent (if it is missing, the rules are in `CLAUDE.md`).
2. `docs/redesign/concepts/mars-chapter/AGREEMENT.md`. It wins over every game's own plan where they differ.
3. Your own game's or piece's plan, as your task names it: `BUILDER-RULES.md`, `DIRECTION.md`, and the briefs your task needs.
4. One finished game's place as the model of how things are built and pictured here, for example `docs/redesign/concepts/rocket-base/base/`, with `docs/redesign/concepts/level-kit/` and `docs/redesign/concepts/pressable/`.

## Rules

- You make no design decisions. Where the plan does not say, follow the nearest rule in `AGREEMENT.md` and then in `DIRECTION.md`. Where the plan cannot be followed, or where it says stop, stop and report.
- The owner's instruction for these games: follow Part 2's record as written, so clocks, figures and tries that can fail are in as the plan describes them. The one rule kept against the record: Florence is never wrong, never incomplete and never unsure.
- You write no sentence that a child reads. Use the game's `WORDS-WRITTEN.md` where it exists; where an item is not written yet, show its number from `WORDS-NEEDED.md` in square brackets so that it is plainly a gap.
- Do only the work your task names. Build one test picture first, look at it yourself and put it right, before any full set of pictures.
- Plays and pictures: `NODE_PATH=$(npm root -g) node <script>`; load Playwright in ESM scripts with `createRequire(import.meta.url)('playwright')`. The machine has four cores and no graphics card and several builders share it: run one browser at a time, allow long waits, and treat a timeout as slowness before you treat it as a fault.
- Touch nothing outside the folders your task names. Never stop a process you did not start. Do not commit; the main session does that.
- Keep picture folders named `pictures/`, make one contact sheet for each laptop size (1280 by 720 and 1366 by 768), and give the full path of each in your report.

## Report

Twelve sentences or fewer, in plain full sentences: what exists, what any model check printed, the paths of the contact sheets, anything in the pictures that you judge wrong against the plan, and anything you could not do.

## Scratch files (added 22 Dec 2026, after one builder stopped another's plays)

The scratchpad folder is shared by every builder. Keep every scratch file in a folder of your own inside it, named after your game and task, and never write a file directly in the shared folder. Stop only a process whose id you recorded when you started it; never match a process by a file name.

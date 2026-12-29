# Common brief for builders of Part 2, stage 2 (creative play)

This is for the Opus builders who build each game's creative play ("Continue Creating") from the game's own plan, `concepts/<game>/game/PART-2-PLAN.md`. Stage 1 of that plan (briefing, postcard, badge, stamp, replay) is built and live since 28 December 2026.

## What you build

Stage 2 of your game's plan, and nothing from a later stage. The plan is by a Fable director and decides everything about the design. You make no design decisions of your own. Where the plan leaves something open, choose the simplest thing that fits its words and write down what you chose in `game/NOTES.md` under "Part 2 stage 2 carried out".

When the creative play opens and keeps what the child makes:

1. Remove your game's id from `CREATIVE_WAITS` in `concepts/explorer/catalogue.js`. Change nothing else in the shared `explorer/` folder. If you believe a shared file is wrong, report it and do not edit it.
2. The finished game then offers "Continue Creating", "Replay Mission" and "My discoveries" through the shared code, and the Explorer Passport offers "Continue Creating". Prove both in pictures.

## Rules that always hold

- Florence is never wrong, incomplete or unsure. A mistake belongs to another machine.
- Mouse only. Laptop screens only: 1280 by 720 and 1366 by 768. No work for phones.
- Yellow fill only on things the child can press; things that only tell have no outline, pill or box. The most likely next press has the turning outline (`concepts/pressable/`). The standard is `docs/redesign/CLICKABLE-AND-CLUTTER.md`.
- Everything a child sees responds a little to the pointer, without looking like a button.
- Clocks are digital. Say "check", "plan", "pollution", "no wind", "click". Nothing says "trial" or "placeholder".
- Clear words come before the space they sit in: make the button or card larger, never shorten words.
- **You write no sentence that a child reads.** Use only sentences from the game's `PART-2-WORDS-WRITTEN.md` (and the shared `explorer/WORDS-WRITTEN.md`), unchanged. If the creative play needs a sentence or label that is not there, add it to a list `game/WORDS-NEEDED-STAGE-2.md` (what it is for, where it shows, how much room it has, and the plan's own wording if it gives one), build the place for it, leave it empty, and say so in your report. The writer will supply it.
- The game's look, people and place stay as they are. Reuse the game's own models and shared place.

## How you work on this machine

- Four processors and no graphics card, shared with other builders. One browser at a time. A slow page is not a fault; give waits room.
- Scratch files only in a folder of your own under `/tmp/claude-0/s/592108243613/scratchpad/` (named in your prompt). Servers on the ports named in your prompt.
- Plain node commands and the file tools only. No git commands. Do not run `games/ecotown/build.mjs`. Do not touch `games/ecotown/dist`.
- Never delete files or folders. Write a new run to a new pictures folder.
- Stop only processes you started, by process id, never by name.
- If a command is refused or asks for permission, do not reword it or try another way to the same end: stop and report the exact command.
- Do not edit another game's files, or shared folders (`explorer/`, `debrief/`, `discovery/`, `pressable/`, `world/`, `instruct/`), apart from the one line in `CREATIVE_WAITS`.

## What you hand back

1. One test picture early, looked at by you, before any long run.
2. A play script for the creative play (`game/creative-play.mjs` or the name the plan gives) that opens it from a finished record, uses every tool in it, leaves, comes back and shows the child's work kept, at 1280 by 720 and 1366 by 768, with 0 page errors.
3. The game's `part2-check.mjs` still passing, and the stage 1 ending still reaching "Continue Creating".
4. A contact sheet `game/pictures/part2-stage2/sheet.jpg` of 20 to 30 pictures that you have looked at yourself: entering from the finished game and from the Passport, each tool in use, the child's work at its fullest, leaving and returning, and the replay question (which now speaks of the things the child created).
5. "Part 2 stage 2 carried out" in `game/NOTES.md`: what was built, what was chosen where the plan was open, what is not done and why.
6. A final message under 200 words.

An independent Fable reviewer will judge the result from the pictures afterwards. Your own yes is not the judgment.

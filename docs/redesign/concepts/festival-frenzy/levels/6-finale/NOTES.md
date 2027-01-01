# The finale (level 6): the builder's notes

The fact card and the jobs described below were taken out on 27 December 2026, and the finale is played in three pieces. "Part 2 stage 1 carried out" in `../../game/NOTES.md` is right where this file disagrees.

Written on 16 December 2026 by the level's builder, after three rounds of pictures and the whole plays listed below.

## What was played

- The whole level along the brief's sample path, five times in one run, at 1280 by 720: `pictures/play-2/` (74 pictures, no errors). The runs are the ready-made record with every discovery, a record in which every level went badly with three discoveries, a record in which only The Bubble was played, an empty record, and the ready-made record once more pressing "Skip the questions". Each run ends by pressing the last button, and each time the world map opened with `?from=fest` and the game's list of finished steps ended with "finale".
- The key screens at 1366 by 768: `pictures/at-1366-1/` (all but the fact card) and `pictures/at-1366-card/` (the fact card).
- `words-check.mjs` checks the sentences that come from the record for the four records (17 checks, all pass).

The counts from the whole plays: presses that only move on, 5 before the last button (so 6 with it) when the fact card is shown, and one fewer when it is face down; decisions 3, 1 or 0, one for each question asked; the longest wait 8.0 to 8.1 seconds, which is the light show; the first action after 2.3 to 2.7 seconds. The record keeps the first answer to each question, or "skipped".

## The four questions

1. **Is it long enough?** Yes, for what it is. It is a closing scene of about five to seven minutes: an 8-second show, a debrief with a second page and large cards to open, up to three questions with hints and Florence's replies, the fact card, the jobs, the class question and the ending. A longer finale would hold children back from the world map.
2. **Does it need more activities or scenes?** No new activities. The questions are the real thinking in it and each one has evidence that moves after the answer. What it could gain is in the pictures, not in more steps: the jobs' pool of light is faint, and the light show could be grander.
3. **Am I proud of it?** Mostly. I am proud that everything on the banner and in the questions is true for the child's own record (only the levels really played, only sentences that are true), that the banner covers no face, and that the three questions read clearly with their evidence beside them. I am not proud of the camera compromise: to keep the faces clear of the banner, the camera looks up 20 degrees, so Tariq and Wren show only head and shoulders at the bottom edge of the picture.
4. **Am I impressed by the experience?** Partly. The opening with Marlo's button, the emblem drawn in light over the stage and the banner unrolling is a good ending moment, and the questions are clear. The jobs and the class question are pleasant but quiet, and the turn of the camera at the end shows the people's heads turning more than it shows the lights flying away.

## What is still wrong

- The camera looks up 20 degrees, not "a little" (QUESTIONS.md, item 95); the two children are cut at the shoulders, and Wren's face touches the bottom edge in some steps.
- The banner hangs from a rod at the top of the picture, above the stage roof, not from the roof's front edge (item 96).
- The end turns the camera to the left, towards the Sky Tower, not to the right as the brief says (item 98). The twelve lights reach the tower quickly and are hard to see flying in the pictures.
- The odd light hangs high in the sky to the north, not just beyond the hedge (item 106), and it is a plain blinking ball without a glow.
- Crumbs sits on the front edge of the stage, not on the plaza (item 107); he is small there.
- The pool of stage light round the jobs is faint in the pictures.
- At the end the people turn their heads towards the odd light, and some heads turn so far that the faces are seen from the side.
- The level makes no new sounds: it uses the ground's sounds and the kit's jingle (item 100). Smooth movement and sound have not been judged; the pictures cannot show them.
- Sentences made in the brief's pattern, which the writer may want to confirm, are listed in `game/NEW-WORDS.md`.

## Shared files changed

- `ground/discoveries.js`: the fact card's title was empty, and the writer's W40 ("Machines count how long you look") was filled in (QUESTIONS.md, item 104). Nothing else outside this folder was changed.

## The engagement round (1 January 2027)

The show is started with three switches instead of one press (FF-3). The play script now throws all three, and it accepts that Marlo throws one himself when the machine is slow. The whole account is in `../../game/ENGAGE-NOTES.md`. The play script takes `--port=N`, waits up to five minutes for a slow page, and takes `--no-glow` for a machine without a graphics card.

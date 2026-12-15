# Idea Storm: notes from its builder (15 December 2026)

## What is built

The level is `index.html`, `level.js`, `scene.js` and `level.css` in this folder, built on the shared yard, the level kit and the shared instruction, discovery and pressable modules, with level 1's conventions. It follows the steps of its brief: the brief card on a yellow plate is posted into Popper's slot; the lever is pulled and six capsules pop out, one each second, onto six stands round the level's own turntable while Juno counts on her fingers; one run of three instruction pages with "Back", a pointing ring and a "Show me" on the third; then the judging, in any order: a click on a plate turns the table and brings that idea to the front, the yellow tab lifts the "Small print" flap, a click on a ring picks a part ("Take this part" or "This part breaks a rule", a hand's width apart) or the whole idea ("This idea misses a rule"), a rule on the brief card is clicked before any stamp lands, a stamped idea can be dropped through the trapdoor with the lever, parts hang on the eight hooks of the rail at the right edge, tickets of ideas thrown out hang on the "Thrown out" string, and every choice can be undone. "Take my parts to the workshop" writes the record field `storm` (`flaps`, `stamps`, `rail`, `out`, `first`), the rail is carried out, the ideas left are swallowed by Popper's globe, and Florence says what the child did. The three discoveries `storm.assume`, `storm.combine` and `storm.reject` are found as the brief says. Every `?at=` name of the brief opens its step.

`play.mjs` serves `docs/redesign` on port 8908 and writes each run to a new folder `pictures/<run>/` with a contact sheet `sheet.jpg`. Its options are `--run`, `--size`, `--again` (a pod with no way up, and a ninth part refused), `--return` (the second play), `--at=` (single steps, with `--probe` printing the boxes of people and models, and `--clip` with `--bare` for a close-up), and `--still`. Each picture is checked for more than one next press, forbidden words, labels or bubbles over pressable things, rings touching rings, things cut by the edge of the picture, and an empty band; the whole play also checks Florence's end sentence against the record.

## What was played

Only single steps were rendered (runs `p1` to `p6`), at 1280 by 720 and once at 2560 by 1440. They showed, and the code then repaired: a camera that was too close (the tent was in the way, so the tent is now shown cut away), models too small to click apart, six brick stairs crowding the middle of the table, yellow plates drawn over the models, the rail board drawn at half height, and the counter overlapping the front ticket. **After those repairs the Mac's safety check refused the next render** (the exact command is in `HANDOVER.md` under "Idea Storm"), so the last round of changes has not been seen in a picture, and the level has not been played whole, at 1366 by 768, carelessly or a second time. The counts of presses and the time of the level are therefore not measured yet.

## The four questions

1. **Is the level long enough?** I cannot say yet from a whole play, because none could be run. From the brief's steps (a short opening, a storm of six seconds, three pages and then six ideas to judge with a flap, parts, stamps and the trapdoor each) I expect about eight to ten minutes, which is what the brief asks for.
2. **Does it need more activities or scenes?** No new ones; the brief's activities are all built. What it needs is the visual tuning that the refused render stopped.
3. **Am I proud of it?** Not yet. The logic and the steps are complete, but the last pictures I saw still had the front invention too small and the plates covering the models, and I have not seen my repairs.
4. **Am I impressed by the experience?** Not yet, for the same reason: I have not seen it played from start to finish.

## What is still wrong or not known

- The level has not been played whole; every check in `play.mjs` still has to run on the sample path, the careless path and the second play (commands in `HANDOVER.md`).
- The last code changes are not seen in pictures: the yellow plates in the picture with a clear round button over each model, the rail at full height, the counter beside the "Thrown out" label, the invention drawn larger in the front place, and the models turned so that their stairs stand beside them.
- In the single-step pictures the level's title was still showing over the "Thrown out" string, because the play script takes those pictures after 3 seconds and the title shows for 3 seconds; in a real play the title has gone before the string appears. The change to the script's waiting time was part of the refused command.
- The idea models' gold plinth (Popper's favourite) is large beside its invention; this is the yard's model and was not changed.
- Juno's face may be smaller than the direction's size for faces at this camera distance.
- The sentences still missing are listed in `game/NEW-WORDS.md` under "Idea Storm"; the choices made where the brief is silent are questions 22 to 33 in `QUESTIONS.md`.

# Lanterns on the Hill: builder's notes

This is the closing level of Rescue Crew, built from `BRIEF.md`. Every sentence a child reads comes from the brief or `WORDS-WRITTEN.md`; the ones made from the brief's patterns are listed in `../../game/NEW-WORDS.md`, and the small choices the brief left open are in `../../QUESTIONS.md`, both under "Lanterns on the Hill".

## What the level does

1. Evening in the station yard, at 18:00 on the clock. The crew stand round the brazier, and the seventeen people the child helped during the day walk in from both sides with lanterns (Dot and Albert in blankets, Pop with his hen, Mr Ade's machine on its sledge, Mr Finch apart with his flask). Captain Ife says they came to see who was in charge today, and the sentence stays until the child presses on.
2. Florence points to the station's Day Book on the crate. It is the one pressable thing, with the turning outline. Every visitor and crew member answers the mouse as a toy (a wave and a look on hover, a smile and a sound on click).
3. The Day Book opens as the Mission Debrief: what happened, the important trade-off and what you did, made from the record of the five levels, with an empty card for a level not played. A card opens large when clicked.
4. "Day Book notes" turns to the page of notes: one line for each part of the day, the evening sentence, the child's answers sorted into three columns (go ahead, look first, change it), the ring-back line, Captain Ife's signature, and the commander's mark, which the child stamps.
5. Florence's questions, one for each level that was played (three with a full record): how sure Scout was against what was found, which report came from the place that could wait least, and what told the sound plan from the unsound one. Each has "Give me a hint", never blocks, and keeps the first answer in the record.
6. The fact card turns over when enough was found; otherwise Florence later says a card is still face down.
7. The camera draws back to the whole station and a banner carries the teacher's question for the class.
8. "Say good night": three wooden signs rise with three jobs, everyone lifts their lantern, Maple stands up, a light climbs the rocket stand on the hill and Captain Ife says they are testing something there tomorrow. Florence says good night, the clock moves to 18:05, and the last button goes on.

The record field `closing` holds `stamped`, `quiz` (each question's first answer, or "skipped") and `done`.

## How to run

- The whole play: `NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rescue-crew/levels/6-lanterns-on-the-hill/play.mjs --run=<name>` writes `pictures/<name>/` and `sheet.jpg`. `--size=1366x768`, `--at=<steps>`, `--record=sample|poor|none|notriage`, `--disc=none|75|all` and `--only=sample|variants` are described at the top of the script.
- The question sheets: `quiz-check.mjs --one-sheet` (the shared check of the debrief folder).
- In a browser: `index.html?record=sample&disc=75`, or `?at=<step>` to start at a step.

## Counts from run r1 (sample record, 1280x720)

Four presses that move on before the last button, five decisions (opening the book counts as one, the stamp as one, each question's first answer as one), two pages in the book, the longest wait for something to finish 4.3 seconds. The 38-second first action in the log includes the 30 seconds for which the play deliberately left Captain Ife's sentence standing. Run r1 passed every check except one: a tick or cross on question 3 was counted before an answer (it has since been hidden in a different way).

## The four answers

1. **Is it long enough?** Yes for a closing. It takes about six to eight minutes with three questions and the class question, which is what the brief asks for; it should not be longer, because it ends the hour.
2. **Does it need more activities or scenes?** No new ones. It needs the fixes below to be seen in pictures, and the small pictures to fill their cards.
3. **Am I proud of it?** Not yet. The yard with the lanterns, the Day Book and the good night are good, but question 3's sheet ran under Florence's band in the last pictures I could take, and the fix has not been seen.
4. **Am I impressed by the experience?** Partly. The arrival and the ending feel warm and finished; the question sheets are dense, and question 3 is the busiest of them.

## What is still wrong

- The changes after run r1 have not been pictured, because the Mac's safety check refused the next run (the commands are in `../../HANDOVER.md` under "Lanterns on the Hill"): question 3's evidence made shorter so that it fits above Florence's band (in r1 it reached y 681 with room to 610), the job signs pushed apart, Captain Ife's first bubble waiting until the title has gone (in r1 the title stood over the bubble), and the tick and cross on question 3 hidden with `display: none`.
- The key screens at 1366x768 were never pictured; only question 1 was checked at that size (it passed).
- The small pictures on the debrief cards stand smaller in the middle of their cards, because the edit that would have made them fill the cards was refused (also in HANDOVER.md).
- The middle job sign stands a little lower than the other two, because the sign follows its person and is kept below Captain Ife's bubble.
- The shared `valley/discoveries.js` was given its `words` (the sentences of the discovery glass, copied word for word from items 1 to 9 of `docs/redesign/SHARED-WORDS-BACKLOG.md`), because without them the glass and the fact card showed stand-in words in the closing.

## Part 2 stage 1 (27 December 2026)

The fact card, Florence's sentence about a card lying face down and the three wooden job signs described above are gone (`../../game/PART-2-PLAN.md`, sections 6 and 7). The level can now also be opened in pieces for the game's ending: `?seg=debrief` plays the lanterns, the Day Book, the Mission Debrief and the questions and ends on one button, and sends `debriefed` and `asked`; `?seg=debrief&at=q1` starts at the first question; `?seg=farewell` begins with the class's question on the banner. Without `?seg=` the whole closing plays as before. `play.mjs --only=pieces` plays the pieces inside a frame and proves their messages. `BRIEF.md` still describes the card and the signs.

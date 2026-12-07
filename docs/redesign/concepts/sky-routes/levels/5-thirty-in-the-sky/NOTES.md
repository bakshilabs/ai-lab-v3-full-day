# Thirty in the Sky: notes

This is level 5 of Sky Routes, built from `BRIEF.md` in this folder, `../../DIRECTION.md`, `../../BUILDER-RULES.md`, `../../BUILDER-RULES-FEEL.md` (Part B of `../../LOOK-AND-FEEL-UPGRADE.md`) and `../../PROUD-TEST.md`. Every choice I had to make where the brief is silent is written down in `QUESTIONS.md` (items 1 to 52). The words on the page are the brief's words, and the label in the top right corner says that they are placeholders.

## How to run it

Open `index.html` from a server that serves `docs/redesign`. The scripts in this folder serve it themselves on port 8826 and use the pre-installed Playwright Chromium with software drawing.

- `node play.mjs` plays the brief's sample path with the ready-made record and saves the pictures and a contact sheet in `pictures/play/`.
- `node play.mjs --bad` plays with a record in which a pad stands on the school roof (pads 2, 3 and 6), so that "Move the pad" is pressed; its pictures are in `pictures/play-bad/`.
- `node play.mjs --again` plays the sample path and, before keeping the day, shows the first afternoon again and runs the whole day again; its pictures are in `pictures/play-again/`.
- `node check.mjs` runs the model and the page without pictures and prints "yes" or "no" for each check, including the second scripted run that shows that running a part again with a rule added gives a different result.
- `node feel.mjs` takes one picture for each line of Part B's checklist and saves them with a contact sheet in `pictures/feel/`.
- `node play.mjs --size 1280x680 --at "name::query::milliseconds"` takes single pictures of later steps at another size, in `pictures/check/`.

## The brief's list of what finished means

Each line below is the brief's own line, followed by what the last runs on 6 December 2026 showed.

- [x] The level opens with "Start the morning" ready, and there is no screen of words before it (`pictures/play/01-first-screen.jpg`).
- [x] Thirty craft can be counted in the picture, in the child's colour, flying to the child's pads and round the child's zones (`pictures/play/02-morning-at-3-seconds.jpg` and `pictures/feel/08-close-call-white-ring-and-lean.jpg`).
- [x] No part plays for longer than 10 seconds at normal speed, and the child sets off every part. The longest wait in the three runs was 10.7 seconds, which includes the glide of the camera.
- [x] Every line of the table can be made to happen by its rule, at its time and place, and leaves a pin with its sentence; nothing else goes wrong (`node check.mjs` answered "yes" on every line).
- [x] The numbers for the ready-made record come out as written: 8 close calls, 30 finished, 3 late and 3 noisy with no surprise rules, and 0, 30, 0 and 0 with the four good ones (`node check.mjs`).
- [x] A change of rule changes what happens in the next part that is run (`node check.mjs` has five lines that compare a run before and after a rule, and all five differ).
- [x] The rule board fits, with all eight cards and every choice in full, at 1280 by 720, 1280 by 680 and 1024 by 768, with no text under 14 pixels and nothing cut (`pictures/check/r5-board-1280x720.jpg`, `r5-board-1280x680.jpg` and `r5-board-1024x768.jpg`; the fit check printed nothing small and nothing cut at all three sizes).
- [x] Any part can be run again without limit, every run stays in its row and can be shown again, repeats take 5 seconds, and no button in the rows is cut (`pictures/play-again/20-first-afternoon-shown.jpg` and `22-whole-day-after-again.jpg`).
- [x] "Move the pad" moves the pad in the town and turns the switch on (`pictures/play-bad/07-pad-moving.jpg` and `08-pad-moved-switch-on.jpg`).
- [x] `play.mjs` prints the four counts within their limits (see the next section).
- [x] Every sentence is word for word as written in the brief.
- [x] `play.mjs` and `play.mjs --again` run through with no page error, and so do `play.mjs --bad`, `check.mjs` and `feel.mjs`.

## The four counts

These are the numbers printed by the last runs on 6 December 2026, after the repairs from the third play of the played review. The limits are 6 or fewer moves on, 5 or more decisions, a longest wait of 12 seconds or less, and a first action in under 30 seconds. All three runs are within every limit.

- `node play.mjs` printed 2 moves on, 5 decisions, a longest wait of 10.6 seconds and a first action after 2.2 seconds.
- `node play.mjs --bad` printed 2 moves on, 6 decisions, a longest wait of 10.5 seconds and a first action after 2.2 seconds.
- `node play.mjs --again` printed 3 moves on, 5 decisions, a longest wait of 10.4 seconds and a first action after 2.0 seconds.

## Part B: the feel

Each line is a line of Part B's checklist, with the picture that shows it. The pictures are in `pictures/feel/` unless another folder is named.

- [x] A camera move caught half-way shows a smooth path, and no step change is a cut (`05-camera-before-the-move.jpg`, `06-camera-move-part-way.jpg` and `07-camera-move-ended.jpg`). The one exception is the low cut inside a run, which the director asked for (DIRECTOR-AFTER-REVIEW.md, point 2). It jumps down to the street behind a dip of the picture lasting about a fifth of a second, because a glide from the high circle passed through towers (QUESTIONS.md, item 44). It is not a change of step.
- [x] A press on a craft shows the swell and the ring of sparks (`03-craft-under-the-pointer.jpg` and `04-craft-pressed-swell-and-sparks.jpg`). The swell of the craft at the lower left can be seen by comparing the two pictures; the sparks are small and hard to see in a still picture.
- [ ] A drag does not apply, because nothing in this level is dragged.
- [x] A close call is caught with the white ring and the camera's lean (`08-close-call-white-ring-and-lean.jpg`). The picture is one of the best of the level, with large craft in the strong wind, but the white ring itself is faint in it.
- [x] A good result is caught with the wave of light crossing the town (`12-good-result-wave-of-light.jpg`).
- [x] Result rows are caught with the first row whole and the next arriving (`11-rows-arriving.jpg`).
- [x] A landing is caught with its dust ring and the pad's lights (`09-landing-dust-ring-and-pad-lights.jpg`).
- [x] The level's first picture fades in from sky blue (`01-before-the-first-picture.jpg` and `02-fading-in-from-sky-blue.jpg`), and no picture of the three play-throughs is white or blank. One picture, `pictures/play-bad/02-morning-at-3-seconds.jpg`, was taken during the dip of a low cut and is darker than the rest.
- [x] Each moment of wonder is caught in one picture. (1) The shadows of the whole town swing round as the clock runs, and cloud shadows cross it: compare `pictures/play/02-morning-at-3-seconds.jpg`, `10-afternoon-at-7-seconds.jpg` and `15-evening-at-2-seconds.jpg`. (2) In the evening the windows and the street lamps come on (`13-evening-windows-and-lamps.jpg` and `pictures/play/17-evening-ends.jpg`); they come on together, not one by one, for the reason in QUESTIONS.md, item 29. (3) The strong wind bends the trees and streams the clouds (`pictures/play/09-afternoon-at-2-seconds.jpg`); the town has no flags or kites to bend. (4) The last picture, from the Hill Top green at 19:00, shows the thirty craft circling the Sky Tower with their lights and trails (`pictures/play/20-end.jpg`).
- [x] The play script prints four counts within the brief's limits (see the section above).
- [x] No sound was heard by a person. The recording machine has no speakers, so the hum of the fleet, the kit's note on a press, the thud of a landing and the chime of the good result were checked only as calls in the code, not by ear.

## What I did and did not check

I checked the following myself. I ran `play.mjs`, `play.mjs --bad`, `play.mjs --again`, `check.mjs` and `feel.mjs` to the end with no page error, after the shared town's README recorded its round after the independent review. I looked at the contact sheet of each run, and at the pictures of the low cuts, the close call, the press and the rule board at full size. I ran the fit check of the rule board at 1280 by 720, 1280 by 680 and 1024 by 768 after repairing two faults it found (the bottom card was cut at 680 pixels high, and the words "The aeroplanes' way in" ran out of their key at 1024 pixels wide); all three sizes now print nothing small and nothing cut. I took a picture of the low cut in each part at its full weight; they are together in `pictures/check/r6-cut-sheet.jpg`, with the first screen and the opened tab of tries.

I did not check the following. I did not hear any sound. I did not see the level move at full speed on a real machine: the recording machine draws about one picture a second, so smooth movement, the speed of the dip at a low cut, and whether the search for the low camera spot ever makes a frame stutter were judged from the code and slowed pictures only. I did not play the level by hand with a mouse. I did not check the level inside the joined game.

## What is still weak

- The morning's low view in Market Row has large stallholders with faces, but the stalls' awnings fill the upper right of the picture and no craft can be seen in the sky above them at that moment (`pictures/check/r6-cut-morning-1280x720.jpg`).
- The evening's low view shows the two nurses on the hospital roof and the emergency drone on its pad with its blue light, but at the moment of the picture the drone has only begun to lift, and many yellow pins crowd the sky behind it (`pictures/check/r6-cut-evening-1280x720.jpg`). The pins can be pressed, so they are allowed to be yellow, but there are many.
- The low cut is a jump with a short dip rather than a glide.
- The sparks of a press are hard to see in a still picture.
- The trails by day are thin and plain, as the shared town now draws them; they read as fine lines of the fleet's colour rather than as streaks of light.

## The proud test, round 1 after the independent review (6 December 2026)

This round carried out every repair asked for in the Thirty in the Sky section of `../../REVIEW-independent.md` and in `../../DIRECTOR-AFTER-REVIEW.md`: large, bright craft with trails (QUESTIONS.md, item 42), a lower camera while a part runs (item 43), a low cut among the people in every run (item 44), the rule board as a control desk with larger keys and a picture for each rule (item 45), the surprise card over the place where it happened (item 46), and the tries as a tab of the band (item 47). No word, step or rule was changed, and the four counts stayed within their limits.

1. **Is the level long enough?** Yes. A child plays a whole day in three parts, opens the rule desk at least twice, and runs parts again as often as they like; the play-through makes five or six decisions (`pictures/play/sheet.jpg`). The brief fixes the length of each part, and the low cuts add scenes without adding waiting.
2. **Does it need more activities or scenes?** No. The low cuts give each part a scene among the people: the market street in the morning (`pictures/play/03-morning-at-6-seconds.jpg`), the repair crew at the closed pad in the afternoon (`pictures/check/r5-cut-afternoon-1280x720.jpg`) and the dusk street by the hospital in the evening (`pictures/play-bad/20-evening-at-6-seconds.jpg`). More steps would be a change to the brief, which is not mine to make.
3. **Am I proud of it?** Yes, with the reservations listed under "What is still weak". The craft now read as a fleet in a big sky (`pictures/feel/08-close-call-white-ring-and-lean.jpg`), the rule board looks like a desk and not a form (`pictures/play/06-board.jpg`), and the last picture at dusk is grand (`pictures/play/20-end.jpg`). The evening's low cut, which misses the emergency drone, is the part I am least proud of.
4. **Am I impressed by the experience a child will have?** Yes, from the pictures. The day moves from bright morning to dusk, the child's rules visibly change what the thirty craft do (compare `pictures/play/04-morning-ends.jpg` with `08-calm-morning.jpg`), and the end puts the child's family in front of the town their rules ran. I have not seen it move at full speed or heard it, so this answer rests on slowed pictures and the code.

## The proud test, round 2 after the independent review (6 December 2026)

This round carried out the director's three points. The craft no longer glare by day: the level's glow is 0.06 by day and the shared town's repaired craft light is used, with trails of 24 units (QUESTIONS.md, item 49; compare `pictures/play/10-afternoon-at-7-seconds.jpg` with the same picture of round 1). The low views are placed by hand: stallholders in Market Row, the repair crew at the closed pad, and nurses on the hospital roof with the emergency drone, with people 120 to 200 pixels tall (item 48; `pictures/check/r6-cut-sheet.jpg`). The tick on "5 drones long" has room (`pictures/play/06-board.jpg`), the tries are a compact tab that opens on a press (item 50; `pictures/play-again/19-whole-day.jpg` and `20-tries-tab-opened.jpg`), and the band keeps one height (item 51). No word, step or rule was changed. Every run ended with no page error, every check passed, and the fit check printed nothing small and nothing cut at all three sizes.

1. **Is the level long enough?** Yes. The counts are unchanged in kind (five or six decisions in each play-through), and the day still runs in three parts that can be played again (`pictures/play/sheet.jpg`).
2. **Does it need more activities or scenes?** No. Each part now has a low scene that matches what Florence says at that moment (`pictures/check/r6-cut-sheet.jpg`).
3. **Am I proud of it?** Yes. The daytime town is clear and warm with thirty separate craft over it (`pictures/play/10-afternoon-at-7-seconds.jpg`), the evening scene on the hospital roof finally shows the emergency drone (`pictures/play/16-evening-at-6-seconds.jpg`), and the screens are tidier. The busy awnings in the morning view and the crowd of pins behind the evening view are what I like least.
4. **Am I impressed by the experience a child will have?** Yes, from the pictures. I have still not seen it move at full speed or heard it.

## Repairs after the played review (6 December 2026)

These repairs answer faults 5, 6, 9 and 15 of `sky-routes/REVIEW-played.md`. No step or rule was changed, and no new words were written. They are items 53 to 58 in QUESTIONS.md. The proof is `pictures/mouse/sheet.jpg`, made from real mouse play of the joined game at 1280 by 720 with two pads in no-fly zones.

- "Your first day" now comes from the first run of each part, and "Your last day" from the latest run of each. Both are kept in `skyroutes.v1` under `fleet.first` and `fleet.last`, each `{close, finished, late, noisy}`. In the mouse play they were 9, 30, 3, 5 and 7, 30, 3, 4.
- The rule board shows every row with both pad notes showing: nothing is cut and nothing needs scrolling at all three sizes inside the game.
- Florence's box has words at the start of every run, the first time and on repeats.
- No pin sits under the title, the chips or the card, and no two pins overlap, at the end of the morning, at the end of the afternoon, on the whole day, and with the tab open. The tab now shows its words.
- Each part runs for 10 seconds and a repeat for 8.

## Second repairs after the played review (6 December 2026)

These repairs answer the reviewer's second play (the section "Second play, after repairs" of `sky-routes/REVIEW-played.md`). They are items 59 to 63 in QUESTIONS.md. The proof is `pictures/mouse-2/sheet.jpg`, made from real mouse play of the joined game at 1280 by 720 with two pads in no-fly zones: a first day with no rules for surprises, the board after the day, "Move the pad", rules for every surprise, and "Run the whole day again". The same play at 1280 by 680 and 1024 by 768 found the same results.

- After "Run the whole day again" the morning ended with "The morning brought 1 thing that went wrong" beside "Close calls: 1" and one pin, and the afternoon and evening ended calm beside counts of 0 and no pins.
- The board showed every row without scrolling at all three sizes, with the four "Last time" lines and both pad notes, and no word smaller than 14 pixels.
- "Drone 17: sensor broken" and "Market day" were inside the picture and clear of the title and the card, and the open note from the afternoon closed when the evening began.
- On the first day, with 17 pins on the whole day, no pin was under the title or the card and no two pins overlapped.
- "Move the pad" moved the pad from the School roof to the West Homes green while Florence said so in one sentence.

## Repairs after the third play (7 December 2026)

These repairs answer the section "Third play" of `sky-routes/REVIEW-played.md`. They are items 64 to 68 in QUESTIONS.md. The parts of the day were not made longer. The proof is `pictures/mouse-3/sheet.jpg`: every press was a real mouse click at the pixel centre of its button, in the joined game at 1280 by 720, except pictures 11 and 12, which were taken from the level alone with its clock held, so that the low view could be pictured.

- On a nearly perfect day (no close call, 30 journeys, 1 late flight, no loud moment) Florence now says "That was the day. Each pin shows ..." beside the one pin (picture 13).
- In the morning's low view the vehicle nearest the camera is left out, and the nearest one shown is 7 units away (pictures 11 and 12).
- After the afternoon the card shows "1 of 2"; "Next surprise" turns to the closed pad's card, and a choice on the first card brings the second (pictures 2 to 4).
- After two visits the rows of tries showed First, Second and Third for each part, two from the first visit and one from the second (picture 10).
- After "Move the pad" and leaving by "Town map" without keeping the day, the record's pads were the moved pads (picture 8).

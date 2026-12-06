# Thirty in the Sky: notes

This is level 5 of Sky Routes, built from `BRIEF.md` in this folder, `../../DIRECTION.md`, `../../BUILDER-RULES.md`, `../../BUILDER-RULES-FEEL.md` (Part B of `../../LOOK-AND-FEEL-UPGRADE.md`) and `../../PROUD-TEST.md`. Every choice I had to make where the brief is silent is written down in `QUESTIONS.md` (items 1 to 47). The words on the page are the brief's words, and the label in the top right corner says that they are placeholders.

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

These are the numbers printed by the last runs on 6 December 2026. The limits are 6 or fewer moves on, 5 or more decisions, a longest wait of 12 seconds or less, and a first action in under 30 seconds. All three runs are within every limit.

- `node play.mjs` printed 2 moves on, 5 decisions, a longest wait of 10.5 seconds and a first action after 2.1 seconds.
- `node play.mjs --bad` printed 2 moves on, 6 decisions, a longest wait of 10.7 seconds and a first action after 2.1 seconds.
- `node play.mjs --again` printed 3 moves on, 5 decisions, a longest wait of 10.3 seconds and a first action after 1.9 seconds.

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

I checked the following myself. I ran `play.mjs`, `play.mjs --bad`, `play.mjs --again`, `check.mjs` and `feel.mjs` to the end with no page error, after the shared town's README recorded its round after the independent review. I looked at the contact sheet of each run, and at the pictures of the low cuts, the close call, the press and the rule board at full size. I ran the fit check of the rule board at 1280 by 720, 1280 by 680 and 1024 by 768 after repairing two faults it found (the bottom card was cut at 680 pixels high, and the words "The aeroplanes' way in" ran out of their key at 1024 pixels wide); all three sizes now print nothing small and nothing cut. I took a picture of the low cut in each part at its full weight; they are together in `pictures/check/r5-cut-sheet.jpg`.

I did not check the following. I did not hear any sound. I did not see the level move at full speed on a real machine: the recording machine draws about one picture a second, so smooth movement, the speed of the dip at a low cut, and whether the search for the low camera spot ever makes a frame stutter were judged from the code and slowed pictures only. I did not play the level by hand with a mouse. I did not check the level inside the joined game.

## What is still weak

- The evening's low cut shows a dusk street by the hospital with the nurse, but not the emergency drone taking off from the roof, which is what the band's words say at that moment (`pictures/play/16-evening-at-6-seconds.jpg`). From a child's eye height the roof is too high to be in the same picture as the people.
- The people in the low cuts are close to the size the director asked for (at least 100 pixels tall) but not always above it; in the morning and afternoon cuts they are about 70 to 100 pixels tall.
- The low cut is a jump with a short dip rather than a glide. It is clean, but a glide that flew round the towers would feel more like flying down among the people.
- By day the bright light of each craft (the shared town's `high` drawing) blooms into large yellow patches where several craft sit together on a pad, for example on the first screen. That light belongs to the shared town, so I did not change it.
- The trails behind the craft are short, about 10 to 13 units, because the shared town keeps at most 40 points of trail. The sky looks busy by day, but it is not yet streaked with light.
- The sparks of a press are hard to see in a still picture, and the craft's small sign did not show in the press picture.
- The band grows taller on the screens after a part, when Florence's two lines and the three buttons are on show, so the town is a little shorter there than during a run.
- The tab with the tries of each part covers part of the lower left of the town on the whole-day screen.
- On the 1280-wide rule desk, the tick on the key "5 drones long" touches the word "drones", because that key is narrow; the words are not cut and can be read.

## The proud test, round 1 after the independent review (6 December 2026)

This round carried out every repair asked for in the Thirty in the Sky section of `../../REVIEW-independent.md` and in `../../DIRECTOR-AFTER-REVIEW.md`: large, bright craft with trails (QUESTIONS.md, item 42), a lower camera while a part runs (item 43), a low cut among the people in every run (item 44), the rule board as a control desk with larger keys and a picture for each rule (item 45), the surprise card over the place where it happened (item 46), and the tries as a tab of the band (item 47). No word, step or rule was changed, and the four counts stayed within their limits.

1. **Is the level long enough?** Yes. A child plays a whole day in three parts, opens the rule desk at least twice, and runs parts again as often as they like; the play-through makes five or six decisions (`pictures/play/sheet.jpg`). The brief fixes the length of each part, and the low cuts add scenes without adding waiting.
2. **Does it need more activities or scenes?** No. The low cuts give each part a scene among the people: the market street in the morning (`pictures/play/03-morning-at-6-seconds.jpg`), the repair crew at the closed pad in the afternoon (`pictures/check/r5-cut-afternoon-1280x720.jpg`) and the dusk street by the hospital in the evening (`pictures/play-bad/20-evening-at-6-seconds.jpg`). More steps would be a change to the brief, which is not mine to make.
3. **Am I proud of it?** Yes, with the reservations listed under "What is still weak". The craft now read as a fleet in a big sky (`pictures/feel/08-close-call-white-ring-and-lean.jpg`), the rule board looks like a desk and not a form (`pictures/play/06-board.jpg`), and the last picture at dusk is grand (`pictures/play/20-end.jpg`). The evening's low cut, which misses the emergency drone, is the part I am least proud of.
4. **Am I impressed by the experience a child will have?** Yes, from the pictures. The day moves from bright morning to dusk, the child's rules visibly change what the thirty craft do (compare `pictures/play/04-morning-ends.jpg` with `08-calm-morning.jpg`), and the end puts the child's family in front of the town their rules ran. I have not seen it move at full speed or heard it, so this answer rests on slowed pictures and the code.

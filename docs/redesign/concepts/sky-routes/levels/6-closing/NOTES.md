# Sky Routes, level 6: Your Rule Book (the closing)

This folder holds the closing level of Sky Routes, built from `BRIEF.md` and `../../DIRECTION.md`. All its words are the brief's words, and they are labelled on the page as placeholders.

## How to run it

Serve `docs/redesign/` and open `concepts/sky-routes/levels/6-closing/index.html`. The level reads the record `skyroutes.v1` from the browser's storage, as the earlier levels write it. For testing, `?record=sample` uses the ready-made record of DIRECTION.md (with a sample path for the first flight, see QUESTIONS.md, point 1), and `?record=poor` uses a second record in which every choice is different. `?at=book`, `?at=who` and `?at=jobs` open a later step directly, and `?next=<words>` gives the last button the joined game's words when the level is shown inside a frame.

`node play.mjs` plays the brief's sample path and saves its pictures in `pictures/play/`; `node play.mjs --compare` saves the same screens for both records in `pictures/compare/`; `node play.mjs --frame` checks the last screen inside a frame; and `node play.mjs --at "name::query::ms"` saves single pictures in `pictures/check/`, with `--size 1280x680` or `--size 1024x768` for the other sizes. It uses port 8827 and the pre-installed Playwright Chromium with software WebGL. `node sentences.mjs` prints every sentence the level can make from the record.

## What was checked

The full sample path ran from start to end with no page error, and every picture was looked at. The contact sheet is `pictures/play/sheet.jpg`. Every script (`play.mjs`, `--feel`, `--compare`, `--frame` and the two other sizes) was run again, one after another, on 5 December 2026 after Part A of the upgrade had landed in the shared district and after the work of Part B, and every run ended with no page error. They were all run again on 6 December 2026, after the director's six decisions for round 3 and the independent review's five repairs (`QUESTIONS.md`, points 29 to 31), again one after another and again with no page error; every sheet named below is from that run.

The four counts were moveOn 3, decisions 5, longestWait 6 seconds and firstAction 0 seconds (the night screen needs no action before its button). The record written at the end was `{"whoDecides":["people","people","people","people","autopilot"],"done":true}`.

The two records were compared side by side in `pictures/compare/sheet.jpg`. With the sample record the town is orange, with three pads, five squares of red glass, two heights, the glowing line of the first flight and six rings. With the poor record the town is purple, with three other pads, no glass, one height, no line, and four rings, because there is no zone and no first flight to mark. The rule books differ in colour, in all nine lines and in both boards, and on the last screen the drone has the child's colour and stands on a pad only when the child put one on the Hill Top green.

Fit was checked at 1280 by 720, 1280 by 680 and 1024 by 768 for the night, both rule books, the cards and the last screen (`pictures/check/`, sheet `pictures/check/sizes-sheet.jpg`). The smallest text on show is 14 pixels everywhere, nothing is cut, and the rule book sits between the pills and the band at every size. The rule book's lines are 17 pixels at 1280 by 720 and in the poor book at every size, and 16.7 pixels in the sample book at 1280 by 680 and 1024 by 768, so never below the director's 16.

Inside a frame, the last button is the joined game's own ("Play again" does not show), the message `{skyRoutes: 'end', part: '6-closing'}` is sent when the drone has gone, and `{skyRoutes: 'next', part: '6-closing'}` is sent when the last button is pressed.

## What was not checked

The level was not played by a person, and nobody but the builder has looked at the pictures. It was not opened inside the real joined game, which does not exist yet, and it was not tested with records written by the real earlier levels, which are being built at the same time. Click-then-click placing of cards was written but not played by `play.mjs`, which drags. Sound was not listened to. The speed on a classroom computer was not measured; on this machine, with software WebGL, the page was ready in about 5 seconds.

## What is weak

- The Sky Tower's turning beam is kept at about a seventh of its strength in this level, but from the closer camera it still shows as a faint pale tube when it swings near the camera (`QUESTIONS.md`, point 28). The director may want it hidden in the high view.
- The hospital's lit windows show a speckled pattern in these pictures. That is the shared town's window look as the software renderer draws it; I did not change it.
- With the closer camera the rings sit nearer one another on the page. Rings that come closer than 62 pixels are pushed apart, and the sign "Your first flight" moves below its line or steps aside while an open sign lies over it, so nothing is covered; the price is that a ring can sit a little off the exact place it marks.
- The director's message says the gap sentence for 5 and 20 stays "drones' lengths" as the brief has it, but the brief says "drones' length", so I kept the brief's words (`QUESTIONS.md`, point 17).
- No sound has been heard by a person, including the new quiet landing sound.
- Three things from Part A of the upgrade are softened on this level's own screens only: the tower's turning beam is dimmed, and the pale cone over the family's pad and the Hill Top flagpole are taken out of the last picture (`QUESTIONS.md`, point 28).

## The checklist for Part B

Part B of `../../LOOK-AND-FEEL-UPGRADE.md` was applied in this folder after Part A of the upgrade had landed in the shared district. Every picture below is in `pictures/feel/` (sheet `pictures/feel/sheet.jpg`), and was made by `node play.mjs --feel`. Because the software renderer is slow, the page's own short animations (sparks, rings of dust, the book's cover and lines) are held at a chosen moment for the picture and then let go, the wave of light is held at two moments, and the glide to the hill is played once more at a sixteenth of its speed so that it can be caught half-way.

- [x] A camera move caught half-way shows a smooth path, and no step change is a cut: `22-glide-half-way.jpg` (the 2.5-second glide from the night town to the Hill Top green), and `12-book-closing.jpg` (the rule book closing as the cards cross-fade in).
- [x] A press on a thing in the town shows the swell and the ring of sparks: `06-ring-press-sparks.jpg` (a ring of the night town) and `25-drone-press-sparks.jpg` (the seed drone, with the family waving).
- [x] A drag shows the tilt, the shadow and the glowing places; a drop shows the dust ring; a wrong drop is caught springing back: `14-drag-over-box.jpg`, `16-drag-away-from-boxes.jpg`, `15-drop-dust.jpg`, `18b-card-4-lands-with-dust.jpg` and `17-wrong-drop-springs-back.jpg`.
- [ ] A close call is caught with the white ring and the camera's lean. This does not apply: the closing has no test and no close call.
- [x] A good result is caught with the wave of light crossing the town: `19-wave-of-light.jpg` and `20-wave-later.jpg`, when the fifth card is placed (`QUESTIONS.md`, point 23).
- [ ] Result rows are caught with the first row whole and the next arriving. This does not apply: the closing has no result rows. The rule book's lines writing themselves in one after another are the nearest thing (`10-book-lines-writing.jpg`).
- [x] A landing is caught with its dust ring and the pad's lights running. The far fleet's landings show a ring of dust and the pads' own running lights (`02-night.jpg`, `03-night-later.jpg`), and since round 3 each landing plays the kit's soft landing sound, quietly (`QUESTIONS.md`, point 24).
- [x] The level's first picture fades in from sky blue, and no picture of the play-through is white or blank: `01-first-picture-from-sky-blue.jpg`, and every picture in `pictures/play/sheet.jpg`.
- [x] Each of the level's moments of wonder is caught in one picture: (1) the night town turning under stars, with light on Heron Lake, `02-night.jpg` to `04-night-later.jpg` (the moon of the shared sky is in the south-east, behind this camera, `QUESTIONS.md`, point 22); (2) the rule book opening like a real book and its lines writing themselves in, `09-book-cover-opening.jpg`, `10-book-lines-writing.jpg` and `11-book-open.jpg`; (3) the seed drone's light becoming one more star, and the lights of Robot Farm coming on in answer, `27-drone-is-a-star.jpg` and `28-farm-lights-answer.jpg`.
- [x] The play script prints the same four counts as before the upgrade, within the brief's limits: moveOn 3, decisions 5, longestWait 6 seconds and firstAction 0 seconds, in both `node play.mjs` and `node play.mjs --feel`.
- [x] The notes say which sounds were heard by a person and which were not: see "Sounds" below.

## The proud test

The four questions of `../../PROUD-TEST.md`, judged against the owner's standard that the visuals and the game experience must be immersive, stunning, and the best of all games so far.

### The proud test, round 1

This round judged the level as it stood after Part A had landed and Part B had been applied, from the first full run after Part A.

1. Is the level long enough? Yes. The closing has four screens (the night town with six rings, the rule book, the five cards of "who decides", and the hill), which is what the brief asks for at the end of the hour (`pictures/play/sheet.jpg`).
2. Does it need more activities or scenes? No. Its steps are the brief's; adding one would be a design decision, and the closing should stay short after five levels of play.
3. Am I proud of my work? Not yet. Four things stood in the way. On the last screen the Hill Top green's new white flagpole stood three units in front of the camera and split the picture from top to bottom, and at first it was lit into a glaring white bar by the family's lamp (`pictures/check/test-hill.jpg` of that run, and `pictures/play/11-end.jpg` of the first run after Part A). The lights of Robot Farm that answer the seed drone were hidden behind the new woods of the land, so the third moment of wonder did not show. The sparks of a press did not appear in any picture (`06` and `25` of that run), so I could not show that B2.1 works. And the glide to the hill had not been caught half-way.
4. Am I impressed by the experience a child will have? Not yet, for the same reasons: the last screen is the child's farewell to the town, and it was spoilt by the flagpole and missing its answer.

What was repaired for round 2: the flagpole and its pennant are taken out of the last picture, and the family's lamp was moved away from it; the lamps at Robot Farm stand on taller posts and each has a soft glow when it comes on; the feel script keeps sparks on the page long enough for the slow renderer to save them; the glide is caught by playing it once more at a sixteenth of its speed; the tower's new beam is dimmed in this level, and the pad's pale cone is taken off the family. Every script was run again and every sheet renewed.

### The proud test, round 2

1. Is the level long enough? Yes, for the same reason as in round 1 (`pictures/play/sheet.jpg`).
2. Does it need more activities or scenes? No.
3. Am I proud of my work? Yes. The night town glows with the child's own line, pads, glass and thirty moving lights (`pictures/play/02-pad-ring-sign.jpg`); the rule book opens like a book and writes itself (`pictures/feel/09-book-cover-opening.jpg`, `10-book-lines-writing.jpg`, `11-book-open.jpg`); every card answers the hand with a tilt, a glow, a ring of dust or a spring back (`pictures/feel/14` to `18b`); the wave of light crosses the town when the last card settles (`pictures/feel/19-wave-of-light.jpg`); and the last screen is clean, with the family waving as the drone goes and the farm lighting up in answer (`pictures/feel/25-drone-press-sparks.jpg`, `pictures/feel/28-farm-lights-answer.jpg`).
4. Am I impressed by the experience a child will have? Not fully. The rule book, the cards and the hill are as good as I can make them within the brief. The night screen, which is the child's first sight of the town they have built, is still less immersive than it should be, because the brief's circling camera keeps the town small in a frame of dark land (`pictures/play/01-night.jpg`), and the red glass of the zones is the strongest colour in it. Both need the director's word (`QUESTIONS.md`, points 15 and 21); neither can be changed within the limits of the proud test, which allow no design decision of my own. A third round would therefore change nothing, and I stopped after this one.

What changed for round 3: the director settled both questions and four more, and an independent reviewer then listed five small repairs (`QUESTIONS.md`, points 15, 17, 21, 24, 28 to 31). The night camera now circles at a radius of 100 and a height of 64, so the town fills the width with the family's pad and the child's marks in view. The zones are the shared dim red outline with a faint glass, well below the paths and the fleet's lights. From the high camera each craft is drawn 1.6 times its size with a coloured light and a short glowing trail, and the seed star is twice its size, round, with a soft glow. A gap of 1 reads "1 drone's length". The rule book is wider, with the days beside the rules, so its lines are 17 pixels, and each line has a small picture. The far fleet's landings play the kit's soft landing sound, quietly. The boxes of "Who decides?" are lower, darker and see-through, and on the hill the parent and the grandmother look up in profile, with the camera a little closer.

### The proud test, round 3

1. Is the level long enough? Yes, for the same reason as before (`pictures/play/sheet.jpg`).
2. Does it need more activities or scenes? No.
3. Am I proud of my work? Yes. Everything named in round 2 still holds in the new pictures (`pictures/feel/sheet.jpg`), and the screens that were weakest are now among the strongest.
4. Am I impressed by the experience a child will have? Yes, honestly. The night screen now fills the picture with the child's own town: the glowing line of the first flight, the pads and the fleet's coloured lights are the brightest things in it, and the red of the zones has dropped back to a dim outline (`pictures/play/01-night.jpg`, `pictures/compare/sheet.jpg`). The rule book reads easily at 17 pixels, with a picture beside each rule (`pictures/play/04-rule-book.jpg`), and the poor record's book says "1 drone's length" (`pictures/play/12-poor-rule-book.jpg`). The boxes of "Who decides?" no longer hide the town (`pictures/play/08-all-five-placed.jpg`). On the hill the family look up at the sky with their faces seen, and the seed drone becomes a round soft star (`pictures/play/09-hill.jpg`, `pictures/feel/27-drone-is-a-star.jpg`). What I cannot judge from pictures is sound and smooth movement, which a person still has to play.

### Repairs after the review of the played game

A reviewer who played the joined game with the mouse found two faults in the closing (`../../REVIEW-played.md`, faults 5 and 19), and both were repaired without changing the design (`QUESTIONS.md`, point 32). The rings now stay still under the pointer, because the circling camera slows to a stop while the pointer is near a ring. The job words are larger. When the first day and the last day have the same numbers, the book shows one board and says so in a sentence. The pictures are on `pictures/check/r4-sheet.jpg`.

## Sounds

No sound in this level has been heard by a person. The sounds are made in the browser and no picture can test them. They are: the shared town's night ambience (`ambience(20)`, after the child's first press), one soft hum that follows the nearest craft, the kit's soft landing sound, quietly and at most once in 0.9 seconds, when a craft of the far fleet lands, the kit's note on each press, a soft knock and the note on each card that lands, a lower softer note when a card springs back, a soft paper sound when the rule book opens and closes and a fainter one as each of its lines writes itself in, the kit's chime with the wave of light, the seed drone's hum fading as it goes, the kit's closing jingle, and one soft high note when the last light at Robot Farm comes on.

## Decisions the brief did not cover

These are all written out in `QUESTIONS.md`. In short: a sample path for the first flight was added to the sample record; the poor record's colour, licence and days were chosen; painted squares are rebuilt from `fleet.rules` when needed; "the meadow" is lowercased inside a sentence; where the rings go and how they are drawn; the heights of taxis 27 and 28; the clouds are hidden; on the last screen the craft are drawn at size 1, the drones that would land on the family are left out, one tree is hidden and the line of the first flight is hidden; who stands where in the family and where the drone stands; how the far barns and windmill look; the pictures beside the four counts and the drone badge; when the message "end" is sent; how the rule book is sized and Florence's box widened; `--compare` and `--frame` instead of `--again`; and the night look of the faint glass.

## The Mission Debrief and Florence's three questions (7 December 2026)

This was added from `docs/redesign/DEBRIEF-AND-QUIZ.md` (section 2 and the Sky Routes part of section 4). Every word of it is a placeholder from that plan.

- **The order of the closing is now** the town at night, "Who decides?", the rule book as the Mission Debrief, Florence's three questions, and the jobs with the drone sent on. "Who decides?" itself is unchanged.
- **The debrief** is drawn in `mission-debrief.js` and `mission-debrief.css`, on the shared code in `../../../debrief/` (which was not changed). It is the rule book page with a plain line "Mission Debrief" above its fleet-coloured title, a cover that swings open, a ribbon and a stitched spine. Under "What happened" are the two day boards, under "The important trade-off" are the two cards made from `way` with "but" between them, and under "What you did" are the nine rules, which have no yellow and cannot be clicked. The boards and the two cards are evidence cards. The page picks the largest words that fit: the three headings side by side, or the first two at the left with the rules at the right, or the rules across the foot in two columns. The question for the class stays in Florence's band.
- **The three questions** use the shared `question()`. Their rewards and movements are those of the plan: three drones of the child's colour loop once over the page; the red glass of the child's zones glows once in the town; the two drones on the child's slip move apart to the child's gap; the stray taxi is guided back on to its path.
- **The record** gains `quiz`, the answer clicked first for each question or `'skipped'`. No other level had to record anything new.
- **Addresses for checking:** `?at=debrief` (or `?at=book`), `?at=q1`, `?at=q2`, `?at=q3`, and `?record=none` beside `sample` and `poor`.

Where the plan could not be followed word for word:

- The night's button "Open my rule book" now leads to "Who decides?", so it says "Next", and Florence's line "Then open your rule book." was left out of the night's words.
- The plan's sizes ask for the three headings side by side. At 1280 by 720 inside the game the page cannot hold them that way with the sentences at 16 pixels, so the page chooses the layout that fits (see above). At 1024 by 768 and 1920 by 1080 they stand side by side.
- A rule from a level that was not played is written as "You did not play {level} this time.", once for each such level, so that the rule book never shows a rule the child did not make.
- When Sky Rules was not played, the second question's own slip uses the ready-made gap of 5, and Florence leaves out "That is your own rule."
- The plan puts the word "but" between the two trade-off cards and also starts the second card's sentence with "but". Both are kept as written, so "but" is read twice.
- "Skip the questions" stands at the left of the buttons, to the right of Florence's words, as in Eco Town, not at the far left of the band.

The level's own older script `play.mjs` still follows the old order and was not updated; the new checks are in `../../game/debrief-play.mjs`.

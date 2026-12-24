# Mars Mayor: the proud test of the joined game, and the plan for the builder

Written on 24 December 2026 by a design agent that did not design or build this game. It was judged from pictures only: the two whole plays (`pictures/play-straight-1280x720-20261224T014045` and `play-straight-1366x768-20261224T022533`), the contact sheet of every part at 1366 by 768, and about thirty pictures opened at full size. Movement, sound and music were not judged. No game file was changed and nothing was rendered.

The builder carries this plan out as written and makes no design decisions. Where a figure does not hold in a test picture, the builder changes it by the smallest amount that works and writes the change in `NOTES.md`. No sentence for a child is written by the builder: every new or changed sentence is in "Words needed" at the end, and its place shows its id in square brackets until the writer has written it.

## The four answers

**1. Is it long enough? Yes.** The straight play has 209 pictures across nine parts, and every one of the five mini-games has a second thing to try (a second card order, two more crises, a second gap in the tram rule, the tram morning, a second day). It fills its hour. Nothing should be added for length. City Crisis and Build an accountable Abacus are the two parts most likely to run over their minutes, because both ask for a lot of reading.

**2. Does it need more activities or scenes? No more activities, but two scenes must be made again.** The six kinds of play are truly different from one another: sorting against a clock, placing blocks and running days, listening in a crowd, tracing an order back, setting a machine, and watching a day. That is the strongest thing about the game. What is missing is not play but an ending: the last picture of the final challenge, the postcard and the look at Earth are the three weakest pictures in the game, and they are the three that a child takes away from the last of eighteen games.

**3. Am I proud of it? Not yet.** I would be proud of the opening, Mayor for a Day, City Crisis, Resident Revolt and the Mission Debrief today. I am not proud of the last ten minutes. The look-ahead films of level 5 are so dark that faces cannot be read. The square in levels 4, 5, 6 and on the postcard is buried under sixteen sign plates. The moment when the rebuilt Abacus is switched on, which is the turning point of the story, happens behind a dark screen and is then shown with Abacus about 90 pixels tall. The final picture shows Earth as a small star that is harder to find than the fairy lights round it, while everybody looks at the camera and not at the sky.

**4. Am I impressed by the experience? By most of it, yes.** A child who files a card and then sees Dr Mei with her hands up in the clinic because the water went off at 10:00 has understood the idea of the hour in ten seconds, and the game does that kind of thing again and again. The count strip that turns over, the stop boards side by side, the numbered slips that lead back to one rule card and the five pictures of the final day are all impressive. I am not impressed by the ending, and a game that is the last of eighteen is remembered by its ending.

## The faults, most important first

### 1. The last picture: Earth cannot be found, and nobody looks at it (`levels/8-closing/scene.js`, `city/sky.js`, `city/evening.js`)

Seen in `208-closing-earth.jpg`. Earth is a white point with a thin cross about 30 pixels across at 44 per cent across and 34 per cent down. Twenty fairy lights of the same size and a warmer brightness lie round it. Noor, Tomas, Dalia and Arlo face the camera. Florence says that the point is "low in the sky", and it is in the upper middle.

Change, for the step that the play calls "the sky darkens" and for the last step:

- **The camera.** Keep the terrace and the people where they are. Turn every person and Abacus's eye-strip to face the point where Earth stands, so that the camera sees each face in three-quarter view from behind and to the left (heads turned 110 to 130 degrees from the camera, never a full back). Noor lifts one arm and points at Earth. Arlo holds his ball still under his arm.
- **Earth.** Place it at 62 per cent across and 30 per cent down the picture, clear of every rib of the dome by at least 40 pixels on all sides (move it along the horizon until this holds at both sizes, and write the place in `NOTES.md`). Draw it as a round disc 14 pixels across at 1366 by 768 (13 at 1280 by 720), colour `#9fd0ff`, with a soft halo 64 pixels across at 35 per cent opacity and no cross-shaped flare. Beside it, 10 pixels to the right and 4 pixels up, draw the Moon as a disc 4 pixels across, colour `#dfe6f2`. Earth fades in over 3 seconds and then breathes between 85 and 100 per cent brightness about once every 4 seconds. Nothing else in the sky breathes.
- **The fairy lights.** In these two steps only, bring the fairy lights down to 35 per cent of their brightness and make their colour `#cfd6e8`, so that Earth is the brightest and warmest-looking point in the upper half of the picture. No fairy light may lie within 120 pixels of Earth; hide any that does.
- **The city below.** The lower third of the picture, between the people and beyond the rail, must show lit windows and lamps of the city (`city/evening.js`). At least twelve warm white lights (`#ffe9cf`) must be countable in the picture at 1366 by 768. The child's flag on the flagpole must be in the picture, lit from below, at the left or right edge of the upper half, at least 60 pixels wide.
- **The sky.** Add a look `LOOKS.earthrise` in `city/sky.js` and use it here in place of `night`: `sky: ['#0d1638', '#22366e', '#4a66a4']`, `hemi: ['#8fa2dc', '#4a3c50', 1.45]`, `sun: ['#a9bcf2', 1.2, [-0.5, 0.62, 0.62]]`, `stars: 1`, `lamps: 1.6`, `earth: 1`. The horizon stays a clear blue, because a sunset on Mars is blue and the picture should still say so.
- **The words.** Florence's sentence is changed (W-E1), and one more sentence follows it on a second press before "Finish" (W-E2). The last button keeps the word "Finish".

Proof: one picture of the last step at each size, in which a person who has not been told where Earth is can point to it within two seconds.

### 2. The postcard picture is a dark back and a wall of signs (`levels/8-closing/scene.js`, the function `postcard`)

Seen in `204-closing-postcard.jpg`. A resident's dark back fills the left middle of the picture, the fountain is hidden by sign plates, the sky is black and not a blue sunset, and no tram can be seen. This is the one picture the child keeps.

Change the picture that `postcard()` draws:

- Use the look `sunset` (not `night`), with `hemi` power raised to 1.6 for this picture only.
- The camera stands 1.3 metres above the paving, 11 metres south of the fountain and 2 metres east of the line from the fountain to the Town Hall door, and looks at a point 3 metres above the fountain's rim. The Town Hall door, the name over it and the flag on the roof must all be inside the picture; widen the view (not the distance) until they are.
- All sixteen sign plates of Mayor for a Day are out of sight in this picture (fault 3).
- The fountain runs. A tram stands at the Square stop with its windows lit. The bunting of Resident Revolt and the bell by the door are shown if the record has them.
- Six residents, all facing the camera or in profile, none nearer the camera than 5 metres and none in the middle third of the picture's width: Dalia with the baby and Arlo at the left, Tomas and Jo at the right, and two folk on the Town Hall steps. Two hens are near the fountain. Nobody has their back to the camera.
- Every lamp of the square is lit, with a pool of warm light on the paving 3 metres across under each.

Also on the reveal page (`204` and `205`): the paper is 520 pixels tall and its lower 100 pixels are empty. Make the postcard 660 pixels wide (it is about 600) and centre the postcard and its name in the height of the paper.

### 3. Sixteen sign plates bury the square (`levels/shared/clear.js`, and levels 4, 5, 6 and 8)

Seen in `099-rule-square.jpg`, `120-rule-result-12-1.jpg` and the postcard. The eight posts with two plates each stand in a ring round the fountain. In level 4 the child is asked to click anything that looks odd, and the oddest thing in the picture is the dry fountain, which stands behind the plates. The builder's rule (hide the signs in front of the people, keep those behind) leaves a wall of plates behind every face in levels 5 and 6.

Decision: **in a close scene of the square no sign plate of Mayor for a Day is shown at all.** They are shown where the square is seen from far enough for them to be small: the city map, the closing picture of Mayor for a Day, the glides between scenes, and any picture whose camera is more than 30 metres from its subject.

- In `clear.js`, change `clearSigns(C, V)` so that it sets every child of `C.sortG` to visible only when the distance from `V.eye` to `V.at` is more than 30 metres. Delete the test that keeps the signs behind the people.
- Call it in level 4 (`levels/4-goes-too-far/scene.js`) after every camera of the square and of both mornings, in the films of level 5, in the five scenes of level 6, and in the closing's postcard. Levels 5 and 6 call it already.
- In level 4, put the board with the litres of water back where the brief places it, since it no longer has to stand above the signs.
- So that the mark of Mayor for a Day is still seen close up, keep one thing: the small enamel sign on the real thing a scene is about, when the scene is about one of the eight jobs (for example the sign on the outer door in the fourth scene of the final day). If the city cannot place a sign there without new work, leave it out and say so in `NOTES.md`.

Proof: `rule-square`, `rule-result`, one film of level 5 in the square, `day-e5` and the postcard, each at 1366 by 768.

### 4. The dark pictures (`city/sky.js`, level 5, level 6, level 7)

**Level 5's films at night** (`135`, `136`, sheet pictures 11 and 12). Leila is a dark shape under a rail and Tomas's face cannot be read. Faces carry the meaning of every look ahead.

- Add `LOOKS.nightNear` in `city/sky.js`: the look `night` with `hemi: ['#9fb0e6', '#5a4a5c', 1.9]`, `sun: ['#c8d4ff', 1.6, [-0.5, 0.62, 0.62]]`, `fog: 0.0030`, `lamps: 2.0`. Use it in level 5's films and in the night scene of level 6's second day (`166-day-film-e1B.jpg`) in place of `night`.
- In every such film one warm lamp (`#ffe2c4`, a point light of strength 2.2 and reach 9 metres) stands 2 metres to the camera's side of the person the film is about and 2.4 metres up, so that the face is lit. The mean brightness of the person's face in the picture must be at least 110 of 255; the builder measures it in the test picture.
- In the first film of the limits bay the camera must not look out from under the rail: lift it to 1.5 metres and move it until no beam crosses the top third of the picture.
- The four chips at the foot of a film (`.chips`) are read against this dark picture and are fine; keep them.

**The evening of My Mars City** (`188-creative-evening.jpg`). The ground is nearly black and the pieces are grey, so the child's own city looks worse in the evening than at noon, which punishes a free choice.

- In `levels/7-my-mars-city/settlement.js`, use the look `evening` with `hemi` power 1.7 and the ground's colour not darker than `#5a4650` in the picture.
- Every home, public place and tram stop gets a pool of warm light on the ground (`#ffdcb4`, 4 metres across, 45 per cent opacity) when its lamps are on, and every window is lit `#ffe9cf`. When the child's rule says the lamps are off at night, the windows stay lit and only the pools go.
- The sky keeps its blue band at the horizon.

**The last picture of the final challenge** (`165-day-kept.jpg`). Florence says the city is lit for the evening, and the picture is cold grey-blue with blank white windows and no lamp glowing.

- Use the look `sunset` with `lamps: 2.0`. Windows of the Town Hall are `#ffe2bd`. The two lamps in the picture each have a glow 90 pixels across and a pool on the paving.
- Move the camera 3 metres nearer and 0.4 metres lower, so that the tallest person is at least 300 pixels tall at 1366 by 768.
- Abacus stands in the open to the right of the door, not behind Arlo, and is at least 150 pixels tall. The rule book's plaque on the wall beside the door is at least 90 pixels wide and is lit by its own small lamp.
- Jo, Tomas, Arlo and Dalia wave. The child's flag is in the picture.

### 5. Switching the rebuilt Abacus on happens behind a dark screen (`levels/5-build-2-0/level.js`, the function `turnOn`)

Seen in `150-charter-cap-on.jpg` and `151-charter-switched-on.jpg`. At the press of "Switch Abacus on" the screen goes dark, the discovery slip and Florence's sentence about the bell stand over nothing, and the next picture shows Abacus about 90 pixels tall on the steps behind five runners. The repainting of the cap in the flag's colour, which the direction gives as the mark of this level, is never seen.

Change:

- No dark screen at this press. The picture stays on the gallery, and the camera moves in 1.2 seconds to a close view of Abacus in which the drum is at least 380 pixels tall and Noor's face is in the picture at the left.
- The cap is repainted in the flag's colour in view, as a band that sweeps round the cap in 1.5 seconds; the eye-strip then brightens, and the beads run once along their wires. Only then does the discovery slip rise.
- Florence's sentence during this step is W-S1 and not the sentence of the last look ahead.
- Then the cut to the steps, as now, but with the camera 4 metres nearer, so that Abacus is at least 200 pixels tall, and with one bell only at the door (fault 9).

### 6. A dark screen is in the picture at five moments, with Florence's sentence standing under it

The fade (`.fade` in `levels/shared/level.css`, colour `#2a2230`) was caught fully dark in `043-sort-slip`, `132-charter-film-goals-people-1`, `150-charter-cap-on`, and in the other run in `104-rule-glide-1` and `145-charter-film-asking-2`. Each time Florence's result sentence, and twice a discovery slip, is already on the screen. A child reads a sentence about something that cannot be seen. How long the dark lasts could not be judged from pictures.

Change, in `levels/shared/step.js` and wherever a level sets the fade itself:

- The fade never stays above 50 per cent opacity for longer than 0.35 seconds of real time. If the next scene is not drawn by then, the old picture is held and the fade waits.
- Florence's sentence and any discovery slip that belong to the new scene are put up only after the fade's opacity is back under 10 per cent.
- The fade's colour becomes `#3a2f3c` at most 85 per cent opacity, so that the outline of the picture behind it is always seen.
- The play scripts take the pictures named above after the fade has gone, so that the sheet shows what the child sees.

### 7. Florence's sentence is one look ahead behind in level 5 (`levels/5-build-2-0/level.js`, the function `trial`)

In `135` and `136` the film of the limits bay runs while the band still says the result of the bay before it ("Every neighbourhood got heat..."). In sheet picture 17 the film of the data bay runs under the sentence about the plate for messages. A child reads one thing and sees another.

Change: when a look ahead starts, the band shows W-L1 (one sentence that says a look ahead is running and names nothing about its result) until the film's own result sentence is ready. The earlier result is not shown again.

### 8. City Crisis: "0 of 50" when homes take turns (`levels/2-city-crisis/level.js`, the count strip)

Decision: **homes that take turns are counted.** A child who has just made the fairest plan must not be shown a nought.

- The large figure on the strip counts every home that has light on that evening for any part of it: homes with a block of their own and homes on a turn post. With all four neighbourhoods on the two turn posts it reads "50 of 50".
- Under the label a second, smaller line (W-C1, 15 pixels) says how many of those homes take turns, as a count of real things. It is shown only when at least one home takes turns.
- The model's measures are not changed. `city/storm-model.js` is not changed; the count is worked out in the level from `D.hoods`.
- The same holds for the water shortage ("homes with full taps" stays a count of homes with their own wagon, with the second line for half water) and for the power failure.

Two smaller points in this level:

- **The lamps of the measure board** (`city/measures.js`). A lit lamp is a pale ring and an unlit lamp is a grey disc, so "8 of 10" looks like two lamps on. Make a lit lamp a filled disc `#1f8a84` with a pale ring, and an unlit lamp an empty ring `#b9b2a6` with no fill. This also changes the board in level 6.
- **The first evening of Noor's and Dalia's plans** (N2 of `NEW-WORDS.md`): the two sentences are in "Words needed" as W-C2 and W-C3.

### 9. Three bells at one door

In `151-charter-switched-on.jpg` two large bells hang beside the Town Hall door and a third small one is beside Abacus. Level 4's bell and level 5's bell are the same bell in the story. Show one bell by the door when either record has it (`city/earned.js`); level 5 adds the bells in the neighbourhoods only. The small bell on Abacus's own panel stays, because it is a setting.

### 10. Level 4's opening square, after the signs are gone

With fault 3 carried out the square holds six numbered slips, six yellow rings, the board of litres, the clock and the name. That is the right amount. Two more changes:

- The yellow ring of the fountain lies on the fountain's rim and must be whole in the picture; move slip 6 and its runner 1.5 metres to the left so that neither covers the dry bowl.
- In the side-by-side result (`120`) the left picture carries a cluster of small icons and crosses above the door at 55 to 68 per cent across and 16 to 30 per cent down that cannot be read. If it is the board of the first morning, draw it at the size of the board in the right picture; if it is anything else, remove it.

### 11. The closing: Noor's face is cut in half by the clipboard

In `193-closing-board.jpg` and `196-closing-q1.jpg` the board covers Noor from the middle of her face, so one eye looks out from behind it. Either all of a face or none of it.

- Move the clipboard and the question sheet 70 pixels to the right at 1366 by 768 (65 at 1280 by 720), and move Noor 0.5 metres to the camera's left, so that her whole head is clear of the board at the left with at least 12 pixels to spare. If the board then touches the right edge's 2 per cent margin, make it 40 pixels narrower instead of moving it further.
- The three cards of the debrief keep their yellow edge and magnifier, because they can be opened.

### 12. The third answer of question 1 is not a real choice

In `196-closing-q1.jpg` the answers are the same goal with limits and a person to ask, a smaller goal, and no goal at all so that people do every job. The owner's rule (10 December 2026) is that the answers are a real decision and never one sensible answer and two silly ones. The third is silly. It is replaced by W-Q1 in "Words needed". The other two stay.

### 13. The name plate in My Mars City reads "768"

In `184` to `189` the plate under the flag in the child's settlement reads "768". The play had given no name to the settlement. The plate must show the name the child gave the settlement, or, until one is given, the name of the city from the record (`flag.name`). It never shows a number. The builder finds where `n` comes from in `levels/7-my-mars-city/settlement.js` and repairs it.

### 14. My Mars City has two undo buttons and unnamed round buttons

The band has "Undo" and the picture has a round undo and a round redo. Remove the round undo from the picture and keep the round redo beside the band's "Undo" as a small still button with W-M1. The three round buttons for the time of day and the two for nearer and further each show their spoken label as plain white words with a dark edge above them while the pointer is on them (they have labels already; no new words).

### 15. The city map: signboards far from their places and lines that cross

In `049-map-before-storm.jpg` seven boards stand round the Great Dome on long lines, and eight pairs of lines cross (the city's question 16). It is readable, because only one board has the turning outline, so this is last among the faults that matter. Change the centres so that no two lines cross: put the boards in the same order round the dome as their rings lie, clockwise from the north (Sunset on the roof, Build an accountable Abacus, The Town Hall steps, Resident Revolt, Abacus Goes Too Far, Mayor for a Day, Build Abacus 2.0), keep each at least 150 pixels from the dome's edge and 24 pixels from its neighbours, and prove it with `node shot.mjs --all --both`.

## What the builder left open, decided

**The signs in close scenes of the square (levels 5 and 6).** None is shown; see fault 3.

**Level 1: the outline on "See another way" for every result with a cross.** Yes. When a result card holds a cross, whether the child filed the card or the clock ran out, the turning outline goes to "See another way" until it has been pressed once for that card, and then returns to the story button. A result with a dash and no cross leaves the outline on the story button. This is not advice about a tray: it points at the evidence, and it makes level 1 agree with rule 11 of the later levels.

**Level 6: "Keep this day" while an earlier failed day is on show.** The button goes. While the pictures of an earlier day are on show the band's right-hand button carries W-D1 (it returns to the newest day), and "Keep this day" stands only when the newest day is on show. A day that was lost can never be kept by a slip of the hand.

**City Crisis: "0 of 50".** Homes that take turns are counted; see fault 8.

**Level 5's power-cut film and the evening of My Mars City.** Both are too dark; see fault 4.

**Level 4's opening square.** Too crowded as built; see faults 3 and 10.

**The joined game's questions.**
1. The button that leaves the tram ride gets its word (W-N1).
2. The postcard carries the name the child gave the city. That is right and stays.
3. The names of the first signboard and of the closing stay.
4. The music as chosen stays.

**The opening.** The clicked names of the flag discs stay as spoken labels only.

**Mayor for a Day.** Points 1 to 13 were answered in `ANSWERS.md` and stay. The notice in the film of card 6 that was moved to the left is accepted from the sheet (picture 20 of the level's sheet): no post stands before a face.

**City Crisis.**
1. A click on a plate with a block lifts the block and, on a day of a run, opens the close look. Stays.
2. The wide day wheel of four fields stays.
3. The last stop that is reached by itself stays.
4. The first evening's sentences: W-C2 and W-C3.
5. W71 as the story button of the other two crises stays.
6. The runner holding the strip is not needed.
7. A discovery slip must not cover the string of earlier plans: move the string's left edge to 46 per cent across (it starts at about 38), since the slip ends at 36 per cent.
8. A block moved on sol 2 counts for that night. Stays.
9. See fault 8.

**Resident Revolt.**
1. Nothing turns after a result without three ticks. Stays: both gaps are open and the choice between keeping and changing is the child's.
2. The stops standing a little higher on the board stay.
3. Dr Mei's stop with the picture of the clinic stays.
4. The rings that lie over lowered signs after a result: lower each ring by 26 pixels so that it lies on the paving at the person's feet and not over the sign.
5. The band of two needs something in its hands: give each a simple horn of three blocks in a brass colour (`#c89a4a`, never the button yellow), held to the mouth. If the shared people cannot hold a thing, stand the two horns on stands in front of them.
6. The tram's marker covering a stop's picture while it stands there is accepted.

**Abacus Goes Too Far.**
1 to 8 stay as built. The rule card in the result may keep its outline when the result holds a cross or a dash.
The board with the 300 litres goes back to the brief's place (fault 3).
The hens' small picture: draw a hen (a round body, a comb and a beak, in the style of `city/emblems.js`) and use it in place of the home.

**Build Abacus 2.0.** The seconds of each look ahead, the places of the chips and the two sentences one after the other stay.

**The final challenge.**
1 to 7 stay as built. "Keep this day" is decided above.

**My Mars City.**
1. The signpost that opens into five arms stays.
2. A piece faces the view it was put down in. Stays.
3 to 8 stay.

**The closing.**
1. The postcard's name is the city's name. Stays.
2. The clipboard has no sentence of its own: W161 stays while it is open.
3. "Turn the page" stays; it is in the direction's list of shared words.
4. The evidence and answers of the third question stay.
5. The two hints stay.
6. Earth's place: see fault 1; it no longer needs to stand over the solar field.

**The city.** Points 15 to 19 are accepted as built, except point 16 (the crossing lines), which is fault 15.

## What was not checked

- Movement, timing, sound and music.
- The 1280 by 720 whole play was read from its sheet only; no picture of it was opened at full size.
- The careless route and the route back into levels from the map were not looked at.
- The second and third days of the final challenge and the two other crises of City Crisis were read from the level sheets only.
- Whether the Part 2 record's time plan holds for a child of 8.

## Words needed

The writer writes every sentence below. Each keeps Florence reliable: she reports and never advises. Lengths are the most characters allowed, with spaces.

**W-E1.** The closing, the last step, Florence's band, in place of "That bright point low in the sky is Earth." It must say that the blue point Noor is pointing at is Earth, and it must not say "low", because the point is not low. One sentence, at most 80 characters.

**W-E2.** The closing, the last step, Florence's band, shown after one press of "Next" and before "Finish". It must say that the child ran a city on Mars by choosing good rules for its machine and by listening to its people, and that the city is theirs to come back to. It must not mention any other game, a badge for all the games, or Earth again. At most two sentences and 150 characters.

**W-S1.** Build an accountable Abacus, the moment the cap is repainted, Florence's band. It must say that Abacus now wears the colour of the child's flag and will follow the child's rule book. One sentence, at most 90 characters.

**W-L1.** Build an accountable Abacus, Florence's band while any look ahead is running. It must say that this is a look ahead at what Abacus would do with this part of the rule book, and nothing about the result. One sentence, at most 90 characters.

**W-C1.** City Crisis, the count strip, the second and smaller line under the label. A family of three, each with a number in it: how many of the homes take turns with their lights (the dust storm and the power failure), and how many of the homes have half water (the water shortage). Each is a count of real things, for example the shape "25 of them take turns". At most 40 characters each.

**W-C2.** City Crisis, the first evening, Florence's band when Noor's plan is laid out (N2 of `NEW-WORDS.md`). It must say that this is Noor's plan and what it lights, as a count of real things, and nothing about whether it is good. It ends by saying that Abacus and Dalia have plans too, as W61 does. At most two sentences and 150 characters. The same is needed for the water shortage and the power failure if W209 and W210 do not already name whose plan is laid out; the writer says which.

**W-C3.** The same for Dalia's plan. At most two sentences and 150 characters.

**W-D1.** The final challenge, the story button at the right of the band while an earlier day is on show. It must say that it goes back to the newest day. At most 24 characters, on two lines if needed.

**W-Q1.** The closing, question 1, the third answer, in place of "No goal at all, so that people do every job." It must be a choice a thoughtful child of ten might make and that the two mornings on the sheet speak against: to drop the goal of saving water and let Abacus use water as before. It must not be silly and must be about as long as the other two answers. At most 60 characters. The hint and Florence's sentence after this answer are changed to match (two sentences, each at most 120 characters): they point to the 1,170 of 1,400 litres on the second morning, which shows that water was still saved with the limits on.

**W-M1.** My Mars City, the small still button beside "Undo" in the band that puts back what was undone. At most 12 characters.

**W-N1.** The opening, the small still button that leaves the tram ride, shown only to a child who has seen the ride before (N1 of `NEW-WORDS.md`). At most 20 characters.

**W-N3.** The final challenge, Florence's band when the day hands a sheet to the mayor (N3 of `NEW-WORDS.md`): one sentence for each of three sheets, the six slips at dawn, the three families and the two orders for the doors. Each says what the mayor has to decide there and gives no advice. At most 110 characters each.

## Round 2

Written on 24 December 2026 by the same design agent, after the builders carried out the plan above. It was judged from the sheet of the whole play at 1280 by 720 made after the last change of code (`pictures/play-straight-1280x720-20261224T124006`) and from eight of its pictures opened at full size: the cap being repainted, a night look ahead of level 5, the opening square of level 4, the last picture of the final challenge, the evening of My Mars City, the debrief board, the postcard and the last picture with Earth. The plays at 1366 by 768 and back from the map were not opened again; the builder's notes say they had no faults. Movement, sound and glow were not judged. This is the last round, so it holds only what still stands between the game and a yes.

### The four answers again

1. **Is it long enough? Yes.** Nothing has changed here.
2. **Does it need more activities or scenes? No.** The ending now has its scenes: the cap is repainted in view, the city is lit at the Town Hall door, and the last picture is a real last picture.
3. **Am I proud of it? Yes, once the three repairs below are made.** One of them is not a matter of taste: Florence says something untrue in My Mars City, and that may not go to children.
4. **Am I impressed by the experience? Yes.** The last picture now does what the last picture of eighteen games should do: five backs turned to a blue point in the sky, with Noor's arm showing where to look.

### The round 1 faults: does each pass condition hold?

1. **The last picture with Earth: yes.** Earth is a pale blue disc with a halo in clear sky, nobody faces the camera, Noor points, the fairy lights are dim and pale, and the two new sentences are in place. One small thing is left (repair C below).
2. **The postcard: yes.** No back to the camera, the fountain runs, the tram's windows are lit, the flag flies and the sign plates are gone. The sky is still nearer night than blue sunset; it is accepted.
3. **The sign plates: yes.** Level 4's square is clear and the dry fountain can be seen.
4. **The dark pictures: yes.** Tomas's face can be read in the night look ahead, the Town Hall door is warm and close with Abacus in the open, and the evening of My Mars City shows its ground and its pieces.
5. **Switching Abacus on: yes.** The cap is repainted close up beside Noor, with Florence's new sentence.
6. **The dark screen: accepted.** The builder reports two pictures at 1366 by 768 in which the veil was still up on this slow machine. The sentences now wait for the veil, which was the harm. Nothing more is asked.
7. **Florence's sentence during a look ahead: yes.** The band says that a look ahead is running.
8. **"0 of 50": taken from the builder's notes as done; not opened.**
9. **Three bells: yes.** One bell hangs at the door in the final picture, with Abacus's own small bell on its panel.
10. **Level 4's square: yes.**
11. **Noor's face behind the clipboard: yes.** Her whole face is clear of the board.
12. **The third answer of question 1: taken from the notes as done; not opened.**
13. **The name plate reading "768": yes.** It reads the city's name.
14. **Two undo buttons: withdrawn.** I was wrong in round 1: the two round buttons with bent arrows turn the view, and there is no redo. See repair B.
15. **The city map's lines: taken from the notes as done; not opened.**

### What remains, with the exact change

**Repair A. Florence says the lamps are on when the child's rule has switched them off (`levels/7-my-mars-city/level.js` and `settlement.js`).** This must be repaired before any release, because Florence is never wrong.

- When the child chooses "Evening" and the rule on the signpost says that the lamps are off at night, Florence says the writer's existing sentence for lamps off, and never the sentence about the wind and the batteries keeping the lamps on.
- The same test is made the other way: when the child changes the lamps rule while it is evening, Florence's sentence in the band changes at once to match what the picture shows.
- If the settlement has too little power in the evening and some lamps are dim, Florence says the existing sentence for that case and not either of the other two.
- Pass condition: three pictures of the evening, one with the rule on, one with the rule off, and one changed from on to off while it is evening. In each, the sentence in the band is true of the picture.

**Repair B. The two view-turning buttons look like undo and redo (`levels/7-my-mars-city/level.js`).**

- Replace the bent arrow on each with a drawing of a small flat square seen from above with one curved arrow round it, pointing left on the first button and right on the second. The arrow goes more than half-way round the square, so that it reads as turning and not as going back.
- Each of the four round buttons (turn left, turn right, nearer, further) gets a spoken label and, while the pointer is on it, the same label as white words with a dark edge above the button, as "Evening" has now. The words are W-R1 to W-R4.
- No "Do it again" button is made, and W-M1 is not used.
- Pass condition: one picture of the row with the pointer on each of the four buttons in turn, and no button in My Mars City carries a bent arrow except none at all (the band's "Undo" is a word).

**Repair C. The flag in the last picture (`levels/8-closing/scene.js`).** In `210-closing-earth-2.jpg` the flag fills the top left quarter, is cut by two edges, lies behind Noor's head and has the map button on it.

- In the two last steps only, draw the flag at most 200 pixels wide at 1280 by 720 (214 at 1366 by 768), whole inside the picture, with its left edge at least 96 pixels from the left edge and its top at least 24 pixels from the top, and with no head, arm or rib in front of it. If the flagpole cannot give that from this camera, move the pole for these two steps to the terrace's left rail.
- Nothing else in the picture changes: Earth, the people and the lights stay exactly as they are.
- Pass condition: one picture of the last step at each size.

### Decisions on what was not done and what was raised

- **"Do it again" has no button.** Right. It is withdrawn; see repair B.
- **Four round buttons without labels.** They get them; see repair B.
- **No enamel signs in close scenes.** Accepted, as the plan allowed. The signs are seen on the city map and at the end of Mayor for a Day.
- **Florence's sentence with the lamps rule off.** Repair A. It is the one change that must not be left.
- **Noor's hair cut by the left edge at 1280 by 720.** Accepted. Her face is whole, and a head at the edge of a close picture is ordinary framing.
- **The veil caught in two pictures at 1366 by 768.** Accepted; see fault 6.

### Words needed, round 2

The writer writes each. Lengths are the most characters allowed, with spaces.

- **W-R1.** My Mars City, the round button that turns the view to the left: its spoken label and the words shown above it under the pointer. It must say that it turns the view to the left. At most 16 characters.
- **W-R2.** The same for the button that turns the view to the right. At most 16 characters.
- **W-R3.** The same for the button that brings the view nearer. At most 12 characters.
- **W-R4.** The same for the button that takes the view further away. At most 12 characters.

No new sentence is needed for repair A, because the notes say that the writer's sentence for lamps off already exists. If no sentence exists for dim lamps in the evening, the builder asks for it in `NEW-WORDS.md` and shows the lamps-off or lamps-on sentence only when it is true.

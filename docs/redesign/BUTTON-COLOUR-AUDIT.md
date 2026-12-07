# Yellow means clickable: audit and repair (7 December 2026)

## Why this was done

On 7 December 2026 the owner said: "A clickable button color should be different from anything that is not clickable. This is causing confusion when a player tries to click on text [pills] with yellow backgrounds that are not clickable because they expect a clickable button."

The director's rule that followed has five parts:

1. Yellow belongs only to things the child can click. A clickable button keeps the yellow button look, which is a yellow fill, a dark outline, a hard shadow, the pointing-hand cursor, and a change when the mouse is over it and when it is pressed.
2. Nothing that cannot be clicked has a yellow, near-yellow, amber or gold fill, and nothing that cannot be clicked looks like a button. This covers title bands, step names, labels, chips, tags, counters, signs and highlighted words. They use a calm look instead: a navy band with white words for titles, and white, cream or pale blue-grey with a thin outline for labels, with no hard shadow, no pointing hand and no change under the mouse. Their words, size and position are unchanged.
3. Everything that can be clicked looks clickable. A white button with a hard shadow is fine as long as nothing that cannot be clicked shares that look.
4. A button that cannot be pressed at the moment is greyed, not yellow.
5. The yellow rings and pads that the child clicks inside the 3D picture are not part of this.

No words were changed anywhere, and nothing was committed, pushed, deployed or published by this work.

## How the audit was made

All three games load the same tokens (`docs/redesign/ui/tokens.css`) and the same kit stylesheet (`docs/redesign/concepts/level-kit/kit.css`), so most of the confusion came from a few shared rules and most of the repair is in one place.

The audit has two halves. The first half is a reading of every stylesheet and every style written inside the scripts, looking for a yellow-family fill and asking whether the thing that carries it can be clicked. The second half is a scan of the running games. `docs/redesign/button-colour/scan-preload.cjs` is loaded into each game's own play-through script without changing that script. Every two seconds, and before every picture, it looks at every element on the page and records three kinds of finding:

- a yellow-family fill (including near-yellow and amber) on an element, and whether that element can be clicked;
- an element that can be clicked but has neither a yellow fill nor a hard shadow under an outline, so it may not look clickable;
- an element that cannot be clicked but has the hard dark shadow of a button.

An element counts as clickable when it is a button, when the page has attached a click handler to it, or when it shows the pointing hand. `docs/redesign/button-colour/summarise.py` turns a scan into one line for each kind of element, marked either as a problem or as fine. A few things are deliberately not counted as problems, and they are listed in that script: the 3D picture itself (rule 5), a box that only holds buttons, a used part greyed on purpose, the frame counter shown only in test runs, the dark cover behind an enlarged postcard (clicking anywhere closes it), a slider track whose yellow knob is the button, a box of colour swatches, and the locked signs on the Sky Routes map, which the director asked to keep grey.

The "before" scans and pictures were made from a copy of the code taken before any change. The "after" scans and pictures were made from a copy of the code as it now stands. Both copies were run outside the repository so that no picture in the repository was overwritten.

## What was confusing, and what changed

### Eco Town (and everything shared with the other two games)

What was confusing:

- The step name at the top of every screen (for example "Your sentence", "Build the home", "Run one winter day") was a yellow pill with an outline, which looks exactly like the yellow buttons, but it cannot be clicked. This was the biggest single cause of the confusion, because it is on every screen of all three games.
- The labels that float in the 3D picture and mark something important (for example "Your family", "Gran", "Your home", and the label of the chosen plan) were yellow.
- The step the child is on in the progress row was a yellow square.
- The row of the material being made on the meter, the child's own result card, and the "now" row of the School level's strips were pale yellow.
- In the Homes level, the part being built was shown in the tray as a yellow part with a hard shadow, and the progress dots of the build were yellow. Neither can be clicked.
- In the Power level, the battery counter and the number floating above the battery were yellow, and the chosen plan's label was yellow.
- Some things that can be clicked did not look clickable: the empty gap in the sentence that the child clicks to fill, the parts in the Power tray that were not selected, the postcards and the pictures on the result cards in Getting around, the level signs on the Eco Town map, and the small buttons in the top bar of the joined game.
- The kit's buttons changed when pressed but not when the mouse was over them.

What changed:

- `docs/redesign/concepts/level-kit/kit.css`: one block at the end of the file. The step name is now a navy pill with white words and no hard shadow. A highlighted label in the picture is navy with white words, unless it is one the child clicks, which stays yellow. The child's own card, the "now" row of the meter and the current step of the progress row use white or pale blue-grey. A part that only says what is being built is a calm pale label with no shadow. Every kit button, word button, part and swatch now lifts a little when the mouse is over it and sinks when pressed, and the gap in the sentence has a hard shadow and a hover so that it reads as something to click.
- `docs/redesign/concepts/trial/trial.js`: the progress dots of the Homes build are navy instead of yellow (one colour in the level's style text).
- `docs/redesign/concepts/levels/power/index.html`: the battery counter and the battery's floating number are white or pale blue-grey; the chosen plan's label is navy; the parts in the tray have a solid outline, a hard shadow and a hover. Florence's words on that screen say "The yellow tag follows your words", and the words could not be changed, so the navy tag keeps a yellow edge to match them.
- `docs/redesign/concepts/levels/food/index.html`: the same is true of the Food level, whose words say "The plan nearest to your words has the yellow sign". Its navy sign keeps a yellow edge, and the small line "Nearest to your words" on it is now light so that it can still be read on navy (it had a dark colour written into the page and disappeared at first).
- `docs/redesign/concepts/levels/school/index.html`: the "now" strip is pale blue-grey.
- `docs/redesign/concepts/levels/getting-around/level.css`: the postcards and the pictures on the result cards have a hard shadow and a hover.
- `docs/redesign/concepts/game/game.css`: the level signs on the Eco Town map have a hard shadow and a hover, the signs of places not open yet keep a soft shadow so that they do not look like buttons, and the top bar's buttons have a dark hard shadow and a pressed state.

### City Streets

City Streets takes the kit's changes for its step names, floating labels and progress row. It also had these of its own:

- On the opening's row of six places, a place already seen was yellow, but the row cannot be clicked. It is now pale blue-grey (`opening-and-recap/part.css`).
- The result cards of the opening showed the pointing hand, taken from the picture underneath, although they cannot be clicked. They now show the ordinary arrow (`opening-and-recap/part.css`).
- The shuttle's "passed" result sign in the test hall was yellow. It is now pale green (`shuttle-test/index.html`).
- In Redesign the Street, the "It gives up" line on the cards was pale yellow. It is now pale blue-grey (`redesign-the-street/index.html`).
- In Morning Rush, the button of the try now on show was yellow, although pressing it again does nothing. It is now pale blue-grey. The digital clock and the boards that lie over the picture had the hard shadow of a button, and now have the soft shadow of a surface (`morning-rush/index.html`).
- In Build the Network, the morning cards had a button's hard shadow and the current one was pale yellow, but they cannot be clicked. They now have a soft shadow and the current one is pale blue-grey (`build-the-network/index.html`).
- In Traffic Detective, the three photographs can be clicked but did not look clickable. They now have a hard shadow and a hover (`traffic-detective/index.html`).
- The top bar's buttons had no button look; they now have a dark hard shadow and a pressed state (`game/game.css`).

The yellow sign of the next town on the journey's map is right as it was, because it can be clicked. The yellow selected stamps and pins in Morning Rush and Traffic Detective are right as they were, because the child can still click them to change the choice.

### Sky Routes

Sky Routes takes the kit's changes for its step names and floating labels. It also had these of its own:

- On the town map, a played level's sign is white and can be clicked to play again, but it had only a soft shadow and no hover. Played and open signs now have a hard shadow and a hover. Open signs stay yellow and locked signs stay grey (`game/game.css`).
- In Thirty in the Sky, a desk key that was chosen and then locked stayed lit in yellow, which breaks the rule that a button that cannot be pressed is greyed. It is now grey-blue with no glow, and keeps its tick. The button of the result now on show was yellow and is now pale blue-grey. The small icon in the desk's heading was a yellow square and is now white, and the day cards had a button's hard shadow and now have a soft one (`levels/5-thirty-in-the-sky/index.html`).
- In Landing Pads and Sky Rules, the button of the try now on show was yellow although pressing it again does nothing. It is now pale blue-grey, as Make Way already had (`levels/2-landing-pads/index.html`, `levels/3-sky-rules/index.html`).
- In Pilot Licence, the round arrow that points to the beam when it is off the screen was a yellow disc with a hard shadow, which looks like a button, although it is only a pointer. It is now white with a soft shadow. The orange "too close" warning, the round marks above people and the flight report also had a button's hard shadow and now have a soft one (`levels/1-pilot-licence/index.html`).
- In the opening, the names under the four drones can be clicked to choose a colour, but did not look clickable. They now have a hard shadow and a hover. The small board of times showed the pointing hand from the picture underneath and now shows the ordinary arrow (`levels/0-opening/level.css`).
- In Make Way, the board of minutes had a button's hard shadow and now has a soft one (`levels/4-make-way/index.html`).
- In the closing, the book that lies over the picture had a button's hard shadow and now has a soft one (`levels/6-closing/index.html`).
- The top bar's buttons have a dark hard shadow and a pressed state (`game/game.css`).

The yellow knob of the Sky Rules slider, the yellow choices in Sky Rules and Make Way, the yellow pins and tab in Thirty in the Sky, and the cards and drop box in the closing are all clickable, so they stay yellow.

## Results of the scans

Each game was played through by its own play-through script, with the scanner loaded, once on the code as it was before the repair and once on the code as it is now. The numbers below count the different kinds of problem element on each page (one line in the summary for each kind), not every time one was seen.

Before the repair, the scans found 54 kinds of problem element across the Eco Town pages (4 in Land, 7 in Homes, 6 in Getting around, 4 in Food, 7 in Power, 4 in School, 4 on the joined game's start and 14 while playing through the joined game), 39 in City Streets and 24 in Sky Routes. The commonest by far was the yellow step name at the top of every screen.

After the repair, the scans found no problem element in any of the three games: none in any Eco Town level, none in the joined Eco Town game, none in City Streets and none in Sky Routes.

The play-throughs also show that nothing else broke. Every Eco Town level and the joined game played to its end without an error on the page. The City Streets play-through made all 17 of its pictures with no errors on the page. The Sky Routes play-through played all seven levels, went back into three of them from the town map, and reported no errors on the page and every word on the game's own page whole and at least 14 pixels high. The repair changes only colours, shadows and cursors, none of which moves or resizes anything, so no words were cut.

## Pictures

The before-and-after contact sheets are in `docs/redesign/button-colour/`:

- `eco-town-before-after.jpg`: eight pairs from Land, Homes, Getting around, Food, Power, School and the joined game's town map.
- `city-streets-before-after.jpg`: pairs from the start screen, the journey and the start and end of each part.
- `sky-routes-before-after.jpg`: seven pairs from the opening, the town map and each level.

Some of the changed elements appear only for a moment during play (for example a pressed try button or a dragged card), so not every change can be seen in these pictures. The scans are the proof for those.

## What remains

- In the Food and Power levels, Florence's words say "the yellow sign" and "the yellow tag". The words could not be changed in this work, so those navy signs keep a yellow edge. When the words are next written, they should no longer call the sign yellow, and the yellow edge can then go.
- The locked signs on the Sky Routes map stay grey, as the director asked. They look like signs that cannot be used, which is right.
- One lane colour key in a City Streets picture is a sandy yellow, because it matches the colour of the pavement in the 3D picture. It is a key, not a label, and it was left as it is.
- Other agents are adding sound and music to Sky Routes and hover reactions to City Streets at the same time as this work. This work changed only styles and colours in those games, and re-read each file before editing it. Anything those agents add later should follow the same rule: a thing that only reacts to the mouse must not look like a button and must not be yellow.
- Every later game should use the kit's calm step name and labels and keep yellow for things the child can click.

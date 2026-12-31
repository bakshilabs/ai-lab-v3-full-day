# Climate Resilience City: the builders' rules

These are the rules a builder follows. A builder makes no design decisions. Where `DIRECTION.md`, these rules and a brief together still leave something open, the builder stops that item, writes it in the game's `QUESTIONS.md` and reports it. The common rules for every agent, and the owner's rules in `CLAUDE.md`, hold as well.

## 1. First of all: one sample scene and the signature interaction, both judged against the Mars games

The owner requires this game to go beyond the Mars games in visual, interactive, special effects and experiential design, and in sound effects and music. So nothing else is built until two things exist and have been judged by a design agent who did not build them, with the Mars games' contact sheets beside them (`docs/redesign/concepts/<game>/game/pictures/` of Space Station, Mars Landing, Mars Base, Mars Farm, Mars Signal Crisis and Mars Mayor).

**A. The sample scene.** The Lantern Room at the full new level, as one page, `town/sample.html`, with no activity:

- the room, the Twin complete with its water at the high point of the September storm, its lamp idling, and Marisol, Kofi and Bram round it;
- the real town in the windows, live, with moving cloud shadows, gulls and the ferry;
- soft shadows, haze, the Twin's glow on the faces, reflections in the table's rim and the brass rail, dust in the light;
- three lights that can be chosen with `?light=`: `day` (level 1), `dusk` (level 5) and `storm` (22:00 of the final challenge, with rain on the glass, the town's lamps and one lightning flash on a key press);
- the background sound of each of the three lights, and the Twin's hum.

Pictures: each of the three lights at 1280 by 720 and 1366 by 768, and one film of six pictures a second apart of `day` to show that the scene is alive with nobody touching it. The judge answers one question for each of the five parts of "Raising the level": does this go beyond the Mars games, and if not, what exactly must change? The scene is reworked until every answer is yes.

**B. The signature interaction.** Level 2's step `drag`, as `town/drag-sample.html`, with the shared effects it needs: the storm rail and handle, the Twin's rain, both waters' look on the Twin, flow lines, drains with their whirl, the depth staff with its band, and the sounds of the handle, the rain, the rising tone and the staff. No pages, no prediction, no results. Proof: a real mouse drag from 18:00 to 23:30 and back, as a film of twelve pictures at each size; a measurement, written in `town/README.md`, of the time from a mouse move to the water's answer on this machine; three staffs raised. It is judged in the same way, and the question for the judge is whether dragging the storm is something a child would want to do again for its own sake.

If either cannot be made to pass, the builder stops and reports. No level is started on a scene or an interaction that has not passed.

## 2. The effects every level shares, made once

One builder makes these in `town/` before any level, and every level uses them without changing them:

- `water-look.js`: the Twin's water (teal light, flow lines, contour lines, soft edge) and the real water (reflections, rain rings, leaves, kerb streams);
- `effects.js`: the pin wave, the Twin's rain, the whirl and the backwards bubble of drains, the ghost line, the fly-out through the glass, real rain with splashes and wet sheen, rain on glass, lightning, the discovery ripple;
- `staff.js`: the depth staff, the band with its two figures, the doorstep line, the real pin (settling or trembling), the wavy flag, two bands side by side;
- `rail.js`: the storm rail, its rain strip and tide line, the handle, the clock, and the two lanes of markers with their slots;
- `sky.js`: the nine lights of the direction's table and the three that change while the child watches;
- `town-sound.js`: every sound of the direction's table, each as one named function, with the background sounds and their changes;
- `alive.js`: the toys.

A level that needs an effect that is not here stops and asks; it does not make its own.

## 3. The order of building

1. `town/layout.js`, `water-model.js`, `response-model.js` and `model-check.mjs`, with every "result that must come out" of every brief printed as passed or failed. Numbers are tuned by the smallest change that makes all pass, and each change is written in `QUESTIONS.md`.
2. The sample scene (1A), judged.
3. The signature interaction (1B), judged.
4. The rest of `town/`: `real.js` at street level, `folk.js` in rain gear, `record.js`, `discoveries.js`, `discoveries-check.mjs`, `log.js`, and ten sample pictures at both sizes: one from each level's camera at that level's light with the people where the brief puts them, and one of the map. They are judged before any level.
5. Level 2, Rainfall Simulator, complete, because it is built round the judged interaction.
6. Levels 1, 3 and 4 and the opening, which may be built at the same time by different builders.
7. Level 5, beginning with its test picture of the arrangement, which is judged.
8. Level 6, beginning with its picture at 22:00, which is judged.
9. Level 8, beginning with its last picture, which is judged.
10. Level 7.
11. The joined game in `game/`, with the Twin as its map, `game/rewards-data.js`, the reward pictures, and one whole play at each size.
12. The proud test of the whole game by a design agent who did not build it, a whole play with the mouse by an independent reviewer, repairs, and one more whole play.

## 4. Where a shared part is missing

- **The catalogue row.** `../explorer/catalogue.js` has no row for this game. The builder does not add it. Levels 0 to 7 do not need it. The closing, the reveal, the three choices and the joined game need the row `climate` with the prefix `climatecity`; until the main session says it exists, the builder builds none of those and reports that they wait.
- **The title.** `titleBeat()` of `../world/title.js` is used with this game's own cover picture. The game shows no world map.
- **Where "Finish" and the map's corner button lead.** Until the main session gives the address, both lead to this game's own map.
- **Music.** The six new pieces do not exist. The builder uses the stand-ins named in `QUESTIONS-FOR-OWNER.md`, question 5, through one file `game/music.js` that names each part of the hour, so that the new pieces can be put in by changing that file only, and writes in `game/NOTES.md` that the music is a stand-in.
- **New recordings.** Where the direction's table says a new recording is needed, the builder makes the nearest sound in the browser, names it in `town/SOUNDS-NEEDED.md` with the row of the table it stands in for, and adds no sound file from anywhere else.
- **Words.** Where an item of `WORDS-NEEDED.md` is not written yet, its number is shown in square brackets so that it is plainly a gap. The builder writes no sentence a child reads. The record's own words (the briefing, the badge title, the career sentence, the three prompts, the fact, the three choices) are used exactly.

## 5. Rules of the picture

- Florence is never wrong, incomplete or unsure. Every forecast and range is the Twin's, and every faulty reading is the Ferry Steps sensor's. No sentence, label or picture gives Florence a forecast, a guess or a doubt.
- Mouse only, at 1280 by 720 and 1366 by 768. No work for phones. Every drag also works as click, then click.
- Yellow fill is for things that can be pressed and for nothing else. Only the most likely next press has the turning outline, and a real decision has none. Things that only tell have no pill, box, outline or shadow.
- A notice never covers something pressable. The top left 100 by 100 is the map button's; the top strip from 100 to 540 across and down to 90 is the discovery slip's.
- Evidence comes before any tick, dash or cross. A result line beside a mark is a short name of a check with its count, never a sentence that states the aim.
- Depth is shown in centimetres with its word, a range always as two figures, and never as a percentage. Clocks show figures.
- Clear words come before the space they sit in: a label, button or bubble is made larger, or wraps, and is never shortened.
- Nobody is ever shown in danger, in water above the ankle, frightened or upset.
- The Twin and the real town are never drawn alike: the Twin has no texture and no sky.
- Each brief's section "Raising the level here" is part of the brief. A level is not finished until its visual points, the feel of its main action, its effects, its moment and its sounds are all there, each proved by a picture or, for a sound, by a line in `NOTES.md` naming the function that plays it and where.

## 6. Proof

- One test picture first, looked at and put right, before any full set.
- Every "Finished when" item has a picture at both sizes in the level's `pictures/`, and one contact sheet for each size.
- `play.mjs` plays the sample path and the careless path; `mouse.mjs` does the level's main action with the real mouse. Both are changed in the same piece of work as the level.
- `window.climate.counts` is printed at the end of each play and compared with the brief.
- Plays and pictures: `NODE_PATH=$(npm root -g) node <script>`, one browser at a time. A slow page is not a fault. Ports 9640 to 9659 only, once the main session has confirmed them.
- Scratch files go in a folder of the builder's own. A builder stops only processes it started, by process id, and does not commit.

## 7. The report

Twelve sentences or fewer: what exists, what the model check printed, the paths of the contact sheets, anything in the pictures judged wrong against the plan, each part of "Raising the level here" that is not yet there, and anything that could not be done.

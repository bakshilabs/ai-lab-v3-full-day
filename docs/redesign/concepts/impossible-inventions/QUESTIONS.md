# Questions from the builder of the shared yard

Where the direction or a brief said nothing, or two of them did not agree, the builder chose the smallest thing that works and wrote it down here. None of these is settled; the director or the owner may change any of them.

## Places and cameras

1. **The cameras are moved from the squares the briefs give.** Each brief gives its camera "at about" a square. Taken literally, several pictures did not come out as the brief describes them, so the builder moved them until they did. The cameras are in `yard/layout.js` (`CAMERAS`). Crazy Brief's camera stands about one square further south than "(6, 3.4)", so that the whole first flight of stairs and Mr Bao's door fit. The Showdown's camera stands further back and lower than "(5.5, 3.7)", so that the paving and the tank are both in the picture. Idea Storm's camera is closer to the table, so that the table is large.
2. **The Brief Board was moved into the left third of Crazy Brief's picture.** The first layout put it at the corner of the court, where Crazy Brief's camera could not see it. It now stands at about (7.2, −5.6), turned to face that camera. In the Showdown's picture it now stands in the left part of the foreground; a level may hide it or move it.
3. **The Soup Twins' soup machine** stands on the lane in front of their shed. Crazy Brief's brief says it can be seen "across the lane" from Tower Court, looking north, but the lane is south of the court, so it cannot be seen from there. The builder left it on the lane.
4. **The tent has no pole down to the floor.** It hangs from its peak, so that the table can stand in the middle and Idea Storm's turntable is not cut by a pole. The table's top is 2 units across.
5. **The child's shed opens towards the south** for Frankenstein Builder's doll's-house view: its south wall is not drawn but still throws its shadow. The door is in the north wall, onto the lane, as the direction says, and it is a real opening.
6. **The stairs.** The direction gives landings at 4, 8 and 12 units on the right half of the south face. The builder made three straight flights that zigzag outside the landings (up to the right, back to the left, up to the right) with railings, and the balcony gate at the head of the last flight. The clear strip and the loading beam with its pulley are on the left half.
7. **What belongs to the yard and what belongs to a level.** The yard builds the places and their furniture: the tent's table, rug, crates and lanterns; the shed's pegboard, chalkboard (with the chalk drawing of the tower), skylight and workbench; the dome's practice tower, mats, net, rain pipes, spotlights, control desk, glass screen and gantry. It does not build the props of an activity: Idea Storm's turntable and stands, the build stand and dial, the four controls on the desk, the results plates, the paint tins, the request cards. The sample pictures place an invention, the six idea models and the brief card only to show them.
8. **The yard map's haze** is the same as by day, so the trees at the edge of the map are pale. A level that shows the map may want thinner haze.

## People and things

9. **The sample pictures place the people roughly where each brief says**, but the builder did not measure their sizes in pixels. Each level must place them to its brief's sizes. In the Crash Test picture Gus is partly behind the brief card.
10. **Popper's lever handle is yellow only when a level asks for it** (`buildYard(s, { lever: 'press' })`), because the lever can be pulled only in some steps.
11. **The fact card's picture** shows the note in pale coral and not in yellow, because yellow is kept for things that can be pressed.
12. **The tower's clock** shows the hour of the level in figures, for example "9:30" and "18:30". The briefs did not say whether the clock uses 24-hour figures in the evening; the builder used them.

## Code

13. **Popper's ideas are in two files.** `yard/popper-data.js` holds the data and imports only `judge.js`, so that plain Node can read it in `judge-check.mjs`; `yard/popper.js` builds the models and re-exports the data. The direction names only `popper.js`.
14. **The invention lives in the record's `build` field.** `record.setBuild()` writes there, so that Crash Test and the Showdown change the one copy that every later level reads. The ready-made value of `crash` keeps its own copy of the final invention only as the brief gives it.
15. **The sample of the pressable sign** on the yard map is the kit's yellow plate with `data-press="next"`, which the shared pressable files draw with the turning outline. A still picture cannot show the outline moving.

# Questions from the builder of Crazy Brief (15 December 2026)

16. **The camera and the places of Crazy Brief differ from the brief's numbers.** The brief's sizes (Popper, Nan Dot and Juno at least 300 pixels tall, Pickle at least 200 pixels long) and its three parts cannot all be met from the square it names, because people that large must stand well in front of the stairs. The level's camera stands at about (11.4, 1.35, −3.2) and turns a little to the west, so that Mr Bao's door and the first landing come into the upper right. The people stand in front of the stairs; Pickle sits near their foot and trots to the foot in his scene. The numbers are `CAM` and `PLACE` in `levels/1-crazy-brief/scene.js`.
17. **Nan Dot stands at about the centre, not just left of it.** The board, its six tickets and Popper's shelf with two samples and their tags fill the left part of the picture, and the tickets would otherwise hang over Nan Dot.
18. **The soup machine stands in the court, back and to the right, not across the lane**, because the lane cannot be seen from Tower Court (question 3 above). The level moves the yard's soup machine there for its own picture only.
19. **The Brief Board is made taller than the yard's board** (`BOARD_TALL` in the level's scene), so that its two reels and three clips fit on its chalk face at a readable size. The shelf across Popper's stand is a little higher than a table, so that the tickets and tags of the two samples stay above Florence's band.
20. **What Florence's band says while Nan Dot reads the card.** The brief gives only Nan Dot's held sentence. The band keeps the sentence of a brief that can be met ("This brief can be met. You can take it to the tent, or keep changing it.", or the other form when no rule is one of the real three).
21. **Florence's sentences after a pull can add up to four** (what Popper made, the changed tag, the broken rule and "This brief can be met"). The level makes her words a little smaller and her lines a little longer so that four fit in her band; the brief does not say whether some should wait.

# Questions from the builder of Idea Storm (15 December 2026)

In each case the builder chose the smallest thing that kept the level moving. Nothing here changes the shared yard.

22. **The camera stands outside the tent.** The tent is too small for a camera that shows the whole turntable at about 520 pixels with Popper, Juno and Mango in view, so the level hides the tent's outer skin and the near vandykes, and the far wall and roof are seen from inside, as in the doll's-house view of the shed. The yard itself is not changed; the level hides those parts in its own scene.
23. **The turntable is the level's own**, a little larger than the yard's table (radius 1.22 against 1.0) and standing on it.
24. **The invention grows in the front place.** Each idea model from `yard/popper.js` has a large gold plinth (for Popper's favourite) and its tower stairs beside a small invention. At the brief's size of about 300 pixels for the whole model, the invention alone was too small for part rings of 56 pixels that do not touch, so the invention (and not the plinth or the stairs) is drawn up to two and a half times larger while its model is in the front place. Each model is also turned a little on its stand so that its stairs stand beside the invention and not behind it, because six walls of brick crowded the middle of the table.
25. **The yellow plates are drawn in the picture.** The brief says each of the five other models stands on a yellow plate. The plate is the model's own stand, coloured yellow with a navy edge while it can be pressed; the button for it is a clear round place over the model and its plate, which carries the turning outline when it is the next press.
26. **The rail's hooks are about 62 pixels apart**, not about 70, because the picture above Florence's band is only about 514 pixels tall at 1280 by 720 and the rail holds eight hooks.
27. **The "Thrown out" string** runs along the top right, to the left of the rail, with six pegs and its tickets hung in two tiers so that six fit. The counter ("Ideas looked at: 2 of 6") stands just to the left of the string's label.
28. **The front model's ticket** stands to the right of the model, not directly behind it, so that it never covers the model or its rings. Its copper clip is drawn on the ticket itself.
29. **Presses that move the level on.** The brief counts two; the level counts four: posting the brief, pulling Popper's lever, "Take my parts to the workshop" and "Go to the yard map".
30. **The models act out their claims again and again**, and they pause while the pointer is over one of their rings or while a part is picked, so that the rings stay still under the pointer.
31. **The record is written only when the child presses "Take my parts to the workshop"**, so that nothing is final before then, as the brief says. The field `first` keeps the earlier value when the level is played again.
32. **The sentence about what is missing from the rail** ("You have no way up yet ..." or "You have no seat yet ...") is shown only once the rail holds at least one part or all six ideas have been looked at, so that it does not stand over the first sentence of the judging.
33. **No mouse script.** The task asked for `play.mjs` only, and level 1 has none either; the play script presses with the mouse at the middle of each target and checks that the middle of each ring belongs to it.

# Community Planners, the shared place: the director's answers

Written on 22 December 2026 by the director, after looking at both contact sheets and at samples 4 and 5 at full size. Each point says "leave it" with the reason, or gives the exact change. The builder of the shared place makes the changes marked **repair**; nobody else changes `yard/`.

The eight samples are approved as the look of the game. The grey yard is plain and hopeful, the built neighbourhood is far more inviting, the faces are close and readable, and the coins and the tin read at a glance and do not look like buttons.

## The eleven points of `QUESTIONS.md`

1. **The deck camera. Leave it.** A camera 9 units up with the people in front drawn larger than life gives the picture the plan wanted: faces close and the whole neighbourhood behind them. `DIRECTION.md` section 7 now says so. The larger people are used only where people stand at the foot of the deck (the opening, the hand-over of level 2 and the photograph); on the map screen nobody stands there but Greta.

2. **What the houses hide. Repair, for the map.** The plates that open the levels are no longer plates on the ground. Each is a round yellow sign, 2 units across, on a teal post that stands at its place, and the top of the sign is 1.5 units above the tallest thing between it and the camera, and never lower than 7 units. The Old Bus also gets a thin flagpole 9 units tall with a teal and cream pennant, in every stage, so that the Square can be found above any roofs. Give `site.js` one function, `signPost(place)`, that returns the post and the sign's middle on the screen. The builder of the joined game proves each sign with a click on its middle at both sizes, with ready-made record `two` and with a record whose plots C3, D3 and C4 all hold buildings.

3. **The Square has its own close set. Leave it.** It is what the level 5 brief asks for: the bus across the back and four places in an arc. On the site the four small pieces in front of the bus are right.

4. **Where the clock tower stands. Leave it,** at about 985 across. `DIRECTION.md` section 7 now says so.

5. **The tower camera of level 2. Leave it.** A frame of four floors must stay below Florence's slip.

6. **Two waste points. Repair.** There is one waste point. Its place is where `streetSet()` draws it now, on the grass in front of First Street beside the main path. Put that point in `site.js` as one named place, `WASTE`, and make `buildSite()`, `streetSet()` and `gateSet()` all use it. The gate of level 4's third door is the opening in the fence at the end of that same path, so that the bins on bin day stand in a row across it. Take the `gate` and `autumn` pictures again and check that the bins are the same bins in the same place.

7. **The picture of the table. Leave it.** One piece on sloping ground with its wall, and ten coins left, is what the sample was asked to show.

8. **The morning light. Leave it.** The neighbours' faces must be lit, and no child will read the compass from the shadows.

9. **"Spare coins for walls" on the tin. Leave it** as white words on the picture. They are working words: list them in `NEW-WORDS.md` for the writer, and make the room larger if the writer's words are longer.

10. **The forecast in level 3. Repair. This matters most.** Florence's forecast must never be shown to be wrong, so a sheet is only ever about the upgrade just chosen, and it never says what a later season will be like for a whole need.
    - A forecast sheet has **two boxes** for the need the upgrade helps, and no more: the first is headed with the season it is built in, and the second is headed "After that" (working words). There are no boxes for later seasons by name.
    - For the sorting shed, the bus stop and the wind mast, both boxes show "fine". For the compost corner and the sun roofs, the first shows "better" and the second "fine".
    - For the bike dock, the first box shows "better". The second box depends on what is already built. If the sun roofs or the wind mast are already built, it shows "fine". If not, it is a **split box**: the left half shows "better" and the right half shows "fine" under a small picture of a sun roof and a mast, with the working words "when Willowbank makes its own power". Florence's sentence says the same (the bike dock's second form among W84 to W89).
    - The "Also" row is unchanged.
    - **"What happened"** is laid under the first box when the season the upgrade was built in ends, and under the second box when the next season ends. For the bike dock's split box, the half that came true is the one that is filled, and it always agrees with what the box said, because the box named its condition.
    - A sheet is never shown again after its second box is filled, and no sheet is ever compared with a later season. The year sheet at winter is a record of what happened in each season; it is not laid beside any forecast.
    - In `year-model.js`, `forecast(order, id)` returns `rows` with two boxes each, `{ when: 'now' | 'after', state, unless }`, where `unless: 'power'` marks the split box. `model-check.mjs` replaces its note about nine places with a check that passes: for every order the tin can pay for, and for every upgrade in it, both boxes agree with what happened in the two seasons they speak of. If any case still disagrees, stop and report it.
    - The level 3 brief is changed to match.

11. **Marta's place in the Square, and Tovi behind the stall. Repair Tovi only.** Small moves of the neighbours so that no tree or stall covers a face are right. Tovi moves to 1190 across and stands 0.8 units nearer the camera than the others, level with the front kerb of place 4, so that no piece in place 4 can cover him. While the result list is open he does not move; the list is above him. The level 5 brief is changed to match.

## The faults the builder reported

- **The deck camera stands higher and the people are larger than life (samples 1, 4 and 8). Leave it;** see point 1.
- **The nearest houses hide the Old Bus and the Square (samples 4 and 8). Repair for the map only,** as point 2 says. In samples 4 and 8 themselves it may stay: those are pictures of people in front of their neighbourhood.
- **The crowd covers part of First Street. Repair in the photograph (sample 8) only.** The five neighbours are drawn 160 pixels tall, not 190, with their feet at 562 down, and the families behind them 120 pixels tall, so that the crowd's heads stay below 400 down and the roofs of First Street are clear above them. Sample 4 may stay as it is.
- **The Square needed its own close scene. Leave it;** see point 3.
- **The stall partly covers Tovi (sample 7). Repair;** see point 11.
- **The parked cars line up and read almost as one (sample 5). Repair.** The cars are parked nose-in to the kerb, at right angles to the road, with a gap of one car's width between them, in three dull colours in turn (grey, grey-blue and beige), so that each shows its side to the camera. The two cars "on the pavement" in the state as found stand wholly on the paving, nearest the camera. Take one test picture of each state (six cars, three cars, one car) and count the cars in each at 1280 by 720, in the street and in a box of 44 pixels. If the far cars still cannot be counted, raise the eye of the `path` camera from 1.75 to 2.4 units for the level 3 set only, and say so in `QUESTIONS.md`.
- **The low sun comes from the west in the morning (sample 1). Leave it;** see point 8.
- **Greta's arms hover above the rail (sample 1). Repair.** Lower her forearms so that both hands rest on the top of the rail, in every picture from the deck.

## Three more things the director saw in the samples

- **The frames of level 2 look like boxes (sample 3). Repair.** The cloth of each floor covers only the upper half of that floor's height, on all four sides, so that sky and grass show through the lower half of every floor and the plank platform can be seen. A frame must read as poles and cloth and never as a finished building.
- **Three cards stand on the table at Halima's door (sample 6). Repair.** The level 4 brief was revised: `doorTable()` shows one card until Florence has been asked again, and three afterwards, and `doorSet()` has the goal slip at 240 to 640 across and 20 to 100 down. Give `doorTable()` a way to show one card or three.
- **The slips of levels 2, 4 and 5 are grey boxes with a dark heading.** They must read as paper: pale cream, with a pin and a curled corner, like the calendar in sample 5.

## The order of the repairs

Points 10 and 6, the frames and `doorTable()` come first, because the builders of levels 2, 3 and 4 need them. The cars, Tovi, the signs on posts, the photograph's crowd, Greta's hands and the paper look follow. After each repair take the sample again at both sizes and make the two contact sheets again.

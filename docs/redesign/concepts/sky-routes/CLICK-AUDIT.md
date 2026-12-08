# Click audit of Sky Routes (7 December 2026)

This audit lists every kind of thing that a child sees in Sky Routes (the town map, the opening with its bus ride, the six levels, the closing with the Mission Debrief and Florence's three questions, and the jobs), and sorts each one as pressable, told only, or toy. For each it says what it looked like before and what it looks like now. The standard is `docs/redesign/CLICKABLE-AND-CLUTTER.md`, including its section 0: everything that can be pressed has special effects all the time while it waits, and nothing else has them.

The pictures before the change are in `game/pictures/click/before/` and the pictures after it are in `game/pictures/click/after/`. Each folder holds one picture of every new step of every level, taken just before its first press, from a whole play of the real game (`game/play.mjs --every`).

No word that a child reads or hears was changed. The order of the steps, the records that each level sends to the game, the messages between a level and the game, the content of the debrief and the three questions are unchanged.

## How the revision is built

The level kit (`../level-kit/`) and the shared debrief (`../debrief/`) belong to Eco Town and were not edited. Sky Routes has its own small folder, `press/`, which every Sky Routes page loads after the kit:

- `press/press.css` holds the Sky Routes rules for what can be pressed and what only tells. It hides the kit's top bar chips, makes the kit's speech box plain, hides a button that cannot be pressed yet, gives a pressable plate in the 3D picture the yellow ground, and takes the ground, edge and shadow away from every plate that only tells.
- `press/press.js` gives each page one call, `skyPress`, which marks every pressable thing with the shared waiting effects (`../pressable/pressable.js`), marks the most likely next press, and shows the level's title as plain words for about three seconds. It also gives `lure` and `autoLures`, which put the shared yellow lures (`makeLures`) under pressable places in the 3D picture, shown only while they can be pressed.
- `press/shot.mjs` takes one picture of one page, for test pictures.

The shared effects are imported by a relative path from the source folder (`../../pressable/` from `press/`), which keeps the same shape in the built site.

## Clutter removed everywhere

- **The top bar of each level.** Before: a corner chip with the game's number, a step name in a pill, and the placeholder note. After: the chip and the step pill are gone. The level's name appears as plain large words over the picture for about three seconds when the level opens, and then fades. The placeholder note stays, as plain small words without a pill, because the owner's rule says words on pictures are placeholders and must be labelled.
- **The bar of the game** (above every level and the map) with "Town map", "Start a new game", "AI Lab start page" and "Music on". Before: a dark strip across the top with four buttons. After: the strip is gone. On the map, the corner button in the top-left corner holds "Start a new game", "AI Lab start page" and "Music on". In a level, the same corner button holds "Town map" and "Music on". The corner button opens on a click and closes by itself.
- **Florence's speech box.** Before: a white box with an ink edge round her words. After: her words sit on the paper band with no box.
- **A button that cannot be pressed yet.** Before: a faded button. After: it is not shown until it can be pressed.

## The town map

- **An open sign** (the next job to play). Pressable, and the most likely next press. Before: a yellow sign that nodded. After: a yellow sign with the stronger waiting effects (glow, shine, hop, sparkles and a ring that grows outward), and a big yellow lure on the ground at the foot of its post.
- **A finished sign** (a job already played, which can be played again). Pressable, but quieter. Before: a white sign with a tick. After: still white, with the ordinary waiting effects and a small lure at the foot of its post.
- **A locked sign.** Told only. Before: a pale box with a lock. After: plain words with a soft halo and no box. Clicking one still makes Florence say which job to play first.
- **The words of the people on the map** (a speech sign above a person when the pointer rests on them). Told only. Before: a white box with an ink edge and tails. After: a pale ground with a soft shadow and pale tails, with no ink edge, so that it can be read over the town but does not look like a button.
- **The people, drones, cars and trees.** Toys, as before: they respond to the pointer and to a click with a small movement and a sound, and have no ring, edge or plate.
- **The question "Start again from the beginning?"** Told only, with two buttons under it. Before: a white box with an ink edge. After: a soft paper edge and a soft shadow. Its two buttons are pressable.

## The opening (Welcome to Sky Routes)

- **The world map of the bus ride.** The names of the towns are told only. Before: each name sat on a pale plate with an edge and a shadow, and "Next" and "Finished" were small dark and green pills. After: plain words with a halo, and "Next" and "Finished" are coloured words without a pill. The numbered dots stay, because they are the map's markers.
- **"Set off for Sky Routes".** Pressable and the next press, with the stronger effects.
- **The names on the Depot roof** that choose the fleet's colour. Pressable. Before: white plates with a shadow, which looked like the told plates. After: yellow plates with the waiting effects while the colour can be chosen, and each roof drone has a lure under it.
- **The time board.** Told only. It keeps a paper face with a soft edge.
- **The van in the race and the other things to click in the race.** Pressable places in the 3D picture get lures (`autoLures`).

## Pilot Licence

- **The buttons in the band** ("Take off" and the others). Pressable. Their own two pulses were taken out so that the shared effects show.
- **The thirty drones over the town.** Toys, with no lure.
- **The help line, the arrows to the beam, the warning, the height and speed readings, the report paper, the marks and the count.** Told only. They lost their boxes and edges. The warning keeps its orange ground, because it is the one sign of danger in the level (plain choice, written down here).

## Landing Pads

- **The three pads in the tray and on the table.** Pressable (drag or click). Each has a big lure while in the tray and a small one when it stands on a place and can still be moved.
- **The eight places a pad could go.** Pressable while a pad is held or chosen. Each has a lure while it is free. Their own pale rings in the model stay, because they are part of the model and show the places when nothing is held (plain choice).
- **"Send the drones", "Try" and the page buttons of the results.** Pressable. The chosen try button is plain.
- **The names of the neighbourhoods and their walking times.** Told only, plain words with a halo.
- **The result rows.** Told only, with a soft edge.
- **The three small flags on the table in the result** (Short walk, Quiet, Safe sky). Told only. They are real flags built in the 3D model, standing on the table, so they keep their white cloth; they have no effects.

## Sky Rules

- **The squares of the grid** (about ninety). Pressable for painting no-fly zones, but they have no lures. Ninety lures would bury the town; the grid itself, the yellow paint under the pointer and Florence's words already show where to paint (plain choice).
- **"Rub out all", the three gaps, the two ways of using heights, the slider's knob, "Send the first 3 flights" and the other band buttons.** Pressable. The chosen gap and the chosen heights are pale blue and have no effects, because pressing them again does nothing.
- **The picture signs of the school, Heron Lake and the aeroplanes' way in.** Part of the 3D town. They are signposts and not pressable, and have no effects.
- **The pins in the results** that open a short note. Pressable, with the waiting effects (no shine, because the pin uses its own drawing).
- **The desk, the rows and the tried rules.** Told only, with soft edges.

## Make Way!

- **The emergency drone, the roof pad and the crafts that can be chosen.** Pressable places in the 3D picture, with lures. The four widths of the crafts are not marked as the next press, because none is better known than another (plain choice).
- **The handles of the path.** Pressable while the path is being drawn, with lures.
- **The marks, the tries and the page buttons.** Pressable. The chosen mark is pale blue.
- **The clocks** (`#mins`, the big minutes). Told only. They keep their dark faces, because a clock face is how the time is read, but lost their edges and shadows (plain choice).
- **The count, the inset picture and the result rows.** Told only, with soft or no edges.

## Thirty in the Sky

- **The rule buttons on the desk, the next rule, the day tabs, the result buttons, the page buttons and "again".** Pressable. The chosen rule is pale blue.
- **The thirty crafts in the sky.** Toys. A click shows a short tag about the craft, as before, and they have no lure.
- **The counts, the wind sign, the board, the spots and the day cards.** Told only, with faint or soft edges and no button look.

## Your Rule Book (the closing)

- **The yellow rings over the night town.** Pressable. A ring not yet opened is the next press, with the stronger effects. A ring already opened is still pressable with the ordinary effects. Their own beat and hover glow were taken out so that the shared effects show.
- **The sign a ring opens and "Your first flight".** Told only. A pale ground for reading over the dark town, with no ink edge and no hard shadow.
- **The rule book.** Told only. Its thick ink edge became a soft paper edge, and the boxes of the two days lost their ink edges.
- **The five cards about who decides.** Pressable (drag or click) with the waiting effects. A card already placed in a box is told only, with a soft edge.
- **The two boxes, "People decide" and "The autopilot decides".** Pressable only while a card is held or chosen, when they glow yellow, and then they have the waiting effects. While no card is held they keep a pale edge on the dark see-through box, because they are where the cards go and must be seen as places (the one remaining box on a thing that cannot be pressed at that moment; see below).
- **The three jobs.** Told only, with soft edges.
- **Your drone's ring at the end.** Pressable, with the next press effects.

### The Mission Debrief and Florence's three questions

- **The evidence cards that open large.** Pressable, with the waiting effects.
- **A level that was not played.** Told only. The Sky Routes dashed box was taken away, so it reads as soft words, as the shared debrief does for its own empty cards.
- **The answers.** Pressable, with the waiting effects, until the question is settled. An answer already tried, the answer Florence was looking for and the answers that rest once a question is settled have no effects.
- **"Question 1 of 3".** Told only. Before: a pale pill. After: plain words with a pale halo.
- **The page of the rule book and the evidence beside a question.** Told only. Their thick ink edges became soft paper edges.
- **"Next question", "Go on", "Skip the questions" and "Try again".** Pressable band buttons.

## Things that cannot be pressed but still have a box, and why

- **The paper cards that hold the debrief, the rule book, the results and the time board** keep a soft, pale paper edge (2 pixels of #e6dcc6, no shadow or only a soft one). Without a ground, their words could not be read over the 3D town. The edge is the colour of paper, not of ink, so it does not look like a button.
- **The sign a ring opens, the words of the people and "Your first flight"** keep a pale ground with a soft shadow, for the same reason over the night town.
- **The two boxes of who decides,** while no card is held, keep a pale edge, because they are the places where the cards go.
- **The clocks in Make Way!** keep their dark faces.
- **The warning in Pilot Licence** keeps its orange ground.
- **The placeholder note** in the top-right corner keeps its small words, without a pill.

## Decisions the standard did not settle (the plainest option was taken)

- No lures on the ninety squares of the Sky Rules grid.
- The pale rings of the eight places in Landing Pads stay as part of the model.
- The warning in Pilot Licence keeps its orange ground; the clocks in Make Way! keep their dark faces.
- The corner button is hidden while the opening of a new game plays, as the bar was before.
- The drones of Pilot Licence and the crafts of Thirty in the Sky are toys and have no lures.
- None of the four widths of craft in Make Way! is marked as the next press.
- A finished sign on the map is white with the ordinary effects; an open sign is yellow with the stronger effects.
- The title shown for three seconds uses the name the game already gives the level (for example "Your Rule Book"), and the opening uses "Welcome to Sky Routes", which was already its first words.

## The pictures and the plays

- The before-and-after contact sheets are in `game/pictures/click/sheets/`, one for the map (in three parts), the opening, each level, the rule book, and the debrief with the questions. Each row is one step, before at the left and after at the right. A replay of a finished level has no picture before, because the play before the change was started again from Make Way! after the first try stopped at the container's time limit.
- The map, Landing Pads and the debrief at 1366 by 768, 1920 by 1080 and 1024 by 768 are in `game/pictures/click/sizes/`, with a sheet of all nine.
- Two strips of twelve frames a third of a second apart are in `game/pictures/click/strips/`: the band of Sky Rules with several pressable things (`strip-buttons.jpg`), and the three pads of Landing Pads with their lures in the 3D picture (`strip-3d.jpg`).
- The whole play after the change (`game/play.mjs --every`) went through every level, played Landing Pads, Sky Rules and Make Way! again from the map, clicked a locked sign and rested the pointer on the nurse, with no page errors.
- The careless play (`game/careless.mjs`) clicked thirty random places on the map, used the corner button, and clicked forty random places in each of the six levels, with no page errors. Its pictures are in `game/pictures/click/careless/`.

## The owner's revision of 8 December 2026

The owner chose "turning outline, white with dark edge, map button" (`../pressable/REVISION-BRIEF.md`). No word that a child reads was changed.

- **No glow.** The lures in the 3D picture keep their pulsing yellow ground ring, but `press/press.js` now gives every lure no beam of light and no sparkles. The rings of Your Rule Book lost their blurred yellow glow and their hover glow, and the two boxes of who decides lost their blurred glow while a card is held (they keep their yellow fill and edge). A zone key that is on in Thirty in the Sky lost its blurred glow. An unused set of keyframes with a yellow ring in Make Way! was removed.
- **One next press.** `skyPress` now chooses one thing on each screen as the next press: the first that can be pressed among the level's own next selector, or else among the kit's yellow and big buttons. It alone has the shared turning outline; where a parent would cut the outline off, or the thing draws its own `::before`, it gets the shared plain outline instead. `window.skyNext()` says what was chosen. On the map, when two signs are open, the first in the page is the one with the outline and the other stays still.
- **White words with a thin dark edge.** Every plate that only tells (the names on the map, the locked signs, "Your first flight", the names of the world map in the opening, the notes in the town) and the help words, the count, the wind sign and "Question 1 of 3" are white with a thin dark edge. The arrows beside Pilot Licence's help words are white with the same edge.
- **Map button.** In a level, the corner holds one round map button that goes back to the town map. On the map there is no corner button: "Start a new game", "AI Lab start page" and "Music on" are three small white buttons at the top right of the map, one under another; the signs and the label of the first flight keep clear of them.
- **Market day.** The note "Market day: lots of parcels at once" in Thirty in the Sky is now placed from the camera of the same frame and kept inside the picture, so it no longer runs off the left edge after the cut to the street.
- The pictures are in `game/pictures/revision-dec8/`.

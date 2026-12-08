# Wildlife Detective: what can be pressed, and what is only told (7 Dec 2026)

This is the audit for the pressable-and-clutter revision of game 5. It sorts every kind of thing a child sees into three groups. Pressable things can be clicked or dragged. Told-only things are words, labels, records and pictures that only give information. Toys are things that are alive to the pointer but do nothing when pressed. For each kind it says how it looked before and how it looks now.

No words, steps, records, messages, the Mission Debrief or Florence's three questions were reworded, shortened or reordered. Toys stayed toys. The levels' own files (`level.js`, `level.css`) were not changed: the whole revision is two new game-wide files, `reserve/click.css` and `reserve/click.js`, which every level loads after its own files, plus changes to the joined game's `game/game.js`, `game/game.css` and `game/play.mjs`. The shared folders `pressable/`, `debrief/` and `level-kit/` were not edited.

Before pictures were taken by blocking the two new files and the shared pressable files, so the before and after pictures show exactly what this revision changed. They are in `game/pictures/click/before/` and `game/pictures/click/after/`, and side by side in `game/pictures/click/sheet-*.jpg`.

## 1. Pressable things

All pressable things now get the shared waiting effects through `watchPressable`: a slow glow and a small hop, a shine that passes across, and sparkles. The press the child most probably makes next is marked "next" and glows more strongly. Things that are pressable but not yet usable (a used button, a finished card, a placed piece, anything inside a hidden part) are marked "off" and lose their effects.

| Kind | Where | Before | Now |
| --- | --- | --- | --- |
| Main buttons (`.btn`) | every level, the map's question card | yellow for main steps, white for quiet ones such as "Skip the questions" and "Look again", both with a dark edge and a button shadow | all yellow. The main step has the full waiting effects and is "next". A quiet button ("Skip the questions", "Paddle again", "Look again", "Go on" beside "Try again") is marked "quiet": it keeps the yellow fill, edge and shadow but has only a slow soft glow, with no hop, no shine and no sparkles, so that the eye goes to the answers or the way forward. A quiet white button had looked like a told paper card, so it now carries the yellow of a pressable thing. |
| Disabled buttons | several levels | greyed but still shaped like buttons | hidden (`visibility: hidden`) so they keep their space and nothing moves, except answer buttons in the questions, which the debrief code manages itself |
| "Done" check buttons (`.done-check`) | levels 1 and 5 | yellow button look after use | plain, with no fill or shadow, marked "off" |
| Plates on the 3D scene that can be pressed (`.plate.tap`, `.plate.nb`) | levels 0, 2, 3, 6 | white or pale with a dark edge | yellow fill with the effects; the likeliest is "next" |
| Photo prints and points on them (`.photo .pt`) | level 1 | white print with a soft edge | keep their own photographic ground and gain the effects |
| Rings, grips and handles to drag (`.ring`, `.grip`, `.handleT`, `#ringsvg .handle`) | levels 1 to 5 and 7 | own colours | own colours kept, effects added, grab cursor, marked "next" when it is the step. The rounded ring drawn round the Tracker's small map at the fork in level 2 no longer tints its inside yellow, so that the map reads as it is; its ring, glow and sparkles stay. |
| Word tiles, tokens, slips, cards, tools (`.tlabel`, `.ptag`, `.tok`, `.word`, `.slip`, `.tool`, `.ecard`, `.tcard.target` and others in `PRESS` in `click.js`) | levels 2 to 7 | mixed: some pale, some white, some yellow | yellow fill with an ink edge when they can be pressed, the effects, grab cursor where they are dragged; once used or placed they are "off" |
| Page pins on the Ranger's Book (`#book .slip`, `.space.open`) | level 7 | paper look | paper look kept, effects added |
| Debrief picture cards and answer buttons (`.dq-card`, `.dq-btn`) | level 7 debrief and questions | the debrief's own look | yellow on the buttons, effects on the cards; the debrief code was not changed |
| 3D picks in the scenes (colour lanterns in level 0, the drone and the weed patches in level 4, the heron, kingfisher, otter and angler in level 7) | levels 0, 4, 7 | nothing showed they could be pressed except the pointer's hover | each has a shared lure from `makeLures`: a soft ring on the ground under it and a faint beam of light, sized from the pick's own size, shown only while that pick can be pressed |
| Map plates of open parts | the reserve map | yellow plate with a dark edge, same weight as finished plates | yellow with the full effects, "next", and a 3D lure on the ground under the place |
| Map plates of finished parts | the reserve map | full-size plates, as loud as the open one | smaller (16 px words, 36 px picture, thinner edge) and "quiet": a soft glow with no hop, no shine and no sparkles; still pressable so the child can go back |
| The corner button | the map and inside every level | a top bar with "Reserve map" and Music, and three loose corner buttons on the map (Music, Start a new game, AI Lab start page) | one round corner button (`cornerButton`) in the top left. On the map it holds Music, "Start a new game" and "AI Lab start page"; inside a level it holds "Reserve map" and Music. The menu closes after five seconds, on a second press of the round button, or on a press anywhere else, including inside the level (the game listens for presses in the level's frame and closes it). |

## 2. Told-only things

These lost their outlines, pills, boxes, shadows and fills.

| Kind | Where | Before | Now |
| --- | --- | --- | --- |
| Top bar of each level (`.top` with the part number chip, the level title chip and the step pill) | every level | a row of pills along the top | removed. The game and level title shows once, when the level opens at its beginning, for about three seconds, and then fades for good: it also goes at the child's first press, and at the latest five seconds after it appeared, so it can never sit over the Mission Debrief or the questions. A check address that jumps into the middle of a level (`?at=`) does not show it. The step pill is gone, as the band already says what to do. |
| The placeholder note ("This is a trial level. Its words are placeholders.") | every level and the map | a pill | plain ink words at 14 px, top right, with a crisp one-pixel pale edge round each letter and one soft blur (no stacked halos), in a fixed width with a gap that keeps it clear of the evidence icons. It stays because the words are placeholders and must be labelled. |
| Evidence counters (`.top .evid`) | levels 1 and 5 | pills | plain icons with no pill, shown only while that level is collecting evidence (as before) |
| Florence's line in the band (`.band .say`) | every level | a box | plain words on the paper band |
| Labels on the 3D scene that cannot be pressed | every level | white or pale plates with dark edges | plain words with a light halo so they read on the scene |
| Captions on the camera panes (`.pane .cap`) | level 1 | dark pills | halo words |
| Field guide marks (`.gmark em`) | level 1 | white words on pale paper, hard to read | ink words on a pale halo |
| Clock panel (`.plate.clock`) | level 3 | a box | plain digital figures in ink |
| Section titles on full boards (`.board.full h4`) | level 5 | pills | plain headings |
| Places in the debrief (`.dq-place`) | debrief | pill | plain |
| Paper cards (result card, first card, meter box, test results, record cards, `.wd-paper`, `.legend`) | levels 1 to 7 | thick dark edge and a button shadow, sometimes yellow | a paper ground kept, a thin pale edge (2 px, `#e6dcc6`), no shadow, no yellow |
| People's speech (`.plate.speech`, `.rangerSay`, and Florence's bubble on the map `.wdsay`) | levels 2, 6, 7 and the map | white bubble with a dark outline | pale ground (`#fffdf6`), no outline, a soft shadow and a pale tail |
| Locked map plates | the reserve map | full plates with a box, a dark edge and the part's name | no box: a small grey picture with a padlock, and the name shows only when the pointer is over it |
| The map's question card ("Start again from the beginning?") | the map | white box with a dark edge | a paper card with a thin pale edge and a soft shadow; its two buttons are yellow |

### Things that cannot be pressed and still have a box, and why

1. The paper cards listed above keep a pale paper ground and a thin pale edge, as the standard allows for paper cards. Without a ground their words would sit on the 3D scene and could not be read.
2. People's speech keeps a pale ground and a tail, as the standard asks.
3. The violet dotted labels that show a machine's guess (`.slabel`, `#trkSay`, `.tres .lab`, and `.ptag` when it is not pressable) keep their violet dotted edge. In the direction this edge is the sign that a machine (Spotter, the tracker, the drone) is guessing, not Florence. Removing it would remove that meaning. They have no fill and no shadow.
4. An empty debrief picture card (`.dq-card.is-empty`) keeps a pale ground so the child can see where a picture will go.
5. The legend on the map views of level 6 keeps a paper ground because it is a key to colours on the scene.

## 3. Toys

The levels' toys (animals that move away from the pointer, reeds that bend, ripples on the water, the lanterns' sway before they are lit) were not changed and still do nothing when pressed. None of them was given a yellow fill or a button look.

## 4. Clutter removed

- The top bar in every level (part chip, title chip, step pill). The title shows for three seconds and fades.
- The bar above a playing level with "Reserve map" and Music. Both are now in the corner button.
- The three loose corner buttons on the map. They are now in one corner button.
- The boxes around locked map plates, and their names until the pointer is over them.
- The size of finished map plates.
- The boxes, pills and shadows on every told-only thing listed in section 2.
- Disabled buttons, which now keep their space but are not shown.

## 5. Needs for the shared folders (not edited here)

These are things the shared `pressable/` code could not do for this game. They are written here, as asked, instead of being changed.

1. `watchPressable` has no quiet kind for a thing that can still be pressed but is not the point now, such as a finished map plate or "Skip the questions". This game marks such things `data-press="quiet"` itself, with `data-press-own` so that the shared watcher leaves them alone, and styles the quiet kind in `reserve/click.css` (yellow fill, a slow soft glow, no hop, shine or sparkles). A shared "quiet" kind would save every game this.
2. `cornerButton` closes its menu on a press elsewhere in the same document only. When the menu is opened above a level, which plays in its own frame, a press inside the level did not reach it. The game now listens for presses in the level's frame and closes the menu itself; the shared code could do this for every game.
3. The shared `[data-press]` animations lose to the levels' own animations on the same element, because the levels' rules are more exact. `click.css` repeats the shared animations with `!important` so that the shared effects win. A shared rule written to win on its own would save every game this repetition.
4. `makeLures` needs a place and a size for each lure. The game measures each 3D pick's world box once to choose them. A helper in the shared code that takes a mesh and does this would make the lures fit in every game.
5. `debrief/`: nothing was needed. The answer buttons and picture cards took the effects without any change.

## 6. What the standard did not settle

- Whether quiet white buttons such as "Skip the questions" and "Look again" should also turn yellow. The standard says yellow is only for pressable things, not that every pressable thing must be yellow. They were made yellow, because a white button with a dark edge was the same look as the told-only paper cards. If the owner prefers a quieter look for these, the rule is one line in `click.css`.
- Whether the violet dotted edge on a machine's guess counts as a box. It was kept for its meaning (section 2).
- Whether a finished map plate should have sparkles. It now has none (section 5, need 1).
- If a quiet button is ever the only button on a screen, it stays quiet; it is still yellow and glows softly, so it still reads as pressable.
- The opening of the game in "whole" mode (the world map and the ride) has no corner button, as before, because the child cannot leave it.

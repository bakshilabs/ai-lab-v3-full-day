# Game 0, "Start here": the proud test and the one round of changes

This was written by an independent design reviewer who did not design or build Game 0. It was judged from `sheet.jpg`, the full-size pictures of the careless route at 1366 by 768, the straight route at 1280 by 720, the pictures in `pictures/map/` and `pictures/offer/`, the code in `level.js`, and the written words in `../explorer/WORDS-WRITTEN.md`. Nobody played it for this review, so movement, sound and timing were read from the code and not felt.

This is the only round for Game 0. The builder carries out the changes below in order and makes no design decisions of its own. Where a figure has to be proved in a picture, the test and the allowed adjustment are given.

## The four answers

**Is it the right length?** Yes. Read from the code, a child who reads quickly finishes in about three minutes, and a child who reads slowly or tries a wrong word finishes in four to five. That is right for an introduction that takes time away from the mission. Do not lengthen it.

**Does it need more or fewer scenes?** No. The seven scenes are the right seven and each does one job. Nothing should be added or removed. Two moments are silent where one sentence from Florence would carry the lesson (the clue, and after the swing is placed), and those are in "Words needed".

**Would I be proud of it?** Not yet, but it is close, and I would be after changes 1 to 5. The story is good: Florence does exactly what she is asked, the family shows what was missing, the child's clearer words mend it, the prediction is checked against the real shadow, and a person makes the last choice. Every sentence and every event was checked against the rule that Florence is never wrong, incomplete or unsure, and all of them pass. Each disappointing result is plainly the result of what she was told (the sun mark over Gran, the bicycles at the gate, and her sentence "Nobody told me who was coming"). What lets it down is the picture: an empty cart fills the middle of the foreground for the whole game, the proof of the prediction cannot be seen, and the two choices in scene 6 do not look like things to press.

**Am I impressed by the experience?** By the idea, yes. By what is on the screen, not yet. The best moment of the game, the real shadow arriving on the blue patch at 12:00, cannot be seen in the pictures because the patch stays solid blue and hides the shadow. Once that moment reads, and the cart is gone, I expect to be impressed.

## The points the builder left for a design agent

- **The park picture (`offer.jpg`).** It is to be taken again with the family in it. The present picture is mostly a cart. See change 6.
- **The "Start here" sign on the map in chapters 2 and 3.** The builder's place stands. Keeping 150 pixels from Robot Farm's tick matters more than standing on the farm's grass, and the sign reads well on the pale ground beside the farm in all six pictures. No change.
- **The button after "right" and after the swing choice.** "Next" (`W-sh-next`) stands in both places. No new word is needed.
- **The clue close-up.** It does need Florence's words. See change 5 and `W-sh-clue-f`.
- **Music.** Game 0 plays `summer-park`, quietly. See change 8.
- **The park sign cut off in the closing view.** The closing camera turns a little to the right. See change 7.

## The changes, in order of importance

### 1. The empty cart leaves after the three things are built

The cart stands in the middle of the foreground from scene 2 to the end. It is the largest thing in the picture, it does nothing, and it hides part of the blue patch, the bench's outline under the tree and the family.

- In `park.js`, expose the cart's group as `P.cart`.
- In `level.js`, in `goal()`, after the third thing has hopped and `P.clearOutlines()` has run, the cart rolls away: its x goes from `AT.cart[0]` to `AT.cart[0] - 13` over 1.4 seconds with `ease`, with one low `beep(220, 0.12)` at the start, and then `P.cart.visible = false`.
- In `setUp(n)`, when `n >= 2`, set `P.cart.visible = false`.
- Take away any pointer response of the cart in `alive.js` once it is hidden.
- Done when no picture from `04-goal-build` onward shows the cart.

### 2. The real shadow must be seen to arrive on the blue patch

At 12:00 the patch is still solid blue (opacity 0.55), so the child cannot see the shadow that proves the prediction.

- In `level.js`, in `clear()`, inside the five-second clock tween (`step('clock')`), set the patch's opacity to `0.55` while `k < 0.75` and to `0.55 - 0.40 * ((k - 0.75) / 0.25)` after that, so that it ends at `0.15`. The patch then reads as a thin blue wash with the dark shadow lying exactly inside it.
- The fade-out after `W-sh-right` starts from `0.15` and not from `0.55`.
- The `SHOTS.shade` picture is taken after this, as now.
- In `park.js`, at `P.time(1)` the picture must not be duller than at 10:30. Raise the fill light at midday until the cream wall of the house under the orange roof is no darker at 12:00 than at 10:30 (compare one pixel of that wall in `15-predict` and `17-right`; it may be up to 5% lighter and must not be darker).
- Done when `17-right` shows a dark shadow under the bench and Gran with a pale blue wash round it, and the houses are as bright as in `15-predict`.

### 3. The two choices in scene 6 must look and act like things to press

The two picture cards are pale paper with a pointer cursor and a tilt, but pressing one does nothing; only the thin yellow dashes on the grass can be pressed, and Mina partly hides one of them. This breaks the rule that only pressable things look pressable.

- In `level.js`, in `decide()`, give each card a click: `cards[n].el.onclick = () => chosen && chosen(n);` and set `cards[n].el.dataset.pressable = ''` and `role="button"`.
- In `start-here.css`, `.plates .plate.choice` becomes a yellow button: `background: var(--ui-sun); border: 3px solid var(--ui-ink); border-radius: 10px; box-shadow: 0 5px 0 var(--ui-ink); cursor: pointer;` and on hover `background: #ffdc78`. Remove the tilt on hover. The picture inside keeps its size.
- Both cards bob gently while they wait: 4 pixels up and down over 1.6 seconds, the second card half a period behind the first. Neither has the travelling outline, because neither is the more likely press.
- The outlines on the grass stay pressable. Draw their dashes 1.6 times as thick as now.
- Move the children's standing place so that neither child covers an outline: `AT.kids` in `park.js` becomes `[1.25, -0.6]`. Check in `18-decide` that both outlines are whole; if a child still covers one, move `AT.kids` back by a further 0.5 in z, once.
- The play script presses the left card in the straight route and the right outline in the careless route, so that both ways are proved.

### 4. "Skip the introduction" moves out of the row of buttons

In scene 5 the skip button stands first in the row of word buttons and looks like a fourth answer. During every wait it is the only yellow thing on the screen, beside the place where "Next" has just been, so a child who clicks again leaves the game by accident. In the last scene it stands beside "Go to my mission" and means nothing.

- In `level.js`, `band()` no longer puts `skip()` in the tray. One skip button is made once and appended to `$('view')` with the id `skip`.
- In `start-here.css`: `#skip { position: absolute; left: 16px; top: 16px; z-index: 4; }`. It keeps the class `small`, its yellow fill and its words, and it never moves or shines.
- It is hidden from `step('closing')` onward and whenever `gone` is true.
- The tray's row in scene 5 then holds only the three word buttons. Change the comment at the top of the band's section to match.
- Done when no picture shows the skip button in the paper band, `10-gap` shows exactly three buttons under the sentence, and `--skips` still passes from every scene up to scene 6.

### 5. Florence speaks at the clue and after the swing is placed

The band is empty in `09-clue` and in `19-chosen-room`. Both are moments where the lesson should be said once, plainly.

- In `find()`, the close-up's `press('W-sh-next')` becomes `press('W-sh-next', { say: 'W-sh-clue-f' })`.
- In `decide()`, the last `press('W-sh-next')` becomes `press('W-sh-next', { say: 'W-sh-chosen' })`.
- Add both ids to `words-check.mjs`.
- In scene 4, make Gran easier to find before the press: under the travelling ring, lay a flat yellow disc on the grass at her feet (radius 0.95, colour `--ui-sun`, opacity 0.55, at height 0.03), shown while `RINGS.gran` is true and hidden after.

### 6. The offer picture shows the family

`offer.jpg` and `offer.webp` show Florence and a loaded cart and no people. It is the first picture a new child sees of Game 0, on the offer sheet and on the start page card.

- In `level.js`, when `OFFER` is true: show Gran, Mina and Joss standing on the path, facing the camera, at `[1.5, 7.2]`, `[2.4, 7.3]` and `[3.2, 7.4]`; Gran in the pose `lean`, Mina in `stand`, Joss in `stand` with the ball visible in front of him at height 0.55. The cart stays loaded, and Florence waves as now.
- The offer camera becomes `eye: [0.25, 1.6, 13.5], at: [0.25, 1.05, 0], fov: 38`.
- Done when one picture at 800 by 450 shows Florence, the whole cart and the three people, each whole and none covering another. If one is cut off or covered, move the three people together by up to 0.4 in x, once.
- Make `offer.webp` again from the new picture, and run `offer-check.mjs` again.

### 7. The gate sign is whole in the closing view

In `20-closing-1` and `21-bye` the sign's "12:00" is cut by the right edge.

- In `closing()`, the glide's `at` becomes `[-1.0, 0.5, 0]` (from `[-2.0, 0.5, 0]`).
- Done when the sign's right edge is at least 16 pixels inside the picture at both sizes and Gran on her bench is clear of the three paper lines. If the sign is still cut, raise `at` x by 0.3 at a time, to `-0.1` at most.

### 8. Music

- `level.js` imports `playPiece` from `../game/music.js` and calls `playPiece('summer-park', 0.16)` on the child's first press (the "Next" of scene 1), because a browser starts music only from a press.
- It respects the choice already remembered on the device (`eco-town-music`). Game 0 gains no music button of its own; the button is on the map.
- Stop the piece with the module's own stop call in `leave()`.
- In `PENDING-EDITS.md`, check that edit 6's pattern for `build.mjs` is enough: the music files come with `concepts/game/`, which the site already holds.

### Left as it is

The sign's place on the map, the words on every existing button, the three word buttons and their order, the single sentence `W-sh-again` for both wrong words, the temperature staying at 29°, and the length. None of these needs a change.

## Words needed

These are for the writer. They follow the house rules and the owner's word rules. Florence is never wrong, incomplete or unsure and never says she can be. No sentence may say that she made a mistake or should have known.

| Id | Place | What it must say | Most |
|---|---|---|---|
| `W-sh-clue-f` | Florence, in the band, scene 4, while Gran's clue card is close | That this is a clue: Gran has just told them something that nobody had told Florence before, and now they can use it | 22 words |
| `W-sh-chosen` | Florence, in the band, scene 6, after the swing has hopped to the place the child chose. One sentence that is true for either place | That the swing is where the child decided and the family is enjoying the park; that the child, a person, made that choice | 22 words |

No other sentence needs to change.

## What was and was not checked

Looked at: the main sheet, eighteen pictures at full size across both routes and both sizes, the map sheet with two of its pictures at full size, the offer sheet with one picture at full size, all of `level.js`, the head of `start-here.css`, and every written sentence of Game 0. Not done: the game was not played, no sound was heard, the toys' responses were not tried, the read-aloud button was seen in one picture only, and none of the figures in the changes above has been rendered, which is why each carries its own test.

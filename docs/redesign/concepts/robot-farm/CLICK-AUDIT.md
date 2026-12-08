# Robot Farm: what can be pressed, and what is only told

This file records the owner's "pressable and clutter" change (7 December 2026) for game 4, Robot Farm. Each kind of thing on screen is sorted as pressable, told only, or toy, with what it was before and what it is now. The shared effects come from `docs/redesign/concepts/pressable/` and were not changed. Robot Farm's own wiring is in `farm/click.js` and `farm/click.css`; each level and the farm map start it with one call to `clickSetup`.

## How it is wired

Every level page and the farm map load `farm/click.js` after their own code. It does five things.

1. It marks everything that can be pressed (all buttons and the tap plates in the 3D picture) as waiting, and the main yellow button of the moment as "next". A sweeper runs four times a second and marks a thing "off" the moment it is hidden, used, chosen or no longer pressable, so its glow, shine and hop stop at once.
2. It marks Florence's words in the paper band as told, and the line "This is a trial level. Its words are placeholders." as a picture caption.
3. It shows the level's title for three seconds with `showTitle`, with "Robot Farm" above it, in place of the old top bar. Where the top centre of the first picture carries words or pressable things of its own, the title waits or is left out (see "Choices" below).
4. It puts a lure (a pulsing yellow ring, and a beam when there are three or fewer places) under each pressable place in the 3D picture. The lure stops when the place cannot be pressed or is out of sight. When a scene has more than three places side by side (the 24 plants of Weed Hunt), each lure is a thin ring about a third of the place's narrow side, its pulse grows to only about 1.3 times its size, it has no beam and fewer sparkles, so that no ring touches its neighbour and the plants and soil stay in sight. Water Predictor has no lures: its beds keep their own yellow edge and flag badges.
5. It hides the old corner chip and step counter.

## Pressable things

| Kind of thing | Before | Now |
|---|---|---|
| Main yellow buttons (Start the belt, Send Digby, Test, Finish) | Yellow, with a dark edge and a hard shadow, no movement | Yellow, marked "next", with glow, shine and hop while they wait; still the moment they cannot be pressed |
| Quiet buttons of the kit (`.btn` without `sun`) | Cream with a dark edge, which looked like a sign | Yellow fill, because they can be pressed, with the waiting effects |
| Disabled buttons | Grey, still shaped like a button | Hidden (`visibility: hidden`), so nothing looks pressable that is not |
| Chosen plan or tried try (`.btn.try.on`, `.btn.act.chosen`, `.tt-try.on`) | Looked the same as an open button | Marked off: no glow or hop |
| Tap plates in the 3D picture (`.plate.tap`) | Yellow with a nodding animation of their own | Yellow, with the shared waiting effects in place of the nod |
| Places in the 3D picture (crates, plants, pots, the harvest rows) | No mark until the pointer was on them | A lure under each one: a pulsing yellow ring, a beam where there are few, and sparkles; the lure under the pointer is brighter |
| Weed Hunt's 24 plants that can be tagged | Each on a large flat yellow plate, so that the two rows became one yellow floor over the plants and soil | The plates are no longer drawn (they still mark each plant's place for placing the buttons); each plant has a thin pulsing yellow ring on the soil instead, which never touches its neighbour. The wrong plants in the result keep their red ring and get the same thin yellow ring, without the yellow plate they had |
| Water Predictor's six beds | A yellow edge round each bed and a yellow flag badge | Unchanged, and no lure: rings as wide as a bed covered the near beds in the first after pictures |
| Fern's speech bubble in Crop Doctor when it can be pressed (`.bub.fern.click`) | A bubble with a dark edge | Kept as a pressable: it keeps its ink edge and hard shadow and gets the waiting effects |
| Florence's answer cards in the Mission Debrief questions (`.dq-ans`, `.dq-picans`) | Cards with no movement | Marked "next" with the waiting effects; the picture answers have their own hop that keeps them in their place |
| Farm map signs that are open or played | Open signs yellow; played signs white | Both yellow and pressable; the open sign that comes next is marked "next" |
| The picture book plate on the map | A plate with a nod | Pressable, with the shared effects and no nod |
| The corner button (map and level) | Several small controls in a top bar | One round yellow button at the top left that opens a small menu |

## Told-only things

| Kind of thing | Before | Now |
|---|---|---|
| Florence's words in the paper band | A box with an edge | Plain words on the paper band, no box |
| Level title and step chip in the top bar | A dark bar across the top with a chip and a counter | Gone; the title shows for three seconds, then fades |
| "This is a trial level" line | A yellow pill | Plain small words (14 px) with a pale halo at the top right |
| People's speech bubbles (`.bub`, `.tt-bub`, `.bubble`, `.plate.speech`) | White with a dark outline and a dark tail | Pale ground and tail, no dark outline |
| Counters, readings and marks (`.count`, `.tt-count`, `.markrow`, `.sgn`, `.reading`, `.tank`, `.redx`, `.ans`, `.label`, `.idea .tried`, `.rf-gap`) | Pills and boxes with edges and shadows | Plain words or marks with no pill, edge or shadow |
| Names over people and Digby's eye (`.rf-eye .rf-name`) | A pill | Plain words with a halo |
| Signs on the farm map for places not yet open (locked) | Cream plate with edge and shadow | No fill, no edge, no shadow; the words keep a halo and the picture is partly grey |
| Paper cards (`.tt-signs`, `.mcard`, `.zoom`, `.big`, `.rf-page`, `.rf-field`, `.qcard`, `.jobs .job`, `.book`, `.pcard`, `#small`, the map's question box and book card) | Thick dark edge and hard shadow | Kept as paper, with a soft 2 px edge and no hard shadow |
| The first try kept beside the second (`.tries .before`) | Box with an edge | No edge |
| Opening: the town plates | Plates with edges | Plain words; the coloured part is coloured text |
| Crop Doctor: the calendar page (`#cal .page`) | Box | Plain |
| Water Predictor: the forecast (`.forecast`) | A pill on a stem | Plain words, the time in figures in dark ink; the stem is hidden |
| Water Predictor: the chalk diary (`.diary`) | Thick frame | Kept as a board with a 2 px frame |
| New Season Harvest: the season sign (`.season`) | Pill | Plain |
| Counts on wooden stakes, boards and tags (Weed Hunt "Crops pulled by mistake: 4", Crop Doctor "Doses wasted: 1", New Season Harvest "Ripe apples left behind: 2") | Wood boards on posts with a dark edge and a hard shadow, which looked like buttons | Plain dark words at 18 px with a strong cream letter halo; no board and no post |
| The marks under the counts ("Crops kept safe", "Weeds cleared", "Blight stopped", "Nothing wasted") | Small paper pills with the tick or cross | Plain dark words at 18 px with the strong halo, the tick or cross beside them |
| Empty answer card in the debrief (`.dq-card.is-empty`) | Box | Plain |

## Toys

The toys of each level (the animals, Nell, Pip, Digby, the scarecrow, the hens and the other things that react to the pointer) were left as they were. They have no yellow, no button look and no lure, so they stay toys.

## Clutter removed

The dark top bar of each level, with its chip, step counter and title, is gone. The map's top bar with "Start a new game" and "AI Lab start page" is gone; both now sit in the corner button's menu. Inside a level, "Farm map" and the music switch, which sat in the old bar of the joined game, also sit in that menu. The boxes round Florence's words, the pills round counters and names, and the hard shadows of told things are gone.

## Remaining boxes, and why

- The paper cards (the training book, the cards of the crop doctor, the enlarged cards, the job cards, the debrief cards) keep a ground, because the standard says paper keeps a ground; their edge is now soft and thin.
- The cork board, the chalk diary and the picture book keep their frames, because they are objects in the scene, not labels.
- The town number circles on the world map in the opening are kept, because they are part of the map picture.
- The picture box called "Digby's eye" in Weed Hunt keeps its frame, because it is a window onto what Digby sees.

## Choices made where the standard did not settle it

These are recorded for the owner and the director; none changes a word, a step or a record.

- The title shows for three seconds in Training Table, Weed Hunt, New Season Harvest and Harvest Supper. In the opening it waits until the child is in the farmyard, because over the world map it lay on the towns' names. The farm map, Crop Doctor and Water Predictor show no title, because at the top centre it lay over the Training Table sign, the greenhouse's "Day" sign and the flag badges of the far beds.
- The placeholder label at the top right is dark words with a strong cream letter halo (a solid cream edge round each letter and a soft glow), so it reads on bright skies. All other plain words that stand on the picture use the same halo.
- Weed Hunt's own words say "Click a plant on a yellow plate". The yellow mark is now a thin ring, not a plate. The words were not changed; the director or the owner may want "plate" to become "ring".
- On the farm map a sign now keeps 24 pixels from the left and right edges (it was 8), because the waiting hop tilts a pressable sign past its box.
- Played signs on the farm map are now yellow, because the child can press them to play again. The direction showed them with a white face. If the owner prefers white, they need some other clear mark of being pressable.
- The quiet buttons of the kit (cream before) are now yellow, because they can be pressed and yellow means pressable.
- Disabled buttons are hidden rather than greyed, so that nothing grey looks like a button.
- The standalone level pages have no corner button, because the joined game gives one. The opening, which runs inside the game in whole mode, has none either.
- The corner button holds the same controls as before. The map has no music switch, as before.
- With many places in one scene (the weed rows, the water beds) the lures are small rings without beams, so they do not hide the crops.

## Harvest Supper repair

The enlarged trade-off card showed only half of Florence's sentence, and "but" was read twice, because a separate "but" stood between the two cards while the second card already begins with "but". The plan's form is kept: card, "but", card. The separate "but" stays between the cards, and on the second small card its own leading "but" is hidden (the word stays in the page in a hidden span; it is not removed or reworded), so "but" is read once. The enlarged card now shows the whole sentence made from both cards, with its one "but" in the middle. No words were changed.

## Needs of the shared folders (not changed here)

- `pressable/`: the hop uses the `translate`, `rotate` and `scale` properties, which add to an element's own placement. Elements placed with `translate: -50% -50%` (the picture answers in the debrief) jump when the hop replaces that value. Robot Farm adds its own keyframe for them. The shared hop could keep an element's own translate, or skip elements that set one.
- `level-kit/kit.css`: the hover rule `.btn:hover { transform: translateY(-2px) }` replaces any transform a level uses to place a button. In Training Table it moved the belt button 83 px away from under the pointer, and the press missed. Robot Farm overrides it for `.tt-act`. The kit could use `translate` for the hover lift instead of `transform`.
- `level-kit/` styles for quiet buttons, disabled buttons, speech bubbles, chips and pills, and `debrief/` styles for the answer cards, are overridden locally in `farm/click.css`. A shared version of these overrides would save each game doing the same.

## Still weak

- In Weed Hunt the "Send Digby down the fourth row" button appears first in one corner and moves to its place once the camera has turned. A press made at the moment it appears can miss. The play script now waits and tries again, as the careless play already did; a child would simply press again, but the jump is still there. It was not added by this change.
- The thin rings in Weed Hunt read clearly in the strip, but they are quieter than the old plates; a child who looks only for big yellow shapes may take a moment longer to find the first plant.
- The shine that sweeps across a waiting button briefly pales its words in a still picture (for example "Send the truck to the city"). It lasts a fraction of a second.
- Crop Doctor's pots keep the level's own yellow plates under them, as before, with the lure on top.

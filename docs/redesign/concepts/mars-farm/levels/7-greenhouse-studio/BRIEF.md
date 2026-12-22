# Level 7: the creative activity, Mars Greenhouse Studio

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. No sentence for a child is written in this brief; W and N numbers refer to `../../WORDS-NEEDED.md`. Designed for about 9 minutes, and the child may stay for less or for longer. Port 9468.

The specification's approved direction, which is the owner's: "Mars Greenhouse Studio. Arrange crops, greenhouse decorations, light and water; change the AI's success measure and visibly watch crops grow within the short sandbox simulation. Optional: grow a varied harvest while using less water." Its rules for every creative activity also hold: no Discovery Points, no grading, no badge and no completion depend on it; changes can be undone; the world is saved by itself in the same browser, apart from the mission; the child can leave at any time; and a confirmed fresh start clears the creative world only.

## What this level is for

After forty-five minutes of careful thought, the child gets a dome of their own and nobody asks them anything. They lay out a garden, hang lights, set water, give Dibber any rule they like, press one button and watch it all grow. A child who wants to grow a beanstalk through the roof on purpose can do so, and it is funny, because now they know why it happens.

## Place, camera, time and light

- **Inside the Studio dome, the evening after the storm.** The sky through the glass is the dusty tan of a Mars evening, and where the sun is going down it is blue: a small white sun in a wide halo of blue. The child can switch to night, with stars and one small blue point that is Earth.
- **The camera** stands inside the dome, a little above a child's head, and looks down across the floor so that the horizon lies in row 110 of the 1280 by 530 picture (`hor: 110`) and the farthest row of floor tiles is at least 36 pixels deep; it stands higher if need be, and if both cannot be had the floor has one row of tiles fewer and the horizon stays. The sun is a white disc 14 pixels across at 620 across and 64 down, in a halo of blue about 170 pixels wide. Dibber hangs at 800 across or further right, and the string of lights and the bunting hang below 120 down, so that nothing crosses the sun. (Changed by `dome/ANSWERS.md`, 22 December 2026.) It does not move.
- **In the 1280 by 530 picture:**
  - **The floor** is a grid of 8 tiles by 5, drawn in perspective from 200 to 1080 pixels across and from 220 to 500 down. The nearest tiles are at least 110 pixels wide and 60 deep, and the farthest at least 70 wide and 36 deep.
  - **The shelf** stands against the left wall, from 14 to 180 across and from 90 to 520 down. Its side holds five tab tiles (N32): crops, decorations, light, water and Dibber's rule. Its front holds up to eight item tiles for the open tab. Every tile is yellow and raised, because every tile can be pressed. The lowest tile of the shelf is a basket for taking things away.
  - **The rule board** is at the right, from 1100 to 1266 across and from 80 to 430 down: a small Measure Frame with four short rods for N5, N6, N7 and N8, each taking 0 to 3 beads, and two extra cards that can be switched on or off, N9 and N10.
  - **The small tank** with its level and its line stands at the foot of the rule board, from 1100 to 1150 across and from 330 to 430 down.
  - **The grow button** (W206) is at the bottom right, from 1100 to 1260 across and from 445 to 515 down.
  - **Two small still buttons** are at the top right, from 1090 to 1266 across and from 14 to 62 down: undo (W207) and the fresh start (W208).
  - **Leila** wanders about the floor as company, at least 150 pixels tall, and steps off any tile the child is about to use. **Dibber** hangs small under the roof. Both are toys here: they answer the pointer, and neither is needed.

## What the child can do

- **Crops** (N33): tomato, red lettuce, potato, climbing bean, strawberry, pumpkin and sunflower. A click on an item tile lifts a seedling, which follows the pointer; a click on a floor tile plants it there in a small white pot. A click on a planted thing lifts it again, and a click on the basket takes it away.
- **Decorations** (N35): a string of small lights that hangs between two ribs, bunting, a bench, a wind mobile, a painted pot, a garden gnome in a space helmet, a second bee box, a small fountain, a ring of Mars rocks and a flag in the child's colour. They are placed in the same way. Lights and bunting are placed on the nearest pair of ribs.
- **Light:** four lamp colours (white, pink, violet and sky blue), three brightnesses, and the switch between sunset and night.
- **Water:** three ways of watering (mist, drip and off) and three amounts. The fountain and the mist are seen at once.
- **Dibber's rule:** beads on the four short rods and the two extra cards, changed with a click.
- **Growing.** The grow button runs a short growing of six seconds. Every crop grows by the same model as the mission, with the light and water the child set and the rule on the board, and Dibber flits about doing what the rule rewards. With N9 switched on, tomatoes and pumpkins swell. With N10 switched on, beans and sunflowers climb to the roof and press against the glass. With all beads on N7, everything stays small and the tank stays full. With a balanced rule, there is a little of everything. Afterwards baskets stand by the door, one for each crop that gave something, with a pictured heap and a figure, and the small tank shows what is left. The next press of the grow button starts the plants again as seedlings; the garden's layout and decorations stay.
- **The optional challenge.** A paper note in Yusuf's writing is pinned inside the door, from 200 to 290 across and from 120 to 200 down, with a yellow pin. A click opens it: W209, which invites the child to grow three different crops in one growing with the small tank still above its line. Nothing else mentions it. When a growing meets it, the bees fly a ring round the garden, Leila claps, and a paper garland appears over the door. Nothing is counted, nothing is awarded, and the garland goes with a fresh start.

## Step by step

1. **The invitation** (one page, name `invite`, `seen: 'marsfarm.studio.told'`). The child sees the empty dome in the blue sunset with one tomato already in a pot in the middle of the floor, so that it is not a blank. Florence: W210. `point()` rings the shelf and then the grow button. There is one "Next". On a later visit the garden is as the child left it and this page offers the shared way to skip.
2. **Free play** (name `play`). Everything above can be done in any order. Florence's band holds one sentence, W211, which says that the dome is the child's and that leaving is always possible. Florence says nothing else unless the child clicks her, and then she says what the rule on the board counts just now, exactly (W212, with one form for each card that can be in play, joined as whole sentences one after another).
3. **Leaving.** The story button W213 stands at the right end of the band from the first moment and is never held back. In the joined game it goes on to the closing when the closing has not been seen, and otherwise back to the dome map. The round map button leaves as well.

## Saving, undo and the fresh start

- The garden is saved after every change under `marsfarm.studio.v1`: `{ v: 1, items: [{ k, x, z }], strings: [{ k, a, b }], light: { colour, level, night }, water: { kind, amount }, rule: { beads: [p, g, w, h], big, tall }, garland }`. A broken or missing save gives the empty dome with its one tomato.
- Undo takes back the last change, up to twenty changes, and is shown only when there is something to take back.
- The fresh start asks once (W215b), with two buttons (W214 to keep the garden and W215 to clear it), and clears only this key.
- Nothing in the mission reads this key, and "Replay Mission" and the game's own new-game button leave it alone.
- If the shared shell for creative activities exists when this level is built, its saving, undo, fresh start and leaving are used in place of the level's own, with the same key.

## Where the words wait, and which press is the next one

One page waits for the child. Nothing else is said unless asked for. Names of items show only under the pointer. The next press is "Next" on the page, and after that nothing has the turning outline, because nothing here is the right thing to do next.

## Discoveries

None, and the discovery glass is hidden for the whole level.

## The record

This level writes nothing to `marsfarm.v1`. The joined game notes in `marsfarm.game.v1` that step 7 has been opened, only so that the dome map can show the Studio dome lit.

## Sounds

Summer Park plays. Every placing has a soft pot-on-tile note at a pitch of its own for each kind of thing; lights tinkle as they are strung; the fountain trickles; the mobile chimes under the pointer; growing uses the rubbery stretch for swelling things and a rising whistle for climbing ones; the bees' ring is a soft chord. Nothing here plays the kit's ding for a good result or the level tune, because nothing here is a result.

## The counts expected

This level says its own: "Next" presses 1; presses that only move on 1; no count of decisions; first action within 10 seconds.

## The sample path for `play.mjs`

"Next". Plant a tomato, a lettuce and a bean; string lights between two ribs; set pink light; set drip at the middle amount; put one bead on each rod; grow. Switch N10 on; grow; undo twice. Open Yusuf's note. Leave by the story button. Open the level again and check that the garden is as it was left. `--fresh` uses the fresh start and both of its buttons. `--challenge` meets the optional challenge and pictures the garland. The script confirms that the mission's record is byte for byte the same before and after.

## Names for `?at=`

`invite`, `play`, `crops`, `decor`, `light`, `water`, `rule`, `grown`, `tall`, `big`, `night`, `note`, `garland`, `fresh`, `saved`.

## Finished when

- The blue sunset through the glass is true to Mars and is a picture to be proud of, and night shows Earth as one small blue point.
- Every tile of the floor can be clicked at both screen sizes, and a thing being placed stays exactly under the pointer.
- Every kind of crop and decoration is told apart at a glance and answers the pointer when it is only looked at.
- A growing with N10 switched on sends a beanstalk to the roof, and it is funny.
- Undo, the fresh start, leaving and coming back all work, and the mission's record is never touched.
- No discovery is made, no result is marked, and nothing here says well done for anything but the garden itself.

## The three things most likely to go wrong

1. The floor is too flat to the eye and tiles at the back cannot be hit. Keep the 25 degrees and the sizes given, and check the back row at 1280 by 720.
2. There is too little to do for nine minutes. Seven crops, ten decorations, four lights, three waters and a rule give enough, provided each crop really looks different under each rule; check a picture of every crop under N9, under N10 and under a balanced rule.
3. It turns into a second lesson. Florence stays quiet, Yusuf's note is the only task, and it is optional.

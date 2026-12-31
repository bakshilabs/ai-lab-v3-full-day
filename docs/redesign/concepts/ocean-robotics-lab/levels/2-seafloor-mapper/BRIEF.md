# Level 2: Seafloor Mapper

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Sentences are named by their numbers in `../../WORDS-NEEDED.md`. Names in square brackets are working names. About 8 minutes.

## What this level is for

The child paints an unknown piece of seabed with sound and watches a model of it grow. Behind every tall thing the sound leaves a gap. Plotter fills each gap with a guess, and some of its guesses are wrong. The child chooses where to look again, and at the end some of the map may honestly still be blank. The record: "making the difference between measured areas and unknown areas visible".

## Place, camera, time and light

- **The dry lab at 11:00.** Daylight falls through two round windows and slides slowly over the wall as the ship rolls. The camera is at seated eye height at the south edge of the sonar table.
- **The sonar table** fills the middle: a dark glass table on which the North Slope is drawn as a grid of ten squares by ten. It begins as flat pale paper with a hatched pattern, which is the look of "not scanned". A small model of Puffin, 70 pixels long with a yellow ring, sits on a rail that runs round all four sides.
- **Callum** sits at the left, head and shoulders at least 280 pixels high, with his mug. **Plotter** stands at the right far corner of the table with its pen arm over it.
- The camera opens on Callum's hands and rises to the table in two seconds. Two round yellow arrow buttons at the table's near corners turn the table a quarter turn; the turn takes one second and cannot happen while something is held.

## The arrangement in the picture of 1280 by 530

- Callum: 20 to 240 across, 140 to 530 down.
- The table: 260 to 930 across, 100 to 500 down. The near row's squares are at least 62 pixels wide.
- The turn buttons: at 290 and 900 across, 470 down, 56 pixels each.
- The evidence column, 950 to 1280: the legend card from 24 to 150 down (it can be opened, so it has a yellow tab); the battery bar of 36 cells from 160 to 200 down; the three counts from 210 to 320 down, each a full phrase with its figure (squares measured out of 100, squares that are Plotter's guess, squares not scanned); a close look opens from 330 to 520 down.
- The tray: [hover scan], [show each sweep] and the story button.

## The model, in `reef/sonar-model.js` (run; see `model-drafts/sonar-draft.mjs`)

The heights of the hundred squares, in levels 0 to 6, row 0 at the north and column 0 at the west:

```
1 1 1 1 1 2 2 2 2 2
1 1 4 1 1 2 2 3 3 2
1 4 0 4 1 2 2 3 3 2
1 1 4 1 1 1 2 2 2 2
1 1 1 1 6 1 6 1 1 1
1 1 1 1 1 1 1 1 1 1
2 2 1 1 1 1 1 6 6 1
2 2 2 1 1 1 6 2 2 5
2 2 2 1 1 1 1 2 2 1
2 2 2 1 1 1 1 1 1 1
```

The Blue Well is the 0 in row 2. The Gateposts are the two 6s in row 4 with the channel between them. The Hidden Ledge is the two 2s in row 7 between the 6 and the 5; it carries living reef.

- **A side sweep.** Puffin on a side's rail sends its fan across the table along the row or column it is beside. **A square is hidden from that side when any square between it and that side is at least two levels taller than it.** Every other square in the line is measured.
- **Pace.** A line is measured fully when Puffin spends at least 0.4 seconds beside it. Faster than that, the line comes "thin": its dots are sparse and pale, and it does not count as measured until it is swept again.
- **A hover scan** measures a block of three squares by three from above, whatever stands round it.
- **Battery.** 36 cells. Each line swept from a side costs one cell, thin or not. A hover scan costs six.
- **Plotter.** After each sweep, Plotter gives every hidden square the height of the nearest measured square in its line, and draws it as a dashed block with a small pen mark.

**Results that came out when the draft was run:** all four full sides together leave only the Blue Well hidden. The channel is hidden from the east and the west and seen from the north and the south. The Hidden Ledge is seen only from the south. Any three full sides leave the Well and one to three other squares hidden, and in three of the four cases one hover scan cannot reach both, so something stays unknown. The builder's `model-check.mjs` must print the same.

## Step by step

1. **Pages `told-1` to `told-3`.** Callum and the blank table (W-M1). What the hatched paper means, with a teal ring on the legend (W-M2). The page to try, with "Show me" (W-M3): the drawn pointer picks up Puffin and slides it along three squares of the south rail, and three lines of the map grow. [start mapping] (W-M4).
2. **`sweep`.** The child picks Puffin up and slides it along any rail, in either direction, as far as they like, and may carry it round a corner. As it passes each line, a teal fan crosses the table, a ring of sound travels out, and bright dots come back and stack into a column on every measured square, layer by layer, each layer one level, coloured by depth in five bands with a dark line at every level so that height reads without colour. Behind each tall thing a dark wedge shows where no dot came. A pace ribbon under Puffin is a solid teal line at a good pace and thin dashes when too fast. Cells of the battery bar empty one by one. When the child puts Puffin down, Plotter's pen scratches and the dashed guesses appear.
3. **`legend`, at any time.** A click on the legend's tab opens it: four small pictures with their names (a measured column, a thin line, Plotter's dashed guess, hatched paper) (W-M5 to W-M8). With the legend open, a click on any column replays its ping in the close look: the ring goes out, strikes, comes back, and the seconds it took become its depth in metres (W-M9). The end of that replay makes `map.legend`.
4. **`each`, when sweeps from two different sides exist.** [show each sweep] (W-M10) tints the squares: one pattern for the first side, another for the second, both where they overlap. This makes `map.angles`. A second press removes the tints.
5. **`guess`, at any time.** A click on a dashed block opens the close look: Plotter's bubble with its guess (W-M11) and Florence's fact that no echo came from that square, and which square the guess was copied from (W-M12).
6. **`hover`.** [hover scan] (W-M13) puts a yellow frame of three squares by three on the table, which follows the pointer and snaps to the squares. A click sets it; Puffin lifts off the rail, flies over and looks straight down; dots rain back from every square. If six cells are not left, the button is grey and Florence states how many cells a hover scan needs (W-M14).
7. **A guess is put right.** When a sweep or hover scan measures a square that was a dashed block, the block shakes, breaks into dashes and falls away, and the true column rises. If the guess was wrong by two levels or more and the scan was a hover scan or a sweep begun after the child had clicked that block, this makes `map.confirm`. Callum reacts. The Gateposts' "ridge" becomes two rocks and a way through; the Well's "mound" becomes a hole; the Ledge's "flat floor" becomes a shelf with small coral blocks on it.
8. **`empty`, held, when the battery is empty.** Florence states the three counts (W-M15). "Next".
9. **`two-pictures`, held.** Callum puts Puffin's camera picture of the Gateposts beside the sonar's shape of them (W-M16): the camera shows four metres of colour and an old net caught on the rock, and the sonar shows the whole shape in the dark and nothing of the net. Florence states both facts (W-M17). "Next".
10. **`result`.** The map stands as the child made it. Three lines stand in the evidence column, each a short name with its figure and then its mark (W-M18 to W-M20): squares measured; wrong guesses put right; squares still not known, which is marked with a dash and never a cross. Florence's sentence is chosen from the record (W-M21, three cases). If the Hidden Ledge was measured, a small flag in the child's colour stands on it. The tray shows [map it again] (W-M22) and [go on] (W-M23). Mapping again gives a full battery; the first map stays pinned small beside the new one.

## Which press is the next one

While pages show, "Next". During mapping nothing has the outline, because where to sweep is the child's decision. At held places, "Next". At the result, [go on].

## Raising the level here

- **Visual:** the model grows out of a dark glass table that reflects it; daylight moves across the lab; the columns have soft shadows on each other; Plotter's dashed blocks are plainly paper, not rock.
- **Interactive:** the child's hand is the survey. The fan follows Puffin exactly, the dots arrive as it passes, and the pace can be felt.
- **Effects:** the sonar sweep and its dark wedges; the layers stacking; guess and truth.
- **Experience:** the moments to tell a friend about are the "ridge" that falls apart into two rocks with a way through, and the hole that no side sweep can ever see into.
- **Sound and music:** a ping for each line, with a bright short echo from rock, a soft late one from mud and none from a shadow; ticks as dots stack, higher for higher ground; Plotter's pen; the paper flutter of a falling guess; the thinking music, sparse enough for the pings.

## The record

`map: { first, shown }`, each `{ squares: [100 values of 'measured', 'guess' or 'blank'], putRight, sides: [..], hovers: [[x, y], ..] }`. Ready-made: north, east and west swept fully, one hover scan on the Well, so the Hidden Ledge is still Plotter's guess. The chart table and levels 5 and 6 read `shown.squares`.

## Pictures to prove it

At both sizes: the blank table; a sweep half done with the fan and the wedges; a thin line beside a full one; the legend open with a ping's replay; the two tints; a dashed block clicked; the hover frame; each of the three guesses falling away; the two pictures side by side; the result with a blank left. Each discovery's slip as it appears.

## Finished when

`model-check.mjs` prints the results above; measured, guessed, thin and blank squares can be told apart in a grey picture; Puffin stays exactly under the pointer and the table never turns while it is held; nothing pressable lies in the top strip; a map with squares still unknown gets a dash and a sentence that says this is honest, never a cross; with the sound off the dots, wedges and counts tell everything.

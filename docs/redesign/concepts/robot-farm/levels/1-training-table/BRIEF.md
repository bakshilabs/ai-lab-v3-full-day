# Level 1: Training Table

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Every word in quotation marks below is a placeholder for the child's screen and is used exactly as written. About 8 minutes. Port 8842.

## What this level is for

The child teaches Pip to sort tomatoes into ripe, not ripe yet and rotten, and finds out that which examples go into the book matters more than how many. Eight copies of the same perfect tomato teach Pip almost nothing.

## Place, camera, time and light

- **Inside the red barn at 7:30 on the summer morning.** The great doors stand open on the left of the picture, and low sun comes through them in broad shafts with dust drifting in them. The rest of the barn is in cool brown shadow, with hay bales, hanging tools and swallows on a beam. Mog the cat sleeps on a bale.
- **The camera** stands at the near side of a long wooden table, at a child's eye height, looking across it. It never moves in this level. The table top fills the lower half of the picture.
- **Across the table** stand Pip, in the middle, at least 280 pixels tall from the table edge to its lamp, and Grandad Joe to the right of Pip, at least 330 pixels tall, with his glasses on. Nell comes and goes through the doors with crates. Biscuit's head and paws rest on the left end of the table. Pepper the hen walks in at the door now and then.
- **On the table**, from left to right: the crate of tomatoes to choose from, tilted towards the child; in the middle Pip's open picture book, drawn as a board with eight empty pockets under three painted headings, "Ripe", "Not ripe yet" and "Rotten"; and on the right the start of a short conveyor belt that runs away past Pip to three crates with the same three headings, and a small plank marked "Ask Grandad Joe".
- **The robot's eye** window sits at the top right of the picture, above the three crates, where nothing is dragged.

## The tomatoes and how Pip sees them

Traits: colour (green, half, red, brown, purple), size (small, medium, big) and skin (smooth, wrinkled, mouldy). "Half" is a tomato that is half green and half orange. Weights: colour 5, size 1, skin 2. Near pairs of colours, which add 2 in place of 5: green and half, half and red, brown and purple. Pip is not sure when the nearest example differs by 6 or more, or when two examples with different labels are equally near.

**The crate to choose from, 16 tomatoes.** Six are ripe and almost the same: red, medium, smooth (they differ only in their stalks). One is ripe, red, small, smooth. One is ripe, red, big, smooth. Four are not ripe yet: green medium smooth, green small smooth, green big smooth, half medium smooth. One more not ripe yet: half small smooth. Three are rotten: brown medium wrinkled, brown small wrinkled, and red medium mouldy (a red tomato with white mould on it).

**The fresh batch on the belt, 12 tomatoes**, in a mixed order fixed in the code. Ripe: red medium smooth twice, red small smooth, red big smooth. Not ripe yet: green medium smooth, green small smooth, half medium smooth, half big smooth. Rotten: brown medium wrinkled, brown big wrinkled, red medium mouldy, red small mouldy.

**The new crate in the second part, 6 Midnight tomatoes**, a kind that is dark purple when ripe. Ripe: purple medium smooth twice, purple small smooth. Not ripe yet: green medium smooth. Rotten: purple medium wrinkled, brown medium mouldy. **The second belt, 8 tomatoes:** purple medium smooth twice, purple big smooth, purple small smooth (all ripe), green medium smooth (not ripe yet), purple medium wrinkled (rotten), red medium smooth (ripe), brown medium wrinkled (rotten).

**Results that must come out** (proved by `farm/brain-check.mjs`):
- A book of the six same ripe tomatoes plus green medium and brown medium calls both mouldy red tomatoes ripe, asks Grandad Joe about both half tomatoes, and sorts 8 of the 12 rightly.
- A book with no rotten example never answers "Rotten".
- A book of red medium, red small, red big, green medium, half medium, brown medium wrinkled, red medium mouldy and green small sorts all 12 rightly.
- With any book that holds a brown wrinkled example and no purple example, Pip puts ripe purple smooth tomatoes in "Rotten".
- After one ripe purple smooth example and one rotten purple wrinkled example are added, Pip sorts at least 7 of the 8 on the second belt rightly.

## Step by step

### Part one: the first book

1. **The level opens live.** Grandad Joe tips the crate towards the child and the 16 tomatoes settle, each on a yellow plate. Florence: "Pip's book has eight empty pages. Each tomato you put in it becomes an example. Drag a tomato onto a heading: Ripe, Not ripe yet, or Rotten. You can also click a tomato and then click a heading." The first action is possible within 4 seconds.
2. **The child fills the book.** While a tomato is held, the three headings glow yellow and the camera is still. When the pointer is over a tomato in the crate, Grandad Joe says what it is in a small bubble by his head, for example: "That one is ripe." or "Not ripe yet. Give it a week." or "Rotten. See the mould?" The child decides the heading; if it differs from what Grandad Joe said, he raises an eyebrow and says "Hm. I would not call it that, but it is your book.", and the example stays as the child put it. Each example placed is a decision. A page can be emptied by dragging its tomato back to the crate or by clicking it and then clicking the crate. A counter on the book, plain and not yellow, says "3 of 8 pages used". Each time a tomato is placed, Pip leans in, the robot's eye shows it as a mosaic, and Pip chirps.
3. **When three pages are used**, the yellow button "Start the belt" appears in its own fixed place, on the belt's control box at the right of the table. Florence: "You can start the belt now, or give Pip more examples first." When all eight are used: "Pip's book is full. Start the belt to see what Pip has learned."
4. **The test.** The child presses "Start the belt". This causes something and does not count as moving on. The 12 fresh tomatoes ride past Pip in 11 seconds. Pip looks at each, the robot's eye shows the mosaic, Pip's lamp shows green or blinks blue, and Pip's arm flicks the tomato into one of the three crates, or sets it on the plank "Ask Grandad Joe" when Pip is not sure. Grandad Joe winces when a rotten tomato lands in the ripe crate and nods at a good one. Florence, while it runs: "Watch Pip's eye. Pip is finding the closest example in the book for each tomato."
5. **The result, evidence first.** The three crates tilt towards the child so that every tomato in them can be seen. Each tomato in the wrong crate lifts a little and gets a thin red ring. Tomatoes on the plank get a pale blue ring. Then a sign on each crate gives its count, for example "Ripe crate: 4 right, 2 wrong", and Florence says one sentence made from the same counts, for example: "Pip sorted 8 of 12 tomatoes into the right crate, put 2 in the wrong crate, and asked Grandad Joe about 2." The marks come last: a tick when all 12 are right or asked about, a dash when 1 to 3 are wrong, a cross when 4 or more are wrong.
6. **Inspecting.** Florence: "Click a tomato with a red ring to see why Pip got it wrong." Each ringed tomato is on a yellow plate. A click opens the match card: "What Pip saw" beside "Its closest example", with Florence's sentence, for example: "This tomato is rotten. But the closest example in Pip's book was a ripe red one, because both are red. Pip has no example of a red tomato with mould." or "Pip has no rotten examples at all, so Pip can never answer Rotten." Tomatoes on the plank can be clicked too: "Pip had never seen anything like this, so Pip asked a person. That was the right thing to do." If nothing was wrong, Florence says: "Pip sorted every tomato rightly. Click any tomato to see which example Pip used."
7. **Trying again.** Two buttons. In the action place: "Change Pip's examples". At the right end of the band: "Go on to the new crate" (moving on). "Change Pip's examples" returns to step 2 with the book as the child left it and all 16 tomatoes available. The next run of the belt plays at twice the speed, and Florence says: "This time the belt runs twice as fast." Earlier tries stay listed under the result as buttons, "First try", "Second try" and so on, each showing a small picture of its three crates, and each can be shown again without running. The result of the first run is written to the record at step 5 of the first run and never replaced.

### Part two: a kind Pip has never seen

8. **Nell brings a new crate.** She sets down six dark purple Midnight tomatoes. Nell, in a bubble: "These are Midnight tomatoes. They are purple when they are ripe." Florence: "Pip has never seen a purple tomato. What will Pip do with them? Start the belt and see." The yellow button "Start the belt" is on the control box. The second belt of 8 runs in 8 seconds.
9. **The result.** With most books Pip throws the ripe purple tomatoes into "Rotten". Grandad Joe clutches his cap; Nell puts her hands on her hips and laughs. Counts and Florence's sentence as before, then: "Click a purple tomato to see why." The match card: "These tomatoes are ripe. But they are dark, and the closest example in Pip's book was a brown, rotten one. Pip did not get worse. The tomatoes changed, and the book did not."
10. **Four more pages.** Grandad Joe slides four more pockets onto the end of the book. Florence: "Here are four more pages. Which of the new tomatoes should Pip have as examples?" The six Midnight tomatoes are on yellow plates. The child places up to four as in step 2, with Grandad Joe naming each. Each placed is a decision. "Start the belt" appears after one is placed.
11. **The second belt again**, at twice the speed. Result as before. Florence's last sentence is made from the counts, for example: "Now Pip sorted 8 of 8. Pip can sort purple tomatoes because you showed Pip purple examples." or, if mistakes remain, the count and "You can change the examples again, or go on." Buttons: "Change the new examples" in the action place and, at the right end, "Finish" (moving on).
12. **The end.** Pip rolls to the barn door with a full crate, Nell stacks it, and the book is hung on Pip's side. Florence: "Pip's book is ready. The next three robots are waiting in the shed." Button at the right end: "Play again" when opened by itself, or the words given by `?next`.

## What each choice changes

- Every example and its label decide every answer on both belts, through `farm/brain.js`.
- On the farm map: the book on the barn notice board shows the child's own pages; the stack of crates by the barn door has three crates if the last first-belt result had a tick, two for a dash and one for a cross; and Pip sorts at the barn door.
- In New Season Harvest, Pip's summer book is this book.

## The record

Field `table`: `{ book: [ { id, label } ... ], first: { right, wrong, asked }, last: { right, wrong, asked }, purple: { right, wrong, asked }, tries }`. `book` is up to 12 entries. Ready-made value: the eight-example book named in the third result above, plus one ripe purple and one rotten purple example, with `first` as `{ right: 8, wrong: 2, asked: 2 }`, `last` as `{ right: 12, wrong: 0, asked: 0 }` and `purple` as `{ right: 8, wrong: 0, asked: 0 }`.

## Sounds

Barn ambience with swallows; the kit's note, a little higher for each page filled; Pip's chirp at each example; the belt's soft rattle; a wooden knock for each tomato landing; the soft "bonk" for one in the wrong crate; "hm?" for one put on the plank; the ding for a result with a tick; the tune at the end.

## The four counts expected

Presses that only move on: 3 ("Go on to the new crate", "Finish", the last button). Decisions: at least 9 on the sample path (at least 3 examples, usually 8, and at least 1 new example). Longest wait: 11 seconds (the first belt). First action: within 4 seconds.

## The sample path for `play.mjs`

Fill the book with the six same ripe tomatoes, green medium and brown medium; start the belt; open the match card of a mouldy tomato; change the examples to the good book; run again; go on; run the purple belt; open a match card; add one ripe purple and the rotten purple; run; finish.

## Names for `?at=`

`fill`, `result`, `purple`, `pages`, `end`.

## Finished when

- Dragging and click-then-click both work for every tomato and every heading, and a tomato dropped anywhere else goes back to where it came from with a soft sound and a word from Florence: "Drop it on one of the three headings."
- A held tomato stays under the pointer, and no label, bubble or counter lies over a heading, a tomato or the belt's button.
- Every tomato in every crate can be seen and clicked after a run.
- Florence's counts equal the signs on the crates on every try.
- Pip and Grandad Joe are at the sizes given and react at every step.

## The three things most likely to go wrong

1. The tomatoes are too small to tell apart. Each must be at least 56 pixels across in the crate, and the mouldy, wrinkled, half and purple ones must be plainly different at a glance, in shape and marking as well as colour.
2. The result is a crowd of tomatoes in which the wrong ones are lost. Tilt the crates, lay the tomatoes in one layer, and lift the wrong ones.
3. Grandad Joe's bubble or the match card covers the book while the child is placing. Keep his bubble above his own head and open the match card in the upper left of the picture, over the barn doors, never over the table.

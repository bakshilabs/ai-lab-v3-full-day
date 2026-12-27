# Answers on Terrain Trainer

Written on 22 December 2026 by the design agent, who did not build this level. I looked at the contact sheets of the sample run, the careless run and the second visit at 1280 by 720 and the sample sheet at 1366 by 768, and at twenty pictures at full size at 1280 by 720. No code was run or changed. Where this file differs from `BRIEF.md`, this file wins, and the builder carries each answer out exactly, without design decisions of its own.

All places are given in pixels of the page at 1280 by 720, where the picture is 1280 by 530, and as shares of the picture where a thing must also be right at 1366 by 768. Colours named "in the picture" are measured from a saved picture, not typed into a material.

## 1. The proud test

1. **Is it long enough?** Yes. Five cards, the first test row, two ways of looking inside Beady and free retraining are about eight minutes, and nothing is padding.
2. **Does it need more activities or scenes?** No. The sort, the compare stand and the shelf are three different things to do, and the ending with Noor hands on to the next level. Nothing is to be added.
3. **Am I proud of it?** Not yet. The play is right and the numbers are honest, and the best moment (the crosses of the test row turning to ticks while the earlier rows stay in view) works. But four things would let a child down: the room is one pink, so nothing leads the eye; the compare stand is a blank slab that a child cannot recognise as "the stand" when Florence names it; the teal wash that is meant to show what Beady looked at is laid in a fixed corner of the picture and so shows nothing true; and the turning outline sits on "Keep this shelf" straight after a training that changed nothing, which steers the child to keep a poor shelf.
4. **Am I impressed by the experience?** Partly. The side view arriving after both answers, Beady's figure counting up, and the shelf coming forward are good. The look-inside phase is the weak part, for the reasons above. Nobody has seen it move or heard it.

What is best and must not be lost: the two trays in teal and plum with their labels, the dealt card with its yellow plate between two yellow-rimmed trays (it is clear at a glance what to press), the side view with its angle figure, the test row with its figures of 22 pixels, the earlier rows kept as strips, the yellow plate on Beady's chest, the drawer picture that tips up to show its side, and the shelf coming forward.

## 2. Faults and the exact change

Each repair is proved by a new single picture at both screen sizes in a new pictures folder. **Make F1 first and take one test picture of `?at=look` before doing anything else,** because every other picture depends on it.

### F1. The room is one pink (my test of the main session's impression: true)

The wall measures `#e1c3b8`, the table top `#dfb1a4` and the compare stand `#b7857e`, with Mars behind them at `#d58c7b`. The wall and the table are almost the same lightness, so the table edge is lost and the cards do not stand out.

- **The table top** of this level becomes darker and browner: it must measure between `#b07a70` and `#bc8479` in the picture (lightness 56 to 60 per cent, against the wall's 80). Do this in this level's `scene.js` by giving the table top its own material; change nothing in `basin/mats.js` and nothing about the wall, the window or Mars. The table's front edge keeps a strip 6 pixels high one shade darker, `#8f5d55` in the picture.
- After the change the cards (about `#dcbba8` and paler) and Beady's cream body (`#e9d8d1`) must be the lightest things on the table, and the white tray labels must still read. If the plum tray (`#781e41`) no longer stands out from the table, stop and report; do not change the tray.
- The wall, the teal band, the window and Mars are left as they are. They are the game's approved look.

### F2. The compare stand is a blank slab (the "large blurred rectangle"; true)

- **Before step 4 the stand is not in the picture at all.** It is not drawn in the three pages or the sort or the first test row, so Mars is seen whole under the simulator screen. At the start of step 4 (`?at=look`) Tomas reaches forward and the stand rises from the table over 0.4 seconds.
- **The stand is a teal frame with two cream slots.** The frame is the safe tray's teal (`#026d65` in the picture), from 38 to 62 per cent of the width and 40 to 62 per cent of the height as now. Each slot is a cream panel (`#f3e6dc` in the picture), 128 pixels wide and 112 high at 1280 by 720, 24 pixels apart, centred in the frame, with a shallow drawn foot under it so that it reads as a place where a card stands.
- **An empty slot is pressable whenever a card can be carried to it,** so it then has the yellow rim, the dark edge and the hard shadow of every pressable thing, 3 pixels wide. A slot that holds a card has no rim of its own (the card has the yellow edge). In the drawer phase, when nothing can be carried to the stand, an empty slot has no rim.
- The side views under the slots stay as they are.

### F3. The simulator screen is a dark void until something appears (the builder's point; true)

While the screen has nothing to show (the three pages, each card before it lands, and between the sort and the first test row), it shows the outline lander alone, centred, hanging with no ground line under it, in white at 40 per cent strength, about 90 pixels wide, rising and falling by 4 pixels every 2 seconds. No words, no figure and no ground. When a side view arrives, the ground draws in under the lander and the lander is set down on it at full strength, as now.

### F4. The teal wash shows nothing true

The wash for "shading" is a fixed rectangle at the lower right of every picture, and the wash for "smooth or speckled" is fourteen circles at made-up places (`basin/tiles.js`, line 23, and the dashed rectangle in `level.js`, `pictureOn`). A child comparing two cards sees the same patch on both and learns nothing. This answer allows this one change inside `basin/tiles.js` and nothing else there:

- **Pale or dark:** the wash covers the whole picture, as now, with the dashed dark edge round the whole picture, as now.
- **Shading:** the wash lies where the tile's own shading is drawn, and is stronger where the shading is stronger (alpha from 0 to 0.45 in step with the shading). There is no dashed rectangle. On a picture whose shading is below 0.15 there is no wash at all, which is true: there is no shading there for Beady to look at.
- **Smooth or speckled:** each wash circle is centred on one of the tile's own speckles or stones (the first fourteen), with the thin dark edge round each circle. A picture with no speckles has no circles.
- Check, as the brief asks, that the wash can be seen on e1 and on t4, and add t3 after training with d4, d6 and d7: its faint slope must carry a visible wash across it while e1 beside it carries none.

### F5. The three bars: labels run past their bars, and the bars are outlined pills

The names stand inside the bars, so "Smooth or speckled" is longer than its bar, and each bar is a rounded outlined shape, which only things that can be pressed may have.

- Each of the three rows is: the small drawing (20 pixels), then the name to its right in white words with a thin dark edge, 16 pixels, weight 700; and **under** the name a plain bar 9 pixels high with square ends, filled `#1f9e96`, with a 1 pixel dark edge (`#123c46`) and no shadow, no track and no rounded corner.
- The rows start at 17.7 per cent of the width (x 226) and at y 182, 212 and 242 (34.3, 40.0 and 45.7 per cent of the height); each row is 28 pixels high. A weight of 0.60 is 236 pixels (18.4 per cent of the width), so the bars at the start are 224, 149 and 173 pixels long and after d4, d6 and d7 they are 146, 118 and 161.
- When the bars slide to new lengths after a training, a dark tick 2 pixels wide and 13 high stays at each bar's earlier end until the next training, so the change can be seen after the movement is over.
- The block must stay clear of the shelf's frame above it, of Beady's confidence glass (which shows again during a training at x 256 to 320, y 270 to 336) and of the stand's cards, which begin at x 494. Picture it during a training to prove it.

### F6. The turning outline steers the child to keep a poor shelf

In the pictures "Keep this shelf" has the turning outline after trainings that left the row at 2 of 6. The rule becomes:

1. If the frames differ from the shelf Beady was last trained on (and at least one frame is filled, or the last training had a filled frame), **[Train again] has the outline and [Keep this shelf] is not shown.** This also settles point 5 of `QUESTIONS.md`.
2. Otherwise, if the newest row has more ticks than the first row, **[Keep this shelf] has the outline** and [Train again] is still.
3. Otherwise (the newest row is no better than the first row), **nothing has the outline;** both buttons are shown and still. The child's likely next act is to change the pictures, and rule 1 then applies.

No button appears within half a second at the place of the one just pressed.

### F7. Florence says the same thing twice when nothing changed

After a training that mends nothing she says the "none changed" case of W1.18 and then W1.20, which begins with the same statement. When W1.20 is true, she says W1.20 alone.

### F8. A good shelf followed by a poor one

Florence then says only the count (point 1 of `QUESTIONS.md`). A sentence is needed and is listed as W1.26 in `WORDS-NEEDED.md`. Until it arrives, leave it as it is. Rule F6.3 already keeps the outline off "Keep this shelf" in this case.

### F9. The counts beside the older rows (the main session's "words lying over one another": not true at full size, but too slight)

The lines do not overlap; that was the small sheet. They are 15 pixels with 18 pixels between lines and run from the dark window on to the pale wall, where thin white words are weak. Raise them to 16 pixels, weight 700, with a dark edge of 2 pixels (`#1a2238`), and keep each line level with its strip. To make room, the pitch of the older strips and their lines becomes 20 pixels and the simulator screen grows downward by up to 6 pixels when three older strips show (its lower edge may reach 35.2 per cent of the height); the newest row keeps its sizes. Leave the newest count at 22 pixels where it is. Words are not shortened: the older lines stay whole sentences of W1.25.

### F10. The shelf, when it comes forward, is still small

Its pictures are about 60 pixels wide, hardly larger than on the wall. When forward, the shelf fills 14 to 86 per cent of the width, each picture is at least 88 pixels wide, and the level-lander and tilted-lander signs at the left of the rows are at least 44 pixels wide. The empty frames keep their dark outline. The shelf must not cover Beady's plate or the band.

### F11. The ending: the real picture is partly behind Beady, and Beady does not look at it

Noor holds the real picture clear of Beady: the whole picture is seen, between 21 and 33 per cent of the width and 36 to 58 per cent of the height, in front of nothing but the wall, with her hand at its lower corner and not across its middle. Beady's lens turns to face the picture, its head tilts by 12 degrees, and the confidence glass is shown beside it with **no figure and no lamps lit** for this step only if the shared shell allows an empty glass; if it does not, show no glass, as now, and report. Noor's eyes are open. Her bubble stays where it is, which covers nothing now that the stand has two slots (check that it covers no card on the stand).

### F12. Cards hang outside the trays while the drawer is open

When the trays slide back, the small cards float above the tray rims and one hangs outside the plum tray. While the drawer is open no card's outline may pass outside its tray's outer rim in the picture: move the cards back with the tray by the same distance and, if needed, close them up to 4 pixels apart. Their size and figures do not change.

### F13. The band still gives the instruction after the card has landed

Between the card landing and the side view (about one and a half seconds) Florence's band still says "Carry the picture to the tray…". Leave it. The band may not be empty, the time is short, and the picture is where the child is looking.

### Leave as they are

- **Tomas** (the impression "small and half hidden": not true at full size). His head is about 100 pixels high, 19 per cent of the picture, his chest and arms show, and he looks up at the simulator when a side view arrives. Leave him.
- **The labels under the trays** are 18 pixels and read well; they will read better on the darker table. Leave them.
- **The small cards in the trays** carry a figure of 22 pixels and marks of about 14 pixels. They are a record of what happened, the same marks are large on the stand, and there is no room for larger ones. Leave them.
- **The dashed reference line with "10°"** on the simulator is the shared place's. Leave it.
- **Three sentences in a row that begin "It is now right about…"** are the writer's whole sentences used as written. Leave them; the writer may be asked later for a joined form (noted in `WORDS-NEEDED.md`).
- **Many yellow edges at once in the look-inside phase** (shelf, row pictures, tray cards, plate). Each can truly be pressed, and only the plate turns. Leave it.

## 3. The thirteen points of `QUESTIONS.md`

1. **A row that falls back.** New sentence W1.26; until it arrives, as now. See F8.
2. **Two pictures of the same kind on the stand.** Both side views open, and a new case of W1.15 is listed as W1.27. Until it arrives, Florence's last sentence stays, as now.
3. **The way on in "Looking inside".** Accepted as built.
4. **The plate pressed with no picture on the stand.** Accepted as built.
5. **Frames changed after the last training.** Changed: [Keep this shelf] is not shown while the frames differ from the trained shelf (F6.1), so the frames never jump back by themselves.
6. **The shelf when it is large.** The rule is accepted; its size changes (F10).
7. **Beady's mark on the lower left corner of small pictures.** Accepted.
8. **The older rows' counts at 15 pixels.** Raised to 16 pixels with a stronger edge (F9).
9. **The drawer drawn in this folder.** Accepted. Its walls must stay darker than the new table top by at least 12 points of lightness; if they do not, darken the walls to `#7a524e` and report.
10. **Tomas raised in this folder's `scene.js`.** Accepted.
11. **Noor's magnifying glass not shown while she holds the picture.** Accepted.
12. **`moveOn` is 2, not 3.** Accepted; the brief's 3 was a miscount.
13. **Tray cards cannot be carried while the drawer is open.** Accepted, with F12.

The builder's own four points: the stand's blank back is F2; the dark screen is F3; the 15 pixel words are F9; the label past its bar is F5; the missing sentence is F8.

## 4. For every later level

1. **Separate the surfaces by lightness before adding anything.** The table, console or ground that things lie on must differ from the wall or sky behind it by at least 15 points of lightness in the picture. Measure three points and report the hex values.
2. **No blank furniture.** A stand, screen or board that has nothing to show is either not in the picture yet, or shows a quiet resting state (F3). A thing Florence names must be recognisable as that thing at the moment she names it.
3. **A place where something can be put is itself pressable** and has the yellow rim while, and only while, something can be put there.
4. **A highlight must be true.** A wash, ring or mark that claims to show what a machine looked at is drawn from the same data as the thing it lies on, never at a fixed place.
5. **Charts are not buttons.** Bars have square ends, no shadow and no rounded outline; their names stand beside or above them at 16 pixels, never inside a bar that can become shorter than the name.
6. **The turning outline follows the child's interest, not the order of the buttons.** It never sits on the way out straight after a try that failed or changed nothing; then nothing turns until the child has changed something.
7. **A button whose press would do something other than its words say is not shown** (F6.1).
8. **Florence never says the same fact twice in one band.** Where two written sentences overlap, use the more exact one alone.
9. **Words on the picture that lie over a pale surface** are at least 16 pixels, weight 700, with a dark edge of 2 pixels; the smallest allowed anywhere is still 14.
10. **Every case that play can reach has a written sentence.** When the builder finds a case with none, it lists the number needed and shows the nearest true sentence already written, and never joins or invents one.
11. **Judge at full size.** The contact sheet made words seem to overlap that did not, and hid the wash fault. Open every picture that holds words on the picture at full size before reporting.
12. **Keep what works here:** evidence first and marks after, figures of 22 pixels, earlier tries kept in view, one yellow card between yellow-rimmed targets, and people who look at what is happening.

## 5. Not checked

The pictures at 1366 by 768 were seen only on their contact sheet, which shows the same arrangement. The runs with `--ats` and the mouse runs were not looked at. Nothing was seen moving or heard. The colours are single points sampled from one picture. Every figure in section 2 is an estimate from the pictures and is proved only by the new pictures; the darker table (F1) most of all, which is why it is tested first.

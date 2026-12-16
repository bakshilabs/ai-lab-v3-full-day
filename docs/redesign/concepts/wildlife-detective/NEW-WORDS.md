# Wildlife Detective: words needed after the first pass of repairs (12 December 2026)

The builder of the first pass of `game/BACKLOG-PLAN.md` wrote no sentence a child reads. Where the repairs needed a new button or a new reply, the builder used the plan's working names, or left the sentence that was already there in its place as a stand-in. Each entry below gives the plan's word number, where the words sit, what they must say, and what stands there now. None of the stand-ins should be released as final words. (The plan, section 14, names `game/NEW-WORDS.md` for this list; this file is at the place the builder's brief named. `game/NEW-WORDS.md` already holds one older entry for The Rescue Plan.)

## The Whole Picture (level 4), the ring (plan section 7, words G1 to G7)

### The buttons (G7)

The tray now holds these buttons. Their labels are the plan's working names, kept in `WORDS` in `levels/4-the-whole-picture/level.js` and marked "(builder)".

- "Smaller" and "Larger": make the ring smaller or larger by one step.
- "Undo": put the ring back where it was before the last change.
- "Start again": put back the first small ring in the middle of the picture.
- "This is the place": the main yellow button that confirms the ring.
- "Make it smaller": offered after a very large ring is confirmed.
- "Try again": offered after a ring that holds fewer than every kind is confirmed.
- "Go on": offered beside each of the two buttons above. This label was not in the plan's list; the builder used the plan's own words "Go on".

The five tray buttons fit on one line at 1280 by 720 with these labels. If the writer's labels are longer, the tray must be made larger rather than the words shortened.

### The confirming replies (G1 to G4)

When the child presses "This is the place", Florence says what the ring holds. The plan asks for a sentence built from `holds(r)` for each case. At present the reply is the sentence that already existed, built by `ringWords()` ("Your ring explains three of the four kinds of evidence: …"), followed in the large case by the existing `WORDS.large` ("The ring is very large. Can a smaller ring still explain all four?").

- G1: every kind inside and a small ring. Florence says that the ring holds every kind, and the level goes on to the dates. Stand-in: `ringWords()` only.
- G2: every kind inside but a very large ring (radius over 34). Florence says that a ring round everything shows nothing. Stand-in: `ringWords()` and `WORDS.large`.
- G3: fewer kinds inside. Florence names the kinds inside and the one outside. Stand-in: `ringWords()`, which names the kinds inside but not the one outside.
- G4: the plan counts four replies; the builder could not tell which fourth case it means beyond the three above, and left it for the writer and the design agent.

### The three opening pages (G5 and G6, and the page part of G7)

Not built in this pass, because `pages()` and `tryIt` are shared modules that are not yet made.

### Words that are needed but not shown yet

- The white words for the lifted ring (plan section 7, item 2, and shared plan I3): when the child clicks the move handle, the ring lifts and white words should say to click where it should go. The lift is built and works; no words are shown, because none exist.
- The line under the legend (plan section 7, item 4): "3 of 4 kinds of evidence are inside the ring". Not built in this pass, because it is a new sentence.

## Night Cameras (level 1) and The River at Dawn (level 7): the removed "Show the next picture" (plan section 4.1)

These sentences were removed and nothing replaces them. They are listed so that the writer and the design agent know they have gone.

- The button label `W.next`, "Show the next picture", in `levels/1-night-cameras/level.js`.
- The `next` sentence of each of the eight photographs in `PH` (they were in `level.js`, not in `photos.js` as the plan says), for example photograph 2: "In the next picture the animal's face is pointed …".
- In `levels/7-the-river-at-dawn/level.js`, the three evidence lines in `evidenceFor()`: "The next picture showed many more trout.", "The next picture showed a pointed face." and "The shape stayed in the same place for three hours."

No other sentence a child reads mentions the next picture now. `check()` in Night Cameras says the field guide sentence or the comparison sentence, as before.

## The River at Dawn (level 7), "Walk on" (plan section 10.1)

The footprints and the words "Walk on" are now one yellow button with the words inside it. Florence still says "Click the footprints to walk on." (`W.walk`). The words still fit, because the footprints are on the button, but the design agent may want them to name the button instead, for example by its words. No change has been made.

## Rain on the River (level 3) and Follow Ripple (level 2): the clocks (plan sections 6 and 5.3)

The 12:30 clock and the Tracker's clock ("20:40") were removed. They were figures, not sentences, and nothing replaces them. No new words are needed.

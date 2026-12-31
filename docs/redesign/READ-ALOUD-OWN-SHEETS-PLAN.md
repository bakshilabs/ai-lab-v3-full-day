# Read-aloud on the games' own sheets: plan for builders

Written on 31 December 2026 by a design agent, for the owner's instruction of that day (point 2 of "Complete all of these tasks"). It is a plan only. No game code was changed and nothing was rendered or played for it. It was made by reading the level code, the words files and the existing contact sheets.

The shared code is `docs/redesign/concepts/explorer/speak.js` and `speak.css`. This plan changes neither. Florence's band, the briefing card, the Mission Debrief, the question sheets, the postcard's fact and the creative invitation already have their buttons through shared code and are not listed here.

A builder carries this plan out without design decisions. Where the code turns out to differ from what a line below says, the builder does not choose: the builder follows section 1, and reports the difference.

All paths below are under `docs/redesign/concepts/`. Line numbers are those of 31 December 2026 and may have moved by a few lines; the function or class name is the true address.

---

## 1. The rule

### 1.1 Which sheets get a button

A sheet gets one speaker button when all of these are true.

1. It belongs to the game (a result sheet, a clue card, a report from a machine, a note, a page of notes, a person's speech bubble, a question for the class).
2. It holds at least one whole sentence, or a result line of four words or more that stands beside a tick, dash or cross.
3. The child needs those words to go on, or to understand what happened.
4. Its words are real text on the page. A paper that is drawn as a picture (a canvas or an SVG drawing) cannot be read by the shared code and gets no button; in every such case found, Florence's band says the same thing and has its own button.
5. It stays until the child's next press. A sheet or bubble that a timer takes away within seven seconds gets no button, as the discovery slip gets none.

These get no button:

- A label of one to three words, a name on a sign, a figure, a clock, a count, a tab, a tool plate, and white words on the picture that only name a thing.
- A button. The words of a button are its own name. The one exception is a row of choice cards or question cards, which is treated as one sheet (1.3).
- A sheet whose only sentence stands in Florence's band at the same moment.
- A sheet that already has a button from shared code.

### 1.2 One sheet, one button

- A row or pile of cards that belong together (three choice cards, a strip of earlier tries, a book of notes) is one sheet and gets one button, which reads the cards from left to right or top to bottom.
- Never two buttons on one sheet, and never a button on each line.

### 1.3 The calls

The pattern is that of stage 3 in Sky Routes, Rescue Crew, Rocket Base and Smart Port.

```js
import { speakable, speaker } from '<path>/explorer/speak.js';

speakable(sheet);   // case A: a sheet that is not a button and whose every word should be read
```

Call it after the sheet has its words and has been put on the page. If the sheet's contents are written again with `innerHTML`, call it again. Calling it twice does no harm.

```js
// case B: only some of the words are read (a sheet with a table of figures, or a row of cards that are buttons)
const s = speaker({ read: () => [...sheet.querySelectorAll('<the elements that hold the sentences>')] });
s.classList.add('spk-corner');
if (getComputedStyle(sheet).position === 'static') sheet.style.position = 'relative';
sheet.append(s);
```

Case B is needed whenever the words stand inside `<button>` elements, because `speakable()` passes over buttons. A speaker button must never be put inside another `<button>`: put it on the row or box that holds the cards. If a card that is itself a button stands alone, wrap it in a `<span>` with `position: relative` that takes the card's place and put the speaker in the span (as `planhold` in `wildlife-detective/levels/6-the-rescue-plan/level.js`, line 375).

```js
// case C: a whole sentence that stands on the picture with no paper under it
line.prepend(speaker({ read: () => line }));
```

### 1.4 Where the button stands

- **By default:** half over the sheet's top left corner. `speakable()` does this and moves the button inside by itself where an edge of the picture would cut it.
- **On a speech bubble:** on the top corner that is farther from the speaker's face and from the bubble's tail. If that is the right corner, add to the level's style file `.<bubble class> > .spk-corner { left: auto; right: -20px; }`.
- **If the button covers a word, a face, a mark, a pin or another button,** change its place in the level's own style file with a rule on `.<sheet class> > .spk-corner`, trying these in order and stopping at the first that covers nothing:
  1. wholly outside the sheet at its left, level with the top (`left: -44px; top: 0`), as in `rescue-crew/levels/1-triage-desk/level.css`, line 97;
  2. the top right corner (`left: auto; right: -20px`);
  3. inside the top left corner (`left: 4px; top: 4px`), with the sheet's left padding raised by 44 pixels on its first line or on the whole sheet, so that the words move right. The sheet grows or its words wrap; the words are never made smaller and never shortened.
- A sheet must never be cut, moved off the picture or laid over the map button, the discovery glass or "Pause" to make room. If none of the three places works, the builder leaves the sheet without a button and reports it.

### 1.5 Size and look

- The button is the shared one: round, 40 pixels, yellow with a dark edge. Its size, colour and picture are never changed in a game's files.
- It looks pressable and stays still. It never carries the turning outline of the next press and never gets the class `next`. The shared code already sets `data-press-ring="no"`; a builder must not undo that, and must check that the level's own "what is the next press" code does not pick up `.spk-btn`.
- It must not start a level's action. The shared code stops its click from reaching the sheet. Where a level listens on the whole picture with `pointerdown` in the capture phase, the builder checks in the proof (section 4) that a press on the button changes nothing but the reading.

### 1.6 What it reads

- The sheet's own sentences, unchanged, in reading order: a name first where the sheet shows one (a bubble's speaker), then the sentences, then any result lines from top to bottom.
- No words are added for the voice and none are left out, except as case B says: figures in a table, marks and pictures are not read.
- Nothing starts by itself. Only a press reads.

---

## 2. The seven newer games

Each item is one sheet. "A" , "B" and "C" are the cases of 1.3.

### 2.1 Community Planners (18 sheets)

In this game the sheets are made in many places but each has its own `id`, and each level puts them on one layer, `lay`. So each level gets one small watcher instead of a call at every place.

Add a new file `community-planners/yard/aloud.js` with one function, and use it in each level after `lay` exists:

```js
import { speakable } from '../../explorer/speak.js';
// aloud(root, selector): every element under root that matches the selector, now or later, gets a speaker button
export function aloud(root, selector) { const go = () => root.querySelectorAll(selector).forEach((e) => speakable(e)); new MutationObserver(go).observe(root, { childList: true, subtree: true }); go(); }
```

`speakable()` adds a child to the sheet, which wakes the watcher once more; the second call finds the button there and does nothing.

| Level | File | Selector given to `aloud(lay, …)` | What each is |
|---|---|---|---|
| Opening | `levels/0-opening/level.js` (bubble made at line 75) | `.bubble` | 1. A neighbour's bubble (`W.SAYS`). |
| Place Housing and Services | `levels/1-place-housing-and-services/level.js` | `#greta, #need, #list` | 2. Greta's bubble (lines 62 and 157). 3. The need card with its sentence `W.NEED` (line 72). 4. The result list, one sentence and a mark for each person (`listOf`, line 79). |
| Balance Green Space and Density | `levels/2-balance-green-space-and-density/level.js` | `#wish, #greta, #notice, #open:not(.bird), #list` | 5. A family's wish bubble (line 53). 6. Greta's bubble (lines 54 and 147). 7. The notice (`W.W76`, line 54). 8. The open list on the gate (line 52; the bird plan beside it is a drawing and gets none). 9. The result list (`listOf`, line 127). |
| Choose City Upgrades | `levels/3-choose-city-upgrades/level.js` | `#speak, #greta` | 10. A resident's bubble (`W.SPEAK`, line 59). 11. Greta's bubble (lines 60 and 123). |
| Resident Challenges | `levels/4-resident-challenges/level.js` | `#speak, #greta, #res` | 12. The resident's bubble (line 59). 13. Greta's bubble (lines 59, 139 and 151). 14. The result paper, one sentence for each person (`resultPaper` in `pics.js`, line 33). |
| Final Challenge | `levels/5-final-challenge/level.js` | `#wish, #list` | 15. A wish bubble (line 76). 16. The result list (`listOf`, line 104). |
| My Dream Neighbourhood | `levels/6-my-dream-neighbourhood/level.js` | `#note.open` | 17. The open note with `W.NOTE.text` (line 138). The shut note is a two-word heading and gets none. |
| Closing | `levels/7-closing/level.js` | call `speakable(p)` on the page `cp-page` (line 66) | 18. The page of notes "What you did". |

No button: the price board, the sign with its heading, the goal slip (a heading and pictures), the year sheet (season names and marks), the rack and the upgrade cards (pictures and names), name tags, the coins, the photographs.

Room: every bubble here has a tail set by `--tail`. Where the tail is within 60 pixels of the left end, the button goes to the top right corner (1.4). The result lists carry a red pin at the top; if the button covers the pin, use place 1 of 1.4.

Not read in the code for this plan: whether any upgrade card in level 3 or any large photograph in level 1 holds a whole sentence. If the builder finds one, rule 1.1 decides, and the builder reports it.

### 2.2 Space Station (14 sheets)

Two shared functions cover most of the game.

1. **Every person's bubble.** `station/level.js`, `bubble(words, o)` (line 38). After `layer.append(L.bub)` add `if (!o.brief) speakable(L.bub);`. Two callers take their bubble away by a timer and pass `brief: true` in their options: `levels/5-crew-combo/level.js` line 49 (four seconds) and `levels/6-station-expansion-day/level.js` line 56 (six seconds).
2. **Every result sheet.** `station/level.js`, `sheet(rows, …)` (line 40). Before `return s` add `speakable(s);` (A). This covers the result sheets of Docking Duel, Mystery Sample, Crew Combo and Station Expansion Day.
3. **Opening: the three cards for the Crew Board.** `levels/0-opening/level.js`, the box `op-cards` (line 43). The cards are buttons, so case B on the box `c`, reading `c.querySelectorAll('.op-card > span')`.
4. **Cargo Catch: Tomas's bubble.** `levels/1-cargo-catch/level.js`, `bubble(text)` (line 153): `speakable(bub)` (A).
5. **Cargo Catch: the rack's sheet.** Same file, `cc-sheet` (line 231). Case B, reading `sheet.querySelectorAll('p > span')`, so that the table of figures is not read.
6. **Spacewalk Fix: a close look.** `levels/2-spacewalk-fix/level.js`, `lookCard(k)` (line 63): `speakable(p)` after `column(p)`. Only the look that has a sentence (`W.look[k]`); the two-picture and corner looks (`sw-two`, `sw-low`) have none.
7. **Spacewalk Fix: Bobbin's card.** Same file, `card()` (line 67): `speakable(p)` (A).
8. **Docking Duel: the close look.** `levels/3-docking-duel/level.js`, `dk-look` (line 71): `speakable(p)` after `col.replaceChildren(p)`.
9. **Mystery Sample: the three questions.** `levels/4-mystery-sample/level.js`, `ms-ask` (line 89). The questions are buttons, so case B on the box `p`, reading `p.querySelectorAll('.ms-q')`.
10. **Station Expansion Day: the card beside a ring.** `levels/6-station-expansion-day/level.js`, `ed-card` (line 36): `speakable(card)` (A).
11. **Station Expansion Day: the figures paper.** Same file, `ed-fig` (line 77): `speakable(figs)` (A). Its lines are sentences from `W.e27`.
12. **Station Studio: the invitation card.** `levels/7-station-studio/level.js`, `su-card` (line 55): case B on `cardE`, reading `cp` only, because the card also holds a tab and three small pictures.
13. **Closing: the page of notes.** `levels/8-closing/level.js`, `cl-page` (line 25): `speakable(pg)` (A).
14. **Closing: the question for the class.** Same file, `cl-class` (line 31): `speakable(c)` (A).

No button: the pinned figures of the first run (`cc-pin`), the measures and the card of a crate (`cc-meas`, `cc-card`: labels and figures), the test card of jars (pictures), the close view of a sample (`ms-lens`: single words), the stickers, the strips of lanes (drawings), the clocks, the swatch paper, the colour and room plates.

Room: the evidence column of levels 2 to 6 stands at the right of the picture and its papers lie one above another. The default corner of a paper that is not the top one would lie over the paper above it; for the result sheet inside the column (`.sl-sheet`), use place 3 of 1.4 from the start.

### 2.3 Mars Landing (4 sheets)

Almost every word on this game's pictures is a white label, a name or a figure, and the result rows are two words each ("Stands level", "Clear of rocks"). Those get no button.

1. **Every person's bubble in parts 0 and 2 to 8.** `levels/shared/part.js`, `bubble(text, …)` (line 43): `speakable(b)` before `return b`. The bubble's tail is on the side named by `side`; the button goes to the top corner on the other side (1.4).
2. **Terrain Trainer: Noor's bubble.** `levels/1-terrain-trainer/level.js`, `tt-bubble` (line 174): `speakable(b)` after `layer.append(b)`.
3. **Expedition Studio: the album's first line.** `levels/7-expedition-studio/level.js`, `pages()` (line 68), the element `st-line` (`W7.23`): case C.
4. **Closing: the page of notes.** `levels/8-closing/level.js`, `cl-page` (line 25): `speakable(pg)` after `layer.append(pg)`.

No button: the cards of Terrain Trainer ("Safe to land", "Not safe to land"), every `told` word, the result rows of parts 2 to 6, the pinned cards, the gauges and warnings. The closing's question for the class stands in Florence's band and is read by the band's button.

### 2.4 Mars Base (14 sheets)

1. **Every person's bubble.** `levels/kit/kit.js`, `K.bubble` (line 63): `speakable(e)` after `layer.append(e)`. The name (`.who`) is read first.
2. **The two panes of a look inside a stage.** `hab/chain.js`, `lookInside` (lines 51 and 52): call `speakable(el)` only when `says[0]` or `says[1]` is not empty. A look with headings alone gets none.
3. **Sensor Hunt: the sensor's card.** `levels/1-sensor-hunt/level.js`, `openCard(r)` (line 119): case B on `c`, reading `c.querySelector('p')`, so that the figure and the card's buttons are not read.
4. **Sensor Hunt: the result strip.** Same file, `drawStrip()` (line 178). The cards are buttons: case B on `e`, reading `e.querySelectorAll('.try .txt > span')` and then `e.querySelector('.cost')`.
5. **Data Pipes: the paper on Emeka's board.** `levels/2-data-pipes/level.js`, `strip()` (line 53). Case B on `paper`, reading the `.line > span` elements of the last card only (the newest try); the three lines are the same on every card.
6. **Wrong Brain: the back of a brain card.** `levels/3-wrong-brain/level.js`, `lift(card)` (line 57): `speakable(note)` (A).
7. **Wrong Brain: the list of earlier runs.** Same file, `slim()` (line 47), used at lines 46 and 68. One button for the list: after the list is made, case B on the first slim's parent, with `spk-corner` placed on the first slim (wrap it as 1.3 says when the slims are buttons, line 68), reading every `.wb-slim > p` in order.
8. **Life-support Crisis: the three response cards.** `levels/5-life-support-crisis/level.js`, `responses()` (line 70). One button on the first card (`cards[0]`), case B, reading `.lc-card .resp > span` of all three.
9. **Life-support Crisis: the result paper.** Same file, `paper(q)` (line 85): `speakable(e)` where the paper is put on the page (A).
10. **Mars Base Studio: Commander Noor's idea card.** `levels/7-mars-base-studio/level.js`, the button `st-idea` (line 37). It is a button, so wrap it as 1.3 says and let the speaker read the button itself.
11. **Closing: Mei's notes.** `levels/8-closing/level.js`, `notes()` (line 36): `speakable(sh)` after `view.append(e)`.
12. **Closing: the question for the class.** Same file, `forClass()` (line 58), the element `cl-class`: case C, after its `textContent` is set.
13. **Closing: the sentence under the postcard's title.** Same file, `give()` (line 56), the paragraph `cl-idea` (`W.W260`): case C.
14. **The sentence shown while a storm is paused.** `levels/kit/storm.js` (line 13), the paragraph `mb-wait`: case C.

No button: every `K.tell` (figures and marks), the job and day headings of a run's paper, the tiles and the three backup cards of The Night Fault (pictures), the trail, the gauges, the Studio's book and post.

Room: item 13 puts a second button on the reveal sheet, whose fact already has one. If the two stand within 60 pixels of each other in the test picture, leave item 13 out and report it.

### 2.5 Mars Farm (4 sheets)

This game draws its papers as pictures (the log, the pot's picture, the evidence row, the trial board and its cards, the giant's photograph). None of them holds text that can be read, and Florence says each one in her band. So only four places need a call.

1. **Every person's bubble in parts 0 and 2 to 8.** `levels/shared/kit.js`, `P.bubble` (line 66): `speakable(BUB)` before `return BUB`.
2. **Every note in parts 2 to 8.** `levels/shared/kit.js`, `P.note` (line 68): `speakable(e)` after `layer.append(e)`. A note may have a bold heading and a sentence; both are read.
3. **Greenhouse Tuner: the bubble.** `levels/1-greenhouse-tuner/level.js`, `bubble(t, x, y)` (line 40): `speakable(BUB)`.
4. **Greenhouse Tuner: Dibber's note beside a plant.** Same file (line 74): `speakable(NOTE)` after `placeNote()`.

No button: the names that show under the pointer in the Studio (`gs-name`), the signs and counts, and all drawn papers.

Room: the bubbles have a tail at the left, right or bottom (`left`, `right`, `down`). For a bubble with the class `left`, the button goes to the top right corner.

### 2.6 Mars Signal Crisis (9 sheets)

Most papers here are drawn pictures. The text sheets are these.

1. **Every bubble in parts 0, 2 to 6 and 8.** `game/base.js`, `B.bubble` (line 45): `speakable(bub)` after its words are set. For `side === 'left'` the button goes to the top right corner.
2. **The pale strip with one sentence and its mark.** `game/base.js`, `B.strip` (line 48): `speakable(paper)` (A).
3. **Signal Chase: its own bubble.** `levels/1-signal-chase/level.js`, `bubble(text, side, x, y, w)` (line 162): `speakable(bub)`.
4. **False Orders: a result paper.** `levels/4-false-orders/level.js` (line 73), the paper `fo-result`: call `speakable(res)` at the moment its paragraph is added.
5. **Colony Blackout: a service's card.** `levels/5-colony-blackout/level.js`, `service(n)` (line 33): `speakable(open)` after the two paragraphs are added.
6. **Colony Blackout: a clipboard.** Same file (line 34), the second `cb-card`: `speakable(open)` after its lines are added.
7. **Colony Blackout: the result sheet.** Same file (line 55), `cb-sheet`: `speakable(sheetEl)` after its rows are filled.
8. **Colony Blackout: the second bubble at the end.** Same file (line 62), `b2`: `speakable(b2)`.
9. **The final challenge: an order laid large.** `levels/6-final-challenge/level.js` (line 52), `fd-paper fd-large`: `speakable(d)` (A).

No button: the tape, the drawer's word, the times, the route cards, the end box and photograph of Rover Rescue, the boards of Relay Repair, the log and screen of False Orders, the strips of Colony Blackout, the Network Builder's palette, the hand-over card of the closing (all drawings, figures or labels).

### 2.7 Mars Mayor (12 sheets)

1. **City Crisis: the counted strip.** `levels/2-city-crisis/level.js` (line 52), `cstrip strip`: `speakable(k)` (A). The paper of days beside it (`daysp`) is names and pictures and gets none.
2. **Resident Revolt: a resident's bubble.** `levels/3-resident-revolt/boards.js`, `bubble(n)` (line 14): `speakable(bub)` after `over.append(bub)`.
3. **Resident Revolt: the book of what was heard.** Same file (line 49), `need`: `speakable(pages)` (A); it reads each card's name and sentence in order.
4. **Resident Revolt: the sentence on the result board.** Same file, `showResult(w)` (line 27), the paragraph `what` (`W.W84`): case B on `low`, reading that paragraph only.
5. **Goes Too Far: the large order slip.** `levels/4-goes-too-far/level.js` (lines 16 and 20), `bigslip paper`: `speakable(slipCard)` at both places.
6. **Goes Too Far: the roll of orders.** Same file (line 20), `roll paper`. The orders are buttons: case B on `rollEl`, reading `rollEl.querySelectorAll('.order > span:last-child')`.
7. **Goes Too Far: the rule card's goal.** Same file (line 28), `rulecard`: case B on `card`, reading `card.querySelector('.goal > span')`.
8. **Goes Too Far: the count strip of a result.** Same file (line 43), `count strip`: case B on `cn`, reading `cn.querySelector('p')`.
9. **The final challenge: the sheet of orders.** `levels/6-final-challenge/level.js` (line 27), `sheet` with `.orders`: `speakable(s)` (A).
10. **The final challenge: the row of evidence cards.** Same file (line 42), the cards `evc`: one button on the first card, case B, reading the text `div` of every `.evc` in order.
11. **My Mars City: the three idea cards.** `levels/7-my-mars-city/level.js` (line 33), `cards7`: one button on `cardsOn`, case B, reading `cardsOn.querySelectorAll('.paper > span:last-child')`. A click on the row shuts the cards; the proof must show that a press on the speaker does not.
12. **Closing: the page of notes.** `levels/8-closing/level.js` (line 11), `dq-sheet notes`: case B on `s`, reading `s.querySelectorAll('p > span')`, so that the title is not read twice with the board's.

No button: the measures board (names and figures), the wall and its tabs, the two halves of a comparison, the three-word result names "Running well", "Staying safe" and "Trust", the lectern (the sentence being built stands in Florence's band), the choice plates, the rule book and the family sheet of the final challenge (pictures), the jobs line, the Studio's trays.

---

## 3. Games 1 to 12: the levels named in the comparison

| Game | Level | Result |
|---|---|---|
| City Streets | Traffic Detective | **1 sheet.** `city-streets/traffic-detective/part.js` (line 220): the three photograph cards in `#over`. One button on the first card, case B, reading each `.card.photo` (its caption and its line of minutes). The cards are pressed to choose, so the proof must show that the speaker does not choose one. |
| City Streets | Plan the Bus Route (`build-the-network`) | No sheet needs a button. The morning cards hold labels and counts, and Florence says each result in her band. |
| City Streets | The Shuttle Test | No sheet needs a button. The test pictures are drawings and the rows hold labels. |
| City Streets | Street Studio | No sheet needs a button. It has trays of pieces and no paper of its own; the invitation is shared. |
| Robot Farm | Training Table | No sheet needs a button. The bubbles of Grandad Joe, Nell and Kit leave by a timer after about three seconds (`bubble(el, text, sec)`, line 133), and the match card already has a button from `farm/eye.js`. |
| Robot Farm | Weed Hunt | No sheet needs a button, for the same two reasons. |
| Robot Farm | New Season Harvest | No sheet needs a button: its bubbles are timed (`bubble(who, text, sec)`, line 221) and its eye card has one. |
| Wildlife Detective | Night Cameras | **1 sheet.** `wildlife-detective/levels/1-night-cameras/level.js`, `spotterLabel(n)` (line 252): the spotter's sentence under an open photograph. Case B on the `.slabel` element after it is put on the screen, reading its `<b>` only. The ranger's bubble element in this level is never given words and gets none. |
| Festival Frenzy | Pick the Line-up (`1-swipe-the-line-up`) | No sheet needs a button. The level shows tokens, jars and pictures; every sentence is in Florence's band. |
| Impossible Inventions | Crazy Brief | **2 sheets.** `impossible-inventions/levels/1-crazy-brief/level.js`: (1) `bubble(anchor, text, o)` (line 95), only when `o.keep` is true, because the other bubbles leave by a timer; (2) the vet's card `ii-vet` (line 249), `speakable(vet)`, only if it holds text and not a drawing alone, which this plan could not see. The sample tickets are names and tags and get none. |
| Smart Port | Container Sort | **2 sheets.** `smart-port/levels/2-container-sort/level.js`: (1) Tally's bubble `cs-bub` (lines 162 and 178), `speakable(bub)` each time its words are set; (2) the three cards of `cs-cards` (line 179), which are buttons: one button on `cardsBox`, case B, reading `cardsBox.querySelectorAll('.cs-card > span')`. The slips are labels and values and get none. |
| Operation Surprise | Cake Smuggler | **1 sheet.** `levels/1-cake-smuggler/level.js` (line 169), `cs-sent`: the result sentences on the picture. Case C on the first paragraph, reading every `p > span` of `sent`. |
| Operation Surprise | Guest Pass Dash | **1 sheet.** `levels/2-guest-pass-dash/level.js` (line 484), the papers `gp-paper` of the result. One button on the first paper, case B, reading the `p` of every paper in order. |
| Operation Surprise | Secret Spill | **2 sheets.** `levels/4-secret-spill/level.js`: (1) the scroll `ss-scroll` (line 359), `speakable(scrollEl)` when it is shown; (2) a note `ss-note` (line 439), `speakable(n)`. |
| Operation Surprise | Surprise Countdown | **2 sheets.** `levels/5-surprise-countdown/level.js`: (1) the two sentences `sc-counts` (line 585), case C on the first, reading both; (2) the closer look `sc-closer` (line 596), `speakable(closerEl)`. |
| Operation Surprise | Surprise! | **1 sheet.** `levels/6-surprise/level.js` (line 251), the second page `os6-page2`: `speakable(p2)` when it is shown, as Rocket Base does for its second page. |
| Operation Surprise | Party Studio | No sheet needs a button. The party list in levels 1, 2, 4 and 5 is a drawing and gets none. |

**Openings, closings and creative plays of games 1 to 12.** These were not read one by one for this plan. The rule of section 1 applies to them as it stands. In each, the shared parts (band, briefing, debrief, questions, postcard, invitation) already have their buttons, so what can be left is a person's bubble or a page of notes. A builder who is in a game for the levels above also opens that game's opening, closing and creative play, lists every paper or bubble that holds a whole sentence and stays until the next press, gives each a button by 1.3, and names them in the report. This is a listing by a fixed rule, not a design decision.

---

## 4. How a builder proves it

For each game the builder writes one script, `game/speak-shots.mjs`, and runs it with plain node. It uses the pretend voice of the shared checks:

```js
import { pretend, VOICES } from '../../explorer/speak/serve.mjs';
// before the page opens:
await context.addInitScript(pretend, { voices: VOICES, ms: 300 });
```

For every sheet in this plan the script does the following, at 1280 by 720, and for the first sheet of each level also at 1366 by 768.

1. It opens the level at the step where the sheet shows (the level's own `?at=` word, or the level's play script up to that point).
2. It takes one picture of the whole screen with the button at rest, named `<level>-<sheet>.jpg`, into `game/pictures/read-aloud/`.
3. It checks by measuring that the button is wholly inside the picture, is 40 by 40 pixels, and overlaps no other button, the map button, the discovery glass or "Pause".
4. It presses the button, waits until the pretend voice has ended, and compares `window.top.__said` with the sentences the plan names for that sheet, taken from the game's words file. They must be the same sentences in the same order, with nothing added.
5. It checks that the press changed nothing else: the level's step is the same, no card was chosen, no sheet was shut, and the element that carries the turning outline is the same as before the press.
6. It opens the same step once more with no voices (`voices: []`) and checks that no button shows and that the sheet looks as it did before this work.

The builder then makes one contact sheet of the pictures (`game/pictures/read-aloud/sheet.jpg`), runs `node speak/speak-check.mjs` and `node speak/browser-check.mjs` from `explorer/` to show the shared code is unharmed, plays the game whole once, and adds a section "Read-aloud on own sheets" to `game/NOTES.md` that lists each sheet as done, moved (with which place of 1.4), or not done and why.

A reviewer looks at the contact sheet first and opens a picture at full size only where a button seems to touch a word, a face or another button.

What this cannot prove: how the voice sounds on a classroom laptop. That still needs a person.

---

## 5. Counts

| Game | Sheets |
|---|---|
| Community Planners | 18 |
| Space Station | 14 |
| Mars Landing | 4 |
| Mars Base | 14 |
| Mars Farm | 4 |
| Mars Signal Crisis | 9 |
| Mars Mayor | 12 |
| City Streets | 1 |
| Robot Farm | 0 |
| Wildlife Detective | 1 |
| Festival Frenzy | 0 |
| Impossible Inventions | 2 |
| Smart Port | 2 |
| Operation Surprise | 7 |

Several items are one call in a shared function and reach many screens, so the number of calls is smaller than the number of screens that gain a button.

## 6. New sentences for the writer

None are needed. The two words of the button ("Read this aloud", "Pause the reading") come from the shared code.

## 7. What is left open

- **Timed bubbles.** Bubbles that leave by themselves in a few seconds get no button under rule 1.1. A child who cannot read them has no way to hear them. Making such a bubble wait while it is read would be a change to each level's timing and is not in this plan.
- **Drawn papers.** Papers drawn as pictures cannot be read by the shared code. This plan relies on Florence's band saying the same thing. It was checked for Mars Farm and Mars Signal Crisis by reading the code near each paper, not for every paper.
- **Not verified in code:** the vet's card in Crazy Brief, the upgrade cards of Community Planners level 3, and the openings, closings and creative plays of games 1 to 12.
- **Two buttons close together** can happen where a bubble and a card show at once, or on Mars Base's postcard (item 13). The proof's third check catches an overlap, but not a crowded look; the reviewer judges that from the contact sheet.

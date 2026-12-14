# New words needed (proud plan, round 1)

The builder made the places for these words but did not write them. A writer writes them; the builder then puts them in. Each entry says where the words appear, what they must say, and how much room they have.

## 1. How many jars are left, under each small picture of the night (Blackout Challenge, item 11)

- **Where.** In Blackout Challenge, under each small picture of the night in the result strip, and in the older strips kept above it after "Try again". The place is the row built by `rowOf` and `rowHtml` in `levels/5-blackout-challenge/level.js`. At present the row shows the icons of what was dark and, at its right end, the number of jars left as a plain figure in `<b class="nj">`, with no words.
- **What the words must say.** How many of the city's jars are still holding light at the end of that part of the night. Three forms are needed: one for several jars (with the number), one for exactly one jar, and one for no jars left.
- **Room.** About 80 pixels wide in the current strip, on one line, at 16 pixels high type (14 pixels in the older strips). If the words need more room, the row is made wider rather than the words shortened.

## 2. The sentence in the close view of the jars (Blackout Challenge)

- **Where.** In Blackout Challenge, in Florence's band while the camera looks closely at the row of jars and the child is asked to click one. Today the sentence is "Click the highest jar that is still glowing".
- **What the words must say.** The plan asks for this sentence to be rewritten so that it is clear which jar the child should click, and for the hint that follows a wrong click to agree with it.
- **Room.** One line, about 600 pixels wide, in Florence's band.

## 3. A sentence over the world map (opening), only if the owner chooses option b or c

- **Where.** Florence's first sentence over the world map at the start of the opening (`levels/0-opening/level.js`, the word `map`).
- **What the words must say.** See `QUESTIONS.md` question 14. Nothing is needed if the owner chooses option a.
- **Room.** Florence's band, two lines at most.

## 4. The two sentences under "The important trade-off" on the debrief board (closing, plan round 2, item 8)

- **Where.** In the Mission Debrief of the closing, the two cards under "The important trade-off", with the large joining word between them. The words are made in `levels/6-closing/debrief-pc.js`.
- **What is there now.** The joining word is shown once, large, between the cards. The second card's sentence no longer repeats it, so it now begins in lower case: "the Old Engine ran in … and made pollution." or "the Old Engine never ran." The first card ends with a comma.
- **What the words must say.** For each case the board can show (something waited and the Old Engine never ran; something waited and the Old Engine ran; nothing waited), how the first card should end and how the second card should begin, so that the first card, the joining word and the second card read as one thought with the joining word said only once. The writer also says whether the second card starts with a capital letter.
- **Room.** Each card is about 210 pixels wide at 1280 by 720, and grows only as tall as its words.

## 5. Backlog plan W39, W40 and W41: the forecast in Grid Balancer (not yet put in)

The first pass of the backlog plan made the forecast cards stand still, but Florence's sentence still changes at the start of every hour of the evening (`hourChanged()` in `levels/4-grid-balancer/level.js`). Plan section 7.3 points 5 and 6 replace it with these three pieces, which the writer has not written yet.

- **W39.** A second, bright line on the 20:00 card, shown after the 20:00 hour has passed on the first evening with the forecast. It must say what really happened at 20:00: no gust came. Room: one line inside a card about 175 pixels wide.
- **W40.** Florence's one sentence for the whole of an evening without the forecast: keep the balance level, and give the plants their lamps when there is light to spare.
- **W41.** Florence's one sentence for the whole of an evening with the forecast: the same as W40, and look one card ahead.

## Backlog plan, second pass (12 December 2026): words that are still missing

The builder of the second pass put in every sentence of `WORDS-BACKLOG.md` (W1 to W67) and of `docs/redesign/SHARED-WORDS-BACKLOG.md` that has a place. The places below have no written words yet, so the builder left them as described and wrote nothing new.

### 6. Weather Watch, the sentence about the "not sure" parts swaying

- **Where.** Plan section 9.2, the third opening page of Weather Watch, which points at the sky cards and says that a part marked "not sure" sways. `WORDS-BACKLOG.md` has no sentence for it.
- **What is there now.** The cards step shows its first sentence as a page with "Next" and then its second sentence (the present `W.cards`, split at its first full stop). Nothing is said about the swaying.

### 7. Blackout Challenge, the names of places inside the practice sentence (W51)

- **Where.** `levels/5-blackout-challenge/level.js`, `W.prPlaces` and `W.prBoth`, which name the places that waited in the practice ("{places}").
- **What is there now.** The level joins its own plate names (`W.names`) with commas and "and". They begin with a capital letter, so the sentence reads "The cost was that Tram depot had to wait" (picture `pictures/backlog-build/5-blackout/10-practice-lasted.jpg`).
- **What the words must say.** The name of each place that can wait as it stands inside a sentence (for example "the tram depot", "the glasshouses", "the Big Wheel").

### 8. Closing question 3, the evidence when nothing waited

- **Where.** `levels/6-closing/debrief-pc.js`, question 3, under Nurse Bao and Coach Dara. Plan 10.4 asks for "the plain words that nothing waited" when the child asked no place to wait during the storm.
- **What is there now.** Nothing is shown there in that case. Florence's reply already says "nothing waited".

### 9. Closing question 3, the names in the reply (W66, to check)

- **Where.** `levels/6-closing/debrief-pc.js`, `THE`. W66 gives the example "the glasshouses and the trams waited". For the other two places the builder used "the Big Wheel" (as in W62) and "the stadium". The writer should confirm or replace these two.

Items 6 to 9 above were answered by the writer on 14 December (`WORDS-BACKLOG.md`, "Added 14 December", A to D) and are now in the game.

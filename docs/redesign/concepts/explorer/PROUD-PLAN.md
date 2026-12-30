# The shared Explorer parts: plans for builders

This page holds the repair plans that a design agent writes for the builders of the shared parts. The newest section is the last one.

## Small faults: repair plan (30 December 2026)

This plan was written by a design agent that did not build the shared parts or the Mars games. It takes the faults that `docs/redesign/FUTURE-UPDATES.md` lists in its first three sections and that live in the shared folders (`explorer`, `world`, `debrief`, `pressable`, `mars-chapter/shell`) or in Space Station, Mars Base and Mars Farm. One fault, the farewell of Rocket Base, lives in Rocket Base's own closing level and is here because it was given to this plan.

Rules for the builder of every item:

- Paths are written from `docs/redesign/concepts/`.
- Pictures are taken at 1280 by 720 and at 1366 by 768, into a new pictures folder for this round. No older picture is deleted.
- A change to a shared file is proved in at least three different games, which each item names.
- The builder writes no sentence that a child reads. Where an item needs a sentence, its id is in the table "Words needed" at the end, and the item is not released until the writer's sentence is in `explorer/words-written.js`. No stand-in is ever shown.
- Sound, movement and glow cannot be judged on this machine, so no item asks for them to be judged.
- If a play script or a check looks for words or places that an item changes, the builder changes the script to match and says so in the notes.

### 1. Florence's band is empty behind the three choices and the replay question (every game)

**Where:** `explorer/finished.js`, in `finishedChoices()`. The picture that shows the fault is `explorer/rewards-demo/pictures/10-three-choices-1366x768.jpg`.

**Decision:** Florence says one sentence in her band while the three choices are up. The same sentence stays while the replay question is on its slip, because the question itself is on the slip and a second sentence in the band would repeat it. The sentence is new and comes from the writer (`W-choices-say`).

**The exact change:**

1. In `explorer/words.js`, add `'W-choices-say'` to `IDS`. The writer's sentence goes into `explorer/words-written.js` and `explorer/WORDS-WRITTEN.md`, as every other word does.
2. In `explorer/finished.js`, import `says` and `setTray` from `../level-kit/shell.js` and `keepBand` from `./sheet.js`.
3. At the start of `finishedChoices()`, keep the band and fill it: `const back = keepBand(); says([W['W-choices-say']]); setTray([]);`. `W` is `wordsWith(o.words)`, so a game may give a sentence of its own under the key `W-choices-say`.
4. Change `away` so that it also puts the band back: `away = () => { c.away(); back(); }`. `away()` is called before `onCreate`, `onReplay` and `onMap`, so whatever the game says next still wins.
5. Nothing changes in `askReplay()`. When "Start a new game" is pressed on a game's own map, the band already holds the map's sentence.
6. "My Discoveries" already keeps the band and puts it back (`reveal()` with `again`), so after "Back" the band shows the new sentence again. The builder checks this in a picture.

**Fallback:** if a game writes its own sentence into the band after it has called `finishedChoices()`, that sentence stays and nothing more is done for that game. If the writer's sentence takes more than two lines of the band at 1280 by 720, the builder does not shorten it and does not make the letters smaller; the band grows as it does for every long sentence, and the builder reports it.

**Proof:** in Eco Town, Smart Port and Mars Farm, each with a finished record, one picture of the three choices, one of the replay question, and one after "My Discoveries" and "Back", at both sizes. Each picture shows Florence's sentence whole in the band, no button in the band's tray, and the speaker button on Florence where the device has a voice. One more picture after "Go to the map" shows the game's own sentence back in the band.

### 2. The Passport's name under its round button on the maps is small and faint

**Where:** `explorer/passport.css`, the rule `.pp-says` (line 46). The picture that shows the fault is `explorer/passport/pictures/14-map-chapter-1-1366x768.jpg`: white words, 18 pixels high, on a pale sky.

**Decision:** the words stay white with a dark edge and without a box, as the owner chose on 8 December 2026. They become larger and their dark edge becomes a full edge on every side, so that they read on the palest sky.

**The exact change:** replace the rule with one that wins over `[data-told="picture"]`:

```css
.pp-open .pp-says { position: absolute; left: 50%; top: calc(100% + 12px); translate: -50% 0; opacity: 0; transition: opacity 120ms; pointer-events: none; white-space: nowrap;
  font: 800 21px/1 var(--ui-display, system-ui, sans-serif); letter-spacing: 0.01em;
  text-shadow: -2px 0 0 #141c30, 2px 0 0 #141c30, 0 -2px 0 #141c30, 0 3px 0 #141c30, -1.5px -1.5px 0 #141c30, 1.5px -1.5px 0 #141c30, -1.5px 2px 0 #141c30, 1.5px 2px 0 #141c30, 0 0 5px rgba(20, 28, 48, .8); }
```

The rule for showing the words under the pointer (line 47) stays as it is. Nothing changes in `pressable/pressable.css`, so no other label in any game changes.

**Fallback:** if the words reach past the right edge of the picture at 1280 by 720, anchor them by their right edge to the right edge of the music button (`left: auto; right: -110px; translate: none;`, then adjust the figure until the words end 14 pixels from the picture's edge). The size of the letters is not reduced.

**Proof:** with the pointer on the button, one picture each of the world map in chapter 1, the world map in chapter 2 and the map of Mars, at both sizes (the Passport's own `shots.mjs` already takes picture 14 this way; pictures 15 and 17 need the same hover). In each picture every letter of the name can be read at arm's length, the words lie over no sign and no button, and they end inside the picture.

### 3. The shared speaker button shows two bars while it reads

**Where:** `explorer/speak.js`, line 67, the table `PIC`. While reading, the button shows only two bars, which is the picture of Smart Port's own "Pause" for its clock.

**Decision:** the speaker's horn stays on the button in all three states, so that the button always belongs to the voice. While reading it shows the horn with two small bars beside it. This mirrors the paused state, which already shows the horn with a small triangle.

**The exact change:** in `PIC`, replace the value of `pause` with:

```js
pause: `${HORN}<path d="M16.6 8.6v6.8M20.6 8.6v6.8" stroke-width="2.6"/>`
```

Nothing else in `speak.js` or `speak.css` changes. The words under the pointer while reading are today "Pause"; the writer is asked for words that say what is paused (`W-speak-pause` in the table). The picture is changed whether or not the new words arrive.

**Fallback:** if the two bars are hard to tell apart at the button's 40 pixels, move them to `M17 8.2v7.6M21 8.2v7.6` with `stroke-width="2.4"`. If they still run together, keep the horn and draw one filled square in place of the bars (`<path d="M16.4 9h5.2v6h-5.2z" fill="currentColor"/>`), and report it.

**Proof:** with the pretend voice of `explorer/speak/`, one picture of the button waiting, one while reading and one paused, enlarged four times, in the read-aloud demo (`explorer/speak/demo.html`). Then one picture while reading in each of Smart Port (a sheet beside the port's own "Pause"), Rescue Crew and Sky Routes. In the Smart Port picture the two buttons must not look like the same control.

### 4. The farewell of Rocket Base says "All six games finished" on a record that has not finished all six

**Where:** `rocket-base/levels/6-closing/level.js`, line 297 (`chapterEl`) and line 119 (`allSix`).

**Decision:** the line is shown only when it is true on this device. Otherwise the chapter's name stands alone. No new sentence is needed. The lit world under the words stays as it is, because the story of the farewell is that the whole city is built.

**The exact change:** import `worldState` from `../../../world/state.js`. Before line 297 add `const ALL_SIX = worldState(null, { chapter: 2 }).next === null;` (the world's own test: it is true when every game of chapter 2 is finished on this device, and it follows `?worlddone=` for checking). Build the element as `<b>${WD.chapter}</b>` and add `<span>${WD.allSix}</span>` only when `ALL_SIX` is true.

The builder first checks that Rocket Base itself counts as finished at this moment of its own farewell (`mission('rock').complete(D)` has been called before the closing). If it does not, the test becomes "the other five are finished": `['fest', 'inv', 'surp', 'port', 'resc'].every(finished)` with `finished` from `../../../explorer/catalogue.js`.

**Fallback:** none is needed. If the chapter's name alone looks too high over the world, it keeps its place; nothing is moved.

**Proof:** two pictures of the world of twelve games in the farewell at each size: one with a record that has finished only Rocket Base (the chapter's name alone), and one with `?worlddone=fest,inv,surp,port,resc,rock` or a full record (both lines).

### 5. The opening map's sign reads "12Rocket BaseNext" without spaces

**Where:** `world/signs2.js`, line 43, and `world/world.css`. The fault is in all six openings of chapter 2, not only Rocket Base: see `rocket-base/levels/0-opening/pictures/p2s3-1280b/03-map.jpg` and `festival-frenzy/levels/0-opening/pictures/r4-play-b/03-map.jpg` ("7Festival FrenzyNext"). The sign's number, name and word have no look of their own on these pages, because the pages do not load the City Streets journey's sheet.

**Decision:** the sign looks like the signs of the world map screen: a round dark number, the name, and the word for next in a small dark pill, on the yellow button.

**The exact change:**

1. In `world/signs2.js`, line 43, give the sign one more class: `'town nexttown wnext'`. The class is new, so that no other game's sign changes.
2. In `world/world.css`, in the part for chapter 2, add:

```css
/* the one large yellow sign of an opening in chapter 2 (signs2.js): its number, its name and the word for next stand apart */
.plates .plate.wnext { display: flex; align-items: center; gap: 9px; padding: 6px 13px 7px 7px; font: 800 19px/1 var(--ui-display); }
.plates .plate.wnext b { display: grid; place-items: center; flex: none; width: 30px; height: 30px; border-radius: 50%; background: var(--ui-ink); color: #fff; font: 800 17px/1 var(--ui-display); }
.plates .plate.wnext em { font: 800 15px/1 var(--ui-display); font-style: normal; padding: 4px 8px 5px; border-radius: 999px; background: var(--ui-ink); color: #fff; }
```

The sign becomes about 30 pixels wider. The turning outline and the yellow fill come from the kit as before.

**Fallback:** if the wider sign of Impossible Inventions or Rocket Base is cut by the picture's edge at 1280 by 720, lower the gap to 7 pixels and the right padding to 11 pixels. If it is still cut, move that town's place in `SIGN_AT` of `signs2.js` towards the middle of the map by one square at a time (Rocket Base west, Impossible Inventions south) until the sign is whole, and take the opening's pictures again. The letters are not made smaller.

**Proof:** the map picture of the opening of Festival Frenzy, Impossible Inventions and Rocket Base at both sizes. In each, the number stands in its round, there is clear space on both sides of the name, "Next" is upright in its pill, the sign is whole inside the picture, and it lies over no tick. One picture of the City Streets journey's map and one of Space Station's opening show that their signs have not changed.

### 6. The Rocket Base sign on the world map is cut at the top after Impossible Inventions' ending (1366 by 768)

**Where:** `world/world-map.js`, in `s.tick`. The picture that shows it (`impossible-inventions/game/pictures/part2-stage-b/w1366-ending-b/028-world-world-map.jpg`) was taken while the map's camera was still rising from the town the child came from. With the camera at rest the sign is whole (`impossible-inventions/game/pictures/p2-e1366/026-world-world-map.jpg`). During the rise the signs of other towns also slide under the band and under the buttons at the top right.

**Decision:** while the camera rises, only the sign of the town that the child came from shows. The other signs and the "Start here" board appear when the camera is at rest. The rise lasts one and a half seconds, so nothing that can be pressed is kept from the child for longer than that.

**The exact change:** in `s.tick`, after the line that advances `riseT`, add:

```js
if (!going) { const up = riseT >= RISE; for (const id in signs) if (id !== from) signs[id].hide = !up; intro.hide = !up; }
```

`going` is already true once a sign is pressed, and `go()` then hides every sign itself. When there is no `from`, `riseT` starts at `RISE` and nothing is ever hidden. The signs of chapter 3's sky (`k3`) are left alone.

The builder then looks for scripts that use `?hold=` with a value under 1.5 or that press a sign in the first second and a half (the world's `shots.mjs`, each game's `play.mjs` after its ending), and makes them wait for `window.world.rising` to be false.

**Fallback:** if the signs' sudden arrival looks like a fault in the pictures (for example a sign appears over the pointer's place), give the signs that appear the class `world-pop` of `world.css` once. If any script cannot be made to pass, undo this item and leave the fault: it lasts a second and a half and blocks nothing.

**Proof:** `world/index.html?from=inv&hold=0.7&nogo` and the same with `from=rock` and `from=wild` (three towns, both sizes) show one sign only and no cut sign. The same three addresses with `hold=1.5` show every sign whole. One picture with no `from` shows the map as before.

### 7. Space Station says "Keep my postcard" and has its own replay question

**Where:** `space-station/levels/8-closing/level.js`, line 5 (`keep: 'Keep my postcard'` in `W`) and line 30 (`words: { keep: W.keep }` in the call of `reveal()`); `space-station/game/game.js`, line 11 (`replayAsk`, `replayYes`, `replayNo` in `W`) and line 20 (`const words = { replayAsk: W.replayAsk, replayYes: W.replayYes, replayNo: W.replayNo }`).

**Decision:** Space Station takes the shared wording, which the writer wrote and every other game uses: "Keep the postcard", the shared replay question, "Yes, play it again" and "No, go back". No new sentence is needed.

**The exact change:**

1. In `8-closing/level.js`, remove `words: { keep: W.keep }` from the call of `reveal()` and remove `keep` from `W` if nothing else reads it.
2. In `game/game.js`, remove `replayAsk`, `replayYes` and `replayNo` from `W`, and remove `words` from `shell()` (or leave `words` empty if another key is still passed through it).
3. Change any of the game's play scripts and checks that look for the old words (`play.mjs`, `part2-check.mjs`, the closing's `play.mjs`).

**Fallback:** none.

**Proof:** one picture of the reveal's last stage with its button, and one of the replay question, at both sizes. Beside them, the same two pictures from Mars Landing, to show that the words are the same.

### 8. Mars Base: the closing question for the class lies over the lamp and the gauge

**Where:** `mars-base/levels/8-closing/level.js`, line 58 (`forClass()`), and `level.css`, line 16. The picture that shows it is `docs/redesign/part-2-join/release-check/c/mars-base/after-03-after-reveal.jpg`.

**Decision:** the question keeps its place, its size and its white letters, because it is meant to be read by the whole class. The top of the room goes into a soft evening shade behind it, with no edge, so the lamp and the gauge step back and the words stand clear. This is a shade on the picture and not a box round the words. A test picture made for this plan showed that it works: the words read plainly, and the family and the table stay bright.

**The exact change:**

1. In `forClass()`, before `K.tell(...)`, add one element to the same layer that holds the question (`.mb-layer`), so that it lies under the words: `const sh = el('div', 'cl-shade'); e.parentNode.insertBefore(sh, e);` (make the element after `K.tell` has given `e`, then put it before `e`). Remove it in the "Go on" handler, beside `K.tellsOff()`. If the level can be left another way at this step, remove it there too.
2. In `level.css`, add:

```css
.cl-shade { position: absolute; inset: 0; pointer-events: none; background: linear-gradient(to bottom, rgba(20, 32, 58, .74) 0, rgba(20, 32, 58, .62) 36%, rgba(20, 32, 58, 0) 64%); animation: cl-shade-in .4s ease both; }
@keyframes cl-shade-in { from { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .cl-shade { animation: none; } }
```

The shade must not lie over the round map button, which stays as bright as it was: if it does in the picture, the builder gives the shade a lower place in the page than the button's corner, without changing the button.

**Fallback:** if a part of the question still lies on something bright at 1366 by 768, raise the two dark figures to `.8` and `.7` and the end of the shade to `70%`. The words are not made smaller and are not moved into Florence's band, which already holds her own sentence.

**Proof:** `?at=class` at both sizes, before and after. Every word of the question, "the model" included, is as easy to read as the first line; the four people's faces and the table are not darkened; the map button is as bright as before.

### 9. Mars Farm: the round map button covers part of the first storm card

**Where:** `mars-farm/levels/6-storm-season/level.js`, line 33: the frame of four hooks is put at 135 pixels from the left of the 1280 picture, and its two labels ("Counts most" above, "Counts least" below) at the same 135. The picture that shows the fault is `docs/redesign/part-2-join/release-check/c/mars-farm/151-full.jpg`.

**Decision:** the frame and its two labels move 30 pixels to the right. The shared map button keeps its place, as in every game. Test pictures made for this plan showed that at 30 pixels the first card begins just to the right of the button and the frame's right post still stands clear of Pilar's face; at 36 pixels the post touched her face.

**The exact change:** in line 33, change `put(st, 135, 245, 3.6, { k: SK })` to `put(st, 165, 245, 3.6, { k: SK })`, and the two labels from `135, 28, 18` and `135, 456, 18` to `165, 28, 18` and `165, 456, 18`. The places where a card can be dropped follow the frame by themselves, because they are measured from it. Nothing else moves: the small papers of earlier tries at the lower left, the table and the people stay.

**Fallback:** if at 1366 by 768 the button still touches the first card, use 34 in place of 30 for all three figures. If the frame's post then touches Pilar's face, go back to 30 and report it; do not move Pilar and do not make the cards smaller.

**Proof:** `?at=full`, `?at=hang` and `?at=again` (which shows the papers of earlier tries) at both sizes, with the map button showing. In each: the whole first card and its yellow edge can be seen beside the button, "Counts most" does not touch the button, the post covers no part of Pilar's face, and no paper of an earlier try lies under a leg of the frame in a way that hides its marks. One drag of a card onto the first hook and one onto the fourth hook in the level's own `play.mjs` shows that the drop places moved with the frame.

### 10. Passport: Eco Town and City Streets (check only)

**Where:** `explorer/rewards-ready.js`, `game/rewards/` and `city-streets/game/rewards/`.

**What was checked for this plan:** both games are now in the list `READY`, and each has its `rewards-data.js`, its small postcard and its small cover. The Passport's own pictures (`explorer/passport/pictures-2/`) are older than these files.

**The exact change:** none in code. The builder runs the Passport's `shots.mjs` once and looks at the chapter 1 page with nothing completed and with everything completed.

**Proof:** in those two pictures the places of Eco Town and City Streets show their own pictures, washed pale when not completed, and with badge and tick when completed. If either place is still empty, the builder reports it and changes nothing.

### Left as it is

- **Movement, sound, the read-aloud voice and glow** in every item above need a person and are not judged.
- **The lit world under the Rocket Base farewell** stays fully lit on any record (item 4): it is the story's picture of the finished city, and only the words claimed something about the child's own record.
- **The labels under the pointer in the other games** (`.press-says` in `pressable/pressable.css`) are not changed by item 2. They stand beside dark round buttons over mixed pictures and were not reported as faint. If the owner finds them faint too, the same edge can be given to them later in one line.

### Words needed

| Id | Where it shows | What it must say | Limit |
|---|---|---|---|
| `W-choices-say` (new) | Florence's band, in every game, while the three choices "Continue Creating", "Replay Mission" and "My Discoveries" are up, and still there while the replay question is on its slip. | That this mission is finished and that the child may now choose what to do. It must not name any one of the three choices in other words than the buttons' own, must not say that anything is missing, and must still read sensibly under the question "Do you want to play the whole mission again from the beginning?". Florence is sure of what she says. One sentence, or two short ones. | 16 words |
| `W-speak-pause` (changed; today "Pause") | Under the pointer on the round speaker button while a sentence is being read aloud, and as the button's name for a screen reader. It can stand beside Smart Port's own button "Pause", which stops the port's clock. | That pressing stops the reading for now, so that it cannot be taken for the pause of a game's clock. It pairs with "Carry on reading", which the same button says when paused. If the writer finds "Pause" the clearest, it stays. | 4 words |

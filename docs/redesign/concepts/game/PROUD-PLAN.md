# Eco Town: plans from a design agent that did not build the game

This file holds the repair plans that a design agent writes for the builders of Eco Town. The builder carries a plan out as it is written and makes no design decisions of its own. All paths are from `docs/redesign/concepts/`.

## Small faults: repair plan (30 December 2026)

This plan takes the Eco Town faults from the first three sections of `docs/redesign/FUTURE-UPDATES.md` that live in Eco Town's own files. There are four items: three repairs and one that is left where it is. Nothing here changes what the six levels teach or how they play. Sound, movement, glow and pace were not judged and are not part of this plan.

The builder uses plain node commands, keeps its pictures in a new folder `game/pictures/small-faults/`, and commits nothing.

### 1. The farewell says "The next town opens next week"

**Where.** `game/game.js`, line 62 (`breakLine`), shown by `farewell()` on line 179.

**The fault.** The sentence is not true any more: every town can be opened from the world map on the same day.

**The decision.** The untrue sentence is taken away and nothing is put in its place. The first sentence, "It is time for a break.", is approved wording and stays exactly as it is. No new sentence is needed, because the button beside it already says where the child goes next ("Back to Eco Town").

**The exact change.**

- Line 62 becomes `breakLine: 'It is time for a break.',`
- The comment on line 49 gains one sentence at its end: `Its second sentence ("The next town opens next week.") was taken away on 30 Dec 2026, because every town is open now.`
- Nothing else changes. `farewell()` still shows the thanks first when the three questions were answered.

**Fallback.** None is needed; the band holds less text than before.

**Proof in a picture.** Open `game/index.html?fx=on&at=farewell` at 1280 by 720 and take one picture. Florence's band shows "It is time for a break." on one line and the button "Back to Eco Town". Then search `game/` for "next week": it must be found only in `NOTES.md`, `PART-2-PLAN.md` and the new comment.

### 2. Land: "How high the river is" shows no meter during the rain

**Where.** `levels/land/index.html`, line 26.

**The fault.** The rule `.mrow > span { display: none; }` was meant to hide only the row's name ("River"), because Florence already says it. The meter's bar is also a `span` (`.mbar`), so the bar is hidden too and the child sees a title with nothing under it for the whole test.

**The decision.** The bar comes back, under the title and as wide as the title, with three large cells (the river has three steps above low). The row's name and its sentence stay hidden, as before. I proved the arrangement with one test picture at 1280 by 720: the box is 191 pixels wide and 58 high at the right of Florence's band, and two filled cells out of three read at a glance.

**The exact change.** Line 26 is now:

```css
  .meterbox small, .mrow em, .mrow > span { display: none; } .mrow { grid-template-columns: auto; padding: 0; }
```

It becomes:

```css
  .meterbox small, .mrow em, .mrow > span:not(.mbar) { display: none; } .mrow { grid-template-columns: auto; padding: 0; }
  .meterbox { gap: 6px; } .meterbox .mrow .mbar { display: flex; gap: 4px; padding: 3px; } .meterbox .mrow .mbar i { flex: 1; width: auto; height: 20px; }
```

The comment on line 15 that says "the river meter shows only its title and bar" is already right and stays. `level.js` and the kit are not changed.

**Fallback.** If Florence's longest sentence during the rain wraps to a third line at 1280 by 720 because of the box, give the bar a fixed width instead: `.meterbox .mrow .mbar { width: 150px; }`. Do not shorten or hide the title.

**Proof in pictures.** Play Land with its own play script at 1280 by 720 up to the end of the rain and keep the five pictures of the test (clouds, rain, meadow, bank, rain stops). The bar must show 0, then 1, then 2, then 3 filled cells as the river rises, and stay at 3 when the rain stops. On the results screen that follows there is no meter, as before. Take the "bank" picture once more at 1366 by 768.

### 3. On the map, "My discoveries" slightly covers the Food sign

**Where.** `game/game.js`, line 104, inside `signs()`.

**The fault.** I measured it. At 1280 by 720, when Food is done and the town is not yet finished, the Food sign stands from 796 to 941 across and its top is 51 pixels down. The row of small buttons ends 58 pixels down with its shadow, and "My discoveries" stands from about 830 to 980 across. So the button lies over the top 7 pixels of the sign. At 1366 by 768 the sign's top is 74 pixels down and nothing touches. The finished map does not have the fault, because line 104 already lowers the Food and Power signs by 0.9 when all six places are done; that puts the Food sign's top at 68.

**The decision.** The same lowering applies as soon as the sign stands over its finished place, not only when the whole town is finished. The sign then stays in one position from the moment Food is done, and does not jump when the sixth place is finished.

**The exact change.** On line 104, `if (n < 0 && (i === 3 || i === 4)) at[1] -= 0.9;` becomes `if (d && (i === 3 || i === 4)) at[1] -= 0.9;`. The comment beside it becomes: `/* the map has small buttons at the top right, and these two signs keep clear of them once their places are built */`. `town.js` is not changed.

**Fallback.** If the gap between the bottom of the button row (with its shadow) and the top of the Food sign is under 8 pixels at 1280 by 720, use 1.2 in place of 0.9 for both signs. If the lowered Power sign then covers the person at the solar panels by more than half, keep 0.9 for Power (`i === 4`) and use 1.2 for Food only.

**Proof in pictures.** With Land to Food done and at least one discovery kept (so that "My discoveries" shows), open the map at 1280 by 720 and at 1366 by 768. Then the same with Land to Power done, and once with all six done. In each picture read the rectangles of `.home-tools button` and `.plate.lv` from the page: no sign may overlap a button, and the Food sign's top must be at least 8 pixels below the row at 1280 by 720. Move the pointer over the Food sign and take one more picture: its yellow hover outline must not touch the buttons.

### 4. Pending edit 5 in `game/creative/PENDING-EDITS.md`

**Where.** The edit itself belongs in `explorer/explorer.css`, a shared file. The repair that stands in for it is the rule near the end of `game/creative/create.css` (`.view .ms-invite-pic > canvas, …  { position: static; inset: auto; }`).

**The decision: leave it.** Nothing is wrong on the screen: the invitation, the two worlds and the postcard keep their frames because of the rule in `create.css`. Moving the rule into the shared file is tidying, and the shared folder belongs to another agent. The builder of Eco Town does not touch `explorer/explorer.css` and does not take the rule out of `create.css`. If the agent for the shared folder makes edit 5, the rule in `create.css` can stay as well without harm, because both say the same thing.

**Proof.** None is needed, because nothing changes.

### After the three repairs

Run `node game/part2-check.mjs` and Land's own play once, and report any failure without rewording a command that is refused. No whole play of the six levels is needed for these three changes: the first and third touch only the map and the farewell, and the second is two lines of style in Land.

### Faults that are Eco Town's but live in shared folders (not in this plan)

- Florence's band is empty behind the three choices and the replay question (every game; `explorer/`).
- Pending edit 5, the rule for a canvas given as a picture (`explorer/explorer.css`), as item 4 says.
- The white words under the map's round button in the Passport are small and faint (`explorer/` and `world/`).

### Words needed

No new or changed sentence is needed. Item 1 keeps an approved sentence unchanged and removes the one after it.

| Id | Where it shows | What it must say | Limit in words |
| --- | --- | --- | --- |
| none | | | |

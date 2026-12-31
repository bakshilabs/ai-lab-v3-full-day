# City Streets: plans for the builder

This file holds a design agent's plans for an Opus builder. The builder carries each item out as written and makes no design decisions of its own. A builder writes or rewords no sentence that a child reads; reusing a writer's sentence unchanged is allowed.

## Small faults: repair plan (30 December 2026)

Written by a design agent that did not build City Streets. It covers the faults that `docs/redesign/FUTURE-UPDATES.md` lists for City Streets in its first three sections (left open by the releases of 30, 29 and 28 December 2026) and that live in the game's own files. There are two. One is repaired and one is left as it is, with the reason.

The owner's standing rules hold: Florence is never wrong, mouse only, laptop screens of 1280 by 720 and 1366 by 768, yellow only on things that can be pressed, clear words before the space they sit in. The builder uses plain node commands, keeps scratch files in a folder of its own, stops only processes it started, and does not commit.

### 1. The journey says "You have finished Eco Town" on a device where it is not finished (repair)

**Where.** `docs/redesign/concepts/city-streets/journey/eco-to-streets.js`, the list `W` (line 17) and nothing else. The map step of the journey shows `W.map`, which is two sentences: "You have finished Eco Town. Well done!" and "Your family is going to the next town, City Streets. Press the button to set off." The first is said to every child, also to a child who opened City Streets first or who played Eco Town on another laptop, so on such a device it is not true.

**The decision.** When Eco Town is finished on this device, the map step stays exactly as it is now. When it is not, the first sentence is left out and Florence's band shows only the second sentence, unchanged. No new sentence is written. The second sentence is still true for every child, because the story of the journey is that the family lives in Eco Town and takes the bus to the next town. The rest of the journey ("Goodbye, Eco Town", the neighbours waving) says nothing about what the child has done and stays.

The sign of Eco Town on the map keeps its tick and the word "Finished" in both cases. That follows the rule the owner agreed for the shared world map on 12 December ("earlier games show as finished on the world map", because a child may be on a different laptop from last week), and `done: ['eco']` in the call to `makeJourney` is not changed.

**The exact change.**

1. Add two imports at the top of `eco-to-streets.js`:
   - `import { finished } from '../../explorer/catalogue.js';` (this file reads the device and writes nothing, and it imports nothing itself);
   - `import { QS } from '../../level-kit/stage.js';`
2. Above the list `W`, add one line:
   `const ECO_DONE = QS.has('worlddone') ? QS.get('worlddone').split(',').includes('eco') : finished('eco');`
   The `?worlddone=` address word is the one the shared world map already uses for checking only (`world/state.js`). The game page does not pass it on to the journey, so in the game the device alone decides.
3. In `W`, keep both sentences as the writer left them, letter for letter, and choose between them:
   `map: [...(ECO_DONE ? ['You have finished Eco Town. Well done!'] : []), 'Your family is going to the next town, City Streets. Press the button to set off.'],`
4. Change the comment in line 1 from "from Eco Town, which is finished" to say that the sentence about finishing shows only when Eco Town is finished on this device. Change nothing in `journey.js`, `journey.css`, `world.js` or `game/game.js`.

**Fallback.** If importing the catalogue from the journey page gives a page error on the built site, read the device directly in `eco-to-streets.js` with the same test that the catalogue uses: the key `eco-town-game-1` holds a list, and Eco Town is finished when that list holds all six whole numbers from 0 to 5; a missing or broken record counts as not finished. Also count it as finished when the key `ecogame.rewards.v1` holds `once: true` or `done: true`. If neither way works, stop and report; do not remove the first sentence for every child.

**The proof.** Three pictures at 1280 by 720, taken with the game's own picture script from `docs/redesign/concepts/city-streets/game/`, each with no page error:

- `node shot.mjs "journey/index.html" <scratch>/journey-not-finished.jpg 12000` : the band holds one sentence, "Your family is going to the next town, City Streets. Press the button to set off.", and the yellow button "Set off for City Streets". The words "You have finished" appear nowhere. Eco Town's sign still shows "Finished".
- `node shot.mjs "journey/index.html?worlddone=eco" <scratch>/journey-finished.jpg 12000` : the band holds both sentences, exactly as before the change.
- `node shot.mjs "journey/index.html?worlddone=roads" <scratch>/journey-other.jpg 12000` : one sentence again (the check word names other towns, not Eco Town).

In both cases the band must hold its words without touching the button, and the picture above the band must be unchanged. Then run the journey's own play once (`node play.mjs alone` in `journey/`) and report its count of failures; the script does not look for the first sentence, so it should pass unchanged. A whole play of the game is not needed for this item, because nothing but the words of one step changes.

### 2. On the postcard the clock tower stands left of the middle (leave it)

**Where.** `game/rewards/postcard.jpg` and `postcard-s.jpg`, made by `postcard()` in `game/rewards/shoot.js`. Section 10 of `game/PART-2-PLAN.md` asked for "the clock tower in the upper right third with its whole clock"; in the picture the tower stands a little left of the middle (its clock is at about 520 of 1120 across), with the whole clock showing "8:00".

**The decision: leave the picture as it is.** This item replaces that one line of section 10. The reasons:

- The Discovery Stamp lands on the upper right corner of the postcard (`.ms-stamp` in `explorer/explorer.css`: 112 pixels, hanging 26 pixels over the corner, and the same corner on the Passport). A clock in the upper right third would sit under or beside the stamp, and the clock must stay readable. Where it stands now, nothing ever covers it.
- The picture reads well as it is: the family at the left on the crossing, the tower and its clock above them, the cyclists in the middle, the green bus and the waving friend at the right. Turning the camera to push the tower right would push the bus, the shelter and the friend out of the picture, and they are the eco choice the postcard is about.
- The tower stands where the street runs, so only a different camera could move it, and that would mean new pictures in four files and on the Passport for no gain a child would see.

**The exact change.** None to any picture or to `shoot.js`. When the work of item 1 is noted in `game/NOTES.md`, the builder changes the sentence there that calls the tower's place a departure (line 124, "On the postcard the clock tower stands left of the middle and not in the upper right third...") so that it says the place is decided, because the stamp lands on the upper right corner. That is a note for builders, not a sentence a child reads.

**The proof.** No new picture. The existing pictures `game/pictures/part2-stage-b/check/02-with-75.jpg` and `game/pictures/part2-stage-b/ending-1366/9d-the-postcard-and-the-badge.jpg` show the whole clock on the postcard at both screen sizes.

### Not in this plan

These faults from the same three sections touch City Streets but live in shared folders, so they belong to another agent:

- "Every game: Florence's band is empty behind the three choices and the replay question" (`explorer/`).
- "Passport: the white words under the map's round button are small and faint" (`explorer/` and `pressable/`). The other half of that line, that Eco Town and City Streets are empty places in the Passport, was closed by the release of 29 December, when both games got their rewards.

Things only a person can judge (the pace, the sound, the read-aloud voice, how smoothly things move) are left out, as is "Still to build".

Seen in passing and not a fault a child meets: the browser title of `journey/index.html` still reads "(trial, placeholder words)" and `W.label` in `eco-to-streets.js` still holds the old note. Neither is shown, because the journey plays inside the game page and the note is hidden. A builder may clear both when it next has the file open, by ending the title at "the journey from Eco Town" and leaving `label` as an empty string; nothing in this plan depends on it.

### Words needed

| Id | Where it shows | What it must say | Limit |
| --- | --- | --- | --- |
| none | | Item 1 reuses the writer's two sentences unchanged and shows one or both; item 2 changes no words. | |

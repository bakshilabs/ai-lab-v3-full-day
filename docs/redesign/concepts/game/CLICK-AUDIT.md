# Click audit of the Eco Town game (7 December 2026)

This audit lists every kind of thing that a child sees in the Eco Town game (the town map, the six levels, the ending, the Mission Debrief, Florence's three questions and the jobs), and sorts each one as pressable, told only, or toy. For each it says what it looked like before and what it looks like now. The standard is `docs/redesign/CLICKABLE-AND-CLUTTER.md`, including its section 0: everything that can be pressed has special effects all the time while it waits, and nothing else has them.

The revision was tried first on a copy of the Land level in `../click-sample/`, which stays as a record. Its own audit, `../click-sample/CLICK-AUDIT.md`, goes into more detail about Land. The waiting effects, the opening title and the corner button come from the shared folder `../pressable/`.

No word that a child reads or hears was changed. Some sentences were taken out of Florence's band because they only repeat what a button says; they are listed below, word for word, and remain in each level's file. The order of the steps, the records that each level sends to the game, the messages between a level and the game, the debrief's content and the three questions are unchanged.

## How the revision is turned on

The level kit in `../level-kit/` is shared by Eco Town, City Streets and Sky Routes. So that the two other games are not changed while they are being revised in their own way, the kit's part of the revision is turned on page by page. A page whose `<html>` element has the attribute `data-press-kit` gets the shared effects, the kit's plain look for told things (`../level-kit/press.css`), the opening title, the yellow lures in the 3D picture, and a small click sound. A page without the attribute looks and behaves exactly as it did before. All seven Eco Town pages have the attribute: the game page and the six level pages. City Streets and Sky Routes can turn it on with the same attribute when their builders are ready.

The shared debrief (`../debrief/`) was revised for every game that uses it, because the coordinator asked for that, and the shared helper (`../pressable/pressable.js`) now treats a disabled button as one that cannot be pressed. Both changes keep every exported name and data attribute working.

## Pressable things

**Every button in Florence's band, in every level** (Start, Ask Florence, the test button such as "Make it rain" or "Open the shops", Show all three, Choose this one, Ask again, Try another plan, Go back to my first plan, Next, Go on, and the buttons of each play break). Before: the kit's "sun" buttons were yellow and its quiet buttons were white, both with a dark edge and a hard shadow, and all were still. After: every one is yellow with a dark edge and a hard shadow, and has the waiting effects: a breathing glow, a shine that sweeps across the face, a small hop and wobble out of step with its neighbours, and sparkles round its edge. The kit's old split between a yellow and a white button now decides which one is the most likely next press. The old yellow buttons, the buttons on the result cards and the "Here" signs have the stronger effects and a ring that grows outward; the others have the ordinary effects.

**A button that cannot be pressed yet** (for example "Ask Florence" before a word is chosen). Before: a faded button with a dashed edge. After: it is not shown until it can be pressed.

**The word buttons** that finish Florence's sentence. Before: white with a dark edge and a hard shadow, still. After: yellow with the waiting effects. None of them is the next press, because the child is choosing between them.

**A gap in the sentence that can be pressed to change its word** (levels with two gaps). Before: every gap was a white box with a dashed edge, whether it could be pressed or not. After: a gap is a plain line that the chosen word fills, in bold once it is filled. A gap that is not the one being filled now, and so can be pressed to change it, is a small yellow pill with the waiting effects.

**The tools and parts of the play breaks** (Land's home and town green, the parts of Getting around's path, the tools of the Homes build, Food's crops, Power's wind turbines and roof panels, School's helpers). Before: white tiles; the chosen one yellow; a used-up one grey and dashed. After: yellow with the waiting effects. The chosen one is pressed in (sunk into its shadow) and has no effects, because pressing it again does nothing new. One that is all used up becomes plain words beside its picture, with no edge, fill or shadow, instead of a faded tile. Power's parts (`.part`) were given the same rules in Power's own page.

**The colour squares** (Land's flag, Homes' door, Power's stripe, School's flag, Getting around's paving). Before: coloured squares with a dark edge and a hard shadow; the chosen one had a yellow outline. After: each keeps its own colour, because the colour is the choice, with the dark edge, the hard shadow and the waiting effects. The chosen one is pressed in, carries a white tick and has no effects.

**Land's three look buttons** over the picture. Before: yellow until looked at, then white. After: all stay yellow; a place not looked at yet is the next press, and the one shown now is pressed in with no effects.

**Getting around's postcards and the picture on each result card** (a press shows it large). Before: white cards with a dark edge and a hard shadow. After: a postcard that has its picture is yellow round its picture, raised, and has the waiting effects; the picture on a result card has a yellow frame and the effects too. A postcard that has no picture yet cannot be pressed, so its place stays empty rather than showing a faded card.

**Places in the 3D picture that can be tapped** (Land's fourteen squares of the play break, a placed home that can be taken back, the "Here" places of each recap, Food's beds, fields and shelves, Power's hill spots, roofs, barn and homes, School's bells, gate, crossing button and rope, the parts of the Homes build, the sides of the street). Before: most had a glowing yellow mark drawn by the level, and some had nothing that showed they could be tapped. After: every one also carries the shared lure: a yellow ground ring that pulses outward and fades, a steady ring that breathes, a soft beam of light above it and sparkles, shown only while the place can be used. The ring grows under the pointer. Each level's own yellow marks are kept.

**The "Here" signs of each recap and the signs a level asks the child to tap.** Before: yellow signs that nodded. After: yellow signs with the stronger effects, over places with the 3D lure.

**The six signs over the places on the town map.** Before: white signs with a dark edge and a hard shadow, and the next place's sign yellow; while the family walked they had a soft shadow. After: while the town can be clicked, every sign is yellow and raised with the waiting effects, because every place can be played or played again. The sign of the place that comes next is the most likely press (stronger effects and the ring), and its plot has the strongest 3D lure; the other plots have a quieter one. While the town cannot be clicked (the family is walking or a place is being built), the signs are plain words with a pale halo and no box, and the lures are gone.

**The corner button** (new, on the town map and over every level). A round yellow button in the top left corner with three lines on it and the waiting effects. Over a level, its menu shows which level it is ("Level 1 of 6" and the level's name) as plain words, and holds two yellow buttons: "Back to Eco Town", and "Music on" or "Music off". On the town map, its menu holds "AI Lab start page" (on the live site only) and "Start a new town" (once a place has been planned). It is hidden when its menu would be empty. The menu closes when the child presses outside it, presses the button again, or leaves it alone for five seconds.

**The evidence cards on the Mission Debrief** (a press shows the card large). Before: a white card with a thin yellow edge, a small yellow tab with a magnifying glass, and a dark line round it; still. After: the same card with a thicker yellow edge and the waiting effects.

**The answers to Florence's three questions.** Before: yellow buttons (or picture cards with a yellow frame), still. After: the same, with the waiting effects. An answer that has been tried, or that rests after the question is answered, has no effects and no box (see below).

**The jobs screen's "Back to Eco Town", the ending's "Next", "Florence's three questions", "Next question", "Try again", "Skip the questions" and "Go on".** These are band buttons and follow the first rule above.

## Told-only things

**The top row of every screen** (the corner chip such as "1 Eco Town Land", and the title of each step in a navy pill). Before: always shown at the top of the picture. After: not shown. The town and the level show as large plain words at the top of the picture for about three seconds when a level starts, and then fade. The game's title ("Eco Town" and "Plan a town with Florence") does the same when the town map opens. The two titles of the hour's end, "Eco Town is planned" and "Real jobs that use these skills", show the same way when those screens open, because the jobs heading says something that the cards alone do not. The step titles all repeated what Florence says, the result cards or the opening title; their words stay in each level's file.

**The narrow bar over a level** (Back to Eco Town, Music, "Level 1 of 6 Land" and six numbered squares). Before: a navy bar 44 pixels high across the top of every level. After: gone. Its two buttons and the level's name are in the corner button's menu. The six squares are not needed while a level is played.

**The six numbered squares on the town map's band.** Before: six boxes beside Florence's words, ticked when done. After: gone. Florence says how many places are planned ("You have planned 3 of the 6 places in Eco Town"), and every sign in the town shows its tick and the word "Done".

**The placeholder label** ("This is a trial level. Its words are placeholders." and the game's own). Before: a box with a dashed edge in the top right corner. After: the same words as plain small words (14 pixels) in the same corner, with a soft pale halo behind the letters.

**Florence's words.** Before: a white speech bubble with a dark edge and a hard shadow in some levels. After: plain words on the band; the band is her speech area.

**Signs in the picture that only tell** (the names of places, the tags of the plans, the numbers over Power's barns, the board in School, the labels of Food's places). Before: white or navy signs with a dark edge and a hard shadow. After: plain words with a pale halo behind the letters, and the plan's small picture beside them where it has one.

**The sign of the plan nearest to the child's words** (Food's "yellow sign", Power's "yellow tag"). Before: a navy sign with a yellow edge. After: plain words with a thick yellow line under them, and no fill. Florence's words call it the yellow sign, so a yellow line is kept until those words change; see "What the standard could not settle".

**The result cards and the sign that keeps the first result in view.** Before: white cards with a dark edge and a hard shadow. After: pieces of paper: a pale ground and a thin pale edge, with no yellow, no dark edge and no button shadow. The chosen plan's card is pale blue-grey. The buttons on them stay yellow.

**School's strips that keep each finished test.** Before: paper strips with a dark edge and a hard shadow, and a dashed empty strip for a test not yet run. After: pale paper with a thin pale edge; a strip whose test has not run is only its faint words, with no empty box.

**Meters** (Homes' "Impact from making it", Land's rain meter, Power's counts of the play break). Before: a white box round the meter. After: plain words over a plain bar, with no box. Power's counts are plain figures over plain words.

**A part shown in the tray only to say what is being built** (a `div`, not a button). Before: a white tile. After: plain words beside its picture.

**The Mission Debrief's title, headings, "but", note and question counter ("Question 1 of 3").** These were already plain ink words in the shared debrief and are unchanged. Eco Town's question counter had a pale pill behind it; it is now plain words with a halo.

**The notice board's paper and slips.** Before: the paper had a thick dark edge and a hard shadow like a button's, and each slip a dark edge and a hard shadow. After: the paper keeps its ground with a thin pale edge and a soft shadow, and the slips are pale with a thin pale edge. The roof, the posts and the pins are unchanged, because they draw the notice board itself and are only alive.

**A debrief card for a level that was not played.** Before: a dashed box. After: only its faint words, with no box.

**The evidence beside a question, and a card shown large.** Before: a white box with a dark edge and a hard shadow. After: pale paper with a thin pale edge (the card shown large keeps a soft shadow so that it stands above the board).

**An answer that has been tried, or that rests once the question is answered.** Before: a pale box with a dashed dark edge, or a pale box. After: a piece of pale paper with a thin pale edge and faint words, with no yellow and no button shadow. A first try with no box at all was hard to read over the town, so the paper ground was kept. The answer Florence was looking for rises and has a pale teal ground with a thin teal edge, instead of a dark button shadow.

**The cards of the jobs.** These were already paper cards and now follow the paper rule above.

## Toys

Toys answer the mouse with a wobble, a hop or a sound, and never look like buttons. Each was checked in the code and given `{ toy: true }`, which keeps the 3D lure off it: Land's frog, duck and rabbit; Getting around's trees, shops, people and family; Food's family, walkers, trees, stalls, neighbours, lights and lorry; Power's pine trees, kite, family, windmill, snowman, the flock of geese, and a dark home that is not lit yet (it waves); School's ducks, people and things along the walk to school (`toy()` in `bus.js` and `valley.js`). The town map's plots are toys at dusk, after the hour ends; while the town can be clicked they are pressable and have the lure.

## Clutter that was removed

- The top row (corner chip and step titles) on every screen, replaced by the opening title that fades after about three seconds.
- The bar over every level, replaced by the corner button.
- The six squares on the town map's band.
- "AI Lab start page" and "Start a new town" as buttons in the band; they are in the corner button's menu.
- In Land, the rain meter after the test, the line of mud's sign after the family home is placed, the names of the places except under the pointer or when Florence talks about them, and the meter's row names (all as in the click sample).
- Sentences that only repeat a button, taken out of Florence's band but not out of the files:
  - Land: " Tap a word button to finish the sentence." and "Press the button to test what happens to each place."
  - Getting around and Power: "Tap a word for each gap. Then ask Florence to suggest plans." and "Press the button to test them."
  - Food: " Tap a word for each gap." and "Press the button to test all three."
  - Homes: "Tap a word for each gap. Then ask Florence to suggest plans." and "Press the button to make the materials. " (the sentence after it, "Then the homes are tested on a cold winter night.", stays).
  - School's sentences such as "Click the friend." were kept, because they name a thing in the picture and do not repeat a button.

## Where a box remains, and why

- Result cards, the first-result sign, School's strips, the notice board's paper and slips, the evidence beside a question, the card shown large and the job cards keep a pale paper ground with a thin pale edge. The standard keeps paper cards, without yellow, a thick dark edge or a button shadow.
- Land's family speech sign keeps a pale ground and a tail, because a person's speech keeps its bubble.
- The corner button's menu is a small paper card while it is open.
- Getting around's large postcard view keeps its white frame, because it is a photograph shown large and a click anywhere closes it.
- The small dashed square on the notice board for an empty plot (`.et-blank`) is kept, because it is a picture of an empty plot, not a box round words.

## What the standard could not settle

- The colour squares keep their own colours, so one pressable thing in each set is not yellow.
- Food and Power's words call the chosen plan's sign "the yellow sign" or "the yellow tag". A yellow line under plain words was kept so that those words stay true without giving a told thing a yellow fill. If the owner changes those words, the line can go.
- On the town map, all six signs are yellow because every place can be played again. This is honest, but on a fresh start six yellow signs are a lot. The next place is told apart by its stronger effects, its ring and the strongest lure.
- The placeholder label stays until the owner's words are in.
- Kit-wide changes are turned on only for Eco Town's pages, so City Streets and Sky Routes still look as they did; their builders decide when to turn the attribute on.

## Checks

The pictures are in `pictures/click/`. The before pictures were taken from a copy of the files as they were before this revision. The report to the coordinator lists which checks were run and which were not.

The checks that were run on 7 December 2026 are listed here.

- Every level was played from start to finish at 1280 by 720, before and after, with its own play script, and none of the after runs showed a page error or a missing file. The before and after pictures sit side by side in the `pairs-*.jpg` sheets.
- The map, the debrief and Land were pictured at 1366 by 768, 1920 by 1080 and 1024 by 768 (`pictures/click/sizes/`).
- The whole game was joined from start to end (`whole/join`), played carelessly with wild clicks (`whole/careless`), and a finished level was opened again from its sign on the map and left by the corner button (`whole/again`). The join run jumps to each level's end and does not play the levels; the levels were played in their own runs.
- The debrief and its three questions were played and then skipped, with no page errors.
- The built site was made with `games/ecotown/build.mjs` and loaded from a plain file server. `pressable.js`, `pressable.css` and `press.css` all loaded. The only failed address was `/api/heartbeat`, which only the Worker answers.
- The unit tests in `games/ecotown/game` were run: 629 of 630 passed, and the one failure was the known timing test "predict is fast".
- Sound and smooth movement could not be judged on this machine, which renders about one picture every two seconds.

## The owner's revision of 8 December 2026

The owner chose "turning outline, white with dark edge, map button" (the brief is `../pressable/REVISION-BRIEF.md`). This section wins over anything above that disagrees. No word that a child reads was changed.

**No glow.** The shared effects in `../pressable/` no longer glow, hop or sparkle. In the kit, the yellow places in the 3D picture no longer glow (`glowMarks()` leaves them plain yellow), and the lure of a place that can be tapped is now only its pulsing yellow ring, with no beam of light and no sparkles. The small picture beside a plan's name has lost its pale halo. In the shared debrief, "Skip the questions" is a small still yellow button (its slow glow, `dq-quiet`, is gone), and the evidence beside a question is picked out after another answer by a crisp teal edge with no blur.

**One next press, with a turning outline.** The kit marks at most one thing on a screen as the most likely next press (see the level kit's README, "Changed on 8 December 2026"). On the map it is the big button in the band ("Start", "Carry on" or "See the finished town"); the sign of the next place is an ordinary yellow sign and its plot keeps the strongest ring. Where a screen offers a real choice between several equal things (the three result cards, the three "Here" signs of a recap, the word buttons, the answers to a question, the tools of a play break), nothing is marked. A sign that stops being pressable also loses its mark at once (this was found in Power, where the chosen plan's sign kept a turning outline).

**White words with a thin dark edge.** Every sign in the picture that only tells (plan names, place names, Power's numbers, the line of mud, School's waiting strips, the signs of the map while the family walks, and "Question 1 of 3") is white with a thin dark edge. Land's speech bubbles, the result cards, the notice board and Florence's band keep dark words on pale paper.

**Map button.** In a level the corner holds one round yellow button with a picture of a map; one press goes back to Eco Town. "Level 1 of 6" and the level's name, which lived only in the old menu, are dropped. On the map there is no corner button: "AI Lab start page" (on the live site only), "Start a new town" (once a place is planned, with its question as before) and "Music on" or "Music off" are small yellow buttons in a row in the top left corner of the picture, shown only on the map. A level opened on its own has no corner button.

**The placeholder note.** It is shown nowhere in the game (this was done by another helper before this revision and was found in place).

The pictures are in `pictures/revision-dec8/`.

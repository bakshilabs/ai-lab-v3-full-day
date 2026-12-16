# Directors' reports on the revised plans for games 7 to 12 (14 December 2026)

Each section is the report of the Fable director of that game, as it was given.

---

## director 1

The Festival Frenzy plan is revised to agree with `docs/redesign/GAMES-7-12-UPDATE.md`. I edited only files under `/home/user/ai-lab-v3-full-day/docs/redesign/concepts/festival-frenzy/`, committed nothing, rendered nothing and started no agents.

## What I changed in the direction (`DIRECTION.md`)

- **Words.** The instruction to label words as placeholders is gone. The direction now says the Sonnet 5.5 writer writes the child's words, and that the words in quotation marks are working words until then.
- **How the game begins (section 6).** A new game opens on a title screen with "Start", then the world map with the six earlier towns finished, built with the shared world files. The child presses the Festival Frenzy sign, not the balloon, and the balloon then flies them there. The finale ends on the world map. The gate scene must not start behind the title screen.
- **Discoveries (section 7).** The string of twenty lanterns and its envelope are removed, because lanterns can be counted. The game uses the shared discovery module with one ledger, `ground/discoveries.js`. A table names the fifteen discoveries, three for each of the five middle levels. The fact card turns face up when three quarters of the glass's rim is filled and the finale has been played.
- **Home view.** It has one round globe button, a row of "My discoveries", "Start a new game" and music, and no menu. Only the next unplayed banner has the turning outline.
- **Buttons and words (section 11, rewritten).** It now covers:
  - the turning outline on the next press only, with no glow or sparkles;
  - plain white words with a dark edge for labels that only tell, while real paper, cloth and wood things keep their own words;
  - instruction pages, "Show me", held sentences, "Skip the instructions" and `?at=` addresses;
  - a notice never covering a pressable thing;
  - review and recovery in every level, and "Pause" in Go Viral!;
  - checks at 1280 by 720 and 1366 by 768 only.
- **Other sections.** The record, the music button, the toys, the minutes, the technical frame and the order of work are brought into line. A play script is now stated to be part of its level.

## What I changed in the rules (`BUILDER-RULES.md`)

- The reading list now includes the update and the shared folders' notes.
- The corner-label rule is removed. Words missing from a brief go into `NEW-WORDS.md` and are never written by a builder.
- There are seven new rules of feel: pages and held sentences, pointing rings, notices, addresses, ways back, a scene starting only once, and the visual rules V1 to V7.
- The rendering section now says single pictures in the cloud, whole plays on the MacBook by the main session, and the module check command.
- The play-script section says scripts are kept up with the level, check each instruction page for 30 seconds, and have a `--back` run for "Skip the instructions".
- The Discovery Points section is replaced by one on discoveries.
- The ground builder gains the ledger as a duty. The joined game's builder gains the title screen, the map buttons, the discovery book, the return to the world map, the whole-play script, the one-sheet quiz check and the release check.

## What I changed in each brief

Every brief has a new header without "placeholder", a new section "How the steps are shown", a rewritten "Discoveries" section, a full list of `?at=` names, and updated sample paths and "Finished when" lists. The new section gives the pages, the held sentences, the next press of each step, the labels, the ways back, the clock and the strip kept free for the discovery slip.

- **0, the opening.** It gains the title screen, the world map and the flight. It has two instruction pages, and the sentence about the guide machine moves from the flight to the first page.
- **1, working name "Pick the Line-up".** It has a "Show me" page on the drummer. Tip does not count "staying" while words wait. A new "Take that back" button undoes the newest action. The 10-point discovery no longer rewards the right token in the in-scene question; it is now made when the child's own actions change the kinds in Tip's line.
- **2, For You Festival.** The visitors' speeches open on the child's click, not on a timer. It has a "Show me" page for dragging and a "Back to Tip's route" button. If the table and the visitors cannot both fit, the model is made less high first.
- **3, The Bubble.** It has a "Show me" page for the wheel, plus "Put the bubble back" and "Use this bubble". The optional second bubble for Ines moves to the finale.
- **4, Go Viral!** The three sentences that carry the idea of the level were on a clock; the trend is now three beats, each held with "Next". It gains a "Show me" page for a slat, "Pause" and "Carry on", and "Put the desk back". The round pictures are 170 pixels across so that the slip has room.
- **5, Fake Out!** It has three instruction pages and a "Show me" page for the notice. The "Watched 9,400 times" figure stands still, and the stream grows only with the child's own checks. It gains "Clear the notice". "Stamp it and post it" shows only once the notice says something.
- **6, the finale.** The Mission Debrief uses the shared board with at most two cards in a column and a second page behind "Turn the page". The lantern step is removed. The fact card comes from the discovery module. The class question gains a way on, and the last button opens the world map.

## How the three questions fared

All three failed and were replaced. Each had one sensible answer beside two that no child would choose ("a tent with a round roof", "a clip needs 10,000 watches"), asked for a saying to be repeated, and could not be answered from its own screen.

| | Kind | What it asks | Evidence on the screen | Answer Florence is looking for |
|---|---|---|---|---|
| 1 | Words | Why did Tip's first route send Wren to four game tents, although she says she likes making things? | Wren's own words, her jars (games 6, food 1), and Tip's routes for Wren and for Tariq | Tip counted where she went this morning, not what she says (third) |
| 2 | Pictures | Which window would you open first for Ines? | What Ines says about herself, her full food jar, and Bo's bubble as the child kept it | The music window (second); the sport window is the tempting one |
| 3 | Words | Why did more people turn back after one of two notices? | The child's own notice beside another with the same number of cards and the same number who set off, marks hidden | Its cards showed what people who would really know had said (first) |

A question is asked only when its level was played, so a child may be asked fewer than three. There is no "Try again"; "Give me a hint" and the shared one-sheet layout are specified, with a clue, hints and a movement of the evidence for each question.

## Questions for the owner (new section dated 14 December 2026)

1. **The name of the first mini-game.** It can no longer say "swipe". I recommend "Pick the Line-up", which the plan now uses as a working name; the folder keeps its name.
2. **The three new questions.** I recommend accepting them, including that a child may be asked fewer than three.
3. **A class sent early to the finale** by the leader's link is asked no question about levels it has not played. I recommend accepting this and saying so in the leader's notes.

The same section has notes for the main session, not the owner:

- The shared world files list only the six towns of chapter 1. Somebody must add the town `fest` (and the rest of chapter 2) before this game can be built.
- The discovery module's notes name only three games and may need the same small change.
- The pages and the title screen add about two minutes, so the first whole play should measure whether about five minutes remain for the teacher's question.

## Words for the writer

`WORDS-NEEDED.md` lists 86 numbered items: 67 sentences and 19 short labels or button names. I wrote none of them; each item says where it stands and what it must say. New buttons carry working names only.

## What I did not check

Nothing was rendered or built, so every size and place in the plan is unproved. That includes the strip kept free for the discovery slip, the 170-pixel round pictures in Go Viral!, and the table view of For You Festival, whose first-plan sizes may not both fit above Florence's band. I did not read the code of the shared modules beyond their notes, and I read only the opening of Robot Farm's backlog plan.

Files are in `/home/user/ai-lab-v3-full-day/docs/redesign/concepts/festival-frenzy/`:

- DIRECTION.md
- BUILDER-RULES.md
- QUESTIONS-FOR-OWNER.md
- WORDS-NEEDED.md
- levels/0-opening/BRIEF.md
- levels/1-swipe-the-line-up/BRIEF.md
- levels/2-for-you-festival/BRIEF.md
- levels/3-the-bubble/BRIEF.md
- levels/4-go-viral/BRIEF.md
- levels/5-fake-out/BRIEF.md
- levels/6-finale/BRIEF.md

---

## director 2

The plan for Impossible Inventions (game 8) is revised to agree with `docs/redesign/GAMES-7-12-UPDATE.md`. I edited only files under `/home/user/ai-lab-v3-full-day/docs/redesign/concepts/impossible-inventions/`. I built nothing, rendered nothing, started no agents and did not commit.

One thing the main session should know first: some of my edits are already in a commit that I did not make. Commit `e2562cf` ("Wildlife Detective play script…") includes my changes to `DIRECTION.md` and `BUILDER-RULES.md`, and the briefs of levels 0 to 3 also show as unchanged against the last commit although they hold my edits. Git still shows as uncommitted: `DIRECTION.md` (one later line), `QUESTIONS-FOR-OWNER.md`, the briefs of levels 4, 5 and 6, and the new `WORDS-NEEDED.md`.

## What changed in the direction (`DIRECTION.md`)

- **Trial and placeholder words:** every instruction to label words as placeholders is gone, and "What must never happen" now forbids "trial", "placeholder", "points" and "score" on any screen.
- **Beginning and end:** a new part of section 6 gives the title screen with "Start", the shared world map with games 1 to 7 finished, the Bubble Trike ride under the travel rules T1 to T9 with "Skip the ride", and the game ending on the world map. The opening must not start its scene behind the title screen.
- **Yard map:** there is no menu. A level has one round map button, the yard map has the round globe button, and the row at the top right is "My discoveries", "Start a new game" and music.
- **Discoveries:** section 9 is rewritten. The Spark Tube and `yard/points.js` are removed, and the shared discovery module is used with a ledger `yard/discoveries.js`. It says what earns a discovery, that nothing reads them, what the "My discoveries" book lists, and when the fact card turns face up. The record no longer has a `points` field.
- **Screen rules:** section 12 is rewritten. Only the next press has the turning outline, with none when the child chooses among equals, and no glow or sparkles. Labels that only tell have no pill, box or outline, and words on the picture are white with a dark edge. There is no top bar. A notice never covers a pressable thing.
- **Florence's words:** there are four kinds (instruction pages, held sentences, standing sentences and remarks), and none is ever replaced by a timer.
- **Review, recovery and sizes:** every level has review and recovery. The game is mouse only, checked at 1280 by 720 and 1366 by 768.
- **Pause:** no level runs against a moving clock, so none needs "Pause"; a builder who finds such a place adds it and reports it.
- **Technical frame:** every step has an `?at=` address, presses on pages are counted separately as `pagePresses`, the play scripts are part of each level, and the release check (routes A to J) is in the order of work.

## What changed in the rules (`BUILDER-RULES.md`)

I rewrote the file. The main changes are these.

- **Reading list:** it now starts with the update and the shared modules' README files.
- **Words:** builders never write child words. Missing sentences go into `game/NEW-WORDS.md`, and `WORDS-WRITTEN.md` wins over a brief.
- **Shared modules:** builders build no meter, title, world map, menu, instruction pages or question panel of their own, and do not edit the shared folders.
- **Owner's rules:** the list gains the turning outline, plain labels, no menu, no points and no trial note.
- **Rules of feel:** the list gains notices, pages and held sentences, review and recovery, the visual rules V1 to V7, and "start nothing behind another screen".
- **Rendering:** single pictures of single page loads in the cloud, whole plays on the MacBook, never deleting a run's pictures, and the module check with `node --input-type=module --check`.
- **Play scripts:** they are written and kept up with the level, with new checks for the 30-second page test, exactly one next press, slips covering nothing, and forbidden words, and a `--return` path.
- **Extra duties:** the yard builder writes the ledger and `yard/click.js`. The joined-game builder gains the corner buttons, discoveries, the beginning and end, `game/play.mjs` and the release check.
- **Proud test:** a builder's yes is only a first filter.

## What changed in each brief

Every brief has a new header without the placeholder instruction, the round map button and three-second title in place of the pill, the discovery glass and the side on which the slip rises, a rewritten "Step by step" that names the kind of each sentence and the one next press, a new "Review and recovery" section, a "Discoveries" section with what each `why` and `clue` sentence must say, a longer list of `?at=` names, a `--return` path, and the sentence that the play script is kept up with the level.

- **0, the opening:** the title screen, the world map arrival with the sign as the press, and one sentence held through the ride. There are two short page runs and a new button with which the child says the shed is ready.
- **1, Crazy Brief:** three opening pages, with "Show me" on the reel page, and two pages before the rules. The rule tickets become pressable only at that point. Nan Dot's reading of the card is held. The record gains `samples`.
- **2, Idea Storm:** three pages after the storm, with "Show me" on picking a part. It has an ordered rule for the next press and a second form of the standing sentence.
- **3, Frankenstein Builder:** four pages, with "Show me" on the drag and a page for the weight dial. The improving discovery is also awarded for a first try with no cross. "Wheel it to the Crash Dome" now confirms the name before a last button.
- **4, Crash Test:** nothing is held down any more. The key and the valve wheel are single clicks, and the replay keeps dragging with click twins and a "Show me" page. First results and the rain sentences are held, and failed plates carry a teal ring. The dome's own clock is removed, and the record gains `firstRain`.
- **5, Inventor Showdown:** ride results are held, there are two pages on the requests and a "Show me" page for tying, and tying is click then click only. "Go back to the requests" follows every rosette, and the record gains `rounds`.
- **6, The Prize-Giving:** the three lantern scrolls become the shared debrief board, with the longer notes on a second page and the way on offered on both. "What you did" is made from the record, never from discoveries. The Spark Tube step becomes `factCard()`, and the last button goes to the world map.

## How the three questions fared

All three failed the standard in `QUIZ-RETHINK-BRIEF.md` and are replaced. Each asked about the process in the abstract, had one sensible answer and two that no child would choose, and did not need its evidence.

| | Was | Now | Evidence on its sheet | Answers |
|---|---|---|---|---|
| 1 | "Why did the rules on your brief help?" | Which rule does Popper's idea break? | The child's newest sample from Crazy Brief as a moving model with its parts named and its ticket, beside the brief as it was then; the fact tags stay hidden | Three word buttons, the three rule tickets |
| 2 | "What did the tests in the Crash Dome show you?" | Where was the rain written down before the test? | The child's brief card, the chalkboard's "Not tested yet" line, and the photograph of the child's own first rain test | Three word buttons |
| 3 | "Which feedback should matter most?" | Whose change breaks no rule on your brief? | The brief and the invention from a round of the child's own Showdown; the check crosses stay hidden | Three picture rows, the three people's requests |

- Each question is left out when its evidence is not in the record, so some children are asked two, or one.
- All three use the shared one sheet, with "Give me a hint", no "Try again", and replies built from the record.
- A weakness in question 3: whenever it is asked, the answer is Nan Dot's request. The horn is the tempting other answer.

## Questions for the owner

These are in a new section dated 14 December 2026 in `QUESTIONS-FOR-OWNER.md`.

- **A. May the hour grow?** Play is now about 55 minutes against 51, which leaves about 2 minutes for the class discussion inside the hour. I recommend allowing it, as was allowed for Robot Farm; if the hour must hold exactly, Idea Storm would drop from six ideas to five.
- **B. May the tower keep its digital clock?** A short rule from games 4 to 6 removes clocks that are only scenery. I recommend keeping the one clock on the tower as part of the landmark; the catch is that a child may wonder whether time matters.

The same section tells the owner what I decided within the rules: the three new questions, nothing worked by holding, no level name says "swipe" so no name changes, and the game ends on the world map. It also notes that older questions 8 and 9 are now settled.

## Points for the main session

- The shared world files know only the six games of chapter 1 (`ORDER` in `world/state.js`). They need extending to the chapter 2 towns (this game's id is `inv`) once, for all six games, before any opening is built. The opening's brief tells its builder not to write a stand-in.
- I found no "Turn the page" in `debrief/debrief.js`, so the closing's builder may have to build the board's second page inside the level.

## Words

`WORDS-NEEDED.md` holds 76 items for the writer.

- 16 are sentences and button words in the levels.
- 23 are for the three questions.
- 6 are for the yard map and shared buttons.
- 1 is the fact card's title.
- 30 are the `why` and `clue` sentences of the fifteen discoveries.

The briefs refer to these items by number.

## Not checked

- I did not check that every "result that must come out" still holds; I changed no part, weight or judging rule.
- The slip positions, and the 92-pixel offset for cards in levels 4 and 5, are reasoned from the layouts in the briefs, not from pictures.

Files are in `/home/user/ai-lab-v3-full-day/docs/redesign/concepts/impossible-inventions/`:
- `DIRECTION.md`
- `BUILDER-RULES.md`
- `QUESTIONS-FOR-OWNER.md`
- `WORDS-NEEDED.md`
- `levels/0-opening/BRIEF.md`
- `levels/1-crazy-brief/BRIEF.md`
- `levels/2-idea-storm/BRIEF.md`
- `levels/3-frankenstein-builder/BRIEF.md`
- `levels/4-crash-test/BRIEF.md`
- `levels/5-inventor-showdown/BRIEF.md`
- `levels/6-prize-giving/BRIEF.md`

---

## director 3

The plan for Operation Surprise now agrees with `docs/redesign/GAMES-7-12-UPDATE.md`. I edited only files in `/home/user/ai-lab-v3-full-day/docs/redesign/concepts/operation-surprise/`, built nothing, rendered nothing and did not commit. While I worked, a commit by someone else (`f6f95fc`, "Plans for games 7 to 12 and play script repairs, in progress") took in most of my edits. The rest of my edits are uncommitted: `QUESTIONS-FOR-OWNER.md`, the briefs of levels 5 and 6, `BUILDER-RULES.md` and the new `WORDS-NEEDED.md`.

**One thing outside this folder blocks the opening.** The shared world files (`docs/redesign/concepts/world/`) know only the six towns of chapter 1. Someone must add the chapter 2 towns once for all six games. For this game I proposed the town id `surprise`, ninth in `ORDER`, finished when the closing is in `opsurprise.game.v1`. Section 6 of the direction says exactly what is needed.

## What changed in the direction (`DIRECTION.md`)

- **Words.** The "placeholder" wording is gone. New sentences are named by number (W1 to W50, D1 to D15) and come from the Sonnet 5.5 writer.
- **How the game begins (section 6, rewritten).** A new game shows the title and one "Start" button from the shared world module, then the world map with the eight earlier games finished, then the ride in the bakery's van, with "Skip the ride" on a return. The game ends by going back to the world map. The level's own scene never starts behind the title.
- **The ride no longer stops at the bakery.** The shared travel rule is that a vehicle never pauses, so the cake is on board from the start and the baker waves as the van passes.
- **The house map (section 7).** There is no menu. A level has one round map button; the house map has one round globe button and a row of "My discoveries", "Start a new game" and the music button.
- **Discoveries (section 8, rewritten).** The bunting of twenty flags, `house/points.js` and the record's `found` field are gone. The shared discovery module shows Florence's discovery glass and the "My discoveries" book, fed by one ledger, `house/discoveries.js`. The book lists the five mini-games with three lines each. The fact card is face down until the glass is three quarters full and the closing has been played. The child never sees "points" or a number.
- **Screen rules (section 11, rewritten).**
  - Only the most likely next press has the turning outline, and nothing glows or pulses.
  - Labels are plain white words with a dark edge, with no pill, box or top bar.
  - A notice never covers a pressable thing.
  - Instructions are pages with "Next" and "Back", "Show me" on pages that ask the child to try, held sentences, and "Skip the instructions" on a return.
  - Every step has an `?at=` address.
  - Every level has review and recovery, and "Start again" where several things are set before a test.
  - "Pause" stands in the two places with a moving clock, and it locks the controls, as in Power City.
  - The game is mouse only and is checked at 1280 by 720 and 1366 by 768.
- **The Sensor Vision button moved** from Florence's band to the bottom left corner of the picture, so that it keeps its place while pages show. Discovery slips therefore rise at the top (`slip: 'top'`).
- **The "said slip" is new.** Played scenes keep their pace, and their lines stay on a slip of paper until the child's next press.
- **Sections 13 and 14** now describe the shared debrief board, the new questions, the play script as part of each level, and the module check.

## What changed in the builders' rules (`BUILDER-RULES.md`)

- The "trial level" label rule is removed.
- Builders never write words; a missing sentence goes in `game/NEW-WORDS.md`.
- Builders use the shared modules for pressable things, instructions, discoveries, the world map and the debrief, and build none of their own.
- The rules now carry the turning outline, plain labels, no menu, pages, `?at=` addresses, review and recovery, and "Pause".
- The rendering section now describes work on the MacBook and what to do when its safety check refuses a command.
- `play.mjs` is written and kept up with the level, and `mouse.mjs` gained checks for pages and "Pause".
- The house builder has two more duties: the discoveries ledger, and the said slip with the Sensor Vision button.
- The joined-game builder has five more duties: the title, the corners, the discovery set-up, the return to the world map, and `game/play.mjs` with the release check.

## What changed in each brief

Every brief lost its "placeholder" sentence. Each mini-game brief (levels 1 to 5) gained four sections: "Discoveries", "The instruction pages", "The next press" and "Review and recovery". The opening and the closing gained the last three and have no discoveries. Every brief has a fuller list of `?at=` names and a play-script line in "Finished when". There are twelve runs of pages across the levels.

- **Level 0, the opening.** It now holds the title, the world map and the ride. It has two runs of pages. The colour can be changed until "Next" is pressed. The sentence about paper flags is replaced by one about the discovery glass.
- **Level 1, Cake Smuggler.** It has four runs of pages, one for choosing and one for each route. The parcel tubes have "Pause". Its discoveries are `cake.eyes`, `cake.ways` and `cake.careful`.
- **Level 2, Guest Pass Dash.** It has one run of four pages. The picture of Tuesday night is held until "Next". It has "Start again". Its discoveries are `pass.needs`, `pass.trails` and `pass.fits`.
- **Level 3, Nook's Clue Chain.** It has two runs of pages. The red ring round a failed job is replaced by a mark of shape, because red is not used. It has "Start again". Its discoveries are `chain.trace`, `chain.pan` and `chain.quiet`.
- **Level 4, Secret Spill!** It has two runs of pages and four held sentences. Each greeting stays on the said slip. Its discoveries are `spill.both`, `spill.tags` and `spill.job`.
- **Level 5, Surprise Countdown.** It has one run of four pages. It has "Pause" and "Start again". Florence's band holds one sentence for the whole live half hour, and her remarks move to the result. The pulsing ring became the turning outline. Its discoveries are `count.cards`, `count.other` and `count.surprise`.
- **Level 6, the closing.** I rewrote it. The Mission Debrief is the shared board on Juno's clipboard, with a second page reached by "Turn the page". The questions are replaced. The bunting step is gone, and the fact card comes from the shared module. "Finish" returns to the world map.

## How the three questions fared

All three failed the standard in `QUIZ-RETHINK-BRIEF.md`. Each asked about an idea in the abstract, none could be answered from evidence on its own screen, and each set one sensible answer beside a silly one (a crystal ball, a bolted door). They also used "try again" and a "Pass over this one" button. I replaced all three:

1. **Word answers, from the Nook's Clue Chain record.** Two of Nook's shelves each hold two clue cards. The child says on which shelf Nook could join the two and work out something new. The answers are the top shelf, the bottom shelf, or neither "because nobody told Nook".
2. **Picture answers, from the Guest Pass Dash record.** A visitor from the child's first test stands on the porch with what they came for in their own words. The child chooses among three bands: the one that fits, one with the right room and the wrong length, and one with the right length that opens the whole house.
3. **Word answers; Florence's reply uses the Secret Spill record.** The evidence is the device card of Juno's bedside light and the scroll line "Juno: your light was on until midnight." The answers are: use it only for its job; switch it off; or leave it, because what it said is true.

The closing brief gives, for each question, the record fields, which answer Florence is looking for, the hints, the reply's forms, and how the evidence moves. All three fit every record, and a question with a broken field is left out.

## Questions for the owner

A new section dated 14 December 2026 in `QUESTIONS-FOR-OWNER.md` first lists what changed and needs no answer, and then asks four questions, numbered 12 to 15:

- **12. May the three new questions replace the old ones?** I recommend yes.
- **13. May played scenes keep their pace, with their lines kept on the said slip?** The alternative is that every bubble waits for "Next". I recommend the slip.
- **14. May Florence's band hold one sentence through the live half hour, with her remarks in the result?** I recommend yes.
- **15. May the hour grow to 50 minutes of play, leaving about 7 for discussion?** I recommend yes; the simplest cut is to invite only one second cake route.

No level name says "swipe", so I proposed no new names. The old question 8, about the bunting, is marked as no longer standing.

## Words needed

`WORDS-NEEDED.md` holds 84 numbered items, which come to about 120 sentences when every form for different records is written out. They are W1 to W50, with W32 and W45 as three answers each, and thirty discovery sentences, a `why` and a `clue` for each of D1 to D15. Of the 54 W items, six are button names, two are words under the pointer, one is the fact card's title, and 45 are sentences or sets of sentences. The writer's answers are expected in `WORDS-WRITTEN.md` in the same folder.

## Files

- `/home/user/ai-lab-v3-full-day/docs/redesign/concepts/operation-surprise/DIRECTION.md`
- `/home/user/ai-lab-v3-full-day/docs/redesign/concepts/operation-surprise/BUILDER-RULES.md`
- `/home/user/ai-lab-v3-full-day/docs/redesign/concepts/operation-surprise/QUESTIONS-FOR-OWNER.md`
- `/home/user/ai-lab-v3-full-day/docs/redesign/concepts/operation-surprise/WORDS-NEEDED.md`
- `/home/user/ai-lab-v3-full-day/docs/redesign/concepts/operation-surprise/levels/0-opening/BRIEF.md`
- `/home/user/ai-lab-v3-full-day/docs/redesign/concepts/operation-surprise/levels/1-cake-smuggler/BRIEF.md`
- `/home/user/ai-lab-v3-full-day/docs/redesign/concepts/operation-surprise/levels/2-guest-pass-dash/BRIEF.md`
- `/home/user/ai-lab-v3-full-day/docs/redesign/concepts/operation-surprise/levels/3-nooks-clue-chain/BRIEF.md`
- `/home/user/ai-lab-v3-full-day/docs/redesign/concepts/operation-surprise/levels/4-secret-spill/BRIEF.md`
- `/home/user/ai-lab-v3-full-day/docs/redesign/concepts/operation-surprise/levels/5-surprise-countdown/BRIEF.md`
- `/home/user/ai-lab-v3-full-day/docs/redesign/concepts/operation-surprise/levels/6-surprise/BRIEF.md`

---

## director 4

The Smart Port plan has been revised to agree with `docs/redesign/GAMES-7-12-UPDATE.md`. It is still a plan only. I built nothing, rendered nothing, committed nothing, started no other agent, and edited nothing outside `/home/user/ai-lab-v3-full-day/docs/redesign/concepts/smart-port/`.

**What changed in the direction (`DIRECTION.md`)**

- Every instruction about a "trial" level or "placeholder" words has been removed. A note at the top says the plan was revised on 14 December 2026.
- The opening is now a title screen with one "Start" button, then the world map with the earlier games shown as finished, then a short journey by water bus to the port. It uses the shared world module. There is no menu, and each level's corner holds one round map button.
- Discovery Points have become discoveries, using the shared discovery module. The game has fifteen discoveries, three in each of the five played levels. The child sees them in Florence's discovery glass and in "My discoveries", and never sees the word "points" or a number. The earlier pennant meter and the points file are withdrawn.
- The fact card turns face up when three quarters of the glass's rim is filled and the last level has been played.
- The section on buttons and words now says that only the most likely next press has the turning outline, that nothing glows or sparkles, that labels have no pill, box or outline, that words on the picture are white with a thin dark edge, and that notices never cover something that can be pressed.
- A "Pause" button is planned wherever a clock moves, and every level has a way to review a result and recover from a mistake.
- The game is mouse only and is checked on laptop screens only, at 1280 by 720 and 1366 by 768.
- The red ring that marked a problem is now a teal dashed ring, so that it is not mistaken for something to press.

**What changed in the builders' rules (`BUILDER-RULES.md`)**

- The file was rewritten in twelve sections. A new section covers instruction pages, discoveries and the next press.
- The rules now say that each level's play script is part of the level, is written with it and is kept up with it.
- Words that are not yet written are left empty and listed as warnings, and nothing is released while any word is empty. No builder writes a sentence that a child reads.
- The builder of the joined game has seven named duties, including the whole play script and the release check.

**What changed in each brief**

- **Opening (`levels/0-opening`).** The steps are renumbered to begin with the title, the world map and the journey. It has three instruction pages, a "Pause" on the toy harbour, and new sections on the next press and on review and recovery.
- **Agent Jobs (`levels/1-agent-jobs`).** Three instruction pages and three discoveries with their exact moments. It gains a reset button. Tags are now white words with a dark edge.
- **Container Sort (`levels/2-container-sort`).** Three instruction pages and three discoveries. The child's first try stays on screen in small, where before a comparison appeared only under the pointer.
- **Crane Scheduler (`levels/3-crane-scheduler`).** Two sets of instruction pages, three and then two. The muddle no longer starts by itself; the child starts it.
- **Hand-off Debugger (`levels/4-hand-off-debugger`).** Three instruction pages, three discoveries and a reset button.
- **Port Rush (`levels/5-port-rush`).** Three instruction pages, a held sentence before the first hour, and "Pause" while the clock runs.
- **Closing (`levels/6-closing`).** Rewritten. It uses the shared Mission Debrief board, the three new questions, the fact card from the shared module, and an end button that opens the world map.

Every played level also now has "Next" and "Back" on its instruction pages, "Show me" on its try pages, "Skip the instructions" on a return visit, and an `?at=` address for each step.

**How the three Florence questions fared**

All three old questions failed the standard in `QUIZ-RETHINK-BRIEF.md`, so all three are redesigned.

1. The first question asks which message left something out. The evidence is the pads in fog with box 07 and the child's own flag, and the answers are the three message slips shown as pictures.
2. The second question asks why nobody plugged in the cold box. The evidence is pad 2, the plug on the ground, the two robots' speech bubbles and the tag on the stone.
3. The third question asks which evening is best for the city. The evidence is three evenings from the port's own model, with their boxes moved, finishing times, wrong boxes and waits. The marks stay hidden until the child answers.

Each reply is built from the child's own record of play.

**Questions for the owner**

These are in a new section dated 14 December 2026 in `QUESTIONS-FOR-OWNER.md`.

- **15.** All three questions are new, and two of them come from Hand-off Debugger. I recommend accepting this, because that level carries the game's main idea.
- **16.** On the world map in chapter 2, how should the six chapter-1 towns show as finished? I recommend small round ticks without words, with the town's name appearing under the pointer.
- **17.** In Port Rush an answer cannot be taken back within a shift. I recommend allowing this, because the child can play the shift again.
- **18.** The hour grows by about four minutes on a first play because of the title, the map, the journey and the instruction pages. I recommend accepting this.

**Words needed**

`WORDS-NEEDED.md` is new and has 81 numbered sentences for the writer, each with its place and what it must say. Entry 42 needs four forms.

**Things the main session should know**

- The shared world files know only the six chapter-1 towns. They must learn chapter 2 before the opening can be built whole. That work is outside my folder, so I have only noted it in the direction and in question 16.
- No level name or instruction used the word "swipe", so nothing needed renaming.
- Both `DIRECTION.md` and `BUILDER-RULES.md` carry the revision on disk. An earlier `git status` listing did not show them as modified, and my recheck of the diff was cut short before it could confirm them. Please confirm both appear when you commit.

Files are in `/home/user/ai-lab-v3-full-day/docs/redesign/concepts/smart-port/`:
- `DIRECTION.md`
- `BUILDER-RULES.md`
- `QUESTIONS-FOR-OWNER.md`
- `WORDS-NEEDED.md`
- `levels/0-opening/BRIEF.md`
- `levels/1-agent-jobs/BRIEF.md`
- `levels/2-container-sort/BRIEF.md`
- `levels/3-crane-scheduler/BRIEF.md`
- `levels/4-hand-off-debugger/BRIEF.md`
- `levels/5-port-rush/BRIEF.md`
- `levels/6-closing/BRIEF.md`

---

## director 5

The Rescue Crew plan is revised to agree with `docs/redesign/GAMES-7-12-UPDATE.md`. I changed files only inside `/home/user/ai-lab-v3-full-day/docs/redesign/concepts/rescue-crew/`, in the cloud copy. I did not commit, render or start any agent, and I checked the result only by reading it and by searching for stale words.

**The direction** (`/home/user/ai-lab-v3-full-day/docs/redesign/concepts/rescue-crew/DIRECTION.md`)

- The game now opens with a title screen and "Start", then the world map with the earlier games shown as finished, then the ride into the valley, all through the shared world module. There is no menu, only the one round map button.
- Discovery Points have become discoveries in Florence's discovery glass, through the shared discovery module. The ledger of fifteen events is in `valley/discoveries.js`, and the child never sees "points" or a number.
- The Mission Debrief is the shared board, dressed as the station's Day Book, with a page of longer notes behind it.
- The section on the screen was rewritten:
  - Only the most likely next press has the turning outline, with no glow or sparkles.
  - Things that only tell have no pill, box or outline, and words on the picture are white with a dark edge.
  - Instructions are pages with "Next" and "Back".
  - Every level has review and recovery, and "Pause" is in Triage Desk and Resource Board, the two levels where a clock runs.
  - The game is mouse only, checked at 1280 by 720 and 1366 by 768.
  - Nothing says "trial" or "placeholder".
- Each level's play script is now written and kept up with the level.

**The builders' rules** (`/home/user/ai-lab-v3-full-day/docs/redesign/concepts/rescue-crew/BUILDER-RULES.md`)

- The rules carry the same standards as the direction and a new reading list.
- Builders write no words for children; missing words go to `game/NEW-WORDS.md`.
- Builders do not edit the shared modules.
- The section on discoveries is rewritten, the play script has new duties, and the release check is added.

**The briefs** (`/home/user/ai-lab-v3-full-day/docs/redesign/concepts/rescue-crew/levels/<level>/BRIEF.md`)

Every brief now has its instruction pages and held sentences, a table giving the `?at=` address and the one next press for each step, a section on review and recovery, and a section on its play script. Briefs 1 to 5 each have three named discoveries, with what the "why" and "clue" sentences must say.

- **0, The Big Snow:** it gains the title screen, the world map, the ride and "Skip the ride". Its timed prompts are removed.
- **1, Triage Desk:** it gains "Pause", and try pages with "Show me" for ringing back and for hanging the cards.
- **2, Search Drone:** holding is its one special action. "Compare the two ways" is now a click, and the battery has no plate.
- **3, Resource Board:** dragging is its one special action. It gains "Pause".
- **4, Override Room:** the lever now only chooses, and a separate button gives the answer. The note no longer arrives on a timer.
- **5, Crisis Command:** it uses single clicks only. One discovery that could be earned without looking at evidence is replaced.
- **6, Lanterns on the Hill:** it is rewritten around the shared debrief board, the new questions on the shared one-sheet layout, the shared fact card and the way on to the world map.

**How the three questions fared**

All three failed the standard in `QUIZ-RETHINK-BRIEF.md` and are replaced. Each old question asked about an idea in general, showed no evidence, and set one sensible answer beside two silly ones.

1. **Question 1, from Search Drone:** it shows Scout's two "Very sure" marks beside the photographs of what was there, which are scarecrows at one and sledgers at the other. It asks what the photographs show about "Very sure".
2. **Question 2, from Triage Desk:** it shows the need cards of Mr Finch, the school bus and 3 Pine Row. It asks which report came from the place that could wait least; the loudest report and the one with the most people are the tempting answers.
3. **Question 3, from Override Room:** it shows the bridge and Mill Lane side by side, where Tally was very sure both times and a person disagreed both times. It asks what told the sound plan from the other.

Each is built from the child's record, has "Give me a hint" and no "Try again", and is left out if its level was not played.

**Questions for the owner** (new section dated 14 December 2026 in `/home/user/ai-lab-v3-full-day/docs/redesign/concepts/rescue-crew/QUESTIONS-FOR-OWNER.md`)

- **A. The new questions:** they differ from the three in the owner's document of 7 December. I recommend keeping the new ones.
- **B. The fact card:** it is now about heat cameras and not triage, because a card must not repeat a question. I recommend keeping it, with the writer confirming the fact.

The section also says which older statements in that file no longer hold.

**For the main session, not the owner:** the shared world module knows only games 1 to 6. It must be extended to games 7 to 12 before the title screen, map and journey can be built as written. Until then the builder uses `?worlddone=`.

**Words needed:** `/home/user/ai-lab-v3-full-day/docs/redesign/concepts/rescue-crew/WORDS-NEEDED.md` has 87 numbered entries, W1 to W87, each with its place and what it must say. Several ask for more than one form. Thirty of them are the "why" and "clue" sentences of the fifteen discoveries. I wrote none of the sentences; the briefs cite the numbers.

---

## director 6

The Rocket Base plan (game 12) is revised to agree with `docs/redesign/GAMES-7-12-UPDATE.md`. I edited only files in `/home/user/ai-lab-v3-full-day/docs/redesign/concepts/rocket-base/`. Nothing was rendered, nothing was committed and no agent was started.

**One thing stands in the way of the opening.** The shared world map draws only the six towns of chapter 1, and Rocket Base opens on it as the last game of chapter 2. The shared world module must be extended for chapter 2 by its own builder before the opening can be built as planned. The Rocket Base builders can build everything else first. This is written in section 6 of the direction and is question 17 for the owner.

**What changed in the direction (`DIRECTION.md`)**
- Every instruction to show "trial" or "placeholder" words is gone. The direction now says that the writer writes the words and that nothing on screen says trial or placeholder.
- Section 6 is rewritten. The game begins with a title screen and "Start", then the shared world map with the earlier games finished, then the journey. Pressing "Finish" at the end returns to the world map.
- Section 9 is rewritten. Discovery Points are now discoveries in the shared discovery glass. There is a ledger of fifteen events, the "My discoveries" book lists them by level, and the fact card turns face up through the shared module. The child never sees "points" or a number.
- Section 12 is rewritten:
  - Only the most likely next press has the turning outline, and a real decision has no outline at all, because an outline there would be advice.
  - Nothing glows or sparkles, and labels that only tell have no pill, box or outline.
  - Words on the picture are white with a dark edge, and a notice never covers something pressable.
  - Instructions are pages with "Next" and "Back", with "Show me" on a page to try, held sentences, and "Skip the instructions" on a return.
  - Levels with a moving clock have "Pause", and every level has review and recovery.
  - The game is mouse only and is checked at two laptop sizes.
- Section 14 now names the shared modules, says the play script is part of each level, and gives the order of work with the proud plan and the release check.
- The plan now adds up to about 64 minutes, up from 60.

**What changed in the builders' rules (`BUILDER-RULES.md`)**
- The read-first list includes the shared modules' READMEs.
- Builders write no words for children; a missing sentence goes into a list for the writer.
- Builders do not edit shared modules, record discoveries only through the shared module, and show no points or numbers.
- The trial label rule is replaced by "nothing says trial or placeholder".
- Each level's play script is written and kept up with the level, and it includes a check that nothing waits on a timer.
- The mouse checks, the base builder's duties (including the discoveries ledger and its check) and the joined-game builder's duties are extended.

**What changed in each brief (`levels/<level>/BRIEF.md`)**
All seven briefs now give the instruction pages, the held places, which press has the outline, where the discovery slip sits, the discoveries the level can give, the expected counts, the play script's paths, and an `?at=` name for every step.
- **Opening:** it begins with the title, the world map and the ride (with "Skip the ride"), and has one instruction page and three held sentences.
- **Engine Fire:** it has four instruction pages, the last a page to try the lever at Low. It has "Pause". Its record gains whether the child looked at the second warning and whether a sensor swap was tried.
- **Shake Test:** it has two pages and a page to try the dials. The parts' histories lose their boxes, a button takes every brace off, and a teal dashed ring replaces the red ring with a cross. There is no clock, so there is no "Pause".
- **Navigation Malfunction:** it has two pages, a page to try the tape, and "Pause". The result strip has whole sentences for each case.
- **Abort Drill:** it has two pages, a page to try a plug, a button that resets the plugs, and "Pause". There are eight whole outcome sentences, and Florence reads the strip's own words.
- **T-Minus 60:** it has two pages and a page to try a pin. The child can keep a decision or take it back, and can pin as often as they like. Go, Wait and No-Go never have the outline. "Pause" shows whenever the clock runs.
- **Closing:** the Mission Debrief is on Imani's clipboard through the shared board. The three questions are new, the fact card comes through the shared module, and "Finish" returns to the world map. A claim about the leader's page was removed.

**How the three questions fared**
All three original questions failed the standard in `QUIZ-RETHINK-BRIEF.md`, and I replaced each one. In every new question the three answers have the same form and length, and each reply ends with the idea.
- **Question 1 (Engine Fire)** is a word question. It asks why a new sensor cured the warning in the first firing and could not have cured it in the second. The evidence on screen is the pairs of gauges from both firings. The answer Florence is looking for is that the two sensors of each pair agreed.
- **Question 2 (Shake Test)** is a picture question. It asks which of three parts that all moved a little had to have a brace. The evidence is Priya's notebook, with each part's movement beside its own limit. The answer is the fuel pipe bracket.
- **Question 3 (launch morning)** is a word question. It asks what the team knew at 05:42, when the wind high up was 95 and the tested line was 50. The evidence is the wind panel with its line and label, and Tick's list. The answer is that nobody could say Kestrel was safe, because it had never been tested in wind that strong.

**Questions for the owner (new section dated 14 December 2026 in `QUESTIONS-FOR-OWNER.md`)**
- **17. Chapter 2 on the world map.** I recommend extending the shared map once for games 7 to 12. Chapter 1 would show as finished at once, and chapter 2's earlier towns would be uncovered in turn.
- **18. The fact card and question 3 are on the same subject.** Both are about wind high above the pad. I recommend keeping the owner's card. The alternative is a card about engines fired while bolted down.
- **19. The hour is about four minutes longer.** I recommend accepting about 64 minutes.

The same section records three smaller things. Old question 9 is settled by the shared discovery glass. Old question 16 ("Chapter 3 is coming.") is still open. No level name says "swipe", so no level needs a new name. I also corrected the old bullet that said the words are labelled placeholders.

**Sentences needed from the writer**
`WORDS-NEEDED.md` lists 170 items, numbered W1 to W170, each with its place and what it must say. I wrote none of them.
- Part A has 118 items that the revision needs: instruction pages, held sentences, button words, the three questions with their answers, replies and hints, and fifteen clues for the discovery book.
- Part B has 52 items that the first plan had left to a builder to compose from the record: the Evidence Wall cards, the stations' answers and the base-map sentences.

**What I checked**
- Every edit was applied by a script that required the old text to occur exactly once.
- I searched the direction, the rules and all the briefs for leftover mentions of placeholder, trial, points, pill, glow, swipe and phone sizes. Only intended mentions remain, such as the rule that nothing says trial.
- No W number used in the plan is above 170.
- I did not check the shared modules beyond their READMEs, so the calls the briefs name follow the READMEs as written.

Files are in `/home/user/ai-lab-v3-full-day/docs/redesign/concepts/rocket-base/`:
- DIRECTION.md
- BUILDER-RULES.md
- QUESTIONS-FOR-OWNER.md
- WORDS-NEEDED.md (new)
- levels/0-opening/BRIEF.md
- levels/1-engine-fire/BRIEF.md
- levels/2-shake-test/BRIEF.md
- levels/3-navigation-malfunction/BRIEF.md
- levels/4-abort-drill/BRIEF.md
- levels/5-t-minus-60/BRIEF.md
- levels/6-closing/BRIEF.md

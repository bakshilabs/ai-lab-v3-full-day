# City Streets: the owner's decisions (30 November 2026)

City Streets is the second game of the AI Lab, straight after Eco Town. It replaces "Drones at work" in second place. It was called Crossways in the wireframes (town id `roads`); the owner renamed it City Streets.

The owner's brief is in `brief.txt` (the original file is `brief-original.rtf`). Where the brief and the decisions below disagree, the decisions win.

## The four answers the owner gave

1. **Florence is never wrong.** The brief has Florence wanting to make traffic faster and saying the shuttle is "100% ready" after one test. The owner chose to keep the rule from Eco Town instead. Florence does what she is asked and suggests plans. Some plans only make cars faster. The child's own tests show which plan works for everyone. Florence never claims something is ready, right or sure when it is not, and the game never says how sure she is.
2. **The game is built from the brief's mini-games,** not from Eco Town's "ask, test, choose" order. There are seven parts, each made by its own design agent, and each must look and play differently:
   - `opening-and-recap`: the district opens (0 to 5 minutes), and the closing recap with a three-question quiz (57 to 60 minutes).
   - `traffic-detective`: find where journeys go wrong.
   - `build-the-network`: design a bus or metro route.
   - `redesign-the-street`: share out the road space.
   - `shuttle-test`: test the self-driving shuttle in different situations.
   - `morning-rush`: run the whole district in the rush hour.
   - `surprise-event`: something changes and the plan must be checked again.
3. **Rewards.** The owner allowed only the closing quiz. There is **no money budget, no stars or badges, and no Evidence Points.** The owner did not choose "a limit on stops and road space" either, so a part must not be built around "you can only afford five stops". A street's real width is a fact of the place, not a budget, so the street part may still have less room than the child wants.
4. **Outlines first.** Each agent writes a short outline of its place and activity in `<part>/outline.md`. Claude checks that no two are alike. The owner sees all the outlines before anything is built.

## Rules carried over from Eco Town

- Words for children are plain British English in full sentences. Until OpenAI writes them, every word a child reads is a labelled placeholder.
- Mouse only. Nothing a child types leaves the device. No names of real children.
- The classrooms have fast Windows computers, so do not hold back the look.
- Say "check" and "plan", never "lens" or "solution". Say "pollution", never "smoke".
- The block style, the family and Florence's band come from `../level-kit/`. The kit must not be changed.

## The district's layout (30 Nov 2026)

The seven agents' scenes disagreed about two positions. The owner said "you decide", so Claude decided, following the town map in `map/`:

- The clock tower stands on the north-west corner of the crossroads.
- The park, with its pond and bandstand, is south-west of the crossroads, south of the southern shops, with the park road and park gate between them.

The town map in `map/index.html` is the one layout for every part. A shared district built from it is in `district/` (in progress); every part uses it when the game is built, and no part builds its own town.

## Improving the storyboard before building (owner, 30 Nov 2026)

The owner agreed to this order: the shared district first, then the opening part improved as a sample, then the other parts. Every improved screen is shown to the owner beside the screen it replaces ("show before and after"). The pictures as they stood before the improvement round are those of commit `8255c67`.

## The clock is digital (owner, 30 Nov 2026)

"If there is a clock tower, the clock should be digital." The clock on the clock tower shows the time as figures (for example 8:10), in every part and on the map's pictures. The shared district draws it; no part draws a clock face with hands.

## The new brief decides the shape (owner, 30 Nov 2026)

The owner supplied design briefs for all eighteen games (`docs/briefs/`). For City Streets the owner said to follow the new brief on two points where it differs from the first one:

- **The concert surprise is part of Morning Rush**, not a part of its own. The brief gives the two together eight minutes (46 to 54).
- **The closing is the brief's debrief**: the child chooses the district's own goals, and the leader asks the debrief question. The three-question quiz is dropped. This replaces the owner's earlier answer that only the closing quiz was allowed.

The brief's 60-minute flow: 0 to 7 enter the district and test three goals at one junction; 7 to 16 Traffic Detective; 16 to 27 Build the Bus Network; 27 to 37 the street with six fixed spaces; 37 to 46 the self-driving shuttle; 46 to 54 Morning Rush with the concert surprise; 54 to 60 choose the district's own goals and debrief.

The new brief also settles three of Claude's open questions: a change may improve one measure and make another worse; the child chooses the goal that Florence works towards; and journey time is what limits the bus route.

## Feedback on the screens (owner, 30 Nov 2026)

1. **Build the Bus Network needs a genuine trade-off, not one obviously correct route.** Keep the physical model, the stop pins and "run the morning". Add one tension: more stops serve more people but make everyone's journey slower. No budgets, money or extra measures.
2. **The shuttle's practice must not suggest that one example teaches a capability.** The play stays (test, fail, practise, test again, combine conditions) and the picture can stay almost the same, but the words and picture show a practice set of many examples.
3. **The documents are brought into line with the screens.** "Build the Metro / Bus Network" becomes Build the Bus Network; Evidence Points are removed; cost, population density and emergency access are removed or softened where this version does not use them; the concert is the unexpected-event extension of Morning Rush, not a sixth mini-game. This is a tidying of documents, not a change to the play. The working copy `brief.txt` carries the corrections, marked; the owner's originals are unchanged.

The five mini-games are Traffic Detective, Build the Bus Network, Redesign the Street, the Shuttle Test and Morning Rush (with the concert). The folders keep their old names (`build-the-network`, `surprise-event`).

# Level 1: Agent Jobs

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. The words in quotation marks below are the working words for the child's screen. Use them exactly as written until the Sonnet 5.5 writer's words arrive, write none of your own, and show no note anywhere that says "trial" or "placeholder". This brief was revised on 14 December 2026 to agree with `docs/redesign/GAMES-7-12-UPDATE.md`. About 8 minutes. Port 9102.

## What this level is for

The child builds the team. Nine jobs hang on Atlas, and the child gives each one to the agent it fits, or to a person. The child finds three things by doing: an agent can do only the jobs that fit what it can see and reach; a job that is on nobody's hook does not get done; and one job, deciding about a box that no machine can read, belongs to a person, because a person can open the box and look.

## Place, time and light

Roll-call Square at 07:30. Clear gold light comes low from the sea on the right, and long shadows of the agents lie across the paving towards the camera. The Port Board is behind them, dark and still. Gulls stand on its top edge. The tide is high.

## The two cameras

- **The roll-call view, for giving out the jobs.** At a child's height, facing the row. From left to right stand Atlas, Beacon, Lofty, Tally and Rumble, and at the right end Marla with her mug, and Finn sitting on a bollard in front of her. Every agent is at least 240 pixels tall and Marla at least 260. Each agent has a short rail of three hooks across its chest. Marla has one hook, on the lanyard round her neck. Atlas has its nine arms, each holding one tag at the start. At the far left, beside Atlas, stands a plain grey rack with nine hooks and a small sign, "Nobody yet". A job tag is a wooden label 150 pixels wide and 64 pixels high with its words in two lines and a small picture, on a yellow plate. The hooks, the rails and the rack must leave every face clear.
- **The cab view, for the trial hour.** The camera rises in two seconds to the height of a crane cab at the west end of the quay, looking north-east: Sea Otter and crane B in the right foreground, the three pads and the yard in the middle, the gate at the top left, and Beacon's mast at the bottom left. Each agent at its post is at least 90 pixels tall, and the spyglass sits at the top right.

## The nine job tags

Each tag fits one owner. The words on the tags are:

1. "Guide each ship to its berth." It fits Beacon.
2. "Tell the port what each ship carries." It fits Beacon.
3. "Lift the boxes off the ship." It fits Lofty.
4. "Share the three cranes between the ships." It fits Lofty.
5. "Carry each box to the right row." It fits Tally.
6. "Keep the cold boxes plugged in." It fits Tally.
7. "Call each lorry at the right time." It fits Rumble.
8. "Load the right box on each lorry." It fits Rumble.
9. "Decide about a box whose slip cannot be read." It fits Marla, who is a person.

## What each agent can see and do

A click on an agent, away from its hooks, opens its card. The card stays open until the child clicks anywhere else or opens another card, and it never closes by itself. It opens beside the agent and covers no hook and no tag. The card has two lines and a small picture of the part of the port the agent can see, lit up on a tiny plan.

- Atlas: "I can do any job. I can only do one at a time."
- Beacon: "I can see the sea, the tide and the berths. I have no arms."
- Lofty: "I can see the ship and the quay under my cranes. I can lift."
- Tally: "I can see the yard and the three pads. I can carry and plug in."
- Rumble: "I can see the gate and the road. I can call lorries and load them."
- Marla: "I am one person. I can open a box and look inside."

## The numbers behind the trial hour

The trial hour unloads Sea Otter, which carries six boxes numbered 01 to 06. Box 03 is a cold box of ice lollies. The slip of box 05 was soaked by a wave and cannot be read; in truth it holds seed potatoes for Robot Farm and its lorry leaves at 08:00. The boxes come off in order.

- **Who does a job.** A tag on the agent it fits is done. A tag on Atlas is done, slowly. A tag on any other agent is not done: that agent goes to the place, looks, raises its flag and says its sentence below. A tag on Marla is done only if it is tag 9. A tag on the "Nobody yet" rack is not done.
- **The chain stops** if tag 1, 2, 3, 5 or 8 is not done. The boxes pile up at the first place in this order where the work stops: the ship for tags 1 and 2, the crane for tag 3, the pads for tag 5 and the gate for tag 8. Then no box reaches a lorry.
- **Otherwise** the number of boxes that get through is the smallest of these: 6; 3 if tag 4 is not done, because then only one crane works; 4 if tag 7 is not done, because then the lorries all come at once and block the gate; and Atlas's limit, which is 6 with no tag or one tag on Atlas, 5 with two, 4 with three or four, 3 with five or six, and 2 with seven or more.
- **The cold box** arrives warm if tag 6 is not done.
- **Box 05.** If tag 9 is on Marla, she walks to the pad, opens the door, reads the note inside and writes a new slip, and the box goes on in its turn. If tag 9 is on Atlas, Atlas guesses from the outside of the box and sends it to Long Stay, where it misses its lorry. If tag 9 is not done, the box waits on its pad. In the last two cases, box 05 does not count as reaching its lorry even if five or six boxes got through.
- The result is one object: `{ reached, stoppedAt, warm, box05, undone, atlasTags }`. `reached` is the number of boxes that reached the right lorry.

**Results that must come out:** all nine tags on Atlas gives 2 reached, box 05 not yet moved, nothing warm; every tag on the owner it fits gives 6 reached, nothing warm and box 05 right; the same but tag 9 on Atlas gives 5 reached and box 05 in Long Stay; the same but tag 6 on the rack gives 6 reached and the cold box warm; tag 3 on Beacon gives 0 reached with the boxes still on the ship and Beacon's flag up; tags 1 to 8 fitted and tag 9 on Rumble gives 5 reached, Rumble's flag up and box 05 waiting on its pad.

What an agent says when given a job that does not fit, in a bubble, with its flag up:

- Beacon: "I cannot do that job. I have no arms, and I can only see the sea."
- Lofty: "I cannot do that job. I can only see the ship and the quay."
- Tally: "I cannot do that job. I can only see the yard."
- Rumble: "I cannot do that job. I can only see the gate and the road."
- Marla: "I am one person. I cannot do that all day long."

## Step by step

1. **The level opens in the roll-call view**, with all nine tags on Atlas, whose arms sag under them, and with the instruction pages listed under "The instruction pages" below. The first press is possible at once. A tag that the child hangs on the third page stays where the child hung it.
2. **The child moves tags.** While a tag is held or chosen, every free hook turns into a yellow plate and a dashed line shows where the tag will land. A small still yellow button in the band puts all nine tags back on Atlas (sentence 8 in `WORDS-NEEDED.md`), and a tag can always be moved again. A tag can go on any free hook: an agent's, Marla's, the rack's, or back on one of Atlas's arms. Each time a tag is hung on a new owner is a decision. Nothing is judged while the child is hanging tags: a tag that does not fit hangs there quietly. When a tag leaves Atlas, that arm rises and Atlas's face brightens a little. When Marla's one hook is full and the child brings another tag, the tag swings back and Florence says: "Marla has one hook. A person can take only a few decisions."
3. **The button "Run a trial hour"** is yellow, sits in the action place at the left of the band, and can be pressed at any time, even with all nine tags still on Atlas. It has the turning outline once three or more tags have moved, and nothing has the outline before that, because where each tag goes is the child's free choice. Florence, when three or more tags have moved: "When you are ready, run a trial hour and see what the team does."
4. **The trial hour, 12 seconds.** Marla says "To your posts." The agents roll, climb and stride to their posts in two seconds while the camera rises to the cab view, and the tower clock runs from "07:30" to "08:30". Sea Otter's six boxes move through the port as the numbers above decide. Every hand-off is a canister whistling along the tube. An agent that cannot do a job goes to where the job is, looks at it, raises its flag and says its sentence. Atlas, if it still has jobs, shuttles from place to place on its little wheels with its lamp, and its other jobs wait. The spyglass shows the one most telling thing: the place where the boxes stopped, or Marla opening box 05, or Atlas guessing at it.
5. **The result, evidence first.** The port stands as the hour left it, and the child can see where the boxes are. Any place where work stopped wears the teal dashed ring, which says "look here again" and nothing more. Beside the port the child's row of owners stays in view in small, so that what the agents were given and what happened can be seen together. Then two lines of plain white words with a dark edge stand at the gate: "5 of 6 boxes reached the right lorry" and, when there is something to say about them, "The cold box arrived warm" or "Box 05 went to the wrong row". Florence's sentence is made from the same result, for example: "5 of 6 boxes reached the right lorry. Atlas guessed where box 05 should go, because Atlas could not read its slip. A machine cannot open a box and look." or "No box reached a lorry. The boxes are still on the ship, because Beacon was given the lifting and Beacon has no arms." or "All 6 boxes reached the right lorry, the ice lollies stayed cold, and Marla opened box 05 and wrote it a new slip." Then the mark for "The boxes got through": a tick for 6, a dash for 4 or 5, a cross for 3 or fewer. Every agent and every pile of boxes is on a yellow plate, and a click opens that agent's hand-off card for this hour. When fewer than 6 boxes got through, or the cold box was warm, or box 05 was not right, the first ringed place has the turning outline, and once the child has opened one hand-off card the outline moves to "Change the jobs"; "Keep this team" stays still. When all went well the outline is on "Keep this team". Trying again: "Change the jobs" in the action place returns to the roll-call view with the tags as they were; the next trial hour runs at twice the speed, in 6 seconds, with Florence saying so. Earlier tries are listed as buttons with a small picture of the row and the count. At the right end: "Keep this team". The first result is written to the record once.
6. **When the child has run two trial hours with different tags**, the second result shows with the first try's row and its count standing in small above the new row, without the child having to keep the pointer anywhere, and Florence asks: "What changed?" A click on a try button shows that try's row and result large again, and a second click puts the newest back.
7. **Atlas's new job.** When the child presses "Keep this team", the camera returns to the roll-call view. If any tags are still on Atlas, they stay there, and the port map will show Atlas still shuttling. Marla hangs one new tag on Atlas, which is not one of the nine: "Keep the Port Board for everyone." The Port Board behind the row clatters into life and shows "SMART PORT 08:30". Atlas's reels spin and it turns to face the board. Florence, made from the record: "Your team has its jobs. 6 of 6 boxes got through. Now every agent knows what is its own." or, if tags are still on Atlas or on the rack: "Your team has its jobs. 4 of 6 boxes got through. Some jobs are still with Atlas, or with nobody. You can come back and change them." Button at the right end: "Play again", or the words given by `?next`.

## Discoveries

The level calls `glass(DISCOVERIES, { slip: 'top' })` once, so that the slip of paper rises at the top left beside the round map button and never over the row of hooks. Each discovery is given once with `found()`. Florence does not say the sentence in her band: the slip shows it.

- **Noticing, `jobs.inspect`, kind `notice`.** The child finds out what each agent can see. It is given when the child has opened the cards of all four new agents, with `at` on the fourth card. Working `why`: the present words are two sentences, so a new one is needed (sentence 9 in `WORDS-NEEDED.md`).
- **Testing, `jobs.compare`, kind `test`.** The child tries two different teams and sees the two results side by side. It is given when the second result, from different tags, is on the screen with the first in small above it (step 6), with `at` on the two rows. Working `why`: "You tried two teams and saw which one moved more boxes."
- **Improving, `jobs.boundary`, kind `improve`.** The child gives the one decision that no machine can take to a person, and sees her open the box. It is given at the end of a trial hour in which tag 9 was on Marla and she opened box 05, also when that is the child's first trial hour, with `at` on Marla. Working `why`: "You gave the one decision no machine could take to a person."

**What the "My discoveries" book lists for Agent Jobs:** these three lines, in this order. A line that has been found shows its `why`. A line that has not been found shows its `clue` (sentences 10 to 12 in `WORDS-NEEDED.md`). The clue for the first must say that the agents themselves can show what they can see. The clue for the second must say that a second team can be tried and set beside the first. The clue for the third must say that one of the nine jobs is about a box that nobody can read, and ask who could find out what is in it, without naming anyone.

## The instruction pages

One run, made with `pages()`, with `seen: 'smartport.jobs.told'`. The last page's button says "Next".

1. Florence: "Atlas is holding all nine jobs. Give each job to the one it fits." `show()` rings Atlas's nine arms with `point()`. Address: `told1`.
2. Florence: "Click an agent to find out what it can see and do." `show()` rings the four new agents. Nothing opens on this page. Address: `told2`.
3. A page that asks the child to try. Florence: "Drag a tag to a hook, or click the tag and then click the hook." The tags and the hooks answer; the agents' cards do not open on this page. `ready()` is true once the child has hung one tag on a new hook, and that tag stays there. "Show me" plays `ghost()`: the drawn pointer carries the first tag from Atlas to the "Nobody yet" rack and back to Atlas, so that it shows the action and gives nothing away. Address: `told3`.

On a later play, page 1 also offers "Skip the instructions".

## The next press, step by step

The pages: "Next". Hanging tags: nothing, until three or more tags have moved, and then "Run a trial hour". The result: the first ringed place, then "Change the jobs", or "Keep this team" when all went well. After "Keep this team": the last button.

## Review and recovery

Every tag can be moved again, the small button puts all nine back on Atlas, "Change the jobs" returns with the tags as they were, earlier tries stay listed and can be shown again, and the first try stays in small beside a second result. The first result is written to the record once and is never lost by going back.

## What each choice changes

- Every tag's owner changes the trial hour, through `port/sim.js`.
- On the port map: each agent stands at its post with its tags on it; Atlas sits at the Port Board, or, if it still holds any of the nine jobs, trundles between the board and one place; the line of lorries at the gate has no lorry when the last result reached 6, two lorries for 4 or 5, and five for 3 or fewer.

## The record

Field `jobs`: `{ owners: { 1..9 }, first: { reached, warm, box05 }, last: { reached, warm, box05 }, tries }`. Each owner is `'atlas'`, `'beacon'`, `'lofty'`, `'tally'`, `'rumble'`, `'marla'` or `'nobody'`. `box05` is `'right'`, `'wrongRow'`, `'waiting'` or `'notMoved'`. Ready-made value: every tag on the owner it fits; `first` as `{ reached: 2, warm: false, box05: 'notMoved' }`; `last` as `{ reached: 6, warm: false, box05: 'right' }`.

## Sounds

Gulls and halyards; a wooden knock as a tag lands on a hook, a little higher for each further tag; Atlas's sigh of reels as a tag leaves; each agent's notes when it is given a tag (the same notes whether the tag fits or not, so that the sound gives nothing away); the whistle and "pock" of canisters; the "hm?" of two rising notes with a flag going up; the bonk where boxes stop; the Port Board's clatter; the ding and the tune.

## The four counts expected

Presses that only move on: 2 ("Keep this team" and the last button). Presses on the three instruction pages are counted apart. Decisions: at least 9, usually 11 to 13. Longest wait: 12 seconds. First action: possible at once on the pages, and within 5 seconds of leaving the last page.

## The sample path for `play.mjs`

Read page 1; go on to page 2, back and on again; on page 3 press "Show me", then hang tag 1 on the "Nobody yet" rack yourself, then "Next". Put all nine tags back on Atlas with the small button. Open Beacon's card and Tally's card. Run a trial hour with all nine tags on Atlas. Change the jobs: give tags 1 and 2 to Beacon, 3 and 4 to Lofty, 5 to Tally, 6 to Rumble, 7 and 8 to Rumble (the third hook), and leave 9 on Atlas. Run a trial hour. Open Rumble's hand-off card. Change the jobs: move tag 6 to Tally and tag 9 to Marla. Open Lofty's and Rumble's cards. Run a trial hour. Check that the earlier try stands in small above the new row, and click a try button to show it large. Keep this team. End. Then open the level a second time and check "Skip the instructions" and that no discovery is given twice. The play script is written with the level and changed whenever a step or a page changes.

## Names for `?at=`

`told1`, `told2`, `told3`, `row`, `card` (an agent's card open), `trial`, `result`, `compare`, `board`, `end`.

## Finished when

- Every tag can be read whole at 1280 by 720 and at 1366 by 768, on Atlas, on a hook and while held.
- A tag dropped anywhere that is not a hook glides back to where it came from, and Florence says: "That is not a hook. Drop the tag on an agent's hook."
- All the results that must come out do come out, proved by `port/sim-check.mjs`, and Florence's count equals the white words beside it on every try.
- In the trial hour a child can follow at least one box from the ship to a lorry with their eye, and can see a canister cross at each hand-off.
- An agent with a job that does not fit is funny and plain to see, and is never shown as broken or sad.
- The faces are at the sizes given in both views.

- Each instruction page still shows the same words after 30 seconds without a press, each ring is whole on the screen at both sizes, and "Show me" gives nothing away.
- Each of the three discoveries is pictured at the moment it is made, and its slip, ring and dot cover nothing that can be pressed.
- Nothing that only tells has a box, a plate or a pill, nothing is red, and at each step only the thing named above has the turning outline.

## The three things most likely to go wrong

1. The row is crowded: nine tags, six owners, a rack, hooks and bubbles. Keep the tags on the lower third of each figure, the faces clear above them, and open one card or bubble at a time.
2. The trial hour is a blur. Slow the eye down: one box moves at a time through each hand-off, and the spyglass holds on the one thing that mattered for at least three seconds.
3. The sound or a glow gives the answer away while the child is hanging tags. Nothing may tell the child whether a tag fits until the trial hour runs.

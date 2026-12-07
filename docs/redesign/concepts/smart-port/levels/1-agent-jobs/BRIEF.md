# Level 1: Agent Jobs

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Every word in quotation marks below is a placeholder for the child's screen and is used exactly as written. About 8 minutes. Port 9102.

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

A click on an agent, away from its hooks, opens its card for as long as the pointer stays on it. The card has two lines and a small picture of the part of the port the agent can see, lit up on a tiny plan.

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

1. **The level opens live in the roll-call view**, with all nine tags on Atlas, whose arms sag under them. Florence: "Atlas is holding all nine jobs. Give each job to the one it fits. Click an agent to find out what it can see and do. Drag a tag to a hook, or click the tag and then click the hook." The first action is possible within 5 seconds.
2. **The child moves tags.** A tag can go on any free hook: an agent's, Marla's, the rack's, or back on one of Atlas's arms. Each time a tag is hung on a new owner is a decision. Nothing is judged while the child is hanging tags: a tag that does not fit hangs there quietly. When a tag leaves Atlas, that arm rises and Atlas's face brightens a little. When Marla's one hook is full and the child brings another tag, the tag swings back and Florence says: "Marla has one hook. A person can take only a few decisions."
3. **The button "Run a trial hour"** is yellow, sits in the action place at the left of the band, and can be pressed at any time, even with all nine tags still on Atlas. Florence, when three or more tags have moved: "When you are ready, run a trial hour and see what the team does."
4. **The trial hour, 12 seconds.** Marla says "To your posts." The agents roll, climb and stride to their posts in two seconds while the camera rises to the cab view, and the tower clock runs from "07:30" to "08:30". Sea Otter's six boxes move through the port as the numbers above decide. Every hand-off is a canister whistling along the tube. An agent that cannot do a job goes to where the job is, looks at it, raises its flag and says its sentence. Atlas, if it still has jobs, shuttles from place to place on its little wheels with its lamp, and its other jobs wait. The spyglass shows the one most telling thing: the place where the boxes stopped, or Marla opening box 05, or Atlas guessing at it.
5. **The result, evidence first.** The port stands as the hour left it, and the child can see where the boxes are. Any place where work stopped has a thin red ring. Then two plain wooden tags hang at the gate: "5 of 6 boxes reached the right lorry" and, when there is something to say about them, "The cold box arrived warm" or "Box 05 went to the wrong row". Florence's sentence is made from the same result, for example: "5 of 6 boxes reached the right lorry. Atlas guessed where box 05 should go, because Atlas could not read its slip. A machine cannot open a box and look." or "No box reached a lorry. The boxes are still on the ship, because Beacon was given the lifting and Beacon has no arms." or "All 6 boxes reached the right lorry, the ice lollies stayed cold, and Marla opened box 05 and wrote it a new slip." Then the mark for "The boxes got through": a tick for 6, a dash for 4 or 5, a cross for 3 or fewer. Every agent and every pile of boxes is on a yellow plate, and a click opens that agent's hand-off card for this hour. Trying again: "Change the jobs" in the action place returns to the roll-call view with the tags as they were; the next trial hour runs at twice the speed, in 6 seconds, with Florence saying so. Earlier tries are listed as buttons with a small picture of the row and the count. At the right end: "Keep this team". The first result is written to the record once.
6. **When the child has run two trial hours with different tags**, the two rows are shown one above the other for as long as the child keeps the pointer on either try button, and Florence asks: "What changed?"
7. **Atlas's new job.** When the child presses "Keep this team", the camera returns to the roll-call view. If any tags are still on Atlas, they stay there, and the port map will show Atlas still shuttling. Marla hangs one new tag on Atlas, which is not one of the nine: "Keep the Port Board for everyone." The Port Board behind the row clatters into life and shows "SMART PORT 08:30". Atlas's reels spin and it turns to face the board. Florence, made from the record: "Your team has its jobs. 6 of 6 boxes got through. Now every agent knows what is its own." or, if tags are still on Atlas or on the rack: "Your team has its jobs. 4 of 6 boxes got through. Some jobs are still with Atlas, or with nobody. You can come back and change them." Button at the right end: "Play again", or the words given by `?next`.

## Discovery Points

- **Looking closely, 5 points, `jobs.inspect`.** Earned when the child has opened the cards of all four new agents. Florence: "You found out what each agent can see. That tells you which jobs fit."
- **Comparing, 5 points, `jobs.compare`.** Earned when the child has run two trial hours with different tags and has seen the two rows together in step 6. Florence: "You tried two teams and saw which one moved more boxes."
- **Putting it right, 10 points, `jobs.boundary`.** Earned at the end of a trial hour in which tag 9 was on Marla and she opened box 05. Florence: "You gave the one decision no machine could take to a person."

## What each choice changes

- Every tag's owner changes the trial hour, through `port/sim.js`.
- On the port map: each agent stands at its post with its tags on it; Atlas sits at the Port Board, or, if it still holds any of the nine jobs, trundles between the board and one place; the line of lorries at the gate has no lorry when the last result reached 6, two lorries for 4 or 5, and five for 3 or fewer.

## The record

Field `jobs`: `{ owners: { 1..9 }, first: { reached, warm, box05 }, last: { reached, warm, box05 }, tries }`. Each owner is `'atlas'`, `'beacon'`, `'lofty'`, `'tally'`, `'rumble'`, `'marla'` or `'nobody'`. `box05` is `'right'`, `'wrongRow'`, `'waiting'` or `'notMoved'`. Ready-made value: every tag on the owner it fits; `first` as `{ reached: 2, warm: false, box05: 'notMoved' }`; `last` as `{ reached: 6, warm: false, box05: 'right' }`.

## Sounds

Gulls and halyards; a wooden knock as a tag lands on a hook, a little higher for each further tag; Atlas's sigh of reels as a tag leaves; each agent's notes when it is given a tag that fits its card (the same notes whether it fits or not, so that the sound gives nothing away); the whistle and "pock" of canisters; the "hm?" of two rising notes with a flag going up; the bonk where boxes stop; the Port Board's clatter; the ding and the tune.

## The four counts expected

Presses that only move on: 2 ("Keep this team" and the last button). Decisions: at least 9, usually 11 to 13. Longest wait: 12 seconds. First action: within 5 seconds.

## The sample path for `play.mjs`

Open Beacon's card and Tally's card. Run a trial hour with all nine tags on Atlas. Change the jobs: give tags 1 and 2 to Beacon, 3 and 4 to Lofty, 5 to Tally, 6 to Rumble, 7 and 8 to Rumble (the third hook), and leave 9 on Atlas. Run a trial hour. Open Rumble's hand-off card. Change the jobs: move tag 6 to Tally and tag 9 to Marla. Open Lofty's and Rumble's cards. Run a trial hour. Look at two tries together. Keep this team. End.

## Names for `?at=`

`row`, `trial`, `result`, `compare`, `board`, `end`.

## Finished when

- Every tag can be read whole at every screen size, on Atlas, on a hook and while held.
- A tag dropped anywhere that is not a hook glides back to where it came from, and Florence says: "That is not a hook. Drop the tag on an agent's hook."
- All the results that must come out do come out, proved by `port/sim-check.mjs`, and Florence's count equals the wooden tag on every try.
- In the trial hour a child can follow at least one box from the ship to a lorry with their eye, and can see a canister cross at each hand-off.
- An agent with a job that does not fit is funny and plain to see, and is never shown as broken or sad.
- The faces are at the sizes given in both views.

## The three things most likely to go wrong

1. The row is crowded: nine tags, six owners, a rack, hooks and bubbles. Keep the tags on the lower third of each figure, the faces clear above them, and open one card or bubble at a time.
2. The trial hour is a blur. Slow the eye down: one box moves at a time through each hand-off, and the spyglass holds on the one thing that mattered for at least three seconds.
3. The sound or a glow gives the answer away while the child is hanging tags. Nothing may tell the child whether a tag fits until the trial hour runs.

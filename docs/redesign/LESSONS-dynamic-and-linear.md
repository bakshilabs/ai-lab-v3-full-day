# Why Eco Town feels dynamic and City Streets feels linear

This note is for the director of the next game, Sky Routes. The owner said: "we want to apply the best lessons learned to future games like sky routes." I read the notes, critiques, play scripts and code of all six Eco Town levels and all seven City Streets parts, and looked at a few contact sheets. I did not run the games or make new pictures, so every time below comes from the timings written in the code, and every count comes from the play scripts. Nobody has yet timed a child playing either game, so the numbers are good for comparing the two games but not exact.

## The short answer

The owner's impression is right, but not for the reason one might guess. City Streets is not shallower than Eco Town. In several parts its models are deeper. It feels linear for four reasons.

1. **In Eco Town the child's hands are almost always busy; in City Streets the child often waits.** The longest stretch in which an Eco Town child cannot act is about 20 to 25 seconds, and only in two levels (the rain in Land, the materials in Homes). Getting around, Power and School break their tests into short pieces that the child sets off one at a time, so the longest wait there is about 5 or 6 seconds. In City Streets almost every part has a run of 18 to 26 seconds with nothing to do (the opening test 25 seconds, the Monday morning 26 seconds, each street run about 25 seconds, each bus morning 20 to 25 seconds), and the journey that opens the game is one press followed by 20 seconds of watching.

2. **City Streets asks for many presses that only move the story on.** Each Eco Town level has about five such presses (Start, three times Next, and Play again). The City Streets opening has about eleven, including six presses of "Back to the bus" after looking at six places, which its own notes call "six clicks through a list, with no decision". Traffic Detective has about four per journey for five journeys, and its taps on the yellow mark only move the journey forward. The Shuttle Test sample play has about fifteen presses of "Next", one after each drive.

3. **Every Eco Town level has a long hands-on play break on a real place, and the child's own work is then tested in the town.** In Land the child chooses seven sites out of fourteen that really differ, and then the rain falls on the child's own town. In Getting around the child draws the paths square by square and then the families walk them. In Power the child places the panels and turbines and then runs a winter day by dragging the sun. City Streets has this in Build the Bus Network, Redesign the Street and Morning Rush, but the opening, the journey and Traffic Detective have no play of this kind, and those are the first twenty minutes or so of the game.

4. **The shape of the whole game.** Eco Town opens on a valley with six places, and the child can open any level again by clicking its sign, and watch each place grow from an empty plot to a built place with people. City Streets is one fixed line of seven steps. The child cannot choose the order, cannot go back to an earlier part, and the "Back" button returns to the start screen.

There are two things in the owner's impression that the evidence does not support. Eco Town does not have fewer words: by a rough count of the text in the code, an Eco Town level holds between about 5,000 and 12,000 words and a City Streets part between about 2,000 and 5,500. And City Streets carries the child's choices forward better than Eco Town does, because Eco Town's valley shows the same building whatever plan the child chose.

## What each level and part does

### Eco Town

Every level runs on the shared kit in `level-kit/flow.js`, so the order of steps is always the same. The child presses Start, makes a sentence with word buttons and asks Florence once, sees three plans appear in the place, presses one test button, looks at the result cards and chooses, plays the play break, sees the plan carried out in the town (with "Try another plan"), taps the town for the recap, and sees one closing picture. Because the order is always the same, the variety comes from what each level does inside its test and its play break.

- **Land** is a river valley seen from a lookout. "Make it rain" is one press followed by about 20 seconds of clouds, rain, the river rising and homes on the bank going under. The child then taps three places to look closer. In the play break, "Mark out the town", the child places the family's home, five neighbours and the town green on fourteen sites that differ in height, wetness, trees and view, and neighbours say what they think. Then the rain falls again on the child's own town. The word button does not change the result, which is still an open question with the owner. The play script estimates about twelve minutes.
- **Getting around** is the shops with Gran. "Open the shops" opens the shutters and then plays three mornings of about 5 seconds each, and the child takes a postcard between them, so the wait is broken by the child's own press. In the play break the child drags paths square by square, has 28 paving stones for 32 squares, places the one bridge in one of two places, and sees Gran's walk change from 9 to 13 squares. Families farther than 18 squares take the car. This is the strongest example of a play break that is a real puzzle.
- **Homes** is a street with a sawmill and a kiln. "Make the materials" is the longest single wait in Eco Town, about 25 seconds of meters rising, night falling and walls opening. The play break builds the family's dollhouse in 11 to 15 taps, with a few real choices (which floor goes in the middle, which wall first, the colours). Its weakness, which its designer admits, is that much of the building is following yellow marks.
- **Food** is the market square. "Take the food to market" plays four seasons, about 35 to 40 seconds in all, but split into pieces with optional taps. The play break fills the child's stall for the whole year, and its winter half is different for each plan. The word buttons only change the order of the plans, not the results.
- **Power** is three neighbourhoods. After the sun goes down, the child taps each neighbourhood to bring its family home, and each night plays for about 5 seconds. In the play break the child places panels and turbines (one roof is in shade), presses "Start the day", drags the sun through six times of day, sends power to dark homes and decides whether to stop the turbines for the geese. The second word button changes how the plan uses its battery.
- **School** is a valley with a school. The first bell rings by itself and the child rings the second and third bells, so no wait is longer than about 6 seconds. The play break is a walking bus: the child picks up friends, chooses a helper, chooses the orchard or the footbridge at a fork (the one choice that changes the outcome), waits at the crossing and pulls the bell rope. The word button changes which plans Florence suggests.

### City Streets

City Streets did not use the Eco Town kit. Each part has its own order of steps (`BUILD-BRIEF.md`), and the parts are joined in one fixed line.

- **The journey** is one press and then 20 seconds of watching a bus ride from Eco Town. Its own designer writes "it is not play".
- **The opening** shows six places on a board. For each one the child clicks a marker, reads one to three sentences and presses "Back to the bus". Then the child chooses one goal and presses "Try it", and Florence runs the traffic lights for about 25 seconds while the child watches from a fixed corner. There are only three possible results, one for each goal, and the child can try the other goals. Earlier results stay on the screen.
- **Traffic Detective** follows five people on their journeys, and the child chooses who comes next. Each journey is the same on every play. The taps on the yellow mark only move the journey forward, and there are waits of up to about 12 seconds (the van turning) and 9 seconds (counting bus riders). The child chooses one of three photographs per journey, but the only effect is a count Florence reads at the end. The designer writes that "two of them are still more watched than played".
- **Build the Bus Network** is an indoor wooden model. The child plants pins for stops, presses "Start the morning" (about 20 to 25 seconds of watching), looks at who was late, changes the route and runs it again as often as they like. There are 256 possible routes and none gets all twelve people there on time, so this is a real trade-off. The child names and colours the line, and the route is kept for later parts.
- **Redesign the Street** lets the child lay six of ten strips across the street, by click or drag. There are 7,155 possible streets and none ticks all four checks. Each run is about 25 seconds. The district gets brighter as pollution falls, and this is the only part where the town's look depends on what the child built.
- **The Shuttle Test** is a test hall where the child sets up seven situations by hand (a lever, cones, crates, children, shutters) and the shuttle drives each one. The setting up is real play. The middle, where the child chooses practice sets of 400 drives and tests again, repeats with a "Next" after every drive, and the designer's critique says "The middle is long and looks the same".
- **Morning Rush** plays a Monday morning (26 seconds), asks the child to visit four signs and stamp four outcomes (the stamps change nothing later), then to choose a change and see a second Monday. Since the owner played it on 1 December, the child can try other changes as often as they like, and earlier tries stay listed. Then the child sets up the gate for a Saturday night concert and can try different settings in the same way. The outcomes are computed from the child's route, street and shuttle.
- **The closing** rides home, shows Cross Street built from the child's own street, and lets the child put up to three goals on the bridge.

### A table of rough counts

These counts come from the play scripts and the timings in the code. A "move-on press" is a press that only moves the story forward. A "real decision" is a choice where the options differ in a way the child can reason about. The longest wait is the longest stretch in which the child has nothing to press.

| Level or part | Move-on presses | Real decisions | Longest wait | Results depend on the child's own work? | Try again |
|---|---|---|---|---|---|
| Land | about 6 | about 10 | about 20 s | Yes, the rain falls on the child's own sites | Yes, first result kept |
| Getting around | about 5 | about 12 | about 6 s | Yes, families walk the child's paths | Yes, first result kept |
| Homes | about 5 | about 6 | about 25 s | Partly, by plan and side of the street | Yes, first result kept |
| Food | about 5 | about 8 | about 10 s | Partly, the winter stall differs by plan | Yes, first result kept |
| Power | about 6 | about 10 | about 5 s | Yes, the child's panels and battery choice | Yes, first result kept |
| School | about 5 | about 6 | about 6 s | Partly, the fork changes the outcome | Yes, first result kept |
| Journey | 1 | 0 | 20 s | No | No |
| Opening | about 11 | 1 to 3 | 25 s | Only three results, one per goal | Yes, earlier results kept |
| Traffic Detective | about 20 | about 9 | about 12 s | No, the journeys are fixed | No |
| Bus Network | about 5 | many | about 25 s | Yes, 256 computed routes | Yes, unlimited |
| Redesign the Street | about 5 | many | about 25 s | Yes, 7,155 computed streets | Yes, unlimited |
| Shuttle Test | about 15 | about 10 | about 12 s | Yes, by the practice set chosen | Yes |
| Morning Rush | about 8 | about 6 | 26 s | Yes, from earlier parts and the change | Yes, unlimited, tries listed |

## What City Streets does well and should be kept

City Streets is not the weaker game in every way, and Sky Routes should keep these things.

- Its models are real. In Build the Bus Network and Redesign the Street no plan wins on everything, the child can run as many tries as they like, and the result is computed from what the child built. In Eco Town most results are fixed for each of three plans, and in Land and Food the word buttons do not change the result at all.
- It remembers the child. The record `citystreets.v1` keeps the goal, the route, the street and the shuttle, and Morning Rush and the closing are built from them. The far bus appears only if the child's route serves the far homes, and Cross Street at the end is the child's own street. Eco Town's valley, by its own README, shows "this place is built" and not "this is my plan".
- The town changes with the child's work in Redesign the Street, where the district brightens as pollution falls.
- Earlier tries stay visible. Morning Rush lists every try and lets the child show any of them again, and repeat runs play at double speed. This is better than Eco Town's single small sign of the first result.
- The Shuttle Test set-up, where the child builds each situation by hand before pressing "Start the test", is the clearest case in either game of the child causing the test in the world.
- Florence stays reliable and a different machine, the shuttle, makes the mistakes, as the owner asked.

## Lessons for the next games

Each lesson can be checked, and each comes from something that worked or did not work above.

1. **No more than about six move-on presses in a level.** Eco Town keeps to about five. City Streets' opening has about eleven and Traffic Detective about twenty, and these are the parts that feel most like turning pages.
2. **No stretch longer than about 12 seconds in which the child cannot act.** Getting around, Power and School break their tests into short pieces that the child sets off one at a time (a postcard, a tap on a neighbourhood, a bell), and their longest wait is about 5 or 6 seconds. If a run must be long, give the child something to press in the middle that does something in the world, and play repeat runs at double speed as Morning Rush does.
3. **Never ask for a tap that only moves the story on and pretends to be play.** Traffic Detective's "click the yellow place to walk on" is a move-on press dressed up as an action. A tap should either be a decision or cause something the child can see.
4. **Every level needs a hands-on activity with at least five real decisions on the place itself.** Land's seven sites, Getting around's paths and bridge and Power's panels and sun are the models. Following yellow marks (part of Homes) does not count.
5. **Test the child's own work in the world after they have made it.** The rain falling on the child's own town in Land, and the families walking the child's own paths in Getting around, are the moments that make Eco Town feel alive. The opening of City Streets tests a plan Florence runs, which the child only watches.
6. **The child's choice must change what happens.** If the words, the photograph or the order of people do not change the result, the child learns that choosing does not matter. Traffic Detective's journeys are the same every time, and Land's and Food's word buttons change nothing.
7. **Let the child try again as often as they like, and keep every earlier try visible.** Use Morning Rush's list of tries and its double-speed repeats as the standard.
8. **Let the child choose the order and come back.** Give the game a map or hub, as Eco Town's valley does, where each part can be opened again and where the child's own result shows. A fixed line with no return is the main reason City Streets feels linear as a whole.
9. **Make the child's choices visible in the town afterwards.** Carry the child's choices in a record as City Streets does, and show them in the hub as City Streets' street does, not the same building whatever the child chose as in Eco Town.
10. **Make each level different in place, camera and activity, and start with play.** Eco Town's six levels each have their own place, weather and play break. City Streets' first twenty minutes (journey, opening and Traffic Detective) are mostly looking and reading, so the game starts slowly before its best parts.

## How to check a new level against these lessons

A play script can count most of these. A level passes if every answer is yes.

- Does the level have six or fewer presses that only move the story on?
- Is the longest stretch with nothing to press 12 seconds or less, on the first run?
- Does the child make at least five real decisions with their hands on the place?
- Is the child's own work tested in the world, and does the result differ when the child's work differs?
- Does every word button, photograph or other choice change something the child can see later?
- Can the child try again without limit, with earlier tries still on show?
- Does the child's first action come within about 30 seconds of the level opening?
- Is the child's choice saved in the record and shown on the hub or in a later level?
- Is the place, camera and activity different from every other level in the game?

## What I could not establish

Neither game has been played by a child or timed on a real classroom machine, and the recordings ran on a slow software renderer, so all times come from the code. I could not count Florence's sentences step by step with any accuracy. A rough count of the text in the code shows Eco Town has more words than City Streets, not fewer, so wordiness does not explain the difference. I did not hear the sound or music, and I could not judge how dragging feels in either game from pictures alone.

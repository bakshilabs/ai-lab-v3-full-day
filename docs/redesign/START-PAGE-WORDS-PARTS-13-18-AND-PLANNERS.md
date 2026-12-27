# Start page words for Community Planners and parts 13 to 18

Written by a Sonnet 5.5 agent on 27 December 2026 for `games/ecotown/game/js/series.js` and `start.html`, to the list in `START-PAGE-NINETEEN-PLAN.md`, section 5. Facts come from each game’s `DIRECTION.md`, `WORDS-WRITTEN.md` and `game/NOTES.md`. Nothing has been copied into the page yet. As in the parts 7 to 12 file, `time` and `href` are left to the plan.

Rules kept: plain British English in full sentences; Florence is never wrong and nothing says how sure she is (Autodock, the Sorter, Beady and the other instruments, Keeper, Dibber, Old Echo and Abacus are what can go wrong); "check", not "lens"; "plan", not "solution"; "click", never "tap". Dibber’s score is named because it is the subject of Mars Farm.

## W-opening (the sentence under the title in `start.html`)

```
Children work with Florence, an AI helper, in nineteen games. The games are in three chapters, “Build the Future City”, “Bring the City to Life” and “Build on Mars”. Each game takes about an hour. A teacher guides each part.
```

## PARTS (icon, title, blurb, how): W-<id>-blurb and W-<id>-how-1 to -3

```
  { id: 'planners', n: null, icon: '🏘️', title: 'Community Planners', blurb: 'Plan a new neighbourhood on an old bus yard with Florence, your AI helper. Give her a goal, test her plan on the five new neighbours, then change it.',
    how: ['Click Start on the title screen. After level 1, pick each new level on the game’s map. Each level opens the next.', 'Click and drag to place buildings and change their height, and to choose what the coins pay for.', 'Look at how each neighbour feels about your plan before you keep it.'] },
  { id: 'station', n: 13, icon: '🛰️', title: 'Space Station', blurb: 'Join a space station crew with Florence, your AI helper. Decide which jobs suit a person, which suit the robot arm and which suit Florence.',
    how: ['Click Start on the title screen. After the arrival, pick a level on the station map. Each level opens the next.', 'Click to catch crates, mend the station, dock a supply ship and give jobs to the team.', 'When a machine stops or goes wrong, look closely before you decide who should take over.'] },
  { id: 'mland', n: 14, icon: '🪂', title: 'Mars Landing', blurb: 'Land the first crew on Mars with Florence, your AI helper. Teach the camera to tell safe ground from unsafe, and take over when machines disagree.',
    how: ['Click Start on the title screen. After the arrival, pick a level on the Landing Chart. Each level opens the next.', 'Click to sort practice pictures, check places to land and help steer the lander down.', 'When two instruments disagree, look at the evidence before you choose which one to trust.'] },
  { id: 'mbase', n: 15, icon: '🏕️', title: 'Mars Base', blurb: 'Keep the first base on Mars running with Florence, your AI helper. When a machine goes wrong, follow the chain back to find where the fault began.',
    how: ['Click Start on the title screen. After the arrival, pick a level on the base. Each level opens the next.', 'Click to test sensors, join up pipes, choose brain cards and send repairs.', 'Follow the chain from sensor to action, and look at the evidence before you change anything.'] },
  { id: 'mfarm', n: 16, icon: '🍅', title: 'Mars Farm', blurb: 'Grow food under a glass dome on Mars with Florence, your AI helper. A machine called Dibber chases a score, so set it to grow what people need.',
    how: ['Click Start on the title screen. After the arrival, pick a level on the dome map. Each level opens the next.', 'Click and drag to set the controls, measure the plants and choose what Dibber’s score counts.', 'Look at the plants and the plates of food, not only at the score, before you decide.'] },
  { id: 'signal', n: 17, icon: '📡', title: 'Mars Signal Crisis', blurb: 'Keep messages moving between the colony’s masts with Florence, your AI helper. Find where signals came from and stop false orders being obeyed.',
    how: ['Click Start on the title screen. After the arrival, pick a level on the ridge map. Each level opens the next.', 'Click to follow messages back, stamp false orders, set up dishes and move the levers.', 'Check where an order came in, and whether something else agrees, before you let it be carried out.'] },
  { id: 'mayor', n: 18, icon: '🏛️', title: 'Mars Mayor', blurb: 'Be mayor of the first city on Mars with Florence, your AI helper. Decide what the city’s machine, Abacus, may do alone and when it must ask a person.',
    how: ['Click Start on the title screen. After the arrival, pick a level on the city map. Each level opens the next.', 'Click to sort jobs, listen to residents and set the rules that Abacus follows.', 'Look at who each rule helps and who it leaves out before you keep it.'] },
```

## TALK (j for ages 8 to 12, s for ages 13 to 17): W-<id>-talk-j and -talk-s

```
  planners: { j: ['What goal did you give Florence, and what did you change after you tested her plan?', 'Which neighbour was not happy with a plan, and what did you do to help them?', 'Why could you not have everything you wanted at once?', 'Whose needs were the hardest to fit in, and how did you choose what to do?'],
    s: ['How did changing the goal change the plan that Florence drew?', 'When two neighbours needed different things, how did you decide between them?', 'How did what really happened in a season compare with Florence’s forecast?', 'Who should decide what makes a neighbourhood a good place to live, and why?'] },
  station: { j: ['Which jobs did the robot arm do well, and why did it miss the loose strap?', 'Why did Autodock need you to take over?', 'What did the Sorter need when it met a sample it had never seen?', 'Which job was best for a person, and which was best for Florence?'],
    s: ['Why can a machine repeat a steady catch well but struggle when something changes?', 'Why should a machine that meets something new stop and hand it to a person?', 'How did you decide who should do each job: a person, a robot or Florence?', 'What did the team do better together than any one member could do alone?'] },
  mland: { j: ['What did Beady learn from the practice pictures, and why was that not enough on Mars?', 'Why did Petrel need more than one instrument?', 'How did you find out which instrument had been fooled?', 'When did you take over from the landing guide, and what made you do it?'],
    s: ['Why could Beady be very confident about ground and still be mistaken?', 'Why do instruments that measure in different ways make a landing safer?', 'When is “I do not know yet, let us look again” a good answer?', 'What should an automatic pilot do alone, and when should a person step in?'] },
  mbase: { j: ['Which sensor was giving Keeper the wrong idea, and how did you find out?', 'What are the five stages from a sensor to an action?', 'Why can changing a part that is not broken make things worse?', 'In the night, what was the one cause of all the troubles?'],
    s: ['Where did each fault begin: at a sensor, in the data or in a brain card?', 'Why can a good brain make a bad decision when its data is in the wrong place?', 'Why is it better to follow the evidence back than to guess at a repair?', 'Keeper was sure of its readings. What would you add so that someone notices a fault sooner?'] },
  mfarm: { j: ['What did Dibber do when its score only counted the biggest tomato?', 'What shortcuts did you find in Dibber’s logbook?', 'What did you choose for Dibber’s score to count, and what did it grow then?', 'Why is a high score not the same as a good harvest?'],
    s: ['How can a machine do exactly what its score says and still miss what people wanted?', 'Why is it hard to choose one number that shows that a job has been done well?', 'Which things did you decide Dibber should never do, however high the score, and why?', 'Why should a new goal be tested over a whole season before people trust it?'] },
  signal: { j: ['How did you find where a strange message came from?', 'Why could a message with the right crest still be false?', 'What did you check before you let an order be carried out?', 'How did you keep messages moving when one mast could not be used?'],
    s: ['Why does the way a message looks not tell you who sent it?', 'What is the risk of stopping every order, and what is the risk of obeying every one?', 'Why can a second way of checking, such as a gauge, show that an order is false?', 'What rule did you write for the machines, and what did it let through or stop?'] },
  mayor: { j: ['Which jobs did you let Abacus do alone, and which did a person need to decide?', 'Who was left out by a rule, and how did you find out?', 'Why did Abacus do something silly when it was following its rule?', 'What limits did you give Abacus, and how can a resident ask for a decision to be checked?'],
    s: ['Why can a rule that makes one number look good still be unfair to some people?', 'How did you decide what a machine may do alone and what it must ask about?', 'Who is responsible when a machine follows a bad rule?', 'Why should people be able to ask why a decision was made and have it checked again?'] },
```

## JOBS (icon, job, sentence for 8 to 12, sentence for 13 to 17): W-<id>-job-1 to -3

```
  planners: [['📐', 'Architect', 'Designs homes and other buildings for the people who will use them.', 'Designs buildings around what people need, within limits on space and money, and checks that they are safe.'],
    ['🌳', 'Landscape designer', 'Plans parks and gardens where people and nature can live well.', 'Designs outdoor places with plants, paths and drainage, so that they are pleasant and cope with heavy rain.'],
    ['🤝', 'Community worker', 'Listens to local people and helps them make their area better.', 'Brings neighbours together, finds out what different people need and helps them agree on changes.']],
  station: [['🧑‍🚀', 'Astronaut', 'Lives and works in space, and mends things outside the station.', 'Runs experiments and repairs a spacecraft, and takes over when something unexpected happens.'],
    ['🦾', 'Robot engineer', 'Builds robots and teaches them to do careful jobs.', 'Designs and tests robot arms, and decides which jobs they can do safely without a person.'],
    ['🎧', 'Flight controller', 'Watches a spacecraft from Earth and helps its crew.', 'Monitors a spacecraft’s systems from the ground and advises the crew when a warning appears.']],
  mland: [['🚀', 'Spacecraft engineer', 'Builds and tests the craft that travel to other planets.', 'Designs landers and their instruments, and tests how they behave when conditions are not as expected.'],
    ['🗺️', 'Map maker', 'Makes maps that show what the ground is like.', 'Turns pictures and measurements from above into maps that show slopes, rocks and safe places.'],
    ['🪨', 'Geologist', 'Studies rocks and ground to learn what they are like.', 'Studies rocks and landforms, and advises where it is safe to land, build and explore.']],
  mbase: [['🫧', 'Life support engineer', 'Looks after the machines that give a crew air, water and warmth.', 'Designs and maintains the air, water and heating systems that people depend on in space.'],
    ['🔧', 'Repair engineer', 'Finds out why a machine has stopped working and mends it.', 'Traces a fault through sensors, wiring and software, and repairs the part that caused it.'],
    ['🦺', 'Safety inspector', 'Checks that places and machines are safe for people.', 'Inspects systems, looks into what caused a failure and recommends how to stop it happening again.']],
  mfarm: [['🧑‍🌾', 'Farmer', 'Grows food and decides what a good harvest should be.', 'Runs a farm, balancing how much is grown against its quality, the water used and the health of the crops.'],
    ['🌱', 'Plant scientist', 'Studies what plants need to grow well.', 'Tests how light, water, heat and feed change the way crops grow, including in unusual places.'],
    ['💻', 'Computer programmer', 'Writes the instructions that tell a machine what to do.', 'Writes and tests software, and checks that a program does what people meant and not only what was written.']],
  signal: [['🔌', 'Network engineer', 'Builds and looks after the links that let computers talk.', 'Designs and maintains networks with more than one route, so that messages still arrive when a part fails.'],
    ['📻', 'Radio engineer', 'Sets up the masts and dishes that send signals.', 'Plans, installs and repairs radio equipment, and works out why a signal is weak or damaged.'],
    ['🛡️', 'Computer security specialist', 'Stops people and machines from being tricked by false messages.', 'Protects computer systems, checks where messages really come from and looks into attacks.']],
  mayor: [['🏛️', 'Mayor', 'Leads a town or city and helps to decide what is best for its people.', 'Represents a town or city, weighs different people’s needs and answers for the decisions that are made.'],
    ['🗳️', 'Councillor', 'Is chosen by local people to speak for them.', 'Listens to residents, votes on local rules and services, and checks that decisions are fair.'],
    ['🚨', 'Emergency planner', 'Plans what to do when something goes badly wrong.', 'Plans how a city keeps water, power and safety going during storms and breakdowns.']],
```

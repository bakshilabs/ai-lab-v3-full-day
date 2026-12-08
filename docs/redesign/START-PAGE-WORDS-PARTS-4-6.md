# Start page words for parts 4 to 6

Written by a Sonnet 5.5 agent on 8 December 2026 at the owner's request, in `games/ecotown/game/js/series.js`. Facts come from each game's `DIRECTION.md` and the Game Design Documentation of 7 December 2026. Every changed line is shown as before and after.

## Changed lines

Before:
```
  // The words on these three cards are placeholders taken word for word from each game's own opening (Florence's sentence about the place), not yet written by OpenAI.
  // Their "how" lines are still the older modules' lines and have not been replaced.
```
After:
```
  // The blurb, how, TALK and JOBS words for these three parts were written by a Sonnet 5.5 agent on 8 December 2026 at the owner's request, from each game's direction and level names.
```

Before:
```
    blurb: 'Now a farm to the south-west needs your help.',
    how: ['Pick a mission on the map. They open one after another.', 'Tap tiles to build a program or rules, then press Run to test it.', 'Every mission says the real job first, and what you can now do at the end.'] },
```
After:
```
    blurb: 'Train four farm robots with Florence, your AI helper. Teach them with examples, then put them right when the farm turns to autumn.',
    how: ['Pick a level on the farm map. Each level opens the next.', 'Click to choose examples for a robot, then watch it do a job.', 'When a robot gets one wrong, give it better examples.'] },
```

Before:
```
    blurb: 'The next place on the map is Riverbend Reserve.',
    how: ['Pick a mission on the map. They open one after another.', 'Tap a card or a tile to choose, then press Film or Watch to see it.', 'Every mission says the real job first, and what you can now do at the end.'] },
```
After:
```
    blurb: 'Find out why the river has gone quiet with Florence, your AI helper. Check what the camera, the tracker and the buoys say before you decide.',
    how: ['Pick a level on the reserve map. Each level opens the next.', 'Click to look closely and collect your own evidence.', 'Check what a machine says with a different kind of evidence.'] },
```

Before:
```
    blurb: 'Now Power City has asked for you.',
    how: ['Pick a mission on the map. They open one after another.', 'Use the buttons and tiles on the desk, then press Run to try your plan.', 'Every mission says the real job first, and what you can now do at the end.'] },
```
After:
```
    blurb: 'Keep a future city lit for a day and a night with Florence, your AI helper. Plan with a forecast, then get through a storm.',
    how: ['Pick a level on the city map. Each level opens the next.', 'Click to set the sun, the wind and the jobs, then try your plan.', 'Compare the pale guess with what really happens, then change your plan.'] },
```

Before:
```
  robots: { j: ['Which sensor would you give a robot that has to work in the dark, and why?', 'When your program or rules went wrong, how did you find the mistake?', 'How sure did you make the weeding robot, and what did that cost?', 'What did testing teach you about your rescue robot?'],
    s: ['How did the order of your rules change what the hospital robot did?', 'Where did you set the weeding robot’s threshold, and what did you trade off?', 'What made the robot sorter get new things wrong, and how did you fix it?', 'Which design trade-off in the rescue robot was hardest, and why?'] },
```
After:
```
  robots: { j: ['Why did the robots make mistakes when the farm looked different from their examples?', 'Which examples did you add to a robot’s picture book, and what changed?', 'What did a robot do when it was not sure, and why is it good to ask a person?', 'How did you check the watering robot’s guess before you trusted it?'],
    s: ['What changed between the examples the robots learned from and the farm in autumn?', 'Why does a robot need examples of mud, shade and new varieties, not just more of the same?', 'When a robot was not sure, who should decide, and why?', 'How did you test whether the robots could cope with a new season?'] },
```

Before:
```
  film: { j: ['Which shot would you use to show how someone feels: wide or close-up? Why?', 'Why does a story need a beginning, a middle and an end?', 'How do captions help someone watch your film?', 'How can you tell if a picture is true or made up, and why must you ask before filming someone?'],
    s: ['How did the length of your shots change the mood of the edit?', 'Who are captions and audio description for, and what makes them good?', 'When does changing a picture become misleading?', 'Who made the film: you, Florence, or both? What should you say in the credits?'] },
  power: { j: ['Why must the power made always match the power used?', 'How did the forecast help you plan for a short spell?', 'Which jobs did you move to a windy or sunny time, and did people still get what they needed?', 'On storm night, who got power first, and why?'],
    s: ['What is the difference between kW and kWh, and where did it matter today?', 'Where did your automation rules have a gap, and how did testing show it?', 'How did moving demand compare with storing power in the battery?', 'Who should decide the order power comes back after a storm: people or the machine?'] },
```
After:
```
  film: { j: ['Which answer from Spotter, the tracker or a buoy did you check, and how?', 'Why is asking the same camera again not a good check?', 'What made you trust, question or reject a machine’s answer?', 'Why did the carpet weed fit the clues better than the pike or the old pipe?'],
    s: ['A machine can be very sure and still wrong. Where did you see that?', 'Why did you use several kinds of evidence and not just one?', 'What should you do when two pieces of evidence disagree?', 'In your final case, how did you keep what you saw apart from what you guessed?'] },
  power: { j: ['Why can a good forecast still turn out differently from the real day?', 'What does a battery do for a city?', 'What changed on the storm night when the real night was not the guessed night?', 'Which jobs did you ask to wait, and why those ones?'],
    s: ['Which reasons made the real day differ from the Forecaster’s guess: weather, people or a broken part?', 'How did keeping some power in reserve help when the forecast failed?', 'How did you work out that the battery gauge was stuck?', 'When did you balance several needs at once, rather than making one number as big as possible?'] },
```

Before:
```
  robots: [['🤖', 'Robotics engineer', 'Designs robots and what they can sense and do.', 'Designs robots: the body, the sensors, the power and the program.'],
    ['🔧', 'Robot technician', 'Sets up robots, programs them and fixes them.', 'Installs, programs, maintains and repairs robots in factories, hospitals and farms.'],
    ['🌱', 'Agricultural engineer', 'Builds machines that help farms grow food.', 'Builds farm machines and robots that plant, weed and harvest with less waste.'],
    ['🧪', 'Test engineer', 'Tests robots to find mistakes before people use them.', 'Designs tests that find where a machine fails, before it is used for real.']],
```
After:
```
  robots: [['🧑‍🌾', 'Farmer', 'Grows food and decides when a robot can be trusted with a job.', 'Runs a farm, and decides which jobs robots can do alone and which need a person to look.'],
    ['🔧', 'Farm robot technician', 'Sets up farm robots and mends them when they break.', 'Installs, maintains and repairs the robots, cameras and sensors that work on farms.'],
    ['🌱', 'Plant scientist', 'Studies plants and finds out why they get ill.', 'Studies crop diseases and growth, and checks what a machine says about a plant against what the plant shows.'],
    ['📈', 'Farm data specialist', 'Chooses the examples that teach farm machines.', 'Collects and checks the data that farm machines learn from, and finds where it is missing or one-sided.']],
```

Before:
```
  film: [['🎬', 'Director', 'Decides how the story is told and filmed.', 'Leads the crew and decides the shots, the pace and the feeling of the film.'],
    ['✂️', 'Video editor', 'Puts the shots together and chooses the music.', 'Cuts and orders the shots and sets the rhythm, sound and music.'],
    ['📱', 'Content producer', 'Plans and makes videos for websites and channels.', 'Plans, makes and checks videos, including what AI tools helped to make.'],
    ['♿', 'Accessibility producer', 'Adds captions and descriptions so everyone can enjoy it.', 'Makes media work for everyone, with captions, audio description and clear design.']],
  power: [['⚡', 'Grid control engineer', 'Keeps the power on by matching what is made to what is used.', 'Balances supply and demand minute by minute and handles faults on the network.'],
    ['📉', 'Energy analyst', 'Reads forecasts and numbers about power.', 'Forecasts demand and wind and sun, and finds ways to use clean power better.'],
    ['☀️', 'Renewable energy technician', 'Looks after wind turbines, solar panels and batteries.', 'Installs and maintains turbines, solar panels and batteries.'],
    ['🌩️', 'Emergency planner', 'Plans what to do when storms or floods hit.', 'Plans who gets help first in an emergency and how to restore services safely.']],
```
After:
```
  film: [['🦉', 'Park ranger', 'Looks after a nature reserve and the animals in it.', 'Looks after a reserve, patrols it and uses cameras, sensors and her own eyes to find out what is happening.'],
    ['🦦', 'Wildlife biologist', 'Studies animals and works out why their numbers change.', 'Studies animals and habitats, and builds a case from several kinds of evidence.'],
    ['💧', 'River scientist', 'Tests river water to see if it is healthy.', 'Samples and tests water for oxygen, temperature and pollution, and links the results to the life in it.'],
    ['📷', 'Wildlife camera technician', 'Sets up and mends the cameras and sensors in a reserve.', 'Installs and maintains trail cameras, buoys and drones, and checks that their readings can be trusted.']],
  power: [['⚡', 'Grid control engineer', 'Keeps the lights on by matching the power made to the power used.', 'Balances supply and demand minute by minute and responds when something unexpected happens.'],
    ['🌤️', 'Energy forecaster', 'Guesses how much power the weather will make and people will use.', 'Builds and checks forecasts of demand, wind and sun, and tells planners how far to trust them.'],
    ['🔋', 'Battery engineer', 'Designs and looks after the big batteries that store power.', 'Designs, tests and maintains batteries that store power when it is plentiful and release it when it is short.'],
    ['🌩️', 'Emergency planner', 'Plans what to do when a storm or a fault hits.', 'Plans who gets power first in an emergency and how to bring the city back safely.']],
```

## Found but deliberately not changed

- **The welcome film scenes (`SCENES` in `series.js`) for robots, film and power.** They still say "Part 3: Robots at work", "Part 5: Town film studio" and "Part 6: Power control room", and describe the old order (drones as part 2, self-driving cars as part 4). The `say` lines are spoken aloud: `js/welcome.js` calls `speak(s.say)`, `voice/collect.mjs` collects every `say` line, and the recorded voice packs in `game/voice/` (`lines-junior.json`, `lines-senior.json`, `pack-*.bin`) hold a recording of each. Changing the text would leave the recordings saying something different, and the device voice would read the new lines instead. What must be re-made: the recorded narrator lines for the whole welcome (re-run `voice/collect.mjs`, then `voice/render.py`, which needs Kokoro). The same applies to the scenes for drone and roads, which also describe old modules. Also `Part 2: Drones at work` shows the wrong numbers for the current order.
- **The newer welcome film (`welcome.html`, `voice/welcome-film.py`)** has its own spoken lines about Eco Town only, so it needed no change for parts 4 to 6.
- **`start.html` line 188**: "Then try jobs with drones, robots, self-driving cars, a film studio and a power control room." This is the start page's opening sentence and still describes the old order and modules (City Streets, Sky Routes, Robot Farm, Wildlife Detective, Power City are the real games). It is not a card line for parts 4 to 6, so it was left for the owner to decide.
- **`js/series.js` comments and the line about the older `TALK.town` and the Eco Town lesson "Florence sounded sure"** belong to part 1 and were not touched. Part 1 and Sky Routes text were not touched either.
- **`tools/text/packs/moments/robots.mjs`, `film.mjs`, `power.mjs`** list the old modules' text moments (including `^JOBS\.robots`, `^TALK\.film`); they are the old text pipeline's index, not shown to children, and were left alone.
- **`leader.html`** has Eco Town mission text only; nothing for parts 4 to 6.
- **Older modules' own words** under `js/modules/robots/`, `film/`, `power/` still describe the old modules; they are no longer linked from the start page.

## Test result

`node --test tests/*.test.mjs` in `games/ecotown/game`: 630 tests, 630 pass, 0 fail. No test asserted the old wording for these three parts.

## Start page opening paragraph and welcome film proposal (8 December 2026)

**Changed: `games/ecotown/game/start.html`, line 188 (the opening paragraph).**

Before: "Children plan an eco town with Florence, an AI helper. Then try jobs with drones, robots, self-driving cars, a film studio and a power control room. A teacher guides each part."

After: "Children work with Florence, an AI helper, in six games: Eco Town, City Streets, Sky Routes, Robot Farm, Wildlife Detective and Power City. Each game takes about an hour. A teacher guides each part."

**Other places checked.** A search of every html and js file under `games/ecotown/game` (leaving out `js/modules/`) for the old list found no other one-line summary of the six parts. The meta description in `start.html` line 7 says "build an eco town with an AI helper, then work with the machines of its future", which is still true, so it was left. The other matches are the welcome film `SCENES`, `TALK.roads` and `JOBS.roads` in `series.js`, which are not summaries and were left alone as asked. `leader.html`, the trailer and `index.html` have no such list.

**Not applied: the welcome film scenes.** Proposed new titles and spoken lines, in the right order, are in `docs/redesign/WELCOME-FILM-WORDS-PROPOSAL.md`. They need recording again before use. The proposal also notes that the `florence` scene line still says Florence "is not always right".

**Tests.** See the report: the full test run was done after this change.

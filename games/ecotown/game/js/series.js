// The AI Lab series: one welcome and six parts. The start page (start.html, js/hub.js), the welcome film
// (js/welcome.js) and the tests all read this one list. Pure: no page, no 3D. tests/series.test.mjs.
export const WELCOME_KEY = 'ecotown.welcome'; export const SAVE_KEY = 'ecotown.save.v3';

// how: three short lines on getting around in that part (shown in the welcome's guide and on the start page)
export const PARTS = [
  // href: the new Eco Town game (the six levels of the redesign, owner 25 Nov 2026); the old Eco Town game stays in play.html?part=town as an archive, not linked
  { id: 'town', n: 1, icon: '🏡', title: 'Eco Town', time: 'about an hour', query: '?part=town', href: 'eco-town/concepts/game/index.html',
    blurb: 'Plan six places in a new town with Florence, your AI helper. Ask her for plans, test them in the town, then choose the best one.',
    how: ['Tap a word for each gap, then ask Florence for plans.', 'Press the big button to test every plan in the town.', 'Choose a plan, then build it. Each place joins your town.'] },
  // City Streets is the second game (owner, 30 Nov 2026): the six playable parts of the redesign, joined into one game. Its id stays 'roads'. The words on this card are placeholders written by Claude, not yet by OpenAI.
  { id: 'roads', n: 2, icon: '🚌', title: 'City Streets', time: 'about an hour', query: '?module=roads', href: 'eco-town/concepts/city-streets/game/index.html',
    blurb: 'Help a busy district get moving with Florence, your AI helper. Plan a bus route, lay out a street, test a self-driving shuttle and run a Monday morning.',
    how: ['Press Start, and the seven parts open one after another.', 'Florence does exactly what you ask her, so think about what you ask for.', 'Run each test and look at who got through before you choose.'] },
  // Sky Routes is the third game (owner's world map, 30 Nov 2026; prepared for release 7 Dec 2026): the drone town, joined into one game with a town map. Its id stays 'drone'.
  // The words on this card are placeholders written by Claude, modelled on the City Streets card, not yet by OpenAI.
  { id: 'drone', n: 3, icon: '🚁', title: 'Sky Routes', time: 'about an hour', query: '?module=drone', href: 'eco-town/concepts/sky-routes/game/index.html',
    blurb: 'Plan the sky over a busy town with Florence, your AI helper. Earn a pilot licence, choose landing pads, set the sky rules and fly thirty drones.',
    how: ['Your first flight opens the game. Then pick a sign on the town map.', 'Each job you finish leaves its mark on the town map.', 'Run each test and look at what happened before you choose.'] },
  // Robot Farm, Wildlife Detective and Power City are games 4 to 6 (owner's world map, 30 Nov 2026; built 7 Dec 2026). Their ids stay 'robots', 'film' and 'power'.
  // The blurb, how, TALK and JOBS words for these three parts were written by a Sonnet 5.5 agent on 8 December 2026 at the owner's request, from each game's direction and level names.
  { id: 'robots', n: 4, icon: '🤖', title: 'Robot Farm', time: 'about an hour', query: '?module=robots', href: 'eco-town/concepts/robot-farm/game/index.html',
    blurb: 'Train four farm robots with Florence, your AI helper. Teach them with examples, then put them right when the farm turns to autumn.',
    how: ['Pick a level on the farm map. Each level opens the next.', 'Click to choose examples for a robot, then watch it do a job.', 'When a robot gets one wrong, give it better examples.'] },
  { id: 'film', n: 5, icon: '🎬', title: 'Wildlife Detective', time: 'about an hour', query: '?module=film', href: 'eco-town/concepts/wildlife-detective/game/index.html',
    blurb: 'Find out why the river has gone quiet with Florence, your AI helper. Check what the camera, the tracker and the buoys say before you decide.',
    how: ['Pick a level on the reserve map. Each level opens the next.', 'Click to look closely and collect your own evidence.', 'Check what a machine says with a different kind of evidence.'] },
  { id: 'power', n: 6, icon: '⚡', title: 'Power City', time: 'about an hour', query: '?module=power', href: 'eco-town/concepts/power-city/game/index.html',
    blurb: 'Keep a future city lit for a day and a night with Florence, your AI helper. Plan with a forecast, then get through a storm.',
    how: ['Pick a level on the city map. Each level opens the next.', 'Click to set the sun, the wind and the jobs, then try your plan.', 'Compare the pale guess with what really happens, then change your plan.'] },
];
export const EVERYWHERE = ['“Back to my town” at the top left always takes you back.', 'The speaker button reads the words aloud.', 'Stuck? Tell your leader your badge name.'];

// The welcome film: seven short scenes. say: the line spoken and shown. view: which camera move (js/welcome.js).
export const SCENES = [
  { id: 'hello', view: 'wide', icon: '👋', title: 'Welcome to the AI Lab', say: 'Welcome to the AI Lab. Today you will plan a town, then work with the machines of its future.' },
  { id: 'florence', view: 'florence', icon: '🤖', title: 'Meet Florence', say: 'This is Florence, your AI helper. She is clever and works fast, but she is not always right.' },
  { id: 'town', view: 'town', part: 'town', icon: '🏡', title: 'Part 1: Eco Town', say: 'First, build your own town. Florence makes plans. You check them with evidence before you trust them.' },
  { id: 'drone', view: 'low', part: 'drone', icon: '🚁', title: 'Part 2: Drones at work', say: 'Next, put drones to work. Check them, fly them, deliver, map a farm, inspect a turbine, and search for someone lost.' },
  { id: 'robots', view: 'street', part: 'robots', icon: '🤖', title: 'Part 3: Robots at work', say: 'Then put robots to work. Choose their sensors, program an arm, write safety rules, teach them, and design a rescue robot.' },
  { id: 'roads', view: 'road', part: 'roads', icon: '🚗', title: 'Part 4: Self-driving cars', say: 'Then work on self-driving cars. Give them sensors, teach them, set their rules, test them, plan a fleet and redesign the street.' },
  { id: 'film', view: 'town', part: 'film', icon: '🎬', title: 'Part 5: Town film studio', say: 'Then make a film of the town. Plan the shots, direct Florence, edit, add captions, and check what is real.' },
  { id: 'power', view: 'high', part: 'power', icon: '⚡', title: 'Part 6: Power control room', say: 'Last, run the power control room. Keep the lights on, plan for the weather, and get through a storm night.' },
  { id: 'page', view: 'high', icon: '📄', title: 'Take it home', say: 'At the end you can take home a page that shows what you made. Ready? Now let us see how to get around.' },
];

// What has been done, from the saved town (or null): for the ticks on the start page.
// levelsDone: how many of the new Eco Town game's six levels are done on this device (null on a page that does not know); it decides the town's tick in place of the old game's save
// partsDone: the ids of parts 2 to 6 that their own game on this device records as finished (gamesDone below); each counts as done like a finished module
// partsStarted: the ids of parts 2 to 6 that their own game on this device records as part-way through (gamesStarted below); done wins over started
export function progress(save, welcomeSeen = false, levelsDone = null, partsDone = [], partsStarted = []) {
  const labs = save?.labs ? Object.values(save.labs).filter(Boolean).length : 0;
  const mods = { ...(save?.modules || {}) }; for (const id of partsDone || []) mods[id] = { ...(mods[id] || {}), done: true };
  for (const id of partsStarted || []) mods[id] = mods[id] || {};
  const state = (done, started) => (done ? 'done' : started ? 'started' : 'new');
  const townDone = levelsDone !== null ? levelsDone >= 6 : (labs >= 6 || !!save?.sessionDone || !!save?.completeShown);
  return {
    welcome: welcomeSeen ? 'done' : 'new', hasTown: !!(save && save.cells && save.band),
    town: levelsDone !== null ? state(townDone, levelsDone > 0) : state(townDone, !!(save && save.cells && (save.cells.length || labs))),
    townNote: levelsDone === null && labs ? `${labs} of 6 missions done` : '',
    ...Object.fromEntries(PARTS.filter((p) => p.id !== 'town').map((p) => [p.id, p.soon ? 'soon' : state(!!mods[p.id]?.done, !!mods[p.id])])),
    // what to do next: the first part not done (the welcome film is removed for now, owner 8 Dec 2026; welcomeSeen is kept so callers still work)
    next: PARTS.find((p) => !p.soon && state(p.id === 'town' ? townDone : !!mods[p.id]?.done, false) !== 'done')?.id || null,
  };
}
// Which of parts 2 to 6 are finished, read from each game's own record on this device (the same moment each game itself treats as finished).
// get(key) returns the stored string or null (localStorage.getItem); nothing is written. A missing or broken record counts as not finished.
//   roads  City Streets         "citystreets.game.v1"  the number of its seven steps that have ended: 7 when the closing has ended
//   drone  Sky Routes           "skyroutes.game.v1"    the list of levels played: holds 6 (Your Rule Book) when finished
//   robots Robot Farm           "robotfarm.game.v1"    the list of levels played: holds 6 (Harvest Supper) when finished
//   film   Wildlife Detective   "wildlife.game.v1"     { done: [...] }: holds all of 0 to 7 (The River at Dawn is the last) when finished
//   power  Power City           "powercity.v1"         the levels' record; its "done" holds 6 (Lights On) when finished
export const GAME_DONE = {
  roads: ['citystreets.game.v1', (v) => Number.isInteger(v) && v >= 7],
  drone: ['skyroutes.game.v1', (v) => Array.isArray(v) && v.includes(6)],
  robots: ['robotfarm.game.v1', (v) => Array.isArray(v) && v.includes(6)],
  film: ['wildlife.game.v1', (v) => Array.isArray(v?.done) && [0, 1, 2, 3, 4, 5, 6, 7].every((i) => v.done.includes(i))],
  power: ['powercity.v1', (v) => Array.isArray(v?.done) && v.done.includes(6)],
};
export function gamesDone(get) {
  return Object.entries(GAME_DONE).filter(([, [key, fin]]) => { try { return !!fin(JSON.parse(get(key) || 'null')); } catch { return false; } }).map(([id]) => id);
}
// Which of parts 2 to 6 are part-way through: at least one of its steps or levels has ended on this device, read from the same records as GAME_DONE
// (docs/redesign/START-PAGE-STARTED-STATE.md). Nothing is written. A missing or broken record counts as not started.
export const GAME_STARTED = {
  roads: ['citystreets.game.v1', (v) => Number.isInteger(v) && v >= 1],
  drone: ['skyroutes.game.v1', (v) => Array.isArray(v) && v.length >= 1],
  robots: ['robotfarm.game.v1', (v) => Array.isArray(v) && v.length >= 1],
  film: ['wildlife.game.v1', (v) => Array.isArray(v?.done) && v.done.length >= 1],
  power: ['powercity.v1', (v) => Array.isArray(v?.done) && v.done.length >= 1],
};
export function gamesStarted(get) {
  return Object.entries(GAME_STARTED).filter(([, [key, fin]]) => { try { return !!fin(JSON.parse(get(key) || 'null')); } catch { return false; } }).map(([id]) => id);
}
export const LABEL = { done: '✓ Done', started: '▶ Carry on', new: 'Not started yet', soon: 'Coming soon' };

// The discussion section that ends every part (docs/full-day-plan.md): screens down, the teacher leads, the game shows
// these questions large and waits. j: ages 8–12, s: ages 13–17. The take-home page and the leader's page use them too.
export const TALK = {
  town: { j: ['Florence sounded sure. When was she wrong, and how did you find out?', 'Which check changed your mind about a plan?', 'Where else could you check before you trust a computer helper?'],
    s: ['Which piece of evidence changed your decision?', 'What did Florence assume because you did not tell her?', 'Where else would you test an AI’s answer before relying on it?'] },
  drone: { j: ['Why should a pilot sometimes decide not to fly?', 'What was hardest about flying in the wind, and how did you fix it?', 'Why did the heat camera find the walker when the normal camera could not?', 'Which drone job would you most like to do, and why?'],
    s: ['Which Drone Code rule surprised you, and who is it there to protect?', 'Why do survey photos need to overlap, and what happens if they do not?', 'How did you keep a safe distance while still getting a clear inspection photo?', 'Where should drones be used, and where should they not, even if they could help?'] },
  robots: { j: ['Why did the robots make mistakes when the farm looked different from their examples?', 'Which examples did you add to a robot’s picture book, and what changed?', 'What did a robot do when it was not sure, and why is it good to ask a person?', 'How did you check the watering robot’s guess before you trusted it?'],
    s: ['What changed between the examples the robots learned from and the farm in autumn?', 'Why does a robot need examples of mud, shade and new varieties, not just more of the same?', 'When a robot was not sure, who should decide, and why?', 'How did you test whether the robots could cope with a new season?'] },
  roads: { j: ['Which sensor would you trust in fog, and why does a car need more than one?', 'Which pictures were hardest to label, and why did they matter?', 'Which rule of the road did you set, and who does it keep safe?', 'Who did your street work well for, and who did it not?'],
    s: ['What did the car get wrong before you labelled the hard cases?', 'In testing, why change only one setting at a time?', 'How many cars did your fleet need, and what did you trade off?', 'Should a town plan for self-driving cars before it knows how people will use them?'] },
  film: { j: ['Which answer from Spotter, the tracker or a buoy did you check, and how?', 'Why is asking the same camera again not a good check?', 'What made you trust, question or reject a machine’s answer?', 'Why did the carpet weed fit the clues better than the pike or the old pipe?'],
    s: ['A machine can be very sure and still wrong. Where did you see that?', 'Why did you use several kinds of evidence and not just one?', 'What should you do when two pieces of evidence disagree?', 'In your final case, how did you keep what you saw apart from what you guessed?'] },
  power: { j: ['Why can a good forecast still turn out differently from the real day?', 'What does a battery do for a city?', 'What changed on the storm night when the real night was not the guessed night?', 'Which jobs did you ask to wait, and why those ones?'],
    s: ['Which reasons made the real day differ from the Forecaster’s guess: weather, people or a broken part?', 'How did keeping some power in reserve help when the forecast failed?', 'How did you work out that the battery gauge was stuck?', 'When did you balance several needs at once, rather than making one number as big as possible?'] },
};
// The part after this one in the day, or null at the end (for the break screen).
// "Jobs that use this" (docs/curriculum.md): the last screen before the talk. [icon, job, what the person does (8–12), (13–17)].
export const JOBS = {
  town: [['🏘️', 'Town planner', 'Decides where homes, schools and parks go.', 'Plans where homes, schools, parks and roads go, using data and what people need.'],
    ['🌿', 'Environmental scientist', 'Checks how a place affects nature, water and air.', 'Measures how building affects nature, flooding and pollution, and advises on it.'],
    ['📊', 'Data analyst', 'Reads numbers to find out what is really going on.', 'Checks data and models, and finds where a confident answer is wrong.']],
  drone: [['🚁', 'Drone pilot', 'Flies drones safely for deliveries, films and farms.', 'Plans and flies missions within the rules, checking weather, battery and airspace.'],
    ['🗺️', 'Survey and mapping technician', 'Makes maps from photos taken by drones.', 'Plans survey flights and turns overlapping photos into maps and measurements.'],
    ['🌉', 'Infrastructure inspector', 'Checks bridges and wind turbines for damage.', 'Inspects bridges, turbines and power lines close up, and reports cracks and wear.'],
    ['🆘', 'Search and rescue drone operator', 'Helps find people who are lost.', 'Flies heat cameras on search patterns and guides the rescue team on the ground.']],
  robots: [['🧑‍🌾', 'Farmer', 'Grows food and decides when a robot can be trusted with a job.', 'Runs a farm, and decides which jobs robots can do alone and which need a person to look.'],
    ['🔧', 'Farm robot technician', 'Sets up farm robots and mends them when they break.', 'Installs, maintains and repairs the robots, cameras and sensors that work on farms.'],
    ['🌱', 'Plant scientist', 'Studies plants and finds out why they get ill.', 'Studies crop diseases and growth, and checks what a machine says about a plant against what the plant shows.'],
    ['📈', 'Farm data specialist', 'Chooses the examples that teach farm machines.', 'Collects and checks the data that farm machines learn from, and finds where it is missing or one-sided.']],
  roads: [['🚗', 'Autonomous vehicle engineer', 'Builds the parts of a car that let it drive itself.', 'Works on the sensors and software that let a car see, decide and drive.'],
    ['🚌', 'Transport planner', 'Plans how people get around a town.', 'Plans streets, buses and shared cars so everyone can get where they need to go.'],
    ['🛑', 'Safety test driver', 'Rides in test cars and takes over if needed.', 'Supervises self-driving cars on test drives and reports where they went wrong.'],
    ['📈', 'Traffic data analyst', 'Studies traffic numbers to make streets work better.', 'Analyses journeys, waits and crashes to show what would make streets safer.']],
  film: [['🦉', 'Park ranger', 'Looks after a nature reserve and the animals in it.', 'Looks after a reserve, patrols it and uses cameras, sensors and her own eyes to find out what is happening.'],
    ['🦦', 'Wildlife biologist', 'Studies animals and works out why their numbers change.', 'Studies animals and habitats, and builds a case from several kinds of evidence.'],
    ['💧', 'River scientist', 'Tests river water to see if it is healthy.', 'Samples and tests water for oxygen, temperature and pollution, and links the results to the life in it.'],
    ['📷', 'Wildlife camera technician', 'Sets up and mends the cameras and sensors in a reserve.', 'Installs and maintains trail cameras, buoys and drones, and checks that their readings can be trusted.']],
  power: [['⚡', 'Grid control engineer', 'Keeps the lights on by matching the power made to the power used.', 'Balances supply and demand minute by minute and responds when something unexpected happens.'],
    ['🌤️', 'Energy forecaster', 'Guesses how much power the weather will make and people will use.', 'Builds and checks forecasts of demand, wind and sun, and tells planners how far to trust them.'],
    ['🔋', 'Battery engineer', 'Designs and looks after the big batteries that store power.', 'Designs, tests and maintains batteries that store power when it is plentiful and release it when it is short.'],
    ['🌩️', 'Emergency planner', 'Plans what to do when a storm or a fault hits.', 'Plans who gets power first in an emergency and how to bring the city back safely.']],
};
// The part after this one, for the break screen (null after the last part of the day).
// the address that opens a part: the new Eco Town game has its own page, the other parts open in the game page
export const partHref = (p, game) => p.href || `${game}${p.query}`;
export const nextPart = (id) => { const i = PARTS.findIndex((p) => p.id === id); return i >= 0 ? PARTS[i + 1] || null : null; };

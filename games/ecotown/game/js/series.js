// The AI Lab series: one welcome and nineteen parts in three chapters (chapter 1, parts 1 to 6 with Community Planners, which has no number, second; chapter 2, parts 7 to 12;
// chapter 3, parts 13 to 18). The start page (start.html, js/hub.js), the welcome film
// (js/welcome.js) and the tests all read this one list. Pure: no page, no 3D. tests/series.test.mjs.
export const WELCOME_KEY = 'ecotown.welcome'; export const SAVE_KEY = 'ecotown.save.v3';

// how: three short lines on getting around in that part (shown in the welcome's guide and on the start page)
export const PARTS = [
  // href: the new Eco Town game (the six levels of the redesign, owner 25 Nov 2026); the old Eco Town game stays in play.html?part=town as an archive, not linked
  { id: 'town', n: 1, icon: '🏡', title: 'Eco Town', time: 'about an hour', query: '?part=town', href: 'eco-town/concepts/game/index.html',
    blurb: 'Plan six places in a new town with Florence, your AI helper. Ask her for plans, test them in the town, then choose the best one.',
    how: ['Tap a word for each gap, then ask Florence for plans.', 'Press the big button to test every plan in the town.', 'Choose a plan, then build it. Each place joins your town.'] },
  // Community Planners comes straight after Eco Town and has no number (n: null), as on the world map (docs/redesign/START-PAGE-NINETEEN-PLAN.md). A page of its own, so no query.
  // Its words, and those of games 13 to 18 below, were written by a Sonnet 5.5 agent on 27 December 2026 (docs/redesign/START-PAGE-WORDS-PARTS-13-18-AND-PLANNERS.md).
  { id: 'planners', n: null, icon: '🏘️', title: 'Community Planners', time: 'about an hour', href: 'eco-town/concepts/community-planners/game/index.html',
    blurb: 'Plan a new neighbourhood on an old bus yard with Florence, your AI helper. Give her a goal, test her plan on the five new neighbours, then change it.',
    how: ['Click Start on the title screen. After level 1, pick each new level on the game’s map. Each level opens the next.', 'Click and drag to place buildings and change their height, and to choose what the coins pay for.', 'Look at how each neighbour feels about your plan before you keep it.'] },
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
  // Festival Frenzy, Impossible Inventions, Operation Surprise, Smart Port, Rescue Crew and Rocket Base are games 7 to 12, chapter 2 of the owner's world map
  // (built 14 to 17 Dec 2026; added to the start page 17 Dec 2026). They are pages of their own (href), not modules of play.html, so they have no query.
  // Their icon, blurb, how, TALK and JOBS words were written by a Sonnet 5.5 agent on 17 December 2026 at the owner's request (docs/redesign/START-PAGE-WORDS-PARTS-7-12.md).
  { id: 'festival', n: 7, icon: '🎪', title: 'Festival Frenzy', time: 'about an hour', href: 'eco-town/concepts/festival-frenzy/game/index.html', blurb: 'Look after Tip, the festival’s guide machine, with Florence, your AI helper. Watch what Tip shows each visitor, then stop a clip that is not true.',
    how: ['Click Start on the title screen. Then pick a level on the festival map. Each level opens the next.', 'Click to teach Tip what visitors like, then watch where they go.', 'Check where a clip came from before it is shared any further.'] },
  { id: 'inventions', n: 8, icon: '💡', title: 'Impossible Inventions', time: 'about an hour', href: 'eco-town/concepts/impossible-inventions/game/index.html', blurb: 'Invent a way for a little dog to get home, with Florence, your AI helper. Ask the idea machine for ideas, then test them and build your own.',
    how: ['Click Start on the title screen. Then pick a level on the yard map. Each level opens the next.', 'Click to write your brief, choose the best parts and build your invention.', 'Click to test it in the Crash Dome, then fix what the test shows.'] },
  { id: 'surprise', n: 9, icon: '🎂', title: 'Operation Surprise', time: 'about an hour', href: 'eco-town/concepts/operation-surprise/game/index.html', blurb: 'Keep a birthday party secret in a clever house with Florence, your AI helper. Find out how the house helper can guess, then change what it collects.',
    how: ['Click Start on the title screen. Then pick a level on the house map. Each level opens the next.', 'Click to choose what each machine in the house can collect and for how long.', 'Check how many clues the house helper holds before Dad comes home.'] },
  { id: 'port', n: 10, icon: '🚢', title: 'Smart Port', time: 'about an hour', href: 'eco-town/concepts/smart-port/game/index.html', blurb: 'Run a busy harbour for a day with Florence, your AI helper. Give each job to the machine that suits it, then find out where the team went wrong.',
    how: ['Click Start on the title screen. Then pick a level on the port map. Each level opens the next.', 'Click to give each job to a machine and to fill in its messages.', 'When a box goes missing, follow its message to find what was left out.'] },
  { id: 'rescue', n: 11, icon: '🏔️', title: 'Rescue Crew', time: 'about an hour', href: 'eco-town/concepts/rescue-crew/game/index.html', blurb: 'Lead a rescue station through a great fall of snow with Florence, your AI helper. Look at where each machine’s answer came from before you decide.',
    how: ['Click Start on the title screen. Then pick a level on the valley map. Each level opens the next.', 'Click on a machine’s answer to see which reports it used.', 'Choose to let it go ahead, to look first, or to change it.'] },
  { id: 'rocket', n: 12, icon: '🚀', title: 'Rocket Base', time: 'about an hour', href: 'eco-town/concepts/rocket-base/game/index.html', blurb: 'Get a rocket ready to fly with Florence, your AI helper. Test it in strange conditions, then decide whether it is safe to go.',
    how: ['Click Start on the title screen. Then pick a level on the base map. Each level opens the next.', 'Click to run each test and pin what you find on the Evidence Wall.', 'When a warning comes, look closer before you decide.'] },
  // Space Station, Mars Landing, Mars Base, Mars Farm, Mars Signal Crisis and Mars Mayor are games 13 to 18, chapter 3 (built 22 to 25 Dec 2026; added to the start page 27 Dec 2026).
  // Their ids are the ids of the map of Mars (ORDER3 in docs/redesign/concepts/world/state.js). Pages of their own (href), so no query.
  { id: 'station', n: 13, icon: '🛰️', title: 'Space Station', time: 'about an hour', href: 'eco-town/concepts/space-station/game/index.html',
    blurb: 'Join a space station crew with Florence, your AI helper. Decide which jobs suit a person, which suit the robot arm and which suit Florence.',
    how: ['Click Start on the title screen. After the arrival, pick a level on the station map. Each level opens the next.', 'Click to catch crates, mend the station, dock a supply ship and give jobs to the team.', 'When a machine stops or goes wrong, look closely before you decide who should take over.'] },
  { id: 'mland', n: 14, icon: '🪂', title: 'Mars Landing', time: 'about an hour', href: 'eco-town/concepts/mars-landing/game/index.html',
    blurb: 'Land the first crew on Mars with Florence, your AI helper. Teach the camera to tell safe ground from unsafe, and take over when machines disagree.',
    how: ['Click Start on the title screen. After the arrival, pick a level on the Landing Chart. Each level opens the next.', 'Click to sort practice pictures, check places to land and help steer the lander down.', 'When two instruments disagree, look at the evidence before you choose which one to trust.'] },
  { id: 'mbase', n: 15, icon: '🏕️', title: 'Mars Base', time: 'about an hour', href: 'eco-town/concepts/mars-base/game/index.html',
    blurb: 'Keep the first base on Mars running with Florence, your AI helper. When a machine goes wrong, follow the chain back to find where the fault began.',
    how: ['Click Start on the title screen. After the arrival, pick a level on the base. Each level opens the next.', 'Click to test sensors, join up pipes, choose brain cards and send repairs.', 'Follow the chain from sensor to action, and look at the evidence before you change anything.'] },
  { id: 'mfarm', n: 16, icon: '🍅', title: 'Mars Farm', time: 'about an hour', href: 'eco-town/concepts/mars-farm/game/index.html',
    blurb: 'Grow food under a glass dome on Mars with Florence, your AI helper. A machine called Dibber chases a score, so set it to grow what people need.',
    how: ['Click Start on the title screen. After the arrival, pick a level on the dome map. Each level opens the next.', 'Click and drag to set the controls, measure the plants and choose what Dibber’s score counts.', 'Look at the plants and the plates of food, not only at the score, before you decide.'] },
  { id: 'signal', n: 17, icon: '📡', title: 'Mars Signal Crisis', time: 'about an hour', href: 'eco-town/concepts/mars-signal-crisis/game/index.html',
    blurb: 'Keep messages moving between the colony’s masts with Florence, your AI helper. Find where signals came from and stop false orders being obeyed.',
    how: ['Click Start on the title screen. After the arrival, pick a level on the ridge map. Each level opens the next.', 'Click to follow messages back, stamp false orders, set up dishes and move the levers.', 'Check where an order came in, and whether something else agrees, before you let it be carried out.'] },
  { id: 'mayor', n: 18, icon: '🏛️', title: 'Mars Mayor', time: 'about an hour', href: 'eco-town/concepts/mars-mayor/game/index.html',
    blurb: 'Be mayor of the first city on Mars with Florence, your AI helper. Decide what the city’s machine, Abacus, may do alone and when it must ask a person.',
    how: ['Click Start on the title screen. After the arrival, pick a level on the city map. Each level opens the next.', 'Click to sort jobs, listen to residents and set the rules that Abacus follows.', 'Look at who each rule helps and who it leaves out before you keep it.'] },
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
// partsDone: the ids of the parts after Eco Town that their own game on this device records as finished (gamesDone below); each counts as done like a finished module
// partsStarted: the ids of the parts after Eco Town that their own game on this device records as part-way through (gamesStarted below); done wins over started
export function progress(save, welcomeSeen = false, levelsDone = null, partsDone = [], partsStarted = []) {
  const labs = save?.labs ? Object.values(save.labs).filter(Boolean).length : 0;
  const mods = { ...(save?.modules || {}) }; for (const id of partsDone || []) mods[id] = { ...(mods[id] || {}), done: true };
  for (const id of partsStarted || []) mods[id] = mods[id] || {};
  const state = (done, started) => (done ? 'done' : started ? 'started' : 'new');
  const townDone = levelsDone !== null ? levelsDone >= 6 : (labs >= 6 || !!save?.sessionDone || !!save?.completeShown);
  // what to do next: the first unfinished part after the last finished one, so that a part passed over does not call a child back; when nothing after it is left, the first unfinished
  // part on the page; null when all are finished (docs/redesign/START-PAGE-NINETEEN-PLAN.md, section 2). With nothing finished it is Eco Town. The welcome film is removed for now
  // (owner 8 Dec 2026); welcomeSeen is kept so callers still work
  const open = PARTS.filter((p) => !p.soon), isDone = (p) => (p.id === 'town' ? townDone : !!mods[p.id]?.done), last = open.map(isDone).lastIndexOf(true);
  return {
    welcome: welcomeSeen ? 'done' : 'new', hasTown: !!(save && save.cells && save.band),
    town: levelsDone !== null ? state(townDone, levelsDone > 0) : state(townDone, !!(save && save.cells && (save.cells.length || labs))),
    townNote: levelsDone === null && labs ? `${labs} of 6 missions done` : '',
    ...Object.fromEntries(PARTS.filter((p) => p.id !== 'town').map((p) => [p.id, p.soon ? 'soon' : state(!!mods[p.id]?.done, !!mods[p.id])])),
    next: (open.slice(last + 1).find((p) => !isDone(p)) || open.find((p) => !isDone(p)))?.id || null,
  };
}
// Which of the parts after Eco Town are finished, read from each game's own record on this device (the same moment each game itself treats as finished).
// get(key) returns the stored string or null (localStorage.getItem); nothing is written. A missing or broken record counts as not finished.
//   roads  City Streets         "citystreets.game.v1"  the number of its seven steps that have ended: 7 when the closing has ended
//   drone  Sky Routes           "skyroutes.game.v1"    the list of levels played: holds 6 (Your Rule Book) when finished
//   robots Robot Farm           "robotfarm.game.v1"    the list of levels played: holds 6 (Harvest Supper) when finished
//   film   Wildlife Detective   "wildlife.game.v1"     { done: [...] }: holds all of 0 to 7 (The River at Dawn is the last) when finished
//   power  Power City           "powercity.v1"         the levels' record; its "done" holds 6 (Lights On) when finished
//   chapter 2: each game keeps the levels that have ended in its own list; finished when its closing level, 6, has ended. Festival Frenzy and Rescue Crew
//   write a list of level names and numbers (["opening", 0, ...]), Operation Surprise a list of numbers, the other three { done: [...] }; steps() reads all three.
//   festival   Festival Frenzy        "festival.game.v1"     (ground/record.js GAME_KEY)    6 is Finale
//   inventions Impossible Inventions  "inventions.game.v1"   (yard/record.js GAME_KEY)      6 is Prize Giving
//   surprise   Operation Surprise     "opsurprise.game.v1"   (game/game.js GAME)            6 is Surprise!
//   port       Smart Port             "smartport.game.v1"    (port/record.js GAME_KEY)      6 is the closing
//   rescue     Rescue Crew            "rescuecrew.game.v1"   (valley/record.js GAME_KEY)    6 is Lanterns on the Hill
//   rocket     Rocket Base            "rocketbase.game.v1"   (game/game.js GAME_KEY)        6 is the closing
//   planners   Community Planners     "planners.game.v1"     its list of finished steps holds 7, the closing
//   chapter 3: each game keeps { done: [...], complete: true or false } and is finished when complete is true.
//   Any game is also finished when its rewards record says that it has been completed once (GAME_REWARDS below)
//   station "spacestation.game.v1", mland "marslanding.game.v1", mbase "marsbase.game.v1", mfarm "marsfarm.game.v1", signal "marssignal.game.v1", mayor "marsmayor.game.v1"
//   The same tests are in docs/redesign/concepts/explorer/catalogue.js, which the world maps use.
const steps = (v) => (Array.isArray(v) ? v : Array.isArray(v?.done) ? v.done : []);
export const GAME_DONE = {
  roads: ['citystreets.game.v1', (v) => Number.isInteger(v) && v >= 7],
  drone: ['skyroutes.game.v1', (v) => Array.isArray(v) && v.includes(6)],
  robots: ['robotfarm.game.v1', (v) => Array.isArray(v) && v.includes(6)],
  film: ['wildlife.game.v1', (v) => Array.isArray(v?.done) && [0, 1, 2, 3, 4, 5, 6, 7].every((i) => v.done.includes(i))],
  power: ['powercity.v1', (v) => Array.isArray(v?.done) && v.done.includes(6)],
  festival: ['festival.game.v1', (v) => steps(v).includes(6)],
  inventions: ['inventions.game.v1', (v) => steps(v).includes(6)],
  surprise: ['opsurprise.game.v1', (v) => steps(v).includes(6)],
  port: ['smartport.game.v1', (v) => steps(v).includes(6)],
  rescue: ['rescuecrew.game.v1', (v) => steps(v).includes(6)],
  rocket: ['rocketbase.game.v1', (v) => steps(v).includes(6)],
  planners: ['planners.game.v1', (v) => steps(v).includes(7)],
  station: ['spacestation.game.v1', (v) => v?.complete === true],
  mland: ['marslanding.game.v1', (v) => v?.complete === true],
  mbase: ['marsbase.game.v1', (v) => v?.complete === true],
  mfarm: ['marsfarm.game.v1', (v) => v?.complete === true],
  signal: ['marssignal.game.v1', (v) => v?.complete === true],
  mayor: ['marsmayor.game.v1', (v) => v?.complete === true],
};
// every game's rewards record: `once: true` means that the game has been completed at least once on this device (Community Planners writes `done: true` for the same), so a game stays Done while
// the child replays it (docs/redesign/PART-2-SHARED-PLAN.md, section 1.3). The prefixes are those of docs/redesign/concepts/explorer/catalogue.js; its done-agree.mjs fails when the two disagree
export const GAME_REWARDS = { town: 'ecogame.rewards.v1', planners: 'planners.rewards.v1', roads: 'citystreets.rewards.v1', drone: 'skyroutes.rewards.v1', robots: 'robotfarm.rewards.v1', film: 'wildlife.rewards.v1', power: 'powercity.rewards.v1',
  festival: 'festival.rewards.v1', inventions: 'inventions.rewards.v1', surprise: 'opsurprise.rewards.v1', port: 'smartport.rewards.v1', rescue: 'rescuecrew.rewards.v1', rocket: 'rocketbase.rewards.v1',
  station: 'spacestation.rewards.v1', mland: 'marslanding.rewards.v1', mbase: 'marsbase.rewards.v1', mfarm: 'marsfarm.rewards.v1', signal: 'marssignal.rewards.v1', mayor: 'marsmayor.rewards.v1' };
const holdsIn = (get) => (key, test) => { try { return !!test(JSON.parse(get(key) || 'null')); } catch { return false; } };
export const onceDone = (id, get) => !!GAME_REWARDS[id] && holdsIn(get)(GAME_REWARDS[id], (v) => v?.once === true || v?.done === true);   // the start page asks this for Eco Town too
export function gamesDone(get) {
  const holds = holdsIn(get);
  return Object.entries(GAME_DONE).filter(([id, [key, fin]]) => holds(key, fin) || onceDone(id, get)).map(([id]) => id);
}
// Which of the parts after Eco Town are part-way through: at least one of its steps or levels has ended on this device, read from the same records as GAME_DONE
// (docs/redesign/START-PAGE-STARTED-STATE.md). Nothing is written. A missing or broken record counts as not started.
export const GAME_STARTED = {
  roads: ['citystreets.game.v1', (v) => Number.isInteger(v) && v >= 1],
  drone: ['skyroutes.game.v1', (v) => Array.isArray(v) && v.length >= 1],
  robots: ['robotfarm.game.v1', (v) => Array.isArray(v) && v.length >= 1],
  film: ['wildlife.game.v1', (v) => Array.isArray(v?.done) && v.done.length >= 1],
  power: ['powercity.v1', (v) => Array.isArray(v?.done) && v.done.length >= 1],
  festival: ['festival.game.v1', (v) => steps(v).length >= 1],
  inventions: ['inventions.game.v1', (v) => steps(v).length >= 1],
  surprise: ['opsurprise.game.v1', (v) => steps(v).length >= 1],
  port: ['smartport.game.v1', (v) => steps(v).length >= 1],
  rescue: ['rescuecrew.game.v1', (v) => steps(v).length >= 1],
  rocket: ['rocketbase.game.v1', (v) => steps(v).length >= 1],
  planners: ['planners.game.v1', (v) => steps(v).length >= 1],
  station: ['spacestation.game.v1', (v) => Array.isArray(v?.done) && v.done.length >= 1],
  mland: ['marslanding.game.v1', (v) => Array.isArray(v?.done) && v.done.length >= 1],
  mbase: ['marsbase.game.v1', (v) => Array.isArray(v?.done) && v.done.length >= 1],
  mfarm: ['marsfarm.game.v1', (v) => Array.isArray(v?.done) && v.done.length >= 1],
  signal: ['marssignal.game.v1', (v) => Array.isArray(v?.done) && v.done.length >= 1],
  mayor: ['marsmayor.game.v1', (v) => Array.isArray(v?.done) && v.done.length >= 1],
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
  festival: { j: ['What did Tip keep showing the little boy, and what did you do to help him find something new?', 'Why did everyone go to one stage when Tip shouted about one singer?', 'A clip was watched by thousands of people. Does that make it true? Why not?', 'How did you check where the clip came from?'],
    s: ['How does a machine that learns from what you choose end up showing you more and more of the same?', 'What is the difference between something being recommended a lot, being popular and being true?', 'What happened to the other stages when Tip pushed one act to everybody, and how did you fix it?', 'Which sources did you trust to check the clip, and why those ones?'] },
  inventions: { j: ['Which idea from the idea machine sounded brilliant but did not work when you tested it?', 'What did you write on your brief, and how did it change the ideas you got?', 'What did the Crash Dome show that nobody had thought of?', 'When people asked for different changes, how did you decide?'],
    s: ['Why could the idea machine make ideas so fast but not tell which ones were any good?', 'What did the guesses under each ticket turn out to be, and which ones were wrong?', 'How did a real test change your design when an idea had looked finished?', 'How did going back to your brief help when people disagreed?'] },
  surprise: { j: ['How did the house helper guess about the party when nobody told it?', 'Which clues did you stop each machine from collecting, and why was that enough?', 'Why did you give the visitors passes that run out?', 'The house still helped Dad and the family. What did you let it keep doing?'],
    s: ['How can small, harmless clues add up to something nobody told the machine?', 'Why is it better to limit what a machine collects and how long than to switch everything off?', 'What went wrong when the helper used something it had learned for one job in another place?', 'Which clue added the most to the helper’s guess, and what could you have done about it?'] },
  port: { j: ['Which jobs did you give to which machine, and why did that machine suit the job?', 'When the box went missing, whose fault was it, and what did you find?', 'What did a message between two machines leave out?', 'Which decisions did you tell the machines to bring to a person?'],
    s: ['Why is a team of specialist machines better than one machine that does every job?', 'How did a missing detail in a hand-over cause a problem far down the line?', 'What does it mean for a job to have an owner, and what happened when one had none?', 'Which decisions should never be taken by a machine alone, and how did you decide?'] },
  rescue: { j: ['What could you see on a machine’s “Where this came from” card that you could not see before?', 'Why did the machine give the wrong answer when its news was old?', 'When did you let a machine’s answer go ahead, and when did you look first?', 'Who was still in charge at the end of the day, and why?'],
    s: ['Where did a machine give a wrong answer even though it sounded very sure?', 'How did you tell an old report from a new one, and a stuck sensor from a working one?', 'Why is letting everything go ahead, or checking everything, the wrong rule?', 'Who is responsible for an important decision when a machine has given its advice?'] },
  rocket: { j: ['Why is one test that passes not enough to say a rocket is ready?', 'What does a warning mean, and what should you do first?', 'Which test found something that an ordinary test would have missed?', 'When you were not sure, what did you decide, and why was that a good decision?'],
    s: ['Why did you test the rocket in strange conditions as well as ordinary ones?', 'How did you tell a sensor that was drifting from a real problem?', 'What should the rocket do by itself in an emergency, and what should it leave to a person?', 'How did the evidence from your four tests help you decide Go, Wait or No-Go?'] },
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
  festival: [['🎪', 'Festival organiser', 'Plans a festival and makes sure there is something for everyone.', 'Plans the programme and the crowds, and decides what visitors see and how they move around.'],
    ['📲', 'Social media manager', 'Looks after what a team posts and what people say back.', 'Runs an organisation’s accounts and checks where a post came from before sharing it.'],
    ['📰', 'News editor', 'Checks that a story is true before it is shared.', 'Checks sources and facts before a story is published, and corrects it when it is wrong.']],
  inventions: [['💡', 'Product designer', 'Designs useful things for real people.', 'Works out who a product is for and what rules it must keep, then designs and refines it.'],
    ['🔧', 'Engineer', 'Builds things and makes them strong and safe.', 'Designs and builds machines, and tests them to find where they fail.'],
    ['🧪', 'Test engineer', 'Tests new inventions to find what goes wrong.', 'Plans tests that reveal problems nobody expected, before a product is sold.']],
  surprise: [['🔐', 'Privacy officer', 'Makes sure a company only keeps the information it needs.', 'Decides what data an organisation may collect, how long it may keep it and what it may use it for.'],
    ['🏠', 'Smart home installer', 'Fits clever machines into people’s homes.', 'Installs and sets up connected devices, and explains to families what each one collects.'],
    ['🛡️', 'Security specialist', 'Keeps people’s information safe.', 'Finds weak points in systems that hold personal data, and fixes them.']],
  port: [['⚓', 'Harbour master', 'Runs a port and keeps the ships and boxes moving.', 'Directs the whole port, from ships arriving to lorries leaving, and decides who is in charge of each job.'],
    ['🏗️', 'Crane operator', 'Lifts heavy boxes on and off ships.', 'Operates the cranes that move containers, working to the plans and messages they are given.'],
    ['🚚', 'Logistics manager', 'Plans how goods get from one place to another.', 'Plans routes, schedules and hand-overs so that goods arrive on time and nothing is lost.']],
  rescue: [['🚒', 'Rescue coordinator', 'Decides who goes where when people need help.', 'Takes calls and reports, decides priorities and sends crews, and stays responsible for each decision.'],
    ['🧑‍✈️', 'Drone pilot', 'Flies drones to look at places people cannot reach.', 'Flies search drones, reads what the camera shows and checks it against other evidence.'],
    ['🌨️', 'Weather forecaster', 'Tells people what weather is coming.', 'Reads sensors and models to forecast storms, and says how old and how reliable the readings are.']],
  rocket: [['🚀', 'Test director', 'Leads the checks before a rocket flies.', 'Leads launch tests, weighs the evidence and makes the final Go or No-Go decision.'],
    ['🛰️', 'Flight engineer', 'Looks after the machines that steer a rocket.', 'Designs and tests the navigation and control systems, and decides what they do when something fails.'],
    ['🔩', 'Launch technician', 'Checks and mends the parts of a rocket.', 'Inspects, tests and repairs rocket parts and sensors, and reports anything unusual.']],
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
  mayor: [['🏛️', 'Mayor', 'Leads a town or city and helps decide what is best for people.', 'Represents a town or city, weighs different people’s needs and answers for the decisions that are made.'],
    ['🗳️', 'Councillor', 'Is chosen by local people to speak for them.', 'Listens to residents, votes on local rules and services, and checks that decisions are fair.'],
    ['🚨', 'Emergency planner', 'Plans what to do when something goes badly wrong.', 'Plans how a city keeps water, power and safety going during storms and breakdowns.']],
};
// The part after this one, for the break screen (null after the last part of the day).
// the address that opens a part: the new Eco Town game has its own page, the other parts open in the game page
export const partHref = (p, game) => p.href || `${game}${p.query}`;
export const nextPart = (id) => { const i = PARTS.findIndex((p) => p.id === id); return i >= 0 ? PARTS[i + 1] || null : null; };

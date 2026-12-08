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
  // The words on these three cards are placeholders taken word for word from each game's own opening (Florence's sentence about the place), not yet written by OpenAI.
  // Their "how" lines are still the older modules' lines and have not been replaced.
  { id: 'robots', n: 4, icon: '🤖', title: 'Robot Farm', time: 'about an hour', query: '?module=robots', href: 'eco-town/concepts/robot-farm/game/index.html',
    blurb: 'Now a farm to the south-west needs your help.',
    how: ['Pick a mission on the map. They open one after another.', 'Tap tiles to build a program or rules, then press Run to test it.', 'Every mission says the real job first, and what you can now do at the end.'] },
  { id: 'film', n: 5, icon: '🎬', title: 'Wildlife Detective', time: 'about an hour', query: '?module=film', href: 'eco-town/concepts/wildlife-detective/game/index.html',
    blurb: 'The next place on the map is Riverbend Reserve.',
    how: ['Pick a mission on the map. They open one after another.', 'Tap a card or a tile to choose, then press Film or Watch to see it.', 'Every mission says the real job first, and what you can now do at the end.'] },
  { id: 'power', n: 6, icon: '⚡', title: 'Power City', time: 'about an hour', query: '?module=power', href: 'eco-town/concepts/power-city/game/index.html',
    blurb: 'Now Power City has asked for you.',
    how: ['Pick a mission on the map. They open one after another.', 'Use the buttons and tiles on the desk, then press Run to try your plan.', 'Every mission says the real job first, and what you can now do at the end.'] },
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
export function progress(save, welcomeSeen = false, levelsDone = null) {
  const labs = save?.labs ? Object.values(save.labs).filter(Boolean).length : 0; const mods = save?.modules || {};
  const state = (done, started) => (done ? 'done' : started ? 'started' : 'new');
  const townDone = levelsDone !== null ? levelsDone >= 6 : (labs >= 6 || !!save?.sessionDone || !!save?.completeShown);
  return {
    welcome: welcomeSeen ? 'done' : 'new', hasTown: !!(save && save.cells && save.band),
    town: levelsDone !== null ? state(townDone, levelsDone > 0) : state(townDone, !!(save && save.cells && (save.cells.length || labs))),
    townNote: levelsDone === null && labs ? `${labs} of 6 missions done` : '',
    ...Object.fromEntries(PARTS.filter((p) => p.id !== 'town').map((p) => [p.id, p.soon ? 'soon' : state(!!mods[p.id]?.done, !!mods[p.id])])),
    // what to do next: the welcome, then the parts in order
    next: !welcomeSeen ? 'welcome' : (PARTS.find((p) => !p.soon && state(p.id === 'town' ? townDone : !!mods[p.id]?.done, false) !== 'done')?.id || null),
  };
}
export const LABEL = { done: '✓ Done', started: '▶ Carry on', new: 'Not started yet', soon: 'Coming soon' };

// The discussion section that ends every part (docs/full-day-plan.md): screens down, the teacher leads, the game shows
// these questions large and waits. j: ages 8–12, s: ages 13–17. The take-home page and the leader's page use them too.
export const TALK = {
  town: { j: ['Florence sounded sure. When was she wrong, and how did you find out?', 'Which check changed your mind about a plan?', 'Where else could you check before you trust a computer helper?'],
    s: ['Which piece of evidence changed your decision?', 'What did Florence assume because you did not tell her?', 'Where else would you test an AI’s answer before relying on it?'] },
  drone: { j: ['Why should a pilot sometimes decide not to fly?', 'What was hardest about flying in the wind, and how did you fix it?', 'Why did the heat camera find the walker when the normal camera could not?', 'Which drone job would you most like to do, and why?'],
    s: ['Which Drone Code rule surprised you, and who is it there to protect?', 'Why do survey photos need to overlap, and what happens if they do not?', 'How did you keep a safe distance while still getting a clear inspection photo?', 'Where should drones be used, and where should they not, even if they could help?'] },
  robots: { j: ['Which sensor would you give a robot that has to work in the dark, and why?', 'When your program or rules went wrong, how did you find the mistake?', 'How sure did you make the weeding robot, and what did that cost?', 'What did testing teach you about your rescue robot?'],
    s: ['How did the order of your rules change what the hospital robot did?', 'Where did you set the weeding robot’s threshold, and what did you trade off?', 'What made the robot sorter get new things wrong, and how did you fix it?', 'Which design trade-off in the rescue robot was hardest, and why?'] },
  roads: { j: ['Which sensor would you trust in fog, and why does a car need more than one?', 'Which pictures were hardest to label, and why did they matter?', 'Which rule of the road did you set, and who does it keep safe?', 'Who did your street work well for, and who did it not?'],
    s: ['What did the car get wrong before you labelled the hard cases?', 'In testing, why change only one setting at a time?', 'How many cars did your fleet need, and what did you trade off?', 'Should a town plan for self-driving cars before it knows how people will use them?'] },
  film: { j: ['Which shot would you use to show how someone feels: wide or close-up? Why?', 'Why does a story need a beginning, a middle and an end?', 'How do captions help someone watch your film?', 'How can you tell if a picture is true or made up, and why must you ask before filming someone?'],
    s: ['How did the length of your shots change the mood of the edit?', 'Who are captions and audio description for, and what makes them good?', 'When does changing a picture become misleading?', 'Who made the film: you, Florence, or both? What should you say in the credits?'] },
  power: { j: ['Why must the power made always match the power used?', 'How did the forecast help you plan for a short spell?', 'Which jobs did you move to a windy or sunny time, and did people still get what they needed?', 'On storm night, who got power first, and why?'],
    s: ['What is the difference between kW and kWh, and where did it matter today?', 'Where did your automation rules have a gap, and how did testing show it?', 'How did moving demand compare with storing power in the battery?', 'Who should decide the order power comes back after a storm: people or the machine?'] },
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
  robots: [['🤖', 'Robotics engineer', 'Designs robots and what they can sense and do.', 'Designs robots: the body, the sensors, the power and the program.'],
    ['🔧', 'Robot technician', 'Sets up robots, programs them and fixes them.', 'Installs, programs, maintains and repairs robots in factories, hospitals and farms.'],
    ['🌱', 'Agricultural engineer', 'Builds machines that help farms grow food.', 'Builds farm machines and robots that plant, weed and harvest with less waste.'],
    ['🧪', 'Test engineer', 'Tests robots to find mistakes before people use them.', 'Designs tests that find where a machine fails, before it is used for real.']],
  roads: [['🚗', 'Autonomous vehicle engineer', 'Builds the parts of a car that let it drive itself.', 'Works on the sensors and software that let a car see, decide and drive.'],
    ['🚌', 'Transport planner', 'Plans how people get around a town.', 'Plans streets, buses and shared cars so everyone can get where they need to go.'],
    ['🛑', 'Safety test driver', 'Rides in test cars and takes over if needed.', 'Supervises self-driving cars on test drives and reports where they went wrong.'],
    ['📈', 'Traffic data analyst', 'Studies traffic numbers to make streets work better.', 'Analyses journeys, waits and crashes to show what would make streets safer.']],
  film: [['🎬', 'Director', 'Decides how the story is told and filmed.', 'Leads the crew and decides the shots, the pace and the feeling of the film.'],
    ['✂️', 'Video editor', 'Puts the shots together and chooses the music.', 'Cuts and orders the shots and sets the rhythm, sound and music.'],
    ['📱', 'Content producer', 'Plans and makes videos for websites and channels.', 'Plans, makes and checks videos, including what AI tools helped to make.'],
    ['♿', 'Accessibility producer', 'Adds captions and descriptions so everyone can enjoy it.', 'Makes media work for everyone, with captions, audio description and clear design.']],
  power: [['⚡', 'Grid control engineer', 'Keeps the power on by matching what is made to what is used.', 'Balances supply and demand minute by minute and handles faults on the network.'],
    ['📉', 'Energy analyst', 'Reads forecasts and numbers about power.', 'Forecasts demand and wind and sun, and finds ways to use clean power better.'],
    ['☀️', 'Renewable energy technician', 'Looks after wind turbines, solar panels and batteries.', 'Installs and maintains turbines, solar panels and batteries.'],
    ['🌩️', 'Emergency planner', 'Plans what to do when storms or floods hit.', 'Plans who gets help first in an emergency and how to restore services safely.']],
};
// The part after this one, for the break screen (null after the last part of the day).
// the address that opens a part: the new Eco Town game has its own page, the other parts open in the game page
export const partHref = (p, game) => p.href || `${game}${p.query}`;
export const nextPart = (id) => { const i = PARTS.findIndex((p) => p.id === id); return i >= 0 ? PARTS[i + 1] || null : null; };

// Power City's discovery ledger (BACKLOG-PLAN.md section 2; the shared module is ../../discovery/, used unchanged).
// Fifteen discoveries, three in each mini-game (5 for noticing, 5 for testing, 10 for improving), that add up to 100.
// Every sentence is the writer's, word for word: ten are from game/WORDS-BACKLOG.md (W1) and five from game/PART-2-WORDS-WRITTEN.md (Part 2, stage 1:
// demand.fit, battery.run, weather.less, balance.actions and blackout.response). The fact stands on the back of the postcard (game/rewards-data.js).
// `level` is the index of the level in LEVELS in game/game.js (0 is the opening, 6 the closing).
export const DISCOVERIES = {
  game: 'power-city',
  key: 'powercity.discovery.v1',
  events: [
    { id: 'demand.busy', level: 1, points: 5, kind: 'notice', why: 'You found the three busy times of a school day, and who is using the power at each one.' },
    { id: 'demand.test', level: 1, points: 5, kind: 'test', why: 'You tested the Forecaster’s guess against a real Friday, and saw where the pale string and the bright string went different ways.' },
    { id: 'demand.fit', level: 1, points: 10, kind: 'improve', why: 'You gave the Forecaster days like tomorrow, so the city knew its busy times before they came.' },
    { id: 'weather.storm', level: 2, points: 5, kind: 'notice', why: 'You found that the turbines stop in a storm, so more wind is not always more power.' },
    { id: 'weather.day', level: 2, points: 5, kind: 'test', why: 'You let the real day come, and for each part you compared three things: your own count, the Forecaster’s best guess and the real day.' },
    { id: 'weather.less', level: 2, points: 10, kind: 'improve', why: 'You tried the sky that a “not sure” card warned about, saw fewer jars filled, and counted on less.' },
    { id: 'battery.look', level: 3, points: 5, kind: 'notice', why: 'You looked at where the jars would spill over or run out before you chose.' },
    { id: 'battery.run', level: 3, points: 5, kind: 'test', why: 'You ran the real day and saw when your plan made the jars save light and when they gave it back.' },
    // the reason has two forms (W1): form A here, for the book; form B is given at the award by cleanWhy() below
    { id: 'battery.clean', level: 3, points: 10, kind: 'improve', why: 'You moved the big jobs so that the jars were fuller before the evening, and the Old Engine was not needed at all.' },
    { id: 'balance.sides', level: 4, points: 5, kind: 'notice', why: 'You read which side was heavier, and chose the right kind of change each time.' },
    { id: 'balance.actions', level: 4, points: 5, kind: 'test', why: 'You tried two ways to level the balance in one evening: the jar tap, and asking something to wait.' },
    { id: 'balance.both', level: 4, points: 10, kind: 'improve', why: 'You kept the city steady and also gave the plants their three hours of light.' },
    { id: 'blackout.differences', level: 5, points: 5, kind: 'notice', why: 'You laid the guessed night over the real night and found the two things that were different.' },
    { id: 'blackout.response', level: 5, points: 5, kind: 'test', why: 'You tried a way through part of the storm, and saw what it cost to keep the homes lit.' },
    { id: 'blackout.night', level: 5, points: 10, kind: 'improve', why: 'You got the whole city through the storm with no dark homes and no pollution, by choosing what could wait.' },
  ],
  // the shared module's own words, as the writer gave them (SHARED-WORDS-BACKLOG.md, items 1 to 9)
  words: {
    glassSays: 'Your discoveries',
    myDiscoveries: 'My discoveries',
    bookTitle: 'Your discovery book',
    closeBook: 'Close the book',
  },
};

// battery.clean, form B (W1): the Old Engine was needed less than in an earlier try. found() shows the reason of the ledger it is given, so the
// level passes this copy of the ledger, which differs only in that one sentence and is kept on the device under the same key
export const cleanLess = { ...DISCOVERIES, events: DISCOVERIES.events.map((e) => (e.id === 'battery.clean' ? { ...e, why: 'You moved the big jobs so that the jars were fuller before the evening, and the Old Engine was needed less than before.' } : e)) };

// Power City's discovery ledger (BACKLOG-PLAN.md section 2; the shared module is ../../discovery/, used unchanged).
// Fifteen discoveries, three in each mini-game (5 for noticing, 5 for testing, 10 for improving), that add up to 100.
// Every sentence is the writer's, word for word: the reasons and clues are W1, the card's title and text W2 and W3 (game/WORDS-BACKLOG.md),
// and the module's own words are the shared final words (docs/redesign/SHARED-WORDS-BACKLOG.md, part 1), passed as `words`.
// `level` is the index of the level in LEVELS in game/game.js (0 is the opening, 6 the closing).
const BAL = `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <rect width="400" height="300" fill="#2a2440"/><rect y="200" width="400" height="100" fill="#3a3150"/>
  <rect x="0" y="236" width="400" height="18" fill="#b8683a"/><rect x="0" y="254" width="400" height="10" fill="#8a5a24"/>
  <g fill="#e2c08c">${[0, 1, 2, 3, 4, 5, 6].map((k) => `<rect x="${10 + k * 60}" y="264" width="22" height="36"/>`).join('')}</g>
  <rect x="192" y="96" width="16" height="140" fill="#c8963e"/><rect x="168" y="222" width="64" height="16" fill="#8a5a24"/>
  <rect x="70" y="88" width="260" height="16" fill="#9a6f2e"/><rect x="186" y="82" width="28" height="28" fill="#8a5a24"/><rect x="193" y="89" width="14" height="14" fill="#7fe0c8"/>
  <rect x="196" y="40" width="8" height="48" fill="#7fe0c8"/><path d="M200 26l10 16h-20z" fill="#7fe0c8"/>
  <g fill="#8a5a24"><rect x="82" y="104" width="4" height="62"/><rect x="314" y="104" width="4" height="62"/></g>
  <rect x="44" y="166" width="80" height="12" fill="#c8963e"/><rect x="276" y="166" width="80" height="12" fill="#c8963e"/>
  <g fill="#7fe0c8">${[[56, 152], [72, 152], [88, 152], [104, 152], [64, 138], [80, 138], [96, 138], [80, 124]].map(([x, y]) => `<rect x="${x}" y="${y}" width="14" height="14"/>`).join('')}</g>
  <g fill="#ffb469">${[[288, 152], [304, 152], [320, 152], [336, 152], [296, 138], [312, 138], [328, 138], [312, 124]].map(([x, y]) => `<rect x="${x}" y="${y}" width="14" height="14"/>`).join('')}</g>
  <g fill="#ffd27a" opacity=".85"><rect x="30" y="30" width="10" height="10"/><rect x="352" y="44" width="10" height="10"/><rect x="250" y="20" width="8" height="8"/><rect x="128" y="34" width="8" height="8"/></g>
</svg>`;

export const DISCOVERIES = {
  game: 'power-city',
  key: 'powercity.discovery.v1',
  events: [
    { id: 'demand.busy', level: 1, points: 5, kind: 'notice', why: 'You found the three busy times of a school day, and who is using the power at each one.', clue: 'Lantern Street has busy times. Look at the lanterns and the people to see when they come.' },
    { id: 'demand.test', level: 1, points: 5, kind: 'test', why: 'You tested the Forecaster’s guess against a real Friday, and saw where the pale string and the bright string went different ways.', clue: 'A guess can be tested against a day that really happened. Run the test and compare the two strings.' },
    { id: 'demand.fit', level: 1, points: 10, kind: 'improve', why: 'You gave the Forecaster days that are like tomorrow, so its guess fitted the real Friday.', clue: 'The Forecaster learns from the days it is given. Which days are most like a school day?' },
    { id: 'weather.storm', level: 2, points: 5, kind: 'notice', why: 'You found that the turbines stop in a storm, so more wind is not always more power.', clue: 'Look at the far end of the windsock’s rail, in daylight. Something happens to the turbines there.' },
    { id: 'weather.day', level: 2, points: 5, kind: 'test', why: 'You let the real day come, and for each part you compared three things: your own count, the Forecaster’s best guess and the real day.', clue: 'Say how many jars tomorrow will fill. Then let tomorrow come and see.' },
    { id: 'weather.count', level: 2, points: 10, kind: 'improve', why: 'Your counts were close to the real day in most parts, and you took extra care with the parts the Forecaster was not sure about.', clue: 'Set the sky above to match a card before you count. Take extra care with the parts that say “not sure”.' },
    { id: 'battery.look', level: 3, points: 5, kind: 'notice', why: 'You looked at where the jars would spill over or run out before you chose.', clue: 'The small marks under the windows of the day can be clicked. They show where the plan is in trouble.' },
    { id: 'battery.run', level: 3, points: 5, kind: 'test', why: 'You ran the real day and saw what your plan did to the jars.', clue: 'A plan can be tested by running the day. Press “Run the day” and watch the jars.' },
    // the reason has two forms (W1): form A here, for the book; form B is given at the award by cleanWhy() below
    { id: 'battery.clean', level: 3, points: 10, kind: 'improve', why: 'You moved the big jobs so that the jars were fuller before the evening, and the Old Engine was not needed at all.', clue: 'The Forecaster is not sure about the evening. How could the jars be fuller before it comes?' },
    { id: 'balance.sides', level: 4, points: 5, kind: 'notice', why: 'You read which side was heavier, and chose the right kind of change each time.', clue: 'The balance can tip either way. Each way needs a different kind of change.' },
    { id: 'balance.compare', level: 4, points: 5, kind: 'test', why: 'You played the same evening without the forecast and with it, and compared the two lines.', clue: 'The same evening can be played again with the Forecaster’s cards. Try it and compare.' },
    { id: 'balance.both', level: 4, points: 10, kind: 'improve', why: 'You kept the city steady and also gave the plants their three hours of light.', clue: 'A steady evening is not enough if the plants go without their lamps. The forecast shows when there is light to spare.' },
    { id: 'blackout.differences', level: 5, points: 5, kind: 'notice', why: 'You laid the guessed night over the real night and found the two things that were different.', clue: 'The pale picture of the guess can be laid over the real night. Two things do not match.' },
    { id: 'blackout.gauge', level: 5, points: 5, kind: 'test', why: 'You did not trust a number that did not fit. You went to look, and you counted the jars.', clue: 'One machine in the Watch Room shows a number that does not fit. A keeper can go and look.' },
    { id: 'blackout.night', level: 5, points: 10, kind: 'improve', why: 'You got the whole city through the storm with no dark homes and no pollution, by choosing what could wait.', clue: 'Some places can wait and some can never wait. The jars last longer when the right places wait early.' },
  ],
  card: {
    title: 'Keeping the grid in balance',
    text: 'In a real power grid, the power being made and the power being used must match at every moment. If they drift apart, even a little, safety switches turn parts of the grid off to protect it. That is one way a blackout starts. So people and machines watch the balance all day and all night.',
    pic: BAL,
  },
  // the shared module's own words, as the writer gave them (SHARED-WORDS-BACKLOG.md, items 1 to 9)
  words: {
    glassSays: 'Your discoveries',
    myDiscoveries: 'My discoveries',
    bookTitle: 'Your discovery book',
    closeBook: 'Close the book',
    cardNotFinished: 'This card turns over when you have played the last part of the game.',
    cardNeedsMore: 'Looking closely, and playing parts again from the map, can turn this card over.',
    cardNeedsBoth: 'Play the last part of the game and keep looking closely, and this card will turn over.',
    keepCard: 'Keep the card',
    closedCard: 'There is still a card lying face down in “My discoveries”. If you play parts again from the map and look closely, it can turn over.',
  },
};

// battery.clean, form B (W1): the Old Engine was needed less than in an earlier try. found() shows the reason of the ledger it is given, so the
// level passes this copy of the ledger, which differs only in that one sentence and is kept on the device under the same key
export const cleanLess = { ...DISCOVERIES, events: DISCOVERIES.events.map((e) => (e.id === 'battery.clean' ? { ...e, why: 'You moved the big jobs so that the jars were fuller before the evening, and the Old Engine was needed less than before.' } : e)) };

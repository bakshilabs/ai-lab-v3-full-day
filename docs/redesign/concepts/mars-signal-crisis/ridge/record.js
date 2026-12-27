// Mars Signal Crisis: the game's record on the device, under marssignal.v1 (DIRECTION.md, section 8). No name is ever asked and nothing is sent anywhere. The list of finished steps (marssignal.game.v1) belongs to the shell's gameRecord('marssignal').
//   read()  the whole record;  field(name)  one level's field, or its ready-made value when it is missing or broken;  put(name, value)  writes one level's field;  putFirst(name, key, value)  writes a key of a field only if it is not there yet (a first result is never replaced)
//   READY   the ready-made values, exactly as the briefs give them
const KEY = 'marssignal.v1';
const run = { running: true, failed: [], falseDone: [] };
export const READY = {
  sign: { colour: 'sky', shapes: ['circle', 'star', 'triangle'], sent: true },
  chase: { play: 1, read: ['garage', 'crater', 'north', 'well', 'far', 'canyon'], pins: ['crater', 'north', 'well', 'far', 'canyon'], loops: 0, flag: 'canyon', first: { flag: 'north', matched: 2 }, last: { flag: 'canyon', matched: 11 }, tries: 2 },
  rover: { pebble: { opened: ['A', 'B'], stamped: ['A'], sentAt: 5, first: { end: 'ridge' }, last: { end: 'ridge' }, tries: 1 }, tumble: { opened: ['C', 'D'], stamped: ['C'], previewed: ['marked', 'back'], plans: ['marked', 'back'], first: { end: 'back' }, last: { end: 'back' }, tries: 1 } },
  relay: { play: 1, looked: ['crater', 'canyon'], dishes: [['house', 'crater'], ['far', 'cliff']], canyonOff: true, lever: 'order', tests: 2, first: { whole: false, waited: false, missed: [], changed: ['cliff'] }, last: { whole: true, waited: false, missed: [], changed: [] }, runs: 1, mended: { testedFirst: true, tests: 2 } },
  orders: { cards: { 1: { checks: ['lamp', 'pump'], rail: 'do', first: { rail: 'do', mark: 'tick' } }, 2: { checks: ['lamp', 'log'], rail: 'dont', first: { rail: 'dont', mark: 'tick' } }, 3: { checks: ['lamp', 'wind'], rail: 'do', first: { rail: 'do', mark: 'tick' } }, 4: { checks: ['lamp', 'far'], rail: 'dont', first: { rail: 'do', mark: 'cross' } }, 5: { checks: ['lamp', 'dish'], rail: 'ask', first: { rail: 'ask', mark: 'tick' } }, 6: { checks: ['lamp', 'door'], rail: 'ask', first: { rail: 'ask', mark: 'tick' } } }, compared: true, asked: 2, falseCarried: false, tries: 2 },
  night: { night: 1, opened: ['echo', 'tonight'], cards: ['heating', 'lamps'], levers: { lamps: 'stopped', water: 'self', rovers: 'stopped', heating: 'checked', shutters: 'checked' }, moves: 0, first: { ...run, running: false, falseDone: ['rovers', 'heating', 'lamps', 'rovers', 'shutters'] }, last: { ...run }, tries: 2 },
  rule: { looked: ['line'], found: true, first: { checks: [1, 3], realPassed: 3, echoPassed: 1 }, last: { checks: [3, 4], realPassed: 4, echoPassed: 0 }, tries: 2, fixed: [3, 4], done: true },
  debrief: { seen: false, answers: [null, null, null] }, creative: { opened: false },
};
let mem = null; export const read = () => { if (mem) return mem; try { const r = JSON.parse(localStorage.getItem(KEY)); return r && typeof r === 'object' ? r : {}; } catch (e) { return {}; } };
const write = (r) => { try { localStorage.setItem(KEY, JSON.stringify(r)); } catch (e) { mem = r; } return r; };
export const field = (name) => { const v = read()[name]; return v && typeof v === 'object' ? { ...READY[name], ...v } : READY[name]; };
export const put = (name, value) => write({ ...read(), [name]: value });
export const putFirst = (name, key, value) => { const r = read(), f = r[name] || {}; return f[key] === undefined ? write({ ...r, [name]: { ...f, [key]: value } }) : r; };

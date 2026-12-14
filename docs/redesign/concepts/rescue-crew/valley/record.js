// The record of one child's day (DIRECTION.md section 8). One object in localStorage under 'rescuecrew.v1', read and written inside small
// try blocks. A level writes only its own field and replaces it when played again; it writes `first` once, at the end of its first run, and
// never replaces it. If the record or a field is missing or broken, get() gives the ready-made value from the level's brief, so every level
// still plays by itself. Discoveries are not kept here (the discovery module keeps them under 'rescuecrew.discovery.v1').
//   get(field)                the field, or its ready-made value      has(field)        true if the child's own record holds it
//   put(field, value)         replaces the field (keeps `first` if the record already has one, unless value.first is given and none was kept)
//   daybook()                 the list of { time, level, answer, about } lines   daybookSet(level, lines)   replaces that level's lines
//   colour()                  the crew's colour as hex                 reset()           forgets the whole record (Start a new game)
//   sampleRecord('sample' | 'poor' | 'none')   whole records for checking a level alone (?record=sample and so on)
import { COLOURS } from './layout.js';
import { triage, search, board, override, command, COMMAND, TRIAGE, clock } from './day.js';

export const KEY = 'rescuecrew.v1', GAME_KEY = 'rescuecrew.game.v1', DISCOVERY_KEY = 'rescuecrew.discovery.v1';
export const FIELDS = ['crew', 'triage', 'search', 'board', 'override', 'command', 'closing'];

const triageResult = (order) => { const r = triage(order); return { adeAt: clock(r.by.D.fitted), adeBy: r.by.D.helpedBy === 'kaur' ? 'neighbour' : 'crew', brookAt: clock(r.by.B.time), brookDegrees: r.by.B.degrees, mark: r.mark }; };
const boardResult = (plan) => { const h = board(plan).hour1; return { helped: Object.keys(h.done), waiting: h.waiting, peopleWaiting: h.peopleWaiting, mark: h.mark }; };
const commandResult = (answers) => { const r = command(answers); return { onTime: r.onTime, late: r.late, wrong: r.wrong.length, popAt: clock(r.pop), marks: r.marks }; };
// the fitting answers of Crisis Command written in the brief's shape: { answer, then, at }
const cmdShape = (ans) => Object.fromEntries(Object.entries(ans).map(([k, v]) => { const look = v.startsWith('look:'), fin = look ? v.slice(5) : v, sl = COMMAND.slips[k];
  return [k, { answer: look ? 'look' : fin === 'go' ? 'go' : 'change', then: look ? fin : fin === 'go' ? null : fin, at: clock(COMMAND.quarters[sl.q]) }]; }));

// the ready-made value of each field, as each brief gives it
const TICK_PLAN = { scout: 'pine', plough: 'bridge', truck: 'brook', trundle: 'pavilion', van: 'brook' };
export const READY = {
  crew: { colour: 'teal', emblem: 'lantern', looked: ['bridge', 'pond', 'bakery'] },
  triage: { rungBack: ['B', 'D', 'C'], order: ['D', 'B', 'C', 'F', 'E', 'A'], first: triageResult(TRIAGE.tally), last: triageResult(['D', 'B', 'C', 'F', 'E', 'A']), tries: 2 },
  search: { firstAnswer: 'look', footprints: true, flights: [4, 3], photographs: [4, 3], trips: [3], first: { reachedAt: '11:00', wasted: 1, mark: 'dash' }, last: { reachedAt: '10:40', wasted: 0, mark: 'tick' }, tries: 2 },
  board: { tallyAnswer: 'look', hour1: TICK_PLAN, hour2: { truck: 'farm', van: 'school', plough: null, scout: null }, first: boardResult({ plough: 'pine', van: 'pine', truck: 'bridge', trundle: 'brook', scout: 'farm' }),
    last1: boardResult(TICK_PLAN), last2: { helped: ['farm', 'school'], waiting: [], mark: 'tick' }, waitedLongest: 'farm', tries: 2 },
  override: { decisions: [{ asked: 0, answer: 'change', named: 2, at: '15:00' }, { asked: null, answer: 'go', named: null, at: '14:55' }, { asked: 0, answer: 'change', named: 1, at: '15:50' }],
    first: [{ asked: null, answer: 'go', named: null, at: '15:30' }, { asked: null, answer: 'go', named: null, at: '14:55' }, { asked: null, answer: 'go', named: null, at: '17:10' }], fitted: 3, tries: 2 },
  command: { answers: cmdShape(COMMAND.fitting), first: commandResult(Object.fromEntries(Object.keys(COMMAND.slips).map((k) => [k, 'go']))), last: commandResult(COMMAND.fitting), tries: 2 },
  closing: { stamped: false, quiz: [], done: false },
};

const load = () => { try { const v = JSON.parse(localStorage.getItem(KEY) || '{}'); return v && typeof v === 'object' && !Array.isArray(v) ? v : {}; } catch { return {}; } };
const save = (r) => { try { localStorage.setItem(KEY, JSON.stringify(r)); } catch { /* the day still plays without the record */ } };
const okField = (f, v) => v && typeof v === 'object' && (f !== 'crew' || COLOURS[v.colour]);
export const has = (f) => okField(f, load()[f]);
export const get = (f) => { const v = load()[f]; return okField(f, v) ? v : structuredClone(READY[f]); };
export function put(f, value) { if (!FIELDS.includes(f)) throw new Error('record: no field ' + f); const r = load(), old = r[f];
  if (old && old.first !== undefined && value && value.first !== undefined) value = { ...value, first: old.first };
  r[f] = value; save(r); return value; }
export const colour = () => COLOURS[get('crew').colour] || COLOURS.teal;
export const daybook = () => { const d = load().daybook; return Array.isArray(d) ? d : sampleDaybook(); };
export function daybookSet(level, lines) { const r = load(), d = Array.isArray(r.daybook) ? r.daybook : []; r.daybook = [...d.filter((x) => x.level !== level), ...lines.map((x) => ({ ...x, level }))]; save(r); return r.daybook; }
export function reset() { try { localStorage.removeItem(KEY); localStorage.removeItem(GAME_KEY); } catch { /* nothing to forget */ } }

// the day book lines of the ready-made day: `about` is the thing answered (a slip letter, a decision id or a level's own name for its slip)
function sampleDaybook() { const L = [{ time: '10:00', level: 'search', answer: 'look', about: 'scout' }, { time: '12:00', level: 'board', answer: 'look', about: 'tally' },
  { time: '14:30', level: 'override', answer: 'look', about: 'bridge' }, { time: '14:40', level: 'override', answer: 'change', about: 'bridge' }, { time: '14:45', level: 'override', answer: 'go', about: 'lane' },
  { time: '15:00', level: 'override', answer: 'look', about: 'brook' }, { time: '15:10', level: 'override', answer: 'change', about: 'brook' }];
  for (const [k, a] of Object.entries(cmdShape(COMMAND.fitting))) { L.push({ time: a.at, level: 'command', answer: a.answer, about: k }); if (a.answer === 'look') L.push({ time: clock(COMMAND.quarters[COMMAND.slips[k].q] + 15), level: 'command', answer: 'change', about: k }); }
  return L; }

// whole records for checking a level alone: the ready-made day, a day in which the child changed nothing and tried nothing twice, and none
export function sampleRecord(kind = 'sample') {
  if (kind === 'none') return {};
  if (kind === 'sample') return { ...structuredClone(READY), daybook: sampleDaybook() };
  const go = Object.fromEntries(Object.keys(COMMAND.slips).map((k) => [k, 'go'])), tallyPlan = { plough: 'pine', van: 'pine', truck: 'bridge', trundle: 'brook', scout: 'farm' };
  const s = search([{ go: true }, { fly: 4 }, { fly: 3 }, { send: true }]), o = override([{ answer: 'go' }, { answer: 'go' }, { answer: 'go' }]);
  const poor = { crew: READY.crew,
    triage: { rungBack: [], order: [...TRIAGE.tally], first: triageResult(TRIAGE.tally), last: triageResult(TRIAGE.tally), tries: 1 },
    search: { firstAnswer: 'go', footprints: false, flights: [4, 3], photographs: [], trips: s.trips.map((x) => x.mark), first: { reachedAt: clock(s.family), wasted: s.wasted, mark: s.mark }, last: { reachedAt: clock(s.family), wasted: s.wasted, mark: s.mark }, tries: 1 },
    board: { tallyAnswer: 'go', hour1: tallyPlan, hour2: { truck: 'farm', van: 'school', plough: 'pavilion', scout: null }, first: boardResult(tallyPlan), last1: boardResult(tallyPlan), last2: { helped: ['farm', 'school', 'pavilion'], waiting: [], mark: 'tick' }, waitedLongest: 'pavilion', tries: 1 },
    override: { decisions: o.decisions.map((d) => ({ asked: null, answer: 'go', named: null, at: clock(d.time) })), first: o.decisions.map((d) => ({ asked: null, answer: 'go', named: null, at: clock(d.time) })), fitted: o.ticks, tries: 1 },
    command: { answers: cmdShape(go), first: commandResult(go), last: commandResult(go), tries: 1 },
    closing: { stamped: false, quiz: [], done: false } };
  poor.daybook = [{ time: '10:00', level: 'search', answer: 'go', about: 'scout' }, { time: '12:00', level: 'board', answer: 'go', about: 'tally' }, ...['bridge', 'lane', 'brook'].map((d, i) => ({ time: ['14:30', '14:45', '15:00'][i], level: 'override', answer: 'go', about: d })),
    ...Object.entries(COMMAND.slips).map(([k, sl]) => ({ time: clock(COMMAND.quarters[sl.q]), level: 'command', answer: 'go', about: k }))];
  return poor;
}
// a page that takes ?record=sample, ?record=poor or ?record=none calls this once before it reads anything
export function useSample(kind) { if (!kind) return; try { if (kind === 'none') localStorage.removeItem(KEY); else localStorage.setItem(KEY, JSON.stringify(sampleRecord(kind))); } catch { /* no storage: the ready-made values are used */ } }

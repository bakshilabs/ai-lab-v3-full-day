// Mars Base: the game's record on the device, under marsbase.v1 (DIRECTION.md, section 8). No name is ever asked. The list of finished levels is the shell's gameRecord('marsbase').
//   read()  the whole record;  put(field, value)  writes one level's field;  putFirst(field, value)  writes it only if it is not there yet (a first result is never replaced);
//   add(field, value)  adds to a list beside it (later tries: crisisTries, nightTries);  READY and POOR  the ready-made values of the briefs;  from(name)  'sample' | 'poor' | 'none', for ?record=
const KEY = 'marsbase.v1';
export const READY = {
  mark: { stripe: 'teal', flag: 'fern' },
  hunt: { named: ['bunk-heat'], testedFirst: true, steps: 0, airPlaces: ['pillar'], airKept: 'pillar', third: false },
  pipes: { sends1: 3, failed: ['open', 'water'], round1: true, j2: 'A', j5: 'A', j6: 'A', alarm: 2, sends2: 3 },
  brains: { heat: { card: 'line', line: 19, runs: 4 }, power: { card: 'tomorrow', runs: 5, sawEasyFail: true }, pump: { card: 'pattern', runs: 1 } },
  chase: { case1: { opened: ['action', 'decision', 'brain', 'data'], changed: [], found: true }, case2: { opened: ['action', 'decision', 'brain', 'data', 'sensor', 'brain'], changed: [], first: 'sensor', line: 3 } },
  crisis: { set: 'A', response: 'trace', tried: ['trace', 'common'], repairs: [{ system: 'air', stage: 'sensor', right: true, opened: true, at: 60 }, { system: 'heat', stage: 'data', right: true, opened: true, at: 130 }, { system: 'water', stage: 'brain', right: true, opened: true, at: 200 }], seconds: 220, lowest: { air: 8, heat: 6, water: 3 }, wrong: 0, blind: 0, lost: 0, survived: true },
  night: { opened: ['heat.action', 'heat.decision', 'heat.brain', 'water.brain'], brains: 2, followed: true, sawSensor: true, sawBattery: true, marks: ['power.sensor'], wasted: 0, seconds: 95, lowest: { air: 5, heat: 5, water: 5 }, lost: 0, backup: 'tube', complete: true },
  studio: { opened: true },
};
// only the poor values that a brief gives are here; the other fields are the ready-made ones
export const POOR = { ...READY, hunt: { named: ['common-heat', 'bunk-heat'], testedFirst: false, steps: 1, airPlaces: ['vent', 'door'], airKept: 'door', third: false }, crisis: { ...READY.crisis, lost: 1, wrong: 1, lowest: { air: 5, heat: 2, water: 3 } } };
export const from = (name) => (name === 'sample' ? READY : name === 'poor' ? POOR : name === 'none' ? { mark: READY.mark } : null);
let mem = null; export const read = () => { if (mem) return mem; try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
const write = (r) => { try { localStorage.setItem(KEY, JSON.stringify(r)); } catch (e) { mem = r; } return r; };
export const put = (field, value) => write({ ...read(), [field]: value });
export const putFirst = (field, value) => { const r = read(); return r[field] === undefined ? write({ ...r, [field]: value }) : r; };
export const add = (field, value) => { const r = read(); return write({ ...r, [field]: [...(r[field] || []), value] }); };

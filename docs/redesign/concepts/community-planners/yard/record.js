// Community Planners: everything kept on the device (DIRECTION.md section 8). No name is ever asked or kept. Every read and write is inside try and catch,
// and the game works from memory when the device keeps nothing.
//   record()  the whole record;  field('place')  a level's field or its ready-made value;  save('place', value);  has('place')
//   finished()  the list of finished steps;  finish(5)  adds one;  rewards(), saveRewards({...});  dream(), saveDream(list);  replay()  starts a new attempt
export const KEYS = { game: 'planners.game.v1', record: 'planners.record.v1', discovery: 'planners.discovery.v1', quiz: 'planners.quiz.v1', rewards: 'planners.rewards.v1', dream: 'planners.dream.v1' };
export const CLEARED = ['game', 'record', 'discovery', 'quiz'];   // by "Replay Mission"; the rewards and the dream neighbourhood are never cleared
// the ready-made value of each level's field, from its brief
export const READY = {
  place: { walks: 3, asked: ['halima', 'all'], used: 'mixed', plan: { shop: 'C1', school: 'E2', doctor: 'A3', wilf: 'B2', novak: 'D1', halima: 'B3', tovi: 'D2', plain: ['C3', 'D3', 'C4'] }, spare: 0, first: { W: 2, N: 2, A: 1, H: 1, T: 2 }, kept: { W: 2, N: 2, A: 1, H: 2, T: 2 } },
  poles: { saturdays: 3, slips: [['notice'], ['notice', 'play', 'birds'], ['list', 'doors', 'play', 'birds', 'sun']], asked: 2, used: true, floors: [3, 3, 2, 0, 0, 2, 0, 0, 2], first: { list: 2, doors: 2, play: 0, birds: 0, sun: 0 }, kept: { list: 2, doors: 1, play: 2, birds: 2, sun: 2 } },
  year: { years: 2, order: ['compost', 'sun', 'bike'], stated: ['bins', 'power', 'cars'], waited: { bins: 1, cars: 3, power: 2 }, winter: { bins: 2, cars: 2, power: 2 }, touched: [], left: 1 },
  doors: { d1: { tries: ['wall', 'hedge'], asked: ['amir'], kept: 'hedge', changed: false, moods: { halima: 2 } }, d2: { tries: ['zigzag'], asked: ['wilf'], kept: 'zigzag', changed: false, moods: { tovi: 2 } }, d3: { tries: ['bench', 'rack'], asked: ['wilf'], kept: 'rack', changed: false, moods: { amir: 2 } } },
  square: { saturdays: 3, order: ['twins', 'tovi', 'amir', 'wilf', 'halima'], first: { piece: 'play', place: 1 }, places: ['play', 'bench', 'garden', 'stall'], waits: 'tovi', moods: { wilf: 2, novak: 2, amir: 2, halima: 2, tovi: 1 } },
};
// two more ready-made records, so that a level can prove its picture is made from the record (BUILDER-RULES.md, section 5, rule 6)
export const RECORDS = { one: READY,
  two: { ...READY, place: { ...READY.place, plan: { shop: 'D2', school: 'C1', doctor: 'A3', wilf: 'B2', novak: 'D1', halima: 'E2', tovi: 'C3', plain: ['D3', 'C4', 'E3'] }, spare: 0 }, poles: { ...READY.poles, floors: [2, 2, 2, 2, 0, 2, 0, 0, 2] }, year: { ...READY.year, order: ['bus', 'sun', 'compost'], touched: ['halima'], left: 0 }, doors: { d1: { ...READY.doors.d1, kept: 'crossing' }, d2: { ...READY.doors.d2, kept: 'right' }, d3: { ...READY.doors.d3, kept: 'store' } }, square: { ...READY.square, places: ['stall', 'bench', 'garden', 'bikes'], waits: 'novak' } },
  three: { ...READY, place: { ...READY.place, plan: { shop: 'B4', school: 'D4', doctor: 'E4', wilf: 'A4', novak: 'C4', halima: 'E3', tovi: 'A3', plain: ['B3', 'C3', 'D3'] }, spare: 2 }, poles: { ...READY.poles, floors: [4, 4, 4, 4, 4, 4, 4, 4, 4] }, year: { ...READY.year, order: ['wind', 'bike', 'compost'], touched: ['marta'], left: 0 }, doors: { d1: { ...READY.doors.d1, kept: 'wall' }, d2: { ...READY.doors.d2, kept: 'left' }, d3: { ...READY.doors.d3, kept: 'window' } }, square: { ...READY.square, places: ['play', 'garden', null, 'bikes'], waits: 'amir' } } };
const MEM = {}, read = (k) => { try { const s = localStorage.getItem(KEYS[k]); if (s) return JSON.parse(s); } catch (e) { /* from memory */ } return MEM[k]; }, write = (k, v) => { MEM[k] = v; try { localStorage.setItem(KEYS[k], JSON.stringify(v)); } catch (e) { /* kept in memory */ } return v; };
const copy = (v) => JSON.parse(JSON.stringify(v)), obj = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});
export const record = () => obj(read('record')), has = (f) => record()[f] !== undefined, field = (f) => copy(record()[f] !== undefined ? record()[f] : READY[f]), save = (f, v) => write('record', { ...record(), [f]: v });
export const finished = () => { const v = read('game'); return Array.isArray(v) ? v : []; }, finish = (n) => { const l = finished(); if (!l.includes(n)) write('game', [...l, n].sort((a, b) => a - b)); };
export const quiz = () => obj(read('quiz')), saveQuiz = (v) => write('quiz', v), rewards = () => ({ done: false, stamp: false, shown: false, postcard: null, ...obj(read('rewards')) });
export const saveRewards = (v) => { const r = rewards(); return write('rewards', { ...r, ...v, done: r.done || !!v.done, stamp: r.stamp || !!v.stamp }); };   // what was earned is never taken away
export const dream = () => read('dream') || null, saveDream = (v) => write('dream', v);
export function replay() { for (const k of CLEARED) { delete MEM[k]; try { localStorage.removeItem(KEYS[k]); } catch (e) { /* memory only */ } } }

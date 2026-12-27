// node done-agree.mjs: catalogue.js and the start page's copy of the same tests (games/ecotown/game/js/series.js) must say the same about "finished" and "started" for every mission.
// It runs twenty sample records through both (PART-2-SHARED-PLAN.md, sections 8.1 and 10, decision 25). Twelve records are read by the start page today. Eight hold `once: true` in the rewards of an
// older game, which the start page reads only after builder G's change to series.js and hub.js: until then a difference in those is printed as waiting. With --strict nothing may wait.
import { storage } from './fake-device.mjs';
import { MISSIONS, finished, started } from './catalogue.js';
const S = await import('../../../../games/ecotown/game/js/series.js'), STRICT = process.argv.includes('--strict');
const PAGE = { eco: 'town', plan: 'planners', roads: 'roads', sky: 'drone', robot: 'robots', wild: 'film', power: 'power', fest: 'festival', inv: 'inventions', surp: 'surprise', port: 'port', resc: 'rescue', rock: 'rocket', station: 'station', mland: 'mland', mbase: 'mbase', mfarm: 'mfarm', signal: 'signal', mayor: 'mayor' };
const all = (f) => Object.fromEntries(MISSIONS.map((m) => [m.list, f(m)])), mars = MISSIONS.filter((m) => m.chapter === 3), older = MISSIONS.filter((m) => m.chapter !== 3), once = (list, v = { once: true }) => Object.fromEntries(list.map((m) => [`${m.prefix}.rewards.v1`, v]));
const list = (n) => (m) => (m.id === 'roads' ? n : ['wild', 'power', 'inv', 'port', 'rock'].includes(m.id) || m.chapter === 3 ? { done: Array.from({ length: n }, (_, i) => i), ...(m.chapter === 3 ? { complete: n > 6 } : {}) } : Array.from({ length: n }, (_, i) => i));
const only = (id, v) => ({ [MISSIONS.find((m) => m.id === id).list]: v });
const SAMPLES = [
  ['nothing kept', {}], ['one step of each', all(list(1))], ['five steps of each', all(list(5))], ['six steps of each', all(list(6))], ['seven steps of each', all(list(7))], ['eight steps of each', all(list(8))],
  ['empty lists', all((m) => (m.id === 'roads' ? 0 : list(0)(m)))], ['the last level only', all((m) => (m.id === 'roads' ? 7 : list(0)(m).done ? { done: [6], complete: false } : [6]))],
  ['names among the numbers, repeats and numbers out of range', { ...only('fest', ['opening', 0, 6]), ...only('resc', ['opening']), ...only('eco', [0, 0, 1, 2, 3, 4, 9, -1]), ...only('surp', { done: [6] }), ...only('sky', { done: [6] }), ...only('wild', { done: [0, 1, 2, 3, 4, 5, 6] }) }],
  ['words, numbers and nothing in place of records', { ...all(() => 'x'), ...only('roads', '7'), ...only('eco', 6), ...only('power', null), ...only('mbase', { complete: 'true', done: 'all' }) }], ['broken records', '{broken'],
  ['a replay of every Mars mission', { ...all((m) => ({ done: [], complete: false, attempt: 2 })), ...once(mars, { attempt: 1, stamp: true, once: true }) }],
  ['a replay of Eco Town', once(older.filter((m) => m.id === 'eco'))], ['a replay of City Streets, begun', { ...only('roads', 2), ...once(older.filter((m) => m.id === 'roads')) }], ['Community Planners by its own word', { ...only('plan', [0, 1, 2, 3, 4, 5]), 'planners.rewards.v1': { done: true, stamp: false } }],
  ['a replay of chapter 1', once(older.filter((m) => m.chapter === 1))], ['a replay of chapter 2', once(older.filter((m) => m.chapter === 2))], ['a replay of every mission, one step in', { ...all(list(1)), ...once(MISSIONS) }], ['once with every list full', { ...all(list(8)), ...once(MISSIONS) }], ['once that is not true', { ...all(list(2)), ...once(MISSIONS, { once: 'yes', done: 1 }) }],
];
let bad = 0, waits = 0;
for (const [what, data] of SAMPLES) { const map = new Map(typeof data === 'string' ? MISSIONS.map((m) => [m.list, data]) : Object.entries(data).map(([k, v]) => [k, JSON.stringify(v)])); globalThis.localStorage = storage(map); const get = (k) => map.get(k) ?? null;
  // the start page: hub.js counts Eco Town's levels itself and hands them to progress() with the two lists
  let levels = 0; try { const d = JSON.parse(get('eco-town-game-1') || '[]'); levels = Array.isArray(d) ? new Set(d.filter((i) => Number.isInteger(i) && i >= 0 && i < 6)).size : 0; } catch { /* nothing remembered */ }
  if (S.GAME_REWARDS.town) try { if (JSON.parse(get(S.GAME_REWARDS.town) || 'null')?.once === true) levels = 6; } catch { /* nothing remembered */ }   // as hub.js must do once GAME_REWARDS names Eco Town's rewards
  const P = S.progress(null, true, levels, S.gamesDone(get), S.gamesStarted(get));
  for (const m of MISSIONS) { const mine = finished(m.id) ? 'done' : started(m.id) ? 'started' : 'new', page = P[PAGE[m.id]]; if (mine === page) continue;
    const rewards = JSON.parse(get(`${m.prefix}.rewards.v1`) || 'null'), waiting = !STRICT && m.chapter !== 3 && (rewards?.once === true || rewards?.done === true) && !S.GAME_REWARDS[PAGE[m.id]];
    if (waiting) waits++; else { bad++; console.log(`FAIL ${what}: ${m.id} is "${mine}" in catalogue.js and "${page}" on the start page`); } } }
console.log(`${SAMPLES.length} records, ${MISSIONS.length} missions: ${bad} disagreements${waits ? `, and ${waits} that wait for the start page to read \`once\` for the older games (builder G)` : ''}`); console.log(bad ? 'done-agree FAILS' : 'done-agree passes'); process.exit(bad ? 1 : 0);

// node record-check.mjs: attempts, completion, the stamp, a replay and the Explorer badge, for every one of the nineteen missions (PART-2-SHARED-PLAN.md, section 8.2, builder A).
import assert from 'node:assert/strict'; import { mem, J, set } from './fake-device.mjs';
const { mission, explorerEarned, gameRecord, stampEarned, newAttempt, runKey } = await import('./record.js'), { MISSIONS, finished, started } = await import('./catalogue.js');
let n = 0; const ok = (v, what) => { assert.ok(v, what); n++; }, same = (a, b, what) => { assert.deepEqual(a, b, what); n++; };
const ledger = (m) => ({ game: m.id, key: `${m.prefix}.discovery.v1`, card: { title: '', text: '' }, events: [['a', 40], ['b', 34], ['c', 1], ['d', 25]].map(([id, points]) => ({ id, level: 1, points, kind: 'notice', why: 'x', clue: 'x' })) });
const find = (D, ...ids) => set(D.key, { v: 1, got: Object.fromEntries(ids.map((i) => [i, 1])) });
const LISTS = { eco: [0, 1, 2, 3, 4, 5], plan: [0, 1, 2, 3, 4, 5, 6, 7], roads: 7, sky: [0, 6], robot: [0, 6], wild: { done: [0, 1, 2, 3, 4, 5, 6, 7] }, power: { done: [0, 6] } };

same(MISSIONS.length, 19); same(MISSIONS.filter((m) => m.n !== null).map((m) => m.n), Array.from({ length: 18 }, (_, i) => i + 1)); same(new Set(MISSIONS.map((m) => m.prefix)).size, 19);
for (const m of MISSIONS) { const M = mission(m.id), D = ledger(m), R = `${m.prefix}.rewards.v1`, own = `${m.prefix}.attempt.v1`, quiz = `${m.prefix}.quiz.v1`, about = (s) => `${m.id}: ${s}`;
  mem.clear(); ok(M.attempt() === 1 && !M.isComplete() && !M.everComplete() && !M.stamped() && !M.shown() && !M.briefed() && M.stage() === null, about('a device with nothing on it')); same(mem.size, 0, about('reading writes nothing'));
  // 74 gives no stamp, and nothing found afterwards changes that; 75 gives one
  find(D, 'a', 'b'); same(M.complete(D), false, about('74 gives no stamp')); ok(M.isComplete() && M.everComplete() && J(R).once === true && J(R).stamp === false, about('a completion writes complete and once'));
  ok((m.attempt === 'game' ? J(`${m.prefix}.game.v1`) : J(own)).complete === true, about('complete is in the attempt')); ok(finished(m.id), about('the maps read it as finished')); find(D, 'a', 'b', 'c'); same(M.complete(D), false, about('the answer stays the same for the attempt')); ok(!M.shown(), about('nothing has been shown yet'));
  mem.clear(); find(D, 'a', 'b', 'c'); same(M.complete(D), true, about('75 gives the stamp')); find(D); same(M.complete(D), true, about('and it stays'));
  // the ending: stages, the briefing and the reveal
  M.setBriefed(); M.setStage('debrief'); M.setShown('a-badge'); ok(M.briefed() && M.stage() === 'debrief' && M.shown() && J(R).badge === 'a-badge' && J(R).postcard === true, about('briefed, stage and shown are kept')); assert.throws(() => M.setStage('lunch')); ok(M.isComplete(), about('they do not disturb the completion'));
  // a replay
  const keep = { 'mars.marks.v1': { mbase: { colour: '#2f7fc4' } }, 'explorer.v1': { startHere: 'done' }, [m.creative]: { blocks: [1, 2] }, [`${m.prefix}.studio.v1`]: { s: 1 }, [`${m.prefix}.creative.v1`]: { blocks: [3] } }; for (const k in keep) set(k, keep[k]);
  set(m.list, m.attempt === 'game' ? { ...J(m.list), done: [0, 6] } : LISTS[m.id] || [0, 6]); set(`${m.prefix}.v1`, J(`${m.prefix}.v1`) || { x: 1 }); set(quiz, { q: 1 }); find(D, 'a'); const other = m.prefix === 'marsfarm' ? 'skyroutes' : 'marsfarm';
  for (const k of [`${m.prefix}:x.told`, `${m.prefix}.x.told`, `${other}:x.told`, `${other}.x.told`]) mem.set(`instruct:seen:${k}`, '1'); const R1 = J(R);
  same(M.replay({ D, keys: [quiz, R, m.creative, 'explorer.v1'] }), 2, about('a replay is attempt 2')); same(J(R), R1, about('the rewards are untouched')); for (const k in keep) same(J(k), keep[k], about(`${k} is kept, even when it is listed`));
  ok(!mem.has(quiz) && !mem.has(`${m.prefix}.v1`) && !mem.has(D.key), about('the record, the quiz and the ledger are cleared')); ok(m.attempt === 'game' ? J(m.list).done.length === 0 : !mem.has(m.list), about('the finished steps are cleared'));
  ok(!mem.has(`instruct:seen:${m.prefix}:x.told`) && !mem.has(`instruct:seen:${m.prefix}.x.told`) && mem.has(`instruct:seen:${other}:x.told`) && mem.has(`instruct:seen:${other}.x.told`), about('only its own instruction marks go'));
  ok(M.attempt() === 2 && !M.isComplete() && M.everComplete() && M.stamped() && M.shown() && !M.briefed() && M.stage() === null, about('a new attempt, and nothing earned is lost')); ok(finished(m.id) && !started(m.id), about('it stays finished on the maps'));
  find(D, 'b'); same(M.complete(D), true, about('a replay that finds less keeps the stamp')); same(J(R).attempt, 2);
  // a replay part-way through a mission that was never completed gives nothing; one of a mission finished before there were rewards keeps it finished
  mem.clear(); M.replay({ D }); ok(M.attempt() === 2 && !M.everComplete() && !mem.has(R), about('starting over gives nothing'));
  mem.clear(); set(m.list, m.attempt === 'game' ? { done: [0, 6], complete: true } : LISTS[m.id] || [0, 6]); ok(M.everComplete() && !M.stamped(), about('finished before there were rewards')); M.replay({ D }); ok(M.everComplete() && J(R).once === true, about('and still finished in a replay'));
  mem.clear(); mem.set(R, '[]'); mem.set(own, '{broken'); mem.set(m.list, '"x"'); ok(M.attempt() === 1 && !M.everComplete() && !finished(m.id) && !started(m.id), about('broken records count as nothing')); }

// Community Planners keeps its rewards in its own shape
mem.clear(); set('planners.rewards.v1', { done: true, stamp: true, shown: 'stamp', postcard: { place: 1 } }); { const M = mission('plan'); ok(M.everComplete() && M.stamped() && M.shown()); M.complete(ledger(MISSIONS[1])); same(J('planners.rewards.v1').postcard, { place: 1 }); same(J('planners.rewards.v1').shown, 'stamp'); same(J('planners.rewards.v1').done, true); }
// the Mars games' older calls and mission(id) keep one record, in the shape it always had
mem.clear(); { const g = gameRecord('marsbase'), D = ledger(MISSIONS.find((m) => m.id === 'mbase')), M = mission('mbase'); g.finish(6); g.finish(0); same(J('marsbase.game.v1'), { done: [0, 6], complete: false, attempt: 1 }); M.setBriefed(); g.finish(1); ok(M.briefed()); find(D, 'a', 'b', 'c'); g.complete(); same(stampEarned('marsbase', D), true); same(M.complete(D), true); same(newAttempt('marsbase', D), 2); same(M.attempt(), 2); same(J('marsbase.game.v1'), { done: [], complete: false, attempt: 2 }); same(runKey('marsbase', 'x'), 'marsbase:x'); }
// the Explorer badge: the eighteen numbered missions in three orders, with and without Community Planners
const numbered = MISSIONS.filter((m) => m.n !== null), orders = [numbered, [...numbered].reverse(), numbered.map((_, i) => numbered[(i * 7) % 18])];
for (const order of orders) for (const withPlan of [false, true]) { mem.clear(); if (withPlan) mission('plan').complete(ledger(MISSIONS[1])); order.forEach((m, i) => { ok(!explorerEarned(), `not at ${i}`); mission(m.id).complete(ledger(m)); }); ok(explorerEarned(), 'at eighteen'); mission(order[3].id).replay({ D: ledger(order[3]) }); ok(explorerEarned(), 'and in a replay'); }
assert.throws(() => mission('start')); assert.throws(() => mission('nobody'));
// a device that keeps nothing still works for the page's life
globalThis.localStorage = { getItem() { throw new Error('off'); }, setItem() { throw new Error('off'); }, removeItem() { throw new Error('off'); }, key() { throw new Error('off'); }, get length() { throw new Error('off'); } };
{ const M = mission('robot'), D = ledger(MISSIONS[4]); same(M.complete(D), false); ok(M.isComplete() && M.everComplete()); same(M.replay({ D }), 2); ok(M.everComplete() && !M.isComplete()); }
console.log(`record-check passes: ${n} things proved for ${MISSIONS.length} missions`);

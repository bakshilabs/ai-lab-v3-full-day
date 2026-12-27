// node state3-check.mjs: worldState3() for each of the six ids with nothing finished, with everything finished and with ?worlddone= (AGREEMENT.md, section 4.8, item 1).
import assert from 'node:assert/strict';
const mem = new Map(); globalThis.localStorage = { getItem: (k) => mem.get(k) ?? null }; globalThis.location = { search: '' };
const { worldState3, ORDER3, EVERY, chapterOf3, chapter3Reached } = await import('./state3.js'); const { ALL, worldState, ORDER2 } = await import('../state.js');
assert.equal(EVERY.length, 19); assert.deepEqual([chapterOf3('eco'), chapterOf3('rock'), chapterOf3('mayor'), chapterOf3('x')], [1, 2, 3, null]);
const KEYS = ['spacestation', 'marslanding', 'marsbase', 'marsfarm', 'marssignal', 'marsmayor'];
const each = (want, label) => { for (const [i, id] of ORDER3.entries()) { const s = worldState3(id); assert.deepEqual(s.done, [...ALL, ...want(i)], `${label} ${id}`); assert.equal(s.here, id); assert.equal(s.next, id); assert.equal(s.chapter, 3); assert.ok(!s.done.includes(id)); assert.ok(!s.started.includes(id)); assert.deepEqual(s.towns, ORDER3); assert.deepEqual(s.order, EVERY); } };
each((i) => ORDER3.slice(0, i), 'nothing finished'); assert.equal(worldState3().next, 'station'); assert.deepEqual(worldState3().done, ALL); assert.equal(chapter3Reached(), false);
mem.set('spacestation.game.v1', JSON.stringify({ done: [0, 1], complete: false })); assert.deepEqual(worldState3().started, ['station']); assert.equal(chapter3Reached(), true); assert.deepEqual(worldState3('station').started, []);
for (const k of KEYS) mem.set(`${k}.game.v1`, JSON.stringify({ done: [0, 1, 2, 3, 4, 5, 6], complete: true }));
each((i) => ORDER3.filter((_, j) => j !== i), 'everything finished'); assert.equal(worldState3().next, null); assert.deepEqual(worldState3().done, EVERY);
// the map screen after each game (?from=<id>), with only that game's record on this laptop: the next game is the one after it, and an unfinished game is itself next
{ const kept = new Map(mem); for (const [i, id] of ORDER3.entries()) { mem.clear(); mem.set(`${KEYS[i]}.game.v1`, JSON.stringify({ done: [0, 6], complete: true })); let s = worldState3(null, { from: id }); assert.deepEqual(s.done, [...ALL, ...ORDER3.slice(0, i + 1)]); assert.equal(s.next, ORDER3[i + 1] || null);
  mem.set(`${KEYS[i]}.game.v1`, JSON.stringify({ done: [0], complete: false })); s = worldState3(null, { from: id }); assert.equal(s.next, id); assert.deepEqual(s.started, [id]); } mem.clear(); for (const [a, b] of kept) mem.set(a, b); }
// a game that was completed once and is being played again stays finished, and "next" does not go back to it (../../mars-chapter/chapter-play/REPAIR-PLAN.md, point 2)
{ const kept = new Map(mem); mem.clear(); for (const k of KEYS.slice(0, 2)) mem.set(`${k}.game.v1`, JSON.stringify({ done: [0, 6], complete: true })); mem.set('marsbase.game.v1', JSON.stringify({ done: [], complete: false, attempt: 2 })); mem.set('marsbase.rewards.v1', JSON.stringify({ once: true })); let s = worldState3(); assert.ok(s.done.includes('mbase')); assert.equal(s.next, 'mfarm');
  mem.set('marsbase.game.v1', JSON.stringify({ done: [0, 1], complete: false, attempt: 2 })); s = worldState3(); assert.ok(s.done.includes('mbase')); assert.ok(!s.started.includes('mbase')); assert.equal(chapter3Reached(), true); mem.clear(); for (const [a, b] of kept) mem.set(a, b); }
location.search = '?worlddone=station,mfarm&worldstarted=mbase'; assert.deepEqual(worldState3().done, [...ALL, 'station', 'mfarm']); assert.equal(worldState3().next, 'mland'); assert.deepEqual(worldState3().started, ['mbase']);
each((i) => ORDER3.filter((id, j) => j < i || (j !== i && ['station', 'mfarm'].includes(id))), '?worlddone=');
location.search = ''; mem.set('marsbase.game.v1', '{broken'); assert.ok(!worldState3().done.includes('mbase'));
globalThis.localStorage = { getItem() { throw new Error('off'); } }; assert.deepEqual(worldState3().done, ALL);
assert.deepEqual(worldState('fest').done, ['eco', 'plan', 'roads', 'sky', 'robot', 'wild', 'power']); assert.equal(worldState('robot').chapter, 1); assert.equal(ORDER2.length, 6);
console.log('state3.js passes: 6 ids with nothing finished, with everything finished, with ?worlddone=, in a replay, with a broken record and with the memory off');

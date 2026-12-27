// node player-check.mjs: two learners in one browser each get their own records back (PART-2-SHARED-PLAN.md, sections 7.4 and 8.2, builder A).
import assert from 'node:assert/strict'; import { storage } from './fake-device.mjs';
const { swap, look, PLAYER, BOX, playerReady } = await import('./player.js'); assert.equal(await playerReady, 'none');
const map = new Map(), store = storage(map), all = () => Object.fromEntries(map), put = (o) => { for (const k in o) store.setItem(k, o[k]); };
const KEPT = { 'ecotown.save.v3': '{"cells":[]}', 'ecotown.welcome': '1', 'eco-town-music': 'off' }, ANA = { 'eco-town-game-1': '[0,1]', 'marsbase.game.v1': '{"done":[0],"complete":false,"attempt":1}', 'instruct:seen:festival.x': '1', 'explorer.v1': '{"startHere":"done"}' }, BEN = { 'eco-town-game-1': '[0]', 'planners.dream.v1': '{"b":2}' };
let loads = 0, asked = 0; const visit = (learner, o = {}) => look({ host: 'ecotown-future.deltaops.workers.dev', store, reload: () => { loads++; }, ask: async () => { asked++; return learner ? { ok: true, learner, badge: 'x' } : null; }, ...o });
put(KEPT); put(ANA);
assert.equal(await visit('ana'), 'first'); assert.deepEqual(all(), { ...KEPT, ...ANA, [PLAYER]: 'ana' }); assert.equal(loads, 0);          // the first learner keeps what is there
assert.equal(await visit('ana'), 'same'); assert.equal(loads, 0);
assert.equal(await visit('ben'), 'swapped'); assert.equal(loads, 1); assert.deepEqual(all(), { ...KEPT, [PLAYER]: 'ben', [BOX + 'ana']: JSON.stringify(ANA) });   // Ben starts with nothing; the kept families never move
const at = JSON.stringify(all()); assert.equal(await visit('ben'), 'same'); assert.equal(loads, 1); assert.equal(JSON.stringify(all()), at);  // the page that loads again changes nothing
put(BEN); assert.equal(await visit('ana'), 'swapped'); assert.deepEqual(all(), { ...KEPT, ...ANA, [PLAYER]: 'ana', [BOX + 'ben']: JSON.stringify(BEN) });
assert.equal(await visit('ben'), 'swapped'); assert.deepEqual(all(), { ...KEPT, ...BEN, [PLAYER]: 'ben', [BOX + 'ana']: JSON.stringify(ANA) });
assert.equal(await visit('cy'), 'swapped'); assert.deepEqual(Object.keys(all()).sort(), [...Object.keys(KEPT), PLAYER, BOX + 'ana', BOX + 'ben'].sort()); assert.equal(loads, 4);
// no answer, no learner, or no server: nothing happens
const still = JSON.stringify(all()), before = asked; for (const o of [{ ask: async () => { throw new Error('404'); } }, { ask: async () => null }, { ask: async () => ({ ok: false }) }]) assert.equal(await visit('ben', o), 'none');
for (const host of ['bakshilabs.github.io', 'localhost', '127.0.0.1', '']) assert.equal(await visit('ben', { host }), 'none'); assert.equal(asked, before); assert.equal(JSON.stringify(all()), still); assert.equal(loads, 4);
// a device with no room, at every limit from nothing to spare to plenty: either the whole change or none of it
{ const big = new Map([[PLAYER, 'ana'], ['a.v1', 'x'.repeat(300)], ['b.v1', '"q"'.repeat(60)], ['ecotown.s', 'y'], [BOX + 'ben', JSON.stringify({ 'a.v1': 'z'.repeat(200), 'c.v1': 'w'.repeat(100) })]]), size = [...big.values()].reduce((s, v) => s + v.length, 0); let failed = 0, done = 0;
  for (let limit = size; limit < size + 200; limit++) { const m = new Map(big), how = swap(storage(m, limit), 'ben'); if (how === 'failed') { failed++; assert.deepEqual(Object.fromEntries([...m].sort()), Object.fromEntries([...big].sort())); } else { done++; assert.equal(how, 'swapped'); assert.equal(m.get('a.v1'), 'z'.repeat(200)); assert.equal(m.get('ecotown.s'), 'y'); assert.ok(m.has(BOX + 'ana') && !m.has('b.v1')); } } assert.ok(failed > 0 && done > 0); }
{ const m = new Map([[PLAYER, 'ana'], ['a.v1', '1'], [BOX + 'ben', '{broken']]); assert.equal(swap(storage(m), 'ben'), 'swapped'); assert.deepEqual([...m.keys()].sort(), [BOX + 'ana', PLAYER].sort()); }
assert.equal(swap({ get length() { throw new Error('off'); } }, 'ben'), 'failed');
console.log('player-check passes: two learners and a third keep their own records, a reload changes nothing, the kept families never move, and without a learner nothing happens');

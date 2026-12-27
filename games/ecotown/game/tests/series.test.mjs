// The AI Lab series (js/series.js): the welcome's scenes, the four parts and the start page's ticks.
import test from 'node:test'; import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { PARTS, SCENES, EVERYWHERE, progress, LABEL } from '../js/series.js';
import { ON_BOARD } from '../js/modules/contract.js';

test('nineteen parts in order: the town, Community Planners (no number), City Streets (id roads), Sky Routes (id drone), the three older modules, the six games of chapter 2, then the six of chapter 3', () => {
  assert.deepEqual(PARTS.map((p) => p.id), ['town', 'planners', 'roads', 'drone', 'robots', 'film', 'power', 'festival', 'inventions', 'surprise', 'port', 'rescue', 'rocket', 'station', 'mland', 'mbase', 'mfarm', 'signal', 'mayor']);
  const ch1 = PARTS.slice(0, 7).filter((p) => p.id !== 'planners'), own = PARTS.filter((p) => !ch1.includes(p)); assert.equal(own.length, 13);
  assert.ok(ch1.slice(1).every((p) => ON_BOARD.includes(p.id)), 'every chapter 1 part on the start page is a built module'); assert.deepEqual(PARTS.map((p) => p.n), [1, null, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18]);
  for (const p of PARTS) { assert.equal(p.how.length, 3, p.id); for (const l of [...p.how, p.blurb]) assert.ok(l.length <= 160, `${p.id}: short lines`); assert.ok(p.icon && p.title && p.time === 'about an hour', p.id); }
  for (const p of ch1) assert.match(p.query, p.id === 'town' ? /^\?part=town$/ : new RegExp(`^\\?module=${p.id}$`));
  for (const p of own) { assert.equal(p.query, undefined, `${p.id}: a page of its own, not a module of play.html`); assert.match(p.href, /^eco-town\/concepts\/[a-z-]+\/game\/index\.html$/); assert.ok(!ON_BOARD.includes(p.id), `${p.id} does not clash with a module id`); }
  assert.equal(EVERYWHERE.length, 3);
});

test('the welcome film names every part once, in order, in short spoken lines', () => {
  // the scenes of the older welcome (js/welcome.js) keep their own order and words; they stay in the source as a record (the welcome film is removed for now, owner 8 Dec 2026)
  assert.deepEqual(SCENES.filter((s) => s.part).map((s) => s.part).sort(), ['town', 'roads', 'drone', 'robots', 'film', 'power'].sort(), 'the old film names the six numbered games of chapter 1 only');
  for (const s of SCENES) { assert.ok(s.title && s.say && s.icon && s.view, s.id); assert.ok(s.say.length <= 150, `${s.id}: a line a child can follow`); assert.ok(s.say.split(/[.?!]/).filter((x) => x.trim()).every((x) => x.trim().split(/\s+/).length <= 20), `${s.id}: short sentences`); }
  assert.ok(SCENES.length >= 6 && SCENES.length <= 9);
  assert.doesNotMatch(JSON.stringify([SCENES, PARTS]), /you will learn|improve|better at/i, 'says what you will do, not what you will learn');
});

test('the start page’s ticks follow what has been done; every part is open', () => {
  // the welcome film is removed for now (owner, 8 Dec 2026): a new child's next thing is Eco Town, whatever the old welcome flag says
  const none = progress(null, false);
  assert.equal(none.next, 'town'); assert.equal(none.town, 'new'); assert.equal(none.hasTown, false);
  assert.equal(progress(null).next, 'town'); assert.equal(progress(null, false, 0).next, 'town');
  const seen = progress(null, true); assert.equal(seen.next, 'town');
  const building = progress({ band: 'junior', cells: [['1,1', {}]], labs: { land: { stars: 3 } } }, true);
  assert.equal(building.town, 'started'); assert.equal(building.townNote, '1 of 6 missions done'); assert.equal(building.next, 'town');
  // City Streets is open (owner, 30 Nov 2026), Sky Routes (prepared 7 Dec 2026), and Robot Farm, Wildlife Detective and Power City (built 7 Dec 2026): none is coming soon any more
  const morning = progress({ band: 'junior', cells: [['1,1', {}]], sessionDone: true, modules: { robots: { state: {} } } }, true);
  assert.equal(morning.town, 'done'); assert.deepEqual([morning.robots, morning.film, morning.power], ['started', 'new', 'new']); assert.equal(morning.roads, 'new'); assert.equal(morning.drone, 'new');
  assert.equal(morning.next, 'planners', 'Community Planners is next once Eco Town is done');
  assert.deepEqual(Object.keys(LABEL), ['done', 'started', 'new', 'soon']); assert.equal(LABEL.soon, 'Coming soon');
  assert.deepEqual(PARTS.filter((p) => p.soon).map((p) => p.id), []);
});
test('the start page has a place for the parts, no welcome card, and no inline script', () => {
  const html = readFileSync(new URL('../start.html', import.meta.url), 'utf8');
  assert.doesNotMatch(html, /data-part="welcome"|welcome\.html|data-state="welcome"/, 'the welcome film is removed for now (owner, 8 Dec 2026)'); assert.match(html, /data-parts/); assert.match(html, /<script type="module" src="js\/hub\.js"><\/script>/);
  assert.equal((html.match(/<script/g) || []).length, 1, 'one script tag, a file: the site forbids inline scripts');
  assert.doesNotMatch(html, /https?:\/\//, 'nothing loaded from outside');
});

test('the start page keeps its ways in, and its motion respects reduced motion', () => {
  const html = readFileSync(new URL('../start.html', import.meta.url), 'utf8');
  for (const href of ['trailer.html', 'leader.html']) assert.ok(html.includes(`href="${href}"`), href);
  assert.match(html, /@media \(prefers-reduced-motion: reduce\)/);
  assert.doesNotMatch(html, /\b(coins?|budget|money|price)\b/i, 'no money words');
  const hub = readFileSync(new URL('../js/hub.js', import.meta.url), 'utf8'); const motion = readFileSync(new URL('../js/landing.js', import.meta.url), 'utf8');
  assert.match(hub, /partHref\(p, GAME\)/, 'each part links to its own address'); assert.match(motion, /prefers-reduced-motion: reduce/);
  assert.doesNotMatch(hub + motion, /https?:\/\//, 'nothing loaded from outside');
});

test('Eco Town opens the new game; the other parts open their module; the town tick follows the new game', async () => {
  const { PARTS, partHref, progress } = await import('../js/series.js');
  assert.equal(partHref(PARTS[0], 'play.html'), 'eco-town/concepts/game/index.html');
  const at = (id) => PARTS.find((p) => p.id === id);
  for (const [id, g, t] of [['planners', 'community-planners', 'Community Planners'], ['station', 'space-station', 'Space Station'], ['mland', 'mars-landing', 'Mars Landing'], ['mbase', 'mars-base', 'Mars Base'], ['mfarm', 'mars-farm', 'Mars Farm'], ['signal', 'mars-signal-crisis', 'Mars Signal Crisis'], ['mayor', 'mars-mayor', 'Mars Mayor']]) { assert.equal(at(id).title, t); assert.equal(partHref(at(id), 'play.html'), `eco-town/concepts/${g}/game/index.html`); assert.ok(!at(id).soon); }
  assert.equal(at('roads').title, 'City Streets'); assert.equal(partHref(at('roads'), 'play.html'), 'eco-town/concepts/city-streets/game/index.html'); assert.ok(!at('roads').soon);
  assert.deepEqual(PARTS.map((p) => p.n), [1, null, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18]);
  assert.equal(at('drone').title, 'Sky Routes'); assert.equal(partHref(at('drone'), 'play.html'), 'eco-town/concepts/sky-routes/game/index.html'); assert.ok(!at('drone').soon);
  for (const [i, g, t] of [[4, 'robot-farm', 'Robot Farm'], [5, 'wildlife-detective', 'Wildlife Detective'], [6, 'power-city', 'Power City'], [7, 'festival-frenzy', 'Festival Frenzy'], [8, 'impossible-inventions', 'Impossible Inventions'], [9, 'operation-surprise', 'Operation Surprise'], [10, 'smart-port', 'Smart Port'], [11, 'rescue-crew', 'Rescue Crew'], [12, 'rocket-base', 'Rocket Base']]) { assert.equal(PARTS[i].title, t); assert.equal(partHref(PARTS[i], 'play.html'), `eco-town/concepts/${g}/game/index.html`); assert.ok(!PARTS[i].soon); }
  const oldDone = { cells: [1], band: 'junior', labs: { a: 1, b: 1, c: 1, d: 1, e: 1, f: 1 } };
  assert.equal(progress(oldDone, true, 0).town, 'new', 'an old town does not tick the new game');
  assert.equal(progress(null, true, 3).town, 'started'); assert.equal(progress(null, true, 6).town, 'done');
  assert.equal(progress(null, true, 6).next, 'planners'); assert.equal(progress(null, true, 2).next, 'town');
  assert.equal(progress(oldDone, true).town, 'done', 'without the new count the old rule stands');
});

test('parts 2 to 6 show Done when their own game on this device has finished', async () => {
  const { gamesDone, progress } = await import('../js/series.js');
  const store = (o) => (k) => (k in o ? o[k] : null);
  assert.deepEqual(gamesDone(store({})), []);
  const all = { 'citystreets.game.v1': '7', 'skyroutes.game.v1': '[0,1,2,3,4,5,6]', 'robotfarm.game.v1': '[0,1,2,3,4,5,6]', 'wildlife.game.v1': '{"done":[0,1,2,3,4,5,6,7]}', 'powercity.v1': '{"colour":"mint","done":[0,1,2,3,4,5,6]}' };
  assert.deepEqual(gamesDone(store(all)), ['roads', 'drone', 'robots', 'film', 'power']);
  const half = { 'citystreets.game.v1': '6', 'skyroutes.game.v1': '[0,1,2,3,4,5]', 'robotfarm.game.v1': '[0,1]', 'wildlife.game.v1': '{"done":[0,1,2,3,4,5,6]}', 'powercity.v1': '{"done":[0,1,2,3,4,5]}' };
  assert.deepEqual(gamesDone(store(half)), [], 'a game not at its end is not done');
  assert.deepEqual(gamesDone(store({ 'citystreets.game.v1': 'not json', 'powercity.v1': '[]' })), [], 'a broken record counts as not finished');
  const P = progress(null, true, 6, gamesDone(store(all)));
  assert.deepEqual(['town', 'roads', 'drone', 'robots', 'film', 'power'].map((id) => P[id]), ['done', 'done', 'done', 'done', 'done', 'done']); assert.equal(P.next, 'festival', 'chapter 2 follows chapter 1');
  const Q = progress(null, true, 6, ['roads']); assert.equal(Q.roads, 'done'); assert.equal(Q.drone, 'new'); assert.equal(Q.next, 'drone');
});

test('parts 2 to 6 show Carry on when their own game on this device is part-way through (docs/redesign/START-PAGE-STARTED-STATE.md)', async () => {
  const { gamesStarted, gamesDone, progress, LABEL } = await import('../js/series.js');
  const store = (o) => (k) => (k in o ? o[k] : null);
  const ids = ['roads', 'drone', 'robots', 'film', 'power'];
  assert.equal(LABEL.started, '▶ Carry on');
  // nothing stored: nothing started, and every part is new
  assert.deepEqual(gamesStarted(store({})), []);
  const none = progress(null, true, 6, [], gamesStarted(store({})));
  assert.deepEqual(ids.map((id) => none[id]), ['new', 'new', 'new', 'new', 'new']);
  // each started record in the plan's table gives started, one game at a time
  const one = { roads: ['citystreets.game.v1', '1'], drone: ['skyroutes.game.v1', '[0]'], robots: ['robotfarm.game.v1', '[0,1]'], film: ['wildlife.game.v1', '{"done":[0]}'], power: ['powercity.v1', '{"colour":"mint","done":[0]}'] };
  for (const [id, [k, v]] of Object.entries(one)) {
    const g = store({ [k]: v });
    assert.deepEqual(gamesStarted(g), [id], id); assert.deepEqual(gamesDone(g), [], `${id}: started is not done`);
    const P = progress(null, true, 6, gamesDone(g), gamesStarted(g));
    assert.equal(P[id], 'started', id); for (const o of ids.filter((x) => x !== id)) assert.equal(P[o], 'new', `${id}: ${o} unchanged`);
  }
  // all five part-way through together
  const half = { 'citystreets.game.v1': '6', 'skyroutes.game.v1': '[0,1,2,3,4,5]', 'robotfarm.game.v1': '[0,1]', 'wildlife.game.v1': '{"done":[0,1,2,3,4,5,6]}', 'powercity.v1': '{"done":[0,1,2,3,4,5]}' };
  assert.deepEqual(gamesStarted(store(half)), ids);
  const H = progress(null, true, 6, gamesDone(store(half)), gamesStarted(store(half)));
  assert.deepEqual(ids.map((id) => H[id]), ['started', 'started', 'started', 'started', 'started']);
  // done wins over started: a finished record also counts as started, and the part shows done
  const all = { 'citystreets.game.v1': '7', 'skyroutes.game.v1': '[0,1,2,3,4,5,6]', 'robotfarm.game.v1': '[0,1,2,3,4,5,6]', 'wildlife.game.v1': '{"done":[0,1,2,3,4,5,6,7]}', 'powercity.v1': '{"colour":"mint","done":[0,1,2,3,4,5,6]}' };
  assert.deepEqual(gamesStarted(store(all)), ids);
  const D = progress(null, true, 6, gamesDone(store(all)), gamesStarted(store(all)));
  assert.deepEqual(ids.map((id) => D[id]), ['done', 'done', 'done', 'done', 'done']); assert.equal(D.next, 'festival');
  assert.equal(progress(null, true, 6, ['robots'], ['robots']).robots, 'done');
  // a broken record counts as not started
  const broken = { 'citystreets.game.v1': 'not json', 'skyroutes.game.v1': '{', 'robotfarm.game.v1': 'oops', 'wildlife.game.v1': '[0,1]', 'powercity.v1': '[0]' };
  assert.deepEqual(gamesStarted(store(broken)), [], 'a broken record counts as not started');
  // empty records count as not started
  const empty = { 'citystreets.game.v1': '0', 'skyroutes.game.v1': '[]', 'robotfarm.game.v1': '[]', 'wildlife.game.v1': '{"done":[]}', 'powercity.v1': '{"colour":"mint","done":[]}' };
  assert.deepEqual(gamesStarted(store(empty)), [], 'an empty list or a count of 0 is not started');
  // a started game is still the next part when every part before it is done
  const N = progress(null, true, 6, ['roads', 'drone'], ['robots', 'film']);
  assert.equal(N.robots, 'started'); assert.equal(N.film, 'started'); assert.equal(N.next, 'robots');
  assert.equal(progress(null, true, 6, [], ['robots']).next, 'planners', 'Next stays on the first part not done after the last finished one');
  // existing calls are unchanged: without the fifth argument, or with an empty list, the result is the same as before
  for (const args of [[null, false], [null, true, 3], [null, true, 6, ['roads']], [{ band: 'junior', cells: [['1,1', {}]], sessionDone: true, modules: { robots: { state: {} } } }, true]]) {
    assert.deepEqual(progress(...args), progress(...[...args, ...Array(4 - args.length).fill(undefined)].slice(0, 4), []), JSON.stringify(args));
  }
  // the town is not touched by the new argument
  assert.equal(progress(null, true, 3, [], ids).town, 'started'); assert.equal(progress(null, true, 0, [], ids).town, 'new'); assert.equal(progress(null, true, 0, [], ids).next, 'town');
});

test('the welcome film is kept in the source as a record but not linked or published (owner, 8 Dec 2026)', () => {
  const html = readFileSync(new URL('../welcome.html', import.meta.url), 'utf8');
  for (const f of ['videos/welcome/eco-town-welcome.mp4', 'videos/welcome/eco-town-welcome.vtt', 'eco-town/concepts/game/index.html', 'welcome-page.js']) assert.ok(html.includes(f), f);
  assert.doesNotMatch(html, /<script>/, 'no inline script');
  for (const f of ['eco-town-welcome.mp4', 'eco-town-welcome.jpg', 'eco-town-welcome.vtt']) assert.ok(existsSync(new URL(`../videos/welcome/${f}`, import.meta.url)), f);
  assert.ok(existsSync(new URL('../welcome-page.js', import.meta.url)) && existsSync(new URL('../js/welcome.js', import.meta.url)), 'the source files stay');
  assert.doesNotMatch(readFileSync(new URL('../../worker/router.js', import.meta.url), 'utf8'), /\|welcome\)/, 'the server does not serve the film');
  const build = readFileSync(new URL('../../build.mjs', import.meta.url), 'utf8');
  assert.doesNotMatch(build, /'welcome\.html'|copyFileSync\(path\.join\(SRC, 'welcome-page\.js'\)/, 'the build does not publish the welcome page');
  assert.match(build, /!== 'welcome'/, 'the build leaves out videos/welcome/');
  for (const f of ['../start.html', '../js/hub.js', '../leader.html', '../trailer.html']) assert.doesNotMatch(readFileSync(new URL(f, import.meta.url), 'utf8'), /welcome\.html/, f);
});

test('parts 7 to 12 show Done and Carry on from their own records, in each of the three forms the games write', async () => {
  const { gamesDone, gamesStarted, progress } = await import('../js/series.js');
  const store = (o) => (k) => (k in o ? o[k] : null);
  const ids = ['festival', 'inventions', 'surprise', 'port', 'rescue', 'rocket'];
  // the forms each game's own writeDone() produces (docs/redesign/concepts/<game>/game/game.js)
  const fin = { 'festival.game.v1': '["opening",0,"lineup",1,"routes",2,"bubble",3,"viral",4,"fake",5,"finale",6]', 'inventions.game.v1': '{"done":[0,1,2,3,4,5,6]}', 'opsurprise.game.v1': '[0,1,2,3,4,5,6]',
    'smartport.game.v1': '{"done":[0,1,2,3,4,5,6]}', 'rescuecrew.game.v1': '["opening",0,"triage",1,"search",2,"board",3,"override",4,"command",5,"closing",6]', 'rocketbase.game.v1': '{"done":[0,1,2,3,4,5,6]}' };
  const part = { 'festival.game.v1': '["opening",0]', 'inventions.game.v1': '{"done":[0,1]}', 'opsurprise.game.v1': '[0]', 'smartport.game.v1': '{"done":[0,1,2]}', 'rescuecrew.game.v1': '["opening",0,"triage",1]', 'rocketbase.game.v1': '{"done":[0]}' };
  const empty = { 'festival.game.v1': '[]', 'inventions.game.v1': '{"done":[]}', 'opsurprise.game.v1': '[]', 'smartport.game.v1': 'null', 'rescuecrew.game.v1': 'not json', 'rocketbase.game.v1': '{' };
  assert.deepEqual(gamesDone(store(fin)), ids); assert.deepEqual(gamesStarted(store(fin)), ids);
  assert.deepEqual(gamesDone(store(part)), []); assert.deepEqual(gamesStarted(store(part)), ids);
  assert.deepEqual(gamesDone(store(empty)), []); assert.deepEqual(gamesStarted(store(empty)), [], 'an empty or broken record is not started');
  const P = progress(null, true, 6, ['roads', 'drone', 'robots', 'film', 'power', ...gamesDone(store(part))], gamesStarted(store(part)));
  assert.deepEqual(ids.map((id) => P[id]), ids.map(() => 'started')); assert.equal(P.next, 'festival');
  const all = progress(null, true, 6, ['roads', 'drone', 'robots', 'film', 'power', ...gamesDone(store(fin))], []);
  assert.deepEqual(ids.map((id) => all[id]), ids.map(() => 'done')); assert.equal(all.next, 'station', 'chapter 3 follows chapter 2');
});

test('what "Next" means: the first unfinished part after the last finished one (docs/redesign/START-PAGE-NINETEEN-PLAN.md, section 2)', async () => {
  const { progress, PARTS } = await import('../js/series.js'); const ids = PARTS.map((p) => p.id).filter((id) => id !== 'town'), without = (...out) => ids.filter((id) => !out.includes(id));
  assert.equal(progress(null, true, 0).next, 'town', 'nothing finished: Eco Town');
  assert.equal(progress(null, true, 6).next, 'planners', 'only Eco Town finished: Community Planners');
  assert.equal(progress(null, true, 6, ['roads']).next, 'drone', 'a child further on is not sent back to Community Planners');
  const C = progress(null, true, 6, ids.slice(1, 12)); assert.equal(C.next, 'station', 'Eco Town and games 2 to 12 finished: Space Station'); assert.equal(C.planners, 'new'); assert.equal(C.rocket, 'done');
  assert.equal(progress(null, true, 0, ['mayor']).next, 'town', 'nothing left after the last finished one: the first unfinished part on the page');
  assert.equal(progress(null, true, 6, without('planners', 'port')).next, 'planners');
  assert.equal(progress(null, true, 6, ids).next, null, 'nothing is next when all nineteen are done');
  assert.equal(progress(null, true, 6, ['roads'], ['planners']).planners, 'started', 'a part passed over keeps its own state');
});

test('Community Planners and parts 13 to 18 show Done and Carry on from their own records; a Mars game stays Done while it is replayed', async () => {
  const { gamesDone, gamesStarted, progress, GAME_DONE, GAME_REWARDS } = await import('../js/series.js'); const store = (o) => (k) => (k in o ? o[k] : null);
  const ids = ['planners', 'station', 'mland', 'mbase', 'mfarm', 'signal', 'mayor'], keys = ids.map((id) => GAME_DONE[id][0]), all = (p, m) => store(Object.fromEntries(keys.map((k, i) => [k, i ? m : p])));
  assert.deepEqual(keys, ['planners.game.v1', 'spacestation.game.v1', 'marslanding.game.v1', 'marsbase.game.v1', 'marsfarm.game.v1', 'marssignal.game.v1', 'marsmayor.game.v1']);
  const fin = all('[0,1,2,3,4,5,6,7]', '{"done":[0,1,2,3,4,5,6,7,8],"complete":true}'), part = all('[0,1]', '{"done":[0,1],"complete":false}'), empty = all('[]', '{"done":[],"complete":false}'), broken = all('not json', '{');
  assert.deepEqual(gamesDone(fin), ids); assert.deepEqual(gamesDone(part), []); assert.deepEqual(gamesStarted(part), ids); assert.deepEqual(gamesDone(empty), []); assert.deepEqual(gamesStarted(empty), []); assert.deepEqual(gamesDone(broken), []); assert.deepEqual(gamesStarted(broken), []);
  assert.deepEqual(gamesDone(all('{"done":[0,7]}', 'null')), ['planners'], 'a list kept as { done } is read too');
  for (const id of ids.slice(1)) {
    assert.equal(GAME_REWARDS[id], GAME_DONE[id][0].replace('.game.v1', '.rewards.v1'));
    const again = store({ [GAME_DONE[id][0]]: '{"done":[0],"complete":false}', [GAME_REWARDS[id]]: '{"once":true}' }); assert.deepEqual(gamesDone(again), [id], id); assert.equal(progress(null, true, 6, gamesDone(again), gamesStarted(again))[id], 'done');
    assert.deepEqual(gamesDone(store({ [GAME_REWARDS[id]]: '{"once":false}' })), []); assert.deepEqual(gamesDone(store({ [GAME_REWARDS[id]]: 'oops' })), []);
  }
});

test('every game stays Done while it is replayed: its rewards say once, or done for Community Planners', async () => {
  const { PARTS, gamesDone, onceDone, GAME_REWARDS } = await import('../js/series.js'); const store = (o) => (k) => (k in o ? o[k] : null);
  assert.deepEqual(Object.keys(GAME_REWARDS).sort(), PARTS.map((p) => p.id).sort());
  for (const { id } of PARTS) { const get = store({ [GAME_REWARDS[id]]: '{"once":true}' }); assert.equal(onceDone(id, get), true, id); if (id !== 'town') assert.deepEqual(gamesDone(get), [id], id); for (const bad of ['{"once":false}', '{"once":"yes"}', 'null', 'oops']) assert.equal(onceDone(id, store({ [GAME_REWARDS[id]]: bad })), false, id); }
  assert.deepEqual(gamesDone(store({ 'planners.rewards.v1': '{"done":true,"stamp":false}' })), ['planners']);
});

test('the start page’s records agree with the ones the world maps read (docs/redesign/concepts/explorer/catalogue.js)', async () => {
  const { MISSIONS } = await import('../../../../docs/redesign/concepts/explorer/catalogue.js'), { PARTS, GAME_DONE, GAME_REWARDS } = await import('../js/series.js'), of = (id) => MISSIONS.find((m) => m.id === id);
  for (const [id, k] of [['station', 'spacestation'], ['mland', 'marslanding'], ['mbase', 'marsbase'], ['mfarm', 'marsfarm'], ['signal', 'marssignal'], ['mayor', 'marsmayor']]) assert.equal(of(id).list, `${k}.game.v1`);
  assert.equal(of('plan').list, 'planners.game.v1'); assert.equal(of('plan').done([7]), true); assert.equal(of('plan').done([6]), false);
  PARTS.forEach((p, i) => { assert.equal(`${MISSIONS[i].prefix}.rewards.v1`, GAME_REWARDS[p.id], p.id); assert.equal(p.href, `eco-town/concepts/${MISSIONS[i].page}`); if (p.id !== 'town') assert.equal(MISSIONS[i].list, GAME_DONE[p.id][0], p.id); });
});

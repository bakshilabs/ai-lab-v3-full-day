// The AI Lab series (js/series.js): the welcome's scenes, the four parts and the start page's ticks.
import test from 'node:test'; import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { PARTS, SCENES, EVERYWHERE, progress, LABEL } from '../js/series.js';
import { ON_BOARD } from '../js/modules/contract.js';

test('six parts in order: the town, City Streets (id roads), Sky Routes (id drone), then the three older modules', () => {
  assert.deepEqual(PARTS.map((p) => p.id), ['town', 'roads', 'drone', 'robots', 'film', 'power']); assert.ok(PARTS.slice(1).every((p) => ON_BOARD.includes(p.id)), 'every part on the start page is a built module'); assert.deepEqual(PARTS.map((p) => p.n), [1, 2, 3, 4, 5, 6]);
  for (const p of PARTS) { assert.equal(p.how.length, 3, p.id); for (const l of [...p.how, p.blurb]) assert.ok(l.length <= 160, `${p.id}: short lines`); assert.match(p.query, p.id === 'town' ? /^\?part=town$/ : new RegExp(`^\\?module=${p.id}$`)); }
  assert.equal(EVERYWHERE.length, 3);
});

test('the welcome film names every part once, in order, in short spoken lines', () => {
  // the scenes of the older welcome (js/welcome.js) keep their own order and words; the start page now opens the welcome film (welcome.html)
  assert.deepEqual(SCENES.filter((s) => s.part).map((s) => s.part).sort(), PARTS.map((p) => p.id).sort());
  for (const s of SCENES) { assert.ok(s.title && s.say && s.icon && s.view, s.id); assert.ok(s.say.length <= 150, `${s.id}: a line a child can follow`); assert.ok(s.say.split(/[.?!]/).filter((x) => x.trim()).every((x) => x.trim().split(/\s+/).length <= 20), `${s.id}: short sentences`); }
  assert.ok(SCENES.length >= 6 && SCENES.length <= 9);
  assert.doesNotMatch(JSON.stringify([SCENES, PARTS]), /you will learn|improve|better at/i, 'says what you will do, not what you will learn');
});

test('the start page’s ticks follow what has been done; all six parts are open', () => {
  const none = progress(null, false);
  assert.equal(none.next, 'welcome'); assert.equal(none.town, 'new'); assert.equal(none.hasTown, false);
  const seen = progress(null, true); assert.equal(seen.next, 'town');
  const building = progress({ band: 'junior', cells: [['1,1', {}]], labs: { land: { stars: 3 } } }, true);
  assert.equal(building.town, 'started'); assert.equal(building.townNote, '1 of 6 missions done'); assert.equal(building.next, 'town');
  // City Streets is open (owner, 30 Nov 2026), Sky Routes (prepared 7 Dec 2026), and Robot Farm, Wildlife Detective and Power City (built 7 Dec 2026): none is coming soon any more
  const morning = progress({ band: 'junior', cells: [['1,1', {}]], sessionDone: true, modules: { robots: { state: {} } } }, true);
  assert.equal(morning.town, 'done'); assert.deepEqual([morning.robots, morning.film, morning.power], ['started', 'new', 'new']); assert.equal(morning.roads, 'new'); assert.equal(morning.drone, 'new');
  assert.equal(morning.next, 'roads', 'City Streets is next once Eco Town is done');
  assert.deepEqual(Object.keys(LABEL), ['done', 'started', 'new', 'soon']); assert.equal(LABEL.soon, 'Coming soon');
  assert.deepEqual(PARTS.filter((p) => p.soon).map((p) => p.id), []);
});
test('the start page has a place for the welcome and the parts, and no inline script', () => {
  const html = readFileSync(new URL('../start.html', import.meta.url), 'utf8');
  assert.match(html, /data-part="welcome"/); assert.match(html, /data-parts/); assert.match(html, /<script type="module" src="js\/hub\.js"><\/script>/);
  assert.equal((html.match(/<script/g) || []).length, 1, 'one script tag, a file: the site forbids inline scripts');
  assert.doesNotMatch(html, /https?:\/\//, 'nothing loaded from outside');
});

test('the start page keeps its ways in, and its motion respects reduced motion', () => {
  const html = readFileSync(new URL('../start.html', import.meta.url), 'utf8');
  for (const href of ['welcome.html', 'trailer.html', 'leader.html']) assert.ok(html.includes(`href="${href}"`), href);
  assert.match(html, /@media \(prefers-reduced-motion: reduce\)/); assert.match(html, /data-state="welcome"/);
  assert.doesNotMatch(html, /\b(coins?|budget|money|price)\b/i, 'no money words');
  const hub = readFileSync(new URL('../js/hub.js', import.meta.url), 'utf8'); const motion = readFileSync(new URL('../js/landing.js', import.meta.url), 'utf8');
  assert.match(hub, /partHref\(p, GAME\)/, 'each part links to its own address'); assert.match(motion, /prefers-reduced-motion: reduce/);
  assert.doesNotMatch(hub + motion, /https?:\/\//, 'nothing loaded from outside');
});

test('Eco Town opens the new game; the other parts open their module; the town tick follows the new game', async () => {
  const { PARTS, partHref, progress } = await import('../js/series.js');
  assert.equal(partHref(PARTS[0], 'play.html'), 'eco-town/concepts/game/index.html');
  assert.equal(PARTS[1].id, 'roads'); assert.equal(PARTS[1].title, 'City Streets'); assert.equal(partHref(PARTS[1], 'play.html'), 'eco-town/concepts/city-streets/game/index.html'); assert.ok(!PARTS[1].soon);
  assert.deepEqual(PARTS.map((p) => p.n), [1, 2, 3, 4, 5, 6]);
  assert.equal(PARTS[2].id, 'drone'); assert.equal(PARTS[2].title, 'Sky Routes'); assert.equal(partHref(PARTS[2], 'play.html'), 'eco-town/concepts/sky-routes/game/index.html'); assert.ok(!PARTS[2].soon);
  for (const [i, g, t] of [[3, 'robot-farm', 'Robot Farm'], [4, 'wildlife-detective', 'Wildlife Detective'], [5, 'power-city', 'Power City']]) { assert.equal(PARTS[i].title, t); assert.equal(partHref(PARTS[i], 'play.html'), `eco-town/concepts/${g}/game/index.html`); assert.ok(!PARTS[i].soon); }
  const oldDone = { cells: [1], band: 'junior', labs: { a: 1, b: 1, c: 1, d: 1, e: 1, f: 1 } };
  assert.equal(progress(oldDone, true, 0).town, 'new', 'an old town does not tick the new game');
  assert.equal(progress(null, true, 3).town, 'started'); assert.equal(progress(null, true, 6).town, 'done');
  assert.equal(progress(null, true, 6).next, 'roads'); assert.equal(progress(null, true, 2).next, 'town');
  assert.equal(progress(oldDone, true).town, 'done', 'without the new count the old rule stands');
});

test('the welcome page plays the new film and leads into the new game; the server serves the film', () => {
  const html = readFileSync(new URL('../welcome.html', import.meta.url), 'utf8');
  for (const f of ['videos/welcome/eco-town-welcome.mp4', 'videos/welcome/eco-town-welcome.vtt', 'eco-town/concepts/game/index.html', 'welcome-page.js']) assert.ok(html.includes(f), f);
  assert.doesNotMatch(html, /<script>/, 'no inline script');
  for (const f of ['eco-town-welcome.mp4', 'eco-town-welcome.jpg', 'eco-town-welcome.vtt']) assert.ok(existsSync(new URL(`../videos/welcome/${f}`, import.meta.url)), f);
  assert.match(readFileSync(new URL('../../worker/router.js', import.meta.url), 'utf8'), /episodes\|trailer\|welcome/);
});

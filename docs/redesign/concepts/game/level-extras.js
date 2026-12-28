// level-extras.js: what the game adds to a level while it holds that level in its frame (PART-2-PLAN.md, sections 2.1, 4 and 9): Florence's discovery glass, the fourteen
// discoveries, the child's colours for the town, the speaker buttons on the result cards, and in Homes the three toys that answer a click.
// The six levels' own files do not change. game.js puts this file into the level's page once that page has loaded (addExtras() there), as <script type="module" src="…/level-extras.js?level=2">,
// so it meets the same copies of the level kit as the level itself, and it only looks on from outside: it wraps a few of the scene's own functions and reads what is on the page.
// A level that is opened by itself never loads this file. ledger-check.mjs plays every discovery with the mouse, and fails when a level no longer is as this file expects.
import { S } from '../level-kit/flow.js';
import { cur, hitBox, project, canvas, tw } from '../level-kit/stage.js';
import { beep } from '../level-kit/sound.js';
import { glass, found } from '../discovery/discovery.js';
import { speakable } from '../explorer/speak.js';
import { DISCOVERIES as D } from './discoveries.js';
import { mark, PLACES } from './marks.js';

const N = +new URL(import.meta.url).searchParams.get('level'), name = PLACES[N], $ = (id) => document.getElementById(id);
{ const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = new URL('../discovery/discovery.css', import.meta.url).href; document.head.append(l);
  // a result card's heading leaves room for the speaker button on its corner, only while the device has a voice (section 9)
  const st = document.createElement('style'); st.textContent = '.over .card:has(> .spk-corner .spk-btn) > h3 { padding-left: 28px; } .band > .disc-glass, .disc-glass { left: 86px; } body:has(.lookbar) .disc-slip { margin-top: 66px; }'; document.head.append(st); }
glass(D, { band: document.querySelector('.band'), slip: 'top' });

// where the pointer last was, for the ring of a discovery, and what a place in the picture is on the page
let ptr = [innerWidth / 2, innerHeight / 2]; for (const t of ['pointerdown', 'click']) addEventListener(t, (e) => { if (e.clientX || e.clientY) ptr = [e.clientX, e.clientY]; }, true);
const award = (id, at = ptr) => found(D, id, { at }), pixel = (p) => project(...p, canvas.getBoundingClientRect()), middle = () => { const r = canvas.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
// before(s, 'swap', fn): fn is called just before the scene's own function. after(): once the scene's own function has given its answer, with that answer
const before = (s, k, fn) => { const own = s[k]; if (typeof own === 'function') s[k] = (...a) => { try { fn(...a); } catch (e) { console.error('level-extras.js', e); } return own.apply(s, a); }; };
const after = (s, k, fn) => { const own = s[k]; if (typeof own === 'function') s[k] = (...a) => { const r = own.apply(s, a); Promise.resolve(r).then((v) => { try { fn(v, ...a); } catch (e) { console.error('level-extras.js', e); } }); return r; }; };
const keep = (s, id) => before(s, 'recap', () => { const r = window.trial.record(), rows = r && r.rows[S.pick]; if (rows && rows.length && rows.every((q) => q.mark === 'g')) award(id, $('step')); });
const other = (s, id) => { let once = false; before(s, 'swap', () => { if (once) return; once = true; award(id, middle()); }); };

// ---- each level: what is looked for in one scene. A new scene (the level played again) is met in the same way ----
const colours = { now: null }, tell = (data) => { const t = JSON.stringify(data); if (t !== colours.now) { colours.now = t; mark(name, data); } };
const swatch = (key, list, fn) => document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest(`.sw[data-${key}]`); if (b && list[+b.dataset[key]]) fn(list[+b.dataset[key]]); }, true);
let breaking = false;                                                          // the play break has begun, so there is a colour to keep
const LEVEL = {
  land(s) { let passed = s.passed || 0, seen = new Set(); before(s, 'test', () => { seen = new Set(); }); breaking = false; before(s, 'playBreak', () => { breaking = true; tell({ flag: '#e0503a' }); });
    LOOK = (chip, k) => { seen.add(k); if (seen.size === 3) award('land.look', chip); };
    return () => { if (s.passed === passed) return; passed = s.passed;             // a storm over the child's own homes has passed. The level's own sentence about it says whether the water or the edge reached a home
      const t = s.afterFor(S.pick); if ((S.pick === 2 && !/foot of the hill/.test(t)) || (S.pick === 0 && /stand back/.test(t))) award('land.dry', middle()); }; },
  around(s) { const PAVE = ['#efe0bf', '#e9b58c', '#b9c8dc']; let backs = 0, shown = false, pen = s.pen; breaking = false; before(s, 'test', () => { SEEN = new Set(); }); before(s, 'playBreak', () => { breaking = true; backs = 0; shown = false; });
    const state = () => { const c = s.child && s.child.board && s.child.board.cells; if (!c) return null; let n = 0, b = -1; c.forEach((q, k) => { if (!q) return; if (q.kind === 'bridge') b = k; else n++; }); return { n, b }; };
    const watch = (fn) => (k) => { const a = state(), r = fn(k), z = state(); if (a && z && (z.n < a.n || (a.b >= 0 && z.b >= 0 && z.b !== a.b) || (a.b >= 0 && z.b < 0))) backs++; return r; };
    Object.defineProperty(s, 'pen', { configurable: true, get: () => pen, set(p) { if (p) { p.down = watch(p.down); p.move = watch(p.move); } pen = p; } });
    document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('#tray button'); if (cur === s && breaking && b && b.textContent.trim() === 'Show me one way') shown = true; }, true);
    return () => { if (breaking) tell({ pave: PAVE[s.paving] || PAVE[0] }); if (pen && backs && !shown && s.playState) { const q = s.playState(); if (q.steps.length && q.joined === q.steps.length) award('around.redraw', middle()); } }; },
  homes(s) { let roof = '#2e9b5a', door = '#3f78b5', looking = false, seen = new Set(); breaking = false; keep(s, 'homes.keep'); other(s, 'homes.other'); const PX = [2, -10, -18, -26, -34], SIDEZ = [-12.7, 12.7];
    before(s, 'playBreak', () => { breaking = true; looking = false; tell({ roof, door }); }); for (const k of ['asking', 'test']) before(s, k, () => { looking = false; }); before(s, 'showResults', () => { looking = true; seen = new Set(); });
    PAINTED = (key, c) => { if (key === 'r') roof = c; else door = c; tell({ roof, door }); };
    // the three toys: a click on a sample home makes its people hop. Its people are found in the picture: each has a body and, over the head, the snowflake of three crossed bars
    const people = (x, z) => { const h = s.g.children.find((c) => c.isGroup && Math.abs(c.position.x - x) < 0.01 && Math.abs(c.position.z - z) < 0.01 && Math.abs(c.position.y - 0.1) < 0.01); return h ? h.children.filter((c) => c.isGroup && c.children.length === 4 && c.children[1].isGroup && c.children[1].children.length === 3 && Math.abs(c.children[1].children[1].rotation.z - Math.PI / 3) < 0.01) : []; };
    for (const sd of [0, 1]) for (const i of [0, 1, 2]) { const x = PX[sd ? i + 1 : 3 - i], z = SIDEZ[sd]; hitBox(s, s.g, x, 0, z, 7.3, 13, 7, () => looking && (s.side || 0) === sd, () => { beep(560, 0.09);
      for (const p of people(x, z)) { const b = p.children[0], y = b.position.y; if (b.userData.hop) continue; b.userData.hop = true; tw(0.7, (t) => { b.position.y = y + Math.abs(Math.sin(t * Math.PI * 2)) * 0.45 * (1 - t * 0.5) * (t < 1); if (t >= 1) b.userData.hop = false; }); }
      seen.add(i); if (seen.size === 2) award('homes.peek'); }, { toy: true }); }
    return null; },
  food(s) { let looking = false, seen = new Set(); keep(s, 'food.keep'); before(s, 'test', () => { looking = false; seen = new Set(); }); after(s, 'test', (went) => { looking = !!went; }); for (const k of ['playBreak', 'asking']) before(s, k, () => { looking = false; });
    s.stalls.forEach((st, i) => [-1.33, 1.33].forEach((dx) => { const p = s.picks.find((q) => { const g = q.mesh.geometry.parameters; return g.width === 2.6 && g.height === 1.3 && g.depth === 1.9 && Math.abs(q.mesh.position.x - st.x - dx) < 0.01; }); if (!p) return console.error('level-extras.js: a stall of Food is not where it was');
      const own = p.on; p.on = () => { own(); if (!looking) return; seen.add(i); if (seen.size === 2) award('food.stalls'); }; })); return null; },
  power(s) { const STRIPES = ['#e0503a', '#3f78b5', '#2e9b5a', '#8a5fc2']; breaking = false; keep(s, 'power.keep'); other(s, 'power.other'); before(s, 'playBreak', () => { breaking = true; });
    const look = s.look; s.look = (seen) => { const all = new Set(); return look((i) => { seen(i); all.add(i); if (all.size === 3) award('power.nights', pixel(s.spot('', i))); }); };
    return () => { if (breaking) tell({ stripe: STRIPES[s.stripe] || STRIPES[0] }); }; },
  school(s) { let hands = 0, waiting = false; breaking = false; keep(s, 'school.keep'); before(s, 'playBreak', () => { breaking = true; }); before(s, 'test', () => { hands = 0; });
    // a bell that stops waiting in the same moment as a click was rung by the child; after a minute it rings by itself, and that does not count
    RING = () => { if (waiting || !s.wants || s.wants() !== 'bell') return; waiting = true; const at = ptr; setTimeout(() => { waiting = false; if (s.wants() === 'bell') return; if (++hands === 2) award('school.bells', at); }, 0); };
    return () => { if (breaking && PARTS) tell({ flag: PARTS.FLAGS[PARTS.flagN][1] }); }; },
};
let LOOK = null, SEEN = new Set(), PAINTED = null, RING = null, PARTS = null;
if (name === 'land') { document.addEventListener('click', (e) => { const chip = e.target.closest && e.target.closest('.lookbar .lookchip'); if (chip && LOOK) LOOK(chip, [...chip.parentElement.children].indexOf(chip)); }, true); swatch('c', ['#e0503a', '#3f78b5', '#8a5fc2', '#ffd257'], (flag) => tell({ flag })); }
if (name === 'around') new MutationObserver((l) => { for (const m of l) for (const n of m.addedNodes) if (n.classList && n.classList.contains('pcbig')) { const i = n.querySelector('img'); if (!i) continue; SEEN.add(i.src); if (SEEN.size === 2) award('around.postcards'); } }).observe($('view'), { childList: true });
if (name === 'homes') { swatch('r', ['#c8643f', '#3f78b5', '#2e9b5a', '#e0a23a'], (c) => PAINTED && PAINTED('r', c)); swatch('c', ['#7a5a33', '#3f78b5', '#c8643f', '#2e9b5a'], (c) => PAINTED && PAINTED('c', c)); }
if (name === 'school') { import('../levels/school/parts.js').then((m) => { PARTS = m; }); for (const t of ['pointerdown', 'pointerup', 'click']) addEventListener(t, () => RING && RING(), true); }

// ---- the speaker button on each result card, as it is drawn (section 9) ----
const over = $('over'), cards = () => { for (const c of over.querySelectorAll(':scope > .card')) if (c.querySelector('.res')) speakable(c); }; new MutationObserver(cards).observe(over, { childList: true }); cards();

// ---- a new scene is met as soon as it is there, long before its first question can be answered ----
let met = null, look = null; const watch = () => { if (cur && cur !== met) { met = cur; try { look = LEVEL[name](cur); } catch (e) { console.error('level-extras.js', e); look = null; } } if (look) try { look(); } catch (e) { console.error('level-extras.js', e); look = null; } };
watch(); setInterval(watch, 120); window.extras = { level: N, name, get met() { return met === cur; } };

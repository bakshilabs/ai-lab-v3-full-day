// main.js: My Robot Farm's page (../game/PART-2-PLAN.md, section 7): Florence's band with its four tabs of tools, the pointer over the patch, the robot's run and
// the card of what it saw. The place itself is patch.js. The saving, "Undo", "Start again" and the leave button are the shared creativeFrame(). It counts, marks
// and judges nothing, has no discovery glass, and never writes to the record, the ledger or the rewards. When the child leaves it tells the game page:
// { robotFarm: 'left', part: 'my-farm' }.
import { $, btn, says, setTray, setPlace } from '../../level-kit/shell.js';
import { setScene, start, QS, canvas, view, project } from '../../level-kit/stage.js';
import { creativeFrame, invite } from '../../explorer/creative.js';
import { clickSetup } from '../farm/click.js';
import { get } from '../farm/record.js';
import { EMBLEMS } from '../farm/robots.js';
import { matchCard } from '../farm/eye.js';
import { weedPlant } from '../farm/brain.js';
import { paintMosaic } from '../farm/produce.js';
import { sound, ambience } from '../farm/farm-sound.js';
import { REWARDS } from '../game/rewards-data.js';
import { makePatch, PLANTS, THINGS, HATS, PAINTS } from './patch.js';
import { sampleWorld } from './sample.js';
import { plantPic, emblemPic, HEAD, HAT, THING, TAG, SKY } from './icons.js';
import { W, NEEDED } from './words.js';

setPlace({ number: 4, town: 'Robot Farm', level: 'My Robot Farm', label: '' });
const p = makePatch({ emblem: get('emblem') || 'apple' }), named = (t) => t.split('{name}').join(W.robots[p.w.robot.who]);
const card = matchCard(view, { robot: 'pip' }), shut = card.hide; card.hide = () => { shut(); card.el.classList.remove('tie'); p.mark([]); };   // whatever closes the card also takes its two rings away
let tab = 'plants', tool = null, phase = 'invite', sentOnce = false, drag = null;   // phase: invite, build, run or back

// ---- the buttons ----
const TICK = '<svg class="tk" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#1f2a44"/><path d="M6.500 12.500l3.800 3.800 7.200-8" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function still(cls, name, pic, fn, words = true) { const b = document.createElement('button'); b.type = 'button'; b.className = `mt ${cls}`; Object.assign(b.dataset, { pressOwn: '', press: 'quiet', pressShine: 'no', pressRing: 'no' }); if (pic) { if (typeof pic === 'string') b.innerHTML = pic; else b.append(pic); }
  if (words && name) { const t = document.createElement('span'); t.textContent = name; b.append(t); } else if (name) { b.title = name; b.setAttribute('aria-label', name); } b.insertAdjacentHTML('beforeend', TICK); b.addEventListener('click', () => { if (phase === 'build' || cls.includes('stopIt')) { fn(); sound('tick', { gain: 0.5 }); } }); return b; }
const marked = (b, on) => { b.classList.toggle('on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); return b; };
const div = (cls, ...kids) => { const d = document.createElement('div'); d.className = cls; d.append(...kids); return d; };
const pickTool = (t) => { card.hide(); tool = tool === t ? null : t; draw(); };
const TOOLS = {
  plants: () => div('tools four', ...PLANTS.map((k) => marked(still('', W.plants[k], plantPic(k), () => pickTool(k)), tool === k))),
  robot: () => { const r = p.w.robot, set = (o) => () => { card.hide(); p.setRobot(o); f.changed(); draw(); }; return div('tools bot',
    div('rw', div('gp', ...Object.keys(HEAD).map((k) => marked(still('', W.robots[k], HEAD[k], set({ who: k }), false), r.who === k))), div('gp', ...EMBLEMS.map((k) => marked(still('emb', W.emblems[k], emblemPic(k), set({ emblem: k }), false), r.emblem === k)))),
    div('rw', div('gp', ...PAINTS.map((c, i) => { const b = marked(still('col', W.colours[i], null, set({ paint: i }), false), r.paint === i); b.style.setProperty('--c', c); return b; })), div('gp', ...HATS.map((k) => marked(still('', W.hats[k], HAT[k], set({ hat: k }), false), r.hat === k))))); },
  things: () => div('tools four', ...THINGS.map((k) => marked(still('', W.things[k], THING[k], () => pickTool(k)), tool === k))),
  teach: () => div('tools teach', marked(still('', W.keep, TAG.Keep, () => pickTool('Keep')), tool === 'Keep'), marked(still('', W.pull, TAG.Pull, () => pickTool('Pull')), tool === 'Pull'),
    still('', p.w.rain ? W.sun : W.rain, p.w.rain ? SKY.sun : SKY.rain, async () => { if (raining) return; card.hide(); raining = true; const on = !p.w.rain; const done = p.rain(on); f.changed(); draw(); await done; raining = false; })) };
let raining = false;
const kindOfTool = () => (!tool ? null : tab === 'plants' ? 'cells' : tab === 'things' ? 'spots' : 'tags');
const canSend = () => p.w.tags.some(Boolean);
const sendB = still('send', W.send, null, () => { if (canSend() && !raining) send(); }), backB = still('back', W.back, null, () => { card.hide(); p.putBack(); draw(); }), stopB = still('stopIt', W.stop, null, () => p.stop());
const corner = div('corner'); view.append(corner);

// what stands in the band, which places glow and what Florence says, all from the state
function draw() { p.glow(phase === 'build' ? kindOfTool() : null); corner.hidden = phase !== 'build'; if (phase === 'invite') return;
  if (phase !== 'build') { setTray([stopB]); stopB.style.visibility = phase === 'run' ? '' : 'hidden'; if (phase === 'run') says([named(W.sayRun)]); return; }
  const tags = p.w.tags.filter(Boolean).length, plain = p.w.plants.filter((k, i) => k && !p.w.tags[i]).length;
  sendB.classList.toggle('not', !tags); if (tags) sendB.removeAttribute('aria-disabled'); else sendB.setAttribute('aria-disabled', 'true');
  const next = !sentOnce && tags >= 2 && plain >= 1; sendB.dataset.press = next ? 'next' : tags ? 'quiet' : 'off'; if (next) delete sendB.dataset.pressRing; else sendB.dataset.pressRing = 'no';
  backB.querySelector('span').textContent = p.pulled.length ? W.back : W.clear;
  const tabs = div('tabs', ...Object.keys(TOOLS).map((k) => { const b = marked(still('tab', W.tabs[k], null, () => { tab = k; tool = null; card.hide(); draw(); }), tab === k); b.dataset.tab = k; return b; }));
  setTray([tabs, TOOLS[tab](), div('go', sendB, ...(p.last.size ? [backB] : [])), f.leaveButton]);
  says([tool ? (tab === 'teach' ? W.sayTag : W.sayTool) : p.last.size ? named(W.sayRan) : W.sayOpen]); }

// ---- the run ----
async function send() { sentOnce = true; tool = null; card.hide(); phase = 'run'; draw(); const glide = p.lookFrom('row', 1.6); void glide; await p.run(); phase = 'back'; draw(); await Promise.all([p.lookFrom('build', 1.6), p.s.home]); phase = 'build'; draw(); }

// ---- the card of what the robot saw ----
function showCard(i) { const d = p.last.get(i); if (!d) return; const cond = (z) => ({ mud: z === 'mud', shade: z === 'shade', shadeK: 0.68, bg: '#a88a62' }), k = d.why === 'tie' && d.nearest.find((e) => e.label === 'Keep'), u = k && d.nearest.find((e) => e.label === 'Pull'), two = !!u, c = two ? k : d.closest, words = d.act === 'keep' ? W.eyeKept : d.act === 'pull' ? W.eyePulled : d.why === 'tie' ? NEEDED.eyeTie : W.eyeUnsure;
  const [a, b] = card.el.querySelectorAll('figure b'); a.textContent = named(W.eyeSaw); b.textContent = two ? W.eyeClosestTwo : W.eyeClosest; card.el.classList.toggle('tie', two);
  card.show({ seen: weedPlant(p.w.plants[i], p.zoneOf(i)), cond: cond(p.zoneOf(i)), closest: c, closestCond: c ? cond(c.zone) : { bg: '#a88a62' }, words: named(words) });
  // under each picture: where that plant stood
  [p.zoneOf(i), c && c.zone].forEach((z, k) => { const fig = card.el.querySelectorAll('figure')[k]; let l = fig.querySelector('small'); if (!l) { l = document.createElement('small'); fig.append(l); } l.textContent = W.zone[z] || ''; });
  // the closest example is shown with its tag, and both plants have a ring in the patch. The card stands where farm/eye.js puts it, at the bottom
  const tagOn = (fig) => { const t = document.createElement('i'); t.className = 'tagpic2'; t.style.cssText = 'position:absolute;width:54px;height:45px;right:calc(50% - var(--rf-pic) / 2 - 10px);bottom:17px'; fig.style.position = 'relative'; fig.append(t); return t; };
  const t = card.el.querySelector('.tagpic2') || tagOn(card.el.querySelectorAll('figure')[1]); t.innerHTML = c && (two || d.why !== 'tie') ? TAG[c.label] : '';
  // two equally close examples with different tags: the one tagged "Pull" stands in a third picture beside the one tagged "Keep" (PROUD-PLAN.md, small faults, item 2)
  let g = card.el.querySelector('.tie2'); if (two && !g) { g = document.createElement('figure'); g.className = 'tie2'; g.innerHTML = '<b></b><canvas width="168" height="168"></canvas><small></small>'; card.el.querySelectorAll('figure')[1].after(g); tagOn(g).innerHTML = TAG.Pull; }
  if (g) g.hidden = !two; if (two) { const x = g.querySelector('canvas').getContext('2d'); x.clearRect(0, 0, 168, 168); paintMosaic(x, u, cond(u.zone), 0, 0, 168); g.querySelector('small').textContent = W.zone[u.zone] || ''; }
  card.el.dataset.cell = i; p.mark(two ? [i, +k.id.slice(2), +u.id.slice(2)] : c ? [i, +c.id.slice(2)] : [i]); sound('tick', { gain: 0.5 }); }
card.el.addEventListener('pointerdown', (e) => e.stopPropagation());

// ---- the pointer over the patch: with a tool a click uses it; without one a click lifts a thing out (or shows the card after a run) and a drag moves it ----
p.holding = () => phase !== 'run' && phase !== 'back' && (!!tool || !!drag);
const inBuild = () => phase === 'build' && !raining;
canvas.addEventListener('pointermove', (e) => { if (!inBuild()) { view.classList.remove('can'); return; } if (drag) { if (!drag.on && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) > 7) { drag.on = true; card.hide(); p.putBack(); p.glow(drag.o.cell !== undefined ? 'cells' : 'spots'); } if (drag.on) { p.carry(drag.o, e); p.setOver(p.pick(e, p.glowing)); } return; }
  const k = kindOfTool(), o = p.pick(e, k || 'all'); p.setOver(o); view.classList.toggle('can', !!o); });
canvas.addEventListener('pointerdown', (e) => { if (!inBuild() || e.button) return; card.hide(); if (tool) return; const o = p.pick(e, 'all'); if (o) { drag = { o, x: e.clientX, y: e.clientY, on: false }; try { canvas.setPointerCapture(e.pointerId); } catch (err) { /* the drag ends at the edge */ } } });
canvas.addEventListener('pointerup', (e) => { if (!drag) return; const d = drag; drag = null; if (!inBuild()) return; const cell = d.o.cell;
  if (d.on) { const to = p.pick(e, cell !== undefined ? 'cells' : 'spots'); if (to && cell !== undefined) p.movePlant(cell, to.cell); else if (to) p.moveThing(d.o.spot, to.spot); else p.carry(d.o, null); f.changed(); draw(); swallow = performance.now(); return; }
  if (cell !== undefined && p.last.has(cell)) { showCard(cell); return; }
  // after a run a click takes no example away: the tag, or a plant that the robot did not reach, only answers with a hop
  if (cell !== undefined && p.last.size) { sound('tick', { gain: 0.3 }); p.hop(cell); return; }
  if (cell !== undefined) p.lift(cell); else p.liftThing(d.o.spot); f.changed(); draw(); });
canvas.addEventListener('pointercancel', () => { if (drag) { p.carry(drag.o, null); drag = null; draw(); } });
let swallow = 0;
canvas.addEventListener('click', (e) => { if (!inBuild() || !tool || performance.now() - swallow < 60) return; const o = p.pick(e, kindOfTool()); if (!o) return;
  if (tab === 'plants') p.plantAt(o.cell, tool); else if (tab === 'things') p.addThing(tool, o.spot); else p.setTag(o.cell, p.w.tags[o.cell] === tool ? null : tool); f.changed(); draw(); });

// ---- the frame: it brings back the world that is kept ----
const FULL = QS.get('world') === 'full'; if (FULL) p.write(sampleWorld());
const f = creativeFrame({ key: FULL ? 'robotfarm.creative.check' : REWARDS.creative.key, fresh: FULL, read: p.read, write: (d) => { card.hide(); tool = null; p.write(d); if (phase === 'build') draw(); }, onLeave: () => { p.stop(); parent.postMessage({ robotFarm: 'left', part: 'my-farm' }, '*'); } });
f.leaveButton.classList.remove('next', 'sun'); f.leaveButton.classList.add('leave'); Object.assign(f.leaveButton.dataset, { pressOwn: '', press: 'quiet', pressShine: 'no', pressRing: 'no' });
corner.append(f.undoButton, f.resetButton);
setScene(p.s); start(); clickSetup({ level: 'myfarm', lures: false }); draw();
addEventListener('pointerdown', () => ambience(10), { once: true });
setTimeout(() => $('fade').classList.add('gone'), 120);
const begin = () => { phase = 'build'; draw(); };
if (QS.get('invite') === 'no') begin(); else invite({ id: 'robot', picture: REWARDS.creative.invite, line: REWARDS.creative.line, challenge: REWARDS.creative.challenge, onStart: begin });

// for the script that plays it with the mouse: where things are on the page and what the state is; it only reads
window.myFarm = { ready: true, get phase() { return phase; }, get tab() { return tab; }, get tool() { return tool; }, get raining() { return raining; }, get steps() { return f.steps; }, read: p.read, patch: p, last: () => [...p.last].map(([i, d]) => [i, d.act, d.why, d.closest ? +d.closest.id.slice(2) : -1]), decide: (i) => p.decide(i).act, pulled: () => [...p.pulled],
  cell: (i, h = 0) => { const c = p.cells[i]; return project(c.x, c.gy + h, c.z, canvas.getBoundingClientRect()).map(Math.round); }, spot: (k, h = 0) => { const q = p.spots[k], t = p.things.get(k), x = t ? t.g.position.x : q.x, z = t ? t.g.position.z : q.z; return project(x, p.GY(x, z) + h, z, canvas.getBoundingClientRect()).map(Math.round); },
  bot: (h = 0.4) => { const b = p.bot.position; return project(b.x, b.y + h, b.z, canvas.getBoundingClientRect()).map(Math.round); }, card: () => (card.el.classList.contains('on') ? card.el.innerText.replace(/\s+/g, ' ').trim() : ''), say: () => $('say').innerText.trim(), moving: () => document.querySelectorAll('[data-press="next"]').length };

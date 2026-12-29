// main.js: the island's page (../game/PART-2-PLAN.md, section 8.7): Florence's band with its four tabs of tools, the pointer over the island, the two views and the
// sentences. The place itself is island.js. The saving, "Undo", "Start again" and the leave button are the shared creativeFrame(). It counts, marks and judges
// nothing, has no discovery glass, and never writes to the record, the ledger or the rewards. When the child leaves it tells the game page:
// { powerCity: 'left', part: 'island' }.
import { $, says, setTray, setPlace } from '../../level-kit/shell.js';
import { setScene, start, QS, canvas, view, project } from '../../level-kit/stage.js';
import { creativeFrame, invite } from '../../explorer/creative.js';
import { clickLevel } from '../city/click.js';
import * as snd from '../city/city-sound.js';
import { REWARDS } from '../game/rewards-data.js';
import { makeIsland, COLOURS, num } from './island.js';
import { drawPics, picOf } from './icons.js';
import { inviteWorld, fullWorld } from './sample.js';
import { W, NEEDED } from './words.js';

setPlace({ number: 6, town: '', level: '', label: '' });
// the colour of light that the child chose in the mission; it is only read
const chosen = () => { try { return (JSON.parse(localStorage.getItem('powercity.v1')) || {}).colour; } catch (e) { return null; } };
const mine = chosen(), I = makeIsland({ colour: COLOURS[mine] ? mine : 'mint' }); drawPics(COLOURS[I.colour]);
let tab = 'places', tool = null, phase = 'invite', moving = false, changes = 0, visited = false, storms = false, line = 'open', busy = false;   // phase: invite or build. line: which sentence stands in the band when no tool is held

// ---- the buttons ----
const TICK = '<svg class="tk" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#1f2a44"/><path d="M6.500 12.500l3.800 3.800 7.200-8" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function still(cls, name, pic, fn) { const b = document.createElement('button'); b.type = 'button'; b.className = `mt ${cls}`; Object.assign(b.dataset, { pressOwn: '', press: 'quiet', pressShine: 'no', pressRing: 'no' }); if (pic) b.append(pic); if (name) { const t = document.createElement('span'); t.textContent = name; b.append(t); } b.insertAdjacentHTML('beforeend', TICK); b.addEventListener('click', () => { if (phase === 'build' && !moving) { snd.click(); fn(); } }); return b; }
const marked = (b, on) => { b.classList.toggle('on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); return b; };
const div = (cls, ...kids) => { const d = document.createElement('div'); d.className = cls; d.append(...kids); return d; };
const TOOLS = { places: ['house', 'school', 'park', 'street', 'wheel', 'remove'], lights: ['lamps', 'lanterns', 'remove'], power: ['turbine', 'terrace', 'jars', 'hotrock', 'remove'] };
const toolButton = (k) => { const gone = (k === 'wheel' || k === 'hotrock') && I.count(k) > 0, b = marked(still(gone ? 'not' : '', W.tools[k], picOf(k), () => { if (gone) return; tool = tool === k ? null : k; if (!tool) line = 'open'; draw(); }), tool === k); b.dataset.tool = k; if (gone) b.setAttribute('aria-disabled', 'true'); return b; };
const change = (o) => () => { tool = null; I.setSky(o); after(true); };
function skies() { const s = I.sky, one = (name, on, o, key) => { const b = marked(still('', name, null, change(o)), on); b.dataset.sky = key; return b; };
  return div('skies', div('rw', div('gp', one(W.day, !s.night, { night: false }, 'day'), one(W.night, s.night, { night: true }, 'night')), div('gp cols', ...Object.entries(COLOURS).map(([k, c]) => { const b = marked(still('col', '', null, () => { I.setColour(k); after(false); }), I.colour === k); b.style.setProperty('--c', c); b.dataset.colour = k; if (NEEDED.colours[k]) { b.title = NEEDED.colours[k]; b.setAttribute('aria-label', NEEDED.colours[k]); } return b; }))),
    div('rw', ...W.winds.map((t, k) => one(t, s.wind === k, { wind: k }, `wind${k}`))), div('rw', ...W.clouds.map((t, k) => one(t, s.cloud === k, { cloud: k }, `cloud${k}`)))); }
const corner = div('corner'); view.append(corner);

// what stands in the band, which squares glow and what Florence says, all from the state
function draw() { corner.hidden = phase !== 'build'; if (phase === 'invite') return; const jetty = I.view === 'jetty'; I.glow(jetty ? null : tool);
  const go = jetty ? still('visit back', W.back, null, () => turn('build')) : still('visit', W.visit, null, () => turn('jetty'));
  // from the third change of a visit until it has been pressed once, the way to the jetty is the next press. Nothing else here ever is
  if (!jetty && !visited && changes >= 3) { go.dataset.press = 'next'; delete go.dataset.pressRing; }
  const tabs = div('tabs', ...Object.keys(W.tabs).map((k) => { const b = marked(still('tab', W.tabs[k], null, () => { tab = k; tool = null; line = 'open'; draw(); }), tab === k); b.dataset.tab = k; return b; }));
  setTray(jetty ? [skies(), go, f.leaveButton] : [tabs, tab === 'sky' ? skies() : div('tools', ...TOOLS[tab].map(toolButton)), go, f.leaveButton]); talk(); }
function talk() { if (phase === 'build') says([tool ? (tool === 'house' && NEEDED.whereHouse) || W.where[tool] : W[line] || NEEDED[line]]); }
// the sentence that says what the light is doing now. W.low speaks of the wind coming back, so it is said only when there is no wind. Where the writer has no sentence that is true, the opening sentence stands
const skyLine = (m = I.state().mood) => { const jars = I.count('jars') > 0, or = (k) => (NEEDED[k] ? k : 'open'); if ((m === 'spare' || m === 'full') && !jars) return or('noJars'); if (m === 'low') return I.sky.wind === 0 && (I.sky.night || I.sky.cloud > 0) ? 'low' : or('lowAny'); return m === 'spare' || m === 'pour' ? m : m === 'full' || m === 'even' ? or(m) : 'open'; };
function after(ofSky) { changes++; if (ofSky) { const stopped = I.sky.wind === 3 && I.count('turbine') > 0; line = stopped && !storms ? 'storm' : skyLine(); if (stopped) storms = true; } f.changed(); draw(); }
// the jars run dry, begin to fill or are full while the child is looking: the sentence follows, but only when it was already about the light
I.onMood = (m) => { if (['spare', 'pour', 'low', 'lowAny', 'full', 'noJars', 'even'].includes(line) && !tool) { const n = skyLine(m); if (n !== line && n !== 'open') { line = n; talk(); } } };
async function turn(v) { if (moving) return; moving = true; tool = null; if (v === 'jetty') visited = true; line = line === 'storm' ? 'storm' : skyLine(); const p = I.look(v); draw(); await p; moving = false; }

// ---- the pointer over the island: with a tool a click uses it; without one, or with the House tool, a click turns a house's roof to the next colour, and anything else answers as a toy ----
const inBuild = () => phase === 'build' && !moving && !busy;
let lastMove = 0; canvas.addEventListener('pointermove', (e) => { if (!inBuild()) { view.classList.remove('can'); return; } const now = performance.now(); if (now - lastMove < 40) return; lastMove = now; view.classList.toggle('can', I.over(e)); });
canvas.addEventListener('pointerleave', () => { I.over(null); view.classList.remove('can'); });
canvas.addEventListener('click', (e) => { if (!inBuild()) return; I.over(e); const o = I.pick(e); if (I.tool) { if (tool === 'house' && o.thing !== undefined && I.things.get(o.thing).kind === 'house') { I.recolour(o.thing); after(false); I.over(e); return; } const i = I.target(o); if (i < 0) { snd.click(); return; } const used = tool; if (used === 'remove') I.take(i); else I.put(i, used); if (used === 'wheel' || used === 'hotrock') { tool = null; line = 'open'; } after(false); I.over(e); return; }
  if (o.thing !== undefined) { if (I.things.get(o.thing).kind === 'house' && I.view === 'build') { I.recolour(o.thing); after(false); } else I.toy(o.thing); return; } if (o.toy) o.toy(); });

// ---- the frame: it brings back the world that is kept ----
const SAMPLE = { full: fullWorld, invite: inviteWorld }[QS.get('world')]; if (SAMPLE) I.write(SAMPLE());
const f = creativeFrame({ key: SAMPLE ? 'powercity.creative.check' : REWARDS.creative.key, fresh: !!SAMPLE, read: I.read, write: (d) => { tool = null; line = 'open'; I.write(d); if (phase === 'build') { I.sounds(); draw(); } }, onLeave: () => { snd.wind(0); snd.rain(0); parent.postMessage({ powerCity: 'left', part: 'island' }, '*'); } }); I.refill();
f.leaveButton.classList.remove('next', 'sun'); f.leaveButton.classList.add('leave'); Object.assign(f.leaveButton.dataset, { pressOwn: '', press: 'quiet', pressShine: 'no', pressRing: 'no' }); f.leaveButton.style.background = 'var(--ui-sun)';
corner.append(f.undoButton, f.resetButton);
setScene(I.s); start(); clickLevel({ title: false }); draw();
if (QS.get('look') === 'jetty') I.look('jetty', 0);
setTimeout(() => $('fade').classList.add('gone'), 120);
const begin = () => { phase = 'build'; I.sounds(); draw(); };
if (QS.get('invite') === 'no') begin(); else invite({ id: 'power', picture: REWARDS.creative.invite, line: REWARDS.creative.line, challenge: REWARDS.creative.challenge, onStart: begin });

// for the script that plays it with the mouse: where things are on the page and what the state is; it only reads
window.island = { ready: true, get phase() { return phase; }, get tab() { return tab; }, get tool() { return tool; }, get moving() { return moving; }, get view() { return I.view; }, get steps() { return f.steps; }, get line() { return line; }, read: I.read, state: I.state, valid: (t) => I.valid(t), glowing: () => (I.tool ? I.valid(I.tool).length : 0), num,
  square: (c, r, h = 0) => { const [x, y, z] = I.top(num(c, r)); return project(x, y + h, z, canvas.getBoundingClientRect()).map(Math.round); }, say: () => $('say').innerText.trim(), moves: () => [...document.querySelectorAll('[data-press="next"]')].map((b) => b.innerText.trim()), people: () => I.crowd.filter((p) => p.root.visible).length, faces: () => I.crowd.filter((p) => p.root.visible && p.shore && !p.on).length, inner: I };

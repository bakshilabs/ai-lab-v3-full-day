// The Festival Studio (../../game/PART-2-PLAN.md, section 8), the creative play of Festival Frenzy: the buttons round the picture, Florence's band and the frame that
// saves. The place itself is scene.js and every word is words.js. The child changes the festival as they like; nothing is counted, marked, timed or judged,
// there is no discovery glass, and nothing is ever written to the record, the ledger or the rewards. On leaving it tells the game page { festivalFrenzy: 'left', part: 'studio' }.
import { $, says, setTray, btn, setPlace } from '../../../level-kit/shell.js';
import { THREE, newScene, setScene, start, glide, project, QS, cam, view, canvas, tw } from '../../../level-kit/stage.js';
import { creativeFrame, invite } from '../../../explorer/creative.js';
import { VISITORS } from '../../ground/tip.js';
import { KINDS, KIND, A, EMBLEMS } from '../../ground/layout.js';
import { kindSvg, emblemSvg } from '../../ground/signs.js';
import { readField } from '../../ground/record.js';
import { aliveLabel } from '../../ground/alive.js';
import { snd } from '../../ground/fest-sound.js';
import { REWARDS } from '../../game/rewards-data.js';
import { W as OPENING } from '../0-opening/words.js';
import { NAME } from '../2-for-you-festival/scene.js';
import { makeStudio, STANDS, ACTS, ACT_KIND, CURTAINS, DRESS } from './scene.js';
import { W, NEEDED } from './words.js';

setPlace({ number: 7, town: 'Festival Frenzy', level: '', label: '' });
const SHOT = QS.get('shot') === 'invite', emblem = (() => { const e = readField('emblem', null), n = e && typeof e === 'object' ? e.name : e; return EMBLEMS.includes(n) ? n : 'kite'; })();
const s = newScene(40, { haze: 0 }), st = makeStudio(s, { emblem: SHOT ? 'kite' : emblem }), w = st.w;
let phase = 'invite', tab = null, tool = null, back = 'build', walkedOnce = false, askedWalk = false, busy = false;   // phase: invite, build or walk

// ---- the buttons ------------------------------------------------------------------------------------------------------------------------------------------
const el = (tag, id, into) => { const e = document.createElement(tag); if (id) e.id = id; if (into) into.append(e); return e; }, ov = el('div', 'ov', view), tabsEl = el('div', 'tabs', ov), toolsEl = el('div', 'tools', ov), corner = el('div', 'corner', ov), fd = el('div', 'fade', ov), nameEl = el('div', 'name', ov); nameEl.hidden = true;
const TICK = '<svg class="tk" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#1f2a44"/><path d="M6.5 12.5l3.800 3.800 7.200-8" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const still = (b) => { b.classList.remove('next'); Object.assign(b.dataset, { pressOwn: '', press: 'quiet', pressShine: 'no', pressRing: 'no' }); return b; }, next = (b) => { for (const k of ['pressOwn', 'press', 'pressShine', 'pressRing']) delete b.dataset[k]; b.classList.add('next'); return b; };
function plate(key, words, pic, fn, on = false, cls = '') { const b = still(document.createElement('button')); b.type = 'button'; b.className = `pl8 ${cls}${on ? ' on' : ''}`; b.dataset.key = key; b.innerHTML = pic || ''; if (words) { const t = el('span', '', b); t.textContent = words; } b.insertAdjacentHTML('beforeend', TICK); b.setAttribute('aria-pressed', on ? 'true' : 'false'); b.onclick = () => { if (phase !== 'build' || busy) return; snd.clack(true); fn(); }; return b; }
const row = (cls, ...kids) => { const d = el('div', ''); d.className = `row ${cls}`; d.append(...kids); return d; };
const I = (body, size = 32) => `<svg viewBox="0 0 32 32" width="${size}" height="${size}" aria-hidden="true">${body}</svg>`, INK = '#1d2433';
const PIC = {
  move: I(`<path d="M3 12h19M17 6l6 6-6 6M29 21H10M15 15l-6 6 6 6" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`),
  stage: I(`<path d="M3 14C3 6 29 6 29 14z" fill="#7b52c9" stroke="${INK}" stroke-width="2"/><rect x="4" y="14" width="24" height="10" fill="#4a3a6a"/><path d="M4 14h7c0 5-2 8-7 10zM28 14h-7c0 5 2 8 7 10z" fill="#c43a5a"/><rect x="2" y="24" width="28" height="4" fill="#c9a26a" stroke="${INK}" stroke-width="1.500"/>`),
  dress: I(`<path d="M3 7Q16 15 29 7" fill="none" stroke="${INK}" stroke-width="2"/><path d="M5 9l6 2-4 7zM13 11.500h6l-3 8zM21 11l6-2-2 9z" fill="#f0705a"/><path d="M13 11.500h6l-3 8z" fill="#14a3a0"/><path d="M21 11l6-2-2 9z" fill="#7b52c9"/>`),
  visitors: I(`<circle cx="11" cy="11" r="5" fill="#b07a52" stroke="${INK}" stroke-width="1.500"/><path d="M3 27c0-7 3-9 8-9s8 2 8 9z" fill="#4fae3e" stroke="${INK}" stroke-width="1.500"/><circle cx="22" cy="13" r="4.500" fill="#f2cba4" stroke="${INK}" stroke-width="1.500"/><path d="M15 28c0-6 2-8 7-8s7 2 7 8z" fill="#2f5fb8" stroke="${INK}" stroke-width="1.500"/>`),
  balloons: I(`<path d="M10 16L16 29 22 15M16 12v17" stroke="${INK}" stroke-width="1.200" fill="none"/><ellipse cx="9" cy="11" rx="5" ry="6" fill="#f0705a"/><ellipse cx="23" cy="11" rx="5" ry="6" fill="#14a3a0"/><ellipse cx="16" cy="8" rx="5" ry="6" fill="#7b52c9"/>`),
  lanterns: I(`<path d="M2 5Q16 13 30 5" fill="none" stroke="${INK}" stroke-width="1.600"/><path d="M8 8v3M16 9v3M24 8v3" stroke="${INK}" stroke-width="1.500"/><ellipse cx="8" cy="16" rx="4" ry="5" fill="#ff9a7a" stroke="${INK}"/><ellipse cx="16" cy="18" rx="4.500" ry="5.500" fill="#fff0cc" stroke="${INK}"/><ellipse cx="24" cy="16" rx="4" ry="5" fill="#f0a0c8" stroke="${INK}"/>`),
  streamers: I(`<path d="M16 3v26" stroke="#8a5a32" stroke-width="2.500"/><path d="M16 4Q8 8 4 22M16 4Q12 10 10 24M16 4Q20 10 22 24M16 4Q24 8 28 22" fill="none" stroke="#7b52c9" stroke-width="2.400"/><path d="M16 4Q12 10 10 24M16 4Q24 8 28 22" fill="none" stroke="#fffaf0" stroke-width="2.200"/>`),
  drones: I(`<path d="M6 9l20 8M26 9L6 17" stroke="${INK}" stroke-width="2.200"/><ellipse cx="6" cy="8" rx="5" ry="1.800" fill="#5a6a8a"/><ellipse cx="26" cy="8" rx="5" ry="1.800" fill="#5a6a8a"/><rect x="11" y="9" width="10" height="7" rx="2" fill="#fff" stroke="${INK}" stroke-width="1.500"/><circle cx="16" cy="21" r="3.500" fill="#3fe0d0"/><path d="M16 26v3M9.500 24l-2 2M22.500 24l2 2" stroke="#14a3a0" stroke-width="2" stroke-linecap="round"/>`),
  board: I(`<path d="M5 3v27M27 3v27" stroke="#8a5a32" stroke-width="3"/><rect x="4" y="4" width="24" height="6" fill="#fff" stroke="${INK}" stroke-width="1.500"/><rect x="4" y="11" width="24" height="6" fill="#e8dcc4" stroke="${INK}" stroke-width="1.500"/><rect x="4" y="18" width="24" height="6" fill="#e8dcc4" stroke="${INK}" stroke-width="1.500"/><path d="M8 7h8" stroke="#f0705a" stroke-width="3"/>`),
  hours: [I(`<circle cx="16" cy="16" r="6" fill="#ff9a3a" stroke="${INK}" stroke-width="1.500"/><path d="M16 3v4M16 25v4M3 16h4M25 16h4M7 7l3 3M22 22l3 3M25 7l-3 3M10 22l-3 3" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>`, 26), I(`<path d="M8 21a8 8 0 0 1 16 0z" fill="#f0603a" stroke="${INK}" stroke-width="1.500"/><path d="M3 22h26M8 27h16M16 6v4M6 11l3 2M26 11l-3 2" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>`, 26), I(`<path d="M21 5a11 11 0 1 0 6 16A9 9 0 0 1 21 5z" fill="#5a6ac0" stroke="${INK}" stroke-width="1.500"/>`, 26)] };
const face = (skin, extra) => I(`${extra.back || ''}<rect x="7" y="7" width="18" height="18" rx="5" fill="${skin}" stroke="${INK}" stroke-width="1.200"/>${extra.hair}<circle cx="12.500" cy="16" r="1.600" fill="${INK}"/><circle cx="19.500" cy="16" r="1.600" fill="${INK}"/>${extra.over || ''}<path d="M12 20q4 3.500 8 0" fill="none" stroke="#7a2a2a" stroke-width="1.800" stroke-linecap="round"/>`, 38);
const FACE = { ines: face('#d9a679', { back: '<circle cx="16" cy="5" r="4" fill="#d9d4cc" stroke="#1d2433"/>', hair: '<path d="M7 13V9q0-4 5-4h8q5 0 5 4v4q-9-5-18 0z" fill="#d9d4cc"/>', over: '<circle cx="12.500" cy="16" r="3.300" fill="none" stroke="#3a3f4c" stroke-width="1.300"/><circle cx="19.500" cy="16" r="3.300" fill="none" stroke="#3a3f4c" stroke-width="1.300"/>' }),
  tariq: face('#7d5238', { hair: '<path d="M7 12V9q0-4 5-4h8q5 0 5 4v3z" fill="#1a1a22"/>' }), wren: face('#f2cba4', { back: '<rect x="3" y="12" width="4" height="13" rx="2" fill="#9a3e26"/><rect x="25" y="12" width="4" height="13" rx="2" fill="#9a3e26"/><rect x="3" y="24" width="4" height="3" fill="#f0705a"/><rect x="25" y="24" width="4" height="3" fill="#f0705a"/>', hair: '<path d="M7 13V9q0-4 5-4h8q5 0 5 4v4l-9-5z" fill="#9a3e26"/>' }) };
const jarSvg = (k, n) => `<svg viewBox="0 0 34 96" width="34" height="96" aria-hidden="true"><rect x="4" y="4" width="26" height="66" rx="5" fill="#eaf8f8" fill-opacity=".82" stroke="#fff" stroke-width="2"/>${Array.from({ length: n }, (_, i) => `<circle cx="${i % 2 ? 22 : 12}" cy="${62 - Math.floor(i / 2) * 11.500 - (i % 2) * 4}" r="5.200" fill="${KIND[k].colour}"/>`).join('')}<rect x="4" y="73" width="26" height="22" rx="5" fill="#fbf6ec"/><g transform="translate(8.500 75.500)">${kindSvg(k, 17)}</g></svg>`;

// ---- the tools of each tab ----------------------------------------------------------------------------------------------------------------------------------
const kept = (fn) => () => { fn(); f.changed(); draw(); }, use = (k) => () => { tool = tool === k ? null : k; draw(); };
const TOOLS = {
  move: () => [],
  stage: () => [...ACTS.map((k) => plate(`act-${k}`, W.acts[k], kindSvg(ACT_KIND[k], 26), kept(() => { st.act(k); snd.kind(ACT_KIND[k]); }), w.act === k)),
    row('mid', ...CURTAINS.map((c, i) => { const b = plate(`curtain-${i}`, '', '', kept(() => { st.curtain(i); snd.flutter(); }), w.curtain === i, 'rnd col'); b.style.setProperty('--c', c); if (NEEDED.curtains[i]) b.setAttribute('aria-label', NEEDED.curtains[i]); return b; }))],
  dress: () => [...DRESS.map((k) => plate(`deco-${k}`, W.deco[k], PIC[k], use(k), tool === k)),
    row('', ...EMBLEMS.map((n) => { const b = plate(`emblem-${n}`, '', emblemSvg(n, 28), kept(() => { st.emblem(n); snd.flutter(); }), w.emblem === n, 'rnd'); b.setAttribute('aria-label', OPENING.names[n]); return b; })),
    row('', ...W.hours.map((t, i) => plate(`hour-${i}`, t, PIC.hours[i], kept(() => st.hour(i)), !w.evening && w.hour === i, 'hr'))),
    plate('drones', W.drones, PIC.drones, kept(() => { st.drones(!w.drones); snd.whoosh(); }), w.drones)],
  visitors: () => { const v = st.visitor, out = st.visitors.map((x) => plate(`visitor-${x}`, NAME[x], FACE[x], () => { st.pick(v === x ? null : x); if (v !== x) { snd.tip(); askedWalk = true; } draw(); }, v === x)); const j = el('div', ''); j.className = 'jars'; j.style.visibility = v ? '' : 'hidden'; j.innerHTML = KINDS.map((k) => jarSvg(k, v ? VISITORS[v].jars[k] : 0)).join(''); for (const g of j.children) g.addEventListener('pointerenter', () => snd.tink(3, true)); aliveLabel(j); return [...out, j, plate('board', W.board, PIC.board, use('board'), tool === 'board')]; } };

// one drawing of everything that stands round the picture, all from the state
const walkB = btn(W.walk, 'sun', () => { if (!busy && phase === 'build') walk(); }), backB = still(btn(W.walkBack, 'sun', () => endWalk()));
function draw() { document.body.classList.toggle('quiet', phase !== 'build'); if (phase === 'invite') return; if (phase === 'walk') { st.ringsAt(false); setTray([backB]); return; }
  tabsEl.replaceChildren(...Object.keys(W.tabs).map((k) => plate(`tab-${k}`, W.tabs[k], PIC[k], () => open(k), tab === k))); toolsEl.replaceChildren(...(tab ? TOOLS[tab]() : []));
  st.ringsAt(tab === 'move' || (tab === 'dress' && DRESS.includes(tool)) || (tab === 'visitors' && tool === 'board'));
  if (st.visitor && askedWalk && !walkedOnce) next(walkB); else still(walkB); setTray([...(st.visitor ? [walkB] : []), f.leaveButton]); }
function open(k) { if (tab === k) return; const was = tab; tab = k; tool = null; st.lift(null); says([W.say[k]]); if (k === 'stage') { st.view = 'stage'; glide(st.VIEW.stage, 1.2); } else if (was === 'stage') { st.view = 'build'; glide(st.VIEW.build, 1.2); } draw(); }

// ---- a click on a stand -----------------------------------------------------------------------------------------------------------------------------------------
st.choose((id) => { if (busy) return;
  if (tab === 'move') { if (!st.lifted) { st.lift(id); snd.pop(); } else if (st.lifted === id) { st.lift(null); snd.clack(); } else { busy = true; st.swap(st.lifted, id).then(() => { busy = false; }); f.changed(); } return; }
  if (tab === 'dress' && DRESS.includes(tool)) { st.dress(id, w.dress[id] === tool ? null : tool); snd.pop(); f.changed(); return; }
  if (tab === 'visitors' && tool === 'board') { st.board(w.board === id ? null : id); snd.clack(); f.changed(); } }, () => phase === 'build' && !busy);

// ---- the name and kind of the stand under the pointer, while the rings are on -----------------------------------------------------------------------------------------
let named = null; // (a stand that carries a figure or the small board has its name a little higher, so that neither covers the other)
function nameTick() { const place = phase === 'build' && st.view === 'build' && st.ringsShown ? st.hovered() : null, id = place && st.standOn(place); if (!id) { nameEl.hidden = true; return; }
  if (named !== id) { named = id; nameEl.innerHTML = '<i class="kd">' + kindSvg(A[id].kind, 18) + '</i>'; el('span', '', nameEl).textContent = A[id].name.replace(/^the /, ''); } nameEl.hidden = false;
  const p = st.rings[place].g.position, v = view.getBoundingClientRect(), [x, y] = project(p.x, st.marked(id) ? 6.8 : 5.4, p.z, { left: 0, top: 0, width: v.width, height: v.height }), W2 = nameEl.offsetWidth, H2 = nameEl.offsetHeight, top = Math.max(6, y - H2); let left = Math.min(Math.max(x - W2 / 2, 8), v.width - W2 - 8);
  for (const c of [tabsEl, toolsEl, corner]) { const r = c.getBoundingClientRect(), a = r.left - v.left, b = r.right - v.left; if (!r.height || top > r.bottom - v.top + 4 || top + H2 < r.top - v.top - 4 || left > b + 10 || left + W2 < a - 10) continue; left = c === toolsEl ? a - 10 - W2 : b + 10; }   // it never goes under a column of buttons
  nameEl.style.transform = `translate(${Math.round(left)}px, ${Math.round(top)}px)`; }
{ const tick = s.tick; s.tick = (t, dt) => { tick(t, dt); nameTick(); }; }

// ---- the walk ---------------------------------------------------------------------------------------------------------------------------------------------------------
async function fade(fn) { fd.style.opacity = 0; await tw(0.25, (k) => { fd.style.opacity = k; }); fn(); await tw(0.25, (k) => { fd.style.opacity = 1 - k; }); }
let ending = false;
async function walk() { busy = true; walkedOnce = true; st.lift(null); back = tab === 'stage' ? 'stage' : 'build'; let done; await fade(() => { phase = 'walk'; says([W.say.walk]); draw(); st.alive.pages(true); done = st.walk(st.visitor); }); busy = false; if (await done === 'end') endWalk(); }
async function endWalk() { if (ending || phase !== 'walk') return; ending = true; st.stopWalk(); await fade(() => { st.leaveWalk(back); st.alive.pages(false); phase = 'build'; says([W.say.back]); draw(); }); ending = false; }

// ---- the frame, or the one picture for the invitation -----------------------------------------------------------------------------------------------------------------------
let f = null; const full = () => { const p = st.read(); for (const [a, b] of [['pixelTent', 'noodleCart'], ['drumCircle', 'hoopLane'], ['potteryWheel', 'badgeBench']]) [p.plotOf[a], p.plotOf[b]] = [p.plotOf[b], p.plotOf[a]]; delete p.evening;
  return { ...p, act: 'paint', curtain: 2, hour: 1, drones: true, board: 'potteryWheel', dress: { noodleCart: 'lanterns', giantChess: 'balloons', fruitKebabBar: 'streamers', littleStage: 'balloons', robotRace: 'lanterns', paintWall: 'streamers' } }; };
if (SHOT) { document.body.classList.add('shot'); st.write(full()); st.hour(0); st.pick('wren'); st.ringsAt(false); Object.assign(s, { minAspect: 1, eye: [0, 42, 47], at: [0, 1.2, -1], fov: 40 }); const g = st.ground.acts.ukuleleTree.g; g.position.y = 2.6; g.rotation.y += 0.5; st.ground.drones.k = 1; setScene(s); start(); let n = 0; const go = () => { if (++n > 26) window.shotReady = true; else requestAnimationFrame(go); }; requestAnimationFrame(go); }
else { const first = JSON.stringify(st.read()), again = () => { if (f) f.resetButton.hidden = f.steps === 0 && JSON.stringify(st.read()) === first; };   // "Start again" is not shown while there is nothing to start again from
  f = creativeFrame({ key: REWARDS.creative.key, read: st.read, onHistory: again, write: (d) => { busy = false; tool = null; st.write(d); if (st.visitor) st.pick(st.visitor); if (phase === 'build') draw(); }, onLeave: () => { try { if (parent !== window) parent.postMessage({ festivalFrenzy: 'left', part: 'studio' }, '*'); } catch (e) { /* played by itself */ } } });
  again(); still(f.leaveButton); corner.append(f.undoButton, f.resetButton); setScene(s); start(); draw(); $('tray').replaceChildren();
  const begin = () => { phase = 'build'; says([W.say.open]); draw(); }; if (QS.get('invite') === 'no') begin(); else invite({ id: 'fest', picture: REWARDS.creative.invite, line: REWARDS.creative.line, challenge: REWARDS.creative.challenge, onStart: begin }); }

// ---- for the script that plays it with the mouse: where things are on the page and what the state is; it only reads -----------------------------------------------------------------
const at = (x, y, z) => project(x, y, z, canvas.getBoundingClientRect()).map(Math.round);
window.studio = { ready: true, get phase() { return phase; }, get tab() { return tab; }, get tool() { return tool; }, get busy() { return busy; }, get view() { return st.view; }, get steps() { return f ? f.steps : 0; }, get lifted() { return st.lifted; }, get visitor() { return st.visitor; }, get stop() { return st.stopNow; }, read: st.read, ideas: st.ideas, stands: STANDS, st,
  stand: (id, h = 0.4) => { const p = st.rings[w.plotOf[id]].g.position; return at(p.x, h, p.z); }, ring: (id) => { const p = st.rings[w.plotOf[id]].g.position; return at(p.x + 1.8, 0, p.z)[0] - at(p.x - 1.8, 0, p.z)[0]; }, button: (k) => { const b = ov.querySelector(`[data-key="${k}"]`); if (!b) return null; const r = b.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; },
  performer: () => { const p = st.players[w.act]; if (!p) return 0; const b = new THREE.Box3().setFromObject(p.people[0].root); return at(0, b.min.y, (b.min.z + b.max.z) / 2)[1] - at(0, b.max.y, (b.min.z + b.max.z) / 2)[1]; }, eyes: () => [cam.position.toArray(), cam.fov], say: () => $('say').innerText.trim(), moving: () => document.querySelectorAll('[data-press="next"]').length };

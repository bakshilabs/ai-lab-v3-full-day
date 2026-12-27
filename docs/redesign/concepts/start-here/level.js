// Game 0, "Start here": five minutes with Florence in a small park (docs/redesign/PART-2-SHARED-PLAN.md, section 7.2). The scenes follow one another in SCENES below.
// Florence did exactly what she was asked; nobody had told her who the park is for. Nothing here is a mistake by Florence, and she never says that she can be wrong.
// It keeps one flag only, `startHere` in explorer.v1: 'done' or 'skipped'. Every word comes from ../explorer/words.js by its id. The address settings are listed in index.html.
import { playerReady } from '../explorer/player.js';
import { $, btn, setPlace, esc } from '../level-kit/shell.js';
import { newScene, setScene, start, tw, wait, ease, back, glide, hitBox, plate, project, resize, canvas, view, cam, QS } from '../level-kit/stage.js';
import { beep, chime, jingle } from '../level-kit/sound.js';
import { word } from './words.js';
import { playPiece, stop as stopMusic, hush } from '../game/music.js';
import { saveExplorer } from '../explorer/record.js';
import { speakable } from './speak.js';
import { buildPark, AT, VIEW } from './park.js';

setPlace({ label: '' }); $('label').remove();
await Promise.race([playerReady, wait0(4200)]); await Promise.all(['800 40px Bricolage', '600 20px Inter'].map((f) => document.fonts.load(f)));
function wait0(ms) { return new Promise((r) => setTimeout(r, ms)); }
const s = newScene(17, { sunPower: 3.4, haze: 0.006, lightPower: 1.5, skies: [['#4a9fe8', '#a9d9f6', '#fff0d2'], ['#4a9fe8', '#a9d9f6', '#fff0d2'], ['#4a9fe8', '#a9d9f6', '#fff0d2']] }), P = buildPark(s);
Object.assign(s, { eye: [...VIEW.eye], at: [...VIEW.at], fov: VIEW.fov, minAspect: 2.3, still: true, bloom: 0.25, ao: 0.7 });
const { mina, joss, gran } = P.folk, OFFER = QS.get('shot') === 'offer';
const flo = florence(); s.tick = (t, dt) => { P.tick(t, dt); flo.tick(t); };

// ---- Florence on the path: her own picture always faces the camera. Frames 0 to 3 stand, 4 to 19 wave ----------------------------------------------------------------------------
function florence() { const T = P.THREE, tex = new T.TextureLoader().load(new URL('../../animation/florence-sprite.webp', import.meta.url).href); tex.colorSpace = T.SRGBColorSpace; tex.repeat.set(1 / 6, 1 / 5); const h = 1.62, sp = new T.Sprite(new T.SpriteMaterial({ map: tex, transparent: true, fog: false, depthWrite: false, alphaTest: 0.05 })); sp.center.set(0.5, 0.075); sp.scale.set(h * 340 / 440, h, 1); sp.position.set(AT.florence[0], 0, AT.florence[1]); s.g.add(sp);
  const sh = new T.Mesh(new T.CircleGeometry(0.34, 24), new T.MeshBasicMaterial({ color: '#1d2433', transparent: true, opacity: 0.28, depthWrite: false })); sh.rotation.x = -Math.PI / 2; sh.position.set(AT.florence[0], 0.02, AT.florence[1]); s.g.add(sh);
  let waves = false, till = 0; P.A.add(sp, () => { till = performance.now() + 1800; return () => false; }, () => beep(660, 0.09)); return { wave(on) { waves = on; }, tick(t) { const w = waves || performance.now() < till, c = (t * 9) % 22, f = OFFER ? 9 : w && c < 16 ? 4 + Math.floor(c) : Math.floor(t * 3) % 4; tex.offset.set((f % 6) / 6, 1 - (Math.floor(f / 6) + 1) / 5); } }; }

// ---- the band ------------------------------------------------------------------------------------------------------------------------------------------------------------------------
const el = (tag, cls, html = '') => { const e = document.createElement(tag); e.className = cls; e.innerHTML = html; return e; };
let gone = false;
function leave(how) { if (gone) return; gone = true; skip.hidden = true; stopMusic(); saveExplorer({ startHere: how }); const to = where(); window.startHere.went = { how, to }; if (QS.has('nogo')) { band({}); return; } location.href = to; }
// ?then= is followed only when it is a page of this site
function where() { const map = new URL('../world/index.html', location.href).href; try { const u = new URL(QS.get('then') || map, location.href); return u.origin === location.origin && /^https?:$/.test(u.protocol) ? u.href : map; } catch (e) { return map; } }
// the skip stands at the top left of the picture, away from the buttons of the band, and never moves or shines. It goes when the closing begins
const skip = btn(word('W-sh-skip'), 'small', () => leave('skipped')); skip.id = 'skip'; skip.dataset.pressShine = 'no'; $('view').append(skip);
// say: an id for Florence. card: an element that takes the place of her words. tray: the buttons. ask: the sentence with its gap, over the buttons
function band({ say = null, card = null, tray = [], ask = null }) { $('say').replaceChildren(...(say ? [el('p', '', esc(word(say)))] : card ? [card] : [])); $('say').hidden = !say && !card; const t = $('tray'); t.className = `tray${ask ? ' ask' : ''}`; const row = el('div', 'row'); row.append(...tray); t.replaceChildren(...(ask ? [ask, row] : [row])); }
const press = (id, o = {}, cls = 'sun') => new Promise((ok) => { band({ ...o, tray: [btn(word(id), cls, () => { if (!gone) { band({}); ok(); } })] }); });
const sentence = (html) => el('div', 'askcard', html);

// ---- small helpers for the scenes ---------------------------------------------------------------------------------------------------------------------------------------------------------
const step = (n) => { window.startHere.step = n; };
async function hopTo(n, to, sec = 0.8) { const o = P.THINGS[n], a = o.position.clone(), q = o.scale.x, [x, z] = to; beep(380, 0.07); P.quiet = true; await tw(sec, (k) => { o.position.set(a.x + (x - a.x) * k, a.y * (1 - k) + Math.sin(k * Math.PI) * 1.7, a.z + (z - a.z) * k); o.scale.setScalar(q + (1 - q) * k); }); P.put(n, to); P.quiet = false; P.thud(); await tw(0.22, (k) => { o.scale.y = 1 - Math.sin(k * Math.PI) * 0.16; }); }
const grow = (o, sec = 0.45) => { o.scale.setScalar(0.01); return tw(sec, (k) => { o.scale.setScalar(Math.max(0.01, back(k))); }); };
// a small picture of the park as it is now, from another place: the picture on the stage is drawn once from there and once again from the camera's own place
function photo({ eye, at, fov }, w = 400, h = 250) { const was = { eye: s.eye, at: s.at, fov: s.fov, minAspect: s.minAspect, still: s.still }; Object.assign(s, { eye, at, fov, minAspect: 0.5, still: true }); const L = (s.lures?.list || []).map((q) => [q.g, q.g.visible]); L.forEach(([g]) => { g.visible = false; }); resize(); const c = document.createElement('canvas'); c.width = w; c.height = h; const r = Math.max(w / canvas.width, h / canvas.height), W = canvas.width * r, H = canvas.height * r; c.getContext('2d').drawImage(canvas, (w - W) / 2, (h - H) / 2, W, H); Object.assign(s, was); L.forEach(([g, v]) => { g.visible = v; }); resize(); return c; }
const SHOTS = {};
const show = (...ps) => ps.forEach((p) => { p.g.visible = true; });
const ride = (on) => { P.riding = on; if (on) { joss.pose('swing', true); P.seat.add(joss.g); joss.g.position.set(0, -2.07, 0); joss.g.rotation.y = 0; } else if (joss.g.parent === P.seat) { s.g.add(joss.g); P.seat.rotation.x = 0; joss.pose('stand', true); } };
const swingAt = () => [P.THINGS.swing.position.x, P.THINGS.swing.position.z];
const RINGS = { gran: false, bench: false, room: false };

// what the park holds when a scene opens, so that ?at= can open any of them: every scene begins with the state that the one before it left
function setUp(n) { P.onCart(); if (n >= 2) { P.cart.visible = false; P.put('bench', AT.bench); P.put('swing', AT.swing); P.put('bed', AT.bed); } if (n >= 3) { show(mina, joss, gran); gran.at(...AT.granTree, 0.25).pose('lean', true); mina.at(6.0, -1.6, -0.2).pose('stand', true); joss.at(6.9, -1.0, 0.6).pose('stand', true); P.ball.visible = true; P.ball.position.set(9.2, 0.14, -1.9); }
  if (n >= 5) { P.time(1); P.put('bench', AT.shade); gran.at(AT.shade[0], AT.shade[1] + 0.06, 0).pose('sit', true); } if (n >= 6) { P.put('swing', AT.swingBench); ride(true); mina.at(1.5, 0.6, -0.4).pose('hold', true); gran.pose('sitwave', true); } }

// ================= the scenes ================================================================================================================================================================
const clue = el('div', 'clue'); clue.hidden = true; $('view').append(clue);
function clueCard() { if (!clue.childElementCount) { SHOTS.clue = photo({ eye: [-2.2, 5.6, 9.5], at: [-1.6, 0.2, -1.4], fov: 30 }); const p = el('p', '', esc(word('W-sh-clue'))); SHOTS.clue.className = 'pic'; clue.append(SHOTS.clue, p); speakable(clue); } clue.hidden = false; }

async function hello() { flo.wave(true); await press('W-sh-next', { say: 'W-sh-hello' }); playPiece('summer-park', 0.16); flo.wave(false); }

async function goal() { step('goal-ask'); await press('W-sh-ask-go', { card: sentence(esc(word('W-sh-ask-1'))) }); chime();
  const list = [['bench', 2.3, 1.1], ['swing', 2.8, 1.5], ['bed', 2.6, 1.3]]; for (const [n, w, d] of list) { await grow(P.outline(...AT[n], w, d), 0.4); beep(560, 0.06); }
  step('goal-plan'); await press('W-sh-build', { card: sentence(esc(word('W-sh-ask-1'))) }); step('goal-build'); for (const [n] of list) { await hopTo(n, AT[n]); await wait(0.15); } P.clearOutlines(); beep(220, 0.12); await tw(1.4, (k) => { P.cart.position.x = AT.cart[0] - 13 * ease(k); }); P.cart.visible = false; step('goal-built'); await wait(0.6); }

async function outcome() { step('outcome'); band({}); show(gran, mina, joss); P.ball.visible = true; gran.at(1.5, 10.6, 3.1); mina.at(2.7, 11.3, 3.1); joss.at(2.2, 12.6, 3.1); const [bx, bz] = AT.bench; let t = 0; const carry = setInterval(() => { t = 1; P.ball.position.set(joss.g.position.x + 0.42, 0.55, joss.g.position.z); }, 30);
  const kids = Promise.all([mina.walk([[2.9, 6.5], [4.6, -1.4], [3.7, -2.4]], 2.5), joss.walk([[2.5, 7.0], [4.2, -0.8], [AT.swing[0], AT.swing[1] + 0.7]], 2.7)]).then(() => { clearInterval(carry); P.ball.position.set(AT.swing[0] + 0.95, 0.18, AT.swing[1] + 0.35); ride(true); return mina.turn(1.2); });
  await gran.walk([[1.4, 6.5], [bx, bz + 0.75]], 2.0); await gran.turn(0); gran.at(bx, bz + 0.06, 0).pose('sit'); await kids; await wait(0.7);
  P.heat.visible = true; P.heat.position.set(bx, 2.25, bz); gran.pose('fan'); beep(300, 0.2, 'sine'); step('outcome-hot'); await wait(3); P.heat.visible = false; gran.at(bx, bz + 0.6, 0).pose('stand'); await wait(0.4); await gran.walk([[-2.4, 0.9], AT.granTree], 1.7); await gran.turn(0.25); gran.pose('lean'); await wait(0.4);
  const a = P.ball.position.clone(), b = [8.4, -2.1]; mina.lookAt(...b); await tw(1.7, (k) => { P.ball.position.set(a.x + (b[0] - a.x) * k, 0.18, a.z + (b[1] - a.z) * k); P.ball.rotation.z = -k * 12; }); step('outcome-splash'); const d = P.drop(1, b[0] + 0.5, b[1]); beep(240, 0.2, 'sine'); beep(900, 0.12, 'sine'); await tw(0.9, (k) => { d.frame(k); P.ball.position.set(b[0] + 0.8 * k, 0.14 + Math.sin(k * 14) * 0.05, b[1] + 0.2 * k); }); d.end();
  ride(false); joss.at(AT.swing[0], AT.swing[1] + 0.8, 1.2); await joss.walk([[6.9, -1.0]], 2.2); mina.lookAt(null); mina.walk([[6.0, -1.6]], 2); await joss.turn(1.0); P.ball.position.set(9.2, 0.14, -1.9); }

async function find() { step('why'); gran.pose('lean', true); band({ say: 'W-sh-why' }); await new Promise((ok) => { granRing(() => { ok(); }); }); step('clue-near'); band({}); beep(620, 0.08); await glide({ eye: [-1.5, 1.85, 6.9], at: [-2.9, 1.0, -0.6], fov: 34 }, 1.4); gran.lookAt(-1.5, 6.9); clueCard(); clue.classList.add('near'); step('clue'); await press('W-sh-next', { say: 'W-sh-clue-f' }); clue.hidden = true; clue.classList.remove('near'); gran.lookAt(null); await glide(VIEW, 1.2); }
const nx = el('i', 'nx next'); nx.dataset.pressable = ''; nx.dataset.pressShine = 'no'; nx.hidden = true; $('view').append(nx);
let granGo = null; function granRing(fn) { granGo = () => { granGo = null; RINGS.gran = false; nx.hidden = true; P.disc.visible = false; fn(); }; RINGS.gran = true; }
hitBox(s, gran.g, 0, 0, 0, 2.2, 2.4, 2.2, () => RINGS.gran, () => granGo && granGo(), { r: 0.95 });

async function clear() { step('gap'); const used = new Set(), opts = ['shade', 'sun', 'gate'], [head] = word('W-sh-ask-2').split('…'); let again = false; clueCard();
  for (;;) { const pick = await new Promise((ok) => { const ask = sentence(`${esc(head)}<span class="gap now">…</span>`), words = opts.map((o) => { const b = btn(word(`W-sh-opt-${o}`), 'wordbtn', () => { if (gone) return; band({}); beep(700, 0.06); ok(o); }); if (used.has(o)) { b.disabled = true; b.classList.add('greyed'); } return b; }); band({ say: again ? 'W-sh-again' : null, ask, tray: words }); });
    clue.hidden = true; P.clearOutlines(); const o = P.outline(...AT[pick], 2.3, 1.1), full = `${esc(head)}<span class="gap full">${esc(word(`W-sh-opt-${pick}`))}</span>`; await grow(o, 0.4);
    if (pick !== 'shade') { step(`wrong-${pick}`); await hopTo('bench', AT[pick]); P.clearOutlines(); const [x, z] = AT[pick]; await gran.walk([[-1.4, 1.5], [x, z + 0.75]], 2.1); await gran.turn(0); gran.at(x, z + 0.06, 0).pose('sit');
      if (pick === 'sun') { await wait(0.5); P.heat.visible = true; P.heat.position.set(x, 2.25, z); gran.pose('fan'); step('wrong-sun-hot'); await wait(2.4); P.heat.visible = false; }
      else { gran.pose('frown'); const [m, n] = P.bikes; m.visible = n.visible = true; m.rotation.y = n.rotation.y = Math.PI / 2; for (const u of [0, 0.35]) setTimeout(() => { beep(1200, 0.12, 'sine'); }, u * 1000); await tw(4.6, (k) => { m.position.x = -9 + 19 * k; n.position.x = -11.4 + 19 * k; gran.lookAt(m.position.x, 6.6); if (k > 0.36 && k < 0.7) step('wrong-gate-bikes'); }); m.visible = n.visible = false; gran.lookAt(null); await wait(0.3); }
      gran.at(x, z + 0.6, 0).pose('stand'); await wait(0.3); await gran.walk([[-1.6, 1.4], AT.granTree], 2.0); await gran.turn(0.25); gran.pose('lean'); used.add(pick); again = true; clueCard(); step('gap-again'); continue; }
    // the shade: Florence's prediction is drawn on the grass with its time beside it, and then the real shadow comes
    step('predict'); P.patch.visible = true; const m = P.patch.material; await tw(0.8, (k) => { m.opacity = 0.55 * k; }); noon.hide = false; chime(); await wait(0.1);
    SHOTS.predict = photo({ eye: [-3.0, 3.6, 10.5], at: [-3.8, 0.7, -0.6], fov: 34 }); await press('W-sh-build', { say: 'W-sh-predict' }); void full; step('shade-build'); await gran.walk([[-4.6, 1.6], [-4.4, 1.7]], 2); await gran.turn(0.9); await hopTo('bench', AT.shade); P.clearOutlines(); await gran.walk([[AT.shade[0], AT.shade[1] + 0.75]], 1.8); await gran.turn(0); gran.at(AT.shade[0], AT.shade[1] + 0.06, 0).pose('sit'); await wait(0.5);
    step('clock'); await tw(5, (k) => { P.time(ease(k)); m.opacity = k < 0.75 ? 0.55 : 0.55 - 0.40 * ((k - 0.75) / 0.25); if (Math.floor(k * 12) !== clear.n) { clear.n = Math.floor(k * 12); beep(500, 0.04); } }); jingle(); gran.pose('sitwave'); await wait(0.8); step('right'); SHOTS.shade = photo({ eye: [-2.4, 2.5, 8.6], at: [-3.2, 0.9, 0], fov: 30 }); await press('W-sh-next', { say: 'W-sh-right' }); gran.pose('sit'); await tw(0.8, (k) => { m.opacity = 0.15 * (1 - k); }); P.patch.visible = false; noon.hide = true; return; } }

const noon = plate(s, '12:00', [-0.55, 0.05, 1.5], 'noon'); noon.hide = true;
const cards = { bench: plate(s, '', [-1.5, 2.05, -0.7], 'choice'), room: plate(s, '', [3.9, 2.05, 2.7], 'choice') }; cards.bench.hide = cards.room.hide = true; let chosen = null;
const PLACES = { bench: AT.swingBench, room: AT.swingRoom };
for (const n of ['bench', 'room']) hitBox(s, s.g, PLACES[n][0], 0, PLACES[n][1], 2.9, 1.5, 1.7, () => RINGS[n], () => chosen && chosen(n), { r: 0.75 });

async function decide() { step('decide-walk'); band({}); const [kx, kz] = AT.kids; await Promise.all([mina.walk([[4.4, 0.4], [kx + 0.42, kz]], 2.4).then(() => mina.turn(0)), joss.walk([[4.6, 0.8], [kx - 0.42, kz + 0.1]], 2.4).then(() => joss.turn(0))]);
  // each card shows what that place would be like: the swing is set there for one picture, with Joss on it, and put back before the next picture of the page is drawn
  for (const [n, id, v] of [['bench', 'W-sh-card-bench', { eye: [-1.6, 2.1, 7.4], at: [-1.6, 1.0, 0], fov: 36 }], ['room', 'W-sh-card-room', { eye: [1.0, 2.6, 11.5], at: [1.3, 0.8, 1.5], fov: 33 }]]) if (!cards[n].el.childElementCount) { const from = swingAt(), jw = [joss.g.position.x, joss.g.position.z], mw = [mina.g.position.x, mina.g.position.z]; P.put('swing', PLACES[n]); ride(true); if (n === 'room') mina.at(0.6, 2.6, -0.9); else mina.at(1.5, -0.4, -1.2); joss.tick(1, 1); mina.tick(1, 1); const c = photo(v, 380, 214); ride(false); P.put('swing', from); joss.at(...jw, 0); mina.at(...mw, 0); joss.tick(1, 1); c.className = 'pic'; cards[n].el.append(c, el('span', '', esc(word(id)))); }
  const marks = {}; for (const n of ['bench', 'room']) { marks[n] = P.outline(...PLACES[n], 2.7, 1.35, true); cards[n].hide = false; await grow(marks[n], 0.4); RINGS[n] = true; }
  step('decide'); band({ say: 'W-sh-decide' }); const over = (n) => { for (const q in marks) marks[q].scale.setScalar(q === n ? 1.08 : 1); }; for (const n in cards) { cards[n].el.onpointerenter = () => over(n); cards[n].el.onpointerleave = () => over(null); cards[n].el.onclick = () => chosen && chosen(n); cards[n].el.dataset.pressable = ''; cards[n].el.setAttribute('role', 'button'); }
  const n = await new Promise((ok) => { chosen = ok; }); chosen = null; RINGS.bench = RINGS.room = false; window.startHere.choice = n; step(`chosen-${n}`); band({}); for (const q in cards) cards[q].hide = true; P.clearOutlines(); chime();
  await hopTo('swing', PLACES[n], 1.1); const [x, z] = PLACES[n]; await joss.walk([[x, z + 0.8]], 2.2); ride(true); gran.pose('sitwave'); gran.lookAt(x, z); await mina.walk([[4.8, -0.2], [6.6, -1.6]], 3); await mina.turn(1.5); mina.pose('reach'); const b = P.ball.position.clone(); await tw(0.8, (k) => { P.ball.position.set(b.x + (7.1 - b.x) * k, 0.14 + Math.sin(k * Math.PI) * 0.6, b.z + (-1.5 - b.z) * k); }); const hold = () => { const g = mina.g; P.ball.position.set(g.position.x + Math.sin(g.rotation.y) * 0.42, 0.95, g.position.z + Math.cos(g.rotation.y) * 0.42); }; const old = s.tick; s.tick = (t, dt) => { old(t, dt); hold(); };
  await mina.walk([[4.8, 0.4], [x + (n === 'room' ? -2.0 : 1.9), z + 0.9]], 2.8); await mina.turn(n === 'room' ? 0.5 : -0.5); mina.pose('hold'); step(`living-${n}`); SHOTS.live = photo({ eye: [x * 0.6, 2.3, z + 8.5], at: [x * 0.6, 0.95, z], fov: 34 }); await press('W-sh-next', { say: 'W-sh-chosen' }); }

async function closing() { step('closing'); skip.hidden = true; band({}); flo.wave(true); gran.pose('sitwave'); await glide({ eye: [-1.0, 3.5, 15.6], at: [-1.0, 0.5, 0], fov: 40.5 }, 2.2); SHOTS.predict ||= photo({ eye: [-3.0, 3.6, 10.5], at: [-3.8, 0.7, -0.6], fov: 34 }); SHOTS.live ||= photo({ eye: [0, 2.3, 8], at: [0, 0.95, -0.7], fov: 34 }); SHOTS.clue ||= photo({ eye: [-2.2, 5.6, 9.5], at: [-1.6, 0.2, -1.4], fov: 30 });
  const box = el('div', 'lines'); $('view').append(box); for (const [i, n] of [[1, 'predict'], [2, 'clue'], [3, 'live']]) { const p = el('div', 'line'), src = SHOTS[n], c = document.createElement('canvas'); c.width = 320; c.height = 200; c.getContext('2d').drawImage(src, 0, (src.height - src.width * 0.625) / 2, src.width, src.width * 0.625, 0, 0, 320, 200); p.append(c, el('p', '', esc(word(`W-sh-close-${i}`)))); box.append(p); beep(440 + i * 90, 0.09); step(`closing-${i}`); await wait(i === 2 ? 4.2 : 2.6); }
  step('bye'); jingle(); band({ say: 'W-sh-bye', tray: [btn(word('W-sh-go'), 'sun', () => leave('done'))] }); }

const SCENES = [['hello', hello], ['goal', goal], ['outcome', outcome], ['find', find], ['clear', clear], ['decide', decide], ['closing', closing]];
window.startHere = { step: 'hello', went: null, choice: null, P, s, project: (x, y, z) => project(x, y, z, canvas.getBoundingClientRect()),
  spot(n) { const p = n === 'gran' ? [gran.g.position.x, 0.9, gran.g.position.z] : [PLACES[n][0], 0.35, PLACES[n][1]]; return project(...p, canvas.getBoundingClientRect()); } };
// the travelling outline goes round the yellow ring at Gran's feet: it follows her on the picture
const base = s.tick; s.tick = (t, dt) => { base(t, dt); if (!RINGS.gran) return; P.disc.visible = true; P.disc.position.x = gran.g.position.x; P.disc.position.z = gran.g.position.z; const c = canvas.getBoundingClientRect(), { x, z } = gran.g.position, [a, b] = project(x, 0.05, z, c), [e] = project(x + 1.0, 0.05, z, c), [, f] = project(x, 0.05, z + 1.0, c); nx.hidden = false; Object.assign(nx.style, { left: `${a - c.left}px`, top: `${b - c.top}px`, width: `${(e - a) * 2}px`, height: `${Math.max(20, (f - b) * 2)}px` }); };
const at = Math.max(0, SCENES.findIndex(([n]) => n === QS.get('at'))); setUp(at);
if (OFFER) { document.body.classList.add('bare'); flo.wave(true); Object.assign(s, { eye: [0.25, 1.6, 13.5], at: [0.25, 1.05, 0], fov: 38, minAspect: 1.7, still: true }); show(gran, mina, joss); gran.at(1.5, 7.2, 0).pose('lean', true); mina.at(2.4, 7.3, 0).pose('stand', true); joss.at(3.2, 7.4, 0).pose('stand', true); P.ball.visible = true; P.ball.position.set(3.2, 0.55, 7.75); skip.hidden = true; }
setScene(s); start(); document.addEventListener('visibilitychange', () => hush(document.hidden)); window.ready = true;
if (!OFFER) for (const [n, fn] of SCENES.slice(at)) { if (gone) break; step(n); await fn(); }
void view; void cam;

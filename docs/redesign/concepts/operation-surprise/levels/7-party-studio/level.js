// The Surprise Party Studio (../../game/PART-2-PLAN.md, section 8): the rail of tools, the rings over the room, the five helpers and Nook's hat, and the shout. The room itself is core.js.
// The saving, "Undo", "Start again" and the leave button are the shared creativeFrame(). Nothing here counts, marks, times or judges; it has no discovery glass, and it never writes to the
// record, the list, the ledger or the rewards. When the child leaves it tells the game page: { operationSurprise: 'left', part: '7-party-studio' }.
import { $, btn, says, setTray, setPlace } from '../../../level-kit/shell.js';
import { setScene, start, QS, cam, canvas, view, THREE, wait } from '../../../level-kit/stage.js';
import { creativeFrame, invite } from '../../../explorer/creative.js';
import { makeHat } from '../../house/hat.js';
import { makeAlive } from '../../house/alive.js';
import { sound, ambience } from '../../house/house-sound.js';
import { DEVICES, PEOPLE, PARTY } from '../../house/layout.js';
import { CARDS } from '../../house/nook.js';
import { faceSVG } from '../../house/folk.js';
import { load } from '../../house/record.js';
import { REWARDS } from '../../game/rewards-data.js';
import { makeStudio, sampleWorld, scr, confetti, snd, SFX, COLOURS, POSES, CAST, NO_RING } from './core.js';

// ---- the words: the writer's (../../game/PART-2-WORDS-WRITTEN.md), and the helpers' names and choices as Surprise Countdown has them ----------------------------------------------
const W = { decorate: 'Decorate', guests: 'Guests', helpers: 'Helpers', balloon: 'Balloon', lantern: 'Lantern', bunting: 'Bunting', plates: 'Plates', cake: 'Cake', cloth: 'Tablecloth', hat: 'Paper hat', pose: 'Pose',
  surprise: 'Shout the surprise', shout: 'SURPRISE!',
  sayOpen: 'Choose a tool on the left and click a yellow ring. Click “Shout the surprise” whenever you like.', sayTool: 'Click a yellow ring to put it there, and click it again to take it away.',
  sayHelpers: 'These are pretend settings for the house’s helpers. Nook’s hat shows the clues that Nook would collect with them.', saySurprise: 'What a party you have made! It is full of your own ideas.' };
// two labels that no document gives (../../game/WORDS-NEEDED-STAGE-2.md): until they are written, the two buttons of the blinds have their pictures only
const NEEDED = { open: '', closed: '' };
const HELPERS = [
  ['music', 'Music', [['speakers', 'Nook\'s speakers in every room'], ['player', 'The Sun Room\'s old record player'], ['none', 'No music']]],
  ['peep', DEVICES.peep.name, [['record', 'Record who comes'], ['chime', 'Ring the chime only'], ['off', 'Switched off']]],
  ['blinds', DEVICES.blinds.name, [['open', NEEDED.open], ['closed', NEEDED.closed]]],
  ['meter', DEVICES.powerMeter.name, [['rooms', 'Measure every room'], ['house', 'Measure the whole house only']]],
  ['speaker', DEVICES.hallSpeaker.name, [['open', 'Collect everything'], ['funnel', 'Collect only what the job needs'], ['cork', 'Switched off']]]];
// the clue cards that a choice gives (the plan's table); 'heard-surprise' comes only with a shout
const GIVES = { music: { speakers: ['music-everywhere', 'music-title'] }, peep: { record: ['door-drone'] }, blinds: { open: ['glow-seen'] }, meter: { rooms: ['power-room'] }, speaker: {} };

setPlace({ number: 9, town: 'Operation Surprise', level: 'Surprise Party Studio', label: '' });
const colour = (() => { try { const c = load().colour; return PARTY[c] ? c : 'teal'; } catch (e) { return 'teal'; } })();
const r = makeStudio(colour), FULL = QS.get('world') === 'full';
let phase = 'invite', tab = 'decorate', tool = null, said = '', helped = false, changes = 0, shouted = false, heard = false, turn = 0;   // phase: invite, build or shout

// ---- small pictures for the tools --------------------------------------------------------------------------------------------------------------------------------------------------
const I = (inner) => `<svg viewBox="0 0 34 34" aria-hidden="true" stroke="#1f2a44" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" fill="none">${inner}</svg>`, C = '#ff7a68', T = '#19b3a6';
const PIC = { balloon: I(`<path d="M17 23 q-2 5 1 9"/><ellipse cx="17" cy="12.500" rx="8.500" ry="10" fill="${C}"/><path d="M15 23h4l-2-2z" fill="${C}"/>`), lantern: I(`<path d="M17 2v5"/><rect x="8" y="7" width="18" height="20" rx="4" fill="#ff8f4a"/><path d="M12 7v20M17 7v20M22 7v20" stroke-width="1"/><path d="M13 30h8"/>`),
  bunting: I(`<path d="M2 7q15 9 30 0"/><path d="M4 9l7 2-4 9zM14 12h7l-3.500 10zM23 11l7-2-3 11z" fill="${T}"/>`), plates: I('<ellipse cx="17" cy="22" rx="14" ry="6" fill="#fff"/><ellipse cx="17" cy="18" rx="14" ry="6" fill="#fff"/><ellipse cx="17" cy="17.500" rx="8" ry="3"/>'),
  cake: I('<rect x="5" y="19" width="24" height="10" rx="2" fill="#fbf0dc"/><rect x="10" y="11" width="14" height="8" rx="2" fill="#f6c9d4"/><path d="M17 11V5" stroke="#4aa8d8" stroke-width="2.400"/><circle cx="17" cy="3.500" r="1.500" fill="#ffb04a"/>'), cloth: I(`<path d="M4 9h26v18H4z" fill="#fff"/><path d="M4 19h26v4H4z" fill="${T}"/>`),
  hat: I(`<path d="M17 4L27 28q-10 4-20 0z" fill="${T}"/><circle cx="17" cy="4.500" r="2.500" fill="#fdf6ea"/>`), pose: I('<circle cx="17" cy="8" r="5" fill="#f2cba4"/><path d="M17 13v10M17 15L7 8M17 15l10-7M17 23l-6 9M17 23l6 9" stroke-width="2.600"/>'),
  open: I('<rect x="5" y="5" width="24" height="24" fill="#cfe8f2"/><path d="M17 9v20M5 18h24" stroke-width="1.200"/><rect x="3" y="3" width="28" height="5" rx="2" fill="#efe3cc"/>'), closed: I('<rect x="5" y="5" width="24" height="24" fill="#efe3cc"/><path d="M5 12h24M5 17h24M5 22h24" stroke-width="1"/><rect x="3" y="3" width="28" height="5" rx="2" fill="#efe3cc"/><path d="M17 29v3"/>') };
const TICK = '<svg class="tk" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#1f2a44"/><path d="M6.500 12.500l3.800 3.800 7.200-8" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';

// ---- the pieces that are pressed. Every one is still and yellow; only "Shout the surprise" ever has the turning outline ----------------------------------------------------------------
const el = (tag, cls, html = '') => { const e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; return e; };
const quiet = (b) => { Object.assign(b.dataset, { pressOwn: '', press: 'quiet', pressShine: 'no', pressRing: 'no' }); return b; };
const yellow = (cls, html, fn, name = '') => { const b = quiet(el('button', `pb ${cls}`, html)); b.type = 'button'; if (name) b.setAttribute('aria-label', name); b.addEventListener('click', (e) => { e.stopPropagation(); if (phase === 'build') fn(b); }); return b; };
const pressed = (b, on) => { b.classList.toggle('on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); return b; };
const rail = el('div', 'ps-rail'), rings = el('div', 'ps-rings'), corner = el('div', 'ps-corner'), dim = el('div', 'ps-dim'), word = el('div', 'ps-shout', W.shout); word.hidden = true; view.append(rings, dim, rail, corner, word);
const hat = makeHat(view, { colour }); hat.home(true); hat.el.classList.add('ps-hat');
const alive = makeAlive(r.house, r.folk, { sound }); for (const [o, kind] of r.toys) { o.userData.toy = kind; alive.toys.push(o); }

const railButton = (key, on, fn) => { const b = pressed(yellow('tool', `${PIC[key]}<span>${W[key]}</span>`, fn), on); b.dataset.ps = key; return b; };
const COLOUR_OF = { balloon: 'balloons', bunting: 'bunting', cloth: 'cloth', hat: 'hats' }, RINGS = ['balloon', 'lantern', 'bunting', 'plates', 'cake'];
const pick = (k) => () => { tool = tool === k ? null : k; said = ''; hat.close(); snd('tick'); draw(); };
function colours() { const kind = COLOUR_OF[tool], d = el('div', 'colours'); if (!kind) return d; for (const c of COLOURS) { const b = pressed(yellow('col', TICK, () => { if (r.w.colours[kind] === c) return; r.w.colours[kind] = c; if (kind === 'hats') CAST.forEach(r.person); else r.draw(); snd('tick'); done(); }, c), r.w.colours[kind] === c); b.dataset.ps = `colour-${c}`; b.style.setProperty('--c', PARTY[c]); d.append(b); } return d; }
const TABS = {
  decorate: () => [...['balloon', 'lantern', 'bunting', 'plates', 'cake', 'cloth'].map((k) => railButton(k, tool === k, pick(k))), colours()],
  guests: () => { const f = el('div', 'faces'); for (const id of CAST) { const b = pressed(yellow('face', `${faceSVG(id, 46)}<i class="nm">${PEOPLE[id].name}</i>`, () => { const g = r.w.guests[id]; g.in = !g.in; if (g.in) { r.person(id); SFX.happy(); } else snd('whoosh'); r.rise(id, g.in); done(); }, PEOPLE[id].name), r.w.guests[id].in); b.dataset.ps = `face-${id}`; f.append(b); }
    return [f, railButton('hat', tool === 'hat', pick('hat')), railButton('pose', tool === 'pose', pick('pose')), colours()]; },
  helpers: () => HELPERS.map(([id, name, choices]) => { const d = el('div', `helper ${id}`), n = el('b', '', ''); n.textContent = name; const c = el('div', 'choices'); for (const [v, label] of choices) { const b = pressed(yellow('choice', PIC[v] && id === 'blinds' ? PIC[v] : '', () => { if (r.w.helpers[id] === v) return; r.w.helpers[id] = v; if (id === 'speaker') heard = false; if (id === 'music') SFX.music(v, musicOn); snd('latch'); done(`[data-ps="${id}-${v}"]`); }), r.w.helpers[id] === v); if (label) { const t = el('span'); t.textContent = label; b.append(t); } b.dataset.ps = `${id}-${v}`; c.append(b); } d.append(n, c); return d; }) };
const tabs = el('div', 'ps-tabs'); for (const k of Object.keys(TABS)) { const b = yellow('tab', `<span>${W[k]}</span>`, () => { if (tab === k) return; tab = k; tool = null; said = k === 'helpers' && !helped ? 'helpers' : ''; if (k === 'helpers') helped = true; hat.close(); snd('page'); draw(); }); b.dataset.ps = `tab-${k}`; b.dataset.tab = k; tabs.append(b); }
const shoutB = btn(W.surprise, 'sun ps-big', () => { if (phase === 'build') shout(); }); shoutB.dataset.ps = 'shout';

// ---- the rings over the room -----------------------------------------------------------------------------------------------------------------------------------------------------------
let spots = [];   // { b, at }: a button and the point of the room it follows
const ring = (key, at, fn, cls = '') => { const b = yellow(`ring ${cls}`, '', fn); b.dataset.ps = key; rings.append(b); spots.push({ b, at }); return b; };
function drawRings() { rings.replaceChildren(); spots = []; const w = r.w, flip = (k, i, on, off) => () => { w[k][i] = !w[k][i]; r.draw(); if (w[k][i]) on(); else snd(off); done(); };
  if (tool === 'balloon') w.balloons.forEach((v, i) => NO_RING.includes(i) || ring(`balloon-${i}`, () => r.spot.balloon(i), flip('balloons', i, SFX.pop, 'pat')).classList.toggle('full', v));
  if (tool === 'lantern') w.lanterns.forEach((v, i) => ring(`lantern-${i}`, () => r.spot.lantern(i), flip('lanterns', i, () => snd('bell'), 'pat')).classList.toggle('full', v));
  if (tool === 'bunting') w.bunting.forEach((v, i) => ring(`bunting-${i}`, () => r.spot.bunting(i), flip('bunting', i, () => snd('rustle'), 'rustle')).classList.toggle('full', v));
  if (tool === 'plates') ring('plates-0', r.spot.plates, () => { w.plates = !w.plates; r.draw(); snd('clink'); done(); }).classList.toggle('full', w.plates);
  if (tool === 'cake') { ring('cake-0', () => r.spot.cake(0), () => { w.flowers = w.flowers >= 10 ? 0 : w.flowers + 1; r.draw(); snd('pat'); done(); }); ring('cake-1', () => r.spot.cake(1), () => { w.candles = w.candles >= 5 ? 0 : w.candles + 1; r.draw(); snd('snap'); done(); }); }
  if (tool === 'hat' || tool === 'pose') for (const id of CAST) if (w.guests[id].in) ring(`${tool}-${id}`, () => r.head(id), () => { const g = w.guests[id]; if (tool === 'hat') { g.hat = !g.hat; snd(g.hat ? 'rustle' : 'pat'); } else { g.pose = (g.pose + 1) % POSES.length; snd('giggle'); } r.person(id); done(); }, 'small').innerHTML = PIC[tool];
  place(); }
function place() { for (const { b, at } of spots) { const q = scr(at()); if (!q) { b.style.display = 'none'; continue; } b.style.display = ''; b.style.left = `${Math.round(q[0])}px`; b.style.top = `${Math.round(q[1] - (b.classList.contains('small') ? 26 : 0))}px`; } }
r.tickers.push(place);

// ---- Nook's hat: it holds exactly the cards that the present choices give -------------------------------------------------------------------------------------------------------------
const cardsNow = () => [...Object.entries(r.w.helpers).flatMap(([k, v]) => GIVES[k][v] || []), ...(heard ? ['heard-surprise'] : [])];
let held = [], look = -1;
async function fillHat(from = null) { const want = cardsNow(), gone = held.filter((c) => !want.includes(c)), come = want.filter((c) => !held.includes(c)), me = ++turn; held = want; look = -1; if (!gone.length && !come.length) return; hat.close();
  hat.set(want.length - come.length, true); if (gone.length) { hat.open(CARDS[gone[0]]); snd('flutter'); await wait(0.5); if (me !== turn) return; hat.drop(); }
  if (!come.length) return; const f = from && from.isConnected ? from.getBoundingClientRect() : null; if (!f) { hat.set(want.length); return; }
  for (const c of come) { snd('clueRun'); await hat.card({ device: CARDS[c].device, text: CARDS[c].text, from: [f.left + f.width / 2, f.top + f.height / 2] }); if (me !== turn) { hat.set(held.length); if (phase !== 'build') hat.close(); return; } snd('tock'); if (come.length > 1 && c !== come.at(-1)) { await wait(1.6); if (me !== turn) return; } } }
hat.svg.addEventListener('click', (e) => { e.stopPropagation(); if (phase !== 'build') return; if (!held.length) { snd('nook'); return; } look = (look + 1) % held.length; const c = CARDS[held[look]]; hat.open({ device: c.device, text: c.text }); snd('tock'); });
hat.svg.addEventListener('pointerenter', () => { if (phase !== 'build') return; snd('tick'); hat.el.classList.remove('os-bump'); void hat.el.offsetWidth; hat.el.classList.add('os-bump'); });

// ---- what is on the screen, all from the state ----------------------------------------------------------------------------------------------------------------------------------------
const f = creativeFrame({ key: FULL ? 'opsurprise.creative.check' : REWARDS.creative.key, fresh: FULL, read: r.read, onLeave: () => { SFX.music(null); parent.postMessage({ operationSurprise: 'left', part: '7-party-studio' }, '*'); },
  write: (d) => { const was = JSON.stringify(r.w.helpers), before = r.w.helpers.speaker, tune = r.w.helpers.music; r.write(d); if (phase === 'invite') return; said = ''; if (before !== r.w.helpers.speaker) heard = false; if (tune !== r.w.helpers.music) SFX.music(r.w.helpers.music, musicOn);
    if (was !== JSON.stringify(r.w.helpers)) { turn++; held = cardsNow(); hat.close(); hat.set(held.length); } draw(); } });
if (FULL) { r.write(sampleWorld()); f.changed(); }
const musicOn = () => { try { return localStorage.getItem('eco-town-music') !== 'off'; } catch (e) { return true; } };
quiet(f.leaveButton).classList.remove('next', 'sun'); f.leaveButton.classList.add('leave'); corner.append(f.undoButton, f.resetButton);
function done(from = null) { if (f.changed()) changes++; said = ''; draw(); if (from) fillHat(rail.querySelector(from)); }
function sentence() { says([said === 'surprise' ? W.saySurprise : said === 'helpers' ? W.sayHelpers : RINGS.includes(tool) ? W.sayTool : W.sayOpen]); }
function draw() { document.body.dataset.studio = phase; if (phase === 'invite') return; rail.className = `ps-rail ${tab}`; rail.replaceChildren(...TABS[tab]()); drawRings(); for (const b of tabs.children) pressed(b, b.dataset.tab === tab);
  const next = changes >= 3 && !shouted; quiet(shoutB); if (next) { shoutB.dataset.press = 'next'; delete shoutB.dataset.pressRing; }
  beside(); sentence(); }
function beside() { corner.style.right = `${14 + Math.ceil(hat.el.getBoundingClientRect().width) + 20}px`; }
new ResizeObserver(beside).observe(hat.el);   // only the place changes: a tool that is just being pressed must not be made anew
// the tray stands from the first change to the last; during the shout it is out of sight and keeps its room
function tray() { const t = el('div', 'ps-tray'), low = el('div', 'ps-low'); low.append(shoutB, f.leaveButton); t.append(tabs, low); setTray([t]); }

// ---- the shout (section 8.6): into the dark, up again, and the tools come back. It writes nothing and is no step for "Undo" -------------------------------------------------------------
const stay = async (at) => { while (window.studio.hold === at) await new Promise((go) => setTimeout(go, 60)); };   // a script that takes pictures can hold a moment, as on the house map
async function shout() { shouted = true; phase = 'shout'; tool = null; turn++; hat.close(); hat.set(held.length); const some = CAST.some((id) => r.w.guests[id].in), open = r.w.helpers.speaker === 'open'; draw(); says(['']); dim.style.opacity = '0.55'; SFX.music(null); snd('shh'); r.duck();
  await wait(1.6); await stay('dark'); dim.style.opacity = '0'; word.hidden = false; word.classList.remove('gone'); if (some) SFX.cheer(); else snd('popper'); r.spring(); SFX.music(r.w.helpers.music, musicOn); confetti(Object.values(r.w.colours).map((c) => PARTY[c])); said = 'surprise'; sentence();
  if (open && !heard) wait(1).then(async () => { heard = true; held = cardsNow(); const me = ++turn, v = view.getBoundingClientRect(), c = CARDS['heard-surprise']; snd('clueRun'); await hat.card({ device: c.device, text: c.text, from: [v.left + v.width * 0.45, v.top + v.height * 0.2] }); if (me !== turn) hat.set(held.length); else snd('tock'); });
  await wait(3.5); await stay('up'); word.classList.add('gone'); await wait(0.4); word.hidden = true; phase = 'build'; draw(); }

// ---- the toys: everything in the room answers the pointer, and looks like no button -----------------------------------------------------------------------------------------------------
const ray = new THREE.Raycaster(), v2 = new THREE.Vector2(), seen = (o) => { for (let p = o; p; p = p.parent) if (!p.visible) return false; return true; }; let last = 0;
const toyAt = (e) => { const q = canvas.getBoundingClientRect(); v2.set((e.clientX - q.left) / q.width * 2 - 1, -((e.clientY - q.top) / q.height) * 2 + 1); ray.setFromCamera(v2, cam); const h = ray.intersectObjects(alive.toys, true).find((x) => seen(x.object)); return h ? h.object : null; };
canvas.addEventListener('pointermove', (e) => { if (phase !== 'build') return; const now = performance.now(); if (now - last < 90) return; last = now; alive.hover(toyAt(e)); });
canvas.addEventListener('click', (e) => { if (phase !== 'build') return; if (alive.poke(toyAt(e))) return; const q = view.getBoundingClientRect(), t = el('i', 'ps-tap'); t.style.left = `${e.clientX - q.left}px`; t.style.top = `${e.clientY - q.top}px`; view.append(t); setTimeout(() => t.remove(), 600); snd('pat'); });

// ---- the beginning ------------------------------------------------------------------------------------------------------------------------------------------------------------------------
setScene(r.s); start(); held = cardsNow(); hat.set(held.length); draw();
addEventListener('pointerdown', () => ambience('dusk'), { once: true });
const begin = () => { phase = 'build'; tray(); draw(); SFX.music(r.w.helpers.music, musicOn); };
if (QS.get('invite') === 'no') begin(); else invite({ id: 'surp', picture: REWARDS.creative.invite, line: REWARDS.creative.line, challenge: REWARDS.creative.challenge, onStart: begin });

// for the script that plays it with the mouse: what the state is and where things are; it only reads
window.surprise = { get step() { return phase; } };
window.studio = { ready: true, hold: '', get phase() { return phase; }, get tab() { return tab; }, get tool() { return tool; }, get steps() { return f.steps; }, get cards() { return [...held]; }, get hat() { return hat.n; }, get tune() { return SFX.playing; }, read: r.read, room: r, scr, THREE, say: () => $('say').innerText.trim(),
  shown: () => ({ balloons: r.balloons.map((b) => b.visible), lanterns: r.lanterns.children.filter((l) => l.isGroup).map((l) => l.visible), flowers: r.house.cake.flowers.filter((x) => x.visible).length, candles: r.house.cake.candles.filter((x) => x.visible).length, plates: r.plates.visible, people: CAST.filter((id) => r.folk[id].root.visible) }),
  faces: () => Object.fromEntries(CAST.filter((id) => r.folk[id].root.visible).map((id) => { const p = r.folk[id], D = p.hs, at = (x, y) => scr(p.head.localToWorld(new THREE.Vector3(x, y, D * 0.47))), a = at(-D / 2, D * 0.5), b = at(D / 2, D * 0.5), t = scr(p.headTop()), c = at(0, 0); return [id, [a[0], t[1], b[0], c[1]].map(Math.round)]; })),
  box: () => { const b = new THREE.Box3().setFromObject(r.house.cake.root), xs = [], ys = []; for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { const q = scr(new THREE.Vector3(x, y, z)); xs.push(q[0]); ys.push(q[1]); } return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)].map(Math.round); },
  table: () => scr(r.cloth.children[0].localToWorld(new THREE.Vector3(0, 0.545, 0)))[1] / view.clientHeight, moving: () => [...document.querySelectorAll('[data-press="next"]')].map((e) => e.textContent.trim()) };

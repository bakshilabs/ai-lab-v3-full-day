// "Build the Bus Network", a playable part of City Streets. The child tests Florence's route on a wooden model, moves the stop pins, runs the
// morning again and chooses which route to keep. This file is the order of the steps and the words. The room is in room.js, the rules of the
// morning are in model.js, and the last picture, in the real street, is in street.js.
// Every word a child reads here is a placeholder. Florence does what she is asked and reports what happened; she never says which route is better.
import { $, btn, ui, says, setTray, setPlace, sentenceRow, esc } from '../../level-kit/shell.js';
import { setScene, start, tw, wait, glide, run, hover, project, QS, THREE } from '../../level-kit/stage.js';
import { beep, chime, jingle } from '../../level-kit/sound.js';
import { buildRoom, SHIRT, BY } from './room.js';
import { STOPS, PEOPLE, PLACE_NAMES, FLORENCE, LEAVES, BELL, PER_STOP, morning, clockText, stopOf } from './model.js';
import { showStreet } from './street.js';

setPlace({ number: 2, town: 'City Streets', level: 'Build the Bus Network', label: 'This is a trial part. Its words are placeholders.' });

// ---- the record that the parts of City Streets pass on. This part writes only `route` -----------------------------------------------------
const KEY = 'citystreets.v1';
const readRecord = () => { try { const r = JSON.parse(localStorage.getItem(KEY) || '{}'); return r && typeof r === 'object' ? r : {}; } catch (e) { return {}; } };
const writeRoute = (m) => { try { const r = readRecord(); r.route = { stops: m.stops.map((s) => s.name), servesFarHomes: m.servesFarHomes }; localStorage.setItem(KEY, JSON.stringify(r)); } catch (e) { /* the part goes on without the record */ } };

// ---- the words (placeholders) -------------------------------------------------------------------------------------------------------------
const SENTENCE = ['Florence, please suggest a bus route that', ['gets people there fast', 'goes past every home'], '.'];
const ROUTES = ['fast', 'everyHome'];
const SAID = ['This route is fast. Every stop on it is used, and the bus stays off the long road. That is what you asked for. Run the morning to see who it serves.',
  'This route has a stop beside every group of homes. That is what you asked for. Run the morning to see who gets there before the bell.'];
const COLOURS = [['Red', '#e5412f'], ['Blue', '#2f7fd6'], ['Green', '#1f9d57'], ['Orange', '#f08a1c']], NAMES = ['The River Line', 'The Clock Tower Line', 'The Morning Line'];
const cap = (t) => t[0].toUpperCase() + t.slice(1), n2w = ['Nobody', 'One person', 'Two people', 'Three people', 'Four people', 'Five people', 'Six people', 'Seven people', 'Eight people', 'Nine people', 'Ten people', 'Eleven people', 'Twelve people'];
const was = (n) => (n < 2 ? 'was' : 'were');
const report = (m) => `${n2w[m.onTime]} arrived on time. ${n2w[m.late]} ${was(m.late)} late. ${n2w[m.home]} ${was(m.home)} left at home.`;
const spoke = (p) => p.result === 'home' ? (p.why === 'noStopAtHome' ? 'No bus stopped near my home. I am still at my door.' : `The bus did not stop near ${PLACE_NAMES[p.to]}, so I could not go.`)
  : p.result === 'late' ? `I got to ${PLACE_NAMES[p.to]} at ${clockText(p.arrives)}. That was after the bell.` : `I got to ${PLACE_NAMES[p.to]} at ${clockText(p.arrives)}, before the bell.`;

// ---- the room and what is on the table ----------------------------------------------------------------------------------------------------
const R = buildRoom(), s = R.s; setScene(s); start();
const SEC = 0.3;                                                    // seconds of play for one minute of the morning
const S = { pins: new Set(), mornings: [], word: undefined, met: new Set(), busy: false, colour: 0, name: 0, kept: null };
let last = null, progress = 0, streetShare = 0;                                                    // the morning that was run last
const pinsNow = () => STOPS.filter((st) => S.pins.has(st.id)).map((st) => st.id);
const setPins = (ids, lively = true) => { S.pins = new Set(ids); for (const st of STOPS) R.setPin(st.id, S.pins.has(st.id), lively); R.setRibbon(morning(pinsNow()).path); };
const clock = (minute, rung) => R.setClock(clockText(Math.floor(minute)), rung ? 'The bell has rung' : 'The bell rings at 09:00', rung);
const names = (on) => { for (const p of R.names) p.hide = !on; }, rail = (on) => { for (const p of Object.values(R.signs)) p.hide = !on; };
const talk = (() => { let p = null; return (text, pos) => { if (!p) { const el = document.createElement('i'); el.className = 'plate talk'; p = { el, pos: new THREE.Vector3(), hide: true }; s.plates.push(p); $('plates').append(el); } if (!text) { p.hide = true; return; } p.el.textContent = text; p.pos.set(...pos); p.hide = false; }; })();
const taps = (fn, marks = false) => { for (const p of Object.values(R.pegs)) { p.tap = fn; p.mark.visible = false; } if (!fn) talk(''); return marks; };
// the thread from a person to the place they need: a row of pale beads in an arc
const thread = group3(); function group3() { const g = new THREE.Group(); R.g.add(g); return g; }
const beadMat = new THREE.MeshBasicMaterial({ color: '#fffdf2' }), beadGeo = new THREE.BoxGeometry(0.26, 0.26, 0.26);
const showThread = (p) => { thread.clear(); if (!p) return; const a = [p.g.position.x, 2.2, p.g.position.z], b = R.doorOf(p.to), n = 26; for (let k = 1; k < n; k++) { const t = k / n, m = new THREE.Mesh(beadGeo, beadMat); m.position.set(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t + Math.sin(t * Math.PI) * 2.4, a[2] + (b[2] - a[2]) * t); thread.add(m); } };
const sendHome = (sec = 0.5) => { for (const p of Object.values(R.pegs)) { p.arms(false); R.hop(p, p.home, sec, 1); } R.bus.position.set(R.X(4), BY + 0.1, R.Z(11)); R.bus.rotation.y = 0; };
s.tick = (t) => { if (R.edit.on) R.lightPaths(hover && hover.stop ? hover.stop.id : null); for (const p of Object.values(R.pegs)) if (p.mark.visible) { p.mark.position.y = 2.15 + Math.sin(t * 4 + p.home[0]) * 0.12; p.mark.rotation.y = t * 2; } };

// ---- the cards of the mornings, side by side in the band ------------------------------------------------------------------------------------
const FIG = (c) => `<svg class="pg" viewBox="0 0 12 18" aria-hidden="true"><rect x="2" y="7" width="8" height="10" rx="1.5" fill="${c}" stroke="#1f2a44" stroke-width="1.2"/><rect x="2.6" y="0.8" width="6.8" height="6.4" rx="1.5" fill="#f8e0bc" stroke="#1f2a44" stroke-width="1.2"/></svg>`;
const row = (label, list) => `<div class="mrow3"><span>${esc(label)}</span><span class="figs">${list.map((p) => FIG(SHIRT[p.id])).join('')}</span><em>${list.length}</em></div>`;
function card(i, keep, now) { const { m, title } = S.mornings[i], el = document.createElement('div'); el.className = `mcard${now ? ' now' : ''}`;
  el.innerHTML = `<b>${esc(title)}</b><small>${m.stops.length} ${m.stops.length === 1 ? 'stop' : 'stops'}. The bus finished at ${clockText(m.ends)}.</small>${row('On time', m.people.filter((p) => p.result === 'onTime'))}${row('Late', m.people.filter((p) => p.result === 'late'))}${row('Left at home', m.people.filter((p) => p.result === 'home'))}`;
  if (keep) { const b = btn('Keep this route', 'sun', () => keepRoute(i)); b.dataset.keep = i; el.append(b); } return el; }
// Florence's morning stays in view, with the child's last two mornings beside it
const shownMornings = () => { const n = S.mornings.length; return n <= 3 ? S.mornings.map((_, i) => i) : [0, n - 2, n - 1]; };

// ---- step 1: meet the travellers ----------------------------------------------------------------------------------------------------------------
function meet() { S.busy = false; names(true); rail(false); clock(LEAVES - 15, false); R.mood(0); glide(R.VIEWS.table, 0.1);
  const go = btn('Plan a bus route', 'sun', ask); go.disabled = true;
  ui({ step: 'Who needs to travel this morning?', say: ['These twelve people all need to be somewhere before the bell rings at 09:00.', 'Click three people to see where each one is going.'], tray: [go] });
  taps((p) => { beep(520 + S.met.size * 60); S.met.add(p.id); p.mark.visible = false; showThread(p); says([`This is ${p.who}, from ${PLACE_NAMES[p.homeName]}. ${cap(p.who)} must be at ${PLACE_NAMES[p.to]} before the bell rings at 09:00.`, S.met.size < 3 ? 'Click another person.' : 'You can click more people, or plan a bus route.']); if (S.met.size >= 3) go.disabled = false; });
  for (const p of Object.values(R.pegs)) p.mark.visible = true; }

// ---- step 2: ask Florence for a route ---------------------------------------------------------------------------------------------------------------
function ask() { taps(null); showThread(null); const go = btn('Run the morning', 'sun big', () => runMorning(S.word === 0 ? 'Florence\'s fast route' : 'Florence\'s route past every home')); go.disabled = S.word === undefined;
  let open = S.word === undefined;   // the word buttons show until a word is chosen; a click on the gap brings them back
  const draw = () => { const [sen, words] = sentenceRow(SENTENCE, [S.word], 0, () => { open = true; draw(); }, (gap, k) => { S.word = k; open = false; beep(600); setPins(FLORENCE[ROUTES[k]]); go.disabled = false; says([SAID[k]]); draw(); }); setTray(open ? [sen, words] : [sen, go]); };
  ui({ step: 'Ask Florence for a route', say: ['The bus leaves the bridge at 08:00. Choose the words, and I will suggest a route.'], tray: [] }); draw(); }

// ---- step 3: run the morning -----------------------------------------------------------------------------------------------------------------------
async function runMorning(title) { if (S.busy) return; S.busy = true; progress = 0; const me = run, m = morning(pinsNow()), total = m.path[m.path.length - 1].minute + PER_STOP - LEAVES; last = m; R.edit.on = false; R.showMarks(false); R.lightPaths(null); taps(null); names(false); rail(false); R.mood(0);
  ui({ step: 'The morning is running', say: ['The bus leaves the bridge at 08:00. The bell rings at 09:00.'], tray: [] }); glide(R.VIEWS.table, 0.8); sendHome(0.4); clock(LEAVES, false); await wait(0.6); if (me !== run) return;
  // everyone who can walk to a stop goes to it and waits there
  for (const st of m.stops) st.on.forEach((id, i) => R.hop(R.pegs[id], R.queueSpot(st.id, i), 0.5 + i * 0.04)); await wait(1); if (me !== run) return;
  const riders = [], there = {}; let rung = false;
  let five = 0; const tick = (minute) => { progress = (minute - LEAVES) / total; if (Math.floor(minute / 5) !== five) { five = Math.floor(minute / 5); beep(rung ? 240 : 320, 0.04, 'sine', 0.03); } if (!rung && minute >= BELL) { rung = true; R.ring(); chime(); setTimeout(chime, 450); for (const r of riders) if (r) r.arms(false); R.mood(m.late ? -1 : 1); says([m.late ? 'The bell has rung, and the bus is still on its way.' : 'The bell has rung.']); } clock(minute, rung); };
  const ride = () => { riders.forEach((p, i) => { if (p) p.g.position.set(...R.seat(i)); }); };
  for (let i = 1; i < m.path.length; i++) { const a = m.path[i - 1], b = m.path[i], t0 = a.leaves ?? a.minute, ax = R.X(a.at[0]), az = R.Z(a.at[1]), bx = R.X(b.at[0]), bz = R.Z(b.at[1]); R.bus.rotation.y = Math.atan2(-(bz - az), bx - ax);
    await tw(SEC * (b.minute - t0), (k) => { R.bus.position.x = ax + (bx - ax) * k; R.bus.position.z = az + (bz - az) * k; ride(); tick(t0 + (b.minute - t0) * k); }); if (me !== run) return;
    if (!b.stop) continue; const st = m.stops.find((q) => q.id === b.stop); beep(440, 0.08);
    for (const id of st.off) { const p = R.pegs[id], k = riders.indexOf(p); riders[k] = null; there[p.to] = (there[p.to] || 0) + 1; p.arms(!rung); R.hop(p, R.thereSpot(p.to, there[p.to] - 1), 0.55); }
    for (const id of st.on) { const p = R.pegs[id]; let k = riders.indexOf(null); if (k < 0) k = riders.length; riders[k] = p; R.hop(p, R.seat(k), 0.5, 0.9); }
    if (st.off.length && !rung) beep(780, 0.1);
    await tw(SEC * PER_STOP, (k) => tick(st.arrives + PER_STOP * k)); if (me !== run) return; }
  if (!rung) { const from = Math.max(LEAVES, m.ends); await tw(Math.min(2.2, 0.2 + (BELL - from) * 0.06), (k) => tick(from + (BELL - from) * k)); if (me !== run) return; tick(BELL); }
  await wait(1.2); if (me !== run) return; S.mornings.push({ title: S.mornings.length ? `Your route, morning ${S.mornings.length + 1}` : title, m, pins: m.pins }); S.busy = false;
  if (S.mornings.length === 1) found(m); else lineUp(m); }

// ---- step 4: who did not get there? (after the first morning only) -------------------------------------------------------------------------------------
function found(m) { const out = m.people.filter((p) => p.result !== 'onTime'); if (!out.length) return lineUp(m); R.mood(-1);
  const go = btn('Line everyone up', 'sun', () => lineUp(m));
  ui({ step: 'Who did not get there?', say: [`The bus finished its route at ${clockText(m.ends)}. Some people are not where they needed to be.`, 'Click one of them to hear what happened.'], tray: [go] });
  taps((p) => { const r = m.people.find((q) => q.id === p.id); beep(r.result === 'onTime' ? 700 : 330); p.mark.visible = false; talk(spoke(r), [p.g.position.x, p.g.position.y + 2.9, p.g.position.z]); says([`${cap(p.who)} says: "${spoke(r)}"`]); });
  for (const p of out) { const g = R.pegs[p.id]; g.mark.visible = true; } }

// ---- step 5: the people line up on the rail, and the mornings stand side by side -------------------------------------------------------------------------
async function lineUp(m) { const me = run; taps(null); R.mood(0); rail(true); ui({ step: 'The morning on the rail', say: ['Everyone is walking to the rail.'], tray: [] }); glide(R.VIEWS.rail, 1.4);
  for (const part of ['onTime', 'late', 'home']) { const list = m.people.filter((p) => p.result === part); list.forEach((p, i) => { const g = R.pegs[p.id]; g.arms(part === 'onTime'); R.hop(g, R.railSpot(part, i, list.length), 0.8 + i * 0.05, 2); }); }
  await wait(1.5); if (me !== run) return; beep(660); if (m.home === 0 && m.late === 0) R.mood(1);
  taps((p) => { const r = m.people.find((q) => q.id === p.id); beep(600); talk(spoke(r), [p.g.position.x, p.g.position.y + 2.9, p.g.position.z]); });
  const n = S.mornings.length, first = n === 1, change = btn(first ? 'Change the route' : 'Change the route again', first ? 'sun' : '', edit);
  if (first) { const keep = btn('Keep this route', '', () => keepRoute(0)); keep.dataset.keep = 0;
    ui({ step: 'The first morning', say: [report(m), 'The route is yours now. You can move the pins and run the morning again.'], tray: [change, keep] }); return; }
  const shown = shownMornings();
  ui({ step: 'What changed?', say: ['What changed?', 'No route gets all twelve people there on time. Which morning would you keep?'], tray: [...shown.map((i) => card(i, true, i === n - 1)), change] }); $('tray').classList.add('cards'); }

// ---- step 6: the route is the child's own ---------------------------------------------------------------------------------------------------------
function edit() { const me = run; taps(null); rail(false); names(true); R.mood(0); glide(R.VIEWS.table, 1.2); sendHome(0.7); clock(LEAVES - 15, false);
  const go = btn('Run the morning', 'sun big', () => runMorning()), back = btn('Put Florence\'s pins back', '', () => { beep(400); setPins(S.mornings[0].pins); tell(null); });
  const tell = (o) => { const n = S.pins.size; go.disabled = n === 0; says(['Click a yellow place to plant a pin. Click a pin to pull it out. Every stop makes the ride longer for everyone on the bus.',
    o ? (o.pinned ? `The ${o.name} stop is on the route. Its footpath goes to ${[...new Set(o.serves.map((id) => PLACE_NAMES[id]))].join(' and ')}.` : `The ${o.name} stop is off the route.`) : `Your route has ${n} ${n === 1 ? 'stop' : 'stops'}.`]); };
  ui({ step: 'Make the route your own', say: [], tray: [back, go] }); tell(null);
  R.edit.tap = (o) => { if (me !== run || S.busy) return; const on = !S.pins.has(o.id); if (on) S.pins.add(o.id); else S.pins.delete(o.id); beep(on ? 720 : 380, 0.1); R.setPin(o.id, on); R.setRibbon(morning(pinsNow()).path); tell(o); };
  R.edit.on = true; R.showMarks(true); }

// ---- step 7: the child keeps a route and makes the line theirs ---------------------------------------------------------------------------------------
function keepRoute(i) { const { m } = S.mornings[i]; S.kept = m; R.edit.on = false; R.showMarks(false); taps(null); rail(false); names(false); setPins(m.pins, false); sendHome(0.7); glide(R.VIEWS.table, 1.2); writeRoute(m); chime(); R.mood(1); clock(LEAVES - 15, false);
  const paint = () => { R.lineMat.color.set(COLOURS[S.colour][1]); const cs = COLOURS.map(([name, c], k) => { const b = btn(name, k === S.colour ? 'sun' : '', () => { S.colour = k; beep(500 + k * 80); paint(); }); b.insertAdjacentHTML('afterbegin', `<i class="sw2" style="background:${c}"></i>`); return b; });
    const ns = NAMES.map((name, k) => btn(name, k === S.name ? 'sun' : '', () => { S.name = k; beep(560 + k * 80); paint(); }));
    const a = document.createElement('div'), b = document.createElement('div'); a.className = b.className = 'pick'; a.innerHTML = '<span>Colour</span>'; a.append(...cs); b.innerHTML = '<span>Name</span>'; b.append(...ns);
    const both = document.createElement('div'); both.className = 'picks'; both.append(a, b); setTray([both, btn('See your bus', 'sun', street)]); $('tray').classList.add('cards'); };
  ui({ step: 'Your bus line', say: ['You kept this route.', 'Choose a colour and a name for your line.'], tray: [] }); paint(); }

// ---- the last picture: the real bus in the real street ---------------------------------------------------------------------------------------------
const NEXT = window.parent !== window ? QS.get('next') : null;
const tellGame = (what) => { if (!NEXT) return; try { window.parent.postMessage({ cityStreetsPart: what, part: 'build-the-network' }, '*'); } catch (e) { /* the game page is not there */ } };
async function street() { const m = S.kept, name = NAMES[S.name], colour = COLOURS[S.colour];
  ui({ step: 'Your bus is on its way', say: ['The first bus of the morning has left the depot. Here it comes along Cross Street.'], tray: [] });
  await showStreet({ m, name, colour: colour[1], share: (k) => { streetShare = k; } }); jingle();
  const again = btn('Play again', NEXT ? '' : 'sun', () => location.reload()), tray = [again]; if (NEXT) tray.push(btn(NEXT, 'sun', () => tellGame('next')));
  ui({ step: name, say: [`This is your bus line, ${name}. It calls at ${m.stops.length} ${m.stops.length === 1 ? 'stop' : 'stops'}, and it ${m.servesFarHomes ? 'goes down the long road' : 'does not go'} to the far homes.`, 'When things change in the district, the route will need testing again.'], tray }); tellGame('end'); }

// ---- for the script that plays the part through (play.mjs): where things are on the page -----------------------------------------------------------
window.part = { S, R, get busy() { return S.busy; }, get progress() { return progress; }, get street() { return streetShare; },
  at(kind, id) { const r = $('c').getBoundingClientRect(), q = kind === 'peg' ? R.pegs[id].g.position : { x: R.stops[id].x, y: BY, z: R.stops[id].z }; return project(q.x, q.y + (kind === 'peg' ? 1.2 : 0.9), q.z, r); } };
// "?street" opens the last picture at once, with Florence's fast route in green, for checking only
if (QS.has('street')) { setPins(FLORENCE.fast, false); S.kept = morning(pinsNow()); S.colour = 2; S.name = 1; street(); } else { setPins([], false); meet(); }

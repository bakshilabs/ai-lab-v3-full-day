// "Build the Bus Network", a playable part of City Streets. The child tests Florence's route on a wooden model, moves the stop pins, runs the
// morning again and chooses which route to keep. This file is the order of the steps and the words. The room is in room.js, the rules of the
// morning are in model.js, and the last picture, in the real street, is in street.js.
// Every word a child reads here is a placeholder. Florence does what she is asked and reports what happened; she never says which route is better.
import { $, btn, ui, says, setTray, setPlace, sentenceRow, esc } from '../../level-kit/shell.js';
import { setScene, start, tw, wait, glide, run, hover, project, QS, THREE } from '../../level-kit/stage.js';
import { beep, chime, jingle } from '../../level-kit/sound.js';
import { glass, found as award } from '../../discovery/discovery.js'; import { DISCOVERIES } from '../district/discoveries.js';   // the discovery glass in Florence's band (../game/PART-2-PLAN.md, section 3)
import { trial, bright, music } from '../game/engage-round.js';   // the music that listens (../game/ENGAGE-NOTES.md)
import { buildRoom, SHIRT, BY } from './room.js';
import { STOPS, PLACE_NAMES, FLORENCE, LEAVES, BELL, PER_STOP, morning, clockText } from './model.js';
import { showStreet } from './street.js';

setPlace({ number: 2, town: 'City Streets', level: 'Plan the Bus Route', label: 'This is a trial part. Its words are placeholders.' });

// ---- the record that the parts of City Streets pass on. This part writes only `route` -----------------------------------------------------
const KEY = 'citystreets.v1';
const readRecord = () => { try { const r = JSON.parse(localStorage.getItem(KEY) || '{}'); return r && typeof r === 'object' ? r : {}; } catch (e) { return {}; } };
const writeRoute = (m) => { try { const r = readRecord(); r.route = { stops: m.stops.map((s) => s.name), servesFarHomes: m.servesFarHomes }; localStorage.setItem(KEY, JSON.stringify(r)); } catch (e) { /* the part goes on without the record */ } };

// ---- the words (placeholders) -------------------------------------------------------------------------------------------------------------
const SENTENCE = ['Florence, please suggest a bus route that', ['gets people there fast', 'goes past every home'], '.'];
const ROUTES = ['fast', 'everyHome'];
const SAID = ['This route is fast. Every stop on it is used, and the bus stays off the long road. That is what you asked for. Start the morning to see who it helps.',
  'This route has a stop beside every group of homes. That is what you asked for. Start the morning to see who gets there before the bell.'];
const COLOURS = [['Red', '#e5412f'], ['Blue', '#2f7fd6'], ['Green', '#1f9d57'], ['Orange', '#f08a1c']], NAMES = ['The River Line', 'The Clock Tower Line', 'The Morning Line'];
const cap = (t) => t[0].toUpperCase() + t.slice(1), n2w = ['Nobody', 'One person', 'Two people', 'Three people', 'Four people', 'Five people', 'Six people', 'Seven people', 'Eight people', 'Nine people', 'Ten people', 'Eleven people', 'Twelve people'];
const was = (n) => (n < 2 ? 'was' : 'were');
const report = (m) => `${n2w[m.onTime]} arrived on time. ${n2w[m.late]} ${was(m.late)} late. ${n2w[m.home]} ${was(m.home)} left at home.`;
const spoke = (p) => p.result === 'home' ? (p.why === 'noStopAtHome' ? 'No bus stopped near my home. I am still at my door.' : `The bus did not stop near ${PLACE_NAMES[p.to]}, so I could not go.`)
  : p.result === 'late' ? `I got to ${PLACE_NAMES[p.to]} at ${clockText(p.arrives)}. That was ${p.arrives - BELL} minutes after the bell.` : `I got to ${PLACE_NAMES[p.to]} at ${clockText(p.arrives)}, before the bell.`;
// what happened, said about people and minutes, so that a count is never the whole story
const story = (m) => { const out = [], late = m.people.filter((p) => p.result === 'late'), home = m.people.filter((p) => p.result === 'home'), far = home.filter((p) => p.home === 'farHomes').length;
  if (late.length) { const a = Math.min(...late.map((p) => p.arrives - BELL)), b = Math.max(...late.map((p) => p.arrives - BELL)); out.push(`${n2w[late.length]} got off the bus after the bell, ${a === b ? `${a} minutes late` : `between ${a} and ${b} minutes late`}.`); }
  if (far) out.push(`${n2w[far]} at the far homes had no bus.`); if (home.length - far) out.push(`${n2w[home.length - far]} from the river homes could not ride to where they needed to be.`);
  return out.length ? out.join(' ') : 'Everyone who rode the bus got there before the bell.'; };

// ---- the room and what is on the table ----------------------------------------------------------------------------------------------------
const R = buildRoom(), s = R.s; setScene(s); start();
const SEC = 0.3;                                                    // seconds of play for one minute of the morning
const S = { pins: new Set(), mornings: [], held: 0, word: undefined, met: new Set(), busy: false, colour: 0, name: 0, kept: null };
let progress = 0, streetShare = 0;
const pinsNow = () => STOPS.filter((st) => S.pins.has(st.id)).map((st) => st.id);
const setPins = (ids, lively = true) => { S.pins = new Set(ids); for (const st of STOPS) R.setPin(st.id, S.pins.has(st.id), lively); R.setRibbon(morning(pinsNow()).path); };
const clock = (minute, rung) => R.setClock(clockText(Math.floor(minute)), rung ? 'The bell has rung' : 'The bell rings at 09:00', rung);
const names = (on) => { for (const p of R.names) p.hide = !on; }, rail = (on) => { for (const p of Object.values(R.signs)) p.hide = !on; };
// signs that this file puts on the table: the time at each stop, how late people are, and what people say. tag(key, html, pos, cls) shows one, and tag(key) hides it
const tags = {}; const tag = (key, html, pos, cls = '') => { let p = tags[key]; if (!p) { const el = document.createElement('i'); p = tags[key] = { el, pos: new THREE.Vector3(), hide: true }; s.plates.push(p); $('plates').append(el); } if (!html) { p.hide = true; return; } p.el.className = `plate ${cls}`; p.el.innerHTML = html; p.pos.set(...pos); p.hide = false; };
// repair 1 Dec 2026: a worried sentence that would cover a time sign is moved until the time can be read
// repair 2 Dec 2026: lifting it alone could not always find room, so the sentence now takes the nearest free place on the screen (upwards first) that
// touches no time sign, no pill at the top and not the wall clock. It is used for the sentences of clicked people too
const CLOCK_FACE = [[11.75, 0.2, -18.38], [23.25, 5.95, -18.38]];   // two corners of the clock's face, as room.js builds it
const near = (a, b, m = 4) => b.right > b.left && a.left < b.right + m && b.left < a.right + m && a.top < b.bottom + m && b.top < a.bottom + m, seen = (e) => e.offsetParent !== null && getComputedStyle(e).display !== 'none';
const clockBox = () => { const r = $('c').getBoundingClientRect(), [x0, y0] = project(...CLOCK_FACE[0], r), [x1, y1] = project(...CLOCK_FACE[1], r); return { left: Math.min(x0, x1), right: Math.max(x0, x1), top: Math.min(y0, y1), bottom: Math.max(y0, y1) }; };
const SPOTS = []; for (let dy = -200; dy <= 80; dy += 8) for (let dx = -280; dx <= 280; dx += 8) SPOTS.push([dx, dy, Math.abs(dx) + Math.abs(dy) * (dy > 0 ? 1.6 : 1)]); SPOTS.sort((p, q) => p[2] - q[2]);
const clearOfTimes = async (t, live = () => true) => { if (!t) return; t.el.style.margin = ''; for (let n = 0; n < 2; n++) await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))); if (t.hide || !live() || !seen(t.el)) return;
  t.el.style.margin = ''; const a = t.el.getBoundingClientRect(), V = $('c').getBoundingClientRect();
  const times = [...document.querySelectorAll('.plate.time')].filter(seen).map((e) => e.getBoundingClientRect()), others = [...[...document.querySelectorAll('.top .chip, .top .step, .top .trial')].map((e) => e.getBoundingClientRect()), clockBox()];
  for (const [dx, dy] of SPOTS) { const b = { left: a.left + dx, right: a.right + dx, top: a.top + dy, bottom: a.bottom + dy }; if (b.left < V.left + 6 || b.right > V.right - 6 || b.top < V.top + 6 || b.bottom > V.bottom - 6) continue;
    if (times.some((q) => near(b, q)) || others.some((q) => near(b, q, 3))) continue; if (dx || dy) { t.el.style.marginLeft = `${dx}px`; t.el.style.marginTop = `${dy}px`; } return; } };
const clearTags = (kind = '') => { for (const k of Object.keys(tags)) if (k.startsWith(kind)) tags[k].hide = true; };
// repair 2 Dec 2026: what a clicked person says gets the same move as a worried sentence, so that no bubble covers a time sign. Each new sentence stops the lift of the one before
const talk = (text, pos) => { tag('say:one', text && esc(text), pos, 'talk'); const t = tags['say:one'], n = t.seq = (t.seq || 0) + 1; t.el.style.margin = ''; if (text) clearOfTimes(t, () => t.seq === n); };
const taps = (fn) => { for (const p of Object.values(R.pegs)) { p.tap = fn; p.mark.visible = false; } if (!fn) talk(''); };
// the thread from a person to the place they need: a row of pale beads in an arc
const thread = new THREE.Group(); R.g.add(thread);
const beadMat = new THREE.MeshBasicMaterial({ color: '#fffdf2' }), beadGeo = new THREE.BoxGeometry(0.28, 0.28, 0.28);
const showThread = (p) => { thread.clear(); if (!p) return; const a = [p.g.position.x, 2.6, p.g.position.z], b = R.doorOf(p.to), n = 26; for (let k = 1; k < n; k++) { const t = k / n, m = new THREE.Mesh(beadGeo, beadMat); m.position.set(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t + Math.sin(t * Math.PI) * 2.4, a[2] + (b[2] - a[2]) * t); thread.add(m); } };
const sendHome = (sec = 0.5) => { clearTags(); for (const p of Object.values(R.pegs)) { p.arms(false); p.size(1); R.hop(p, p.home, sec, 1); } R.bus.position.set(R.X(4), BY + 0.1, R.Z(11)); R.bus.rotation.y = 0; };
const onRail = (m, sec = 0.8) => { for (const part of ['onTime', 'late', 'home']) { const list = m.people.filter((p) => p.result === part); list.forEach((p, i) => { const g = R.pegs[p.id]; g.arms(part === 'onTime'); g.size(1); R.hop(g, R.railSpot(part, i, list.length), sec + i * 0.05, 2); }); } };
s.tick = (t) => { if (R.edit.on) R.lightPaths(hover && hover.stop ? hover.stop.id : null); for (const p of Object.values(R.pegs)) if (p.mark.visible) { p.mark.position.y = 2.15 + Math.sin(t * 4 + p.home[0]) * 0.12; p.mark.rotation.y = t * 2; }
  for (const o of Object.values(R.stops)) { o.arrow.visible = R.edit.on && !o.pinned; if (o.arrow.visible) { o.arrow.position.y = BY + 1.5 + Math.sin(t * 3 + o.x) * 0.2; o.arrow.rotation.y = t * 1.5; } } };

// ---- the cards of two mornings, side by side in the band: people in three rows, large enough to count ---------------------------------------
const FIG = (c) => `<svg class="pg" viewBox="0 0 12 18" aria-hidden="true"><rect x="2" y="7" width="8" height="10" rx="1.5" fill="${c}" stroke="#1f2a44" stroke-width="1.2"/><rect x="2.6" y="0.8" width="6.8" height="6.4" rx="1.5" fill="#f8e0bc" stroke="#1f2a44" stroke-width="1.2"/></svg>`;
const row = (label, list) => `<div class="mrow3"><span>${esc(label)}</span><span class="figs">${list.map((p) => FIG(SHIRT[p.id])).join('')}</span><em>${list.length}</em></div>`;
function card(i, title, keep) { const { m } = S.mornings[i], el = document.createElement('div'); el.className = `mcard${keep ? '' : ' now'}`; el.dataset.alive = 'panel';
  el.innerHTML = `<b>${esc(title)}</b><small>${m.stops.length} ${m.stops.length === 1 ? 'stop' : 'stops'}. The bus finished at ${clockText(m.ends)}.</small>${row('On time', m.people.filter((p) => p.result === 'onTime'))}${row('Late', m.people.filter((p) => p.result === 'late'))}${row('Left at home', m.people.filter((p) => p.result === 'home'))}`;
  if (keep) { const b = btn('Keep this morning', 'sun', () => choose(i)); b.dataset.keep = i; el.append(b); } return el; }

// ---- step 1: meet the travellers ----------------------------------------------------------------------------------------------------------------
function meet() { S.busy = false; names(true); rail(false); clock(LEAVES - 15, false); R.mood(0); glide(R.VIEWS.table, 0.1);
  const go = btn('Plan a bus route', 'sun', ask); go.disabled = true;
  ui({ step: 'Who needs to travel this morning?', say: ['These twelve people all need to be somewhere before the bell rings at 09:00.', 'Click three people to see where each one is going.'], tray: [go] });
  taps((p) => { beep(520 + S.met.size * 60); S.met.add(p.id); p.mark.visible = false; showThread(p); if (S.met.size === 3) award(DISCOVERIES, 'route.people', { at: window.part.at('peg', p.id) }); says([`This is ${p.who}, from ${PLACE_NAMES[p.homeName]}. ${cap(p.who)} must be at ${PLACE_NAMES[p.to]} before the bell.`, S.met.size < 3 ? 'Click another person.' : 'You can click more people, or plan a bus route.']); if (S.met.size >= 3) go.disabled = false; });
  for (const p of Object.values(R.pegs)) p.mark.visible = true; }

// ---- step 2: ask Florence for a route ---------------------------------------------------------------------------------------------------------------
function ask() { taps(null); showThread(null); const go = btn('Start the morning', 'sun big', () => runMorning(S.word === 0 ? 'Florence\'s fast route' : 'Florence\'s route past every home')); go.disabled = S.word === undefined;
  let open = S.word === undefined;   // the word buttons show until a word is chosen; a click on the gap brings them back
  const draw = () => { const [sen, words] = sentenceRow(SENTENCE, [S.word], 0, () => { open = true; draw(); }, (gap, k) => { S.word = k; open = false; beep(600); setPins(FLORENCE[ROUTES[k]]); go.disabled = false; says([SAID[k]]); draw(); }); setTray(open ? [sen, words] : [sen, go]); };
  ui({ step: 'Ask Florence for a route', say: ['The bus leaves the bridge at 08:00. Choose the words, and I will suggest a route.'], tray: [] }); draw(); }

// ---- step 3: run the morning -----------------------------------------------------------------------------------------------------------------------
// Every stop keeps a sign with the time the bus reached it, so the cost of each stop and each side road can be read off the table afterwards.
async function runMorning(title) { if (S.busy) return; S.busy = true; trial(); progress = 0; const me = run, m = morning(pinsNow()), total = m.path[m.path.length - 1].minute + PER_STOP - LEAVES; R.edit.on = false; R.showMarks(false); R.lightPaths(null); taps(null); names(false); rail(false); R.mood(0);
  ui({ step: 'The morning is running', say: ['The bus leaves the bridge at 08:00. It waits four minutes at every stop. The bell rings at 09:00.'], tray: [] }); glide(R.VIEWS.table, 0.8); sendHome(0.4); clock(LEAVES, false); await wait(0.6); if (me !== run) return;
  // everyone who can walk to a stop goes to it and waits there
  for (const st of m.stops) st.on.forEach((id, i) => R.hop(R.pegs[id], R.queueSpot(st.id, i), 0.5 + i * 0.04)); await wait(1); if (me !== run) return;
  const riders = [], there = {}; let rung = false, five = 0;
  const tick = (minute) => { progress = (minute - LEAVES) / total; if (Math.floor(minute / 5) !== five) { five = Math.floor(minute / 5); beep(rung ? 240 : 320, 0.04, 'sine', 0.03); }
    if (!rung && minute >= BELL) { rung = true; R.ring(); chime(); setTimeout(chime, 450); for (const r of riders) if (r) r.arms(false); R.mood(m.late ? -1 : 1); says([m.late ? 'The bell has rung, and the bus is still on its way.' : 'The bell has rung.']); } clock(minute, rung); };
  const ride = () => { riders.forEach((p, i) => { if (p) p.g.position.set(...R.seat(i)); }); };
  for (let i = 1; i < m.path.length; i++) { const a = m.path[i - 1], b = m.path[i], t0 = a.leaves ?? a.minute, ax = R.X(a.at[0]), az = R.Z(a.at[1]), bx = R.X(b.at[0]), bz = R.Z(b.at[1]); R.bus.rotation.y = Math.atan2(-(bz - az), bx - ax);
    await tw(SEC * (b.minute - t0), (k) => { R.bus.position.x = ax + (bx - ax) * k; R.bus.position.z = az + (bz - az) * k; ride(); tick(t0 + (b.minute - t0) * k); }); if (me !== run) return;
    if (!b.stop) continue; const st = m.stops.find((q) => q.id === b.stop), o = R.stops[st.id], late = st.arrives > BELL, when = `<b>${clockText(st.arrives)}</b>`; beep(440, 0.08);
    const at = [o.x + 0.95, BY + 1.75, o.z];   // the sign sits where the flag of the pin is, so that it covers nothing but its own flag
    tag(`time:${st.id}`, `${when}<small>waits 4 minutes</small>`, at, `time${late ? ' late' : ''}`);
    for (const id of st.off) { const p = R.pegs[id], k = riders.indexOf(p); riders[k] = null; there[p.to] = (there[p.to] || 0) + 1; p.arms(!late); p.size(1); const spot = R.thereSpot(p.to, there[p.to] - 1); R.hop(p, spot, 0.55); }
    for (const id of st.on) { const p = R.pegs[id]; let k = riders.indexOf(null); if (k < 0) k = riders.length; riders[k] = p; p.size(0.62); R.hop(p, R.seat(k), 0.5, 0.9); }
    if (st.off.length && !late) beep(780, 0.1);
    await tw(SEC * PER_STOP * 1.5, (k) => tick(st.arrives + PER_STOP * k)); if (me !== run) return;
    tag(`time:${st.id}`, late && st.off.length ? `<b>${clockText(st.arrives)}, ${st.arrives - BELL} ${st.arrives - BELL === 1 ? 'minute' : 'minutes'} late</b>` : when, at, `time${late ? ' late' : ''}`); }   // a late sign says how late, and grows to the right of its pin so that it covers no people
  if (!rung) { const from = Math.max(LEAVES, m.ends); await tw(Math.min(2.2, 0.2 + (BELL - from) * 0.06), (k) => tick(from + (BELL - from) * k)); if (me !== run) return; tick(BELL); }
  await wait(1.2); if (me !== run) return; S.mornings.push({ title: S.mornings.length ? `Your route, morning ${S.mornings.length + 1}` : title, m, pins: m.pins }); S.busy = false; found(m); }

// ---- step 4: who did not get there? The people left at home speak without being asked, and the late ones show how late they were ----------------------
function found(m) { const out = m.people.filter((p) => p.result !== 'onTime'); R.mood(out.length ? -1 : 1);
  const go = btn('Line everyone up', 'sun', () => lineUp(m)), seen = new Set();
  for (const p of m.people) { if (p.result !== 'home' || seen.has(p.home + p.why + p.to)) continue; seen.add(p.home + p.why + p.to); const g = R.pegs[p.id].g.position;
    tag(`say:${p.id}`, esc(p.why === 'noStopAtHome' ? 'No bus came near our homes.' : `The bus did not stop near ${PLACE_NAMES[p.to]}.`), [g.x, g.y + 3, g.z], 'talk worry'); clearOfTimes(tags[`say:${p.id}`]); }
  ui({ step: 'Who did not get there?', say: [`The bus finished its route at ${clockText(m.ends)}. ${story(m)}`, 'Click a person to hear what happened to them.'], tray: [go] });
  taps((p) => { const r = m.people.find((q) => q.id === p.id); beep(r.result === 'onTime' ? 700 : 330); p.mark.visible = false; clearTags('say:'); talk(spoke(r), [p.g.position.x, p.g.position.y + 3, p.g.position.z]); says([`${cap(p.who)} says: "${spoke(r)}"`]); });
  for (const p of out) R.pegs[p.id].mark.visible = true; }

// ---- step 5: the people line up on the rail, and two mornings stand side by side -------------------------------------------------------------------------
async function lineUp(m) { const me = run; taps(null); clearTags('say:'); clearTags('late:'); R.mood(0); rail(true); ui({ step: 'Who was on time?', say: ['Everyone is lining up in three groups: On time, Late and Left at home.'], tray: [] }); glide(R.VIEWS.rail, 1.4);
  onRail(m); await wait(1.5); if (me !== run) return; beep(660);
  taps((p) => { const r = S.mornings[S.shown].m.people.find((q) => q.id === p.id); beep(600); talk(spoke(r), [p.g.position.x, p.g.position.y + 3, p.g.position.z]); });
  const n = S.mornings.length; S.shown = n - 1;
  if (n === 1) { S.held = 0; return settled('The first morning', [report(m), 'The route is yours now. You can move the bus stops and start the morning again.']); }
  ui({ step: 'Which morning would you keep?', say: ['No route gets all twelve people there on time.'], tray: [card(S.held, S.held ? `Morning ${S.held + 1}, the one you kept` : S.mornings[0].title, true), card(n - 1, `Morning ${n}, your new route`, true)] }); $('tray').classList.add('cards');
  // somebody who was late or left at home in the morning the child was keeping is on time now
  const was = S.mornings[S.held].m.people; if (S.held !== n - 1 && was.some((q) => q.result !== 'onTime' && m.people.find((r) => r.id === q.id).result === 'onTime')) award(DISCOVERIES, 'route.better', { at: $('tray').querySelectorAll('.mcard')[1] }); }
// the child keeps one of the two mornings. Its people go to the rail and its pins go back on the table
function choose(i) { const { m, pins } = S.mornings[i]; chime(); S.held = i; if (S.shown !== i) { S.shown = i; talk(''); onRail(m, 0.6); } setPins(pins, false); R.mood(1);
  settled('The morning you are keeping', [`You are keeping ${i ? `morning ${i + 1}` : 'Florence\'s morning'}. ${report(m)}`, 'You can change the route again, or make this your bus line.']); }
function settled(step, say) { const first = S.mornings.length === 1, change = btn(first ? 'Change the route' : 'Change the route again', first ? 'sun' : '', edit), mine = btn('This is my bus line', first ? '' : 'sun', () => keepRoute(S.held)); mine.dataset.mine = 1;
  ui({ step, say, tray: [change, mine] }); }

// ---- step 6: the route is the child's own ---------------------------------------------------------------------------------------------------------
function edit() { const me = run; taps(null); rail(false); names(true); R.mood(0); glide(R.VIEWS.table, 1.2); sendHome(0.7); clock(LEAVES - 15, false); setPins(S.mornings[S.held].pins, false);
  const go = btn('Start the morning', 'sun big', () => { const now = [...pinsNow()].sort().join(); if (S.mornings.every((q) => [...q.pins].sort().join() !== now)) { const b = R.bus.position; award(DISCOVERIES, 'route.second', { at: project(b.x, b.y + 0.6, b.z, $('c').getBoundingClientRect()) }); } runMorning(); }), back = btn('Put Florence\'s stops back', '', () => { beep(400); setPins(S.mornings[0].pins); tell(null); });
  const tell = (o) => { const n = S.pins.size; go.disabled = n === 0; says(['Click a yellow place to put a bus stop there. Click a bus stop to take it away. Every stop makes the ride longer for everyone on the bus.',
    o ? (o.pinned ? `The ${o.name} stop is on the route. Its footpath goes to ${[...new Set(o.serves.map((id) => PLACE_NAMES[id]))].join(' and ')}.` : `The ${o.name} stop is off the route.`) : `Your route has ${n} ${n === 1 ? 'stop' : 'stops'}.`]); };
  ui({ step: 'Make the route your own', say: [], tray: [back, go] }); tell(null);
  R.edit.tap = (o) => { if (me !== run || S.busy) return; const on = !S.pins.has(o.id); if (on) S.pins.add(o.id); else S.pins.delete(o.id); beep(on ? 720 : 380, 0.1); R.setPin(o.id, on); R.setRibbon(morning(pinsNow()).path); tell(o); };
  R.edit.on = true; R.showMarks(true); }

// ---- step 7: the child makes the line theirs ---------------------------------------------------------------------------------------------------------
function keepRoute(i) { const { m } = S.mornings[i]; S.kept = m; R.edit.on = false; R.showMarks(false); taps(null); rail(false); names(false); setPins(m.pins, false); sendHome(0.7); glide(R.VIEWS.table, 1.2); writeRoute(m); music({ mood: 'low' }); /* the first change the child keeps */ chime(); R.mood(1); clock(LEAVES - 15, false);
  const paint = () => { R.lineMat.color.set(COLOURS[S.colour][1]); const cs = COLOURS.map(([name, c], k) => { const b = btn(name, k === S.colour ? 'sun' : '', () => { S.colour = k; beep(500 + k * 80); paint(); }); b.insertAdjacentHTML('afterbegin', `<i class="sw2" style="background:${c}"></i>`); return b; });
    const ns = NAMES.map((name, k) => btn(name, k === S.name ? 'sun' : '', () => { S.name = k; beep(560 + k * 80); paint(); }));
    const a = document.createElement('div'), b = document.createElement('div'); a.className = b.className = 'pick'; a.innerHTML = '<span>Colour</span>'; a.append(...cs); b.innerHTML = '<span>Name</span>'; b.append(...ns);
    const both = document.createElement('div'); both.className = 'picks'; both.append(a, b); setTray([both, btn('See your bus', 'sun', street)]); $('tray').classList.add('cards'); };
  ui({ step: 'Your bus line', say: ['This is your bus line.', 'Choose a colour and a name for it.'], tray: [] }); paint(); }

// ---- the last picture: the real bus in the real street ---------------------------------------------------------------------------------------------
const NEXT = window.parent !== window ? QS.get('next') : null;
const tellGame = (what) => { if (!NEXT) return; try { window.parent.postMessage({ cityStreetsPart: what, part: 'build-the-network' }, '*'); } catch (e) { /* the game page is not there */ } };
async function street() { const m = S.kept, name = NAMES[S.name], colour = COLOURS[S.colour];
  ui({ step: 'Your bus is on its way', say: ['The first bus of the morning has left the bus garage. Here it comes along Cross Street.'], tray: [] });
  await showStreet({ m, name, colour: colour[1], share: (k) => { streetShare = k; }, hold: () => !!window.part.hold }); jingle(); bright();
  const again = btn('Play again', NEXT ? '' : 'sun', () => location.reload()), tray = [again]; if (NEXT) tray.push(btn(NEXT, 'sun', () => tellGame('next')));
  ui({ step: name, say: [`This is your bus line, ${name}. It has ${m.stops.length} ${m.stops.length === 1 ? 'stop' : 'stops'}, and it ${m.servesFarHomes ? 'goes down the long road' : 'does not go'} to the far homes.`, 'When things change in the town, the route will need testing again.'], tray }); tellGame('end'); }

// ---- for the script that plays the part through (play.mjs): where things are on the page -----------------------------------------------------------
window.part = { S, R, get busy() { return S.busy; }, get progress() { return progress; }, get street() { return streetShare; }, record: () => { try { return localStorage.getItem(KEY); } catch (e) { return null; } },
  at(kind, id) { const r = $('c').getBoundingClientRect(), q = kind === 'peg' ? R.pegs[id].g.position : { x: R.stops[id].x, y: BY, z: R.stops[id].z }; return project(q.x, q.y + (kind === 'peg' ? 1.2 : 0.9), q.z, r); } };
// "?street" opens the last picture at once, with Florence's fast route in green, for checking only
// "?try=run" and "?try=compare" jump to the child's second morning, before and after it has run, for checking only
const TRY = QS.get('try'), second = [...FLORENCE.fast, 'farHomes'];
if (QS.has('street')) { setPins(FLORENCE.fast, false); S.kept = morning(pinsNow()); S.colour = 2; S.name = 1; street(); }
else if (TRY) { names(false); clock(BELL + 13, true); S.mornings.push({ title: 'Florence\'s fast route', m: morning(FLORENCE.fast), pins: FLORENCE.fast }); setPins(second, false); if (TRY === 'run') runMorning(); else { const m = morning(second); S.mornings.push({ title: 'Your route, morning 2', m, pins: m.pins }); lineUp(m); } }
else { setPins([], false); meet(); }
glass(DISCOVERIES, { slip: 'top' });

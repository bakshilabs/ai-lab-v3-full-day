// Background music for the whole game (owner, 25 Nov 2026): each level has its own piece, which loops quietly while the level is open and fades in and out.
// The pieces are in music/: Flowerbed Fields (Zane Little Music), Summer Sunday (celestialghost8) and Summer Park (Scribe), all public domain (CC0, OpenGameArt),
// and "8 bit music on medium" by moodmode (Pixabay, free to use under the Pixabay licence), all uploaded or chosen by the owner. Two are used twice for now, as the owner asked.
// The music starts only from a click (a browser allows nothing else), and the child or the teacher can turn it off; the choice is remembered on this device.
// City Streets (game 2) uses the same file and the same four pieces: it names a piece and a volume with playPiece(), and quietens the music while its page is hidden
// with hush(). Eco Town calls only playFor(), stop(), isOn() and setOn(), which behave as they always did.
// Since 31 Dec 2026 the music can also listen to the play: dip(), rise(), mood(), layer() and stage(), at the end of this file, or the event 'engage:music' from inside a level's frame
// (docs/redesign/engagement/BUILD-PLAN.md, section E7). A game that uses none of them gets the same sound as before: no filter is put in, and nothing more is loaded.
const PIECES = ['flowerbed-fields', 'summer-park', 'summer-sunday', 'eight-bit-medium', 'flowerbed-fields', 'summer-park']; // by level: Land, Getting around, Homes, Food, Power, School
const KEY = 'eco-town-music', VOLUME = 0.22, FADE = 1.2;
let AC = null, out = null, now = null, want = null; const BUF = {}; // want is the piece that should be playing, { name, vol }, or null
let hidden = false; // the page is hidden: the music is paused, and nothing wakes it until the page shows again
let low = false; // something is being read aloud: the music is at 30 per cent of its loudness
let dipK = 1; // a dip before a test: the loudness is multiplied by this
const level = () => (low ? 0.3 : 1) * dipK;
let on = true; try { on = localStorage.getItem(KEY) !== 'off'; } catch (e) { /* remembered nowhere: music is on */ }
const ctx = () => { try { if (!AC) { AC = new (window.AudioContext || window.webkitAudioContext)(); out = AC.createGain(); out.gain.value = level(); out.connect(AC.destination); } if (AC.state === 'suspended' && !hidden) AC.resume(); } catch (e) { AC = null; } return AC; };
const load = (name) => (BUF[name] = BUF[name] || fetch(new URL(`./music/${name}.mp3`, import.meta.url)).then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(new Error('no music')))).then((b) => AC.decodeAudioData(b)));
const ramp = (g, v) => { try { const t = AC.currentTime; g.gain.cancelScheduledValues(t); g.gain.setValueAtTime(g.gain.value, t); g.gain.linearRampToValueAtTime(v, t + FADE); } catch (e) { /* no sound */ } };
function fadeOut() { if (!now) return; const { src, g } = now; now = null; try { ramp(g, 0); src.stop(AC.currentTime + FADE + 0.05); } catch (e) { /* already stopped */ } layers(); }
async function start(w) { const a = ctx(); if (!a || !w || !w.name) return;
  let buf; try { buf = await load(w.name); } catch (e) { return; } // no music file: the level plays on in silence
  if (want !== w || !on) return;
  if (now && now.name === w.name) { if (now.vol !== w.vol) { ramp(now.g, w.vol); now.vol = w.vol; fit(); layers(); } return; } // the same piece goes on playing
  fadeOut(); const src = a.createBufferSource(), g = a.createGain(); src.buffer = buf; src.loop = true; g.gain.value = 0; src.connect(g).connect(band ? band.g : out); const at = a.currentTime; src.start();
  g.gain.linearRampToValueAtTime(w.vol, a.currentTime + FADE); now = { src, g, name: w.name, vol: w.vol, at, len: buf.duration }; fit(); layers(); }
// the game calls these: a level opens, the child goes back to the town
export function playFor(level) { playPiece(PIECES[level]); }
// a piece by its name (the name of its file in music/), at a volume from 0 to 1. A piece that is already playing goes on playing and only changes its volume
export function playPiece(name, vol = VOLUME) { want = { name, vol }; if (on) start(want); }
export function stop() { want = null; fadeOut(); }
export const isOn = () => on;
export function setOn(v) { on = !!v; try { localStorage.setItem(KEY, on ? 'on' : 'off'); } catch (e) { /* not remembered */ } if (on && want) start(want); else fadeOut(); }
// the page is hidden (another tab, a minimised window) or shown again: the music pauses where it is and goes on from there
export function hush(h) { hidden = !!h; if (!AC) return; try { if (hidden) AC.suspend(); else AC.resume(); } catch (e) { /* no sound */ } }
// something is read aloud (../explorer/speak.js): all the music falls to 30 per cent in 0.3 seconds, and comes back in 0.6 seconds afterwards. speak.js tells it by the event
// 'explorer:reading', which it also sends from inside a level's frame
export function duck(v) { if (low === !!v) return; low = !!v; if (!AC) return; try { const t = AC.currentTime, g = out.gain; g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(level(), t + (low ? 0.3 : 0.6)); } catch (e) { /* no sound */ } }
if (typeof addEventListener === 'function') addEventListener('explorer:reading', (e) => duck(e.detail));
export const loudness = () => (out ? out.gain.value : null); // for checking only
// for checking only: what is playing now
export const playing = () => (now && AC ? { name: now.name, vol: now.vol, gain: now.g.gain.value, state: AC.state, time: AC.currentTime } : null);

// ---- music that listens (BUILD-PLAN.md, section E7) ----------------------------------------------------------------------------------------------------------
//   dip(k, sec), rise(sec)    everything heard here falls to k (0 is silence) and comes back. After 10 seconds it comes back by itself
//   mood(name, sec, much)     full, low, far, thin, bright, or alone (the piece is silent and the layers go on). much, from 0 to 1, is how far to go from full towards the mood. mood(null) gives it back to the stage
//   layer(name, on, sec)      pulse, shaker, drone, bells, made here in time with the piece (../engage/pieces.js). layer(name, null) gives it back to the stage
//   stage(n)                  how full the music is, 0 to 3. It also clears what a level has set, so a game calls it when a level opens and when it closes
//   the event 'engage:music'  with detail { dip, sec }, { rise: sec }, { mood, sec, much }, { layer, on, sec } or { stage }
// The piece goes through its mood (loudness and filters) and then to `out`, where reading aloud and dips act. The layers go straight to `out`, so a mood never muffles them, and a dip, reading aloud and "Music off" lower them too
const MOODS = { full: {}, low: { k: 0.55 }, far: { k: 0.7, dark: 700 }, thin: { k: 0.5, bass: -15 }, bright: { k: 1.1, top: 4 }, alone: { k: 0 } };
const STAGES = [{ mood: 'far', layers: [] }, { mood: 'low', layers: [] }, { mood: 'full', layers: ['shaker'] }, { mood: 'bright', layers: ['shaker', 'bells'] }];
const LAYERS = { pulse: 0.04, shaker: 0.014, drone: 0.022, bells: 0.028 }; // how loud each layer is beside a piece at the usual volume; a quieter piece has quieter layers
const OPEN = 20000, GUARD = 10000;
let band = null, bus = null, guard = 0, stageN = null, moodN = null, muchN = 1, MARKS = null, asked = false, clock = 0, nextBeat = 0, hum = null, hiss = null; const mine = {}, parts = {};
const num = (v, or, lo, hi) => { const n = typeof v === 'number' ? v : NaN; return Number.isFinite(n) ? Math.min(hi, Math.max(lo, n)) : or; };
const clockNow = () => num(AC.currentTime, 0, 0, Infinity);
const glide = (p, v, sec, even) => { try { const t = clockNow(); p.cancelScheduledValues(t); p.setValueAtTime(p.value, t); p[even ? 'exponentialRampToValueAtTime' : 'linearRampToValueAtTime'](v, t + num(sec, FADE, 0.02, 30)); } catch (e) { /* no sound */ } };
// Chromium leaves a volume or a filter where it is, half way, when the sound that goes through it stops during a change (seen and measured, 31 Dec 2026). A source that gives only silence keeps them all awake.
// It is made at the first use of anything below, so a game that uses nothing below has none
let hush0 = null; const awake = (...nodes) => { try { if (!hush0) { hush0 = AC.createConstantSource(); hush0.offset.value = 0; hush0.connect(out); hush0.start(); } for (const n of nodes) hush0.connect(n); } catch (e) { /* as it was */ } };
export function dip(k = 0.35, sec = 0.4) { dipK = num(k, 0.35, 0, 1); clearTimeout(guard); guard = setTimeout(() => rise(), GUARD); if (AC) { awake(); glide(out.gain, level(), num(sec, 0.4, 0.02, 30)); } }
export function rise(sec = 0.8) { clearTimeout(guard); dipK = 1; if (AC) glide(out.gain, level(), num(sec, 0.8, 0.02, 30)); }
export function mood(name, sec = FADE, much = 1) { if (name != null && !Object.hasOwn(MOODS, name)) return; moodN = name ?? null; muchN = num(much, 1, 0, 1); shape(num(sec, FADE, 0.02, 30)); }
export function layer(name, yes, sec = 1) { if (!Object.hasOwn(LAYERS, name)) return; if (yes == null) delete mine[name]; else mine[name] = !!yes; layers(num(sec, 1, 0.02, 30)); }
export function stage(n) { stageN = n == null ? null : Math.round(num(n, 0, 0, 3)); moodN = null; muchN = 1; for (const k of Object.keys(mine)) delete mine[k]; shape(FADE); layers(); }
const moodNow = () => moodN ?? (stageN == null ? 'full' : STAGES[stageN].mood);
const layerNow = (n) => mine[n] ?? (stageN != null && STAGES[stageN].layers.includes(n));
// the filters are put in only when a mood first needs them
function shape(sec = FADE) { if (!AC || !out) return; const m = MOODS[moodNow()], x = moodN ? muchN : 1; if (!band) { if (m === MOODS.full) return; try { const g = AC.createGain(), f = (type, hz) => { const b = AC.createBiquadFilter(); b.type = type; b.frequency.value = Math.min(hz, AC.sampleRate / 2); b.gain.value = 0; return b; };
    const dark = f('lowpass', OPEN), top = f('highshelf', 3000), bass = f('lowshelf', 900); dark.Q.value = 0; g.connect(dark).connect(top).connect(bass).connect(out); band = { g, dark, top, bass }; awake(g, dark, top, bass); if (now) { now.g.disconnect(); now.g.connect(g); } } catch (e) { band = null; return; } }
  let k = 1 + ((m.k ?? 1) - 1) * x; if (k > 1) k = Math.max(1, Math.min(k, 0.25 / (now ? now.vol : VOLUME))); const open = Math.min(OPEN, AC.sampleRate / 2);
  glide(band.g.gain, k, sec); glide(band.dark.frequency, open * ((m.dark || open) / open) ** x, sec, true); glide(band.top.gain, (m.top || 0) * x, sec); glide(band.bass.gain, (m.bass || 0) * x, sec); }
// a piece begins or changes its volume: a mood asked for before the first sound is there at once, and bright keeps under its limit
const fit = () => { if (!band) shape(0.02); else if (MOODS[moodNow()].k > 1) shape(); };
// which layers should sound now, and how loudly
function layers(sec = 1) { const wanted = Object.keys(LAYERS).filter(layerNow); if (!AC || !out || (!wanted.length && !bus)) return;
  if (!MARKS) { if (!asked) { asked = true; import('../engage/pieces.js').then((m) => { MARKS = m.PIECES; layers(); }).catch(() => { /* no measures: no layers */ }); } return; }
  const m = on && now ? MARKS[now.name] : null, can = m ? wanted.filter((n) => m.sure || n === 'pulse' || n === 'shaker') : [];
  try { if (!bus) { if (!can.length) return; bus = AC.createGain(); bus.gain.value = 1; bus.connect(out); awake(bus); } if (now) glide(bus.gain, Math.min(1, now.vol / VOLUME), sec);
    for (const n of Object.keys(LAYERS)) { const v = can.includes(n) ? LAYERS[n] : 0; if (!parts[n]) { if (!v) continue; const g = AC.createGain(); g.gain.value = 0; g.connect(bus); awake(g); parts[n] = { g, v: 0 }; } if (parts[n].v !== v) { parts[n].v = v; glide(parts[n].g.gain, v, sec); } }
    const root = can.includes('drone') ? m.root : null; if (hum && hum.root !== root) { for (const o of hum.osc) o.stop(clockNow() + sec + 0.05); hum = null; } if (root != null && !hum) hum = { root, osc: [48 + root, 55 + root].map((k) => { const o = AC.createOscillator(), g = AC.createGain(); o.type = 'sine'; o.frequency.value = hz(k); g.gain.value = 0.5; o.connect(g).connect(parts.drone.g); o.start(); return o; }) };
  } catch (e) { /* no sound */ }
  const ticks = can.some((n) => n !== 'drone'); if (ticks && !clock) { nextBeat = 0; clock = setInterval(ahead, 60); } if (!ticks && clock) { clearInterval(clock); clock = 0; } }
const hz = (k) => 440 * 2 ** ((k - 69) / 12);
// the beats of the next quarter of a second. The piece loops, so the beats are counted from the start of each round. Four beats make a bar
function ahead() { const m = now && MARKS[now.name]; if (!m || AC.state !== 'running') return; const t = clockNow(), p = 60 / m.bpm; let from = Math.max(nextBeat, t + 0.02, now.at);
  for (let i = 0; i < 8; i++) { const rel = from - now.at; let n = Math.floor(rel / now.len), k = Math.max(0, Math.ceil((rel - n * now.len - m.first) / p - 1e-6)); if (k * p > now.len - p * 0.6) { n++; k = 0; } const at = now.at + n * now.len + m.first + k * p; if (!Number.isFinite(at) || at > t + 0.25) return; nextBeat = from = at + p * 0.5;
    try { if (parts.pulse && parts.pulse.v && k % 2 === 0) thump(at); if (parts.shaker && parts.shaker.v) tick(at); if (parts.bells && parts.bells.v && k % 4 === 0) bell(at, 72 + m.root + [0, 7, 12][(k / 4) % 3]); } catch (e) { /* no sound */ } } }
function note(at, node, to, len, soft) { const g = AC.createGain(); g.gain.setValueAtTime(0.0001, at); g.gain.exponentialRampToValueAtTime(1, at + soft); g.gain.exponentialRampToValueAtTime(0.0001, at + len); node.connect(g).connect(to); }
function thump(at) { const o = AC.createOscillator(); o.frequency.setValueAtTime(95, at); o.frequency.exponentialRampToValueAtTime(52, at + 0.12); note(at, o, parts.pulse.g, 0.28, 0.012); o.start(at); o.stop(at + 0.3); }
function tick(at) { if (!hiss) { hiss = AC.createBuffer(1, Math.ceil(AC.sampleRate * 0.1), AC.sampleRate); const d = hiss.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; } const s = AC.createBufferSource(), f = AC.createBiquadFilter(); s.buffer = hiss; f.type = 'highpass'; f.frequency.value = 6000; s.connect(f); note(at, f, parts.shaker.g, 0.06, 0.006); s.start(at); s.stop(at + 0.08); }
function bell(at, k) { const o = AC.createOscillator(); o.type = 'sine'; o.frequency.value = hz(k); note(at, o, parts.bells.g, 1.4, 0.01); o.start(at); o.stop(at + 1.45); }
if (typeof addEventListener === 'function') addEventListener('engage:music', (e) => { const d = e.detail; if (!d || typeof d !== 'object') return;
  if ('stage' in d) stage(d.stage); if ('mood' in d) mood(d.mood, d.sec, d.much); if ('layer' in d) layer(d.layer, 'on' in d ? d.on : true, d.sec); if ('dip' in d) dip(d.dip, d.sec); if ('rise' in d) rise(d.rise); });
// for checking only: what has been asked for, and the values in the sound itself at this moment
export const state = () => ({ on, stage: stageN, mood: moodNow(), much: moodN ? muchN : 1, dip: dipK, reading: low, asked: Object.keys(LAYERS).filter(layerNow), layers: Object.keys(LAYERS).filter((n) => parts[n] && parts[n].v), loudness: loudness(),
  piece: now ? now.g.gain.value : null, moodGain: band ? band.g.gain.value : 1, lowpass: band ? band.dark.frequency.value : null, highshelf: band ? band.top.gain.value : 0, lowshelf: band ? band.bass.gain.value : 0,
  layerGains: Object.fromEntries(Object.keys(parts).map((n) => [n, parts[n].g.gain.value])), layerBus: bus ? bus.gain.value : null });

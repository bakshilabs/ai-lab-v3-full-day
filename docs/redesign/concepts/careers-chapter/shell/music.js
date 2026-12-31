// music.js: the one music player of games 19 to 24 (../AGREEMENT.md, section 6.5). README.md in this folder says how to call it.
//
//   setPieces({ home, high })   the game's own two pieces, by name from PIECES
//   mood(name)                  'home', 'high', 'thinking', 'making', 'reveal' (once, then the mood before it), 'pad' (under water, weightless) or 'none'
//   rise(0 to 3)                rising stakes: a pulse over the piece, stronger at each step
//   thin(true)                  while the child holds something or a test runs: the high notes go and it is quieter; the low notes stay
//   stop() and back(seconds)    stops dead, and opens again from where it was
//   isOn(), setOn(yes)          the child's or teacher's choice, kept under the same key as in the built games
// The music goes through sound.js, so muffle(), the lowering under a task sound and the lowering under read-aloud all act on it.
import { onReady, engine, pulse } from './sound.js';
const old = (f) => new URL(`../../game/music/${f}.mp3`, import.meta.url).href;
// Every piece in one table. file is its address; layers, instead of file, is a list of addresses that play together; bpm is its beats a minute and first the second of its first beat, so that the pulse keeps time.
// ALL OF THESE ARE STAND-INS: the four pieces of Eco Town, whose beats a minute are not known (null). A new piece is a file in ../music/ with its line in LICENCES.md and one line here
export const PIECES = {
  'flowerbed-fields': { file: old('flowerbed-fields'), gain: 0.22, bpm: null, first: 0 }, 'summer-park': { file: old('summer-park'), gain: 0.22, bpm: null, first: 0 }, 'summer-sunday': { file: old('summer-sunday'), gain: 0.22, bpm: null, first: 0 }, 'eight-bit-medium': { file: old('eight-bit-medium'), gain: 0.22, bpm: null, first: 0 },
};
// which piece each mood plays, and how loudly beside the piece's own gain. home and high are the game's; the other three are the same in all six games
export const MOODS = { home: { piece: 'flowerbed-fields' }, high: { piece: 'summer-sunday', gain: 1.25 }, thinking: { piece: 'summer-park', gain: 0.55, thin: 0.5 }, making: { piece: 'summer-park', gain: 0.8 }, reveal: { piece: 'summer-sunday', gain: 1.2, once: 20 } };
export function setPieces(o = {}) { for (const k of Object.keys(o)) { const p = typeof o[k] === 'string' ? { piece: o[k] } : o[k]; if (!PIECES[p.piece]) console.warn(`careers music: there is no piece called "${p.piece}"`); MOODS[k] = { ...(MOODS[k] || {}), ...p }; } if (want && o[want]) mood(want); }
// the three first notes of the game's home piece, for the pad (frequencies)
let ROOT = [146.8, 220, 293.7]; export const setPad = (notes) => { ROOT = notes; };
const KEY = 'eco-town-music', BUF = {}; let on = true; try { on = localStorage.getItem(KEY) !== 'off'; } catch (e) { /* remembered nowhere: music is on */ }
let want = null, before = null, now = null, bus = null, stopped = false, thinK = 0, step = 0, clock = null, next = 0, beat = 0, turn = 0; const LAYERS = {};
const load = (e, url) => (BUF[url] = BUF[url] || fetch(url).then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(new Error('no music')))).then((b) => e.ac.decodeAudioData(b)));
const chain = (e) => { if (bus) return bus; const cloth = e.filter('lowpass', 18000, 0.3), g = e.gain(1); cloth.connect(g); g.connect(e.music); return (bus = { cloth, g, in: cloth }); };
const shape = () => { const e = engine(); if (!e || !bus) return; const m = MOODS[want] || {}, k = Math.max(thinK, m.thin || 0, step && now && !now.bpm ? 0.55 : 0); bus.cloth.frequency.setTargetAtTime(18000 * (420 / 18000) ** k, e.now, 0.25); bus.g.gain.setTargetAtTime(1 - 0.45 * k, e.now, 0.25); };
const fade = (n, sec) => { if (!n) return; const e = engine(); n.g.gain.cancelScheduledValues(e.now); n.g.gain.setTargetAtTime(0, e.now, sec / 3); setTimeout(() => { for (const s of n.src) { try { s.stop(); } catch (x) { /* already over */ } } if (n.end) n.end(); }, sec * 1000 + 300); };
function begin(e, sec = 1.2, at = 0) { const id = ++turn, name = want, m = MOODS[name]; if (!on || stopped || !name || name === 'none') { fade(now, sec); now = null; return; } chain(e);
  if (name === 'pad') { fade(now, sec); now = pad(e, sec); shape(); return; } if (!m) return; const p = PIECES[m.piece]; if (!p) return; const loud = (p.gain ?? 0.22) * (m.gain ?? 1);
  if (now && now.piece === m.piece && !m.once) { now.g.gain.setTargetAtTime(loud, e.now, 0.4); now.loud = loud; shape(); return; }
  Promise.all((p.layers || [p.file]).map((u) => load(e, u))).then((bufs) => { if (id !== turn) return; const was = now, g = e.gain(0, bus.in), t0 = e.now + 0.06, n = { piece: m.piece, g, loud, bpm: p.bpm, src: [], t0: t0 - at }; bufs.forEach((b, i) => { const s = e.ac.createBufferSource(), v = e.gain(LAYERS[i] ?? 1, g); s.buffer = b; s.loop = !m.once; s.connect(v); s.start(t0, at % b.duration); n.src.push(s); (n.layers = n.layers || []).push(v); });
    g.gain.setTargetAtTime(loud, t0, sec / 3); fade(was, sec); now = n; next = t0; beat = 0; shape(); if (m.once) setTimeout(() => { if (id === turn && want === name) mood(before || 'thinking', { sec: 2.5 }); }, m.once * 1000); }).catch(() => { /* no music file: the game goes on in silence */ }); }
export function mood(name, { sec = 1.2 } = {}) { if (name !== want) before = want; want = name; stopped = false; onReady((e) => { if (want === name) begin(e, sec); }); if (name === 'none') { rise(0); } }
export const thin = (yes = true) => { thinK = yes === true ? 1 : +yes || 0; shape(); };
// stops at once, with no fade: the silence is the point. back() opens the music again where it stopped, over `sec` seconds
let where = 0; export function stop() { stopped = true; turn++; const e = engine(); if (!e || !now) return; where = now.piece ? e.now - now.t0 : 0; fade(now, 0.03); now = null; }
export function back(sec = 1.5) { stopped = false; const e = engine(); if (e && want) begin(e, sec, where); where = 0; }
// a piece that came in layers: layer(1, 0.5) sets how loud its second one is, from 0 to 1
export function layer(i, v) { LAYERS[i] = v; const e = engine(); if (e && now && now.layers && now.layers[i]) now.layers[i].gain.setTargetAtTime(v, e.now, 0.3); }
export function rise(k) { step = Math.max(0, Math.min(3, k | 0)); shape(); if (step && !clock) { const e0 = engine(); next = e0 ? e0.now + 0.1 : 0; clock = setInterval(ahead, 40); } if (!step && clock) { clearInterval(clock); clock = null; } }
// The pulse is written a little ahead of time so that it never stumbles. In time with a piece whose beats are known; otherwise it keeps a pace of its own and the piece is thinned under it
const OWN = 100; function ahead() { const e = engine(); if (!e || !on || stopped || document.hidden) return; const bpm = (now && now.bpm) || OWN, d = 60 / bpm / (step > 2 ? 2 : 1); if (now && now.bpm) { const s0 = now.t0 + ((PIECES[now.piece] || {}).first || 0), n = Math.ceil((Math.max(next, e.now) - s0) / d - 0.001); next = s0 + n * d; beat = n; } else if (next < e.now) next = e.now + 0.05;
  while (next < e.now + 0.16) { pulse(e, next, step, { accent: beat % (step > 2 ? 8 : 4) === 0 }); next += d; beat++; } }
// the under-water and weightless mood: long slow notes that breathe, and one far glass note now and then
function pad(e, sec) { const g = e.gain(0, bus.in), src = []; ROOT.forEach((f, i) => { for (const [r, v] of [[0.5, 0.05], [1.002, 0.035], [1.498, 0.012]]) { const n = e.osc(f * r, i === 1 ? 'triangle' : 'sine'), x = e.gain(v, g), l = e.osc(0.05 + i * 0.023 + r * 0.01), lg = e.gain(v * 0.7); n.connect(x); l.connect(lg).connect(x.gain); src.push(n, l); } }); g.gain.setTargetAtTime(1, e.now, Math.max(0.6, sec / 2)); let t = 0; const far = () => { if (!document.hidden) e.fm({ f: ROOT[(Math.random() * 3) | 0] * (Math.random() < 0.5 ? 4 : 6), ratio: 2.01, depth: 0.3, d: 3.2, a: 0.05, v: 0.018, out: { bus: 'music', wet: 3, pan: Math.random() * 1.4 - 0.7 } }); t = setTimeout(far, 2500 + Math.random() * 4500); }; t = setTimeout(far, 1500); return { piece: null, g, src, t0: e.now, end: () => clearTimeout(t) }; }
export const isOn = () => on; export function setOn(v) { on = !!v; try { localStorage.setItem(KEY, on ? 'on' : 'off'); } catch (e) { /* not remembered */ } const e = engine(); if (e) begin(e, 0.8); }
export const playing = () => ({ want, piece: now ? now.piece || 'pad' : null, stopped, thin: thinK, step, on });   // for checking only
if (typeof window !== 'undefined') window.careersMusic = { playing };

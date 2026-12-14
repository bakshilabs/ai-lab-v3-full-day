// The festival's sounds (DIRECTION.md section 9), made in the browser with no sound files. No sound is harsh or frightening; sounds start only
// after the child's first press, and toy sounds are quieter than task sounds.
//   import { snd, ambience } from './fest-sound.js'
//   snd.tink(n)        a marble into a jar, a little higher for the n-th marble       snd.tip()      Tip's voice of three bright notes
//   snd.creak()        Tip's arms swinging                                           snd.whoosh()   a taster sent away
//   snd.flutter()      flags                                                         snd.clack()    a slat of the Big Board
//   snd.wah()          a low friendly tuba for a result that went badly (never a buzzer)
//   snd.stamp()        a rubber stamp on a checked notice                            snd.pop()      a soap bubble
//   snd.kind(k)        drum tap (music), game blip (games), sizzle (food), ball bounce (sport), brush stroke (making)
//   snd.bark(), snd.tick(), snd.toy(name)   the small sounds of the toys in alive.js (quieter)
//   ambience.set({ people: 0..300, evening: 0..1, bubble: false, stage: 'brass' | 'drums' | 'loop' | null })   the festival murmur and the evening air
//   ambience.stop()
let ctx = null, master = null, ready = false;
const start = () => { if (ready) return; try { ctx = new (window.AudioContext || window.webkitAudioContext)(); master = ctx.createGain(); master.gain.value = 0.55; master.connect(ctx.destination); ready = true; } catch (e) { ready = false; } };
if (typeof window !== 'undefined') window.addEventListener('pointerdown', start, { once: true, capture: true });
export const soundsOn = () => ready;
const now = () => ctx.currentTime;
function tone(f, dur, o = {}) { if (!ready) return; const t = now() + (o.at || 0), osc = ctx.createOscillator(), g = ctx.createGain(); osc.type = o.type || 'sine'; osc.frequency.setValueAtTime(f, t); if (o.to) osc.frequency.exponentialRampToValueAtTime(o.to, t + dur);
  const v = (o.vol ?? 0.2) * (o.toy ? 0.45 : 1); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + (o.attack ?? 0.008)); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  let out = g; if (o.lp) { const f2 = ctx.createBiquadFilter(); f2.type = 'lowpass'; f2.frequency.value = o.lp; g.connect(f2); out = f2; } osc.connect(g); out.connect(master); osc.start(t); osc.stop(t + dur + 0.05); }
let noiseBuf = null; const noise = () => { if (!noiseBuf) { noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; } return noiseBuf; };
function hiss(dur, o = {}) { if (!ready) return; const t = now() + (o.at || 0), src = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(); src.buffer = noise(); src.loop = true; f.type = o.type || 'bandpass'; f.frequency.setValueAtTime(o.f || 1200, t); if (o.to) f.frequency.exponentialRampToValueAtTime(o.to, t + dur); f.Q.value = o.q ?? 1.2;
  const v = (o.vol ?? 0.15) * (o.toy ? 0.45 : 1); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + (o.attack ?? 0.01)); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); src.connect(f); f.connect(g); g.connect(master); src.start(t); src.stop(t + dur + 0.05); }

export const snd = {
  tink(n = 0, toy = false) { const f = 1400 * Math.pow(1.06, Math.min(12, n)); tone(f, 0.35, { vol: 0.14, toy }); tone(f * 2.76, 0.18, { vol: 0.04, toy }); },
  tip() { [784, 988, 1175].forEach((f, i) => tone(f, 0.16, { at: i * 0.11, type: 'triangle', vol: 0.12 })); },
  creak(toy = false) { hiss(0.22, { f: 380, to: 520, q: 9, vol: 0.12, toy }); tone(140, 0.2, { type: 'sawtooth', to: 180, vol: 0.03, lp: 600, toy }); },
  whoosh() { hiss(0.4, { f: 500, to: 2600, q: 0.8, vol: 0.12, attack: 0.12 }); },
  flutter(toy = false) { for (let i = 0; i < 5; i++) hiss(0.05, { at: i * 0.05, f: 2200 + i * 150, q: 2, vol: 0.06, toy }); },
  clack(toy = false) { tone(420, 0.06, { type: 'square', vol: 0.07, lp: 1400, toy }); hiss(0.05, { f: 1800, q: 3, vol: 0.08, toy }); },
  wah() { tone(146, 0.38, { type: 'sawtooth', to: 130, vol: 0.12, lp: 700, attack: 0.04 }); tone(116, 0.55, { at: 0.36, type: 'sawtooth', to: 98, vol: 0.12, lp: 600, attack: 0.04 }); },
  stamp() { tone(90, 0.16, { to: 60, vol: 0.3, lp: 400 }); hiss(0.08, { f: 700, q: 1, vol: 0.08 }); },
  pop(toy = false) { tone(900, 0.07, { to: 1800, vol: 0.12, toy }); hiss(0.04, { f: 3000, q: 1, vol: 0.05, toy }); },
  kind(k, toy = false) {
    if (k === 'music') { tone(110, 0.18, { to: 70, vol: 0.25, toy }); hiss(0.06, { f: 900, q: 1, vol: 0.05, toy }); }
    if (k === 'games') { tone(660, 0.07, { type: 'square', vol: 0.06, lp: 2400, toy }); tone(990, 0.09, { at: 0.08, type: 'square', vol: 0.06, lp: 2400, toy }); }
    if (k === 'food') hiss(0.6, { f: 5200, q: 0.7, vol: 0.06, attack: 0.05, toy });
    if (k === 'sport') { tone(180, 0.12, { to: 120, vol: 0.22, toy }); tone(170, 0.1, { at: 0.22, to: 120, vol: 0.14, toy }); }
    if (k === 'making') hiss(0.35, { f: 1400, to: 900, q: 0.6, vol: 0.08, attack: 0.06, toy }); },
  bark() { tone(520, 0.09, { to: 380, type: 'triangle', vol: 0.12, toy: true }); },
  tick() { tone(2200, 0.03, { vol: 0.03, toy: true }); },
  twang() { tone(196, 0.5, { type: 'triangle', to: 190, vol: 0.06, toy: true }); },
  ripple() { tone(500, 0.25, { to: 900, vol: 0.05, toy: true }); },
  toy(name) { const m = { tip: () => snd.tip(), person: () => tone(660, 0.08, { type: 'triangle', vol: 0.08, toy: true }), dog: () => snd.bark(), cloth: () => snd.flutter(true), wheel: () => snd.creak(true), board: () => snd.clack(true), screen: () => snd.kind('games', true), pond: () => snd.ripple(), rope: () => snd.twang(), jar: () => snd.tink(4, true), label: () => snd.tick() }; (m[name] || m.label)(); },
};

// the murmur of the festival: filtered noise whose loudness follows how many people are in the picture, a far stage that changes with the nearest
// stage, and in the evening crickets and the hum of lanterns. Inside the bubble the murmur drops to almost nothing.
const amb = { on: false, nodes: null, o: { people: 60, evening: 0, bubble: false, stage: null }, beat: 0 };
function build() { const src = ctx.createBufferSource(); src.buffer = noise(); src.loop = true; const lp = ctx.createBiquadFilter(); lp.type = 'bandpass'; lp.frequency.value = 520; lp.Q.value = 0.6; const g = ctx.createGain(); g.gain.value = 0; src.connect(lp); lp.connect(g); g.connect(master); src.start();
  const hum = ctx.createOscillator(), hg = ctx.createGain(); hum.frequency.value = 100; hum.type = 'sine'; hg.gain.value = 0; hum.connect(hg); hg.connect(master); hum.start(); return { g, hg }; }
function stageBeat() { if (!amb.on || !ready) return; const o = amb.o, far = o.bubble ? 0.1 : 0.35;
  if (o.stage === 'brass') tone([196, 247, 294, 247][amb.beat % 4], 0.3, { type: 'sawtooth', vol: 0.03 * far, lp: 900 });
  if (o.stage === 'drums') tone(amb.beat % 2 ? 140 : 90, 0.14, { to: 60, vol: 0.08 * far });
  if (o.stage === 'loop') tone([523, 659, 784, 659][amb.beat % 4], 0.25, { type: 'triangle', vol: 0.03 * far });
  if (o.evening > 0.4 && amb.beat % 3 === 0) for (let i = 0; i < 3; i++) tone(4200 + Math.random() * 300, 0.04, { at: i * 0.06, vol: 0.015 * o.evening });
  amb.beat++; }
let beatTimer = null;
export const ambience = {
  set(o = {}) { Object.assign(amb.o, o); if (!ready) { window.addEventListener('pointerdown', () => setTimeout(() => ambience.set({}), 30), { once: true }); return; }
    if (!amb.nodes) amb.nodes = build(); amb.on = true; const p = Math.min(300, amb.o.people || 0) / 300, k = amb.o.bubble ? 0.06 : 1;
    amb.nodes.g.gain.setTargetAtTime((0.02 + 0.1 * Math.sqrt(p)) * k, now(), 0.6); amb.nodes.hg.gain.setTargetAtTime(0.006 * (amb.o.evening || 0), now(), 0.8);
    if (!beatTimer) beatTimer = setInterval(stageBeat, 480); },
  stop() { amb.on = false; if (amb.nodes) { amb.nodes.g.gain.setTargetAtTime(0, now(), 0.3); amb.nodes.hg.gain.setTargetAtTime(0, now(), 0.3); } if (beatTimer) { clearInterval(beatTimer); beatTimer = null; } },
};

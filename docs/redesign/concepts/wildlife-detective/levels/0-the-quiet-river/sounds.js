// Three small sounds of the opening that the reserve's sound file does not have, made with Web Audio and no sound files (see NOTES.md: they could
// move into ../../reserve/reserve-sound.js). Nothing plays before the child's first press.
//   boatHum()      the boat's soft electric hum with water along its side: { start(), speed(k), stop() }
//   hollow(n)      a soft hollow note for an empty outline, a little lower for each further one
//   farBird()      one far bird, very quiet, for the near silence at the jetty
let ctx = null, out = null, pressed = false;
if (typeof window !== 'undefined') window.addEventListener('pointerdown', () => { pressed = true; }, { capture: true, passive: true });
const ac = () => { if (!pressed) return null; if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); out = ctx.createGain(); out.gain.value = 0.5; out.connect(ctx.destination); } catch (e) { ctx = null; } } if (ctx && ctx.state === 'suspended') ctx.resume(); return ctx; };
let noiseBuf = null; const noise = () => { if (noiseBuf) return noiseBuf; const n = ctx.sampleRate * 2, b = ctx.createBuffer(1, n, ctx.sampleRate), d = b.getChannelData(0); let p = 0; for (let i = 0; i < n; i++) { p = (p + 0.04 * (Math.random() * 2 - 1)) * 0.985; d[i] = p * 6; } return (noiseBuf = b); };

export function boatHum() { let nodes = null;
  return { start() { const a = ac(); if (!a || nodes) return; const t = a.currentTime, g = a.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.05, t + 1.2); g.connect(out);
      const o1 = a.createOscillator(), o2 = a.createOscillator(), lp = a.createBiquadFilter(); o1.type = 'triangle'; o1.frequency.value = 96; o2.type = 'sine'; o2.frequency.value = 192.6; lp.type = 'lowpass'; lp.frequency.value = 420;
      o1.connect(lp); o2.connect(lp); lp.connect(g); o1.start(); o2.start();
      const w = a.createBufferSource(), bp = a.createBiquadFilter(), wg = a.createGain(); w.buffer = noise(); w.loop = true; bp.type = 'bandpass'; bp.frequency.value = 900; bp.Q.value = 0.6; wg.gain.value = 0.9; w.connect(bp).connect(wg).connect(g); w.start();
      nodes = { g, o1, o2, w, wg }; },
    speed(k) { if (!nodes || !ctx) return; nodes.o1.frequency.setTargetAtTime(70 + 26 * k, ctx.currentTime, 0.2); nodes.wg.gain.setTargetAtTime(0.25 + 0.65 * k, ctx.currentTime, 0.3); },
    stop() { if (!nodes || !ctx) return; const n = nodes, t = ctx.currentTime; n.g.gain.setTargetAtTime(0.0001, t, 0.5); setTimeout(() => { try { n.o1.stop(); n.o2.stop(); n.w.stop(); } catch (e) { /* already stopped */ } }, 3000); nodes = null; } }; }

export function hollow(n = 1) { const a = ac(); if (!a) return; const t = a.currentTime, f = 300 - n * 18;
  for (const [mul, v] of [[1, 0.09], [2.01, 0.025], [0.5, 0.04]]) { const o = a.createOscillator(), g = a.createGain(), lp = a.createBiquadFilter(); o.type = 'sine'; o.frequency.setValueAtTime(f * mul, t); o.frequency.exponentialRampToValueAtTime(f * mul * 0.94, t + 0.9);
    lp.type = 'lowpass'; lp.frequency.value = 900; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 0.03); g.gain.exponentialRampToValueAtTime(0.0001, t + 1.3); o.connect(lp).connect(g).connect(out); o.start(t); o.stop(t + 1.4); } }

export function farBird() { const a = ac(); if (!a) return; const t = a.currentTime;
  for (let i = 0; i < 3; i++) { const o = a.createOscillator(), g = a.createGain(), s = t + i * 0.22; o.type = 'sine'; o.frequency.setValueAtTime(2900 + i * 160, s); o.frequency.exponentialRampToValueAtTime(2300, s + 0.14);
    g.gain.setValueAtTime(0.0001, s); g.gain.exponentialRampToValueAtTime(0.008, s + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, s + 0.18); o.connect(g).connect(out); o.start(s); o.stop(s + 0.2); } }

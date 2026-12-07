// The feel of the closing (LOOK-AND-FEEL-UPGRADE.md, Part B), kept apart from the steps in level.js.
// Small answers to the child's hand on the page (sparks, a ring of dust, a swell), the band's soft changes, and one paper sound.
// Nothing here plays a sound before the child's first press.

let AC = null, pressed = false;
addEventListener('pointerdown', () => { pressed = true; }, { capture: true });
function ac() { if (!pressed) return null; try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume(); } catch (e) { AC = null; } return AC; }
let nb = null; const noise = (c) => { if (nb) return nb; nb = c.createBuffer(1, c.sampleRate, c.sampleRate); const d = nb.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; return nb; };

// a soft paper sound: noise through a band filter that rises and falls (the rule book opening, a page turning, a line being written)
export function paper(len = 0.35, f0 = 1600, f1 = 3000, vol = 0.05) {
  const c = ac(); if (!c) return;
  try { const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(), t = c.currentTime; s.buffer = noise(c); f.type = 'bandpass'; f.Q.value = 0.9;
    f.frequency.setValueAtTime(f0, t); f.frequency.linearRampToValueAtTime(f1, t + len); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + len * 0.35); g.gain.exponentialRampToValueAtTime(0.0001, t + len);
    s.connect(f).connect(g).connect(c.destination); s.start(t, Math.random() * 0.5); s.stop(t + len + 0.05); } catch (e) { /* no sound */ }
}

// a ring of eight small sparks of the fleet's colour that opens from a place on the page and fades in 0.4 seconds (B2.1)
export function sparks(parent, x, y, colour) {
  for (let k = 0; k < 8; k++) { const e = document.createElement('i'), a = k / 8 * Math.PI * 2; e.className = 'spark'; e.style.left = `${x}px`; e.style.top = `${y}px`; e.style.background = colour;
    e.style.setProperty('--dx', `${Math.cos(a) * 40}px`); e.style.setProperty('--dy', `${Math.sin(a) * 40}px`); parent.append(e); setTimeout(() => e.remove(), 460); }
}
// a small ring of dust where something lands (B2.3)
export function dust(parent, x, y) { const e = document.createElement('i'); e.className = 'dust'; e.style.left = `${x}px`; e.style.top = `${y}px`; parent.append(e); setTimeout(() => e.remove(), 520); }
// the thing swells to 1.15 of its size and settles in 0.18 seconds (B2.1); for a page element with its own animation, that animation comes back afterwards
export function swell(el) { const keep = el.style.animation; el.style.animation = 'none'; void el.offsetWidth; el.style.animation = 'swell .18s ease-out'; setTimeout(() => { el.style.animation = keep; }, 200); }

// the band's words and buttons fade in when they change, and never flick (B4.1); a button that has just appeared pulses twice (B2.4)
export function soft(ids = ['say', 'tray']) {
  for (const id of ids) { const e = document.getElementById(id); if (!e) continue; e.style.animation = 'none'; void e.offsetWidth; e.style.animation = 'fadein .4s ease-out both'; }
  for (const b of document.querySelectorAll('#tray .btn:not(.known)')) b.classList.add('known', 'fresh');
}

// a place in the page relative to the picture
export const inView = (view, r) => { const v = view.getBoundingClientRect(); return { x: r.left - v.left + r.width / 2, y: r.top - v.top + r.height / 2 }; };

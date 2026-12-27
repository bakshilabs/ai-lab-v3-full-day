// Background music for the whole game (owner, 25 Nov 2026): each level has its own piece, which loops quietly while the level is open and fades in and out.
// The pieces are in music/: Flowerbed Fields (Zane Little Music), Summer Sunday (celestialghost8) and Summer Park (Scribe), all public domain (CC0, OpenGameArt),
// and "8 bit music on medium" by moodmode (Pixabay, free to use under the Pixabay licence), all uploaded or chosen by the owner. Two are used twice for now, as the owner asked.
// The music starts only from a click (a browser allows nothing else), and the child or the teacher can turn it off; the choice is remembered on this device.
// City Streets (game 2) uses the same file and the same four pieces: it names a piece and a volume with playPiece(), and quietens the music while its page is hidden
// with hush(). Eco Town calls only playFor(), stop(), isOn() and setOn(), which behave as they always did.
const PIECES = ['flowerbed-fields', 'summer-park', 'summer-sunday', 'eight-bit-medium', 'flowerbed-fields', 'summer-park']; // by level: Land, Getting around, Homes, Food, Power, School
const KEY = 'eco-town-music', VOLUME = 0.22, FADE = 1.2;
let AC = null, out = null, now = null, want = null; const BUF = {}; // want is the piece that should be playing, { name, vol }, or null
let hidden = false; // the page is hidden: the music is paused, and nothing wakes it until the page shows again
let low = false; // something is being read aloud: the music is at 30 per cent of its loudness
let on = true; try { on = localStorage.getItem(KEY) !== 'off'; } catch (e) { /* remembered nowhere: music is on */ }
const ctx = () => { try { if (!AC) { AC = new (window.AudioContext || window.webkitAudioContext)(); out = AC.createGain(); out.gain.value = low ? 0.3 : 1; out.connect(AC.destination); } if (AC.state === 'suspended' && !hidden) AC.resume(); } catch (e) { AC = null; } return AC; };
const load = (name) => (BUF[name] = BUF[name] || fetch(new URL(`./music/${name}.mp3`, import.meta.url)).then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(new Error('no music')))).then((b) => AC.decodeAudioData(b)));
const ramp = (g, v) => { try { const t = AC.currentTime; g.gain.cancelScheduledValues(t); g.gain.setValueAtTime(g.gain.value, t); g.gain.linearRampToValueAtTime(v, t + FADE); } catch (e) { /* no sound */ } };
function fadeOut() { if (!now) return; const { src, g } = now; now = null; try { ramp(g, 0); src.stop(AC.currentTime + FADE + 0.05); } catch (e) { /* already stopped */ } }
async function start(w) { const a = ctx(); if (!a || !w || !w.name) return;
  let buf; try { buf = await load(w.name); } catch (e) { return; } // no music file: the level plays on in silence
  if (want !== w || !on) return;
  if (now && now.name === w.name) { if (now.vol !== w.vol) { ramp(now.g, w.vol); now.vol = w.vol; } return; } // the same piece goes on playing
  fadeOut(); const src = a.createBufferSource(), g = a.createGain(); src.buffer = buf; src.loop = true; g.gain.value = 0; src.connect(g).connect(out); src.start();
  g.gain.linearRampToValueAtTime(w.vol, a.currentTime + FADE); now = { src, g, name: w.name, vol: w.vol }; }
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
export function duck(v) { if (low === !!v) return; low = !!v; if (!AC) return; try { const t = AC.currentTime, g = out.gain; g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(low ? 0.3 : 1, t + (low ? 0.3 : 0.6)); } catch (e) { /* no sound */ } }
if (typeof addEventListener === 'function') addEventListener('explorer:reading', (e) => duck(e.detail));
export const loudness = () => (out ? out.gain.value : null); // for checking only
// for checking only: what is playing now
export const playing = () => (now && AC ? { name: now.name, vol: now.vol, gain: now.g.gain.value, state: AC.state, time: AC.currentTime } : null);

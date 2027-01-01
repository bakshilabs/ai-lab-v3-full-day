// Sensor Vision (DIRECTION.md section 3, "Sensor Vision"): one round yellow button with an eye, 64 pixels, on the picture at its bottom left;
// one click turns it on and one more turns it off. While it is on, the picture cools to a soft blue-violet, the devices glow and show what they
// sense (pale cyan), connected devices carry yellow rings, things that are not connected carry grey outlines, and pink threads of moving dots run
// to Nook's hub. A click on a ring opens the device card. The level decides when the button has the turning outline (class "next").
//   const v = makeVision(api, s, { into: view, onCard: (id) => {} });  v.set(true);  v.card('peep');
// Engagement round (OS-5): a switch runs as a wave from the eye button through the machines in the picture, the nearest first, each waking with its
// note, its light and its thread; switching off runs the wave back to the button. 0.9 seconds the first time in a visit, 0.4 afterwards.
//   v.awake(id)   true when the wave has reached that machine, for a level that draws its own rings;  onWake(id, on) is called as it does;  v.pop(el) makes a level's own ring swell once
import { THREE, cam } from '../../level-kit/stage.js';
import { DEVICES, NOT_CONNECTED } from './layout.js';
import { speakable } from '../../explorer/speak.js';
import { reduced } from '../../engage/base.js';
import { wave } from '../../engage/wave.js';
import './tune.js';   // tells the shared pieces the level's speed

const EYE_SHUT = `<svg viewBox="0 0 42 42" aria-hidden="true"><path d="M5 21 Q21 33 37 21" fill="none" stroke="#2a3048" stroke-width="3.4" stroke-linecap="round"/><path d="M11 27 l-3 4 M21 30 v5 M31 27 l3 4" stroke="#2a3048" stroke-width="3" stroke-linecap="round"/></svg>`;
const EYE_OPEN = `<svg viewBox="0 0 42 42" aria-hidden="true"><path d="M4 21 Q21 5 38 21 Q21 37 4 21Z" fill="#fff" stroke="#2a3048" stroke-width="3.2"/><circle cx="21" cy="21" r="7.4" fill="#2f8a9a"/><circle cx="21" cy="21" r="3.6" fill="#13202e"/><circle cx="23.6" cy="18.4" r="1.8" fill="#fff"/></svg>`;
// the words beside the button. The direction gives "Sensor Vision is on" for the switch when it is on; it gives no words for when it is off,
// so the button's own name, "Sensor Vision", stands there (QUESTIONS.md).
export const VISION_WORDS = { on: 'Sensor Vision is on', off: 'Sensor Vision' };
// the device card's headings, as the direction gives them
export const CARD_HEADS = { senses: 'It senses', records: 'It records', needs: 'It needs this for', sends: 'It sends it to', uses: 'It uses' };

const COOL = { hemiSky: new THREE.Color('#b9b4ff'), hemiGround: new THREE.Color('#8a7fc0'), sun: new THREE.Color('#c8ccff'), fog: new THREE.Color('#8f8cd0') };
export function makeVision(api, s, o = {}) {
  const box = document.createElement('div'); box.className = 'os-vision';
  box.innerHTML = `<button type="button" aria-pressed="false" aria-label="${VISION_WORDS.off}">${EYE_SHUT}</button><span class="os-tell">${VISION_WORDS.off}</span>`;
  (o.into || document.getElementById('view')).append(box);
  const btn = box.querySelector('button'), words = box.querySelector('.os-tell');
  let on = false, k = 0, goal = 0, saved = null, cardEl = null;
  const dev = api.devices, ids = Object.keys(dev), woke = {}, f = {}; let sweep = 0;   // woke: the wave has reached it; f: how far its own light has come up, 0 to 1
  for (const id of ids) { woke[id] = false; f[id] = 0; }
  const any = () => ids.some((id) => f[id] > 0), wake = (id, yes) => { if (woke[id] === yes) return; woke[id] = yes; if (o.onWake) o.onWake(id, yes); };
  const first = () => { try { if (sessionStorage.getItem('opsurprise.vision')) return false; sessionStorage.setItem('opsurprise.vision', '1'); return true; } catch (e) { return false; } };
  const pageAt = (d) => { const p = (d.root && d.ring.parent === d.root ? d.root.getWorldPosition(new THREE.Vector3()) : d.anchor.clone()).project(cam), q = s0().getBoundingClientRect(); return { x: q.left + (p.x + 1) / 2 * q.width, y: q.top + (1 - p.y) / 2 * q.height }; };
  const s0 = () => o.into || document.getElementById('view');
  function runWave(yes, notes = true) { const my = ++sweep, b = btn.getBoundingClientRect(), from = { x: b.left + b.width / 2, y: b.top + b.height / 2 }, sec = first() ? 0.9 : 0.4;
    // from far away (the whole house, where only a level's own rings are drawn) no device counts as in view, so there every one inside the picture takes part
    const near = ids.some((id) => dev[id].inView !== false && isShown(dev[id].root)), box = s0().getBoundingClientRect(), inBox = (id) => { const q = pageAt(dev[id]); return q.x > box.left && q.x < box.right && q.y > box.top && q.y < box.bottom; };
    const list = ids.filter((id) => (near ? dev[id].inView !== false && isShown(dev[id].root) : inBox(id)) && woke[id] !== yes).map((id) => { const at = pageAt(dev[id]); return { id, d: Math.hypot(at.x - from.x, at.y - from.y) }; }), most = Math.max(1, ...list.map((x) => x.d)), least = Math.min(...list.map((x) => x.d), most);
    const rest = () => { for (const id of ids) if (!list.some((x) => x.id === id)) wake(id, yes); }; if (!yes) rest();   // what cannot be seen from here answers after the rest, or goes first
    // the empty way from the button to the nearest machine is nearly left out, so that something answers the press at once
    // on: from the button outwards. off: the same way back, so that the farthest goes first and the one beside the button last
    wave({ from: { x: 0, y: 0 }, things: list.map((x) => ({ at: { x: (yes ? x.d - least : most - x.d) + least * 0.15, y: 0 }, on: () => { if (my === sweep) wake(x.id, yes); } })), sec, size: 's', out: !yes, notes }).then(() => { if (yes && my === sweep) rest(); }); }
  const apply = () => {
    // the light: lerp from what the hour set towards the cool colours, by k
    if (!saved || k === 0) saved = { hs: s.hemi.color.clone(), hg: s.hemi.groundColor.clone(), hi: s.hemi.intensity, sc: s.sun.color.clone(), si: s.sun.intensity, fog: s.scene.fog ? s.scene.fog.color.clone() : null };
    s.hemi.color.copy(saved.hs).lerp(COOL.hemiSky, k * 0.75); s.hemi.groundColor.copy(saved.hg).lerp(COOL.hemiGround, k * 0.75); s.hemi.intensity = saved.hi * (1 + k * 0.12);
    s.sun.color.copy(saved.sc).lerp(COOL.sun, k * 0.6); s.sun.intensity = saved.si * (1 - k * 0.3); if (saved.fog) s.scene.fog.color.copy(saved.fog).lerp(COOL.fog, k * 0.5);
    for (const id of ids) { const d = dev[id], show = f[id] > 0.02, vis = show && d.inView !== false && (!d.root || isShown(d.root)); if (d.sense) d.sense.visible = vis; d.ring.visible = vis;
      for (const m of d.glow) { m.emissive.copy(m.userData.em0).lerp(new THREE.Color(d.connected === false ? '#000000' : '#7fe6ff'), f[id] * 0.5); m.emissiveIntensity = Math.max(m.userData.ei0, f[id] * 0.55); } }
    for (const [id, th] of Object.entries(api.threads)) { th.set(f[id] > 0.02 && dev[id].inView !== false && isShown(dev[id].root)); th.bright = f[id]; }
  };
  // which devices are in the picture: in front of the camera, inside its view and not too far. Only those show a ring, a shape and a thread, so that a
  // room seen from inside does not fill with the rings of the whole house
  const ZERO = new THREE.Vector3(), fr = new THREE.Frustum(), pm = new THREE.Matrix4(); let seenT = -1;
  for (const d of Object.values(dev)) d.ringHome = d.ring.position.clone();
  const seen = () => { pm.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse); fr.setFromProjectionMatrix(pm); const far = o.far || 26;
    for (const d of Object.values(dev)) { const p = d.root && d.ring.parent === d.root ? d.root.getWorldPosition(new THREE.Vector3()) : d.anchor; d.inView = fr.containsPoint(p) && p.distanceTo(cam.position) < far; } apply(); };
  const isShown = (o3) => { if (!o3) return true; let p = o3; while (p) { if (!p.visible) return false; p = p.parent; } return true; };
  api.tickers.push((t, dt) => { let moved = false; if (k !== goal) { k = goal > k ? Math.min(goal, k + dt / 0.45) : Math.max(goal, k - dt / 0.45); moved = true; }
    for (const id of ids) { const g = woke[id] ? 1 : 0; if (f[id] !== g) { f[id] = g ? Math.min(1, f[id] + dt / 0.25) : Math.max(0, f[id] - dt / 0.2); moved = true; } }
    if (moved) apply();
    if (any() && t - seenT > 0.5) { seenT = t; seen(); }
    if (any()) for (const id of ids) { const d = dev[id]; if (d.ring.visible) { d.ring.quaternion.copy(cam.quaternion); const w = d.ring.parent.localToWorld(d.ringHome.clone()), dist = w.distanceTo(cam.position);
      // the ring stands a little in front of its device, towards the camera, so that the device does not cut it; walls and people still hide it
      const toward = cam.position.clone().sub(w).normalize().multiplyScalar(Math.min(d.ringR * 1.1, dist * 0.3)), p = w.add(toward); d.ring.parent.worldToLocal(p); d.ring.position.copy(p);
      // rings stay large enough to click: at least 56 pixels across in the picture
      const px = (h) => h / (2 * dist * Math.tan(cam.fov * Math.PI / 360)) * (s.viewH || 530), want = 56 / px(2 * d.ringR); d.ring.scale.setScalar(Math.min(Math.max(1, want), 130 / px(2 * d.ringR)) * (reduced() ? 1 : 1 + 0.3 * Math.sin(Math.PI * f[id]))); } } });
  const v = {
    el: box, button: btn, get on() { return on; },
    awake: (id) => !!woke[id],
    pop(node) { if (node && !reduced()) node.animate([{ scale: 0.3 }, { scale: 1.25, offset: 0.6 }, { scale: 1 }], { duration: 280, easing: 'ease-out' }); },
    set(to, instant = false) { const was = on; on = !!to; goal = on ? 1 : 0; if (on) seen(); if (instant) { sweep++; k = goal; for (const id of ids) { wake(id, on); f[id] = goal; } apply(); } else if (was !== on) runWave(on);
      btn.innerHTML = on ? EYE_OPEN : EYE_SHUT; btn.setAttribute('aria-pressed', String(on)); btn.setAttribute('aria-label', on ? VISION_WORDS.on : VISION_WORDS.off); words.textContent = on ? VISION_WORDS.on : VISION_WORDS.off;
      if (!on) v.close(); if (o.onChange) o.onChange(on); return v; },
    toggle() { return v.set(!on); },
    // the device card of one device, at the upper left under the round map button (one at a time); words from layout.js, which copies the briefs
    card(id, extra = {}) { v.close(); const d = DEVICES[id]; if (!d) return null; cardEl = document.createElement('div'); cardEl.className = 'os-devcard';
      const c = { ...(d.card || {}), ...extra }, rows = d.connected === false ? `<p>${NOT_CONNECTED}</p>` : Object.keys(CARD_HEADS).filter((key) => c[key]).map((key) => `<p><b>${CARD_HEADS[key]}</b> ${c[key]}</p>`).join('');
      cardEl.innerHTML = `<h3>${d.name}</h3>${rows}`; (o.into || document.getElementById('view')).append(cardEl); speakable(cardEl); if (o.onCard) o.onCard(id); return cardEl; },
    close() { if (cardEl) { cardEl.remove(); cardEl = null; } },
    // the world point of each ring, so that a level can make its hit boxes
    ringAt: (id) => dev[id] && dev[id].ring.getWorldPosition(new THREE.Vector3()),
  };
  btn.addEventListener('click', () => v.toggle());
  return v;
}

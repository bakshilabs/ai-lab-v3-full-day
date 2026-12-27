// Sensor Vision (DIRECTION.md section 3, "Sensor Vision"): one round yellow button with an eye, 64 pixels, on the picture at its bottom left;
// one click turns it on and one more turns it off. While it is on, the picture cools to a soft blue-violet, the devices glow and show what they
// sense (pale cyan), connected devices carry yellow rings, things that are not connected carry grey outlines, and pink threads of moving dots run
// to Nook's hub. A click on a ring opens the device card. The level decides when the button has the turning outline (class "next").
//   const v = makeVision(api, s, { into: view, onCard: (id) => {} });  v.set(true);  v.card('peep');
import { THREE, cam } from '../../level-kit/stage.js';
import { DEVICES, NOT_CONNECTED } from './layout.js';
import { speakable } from '../../explorer/speak.js';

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
  const dev = api.devices;
  const apply = () => {
    // the light: lerp from what the hour set towards the cool colours, by k
    if (!saved || k === 0) saved = { hs: s.hemi.color.clone(), hg: s.hemi.groundColor.clone(), hi: s.hemi.intensity, sc: s.sun.color.clone(), si: s.sun.intensity, fog: s.scene.fog ? s.scene.fog.color.clone() : null };
    s.hemi.color.copy(saved.hs).lerp(COOL.hemiSky, k * 0.75); s.hemi.groundColor.copy(saved.hg).lerp(COOL.hemiGround, k * 0.75); s.hemi.intensity = saved.hi * (1 + k * 0.12);
    s.sun.color.copy(saved.sc).lerp(COOL.sun, k * 0.6); s.sun.intensity = saved.si * (1 - k * 0.3); if (saved.fog) s.scene.fog.color.copy(saved.fog).lerp(COOL.fog, k * 0.5);
    const show = k > 0.02;
    for (const d of Object.values(dev)) { const vis = show && d.inView !== false && (!d.root || isShown(d.root)); if (d.sense) d.sense.visible = vis; d.ring.visible = vis;
      for (const m of d.glow) { m.emissive.copy(m.userData.em0).lerp(new THREE.Color(d.connected === false ? '#000000' : '#7fe6ff'), k * 0.5); m.emissiveIntensity = Math.max(m.userData.ei0, k * 0.55); } }
    for (const [id, th] of Object.entries(api.threads)) { th.set(show && dev[id].inView !== false && isShown(dev[id].root)); th.bright = k; }
  };
  // which devices are in the picture: in front of the camera, inside its view and not too far. Only those show a ring, a shape and a thread, so that a
  // room seen from inside does not fill with the rings of the whole house
  const ZERO = new THREE.Vector3(), fr = new THREE.Frustum(), pm = new THREE.Matrix4(); let seenT = -1;
  for (const d of Object.values(dev)) d.ringHome = d.ring.position.clone();
  const seen = () => { pm.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse); fr.setFromProjectionMatrix(pm); const far = o.far || 26;
    for (const d of Object.values(dev)) { const p = d.root && d.ring.parent === d.root ? d.root.getWorldPosition(new THREE.Vector3()) : d.anchor; d.inView = fr.containsPoint(p) && p.distanceTo(cam.position) < far; } apply(); };
  const isShown = (o3) => { if (!o3) return true; let p = o3; while (p) { if (!p.visible) return false; p = p.parent; } return true; };
  api.tickers.push((t, dt) => { if (k !== goal) { k = goal > k ? Math.min(goal, k + dt / 0.45) : Math.max(goal, k - dt / 0.45); apply(); }
    if (k > 0 && t - seenT > 0.5) { seenT = t; seen(); }
    if (k > 0) for (const d of Object.values(dev)) if (d.ring.visible) { d.ring.quaternion.copy(cam.quaternion); const w = d.ring.parent.localToWorld(d.ringHome.clone()), dist = w.distanceTo(cam.position);
      // the ring stands a little in front of its device, towards the camera, so that the device does not cut it; walls and people still hide it
      const toward = cam.position.clone().sub(w).normalize().multiplyScalar(Math.min(d.ringR * 1.1, dist * 0.3)), p = w.add(toward); d.ring.parent.worldToLocal(p); d.ring.position.copy(p);
      // rings stay large enough to click: at least 56 pixels across in the picture
      const px = (h) => h / (2 * dist * Math.tan(cam.fov * Math.PI / 360)) * (s.viewH || 530), want = 56 / px(2 * d.ringR); d.ring.scale.setScalar(Math.min(Math.max(1, want), 130 / px(2 * d.ringR))); } });
  const v = {
    el: box, button: btn, get on() { return on; },
    set(to, instant = false) { on = !!to; goal = on ? 1 : 0; if (on) seen(); if (instant) { k = goal; apply(); }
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

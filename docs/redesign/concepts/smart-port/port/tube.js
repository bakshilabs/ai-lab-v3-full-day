// The message tube, its canisters, the hand-off card and the spyglass (DIRECTION.md section 3, "How the child sees the team think"). The tube
// is the picture of the idea of this game: a clear glass tube with brass joints on iron posts at waist height, along which every message
// whistles as a small canister with a light inside it.
//
//   buildTube(parent, { main, branch, stations, y })   builds the tube from the routes in layout.js (TUBE); gives { routes, stations,
//       send(route, { from, to, ask, colour, sec }) (a canister runs along a route and resolves when it arrives), canisters, tick(t, dt),
//       collar(name, at) (a brass collar on the tube, which Hand-off Debugger hangs the child's flag on) }
//     routes: 'main' and 'branch', each a THREE.CurvePath; a station is { name, at (world point), hatch (the brass hatch, open(k)) }
//   canister(parent, o)     a canister by itself: a glass capsule with brass ends and a light inside; o.ask adds the small blue-and-white flag;
//                           o.cap 'yellow' gives it the yellow cap of a thing the child can click (only for a level that makes it clickable)
//   spyglass(o)             a round window of o.size (220) pixels with a brass rim, placed in the page at o.left / o.right / o.top; it draws
//                           its own small renderer: spy.show(scene, { eye, at, fov }), spy.hide(), spy.render(); spy.el is its element
//   handoffCard(o)          the hand-off card: three panels side by side, o.told, o.did and o.next, each { title, el or canvas } (the titles
//                           are the plan's own, "What Tally was told", "What Tally did", "What Tally told Rumble"); gives { el, open(), close() }
import { THREE, mat, box, cyl, ball, group } from './mats.js';
import { TUBE, TUBE_Y } from './layout.js';

const GLASS = new THREE.MeshPhysicalMaterial({ color: '#e8f6ff', roughness: 0.04, metalness: 0, transmission: 0.0, transparent: true, opacity: 0.32, clearcoat: 1, clearcoatRoughness: 0.05, envMapIntensity: 1.6, depthWrite: false, side: THREE.DoubleSide });
const BRASS = mat('#c99a48', { rough: 0.26, metal: 0.92 }), IRON = mat('#3a3f48', { rough: 0.5, metal: 0.4, tex: 'iron', bump: 0.3 });
const SIGF = (() => { const c = document.createElement('canvas'); c.width = 64; c.height = 48; const x = c.getContext('2d'); x.fillStyle = '#f7f4ee'; x.fillRect(0, 0, 64, 48); x.fillStyle = '#2f6fd0'; x.beginPath(); x.moveTo(0, 0); x.lineTo(64, 0); x.lineTo(0, 48); x.closePath(); x.fill(); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();

export function canister(parent, o = {}) { const g = group(parent, ...(o.at || [0, 0, 0])); g.userData.kind = 'canister';
  const glow = new THREE.MeshStandardMaterial({ color: '#fff4e0', emissive: o.colour || '#ffd9a0', emissiveIntensity: 2.6, roughness: 0.2 });
  cyl(g, 0, -0.16, 0, 0.075, 0.32, new THREE.MeshPhysicalMaterial({ color: '#f4fbff', roughness: 0.05, transparent: true, opacity: 0.5, clearcoat: 1, depthWrite: false }), { rz: Math.PI / 2, cast: false }).position.set(0, 0, 0);
  ball(g, 0, 0, 0, 0.05, glow, { sx: 2.2, cast: false });
  for (const sx of [-1, 1]) cyl(g, sx * 0.17, -0.03, 0, 0.08, 0.06, o.cap === 'yellow' && sx > 0 ? mat('#ffcf2e', { rough: 0.4 }) : BRASS, { rz: Math.PI / 2, cast: false }).position.set(sx * 0.17, 0, 0);
  const light = new THREE.PointLight(o.colour || '#ffd9a0', 1.6, 3.5, 2); g.add(light); g.light = light;
  if (o.ask) { const f = group(g, -0.12, 0.08, 0); cyl(f, 0, 0, 0, 0.008, 0.18, BRASS, { cast: false }); const m = new THREE.Mesh(new THREE.PlaneGeometry(0.14, 0.1), new THREE.MeshStandardMaterial({ map: SIGF, side: THREE.DoubleSide })); m.position.set(0.07, 0.13, 0); f.add(m); g.flag = f; }
  return g; }

export function buildTube(parent, o = {}) { const routes = {}, stations = {}, canisters = [], collars = {}; const y = o.y ?? TUBE_Y, root = group(parent); root.name = 'message tube';
  const mk = (pts) => { const path = new THREE.CurvePath(); for (let i = 0; i < pts.length - 1; i++) path.add(new THREE.LineCurve3(new THREE.Vector3(pts[i][0], y, pts[i][1]), new THREE.Vector3(pts[i + 1][0], y, pts[i + 1][1]))); return path; };
  for (const [name, pts] of [['main', o.main || TUBE.main], ['branch', o.branch || TUBE.branch]]) { const path = mk(pts); routes[name] = path;
    for (let i = 0; i < pts.length - 1; i++) { const a = new THREE.Vector3(pts[i][0], y, pts[i][1]), b = new THREE.Vector3(pts[i + 1][0], y, pts[i + 1][1]), len = a.distanceTo(b), mid = a.clone().add(b).multiplyScalar(0.5);
      const m = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, len, 20, 1, true), GLASS); m.position.copy(mid); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize()); m.renderOrder = 5; root.add(m);
      // brass joints every 3 units and at the ends, with an iron post under every second joint
      const n = Math.max(1, Math.round(len / 3)); for (let k = 0; k <= n; k++) { const p = a.clone().lerp(b, k / n), j = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.14, 18), BRASS); j.position.copy(p); j.quaternion.copy(m.quaternion); j.castShadow = true; root.add(j);
        if (k % 2 === 0) { box(root, p.x, 0, p.z, 0.1, y - 0.18, 0.1, IRON); box(root, p.x, y - 0.24, p.z, 0.36, 0.06, 0.1, IRON).rotation.y = Math.atan2(b.x - a.x, b.z - a.z) + Math.PI / 2; box(root, p.x, 0, p.z, 0.3, 0.05, 0.3, IRON); } } } }
  // the stations: a brass hatch on a short pedestal, with a little lamp that shows when a canister is waiting
  for (const [name, at] of Object.entries(o.stations || TUBE.stations)) { const g = group(root, at[0], 0, at[1]); box(g, 0, 0, 0, 0.5, y - 0.2, 0.5, IRON); const hatch = group(g, 0, y - 0.2, 0); box(hatch, 0, 0, 0, 0.62, 0.42, 0.56, BRASS); const lid = group(hatch, 0, 0.42, -0.28); box(lid, 0, 0, 0.28, 0.64, 0.05, 0.58, BRASS); hatch.userData.lid = lid;
    const lamp = ball(hatch, 0.32, 0.3, 0, 0.05, new THREE.MeshStandardMaterial({ color: '#d8f0ff', emissive: '#7fd0ff', emissiveIntensity: 0.3 }), { cast: false });
    stations[name] = { name, at: new THREE.Vector3(at[0], y, at[1]), group: g, hatch, open: (k) => { lid.rotation.x = -k * 1.9; }, lamp: (k) => { lamp.material.emissiveIntensity = 0.3 + 2.4 * k; } }; }
  // a run of a canister along a route, from one fraction of it to another
  const send = (route, s = {}) => new Promise((res) => { const c = canister(root, { ask: s.ask, colour: s.colour }); const path = routes[route]; canisters.push({ c, path, from: s.from ?? 0, to: s.to ?? 1, sec: s.sec || 3, t0: null, res }); });
  const collar = (name, at) => { const g = group(root, at[0], y, at[1]); const m = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.3, 20), BRASS); m.rotation.z = Math.PI / 2; g.add(m); collars[name] = g; return g; };
  const tick = (t) => { for (const r of [...canisters]) { if (r.t0 === null) r.t0 = t; const k = Math.min(1, (t - r.t0) / r.sec), e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2, f = r.from + (r.to - r.from) * e; const p = r.path.getPointAt(Math.max(0, Math.min(1, f))), q = r.path.getTangentAt(Math.max(0.001, Math.min(0.999, f))); r.c.position.copy(p); r.c.rotation.y = Math.atan2(-q.z, q.x);
      if (k >= 1) { canisters.splice(canisters.indexOf(r), 1); r.res(r.c); } } };
  return { group: root, routes, stations, send, canisters, collar, collars, tick };
}

// ---- the spyglass ------------------------------------------------------------------------------------------------------------------------
let spyCss = false;
export function spyglass(o = {}) { const size = o.size || 220;
  if (!spyCss) { spyCss = true; const st = document.createElement('style'); st.textContent = `.spyglass{position:absolute;border-radius:50%;overflow:hidden;pointer-events:none;z-index:6;box-shadow:0 0 0 7px #b98a3e,0 0 0 10px #7a5626,0 6px 18px rgba(20,28,48,.45);background:#1f2a44}.spyglass canvas{width:100%;height:100%;display:block}.spyglass::after{content:'';position:absolute;inset:0;border-radius:50%;box-shadow:inset 0 0 22px rgba(10,16,30,.55)}`; document.head.append(st); }
  const el = document.createElement('div'); el.className = 'spyglass'; Object.assign(el.style, { width: size + 'px', height: size + 'px' }); for (const k of ['left', 'right', 'top', 'bottom']) if (o[k] != null) el.style[k] = typeof o[k] === 'number' ? o[k] + 'px' : o[k];
  const cv = document.createElement('canvas'); el.append(cv); (o.into || document.getElementById('view')?.parentElement || document.body).append(el);
  const r = new THREE.WebGLRenderer({ canvas: cv, antialias: true }); r.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); r.setSize(size, size, false); r.outputColorSpace = THREE.SRGBColorSpace; r.toneMapping = THREE.ACESFilmicToneMapping; r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap;
  const cam = new THREE.PerspectiveCamera(24, 1, 0.05, 3000); let scene = null; el.style.display = 'none';
  return { el, renderer: r, camera: cam, show(sc, v) { scene = sc; cam.fov = v.fov || 24; cam.position.set(...v.eye); cam.lookAt(...v.at); cam.updateProjectionMatrix(); el.style.display = ''; this.render(); return this; }, hide() { el.style.display = 'none'; scene = null; }, render() { if (scene) r.render(scene, cam); } };
}

// ---- the hand-off card -------------------------------------------------------------------------------------------------------------------
let cardCss = false;
export function handoffCard(o = {}) {
  if (!cardCss) { cardCss = true; const st = document.createElement('style'); st.textContent = `.handoff{position:absolute;left:50%;bottom:12px;transform:translateX(-50%);display:flex;gap:12px;padding:14px;background:#fbf6ea;border-radius:14px;box-shadow:0 8px 26px rgba(20,28,48,.35);z-index:7;color:#1f2a44;font:600 15px/1.3 'Bricolage Grotesque',Arial,sans-serif}.handoff[hidden]{display:none}.handoff section{width:240px;display:flex;flex-direction:column;gap:8px}.handoff h3{margin:0;font:800 16px/1.2 'Bricolage Grotesque',Arial,sans-serif}.handoff .pane{flex:1;min-height:150px;border-radius:10px;background:#efe7d4;overflow:hidden;display:flex;align-items:center;justify-content:center}.handoff .pane canvas{max-width:100%;max-height:100%}.handoff .arrow{align-self:center;font:900 26px/1 sans-serif;color:#7a8296}`; document.head.append(st); }
  const el = document.createElement('div'); el.className = 'handoff'; el.hidden = true;
  const panel = (p) => { const s = document.createElement('section'), h = document.createElement('h3'), pane = document.createElement('div'); h.textContent = p.title || ''; pane.className = 'pane'; if (p.el) pane.append(p.el); else if (p.canvas) pane.append(p.canvas); s.append(h, pane); return s; };
  const arrow = () => { const a = document.createElement('div'); a.className = 'arrow'; a.textContent = '→'; a.setAttribute('aria-hidden', 'true'); return a; };
  el.append(panel(o.told || {}), arrow(), panel(o.did || {}), arrow(), panel(o.next || {})); (o.into || document.getElementById('view')?.parentElement || document.body).append(el);
  return { el, open() { el.hidden = false; return this; }, close() { el.hidden = true; return this; } };
}

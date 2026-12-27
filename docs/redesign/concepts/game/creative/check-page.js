// check-page.js: opens each part of the creative play by itself, for the test pictures and the play.
//   ?at=play (the default: the invitation and then the creative play, as in the game), create (without the invitation), spots, worlds, photo, shot
//   ?looks=a|b|c  the ready-made looks;  ?world=sample  begins with the sample world;  ?light=1  in the evening;  ?view=down;  ?kind=tree  the thing whose places show;  ?w= &h= &pic=postcard|above|down for photo and shot
// Only ?at=play keeps the world under its real key; every other setting writes to a key of its own, which is emptied first
import { $, setPlace, ui } from '../../level-kit/shell.js';
import { THREE, setScene, start, QS, project, resize, cur, cam, canvas } from '../../level-kit/stage.js';
import { hasWorld, askReplaceWorld } from '../../explorer/creative.js';
import { openCreative, worlds, sample, CREATIVE_KEY } from './create.js';
import { makeWorld, ABOVE, DOWN } from './world.js';
import { townPicture, postcard, CARD } from './photo.js';
import { LOOKS } from './look.js';
import { SPOTS2 } from './spots.js';
const at = QS.get('at') || 'play', look = LOOKS[QS.get('looks')] || LOOKS.a, light = QS.get('light') === '1' ? 1 : 0, TEST = 'ecogame.creative.test'; setPlace({ number: 1, town: 'Eco Town', level: '' }); $('label').hidden = true;
const put = (d) => { try { if (d) localStorage.setItem(TEST, JSON.stringify(d)); else localStorage.removeItem(TEST); } catch (e) { /* no memory */ } };
const app = window.app = { hasWorld, project, SPOTS2, left: 0, openCreative, townPicture, postcard, look, light };
const leaving = () => { app.left++; const W = makeWorld({ look, things: [], light: 1 }); W.view(DOWN); setScene(W.s); app.c = null; };
const invitePicture = () => townPicture({ ...sample(LOOKS.a), view: 'above', w: 800, h: 450 });
if (at === 'photo' || at === 'shot') { const w = +QS.get('w') || 1120, h = +QS.get('h') || 720, d = QS.get('world') === 'sample' ? sample(look, light) : { look, things: [], light }; await new Promise((r) => setTimeout(r, 100)); { const n = (QS.get('cam') || '').split(',').map(Number); if (n.length === 7) Object.assign(CARD, { eye: n.slice(0, 3), at: n.slice(3, 6), fov: n[6] }); } const c = townPicture({ ...d, view: QS.get('pic') || 'postcard', w, h }); document.body.append(c); c.style.cssText = `z-index:99;position:fixed;left:0;top:0;width:${w}px;height:${h}px`; window.shotReady = true; }
else if (at === 'spots') { const W = makeWorld({ look, things: [], light }, { live: () => true, above: () => true, kind: () => null, put() {}, take() {}, paint() {} }); W.view(ABOVE); setScene(W.s); W.marks('tree'); for (const p of W.s.picks) if (p.spot) p.nudge = null; app.W = W; start(); }
else if (at === 'worlds') { put(sample(LOOKS.c, 1)); const base = makeWorld({ look, things: [], light: 1 }); base.view(DOWN); setScene(base.s); start(); app.answer = askReplaceWorld(worlds({ look, key: TEST })); }
else { const own = at === 'play'; if (!own) put(QS.get('world') === 'sample' ? sample(look, light) : light ? { look, things: [], light } : null); const base = makeWorld({ look, things: [], light: 1 }); base.view(DOWN); setScene(base.s); start(); resize();
  app.open = (o = {}) => { app.c = openCreative({ look, key: own ? CREATIVE_KEY : TEST, invite: own, picture: own ? invitePicture() : null, onLeave: leaving, ...o }); return app.c; }; app.open(); if (QS.get('view') === 'down') app.c.go(false); if (QS.get('kind')) app.c.choose(QS.get('kind')); }
// for the play script: where on the page the mouse has to be to reach a thing in the picture, found in the same way as the stage finds what is under the mouse. all: how many points of the grid reach it
const ray = new THREE.Raycaster(), v = new THREE.Vector2(); app.under = (x, y) => { const r = canvas.getBoundingClientRect(); v.set((x - r.left) / r.width * 2 - 1, 1 - (y - r.top) / r.height * 2); ray.setFromCamera(v, cam); let best = null, d = Infinity; for (const p of cur.picks) { if (!p.can()) continue; const h = ray.intersectObject(p.mesh, false)[0]; if (h && h.distance < d) { d = h.distance; best = p; } } return best; };
const label = (p) => (!p ? '' : p.spot ? `spot ${p.spot}` : p.thing ? `thing ${p.thing}` : p.visitor ? `visitor ${p.visitor}` : p.family ? 'family' : cur.picks.indexOf(p) < 6 ? `place ${cur.picks.indexOf(p)}` : 'valley');
app.map = (step = 5) => { const r = canvas.getBoundingClientRect(), out = {}; for (let y = r.top + 2; y < r.bottom - 2; y += step) for (let x = r.left + 2; x < r.right - 2; x += step) { if (document.elementFromPoint(x, y) !== canvas) continue; const l = label(app.under(x, y)); if (l) (out[l] = out[l] || []).push([x, y]); } return out; };
app.find = (name, step = 5) => { const a = app.map(step)[name]; if (!a) return null; const mx = a.reduce((n, p) => n + p[0], 0) / a.length, my = a.reduce((n, p) => n + p[1], 0) / a.length; return a.reduce((b, p) => (Math.hypot(p[0] - mx, p[1] - my) < Math.hypot(b[0] - mx, b[1] - my) ? p : b)); };
app.ready = true;

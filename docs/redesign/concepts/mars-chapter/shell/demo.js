// demo.js: the shell's own demonstration, for the pictures (shots.mjs) and the play script (play.mjs). No game imports it.
import { $, setPlace, says, setTray, btn, ui } from '../../level-kit/shell.js';
import * as F from './figures.js';
import { reveal } from './rewards.js';
import { gameRecord, stampEarned, newAttempt, rewards } from './attempt.js';
import { finishedChoices, askReplay } from './finished.js';
import { creativeFrame } from './creative.js';
import { mark, marks } from './marks.js';
import { crest, crestImage, crestBlocks } from './crest.js';
import { small, still } from './slip.js';
import { discoveries, found } from '../../discovery/discovery.js';

const Q = new URLSearchParams(location.search), P = 'marssignal', view = $('view');
setPlace({ label: '' }); ui({ say: [], tray: [] }); { const l = $('label'); if (l) l.hidden = true; }

// a flat Mars for the background, and the same as the postcard's picture
const R = (x, y, w, h, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`;
const scene = (w, h) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="k${w}" x2="0" y2="1"><stop offset="0" stop-color="#c98f6d"/><stop offset=".6" stop-color="#efc9a2"/></linearGradient></defs>${R(0, 0, w, h, `url(#k${w})`)}${[0, .16, .4, .62, .83].map((x, i) => R(x * w, h * (.42 - i % 3 * .05), w * .22, h * .3, ['#a85a3c', '#9b5036', '#b36545'][i % 3])).join('')}${R(0, h * .58, w, h * .42, '#c0693f')}${R(0, h * .66, w, h * .03, '#b05c36')}${R(0, h * .82, w, h * .04, '#a95631')}
 ${R(w * .3, h * .42, w * .17, h * .2, '#f6f1e7')}${R(w * .3, h * .5, w * .17, h * .03, '#1f9e98')}${[0, 1, 2, 3].map((i) => R(w * (.315 + i * .038), h * .55, w * .02, h * .04, '#3a5269')).join('')}${R(w * .335, h * .34, w * .1, h * .08, '#cfe6ea')}${R(w * .72, h * .22, w * .012, h * .38, '#f6f1e7')}${R(w * .7, h * .22, w * .05, h * .05, '#1f9e98')}${R(w * .55, h * .66, w * .09, h * .05, '#f6f1e7')}${R(w * .56, h * .71, w * .02, h * .035, '#2c3448')}${R(w * .61, h * .71, w * .02, h * .035, '#2c3448')}</svg>`;
const place = document.createElement('div'); place.id = 'demo-place'; place.innerHTML = scene(1280, 524); view.append(place);
const night = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="400" height="300">${R(0, 0, 400, 300, '#16204a')}${[[40, 40], [90, 90], [180, 30], [250, 70], [350, 40], [320, 130], [140, 150]].map(([x, y]) => R(x, y, 5, 5, '#f4efdc')).join('')}<circle cx="70" cy="190" r="42" fill="#3f8ed0"/><path d="M45 175h30v14H60v16H42z" fill="#4c9a5b"/><circle cx="330" cy="200" r="32" fill="#b5512f"/><path d="M125 185q75 -60 160 0" stroke="#7fe0da" stroke-width="5" stroke-dasharray="12 9" fill="none"/></svg>`;

// Mars Signal Crisis's approved badge, postcard and fact, word for word from Part 2; the line is a gap until it is written
const REWARD = { prefix: P, picture: scene(1120, 720), title: 'The World’s Slowest Conversation', line: '[the one celebratory sentence of the mission]',
  badge: { slug: 'communications-engineer', title: 'Communications Engineer', career: 'Network engineers design and maintain the connections that allow computers to communicate.', colour: '#0f7f8f',
    draw(x, s) { x.fillStyle = '#dff0f1'; x.fillRect(0, 0, s, s); x.fillStyle = '#c0693f'; x.fillRect(0, s * .74, s, s * .26); x.strokeStyle = '#1f2a44'; x.lineWidth = s * .035; x.beginPath(); x.moveTo(s * .38, s * .76); x.lineTo(s * .5, s * .3); x.lineTo(s * .62, s * .76); x.moveTo(s * .42, s * .6); x.lineTo(s * .58, s * .6); x.stroke(); x.strokeStyle = '#0f7f8f'; for (const r of [.12, .21, .3]) { x.beginPath(); x.arc(s * .5, s * .28, s * r, -.6, .6); x.stroke(); x.beginPath(); x.arc(s * .5, s * .28, s * r, Math.PI - .6, Math.PI + .6); x.stroke(); } } },
  fact: { title: 'The World’s Slowest Conversation', text: 'Even though radio signals travel at the speed of light, a message between Earth and Mars can take several minutes to arrive. Depending on how far apart the planets are, a question and its reply could take around forty minutes!', picture: night } };
const D = { game: 'shelldemo', key: `${P}.discovery.v1`, card: { title: REWARD.fact.title, text: REWARD.fact.text, pic: night },
  events: [['a', 40], ['b', 34], ['c', 1], ['d', 25]].map(([id, points]) => ({ id, level: 1, points, kind: 'notice', why: '[why]', clue: '[clue]' })) };
const NEXT = () => btn('Next', 'sun next', () => {}), calls = [];

const VIEWS = {
  figures() { const at = (top, left) => ({ top, left }), S = {};
    S.day = F.clock({ value: 1000, into: view, at: at(24, 40) }); S.sol = F.clock({ value: 1000, sol: 3, into: view, at: at(24, 220) }); S.orbit = F.clock({ form: 'orbit', value: 2538, into: view, at: at(24, 500) });
    S.left = F.countdown({ seconds: 45, into: view, at: at(86, 40) }); S.warn = F.countdown({ seconds: 8, sound: false, into: view, at: at(86, 220) }); S.gate = F.countdown({ seconds: 14, form: 'seconds', into: view, at: at(86, 420) }); S.gate2 = F.countdown({ seconds: 6, form: 'seconds', sound: false, into: view, at: at(86, 640) });
    const G = [['air', 8], ['heat', 6], ['water', 3], ['power', 10]].map(([shape, value], i) => F.gauge({ shape, value, danger: 4, into: view, at: at(160, 40 + i * 78) }));
    G.push(F.gauge({ shape: 'fuel', value: 64, max: 100, unit: '%', danger: 30, line: 20, below: '#6d3a5c', into: view, at: at(160, 370) }), F.gauge({ shape: 'fuel', value: 27, max: 100, unit: '%', danger: 30, line: 20, below: '#6d3a5c', into: view, at: at(160, 480) }),
      F.gauge({ shape: 'tank', value: 120, max: 240, line: 90, name: 'litres', into: view, at: at(160, 600) }));
    [['air', 8], ['heat', 3], ['water', 10]].forEach(([shape, value], i) => G.push(F.gauge({ shape, value, danger: 4, height: 82, into: view, at: at(16, 1040 + i * 72) })));
    S.beady = F.sure({ name: 'Beady', value: 61, into: view, at: at(170, 740) }); S.sorter = F.sure({ name: 'The Sorter', value: 94, into: view, at: at(258, 740) });
    F.lost({ text: '[one whole sentence that says what happened]', on: 'picture', sound: false, into: Object.assign(view.appendChild(document.createElement('div')), { style: 'position:absolute;left:740px;top:128px;width:480px' }) });
    const b = document.createElement('div'); b.className = 'demo-paper'; b.style.cssText += 'left:40px;top:346px;display:flex;gap:26px;align-items:center'; view.append(b);
    F.clock({ value: 465, on: 'paper', size: 54, into: b }); F.countdown({ seconds: 45, on: 'paper', into: b }); F.countdown({ seconds: 9, on: 'paper', sound: false, into: b }); F.gauge({ shape: 'water', value: 5, on: 'paper', height: 120, into: b }); F.gauge({ shape: 'heat', value: 2, danger: 4, on: 'paper', height: 120, into: b }); F.sure({ name: 'Beady', value: 38, on: 'paper', into: b });
    const l = F.lost({ text: '[one whole sentence that says what happened]', sound: false, into: b }); l.style.width = '230px';
    const c = document.createElement('canvas'); c.width = 440; c.height = 220; c.style.cssText = 'position:absolute;left:1010px;top:176px;width:220px;height:110px'; view.append(c); const x = c.getContext('2d'), dr = () => { x.fillStyle = '#22304a'; x.fillRect(0, 0, 440, 220); F.onCanvas(x, { text: F.dayText('06:25'), y: 60, size: 84 }); F.onCanvas(x, { text: '0:07', y: 160, size: 84, danger: true, sand: true }); }; dr(); document.fonts.load("800 40px Bricolage").then(dr);
    S.pause = F.pauseButton({ stops: [S.left, S.gate] }); setTray([NEXT(), S.pause.el]);
    const y = still('Start', '', () => {}); y.style.cssText = 'position:absolute;left:1070px;top:306px;background:var(--ui-sun)'; view.append(y); window.demo.S = S; S.G = G;
    if (Q.has('run')) { S.left.start(+Q.get('run') || 45); if (Q.has('paused')) S.pause.press(); } },
  reveal() { window.demo.r = reveal({ ...REWARD, stamped: Q.has('stamped') ? Q.get('stamped') === '1' : stampEarned(P, D), onDone: () => { calls.push('done'); says([]); setTray([]); } }); },
  choices() { window.demo.c = finishedChoices({ prefix: P, D, rewards: REWARD, onCreate: () => calls.push('create'), onReplay: () => calls.push('replay'), onDiscoveries: () => calls.push('discoveries'), onMap: () => calls.push('map') }); },
  creative() { const HUE = ['#f6f1e7', '#1f9e98', '#7d5cc0', '#d9643c', '#4c9a5b']; let w = Array(10).fill(0); const B = w.map((_, i) => { const b = document.createElement('button'); b.className = 'demo-block'; b.style.left = `${300 + i * 68}px`; b.style.top = '250px'; b.dataset.pressOwn = ''; b.onclick = () => { w[i] = (w[i] + 1) % HUE.length; draw(); f.changed(); }; view.append(b); return b; });
    const draw = () => B.forEach((b, i) => { b.style.background = HUE[w[i]]; }); draw();
    const f = creativeFrame({ key: `${P}.creative.v1`, read: () => ({ blocks: w }), write: (v) => { w = v.blocks; draw(); }, onLeave: () => calls.push('leave') }); setTray([f.undoButton, f.resetButton, f.leaveButton]); window.demo.f = f; window.demo.world = () => w.join(''); },
  async crest() { const h = document.createElement('div'); h.className = 'demo-paper'; h.style.cssText += 'left:70px;top:70px;display:flex;gap:40px;align-items:center'; h.innerHTML = crest(260) + crest(96) + crest(40); view.append(h);
    const { THREE } = await import('../../kit-v2.js'), c = document.createElement('canvas'); c.style.cssText = 'position:absolute;inset:auto;left:760px;top:50px;width:420px;height:400px'; view.append(c); const r = new THREE.WebGLRenderer({ canvas: c, antialias: true, alpha: true }); r.setSize(420, 400, false); r.outputColorSpace = THREE.SRGBColorSpace; r.shadowMap.enabled = true;
    const s = new THREE.Scene(); s.add(new THREE.HemisphereLight('#ffffff', '#c98f6d', 1.9)); const d = new THREE.DirectionalLight('#fff3dd', 2.4); d.position.set(-3, 4, 5); d.castShadow = true; d.shadow.normalBias = 0.03; s.add(d); const g = crestBlocks(THREE, { size: 3 }); g.rotation.y = -0.45; s.add(g); const cm = new THREE.PerspectiveCamera(30, 1.05, .1, 50); cm.position.set(0, .3, 7.2); cm.lookAt(0, 0, 0); r.render(s, cm); setTray([NEXT()]); },
};
window.demo = { calls, F, D, P, REWARD, rec: gameRecord(P), stampEarned: () => stampEarned(P, D), newAttempt: (k) => newAttempt(P, D, k), rewards: () => rewards(P), mark, marks, crestImage, askReplay, find: (id) => found(D, id), share: () => Math.round(discoveries(D).share() * 100), reveal: (o) => (window.demo.r = reveal({ ...REWARD, onDone: () => calls.push('done'), ...o })), show: (v) => VIEWS[v]() };
if (Q.get('view') && VIEWS[Q.get('view')]) await VIEWS[Q.get('view')]();
window.demo.ready = true;

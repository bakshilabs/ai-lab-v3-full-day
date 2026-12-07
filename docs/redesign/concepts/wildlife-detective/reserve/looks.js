// The nine looks of Riverbend Reserve (direction section 3, "The light and weather through the story"). A look is plain data: the colours of the
// sky, the sun or moon, the light from the sky and the ground, the haze, the mist, the water, the clouds, and which of stars, moon, rain,
// shafts of light, glow-worms and dew it has. No light is yellow: the sun and its light are peach, rose and amber.
//   reserveLook(name, { k })   a look by name. 'dusk' takes k from 0 (20:40, amber) to 1 (21:20, deep blue with the first stars)
//   mixLook(a, b, k)           a look part of the way from a to b, for a change of light over time (for example night to dawn-clear in 3 seconds)
export const LOOKS = {
  'dawn-mist': { time: '05:40', sky: ['#6f86c2', '#c8b0c4', '#f4c8b9'], glow: '#ffae8a', glowK: 1.1, disc: '#ffe4d6', discK: 2.4, sunDir: [0.93, 0.07, -0.36], sunCol: '#ffb08c', sunPow: 1.5,
    hemi: ['#c5c4dc', '#8a7a72', 1.25], fog: ['#ead2cf', '#ffcfb4', 0.0105], mist: [0.034, 0.5, '#f3e9e8'], water: ['#3d5066', '#7c8a98', '#34463b', '#6e5642', '#d6cfd6'],
    cloud: 0.22, cloudLit: '#ffd2c2', cloudShade: '#a99db6', cloudSoft: 0.35, belt: '#d7a3b6', beltK: 0.35, night: 0.25, bloom: 0.6, glint: 0.7, wind: 0.25, reflK: 1 },
  night: { time: '03:30', sky: ['#050a1f', '#111c44', '#26355f'], glow: '#4a5f9e', glowK: 0.25, discK: 0, sunDir: [-0.34, 0.5, 0.79], sunCol: '#93a8e6', sunPow: 0.7,
    hemi: ['#3c4f8c', '#131a2c', 0.62], fog: ['#1b284f', '#2b3d72', 0.0072], mist: [0.012, 0.6, '#58689a'], water: ['#08122c', '#122046', '#0a150f', '#160f08', '#33446a'],
    stars: 1, moon: true, moonDir: [-0.34, 0.5, 0.79], cloud: 0.16, cloudLit: '#4b5a8a', cloudShade: '#141c38', night: 1, worms: true, bloom: 0.85, glint: 0.55, wind: 0.2, reflK: 1 },
  'dawn-clear': { time: '05:50', sky: ['#5d8fd2', '#b9c5e4', '#ffcdc0'], glow: '#ffb39a', glowK: 1.0, disc: '#fff0e6', discK: 2.6, sunDir: [0.9, 0.09, -0.42], sunCol: '#ffc0a2', sunPow: 2.2,
    hemi: ['#cdd6f0', '#998a7a', 1.25], fog: ['#efd8d4', '#ffcdb6', 0.0062], mist: [0.012, 0.75, '#f6eeee'], water: ['#3a5d80', '#7f9cba', '#2f4636', '#6b5440', '#dcd6e0'],
    cloud: 0.2, cloudLit: '#ffd6cc', cloudShade: '#b2aac4', belt: '#e0a8b8', beltK: 0.25, night: 0.05, bloom: 0.5, glint: 1.0, wind: 0.35, reflK: 1 },
  dusk0: { time: '20:40', sky: ['#3a5597', '#d29b9f', '#ffb382'], glow: '#ff9c6e', glowK: 1.1, disc: '#ffd8c4', discK: 2.0, sunDir: [-0.55, 0.05, -0.83], sunCol: '#ffa274', sunPow: 1.9,
    hemi: ['#adaad0', '#7a5a48', 1.05], fog: ['#e7b59d', '#ffa77a', 0.0068], mist: [0.006, 0.7, '#e9d2d0'], water: ['#2d3f66', '#6a6f92', '#2a3a30', '#5d4430', '#d9b9a8'],
    cloud: 0.3, cloudLit: '#ffb48c', cloudShade: '#6a7096', belt: '#c99ab0', beltK: 0.3, night: 0.35, bloom: 0.65, glint: 1.0, wind: 0.25, reflK: 1 },
  dusk1: { time: '21:20', sky: ['#0c1740', '#28397a', '#6d6c9e'], glow: '#c27a74', glowK: 0.5, disc: '#ffd8c4', discK: 0, sunDir: [-0.6, -0.04, -0.8], sunCol: '#7e8fd2', sunPow: 0.35,
    hemi: ['#44558e', '#1c1a26', 0.75], fog: ['#3f4a7e', '#6b5f86', 0.0072], mist: [0.01, 0.7, '#7f87ac'], water: ['#0c1636', '#1c2a58', '#0d1810', '#1a1208', '#4a527c'],
    stars: 0.75, cloud: 0.25, cloudLit: '#6e6a96', cloudShade: '#1b2244', night: 0.9, worms: true, bloom: 0.8, glint: 0.6, wind: 0.2, reflK: 1 },
  rain: { time: '12:30', sky: ['#7a8796', '#a2acb8', '#c3cad2'], glow: '#d6dce2', glowK: 0.15, discK: 0, sunDir: [0.25, 0.88, 0.35], sunCol: '#dce4ee', sunPow: 0.75,
    hemi: ['#d6dde6', '#66705f', 1.95], fog: ['#b7c0ca', '#c2cad3', 0.0155], mist: [0.022, 0.42, '#d0d7de'], water: ['#3c4d58', '#6a7a84', '#2d3c32', '#5b4a3a', '#b9c5cd'],
    cloud: 1.0, cloudLit: '#c6cdd6', cloudShade: '#8994a1', cloudSoft: 0.5, rain: 1, wet: 1, night: 0.12, bloom: 0.45, glint: 0.25, wind: 0.75, reflK: 0.85 },
  'after-rain': { time: '17:00', sky: ['#3c72c0', '#9bbfe2', '#f4dac9'], glow: '#ffc19a', glowK: 1.0, disc: '#fff1e6', discK: 2.0, sunDir: [-0.84, 0.33, 0.42], sunCol: '#ffc39a', sunPow: 3.0,
    hemi: ['#c6d6ec', '#7a7058', 1.15], fog: ['#e4dcd8', '#ffd4b4', 0.0052], mist: [0.016, 0.38, '#f2ece6'], water: ['#2f5b86', '#6f9ac0', '#2e4434', '#6b5440', '#d6dde6'],
    cloud: 0.56, cloudLit: '#fff2e8', cloudShade: '#7b88a0', cloudSoft: 0.16, shafts: true, wet: 0.6, night: 0, bloom: 0.55, glint: 1.25, wind: 0.45, reflK: 1 },
  'evening-indoors': { time: '19:30', sky: ['#1d3270', '#4962a8', '#8e9fcf'], glow: '#c6a0b4', glowK: 0.5, disc: '#ffd8c4', discK: 0, sunDir: [-0.6, 0.03, -0.8], sunCol: '#8c9cd2', sunPow: 0.5,
    hemi: ['#6b7db8', '#2a2a3a', 0.75], fog: ['#7c8cbe', '#9a9cc2', 0.0085], mist: [0.008, 0.6, '#8c98c4'], water: ['#12204a', '#2a3a70', '#122016', '#1a1208', '#6a78a8'],
    cloud: 0.25, cloudLit: '#8a8cb8', cloudShade: '#283466', wet: 0.4, night: 0.95, bloom: 0.75, glint: 0.5, wind: 0.3, reflK: 1 },
  sunset: { time: '20:00', sky: ['#4a5fa2', '#e0a3b2', '#ffbe96'], glow: '#ff9e78', glowK: 1.3, disc: '#ffe0d0', discK: 2.4, sunDir: [-0.86, 0.06, -0.5], sunCol: '#ffa27a', sunPow: 2.3,
    hemi: ['#d2b9d0', '#8a6050', 1.05], fog: ['#efc0b0', '#ffae88', 0.0058], mist: [0.006, 0.7, '#f0d2cc'], water: ['#3a4a7a', '#8a86a8', '#2f4032', '#6b4a36', '#efc0b6'],
    cloud: 0.36, cloudLit: '#ffb69a', cloudShade: '#7a7fa0', belt: '#eda7b4', beltK: 0.75, night: 0.3, bloom: 0.65, glint: 1.1, wind: 0.25, reflK: 1 },
  'dawn-bright': { time: '05:30', sky: ['#3d86d8', '#a6d0f1', '#fde3d6'], glow: '#ffc6a6', glowK: 0.9, disc: '#fff4ee', discK: 2.6, sunDir: [0.88, 0.17, -0.44], sunCol: '#ffd0b2', sunPow: 3.0,
    hemi: ['#d4e4ff', '#a08a70', 1.3], fog: ['#f2e2dc', '#ffd6c0', 0.0042], mist: [0.05, 1.5, '#ffffff'], water: ['#2a6aa6', '#7ab4de', '#2e5a52', '#6b5440', '#e6eef6'],
    cloud: 0.12, cloudLit: '#ffffff', cloudShade: '#d0d8e6', dew: true, night: 0, bloom: 0.55, glint: 1.35, wind: 0.35, reflK: 1 },
};
const keys = ['sky', 'hemi', 'fog', 'mist', 'water', 'sunDir', 'moonDir'];
import { THREE } from './common.js';
const c1 = new THREE.Color(), c2 = new THREE.Color();
const mixV = (a, b, k) => { if (typeof a === 'number') return a + (b - a) * k; if (typeof a === 'string' && a[0] === '#') return '#' + c1.set(a).lerp(c2.set(b), k).getHexString(); return k < 0.5 ? a : b; };
export function mixLook(a, b, k) { const o = {}; for (const key of new Set([...Object.keys(a), ...Object.keys(b)])) { const x = a[key], y = b[key];
    if (x === undefined) o[key] = k > 0.5 ? y : (typeof y === 'number' ? 0 : y); else if (y === undefined) o[key] = k < 0.5 ? x : (typeof x === 'number' ? 0 : x);
    else if (Array.isArray(x)) o[key] = x.map((v, i) => mixV(v, y[i], k)); else o[key] = mixV(x, y, k); }
  for (const key of ['stars', 'rain', 'wet', 'beltK', 'discK', 'night', 'glowK']) o[key] = mixV(a[key] || 0, b[key] || 0, k);
  o.worms = k < 0.5 ? a.worms : b.worms; o.moon = (a.moon && k < 0.7) || (b.moon && k > 0.3); o.dew = k < 0.5 ? a.dew : b.dew; o.shafts = k < 0.5 ? a.shafts : b.shafts; return o; }
export function reserveLook(name = 'dawn-clear', o = {}) { if (name === 'dusk') { const k = Math.max(0, Math.min(1, o.k ?? 0)); return { ...mixLook(LOOKS.dusk0, LOOKS.dusk1, k), name: 'dusk', time: (() => { const m = 20 * 60 + 40 + Math.round(k * 40); return `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`; })() }; }
  const L = LOOKS[name]; if (!L) throw new Error('No look called ' + name); return { ...L, name }; }
export const LOOK_NAMES = ['dawn-mist', 'night', 'dawn-clear', 'dusk', 'rain', 'after-rain', 'evening-indoors', 'sunset', 'dawn-bright'];

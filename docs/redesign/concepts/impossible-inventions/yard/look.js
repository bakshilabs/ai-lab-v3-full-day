// The light of the fair day (DIRECTION.md section 4, "Time, weather and light through the hour"). The sun is always low outdoors: morning from
// the east, evening from the west; the middle of the day is spent indoors. The night is deep blue and readable, never black.
//   lookAt(hour)   { sun: [x, y, z] (a direction, scaled later), sunColour, sunPower, sky: [top, middle, horizon], skyLight, groundLight, lightPower,
//                    haze, night (0 to 1), lamps (0 to 1, how lit the lanterns and windows are), exposure }
const MIX = (a, b, k) => { const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16); const c = [16, 8, 0].map((s) => Math.round(((pa >> s) & 255) * (1 - k) + ((pb >> s) & 255) * k)); return '#' + c.map((v) => v.toString(16).padStart(2, '0')).join(''); };
// key hours; between them everything is mixed
const KEYS = [
  { h: 9, sun: [62, 22, 30], sunColour: '#ffe2b8', sunPower: 3.6, sky: ['#5f9fdc', '#a9d2ee', '#ffe4c4'], skyLight: '#dfeaff', groundLight: '#d9b88c', lightPower: 1.35, haze: 0.0075, night: 0, lamps: 0 },
  { h: 9.5, sun: [64, 26, 24], sunColour: '#ffe6c0', sunPower: 3.7, sky: ['#5a9ddc', '#a6d0ee', '#ffe8cc'], skyLight: '#e0ebff', groundLight: '#dab98c', lightPower: 1.35, haze: 0.007, night: 0, lamps: 0 },
  { h: 11, sun: [36, 48, 40], sunColour: '#fff0d8', sunPower: 3.4, sky: ['#4f96dc', '#9fcbef', '#f4ead8'], skyLight: '#e4eeff', groundLight: '#d6bc94', lightPower: 1.4, haze: 0.0065, night: 0, lamps: 0 },
  { h: 13.5, sun: [-10, 60, 42], sunColour: '#fff3de', sunPower: 3.4, sky: ['#4a92da', '#9bc8ee', '#f0ead8'], skyLight: '#e6efff', groundLight: '#d6bc94', lightPower: 1.4, haze: 0.0065, night: 0, lamps: 0 },
  { h: 15.5, sun: [-40, 40, 40], sunColour: '#ffe9c8', sunPower: 3.4, sky: ['#5296d8', '#a4ccec', '#f8e2c4'], skyLight: '#e2ebff', groundLight: '#d8b88a', lightPower: 1.35, haze: 0.007, night: 0, lamps: 0 },
  { h: 18.5, sun: [-66, 15, 8], sunColour: '#ffb46e', sunPower: 4.0, sky: ['#4a6fb4', '#e9a07c', '#ffc48a'], skyLight: '#c9c4e8', groundLight: '#e0a070', lightPower: 1.15, haze: 0.0095, night: 0.15, lamps: 0.75 },
  { h: 20.5, sun: [-40, 46, 30], sunColour: '#9fb4ff', sunPower: 1.15, sky: ['#0f1c4a', '#26407e', '#4f6aa8'], skyLight: '#7f92d8', groundLight: '#3a3a5a', lightPower: 1.0, haze: 0.0085, night: 1, lamps: 1 },
];
export function lookAt(hour) { let a = KEYS[0], b = KEYS[KEYS.length - 1]; if (hour <= a.h) b = a; else if (hour >= b.h) a = b; else for (let i = 0; i < KEYS.length - 1; i++) if (hour >= KEYS[i].h && hour <= KEYS[i + 1].h) { a = KEYS[i]; b = KEYS[i + 1]; break; }
  const k = a === b ? 0 : (hour - a.h) / (b.h - a.h), n = (x, y) => x + (y - x) * k;
  return { hour, sun: a.sun.map((v, i) => n(v, b.sun[i])), sunColour: MIX(a.sunColour, b.sunColour, k), sunPower: n(a.sunPower, b.sunPower), sky: a.sky.map((c, i) => MIX(c, b.sky[i], k)), skyLight: MIX(a.skyLight, b.skyLight, k), groundLight: MIX(a.groundLight, b.groundLight, k),
    lightPower: n(a.lightPower, b.lightPower), haze: n(a.haze, b.haze), night: n(a.night, b.night), lamps: n(a.lamps, b.lamps) }; }
// the time on the tower's digital clock, in figures: 9.5 is "9:30"
export const clockText = (hour) => { const h = Math.floor(hour), m = Math.round((hour - h) * 60); return `${h}:${String(m).padStart(2, '0')}`; };

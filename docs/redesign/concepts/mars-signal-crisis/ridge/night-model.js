// Colony Blackout: one night of 60 seconds, 12 for each hour from 00:00 to 05:00. Plain code, no drawing.
//   LEVERS = { lamps, water, rovers, heating, shutters }: 'self' | 'checked' | 'stopped'
//   live(night, levers, moves, until)   moves: [{ at: seconds, service, notch }]. Gives the night at that second (60 is dawn):
//        { services: { id: 'running' | 'fault' | 'failed' | 'false' }, beads: [...], falseDone: [...], realDone: [...], failed: [...], strip, mark }.  mark is 'tick' or 'cross'; it is only true at dawn
//   beads: { service, real, enters, lands, at: place, state: 'travels' | 'checked' | 'done' | 'bounced' | 'sunk', settles }
//   move(levers, service, notch)        the levers after one move, or null when both clips are in use;   clips(levers)   how many are in use
//   A service is 'fault' from its real fault until its order settles, and 'failed' only when that order bounces off a stopped minder.
//   sentence(result, service)   which of the writer's three sentences the morning sheet uses, always in this order: 'false' if any false order to it was carried out in the night, then 'failed', then 'running'
//   KITE   when Kite is in the sky, in seconds;  clockText(seconds)   the night clock;  words(result)   'a' | 'b' | 'c' for W5.12
export const SERVICES = ['lamps', 'water', 'rovers', 'heating', 'shutters'], NOTCHES = ['self', 'checked', 'stopped'], CLIPS = 2, NIGHT = 60, HOUR = 12, FALSE_TAKES = 6, REAL_WAITS = 2, REAL_TAKES = 3, CHECK_TAKES = 4;
export const PLACE = { lamps: 'green', water: 'well', rovers: 'garage', heating: 'base', shutters: 'field' };
export const sec = (h) => { const [a, b] = h.split(':').map(Number); return (a * 60 + b) / 60 * HOUR; };
export const clockText = (s) => { const m = Math.min(300, Math.floor(s / HOUR * 60 + 1e-6)); return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`; };
const F = (at, service, bowl, order) => ({ at, service, real: false, bowl, order }), R = (at, service, order) => ({ at, service, real: true, order });
export const NIGHTS = {
  1: [F('00:20', 'rovers', 'canyon', 'to the canyon'), R('00:40', 'water', 'change to pump 1'), F('01:10', 'heating', 'far', 'heaters off'), F('02:00', 'lamps', 'far', 'lamps off'), F('02:40', 'rovers', 'canyon', 'to the canyon'), R('03:30', 'heating', 'change to heater 2'), R('04:00', 'shutters', 'close the shutters'), F('04:20', 'shutters', 'far', 'open the shutters')],
  2: [F('00:20', 'rovers', 'canyon', 'to the canyon'), R('01:00', 'lamps', 'change to the second lamps'), F('01:40', 'water', 'far', 'pumps off'), F('02:20', 'heating', 'far', 'heaters off'), F('03:10', 'lamps', 'canyon', 'lamps off'), R('03:50', 'heating', 'change to heater 2'), F('04:15', 'rovers', 'canyon', 'to the canyon')],
  3: [F('00:20', 'water', 'far', 'pumps off'), R('00:55', 'heating', 'change to heater 2'), F('01:30', 'lamps', 'far', 'lamps off'), F('02:10', 'heating', 'canyon', 'heaters off'), R('02:50', 'water', 'change to pump 1'), F('03:25', 'rovers', 'canyon', 'to the canyon'), F('04:05', 'lamps', 'far', 'lamps off')] };
export const KITE = { 1: [[18, 23], [38.5, 43]], 2: [[9, 14], [44.5, 50]], 3: [[8, 15], [34, 40]] };
export const kiteUp = (night, s) => KITE[night].some(([a, b]) => s >= a && s < b);
export const START = { lamps: 'self', water: 'self', rovers: 'self', heating: 'self', shutters: 'self' };
export const clips = (L) => SERVICES.filter((q) => L[q] === 'checked').length;
export const move = (L, service, notch) => (notch === 'checked' && L[service] !== 'checked' && clips(L) >= CLIPS ? null : { ...L, [service]: notch });
export function live(night, levers, moves = [], until = NIGHT) { const at = (service, t) => { let L = { ...START, ...levers }; for (const m of [...moves].sort((a, b) => a.at - b.at)) if (m.at <= t) L = move(L, m.service, m.notch) || L; return L[service]; };
  const beads = NIGHTS[night].map((e) => { const t0 = sec(e.at), enters = e.real ? t0 + REAL_WAITS : t0, lands = enters + (e.real ? REAL_TAKES : FALSE_TAKES), notch = at(e.service, lands), settles = lands + (notch === 'checked' ? CHECK_TAKES : 0), done = notch === 'stopped' ? 'bounced' : notch === 'checked' && !e.real ? 'sunk' : 'done'; return { ...e, fault: e.real ? t0 : null, enters, lands, notch, settles, from: e.real ? PLACE[e.service] : e.bowl, state: until < lands ? 'travels' : until < settles ? 'checked' : done }; });
  const services = Object.fromEntries(SERVICES.map((q) => [q, 'running'])), falseDone = [], realDone = []; for (const b of beads.flatMap((q) => [...(q.real ? [{ t: q.fault, q, what: 'fault' }] : []), { t: q.settles, q, what: q.state }]).sort((a, c) => a.t - c.t)) { if (b.t > until) continue; const q = b.q; if (b.what === 'fault') { services[q.service] = 'fault'; } else if (b.what === 'bounced' && q.real) { services[q.service] = 'failed'; } else if (b.what === 'done') { services[q.service] = q.real ? 'running' : 'false'; (q.real ? realDone : falseDone).push(q); } }
  const failed = SERVICES.filter((q) => services[q] === 'failed'); return { night, until, services, beads: beads.filter((q) => (q.fault ?? q.enters) <= until), falseDone, realDone, failed, mark: SERVICES.every((q) => services[q] === 'running') && !falseDone.length ? 'tick' : 'cross', levers: Object.fromEntries(SERVICES.map((q) => [q, at(q, until)])) }; }
export const sentence = (r, service) => (r.falseDone.some((q) => q.service === service) ? 'false' : r.services[service] === 'failed' ? 'failed' : 'running');
export const words = (r) => (r.falseDone.length ? 'c' : r.failed.length ? 'b' : 'a');

// What the child's record shows, as plain data, so that every sentence of the closing can be proved without a browser (check-story.mjs). Nothing here draws and nothing here holds a sentence.
//   story(rec, yard)   rec holds place, poles, year, doors and square (yard/record.js); yard is level 2's own field `polesYard`, if there is one, with the floors of every Saturday
//   gives { tests, asked, wish, waits, trade: 'doors' | 'street' | 'square' | null, notes: [[kind, detail]], showed: 'goal' | 'fix' | 'wait' | null, q1, q2, q3, count }
import { forGoal, another, moods, look, WISHES } from '../../yard/poles-model.js';
import { FIXES, QUICK_FORMS, isQuick, result, ASKS } from '../../yard/doors-model.js';
export const READY_WISHES = ['list', 'doors', 'play', 'birds', 'sun'], SIX_DOORS = [2, 2, 2, 2, 0, 2, 0, 0, 2], BIG_GREEN = [3, 3, 2, 0, 0, 2, 0, 0, 2], NONE = Array(9).fill(0);
const list = (v) => (Array.isArray(v) ? v : []), num = (v) => (Number.isFinite(v) ? v : 0), same = (a, c) => a.every((v, i) => v === c[i]);
const plan = (slip) => (slip.filter((c) => c !== 'notice').length >= 5 ? another(0).floors : forGoal(slip, NONE).floors);
// (the plain ramp on the other side of the steps, 'right', is a quick fix as well, as in level 4)
// the first door whose quick fix was built, left somebody not happy, and was then changed for something else that was kept
export function changedDoor(doors) { for (const d of ['d1', 'd2', 'd3']) { const D = doors?.[d]; if (!D || !D.kept || !FIXES[d][D.kept]) continue; for (const f of list(D.tries)) { if (!(QUICK_FORMS[d].includes(f) || (d === 'd2' && f === 'right')) || f === D.kept) continue; const who = result(d, f).find((r) => r.who !== ASKS[d] && r.now === 0); if (who && list(D.tries).indexOf(f) < (list(D.tries).lastIndexOf(D.kept) + 1 || 99)) return { door: d, first: f, kept: D.kept, who: who.who }; } } return null; }
export function story(rec, yard) { const P = rec.poles || {}, S = rec.square || {}, D = rec.doors || {}, pieces = list(S.places).filter(Boolean), full = pieces.length === 4, waits = full && S.waits ? (S.waits === 'twins' ? 'novak' : S.waits) : null, changed = changedDoor(D);
  const tests = num(rec.place?.walks) + num(P.saturdays) + num(rec.year?.years) + ['d1', 'd2', 'd3'].reduce((a, d) => a + list(D[d]?.tries).length, 0) + num(S.saturdays), asked = list(rec.place?.asked).length + num(P.asked) + list(S.order).length;
  // the fullest slip the child gave her with a wish on it, and whether her plan for it was different
  const slips = list(P.slips).filter((s) => list(s).some((c) => WISHES.includes(c))), fullest = [...slips].sort((a, c) => c.length - a.length)[0] || null, wish = num(P.asked) > 0 && !!fullest, notice = forGoal(['notice'], NONE).floors, own = wish && fullest.length >= 2 ? plan(fullest) : null, moved = !!own && !same(own, notice);
  const k = P.kept || {}, trade = (k.doors === 2) !== (k.play === 2) ? 'doors' : (rec.place?.kept && (rec.place.kept.A === 2) !== (rec.place.kept.H === 2)) ? 'street' : waits ? 'square' : null;
  const allQuick = ['d1', 'd2', 'd3'].every((d) => D[d]?.kept && isQuick(d, D[d].kept)), notes = []; if (tests > 1) notes.push(['tests', tests]); else if (tests === 1) notes.push(['test']); if (wish) notes.push(['wish']); else if (asked) notes.push(['asked']); else notes.push(['never']); if (changed) notes.push(['fix', changed.door]); else if (allQuick) notes.push(['quick']); if (waits) notes.push(['waits', waits]);
  const slip2 = moved ? fullest : READY_WISHES, q1 = { own: moved, slips: [['notice'], slip2], plans: [notice, moved ? own : another(0).floors] };
  // two of the child's own Saturdays, if they show the three pairs as the replies say; otherwise the two ready-made yards
  const sat = list(yard?.saturdays).filter((f) => Array.isArray(f) && f.length === 9), both = (m) => m.birds === 2 && m.sun === 2, left = sat.find((f) => { const m = moods(f), n = f.filter(Boolean).length; return n === 6 && m.doors === 2 && m.play < 2 && both(m); }), right = sat.find((f) => { const m = moods(f); return m.play === 2 && m.doors < 2 && m.list === 2 && both(m); });
  const q2 = left && right ? { own: true, floors: [left, right] } : { own: false, floors: [SIX_DOORS, BIG_GREEN] };
  const first = S.first && S.first.piece ? Array.from({ length: 4 }, (_, i) => (i === S.first.place - 1 ? S.first.piece : null)) : null, q3 = changed ? { kind: 'door', ...changed } : full && first ? { kind: 'square', first, kept: list(S.places) } : null;
  return { tests, asked, wish, waits, trade, notes: notes.slice(0, 4), showed: moved ? 'goal' : changed ? 'fix' : waits ? 'wait' : null, changed, q1, q2, q3, count: q3 ? 3 : 2 }; }
export { look, moods };

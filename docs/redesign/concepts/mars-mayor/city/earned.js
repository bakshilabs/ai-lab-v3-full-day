// Mars Mayor: when each of the fifteen discoveries is made, as plain questions about what the child has done, so that a level never works it out for itself. The awards themselves are the shared module's found().
//   import { newlyEarned } from '../../city/earned.js';   for (const id of newlyEarned(1, state)) found(DISCOVERIES, id, { at })     found() gives true only the first time, so asking again does no harm
//   What a level keeps in state, and only for its own mini-game:
//   level 1  { backShown: seconds the back of a card has shown, otherDone: true when the second consequence has finished beside the first, shown: { card, tray, seen } when a consequence's sentence shows }
//   level 2  { kind, stripBack: true, runs: [plans of three lists of places that reached sol 3], moved: true when a block was moved after a dash or a cross on Sharing or Staying safe had been shown }
//   level 3  { heard: [names whose speech has ended], opened: [stops], sideBySide: [two stops], ran: { who, night } when a week has ended }
//   level 4  { traced: true when the rule card has come forward, ran: { plates, bell, kind } when a morning's result is on the screen, beside: true when the two mornings stand side by side }
//   level 5  { looks: [{ bay, book }] each when its result shows, on: book when Abacus is switched on, changedAfterLook }
import { beyond } from './sort-model.js'; import { run } from './storm-model.js'; import { revises } from './tram-model.js'; import { morning } from './rule-model.js'; import { builds } from './charter-model.js';
const flat = (p) => p.map((d) => [...d].sort((a, b) => a - b).join('.')).join('|'), setting = (l) => (l.bay === 'limits' ? [...l.book.plates].sort().join('') : `${l.book.small}.${l.book.big}`), good = (m) => m === 'tick';
export const EARN = {
  'mayor.touches': (s) => s.backShown >= 1, 'mayor.otherway': (s) => !!s.otherDone, 'mayor.beyond': (s) => !!s.shown && beyond(s.shown.card, s.shown.tray, s.shown.seen),
  'crisis.count': (s) => (s.kind || 'dust') === 'dust' && !!s.stripBack, 'crisis.other': (s) => (s.kind || 'dust') === 'dust' && new Set((s.runs || []).map(flat)).size > 1,
  'crisis.stepin': (s) => { if ((s.kind || 'dust') !== 'dust' || !s.moved || !(s.runs || []).length) return false; const m = run('dust', s.runs[s.runs.length - 1]).days[2].marks; return good(m.share) && good(m.safe); },
  'revolt.why': (s) => (s.heard || []).includes('jo') && (s.heard || []).includes('dalia'), 'revolt.needs': (s) => new Set(s.sideBySide || []).size > 1, 'revolt.revise': (s) => !!s.ran && s.ran.who !== undefined && revises(s.ran, s.heard || [], s.opened || []),
  'far.trace': (s) => !!s.traced, 'far.bounds': (s) => !!s.beside && !!s.ran && (s.ran.plates || []).length > 0, 'far.limits': (s) => { if (!s.ran || !(s.ran.plates || []).length || !s.ran.bell) return false; return Object.values(morning(s.ran.plates, true, s.ran.kind || 'water').marks).every(good); },
  'charter.parts': (s) => new Set((s.looks || []).map((l) => l.bay)).size >= 3, 'charter.test': (s) => ['limits', 'asking'].some((b) => new Set((s.looks || []).filter((l) => l.bay === b).map(setting)).size > 1), 'charter.build': (s) => !!s.on && !!builds(s.on, s.changedAfterLook) };
const PART = { mayor: 1, crisis: 2, revolt: 3, far: 4, charter: 5 };
export const newlyEarned = (level, state) => Object.keys(EARN).filter((id) => PART[id.split('.')[0]] === level && EARN[id](state));

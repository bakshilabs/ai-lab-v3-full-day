// Florence's questions in The Prize-Giving (BRIEF.md, "Florence's questions"), asked with question() from ../../../debrief/ on its one sheet.
// Each question is made from the record and is left out when its evidence is not there:
//   1  which rule does Popper's idea break?   asked when brief.samples holds a sample of row 5 (the newest is used)
//   2  where was the rain written down?        asked when crash.firstRain is in the record
//   3  whose change breaks no rule?            asked when showdown.rounds holds a round in which all three ask for a change and exactly one of the three
//                                             changes breaks no rule on that round's brief (the newest is used)
// plan(raw) gives the questions this record holds; each has { id, make(n, of, lead, ctx) } that gives the options of question(), and answer(), the
// answers that the rules of ../../yard/judge.js give, for quiz-check.mjs. The sentences are WORDS-WRITTEN.md items 13 to 39, word for word; the few forms
// made from their examples are listed in ../../game/NEW-WORDS.md (The Prize-Giving).
import { PARTS, breaks, partBreaks, withChange, RULES } from '../../yard/judge.js';
import { IDEA, SAMPLES } from '../../yard/popper.js';
import { briefCard, RULE_WORDS } from '../../yard/brief-card.js';
import { field, played } from './debrief-record.js';
import { shot, url, img, inventionWith, rainy, askerWith, live } from './mini.js';

export const QW = {
  lead: { 3: 'I have three questions about today. There is no score. If you are not sure, press “Give me a hint”.',
    2: 'I have two questions about today. There is no score. If you are not sure, press “Give me a hint”.',
    1: 'I have one question about today. There is no score. If you are not sure, press “Give me a hint”.' },
  closing: { 3: 'Thank you. Those were my three questions.', 2: 'Thank you. Those were my two questions.', 1: 'Thank you. That was my one question.' },
  ask1: (name) => `Popper made this idea, ${name}, from your brief. Look at its parts. Which of these rules would it break?`,
  clue1: 'Look at each part in turn. Think about what it would do to Pickle, and what it would do to the stairs.',
  hint1: { quiet: 'No part of this idea is loud. Look at how it carries Pickle, and at where it goes.', gentle: (way) => `${way} gives no bumps. Look at the other parts of the idea.`,
    stairs: 'This idea goes up beside the stairs, so it leaves them free. Look at its other parts.' },
  end1: { on: 'Your brief had that rule on it, and Popper’s idea still did not keep it. That is why you judged Popper’s ideas in the tent.',
    onTwo: 'Your brief had those rules on it, and Popper’s idea still did not keep it. That is why you judged Popper’s ideas in the tent.',
    later: 'Your brief did not have that rule yet, so Popper could not know. You added the rule later.',
    laterTwo: 'Your brief did not have those rules yet, so Popper could not know. You added the rule later.',
    never: 'Your brief never asked for this, so Popper could not know.' },
  ask2: 'The rain soaked Tin Pickle in the Crash Dome. Before that test, where was rain written down?',
  ans2: ['It was written on my brief card, among my rules.', 'It was written on the chalkboard’s list of things not tested yet.', 'It was not written anywhere, because the rain test showed it first.'],
  clue2: 'Read the brief card and the chalk line. Look for the word rain in them.',
  hint2: ['Read each rule on the card. Ask yourself whether one of them is about rain.', 'Read the three things the chalk listed. Ask yourself whether rain is one of them.'],
  yes2: { umbrella: 'Yes. Nobody had thought of rain. Not Nan Dot, not Popper and not the brief. Your test showed it. You fitted the umbrella, and now the rain runs off.',
    without: (name) => `Yes. Nobody had thought of rain. Not Nan Dot, not Popper and not the brief. Your test showed it. ${name} has no umbrella yet, and you can go back to the Crash Dome whenever you like.` },
  chalk: 'Not tested yet: bumps, noise and wriggling. Chalk cannot tell us those.', soaked: 'He got soaked.',
  ask3: 'Three people asked for a change. Which change could you make without breaking a rule on the brief?',
  clue3: 'Take one change at a time. Ask yourself whether it would be loud, bumpy or on the stairs.',
  yes3: { kept: (who, ch) => `Yes. ${who}’s change breaks no rule. Your brief says who the invention is for, and that told you whose request to follow. You kept ${ch}.`,
    off: (who, ch) => `Yes. ${who}’s change breaks no rule. Your brief says who the invention is for, and that told you whose request to follow. You tried ${ch} and took it off again, and you can still go back.`,
    not: (who, ch) => `Yes. ${who}’s change breaks no rule. Your brief says who the invention is for, and that told you whose request to follow. You did not try ${ch} this time.` },
  // the Showdown's own words (levels/5-inventor-showdown/level.js, W): the requests and the check sentence
  juno: 'It is so slow! Fit the rocket boosters. The crowd will go wild!', fizzHorn: 'It is rather plain, darling. Fit the horn, so that the whole fair hears it arrive.', fizzGlitter: 'Now give it sparkle, darling. Fit the glitter trail.',
  nan: { strap: 'He came out half-way up. If that had been my Pickle!', cushion: 'That is far too bumpy for his long back.', umbrella: 'He was soaked by the time he reached the top.',
    step: 'It works. But there will be nobody here to lift him in every evening, and I must not. Could it have a low step?' },
  breaksN: (name, n, list) => `${name} would break ${n} of your rules: ${list}.`,
  tags: { loud: 'Loud', quiet: 'Quiet', bumpy: 'Bumpy', gentle: 'Gentle', on: 'On the stairs', off: 'Off the stairs' },
};
const RULE_NAME = { quiet: 'quiet', gentle: 'gentle', stairs: 'stairs free', sparkly: 'sparkly', fast: 'fast' };
const WHO_NAME = { juno: 'Juno', fizz: 'Ms Fizz', nan: 'Nan Dot' };
const THREE_RULES = ['quiet', 'gentle', 'stairs'];
const low = (s) => s.charAt(0).toLowerCase() + s.slice(1);
const joinList = (xs) => (xs.length <= 1 ? xs.join('') : `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const plural = (id) => /s$/.test(PARTS[id].name);
const partsOf = (id) => (IDEA[id] && IDEA[id].parts) || (SAMPLES[id] && SAMPLES[id].parts) || null;
const nameOfIdea = (id) => (IDEA[id] || SAMPLES[id]).name;
const nameOf = (raw) => { const n = field(raw, 'build').name || ['Sausage', 'Lift']; return `The ${n[0]} ${n[1]}`; };
// what a part does that breaks a rule, as items 22 and 25 give it
const DOES = { quiet: [' is loud', ' are loud'], gentle: [' gives a bump', ' give a bump'], stairs: [' sits on the stairs', ' sit on the stairs'] };
const BOTH = { quiet: [' is loud', ' are loud'], gentle: [' gives a hard bump', ' give a hard bump'], stairs: [' sits on the stairs', ' sit on the stairs'] };
const does = (id, rule, both) => (both ? BOTH : DOES)[rule][plural(id) ? 1 : 0];

// ---- question 1 ---------------------------------------------------------------------------------------------------------------------------------
function q1Of(raw) { if (!played(raw, 'brief')) return null; const s = (raw.brief.samples || []).filter((e) => e && partsOf(e.sample) && e.sample !== 'pocketLift'); if (!s.length) return null;
  const entry = s[s.length - 1], parts = partsOf(entry.sample), broken = breaks(parts, THREE_RULES); if (!broken.length) return null; return { entry, parts, broken }; }
export function partSentence(parts, broken) { const ids = [parts.wayUp, parts.seat, ...(parts.extras || [])].filter(Boolean);
  const by = broken.map((r) => ({ r, id: ids.find((p) => partBreaks(p, r)) }));
  if (broken.length === 2 && by[0].id && by[0].id === by[1].id) { const id = by[0].id; return `${PARTS[id].name}${does(id, by[0].r, true)} and${does(id, by[1].r, true)}`; }
  const bits = by.filter((b) => b.id).map((b, i) => `${i ? low(PARTS[b.id].name) : PARTS[b.id].name}${does(b.id, b.r)}`); return bits.join(', and '); }
function q1(raw, ctx) { const Q = q1Of(raw); if (!Q) return null; const { entry, parts, broken } = Q; const rulesNow = field(raw, 'brief').rules || [];
  const ideaName = nameOfIdea(entry.sample), way = PARTS[parts.wayUp].name;
  const right = broken.map((r) => THREE_RULES.indexOf(r)).filter((i) => i >= 0);
  const caseOf = (r) => ((entry.rules || []).includes(r) ? 'on' : rulesNow.includes(r) ? 'later' : 'never');
  const order = ['on', 'later', 'never']; const cs = broken.map(caseOf).sort((a, b) => order.indexOf(a) - order.indexOf(b))[0];
  const end = broken.length > 1 && cs !== 'never' ? QW.end1[`${cs}Two`] : QW.end1[cs];
  const yes = `Yes. ${partSentence(parts, broken)}. ${end}`;
  const make = (n, of, lead) => { const box = document.createElement('div'); box.className = 'pg-ev pg-ev1';
    const left = document.createElement('div'); left.className = 'pg-ev1-model'; const m = live(entry.sample, { w: 400, h: 290 }); if (m) left.append(m.el); ctx.stops.push(() => m && m.stop());
    // the three fact tags, hidden until the answer: they drop under the model one after another, the broken one last
    const f = { quiet: !broken.includes('quiet'), gentle: !broken.includes('gentle'), stairs: !broken.includes('stairs') };
    const tagIds = [['quiet', f.quiet ? 'quiet' : 'loud'], ['gentle', f.gentle ? 'gentle' : 'bumpy'], ['stairs', f.stairs ? 'off' : 'on']].sort((a, b) => (broken.includes(a[0]) ? 1 : 0) - (broken.includes(b[0]) ? 1 : 0));
    const tags = document.createElement('div'); tags.className = 'pg-tags'; tags.innerHTML = tagIds.map(([r, t], i) => `<span class="pg-tag${broken.includes(r) ? ' broke' : ''}" style="--i:${i}">${esc(QW.tags[t])}</span>`).join(''); left.append(tags);
    const right2 = document.createElement('div'); right2.className = 'pg-ev1-side';
    const ticket = document.createElement('div'); ticket.className = 'pg-ticket'; ticket.innerHTML = `<b>${esc(ideaName)}</b><span>${esc((IDEA[entry.sample] || SAMPLES[entry.sample]).ticket || '')}</span>`; right2.append(ticket);
    const bc = briefCard(right2, { who: 'pickle', need: 'loft', rules: entry.rules || [] }, { paint: ctx.paint, width: 210 }); bc.el.classList.add('pg-inbrief');
    box.append(left, right2);
    return { number: n, of, lead, ask: QW.ask1(ideaName), kind: 'words', cls: 'pg-q pg-q1', answers: THREE_RULES.map((r) => ({ text: RULE_WORDS[r] })), right, yes: () => yes, clue: QW.clue1,
      hint: (i) => { const r = THREE_RULES[i]; return r === 'gentle' ? QW.hint1.gentle(way) : QW.hint1[r]; },
      evidence: { pic: box, move: (el) => { for (const t of el.querySelectorAll('.pg-tag')) t.classList.add('on'); } }, reward: () => ctx.react('q1') }; };
  return { id: 'q1', make, answer: () => right, sample: entry.sample, broken, yes }; }

// ---- question 2 ---------------------------------------------------------------------------------------------------------------------------------
function q2(raw, ctx) { if (!played(raw, 'crash') || !raw.crash.firstRain || !raw.crash.firstRain.wayUp) return null; const fr = raw.crash.firstRain;
  const endBuild = field(raw, 'build'), withUmbrella = (endBuild.extras || []).includes('umbrella');
  const yes = withUmbrella ? QW.yes2.umbrella : QW.yes2.without(nameOf(raw));
  const make = (n, of, lead) => { const box = document.createElement('div'); box.className = 'pg-ev pg-ev2';
    const b = document.createElement('div'); b.className = 'pg-paper pg-p-brief'; const bc = briefCard(b, field(raw, 'brief'), { paint: ctx.paint, width: 200 }); bc.el.classList.add('pg-inbrief');
    const ch = document.createElement('div'); ch.className = 'pg-paper pg-chalk'; ch.innerHTML = `<p>${esc(QW.chalk)}</p>`;
    const ph = document.createElement('figure'); ph.className = 'pg-paper pg-photo2'; const pic = rainy(shot((g) => inventionWith(g, fr, 'tin'), { w: 300, h: 220, bg: '#8ea3bd', yaw: -0.5 }));
    ph.innerHTML = `${img(url(pic))}<i class="pg-rain"></i><figcaption>${esc(QW.soaked)}</figcaption>`;
    box.append(b, ch, ph);
    return { number: n, of, lead, ask: QW.ask2, kind: 'words', cls: 'pg-q pg-q2', answers: QW.ans2.map((t) => ({ text: t })), right: 2, yes: () => yes, clue: QW.clue2, hint: (i) => QW.hint2[i] || '',
      evidence: { pic: box, move: (el) => { el.querySelector('.pg-photo2') && el.querySelector('.pg-photo2').classList.add('raining'); for (const e of el.querySelectorAll('.pg-p-brief .paper, .pg-chalk p')) e.classList.add('pg-under'); } }, reward: () => ctx.react('q2') }; };
  return { id: 'q2', make, answer: () => [2], yes }; }

// ---- question 3 ---------------------------------------------------------------------------------------------------------------------------------
const changeOf = (rq) => rq && rq.change;
const partOfChange = (ch) => (ch ? ch.wayUp || ch.add || ch.remove : null);
function fits(round) { if (!round || !round.build || !Array.isArray(round.requests)) return null; const by = {}; for (const r of round.requests) by[r.who] = r;
  if (!['juno', 'fizz', 'nan'].every((w) => changeOf(by[w]))) return null; if (by.nan.change.remove) return null;
  const ok = ['juno', 'fizz', 'nan'].filter((w) => breaks(withChange(round.build, by[w].change), round.rules || []).length === 0); return ok.length === 1 ? { by, ok: ok[0] } : null; }
function q3(raw, ctx) { if (!played(raw, 'showdown')) return null; const rounds = (raw.showdown.rounds || []).slice(); let round = null, F = null;
  for (let i = rounds.length - 1; i >= 0; i--) { const f = fits(rounds[i]); if (f) { round = rounds[i]; F = f; break; } } if (!round) return null;
  const order = ['juno', 'fizz', 'nan'], right = order.indexOf(F.ok), rules = round.rules || [];
  const words = (w) => { const ch = F.by[w].change; if (w === 'juno') return QW.juno; if (w === 'fizz') return ch.add === 'glitter' ? QW.fizzGlitter : QW.fizzHorn; return QW.nan[ch.add] || ''; };
  const okCh = F.by[F.ok].change, okPart = partOfChange(okCh), chName = low(PARTS[okPart].name);
  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b); const tries = (raw.showdown.tries || []).filter((t) => t.who === F.ok && same(t.change, okCh));
  const yesF = tries.some((t) => t.kept) ? QW.yes3.kept : tries.length ? QW.yes3.off : QW.yes3.not; const yes = yesF(WHO_NAME[F.ok], chName);
  const hint = (i) => { const w = order[i], ch = F.by[w].change, br = breaks(withChange(round.build, ch), rules); return QW.breaksN(PARTS[partOfChange(ch)].name, br.length, joinList(br.map((x) => RULE_NAME[x]))); };
  const make = (n, of, lead) => { const box = document.createElement('div'); box.className = 'pg-ev pg-ev3';
    const bc = briefCard(box, { who: 'pickle', need: 'loft', rules }, { paint: ctx.paint, width: 230 }); bc.el.classList.add('pg-inbrief');
    const inv = document.createElement('figure'); inv.className = 'pg-paper pg-inv3'; inv.innerHTML = img(url(shot((g) => inventionWith(g, round.build, 'pickle'), { w: 230, h: 170, bg: '#f3ead6' }))); box.append(inv);
    const answers = order.map((w) => ({ pic: `<span class="pg-asker" data-part="${partOfChange(F.by[w].change)}">${img(url(shot((g) => askerWith(g, w, partOfChange(F.by[w].change)), { w: 220, h: 150, bg: '#f3ead6', yaw: 0, pitch: 0.05, lift: 0.2 })))}</span>`, text: words(w) }));
    return { number: n, of, lead, ask: QW.ask3, kind: 'pictures', cls: 'pg-q pg-q3', answers, right, yes: () => yes, clue: QW.clue3, hint,
      evidence: { pic: box, move: (el) => { for (const w of order) { if (w === F.ok) continue; for (const r of breaks(withChange(round.build, F.by[w].change), rules)) { const t = el.querySelector(`.ticket[data-rule="${r}"]`); if (t && !t.querySelector('.pg-x')) { const x = document.createElement('i'); x.className = 'pg-x'; t.append(x); } } } } },
      reward: () => ctx.react('q3') }; };
  return { id: 'q3', make, answer: () => [right], round, ok: F.ok, yes }; }

// the questions this record holds, in their order
export function plan(raw, ctx) { return [q1(raw, ctx), q2(raw, ctx), q3(raw, ctx)].filter(Boolean); }
export { q1Of, fits, RULES };

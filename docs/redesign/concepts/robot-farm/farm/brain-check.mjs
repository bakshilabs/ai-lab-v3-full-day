// Proves, with a plain Node run, that every "result that must come out" in the seven level briefs does come out of brain.js.
//   node brain-check.mjs          prints each result with yes or NO, and ends with the number that failed (and exits with 1 if any did)
import { decide, SPECS, DATA, asExample, sortAll, weedPlant, digby, dripSaturday, dripSunday, harvestRun, fern } from './brain.js';
let fails = 0; const say = (ok, words, more = '') => { if (!ok) fails++; console.log(`${ok ? 'yes' : 'NO '}  ${words}${more ? `  (${more})` : ''}`); };
const byId = (list, id) => list.find((t) => t.id === id);
const book = (spec, pairs) => pairs.map(([th, label]) => asExample(th, label, spec));

// ---- Level 0, the opening -------------------------------------------------------------------------------------------------------------
console.log('\nLevel 0, the opening');
{ const O = DATA.opening, S = SPECS.opening;
  for (const [label, red] of [['Tomato', 'Tomato'], ['Not a tomato', 'Not a tomato']]) { const b = book(S, [[O.example, label]]);
    const a = Object.fromEntries(O.things.map((t) => [t.id, decide(t, b, S)]));
    say(a['second-tomato'].answer === red && a['red-apple'].answer === red && a.ball.answer === red, `With the tomato labelled "${label}", the second tomato, the red apple and the ball are all called "${red}"`);
    say(!a['green-tomato'].sure, `With the tomato labelled "${label}", Pip is not sure about the green tomato`, `differs by ${a['green-tomato'].dist}`); }
  say(!decide(O.things[0], [], S).sure, 'With no examples at all, Pip is not sure about everything'); }

// ---- Level 1, Training Table ----------------------------------------------------------------------------------------------------------
console.log('\nLevel 1, Training Table');
{ const D = DATA.table, S = SPECS.table, C = D.crate, truth = (t) => [t, t.truth];
  const bookA = book(S, [...[1, 2, 3, 4, 5, 6].map((i) => truth(byId(C, `ripe${i}`))), truth(byId(C, 'green-medium')), truth(byId(C, 'brown-medium'))]);
  const rA = sortAll(D.belt, bookA, S); const mould = rA.out.filter((d) => d.thing.skin === 'mouldy'), half = rA.out.filter((d) => d.thing.colour === 'half');
  say(mould.every((d) => d.answer === 'Ripe') && half.every((d) => !d.sure) && rA.right === 8, 'Six same ripe + green medium + brown medium: both mouldy red tomatoes are called Ripe, both half tomatoes go to Grandad Joe, and 8 of 12 are sorted rightly', `right ${rA.right}, wrong ${rA.wrong}, asked ${rA.asked}`);
  // no rotten example: every book of up to 8 from the crate with right labels and no rotten one (checked over many books)
  let never = true, checked = 0; const noRot = C.filter((t) => t.truth !== 'Rotten');
  for (let mask = 1; mask < 1 << noRot.length; mask++) { const pick = noRot.filter((_, i) => mask & (1 << i)); if (pick.length > 8) continue; const b = book(S, pick.map(truth)); checked++;
    for (const t of [...D.belt, ...D.belt2]) if (decide(t, b, S).answer === 'Rotten') never = false; }
  say(never, 'A book with no rotten example never answers "Rotten"', `${checked} books checked against both belts`);
  const good = ['ripe1', 'ripe-small', 'ripe-big', 'green-medium', 'half-medium', 'brown-medium', 'mouldy-medium', 'green-small'];
  const bookG = book(S, good.map((id) => truth(byId(C, id)))); const rG = sortAll(D.belt, bookG, S);
  say(rG.right === 12, 'The good book (red medium, red small, red big, green medium, half medium, brown medium wrinkled, red medium mouldy, green small) sorts all 12 rightly', `right ${rG.right}, wrong ${rG.wrong}, asked ${rG.asked}`);
  // any book holding a brown wrinkled example and no purple: ripe purple smooth tomatoes go to Rotten (every book of up to 8 from the crate, right labels)
  let allRot = true, nb = 0, bad = ''; const purples = D.belt2.filter((t) => t.colour === 'purple' && t.skin === 'smooth');
  for (let mask = 1; mask < 1 << C.length; mask++) { const pick = C.filter((_, i) => mask & (1 << i)); if (pick.length > 8 || !pick.some((t) => t.colour === 'brown' && t.skin === 'wrinkled')) continue; nb++;
    const b = book(S, pick.map(truth)); for (const t of purples) if (decide(t, b, S).answer !== 'Rotten') { allRot = false; bad = pick.map((p) => p.id).join(' '); } }
  say(allRot, 'With any book that holds a brown wrinkled example and no purple, Pip puts every ripe purple smooth tomato in "Rotten"', `${nb} books checked${bad ? `; fails with ${bad}` : ''}`);
  // after one ripe purple smooth and one rotten purple wrinkled example are added: the second belt, at least 7 of 8
  const add = book(S, [[byId(D.midnight, 'm1'), 'Ripe'], [byId(D.midnight, 'm5'), 'Rotten']]), add2 = book(S, [[byId(D.midnight, 'm3'), 'Ripe'], [byId(D.midnight, 'm5'), 'Rotten']]);
  for (const [name, b] of [['the first sample book', bookA], ['the good book', bookG]]) for (const [an, a] of [['purple medium', add], ['purple small', add2]]) { const r = sortAll(D.belt2, [...b, ...a], S);
    say(r.right >= 7, `${name} plus a ripe ${an} smooth and the rotten purple wrinkled example sorts at least 7 of the 8 on the second belt`, `right ${r.right}, wrong ${r.wrong}, asked ${r.asked}`); }
  // and over every book of up to 8 from the crate that has at least one example of each label
  let worst = 9, nAll = 0; for (let mask = 1; mask < 1 << C.length; mask++) { const pick = C.filter((_, i) => mask & (1 << i)); if (pick.length > 8 || new Set(pick.map((t) => t.truth)).size < 3) continue; nAll++;
    const r = sortAll(D.belt2, [...book(S, pick.map(truth)), ...add], S); worst = Math.min(worst, r.right); }
  say(worst >= 7, 'The same holds for every book of up to 8 from the crate with at least one ripe, one not ripe yet and one rotten example', `${nAll} books; the fewest right was ${worst} of 8`); }

// ---- Level 1, part three: Kit's peppers (plan 3.2: five, six, seven and eight of eight) -------------------------------------------------
console.log("\nLevel 1, part three: Kit's peppers");
{ const D = DATA.table, S = SPECS.table, sp = (id) => byId(D.spare, id);
  const kit = book(S, D.kitBook.map((t) => [t, t.truth]));
  const swap = (b, pairs) => { const out = b.slice(); for (const [at, th] of pairs) out[at] = asExample(th, out[at].label, S); return out; };
  const runP = (b) => sortAll(D.pepperBelt, b, S);
  const r0 = runP(kit), wrong0 = r0.out.filter((d) => d.answer !== d.thing.truth).map((d) => `${d.thing.colour} ${d.thing.skin}`);
  say(r0.right === 5 && r0.asked === 0 && r0.out.every((d) => d.sure), "Kit's book (three red smooth Good to eat, three green wrinkled Too old): Pip is sure every time and sorts 5 of 8", `right ${r0.right}, wrong ${wrong0.join(', ')}`);
  say(wrong0.filter((w) => w === 'green smooth').length === 2 && wrong0.includes('red wrinkled'), 'The three wrong peppers are the two good green ones and the wrinkled red one');
  const both = runP(swap(kit, [[0, sp('s1')], [3, sp('s3')]]));
  say(both.right === 8, 'One green smooth page under Good to eat and one red wrinkled page under Too old: 8 of 8, the orange peppers too', `right ${both.right}, asked ${both.asked}`);
  const green = runP(swap(kit, [[0, sp('s1')]]));
  say(green.right === 7, 'Only the green smooth page added: 7 of 8', `right ${green.right}, asked ${green.asked}`);
  const red = runP(swap(kit, [[3, sp('s3')]]));
  say(red.right === 6, 'Only the red wrinkled page added: 6 of 8', `right ${red.right}, asked ${red.asked}`);
  // whichever page of a heading is swapped out, the result is the same
  let same = true; for (const g of [0, 1, 2]) for (const o of [3, 4, 5]) if (runP(swap(kit, [[g, sp('s2')], [o, sp('s4')]])).right !== 8) same = false;
  say(same, 'It does not matter which Good to eat page and which Too old page are swapped out: always 8 of 8'); }

// ---- Level 2, Weed Hunt ---------------------------------------------------------------------------------------------------------------
console.log('\nLevel 2, Weed Hunt');
{ const W = DATA.weeds, zones = ['shade', 'mud', 'sun'], tagPlants = [], testPlants = [];
  W.tagRows.forEach((list, z) => list.forEach((k, i) => tagPlants.push(weedPlant(k, zones[z], `tag-${zones[z]}-${i}`))));
  W.testRows.forEach((list, z) => list.forEach((k, i) => testPlants.push(weedPlant(k, zones[z], `test-${zones[z]}-${i}`))));
  const pumpkin = weedPlant('pumpkin', 'sun', 'pumpkin'), tag = (p) => ({ plant: p, label: p.crop ? 'Keep' : 'Pull' });
  const sunny = tagPlants.filter((p) => p.zone === 'sun').map(tag);
  const run = (tags) => { const out = testPlants.map((p) => ({ p, ...digby(p, tags) })); return { out, right: out.filter((d) => d.right).length, pumpkin: digby(pumpkin, tags) }; };
  const r1 = run(sunny), find = (zone, kind) => r1.out.filter((d) => d.p.zone === zone && d.p.kind === kind);
  say(r1.out.filter((d) => d.p.zone === 'sun').every((d) => d.right), 'Tags on the six sunny plants only: every sunny test plant is right');
  say([...find('mud', 'carrot'), ...find('mud', 'lettuce'), ...find('mud', 'kale')].every((d) => d.act === 'pull'), '... the two muddy carrots, the muddy lettuce and the muddy kale are pulled');
  say([...find('shade', 'thistle'), ...find('shade', 'bindweed')].every((d) => d.act === 'keep'), '... the two shaded thistles and the shaded bindweed are left standing');
  say(r1.pumpkin.act === 'pull', "... Mina's pumpkin is pulled"); say(r1.right === 11, '... that is 11 of 18 right', `right ${r1.right}`);
  const pick = (zone, kind) => tagPlants.find((p) => p.zone === zone && p.kind === kind);
  const twelve = [...sunny, tag(pumpkin), tag(pick('mud', 'carrot')), tag(pick('mud', 'lettuce')), tag(pick('mud', 'thistle')), tag(pick('shade', 'thistle')), tag(pick('shade', 'carrot'))];
  const r2 = run(twelve), wrong2 = r2.out.filter((d) => d.right === false).length + (r2.pumpkin.right === false ? 1 : 0), asked2 = r2.out.filter((d) => d.act === 'ask').length + (r2.pumpkin.act === 'ask' ? 1 : 0);
  say(wrong2 === 0 && asked2 <= 3, 'Twelve tags (the six sunny plants, the pumpkin, a muddy carrot, lettuce and thistle, a shaded thistle and carrot): no plant is treated wrongly, and Digby asks about no more than three', `right ${r2.right} of 18, wrong ${wrong2}, asked ${asked2}: ${r2.out.filter((d) => d.act === 'ask').map((d) => `${d.p.zone} ${d.p.kind}`).join(', ')}`);
  // no brown example: the dock is not tagged and no muddy plant is tagged. Every set of tags from the twelve shaded and sunny plants (except the dock) is checked
  const pool = [...tagPlants.filter((p) => p.zone !== 'mud' && p.kind !== 'dock'), pumpkin]; let unsure = true, n = 0;
  for (let mask = 1; mask < 1 << pool.length; mask++) { const tags = pool.filter((_, i) => mask & (1 << i)); if (tags.length > 12) continue; n++; for (const p of testPlants.filter((q) => q.kind === 'dock')) if (digby(p, tags.map(tag)).act !== 'ask') unsure = false; }
  say(unsure, 'With no brown example at all, Digby is not sure about the dock and stops to ask', `${n} sets of tags checked`);
  // backlog plan 4.5 (12 Dec 2026): stage two. With the six sunny tags kept, the child tags in the mud and the shade of the tagging rows.
  const sun6 = sunny, mudCrops = ['carrot', 'lettuce', 'kale'].map((k) => tag(pick('mud', k)));
  const s2a = run([...sun6, ...mudCrops]);
  say(s2a.out.filter((d) => d.p.zone === 'mud' && d.p.crop).every((d) => d.act === 'keep'), 'Stage two: the six sunny tags and the three muddy crops tagged "Keep it": every muddy crop in the test rows is kept', `right ${s2a.right} of 18; pumpkin ${s2a.pumpkin.act}; wrong: ${s2a.out.filter((d) => d.right === false).map((d) => `${d.p.zone} ${d.p.kind}`).join(', ') || 'none'}; asked: ${s2a.out.filter((d) => d.act === 'ask').map((d) => `${d.p.zone} ${d.p.kind}`).join(', ') || 'none'}`);
  const shadeWeeds = tagPlants.filter((p) => p.zone === 'shade' && !p.crop).map(tag), s2b = run([...sun6, ...mudCrops, ...shadeWeeds]);
  say(s2b.out.filter((d) => d.p.zone === 'shade' && !d.p.crop).every((d) => d.act === 'pull'), '... and with the shaded weeds tagged "Pull it up" as well (the extra discovery): every shaded weed in the test rows is pulled', `right ${s2b.right} of 18; pumpkin ${s2b.pumpkin.act}; wrong: ${s2b.out.filter((d) => d.right === false).map((d) => `${d.p.zone} ${d.p.kind}`).join(', ') || 'none'}; asked: ${s2b.out.filter((d) => d.act === 'ask').map((d) => `${d.p.zone} ${d.p.kind}`).join(', ') || 'none'}`);
  const s2c = run([...sun6, tag(pumpkin), ...mudCrops, ...tagPlants.filter((p) => p.zone === 'mud' && !p.crop).map(tag), ...shadeWeeds]);
  console.log(`     (stage two with the pumpkin, all six muddy plants and the shaded weeds tagged: right ${s2c.right} of 18, pumpkin ${s2c.pumpkin.act}, wrong: ${s2c.out.filter((d) => d.right === false).map((d) => `${d.p.zone} ${d.p.kind}`).join(', ') || 'none'}, asked: ${s2c.out.filter((d) => d.act === 'ask').map((d) => `${d.p.zone} ${d.p.kind}`).join(', ') || 'none'})`);
  // the ready-made "last" of the record: what brain.js gives for the twelve tags
  console.log(`     (the record's ready-made weeds.last is { right: ${r2.right}, cropsPulled: ${r2.out.filter((d) => d.act === 'pull' && d.p.crop).length}, weedsLeft: ${r2.out.filter((d) => d.act === 'keep' && !d.p.crop).length}, asked: ${r2.out.filter((d) => d.act === 'ask').length} })`); }

// ---- Level 3, Crop Doctor -------------------------------------------------------------------------------------------------------------
console.log('\nLevel 3, Crop Doctor');
{ const B = DATA.doctor.start, want = { A: ['Sick', true], B: ['Not sick', true], C: ['Sick', true], D: [null, false], E: [null, false], F: [null, false] };
  for (const [k, [ans, sure]] of Object.entries(want)) { const d = fern(k, B); say(d.answer === ans && d.sure === sure, `Plant ${k}: Fern says ${sure ? `"${ans}" with a green lamp` : '"I am not sure"'}`, `differs by ${d.dist}`); }
  const P = DATA.doctor.plants, b2 = [...B, { ...P.C, id: 'C', label: 'Not sick' }, { ...P.E, id: 'E', label: 'Sick' }], wantRow = [['Not sick', true], ['Sick', true], [null, false], ['Sick', true], [null, false]];
  const row = DATA.doctor.second.map((k) => fern(k, b2));
  say(row.every((d, i) => d.answer === wantRow[i][0] && d.sure === wantRow[i][1]), 'With C added as Not sick and E as Sick, the second row is "Not sick", "Sick", "I am not sure", "Sick", "I am not sure"', row.map((d) => d.answer || 'not sure').join(', '));
  say(row.filter((d) => d.sure).length === 3 && row.filter((d) => !d.sure).length === 2, '... so Fern is sure about 3 (and right about all 3) and asks about 2, as in the ready-made record'); }

// ---- Level 4, Water Predictor ---------------------------------------------------------------------------------------------------------
console.log('\nLevel 4, Water Predictor');
{ const sat = [1, 2, 3, 4, 5, 6].map(dripSaturday);
  say(sat.slice(0, 4).every((d) => d.answer === 'Water') && !sat[4].sure && !sat[5].sure, 'Saturday, hot: Drip predicts water for beds 1 to 4 and is not sure about beds 5 and 6');
  const combos = []; for (const soil of [true, false]) for (const weather of [true, false]) for (const colour of [true, false]) if (soil || weather || colour) combos.push({ soil, weather, colour });
  const name = (u) => Object.keys(u).filter((k) => u[k]).join(' + '), flags = (u, rain) => [1, 2, 3, 4, 5, 6].map((b) => dripSunday(b, u, rain)), show = (r) => r.map((d, i) => `${i + 1}:${d.sure ? (d.answer === 'Water' ? 'W' : '-') : '?'}`).join(' ');
  for (const u of combos) { const r = flags(u, false); let ok, words;
    if (u.soil) { ok = r.every((d, i) => d.sure && (d.answer === 'Water') === [2, 3, 4, 6].includes(i + 1)); words = 'water for beds 2, 3, 4 and 6 and none for 1 and 5'; }
    else if (u.colour) { ok = r.every((d, i) => d.sure && (d.answer === 'Water') === [1, 3, 4, 6].includes(i + 1)); words = 'water for the blue and green beds (1, 3, 4, 6) and none for the red (2, 5)'; }
    else { ok = r.every((d) => !d.sure); words = 'not sure about every bed'; }
    say(ok, `Sunday, using ${name(u)}: ${words}`, show(r)); }
  for (const u of combos) { const before = flags(u, false), after = flags(u, true); let ok, words;
    if (u.weather) { ok = !after[4].sure && !after[5].sure; words = 'Drip is not sure about beds 5 and 6'; } else { ok = [4, 5].every((i) => after[i].answer === before[i].answer && after[i].sure === before[i].sure); words = 'Drip keeps its prediction for beds 5 and 6'; }
    say(ok, `After the rain is announced, using ${name(u)}: ${words}`, show(after)); } }

// ---- Level 5, New Season Harvest ------------------------------------------------------------------------------------------------------
console.log('\nLevel 5, New Season Harvest');
{ const H = DATA.harvest, S = SPECS.harvest, truth = (t) => [t, t.truth], aug = book(S, H.august.map(truth)), kinds = (r, goes) => r.out.filter((d) => d.goes === goes).map((d) => d.thing.kind + (d.thing.shadow ? ' in shadow' : ''));
  const r0 = harvestRun(aug); say(r0.right === 6 && r0.thrown === 4 && r0.left === 2, 'With the August book Pip gets 6 of 12 right, throws the two shadowed red apples and the two russets on the heap, and leaves the two greenings', `right ${r0.right}; heap: ${kinds(r0, 'heap').join(', ')}; tree: ${kinds(r0, 'tree').join(', ')}`);
  const mistakes = (r) => r.out.filter((d) => d.goes !== (d.thing.truth === 'Ripe' ? 'truck' : d.thing.truth === 'Rotten' ? 'heap' : 'tree')).map((d) => d.thing.id).sort().join(' ');
  const r1 = harvestRun([...aug, ...book(S, H.summerCrate.map(truth))]); say(mistakes(r1) === mistakes(r0), 'Adding the six pages of the summer crate changes none of those six mistakes', `right ${r1.right}`);
  const r2 = harvestRun(aug, { rules: [{ trait: 'colour', is: 'brown', label: 'Ripe' }] });
  say(kinds(r2, 'truck').filter((k) => k === 'russet').length === 2 && r2.rottenSent === 2 && r2.out.filter((d) => d.thing.shadow || d.thing.kind === 'greening').every((d) => d.goes !== 'truck'), 'With the rule "Brown apples are fine", the two russets and both rotten apples go to the truck, and the other four mistakes stay', `truck: ${kinds(r2, 'truck').join(', ')}`);
  const ph = (id) => byId(H.photos, id), r3 = harvestRun([...aug, ...book(S, [[ph('russet1'), 'Ripe'], [ph('red-shade1'), 'Ripe'], [ph('greening1'), 'Ripe']])]);
  say(r3.right === 12, 'One photograph each of a ripe russet, a ripe red apple in shadow and a ripe greening gives 12 of 12', `right ${r3.right}`);
  let all8 = true; const russets = H.photos.filter((p) => p.kind === 'russet'); for (let n = 1; n <= 6; n++) { const pages = Array.from({ length: n }, (_, i) => [russets[i % russets.length], 'Ripe']); const r = harvestRun([...aug, ...book(S, pages)]); if (r.right !== 8) all8 = false; }
  const r4 = harvestRun([...aug, ...book(S, [[ph('russet1'), 'Ripe']])]);
  say(all8, 'Adding only russets, however many (1 to 6), gives 8 of 12', `with one russet: truck ${r4.picked}, heap ${r4.thrown}, left ${r4.left}, not sure ${r4.unsure}`); }

console.log(`\n${fails ? `${fails} result(s) did NOT come out` : 'Every result came out.'}`);
process.exit(fails ? 1 : 0);

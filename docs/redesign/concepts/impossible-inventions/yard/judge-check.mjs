// Proves every "result that must come out" in the direction and the briefs with yard/judge.js, by plain Node:
//   node docs/redesign/concepts/impossible-inventions/yard/judge-check.mjs
// It prints one line for each result and exits with 1 if any does not come out.
import { facts, meets, breaks, partBreaks, ideaMisses, egg, withChange, weight, PARTS, WAYS, SEATS, POPPER_PARTS, canAdd } from './judge.js';
import { IDEAS, sample } from './popper-data.js';

let bad = 0; const ok = (what, cond) => { console.log(`${cond ? 'yes' : 'NO '}  ${what}`); if (!cond) bad++; };
const inv = (wayUp, seat, ...extras) => ({ wayUp, seat, extras });
const ALL3 = ['quiet', 'gentle', 'stairs'];
const tags = (i) => { const f = facts(i); return [f.quiet ? 'Quiet' : 'Loud', f.gentle ? 'Gentle' : 'Bumpy', f.stairsFree ? 'Off the stairs' : 'On the stairs'].join(', '); };

console.log('Direction, section 3');
ok('there are sixteen of Popper\'s parts', POPPER_PARTS.length === 16);
ok('there are eighteen parts in all', Object.keys(PARTS).length === 18);
{ // with all three of Pickle's rules, only an invention on the rope hoist can meet the brief, and no single idea of Popper's meets it
  const extrasSets = [[]]; const ex = ['cushion', 'strap', 'bell', 'horn', 'glitter', 'umbrella'];
  for (const e of ex) for (const s of [...extrasSets]) if (s.length < 3) extrasSets.push([...s, e]);
  const winners = new Set(); for (const w of WAYS) for (const s of SEATS) for (const e of extrasSets) if (meets(inv(w, s, ...e), ALL3)) winners.add(w);
  ok(`with quiet, gentle and stairs free only the rope hoist can meet the brief (found: ${[...winners].join(', ')})`, winners.size === 1 && winners.has('hoist'));
  ok('no single idea of Popper\'s meets quiet, gentle and stairs free', IDEAS.every((d) => !meets(d.parts, ALL3)));
}

console.log('\nCrazy Brief, the samples and their tags');
const S = (who, need, rules) => sample({ who, need, rules });
ok('Rocket Kennel 3000 is Loud, Bumpy and Off the stairs', tags(IDEAS.find((d) => d.id === 'rocketKennel').parts) === 'Loud, Bumpy, Off the stairs');
ok('the Boing-o-matic is Quiet, Bumpy and Off the stairs', tags(IDEAS.find((d) => d.id === 'boing').parts) === 'Quiet, Bumpy, Off the stairs');
ok('the Magic Carpet is Quiet, Gentle and On the stairs', tags(IDEAS.find((d) => d.id === 'magicCarpet').parts) === 'Quiet, Gentle, On the stairs');
ok('the Sky Sausage is Loud, Gentle and Off the stairs', tags(IDEAS.find((d) => d.id === 'skySausage').parts) === 'Loud, Gentle, Off the stairs');
ok('a reel at "?" gives an idea for nobody', S('?', 'loft', []).row === 1);
ok('"everybody" gives the Everything Machine', S('everybody', 'loft', []).id === 'everything');
ok('"run faster" for Pickle gives Roller Skates for a Sausage', S('pickle', 'faster', []).id === 'rollerSausage');
ok('"run faster" for Juno gives the Hurry Hat', S('juno', 'faster', []).id === 'hurryHat');
ok('"have more fun" for Pickle gives the Ball Flinger', S('pickle', 'fun', []).id === 'ballFlinger');
ok('"have more fun" for Nan Dot gives the Giggle Glove', S('nanDot', 'fun', []).id === 'giggleGlove');
ok('the loft for Nan Dot gives Jet Boots for Grandmothers', S('nanDot', 'loft', []).id === 'jetBoots');
ok('the loft for Juno gives the Pogo Lift', S('juno', 'loft', []).id === 'pogoLift');
ok('"fit in a pocket" gives the Pocket Lift, whatever else', S('pickle', 'loft', ['pocket', 'quiet', 'gentle']).id === 'pocketLift');
ok('"fast" and "gentle" give Rocket Kennel with a Pillow', S('pickle', 'loft', ['fast', 'gentle']).id === 'rocketPillow');
ok('"fast" and "quiet" give the Boing-o-matic', S('pickle', 'loft', ['fast', 'quiet']).id === 'boing');
ok('"fast" without "quiet" gives Rocket Kennel 3000', S('pickle', 'loft', ['fast', 'stairs']).id === 'rocketKennel');
ok('no rule of the three gives Rocket Kennel 3000', S('pickle', 'loft', []).id === 'rocketKennel');
ok('"quiet" only gives the Boing-o-matic', S('pickle', 'loft', ['quiet']).id === 'boing');
ok('"gentle" only gives the Magic Carpet', S('pickle', 'loft', ['gentle']).id === 'magicCarpet');
ok('"stairs free" only gives Rocket Kennel 3000', S('pickle', 'loft', ['stairs']).id === 'rocketKennel');
ok('"quiet" and "gentle" give the Magic Carpet', S('pickle', 'loft', ['quiet', 'gentle']).id === 'magicCarpet');
ok('"quiet" and "stairs free" give the Boing-o-matic', S('pickle', 'loft', ['quiet', 'stairs']).id === 'boing');
ok('"gentle" and "stairs free" give the Sky Sausage', S('pickle', 'loft', ['gentle', 'stairs']).id === 'skySausage');
ok('all three give the Sky Sausage', S('pickle', 'loft', ALL3).id === 'skySausage');
ok('"sparkle" adds the glitter trail and the line "Now with sparkle!"', (() => { const s = S('pickle', 'loft', ['quiet', 'sparkly']); return s.parts.extras.includes('glitter') && s.extraLine === 'Now with sparkle!'; })());
ok('the Sky Sausage with all three rules breaks quiet (its bell)', breaks(S('pickle', 'loft', ALL3).parts, ALL3).join() === 'quiet');

console.log('\nIdea Storm');
const partsBreaking = (rule) => Object.keys(PARTS).filter((p) => PARTS[p].popper !== false && partBreaks(p, rule)).sort().join(', ');
ok(`the parts that break quiet are the rockets, the crawler, the bell and the horn (${partsBreaking('quiet')})`, partsBreaking('quiet') === ['bell', 'crawler', 'horn', 'rockets'].sort().join(', '));
ok(`the parts that break gentle are the rockets, the spring, the crawler, the tub and the bucket (${partsBreaking('gentle')})`, partsBreaking('gentle') === ['bucket', 'crawler', 'rockets', 'spring', 'tub'].sort().join(', '));
ok(`the parts that break stairs free are the crawler and the carpet (${partsBreaking('stairs')})`, partsBreaking('stairs') === ['carpet', 'crawler'].join(', '));
ok('every idea but Rocket Kennel 3000 misses sparkle', IDEAS.every((d) => ideaMisses(d.parts, 'sparkly') === (d.id !== 'rocketKennel')));
ok('the Sky Sausage, the Stair Muncher, the Magic Carpet and the Bucket Hoist miss fast', IDEAS.every((d) => ideaMisses(d.parts, 'fast') === ['skySausage', 'muncher', 'magicCarpet', 'bucketHoist'].includes(d.id)));

console.log('\nFrankenstein Builder');
ok(`the balloon bunch with the wicker basket weighs 10 and cannot lift him (${weight(inv('balloons', 'basket'))})`, weight(inv('balloons', 'basket')) === 10 && !facts(inv('balloons', 'basket')).lifts);
ok('the rope hoist with the tin tub, the cushion and the strap weighs 16 and lifts him', weight(inv('hoist', 'tub', 'cushion', 'strap')) === 16 && facts(inv('hoist', 'tub', 'cushion', 'strap')).lifts);
ok('the rope hoist with the tin tub, the cushion and the horn weighs 17 and cannot', weight(inv('hoist', 'tub', 'cushion', 'horn')) === 17 && !facts(inv('hoist', 'tub', 'cushion', 'horn')).lifts);
ok('the rope hoist with the kennel pod weighs 12 and lifts him', weight(inv('hoist', 'pod')) === 12 && facts(inv('hoist', 'pod')).lifts);
ok('the bucket never holds him, even with the strap', !facts(inv('hoist', 'bucket', 'strap')).holds);

console.log('\nCrash Test');
const crash = (i) => { const f = facts(i); return { weigh: f.lifts, w: f.weight, egg: egg(i), ears: f.quiet ? 'down' : 'up', stairs: f.stairsFree, wriggle: f.holds, rain: f.dry }; };
{ const r = crash(inv('hoist', 'pod', 'strap')); ok('hoist, pod and strap: weigh-in at 12, egg whole, ears down, Gus walks down, wriggle passes, rain fails', r.weigh && r.w === 12 && r.egg === 'whole' && r.ears === 'down' && r.stairs && r.wriggle && !r.rain);
  const r2 = crash(withChange(inv('hoist', 'pod', 'strap'), { swap: ['strap', 'umbrella'] })); ok('with the strap changed for the umbrella, all four pass', r2.weigh && r2.egg === 'whole' && r2.ears === 'down' && r2.stairs && r2.wriggle && r2.rain); }
{ const r = crash(inv('rockets', 'pod', 'glitter')); ok('rockets, pod and glitter: weigh-in at 13, egg smashed, ears up, Gus walks down, wriggle passes, rain fails', r.weigh && r.w === 13 && r.egg === 'smashed' && r.ears === 'up' && r.stairs && r.wriggle && !r.rain); }
{ const f = facts(inv('balloons', 'basket', 'bell')); ok('balloons, basket and bell: weigh-in fails at 10 against 8', !f.lifts && f.weight === 10 && f.carry === 8); }
{ const r = crash(inv('hoist', 'basket')); ok('hoist and basket: weigh-in at 10, egg whole, wriggle fails, rain fails', r.weigh && r.w === 10 && r.egg === 'whole' && !r.wriggle && !r.rain);
  const r2 = crash(inv('hoist', 'basket', 'strap', 'umbrella')); ok('with the strap and the umbrella added, all four pass', r2.weigh && r2.egg === 'whole' && r2.ears === 'down' && r2.stairs && r2.wriggle && r2.rain); }
{ const r = crash(inv('crawler', 'tub', 'horn')); ok('crawler, tub and horn: weigh-in at 16, egg smashed, ears up, Gus cannot get down, wriggle passes, rain fails', r.weigh && r.w === 16 && r.egg === 'smashed' && r.ears === 'up' && !r.stairs && r.wriggle && !r.rain); }
{ const f = facts(inv('hoist', 'tub', 'cushion', 'umbrella')); ok('hoist, tub, cushion and umbrella: weigh-in fails at 17 against 16', !f.lifts && f.weight === 17 && f.carry === 16); }

console.log('\nInventor Showdown');
const ridesPickle = (i) => { const f = facts(i); return f.lifts && f.holds && f.gentle && f.quiet; };
{ const i = inv('hoist', 'pod', 'strap', 'umbrella'); ok('hoist, pod, strap and umbrella: Pickle rides', ridesPickle(i));
  const withRockets = withChange(i, { wayUp: 'rockets' }); ok(`Juno's rockets would break 2 rules: quiet and gentle (${breaks(withRockets, ALL3).join(', ')})`, breaks(withRockets, ALL3).join() === 'quiet,gentle');
  ok('with Juno\'s rockets Tin Pickle rides and the egg smashes', !ridesPickle(withRockets) && egg(withRockets) === 'smashed');
  ok('Ms Fizz\'s horn would break 1 rule: quiet', breaks(withChange(i, { add: 'horn' }), ALL3).join() === 'quiet');
  ok('the low step can be added (it needs no place)', canAdd(i, 'step') === true);
  ok('with the low step the brief is still met', meets(withChange(i, { add: 'step' }), ALL3)); }
{ const i = inv('rockets', 'pod', 'glitter'); ok('rockets, pod and glitter with "sparkle, fast": the brief is met by the judge, but only Tin Pickle rides', meets(i, ['sparkly', 'fast']) && !ridesPickle(i)); }
{ const i = inv('crawler', 'pod', 'cushion', 'umbrella'); ok('crawler, pod, cushion and umbrella: Tin Pickle rides because the crawler is loud', !ridesPickle(i) && facts(i).gentle && !facts(i).quiet); }

console.log(bad ? `\n${bad} result(s) did not come out.` : '\nEvery result came out.');
process.exit(bad ? 1 : 0);

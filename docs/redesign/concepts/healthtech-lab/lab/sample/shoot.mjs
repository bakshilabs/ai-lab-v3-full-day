// The pictures that the first step asks for.   node shoot.mjs --part=scene|nine|strip|strap [--size=1366]
//   scene   six pictures of the sample scene, two and a half seconds apart. A movement lasts two seconds, so they fall at different points of her movements
//   nine    the pad at place 8, half-way and at place 7, each at three moments of the turn, the strap snug
//   strip   ten frames of one turn that is copied, a tenth of a second or so apart, to see the movement
//   strap   the strap at its four steps, at rest and at the top of the turn
import { setup, opt } from './tools.mjs';
const part = opt('part', 'scene'), X = await setup(part), draw = () => X.page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => requestAnimationFrame(r)))));
try { if (part === 'scene') { await X.open('index.html', '?hold'); X.log('sizes', await X.sizes()); for (let i = 0; i < 6; i++) { await X.page.evaluate((n) => { lab.hold(); lab.advance(n ? 2.5 : 6.85); }, i); await draw(); await X.page.waitForTimeout(500); X.log(await X.page.evaluate(() => lab.state())); await X.shot(`scene-${(i * 2.5).toFixed(1)}s`); } await X.sheet(2); }
  else { await X.open('touch.html', '?hold'); X.log('sizes', await X.sizes()); const go = async (place, strap, s, name) => { await X.page.evaluate(([p, k, q]) => { lab.setPad(p); lab.setStrap(k); lab.to(q); }, [place, strap, s]); await draw(); await X.page.waitForTimeout(400); X.log(name, await X.page.evaluate(() => lab.state())); await X.shot(name); };
    if (part === 'nine') { for (const [p, n] of [[8, 'place-8'], [7.5, 'half-way'], [7, 'place-7']]) for (const [s, m] of [[0.2, 'before'], [0.75, 'turned'], [1.7, 'after']]) await go(p, 3, s, `${n}-${m}`); await X.sheet(3); }
    if (part === 'strap') { for (let k = 0; k < 4; k++) for (const [s, m] of [[0.1, 'rest'], [0.8, 'turned']]) await go(7, k, s, `strap-${k}-${m}`); await X.sheet(2); }
    if (part === 'strip') { await X.page.evaluate(() => { lab.setPad(7); lab.setStrap(3); lab.to(0.2); }); for (let i = 0; i < 12; i++) { if (i) await X.page.evaluate(() => lab.advance(0.1)); await draw(); await X.shot(`turn-${String(i).padStart(2, '0')}`); } await X.sheet(3); } } } catch (e) { X.errors++; X.log('STOPPED', e.stack || e.message); }
await X.close(); process.exit(X.errors ? 1 : 0);

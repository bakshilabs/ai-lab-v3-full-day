// Takes single pictures of steps of The Rescue Plan, opened with ?ready&at=<step>, into pictures/shots/.
// node shot.mjs plans job wrong barrier rake rake3 test spotter result end [--size=1024x768] [--wait=6000] [--plan=pipe] [--bar=brook] [--speed=3]
import fs from 'fs'; import path from 'path'; import { serve, launch, BASE, args, plain, outDir } from './serve.mjs';
const A = args(), [W, H] = (A.size || '1280x720').split('x').map(Number), WAIT = +(A.wait || 6000), out = outDir('shots');
const srv = await serve(), browser = await launch();
try {
  for (const name of plain()) { const page = await browser.newPage({ viewport: { width: W, height: H } }); const errors = []; page.setDefaultTimeout(120000);
    page.on('pageerror', (e) => errors.push(A.stack ? e.stack : e.message)); page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text().slice(0, 200)); });
    await page.goto(`${BASE}index.html?plain`); await page.evaluate(() => { try { localStorage.removeItem('wildlife.v1'); } catch (e) { /* none */ } });
    const q = `fx=on&ready&at=${name}${A.plan ? `&plan=${A.plan}` : ''}${A.bar ? `&bar=${A.bar}` : ''}${A.speed ? `&speed=${A.speed}` : ''}${A.q ? `&${A.q}` : ''}`;
    await page.goto(`${BASE}index.html?${q}`);
    try { await page.waitForFunction(() => window.wild && window.wild.ready, null, { timeout: 90000 }); } catch (e) { console.log('NOT READY', errors.join(' / ')); }
    // the steps that take a while are waited for by name, and then the picture waits WAIT more for things to settle
    const STEP = { job: 'job', weeks: 'weeks', wrong: 'result', barrier: 'barrier', rake: 'rake', rake3: 'rake', test: 'rake', spotter: 'spotter', result: 'result', end: 'end' }[name];
    if (STEP) { try { await page.waitForFunction((s) => window.wild && window.wild.step === s, STEP, { timeout: 150000 }); } catch (e) { console.log('never reached step', STEP); } }
    await page.waitForTimeout(WAIT);
    const f = `${name}${A.plan ? `-${A.plan}` : ''}${A.bar ? `-${A.bar}` : ''}${W === 1280 && H === 720 ? '' : `-${W}x${H}`}.jpg`; await page.screenshot({ path: path.join(out, f), type: 'jpeg', quality: 85 });
    const st = await page.evaluate(() => (window.wild ? { step: window.wild.step, say: window.wild.florence(), ranger: window.wild.ranger(), people: window.wild.people(), bars: window.wild.targets().bars } : 'no window.wild'));
    console.log(f, JSON.stringify(st), errors.length ? `ERRORS ${errors.join(' / ')}` : 'no errors'); await page.close(); }
} finally { await browser.close(); srv.close(); }
void fs;

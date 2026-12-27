// node shot.mjs <query> <out.jpg> [--size=1366x768] [--wait=6] [--step=<name>]: one picture of Game 0. Example: node shot.mjs at=clear /tmp/x.jpg --step=gap
import { serve, browser, shot, arg, C } from './run.mjs';
const [q, out] = process.argv.slice(2).filter((a) => !a.startsWith('--')), [w, h] = String(arg('size', '1280x720')).split('x').map(Number), srv = await serve(), B = await browser(w, h), p = await B.page(`${C}/start-here/index.html?nogo&${q}`);
if (arg('step')) await p.waitForFunction((n) => window.startHere.step === n, arg('step'), { polling: 100 }); await p.waitForTimeout(+arg('wait', 6) * 1000); await shot(p, out); console.log(out, B.errors.length ? B.errors : 'no errors'); await B.close(); srv.close();

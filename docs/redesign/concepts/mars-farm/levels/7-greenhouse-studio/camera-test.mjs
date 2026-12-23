// One picture of the floor for each number of rows.   node camera-test.mjs   [--size 1366x768]
import { hand } from '../shared/hand.mjs'; const H = await hand(import.meta.url, 'camera');
try { for (const n of [5, 4, 3]) { await H.open(`rows=${n}`, H.url.replace('index.html', 'camera-test.html')); await H.wait(1200); await H.shot(`rows-${n}`, { look: false }); H.log(JSON.stringify(await H.get(() => window.sizes))); } } catch (e) { await H.fail(e); } await H.finish(true);

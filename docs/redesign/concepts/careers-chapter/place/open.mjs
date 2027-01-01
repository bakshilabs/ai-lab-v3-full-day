// open.mjs: what shoot.mjs, compare.mjs and speed.mjs share: the words on the command line, the local server and the page.
import path from 'node:path';
import { browser, errorsOf, ROOT, serve } from '../shell/serve.mjs';

/** The words of the command line, as name=value. */
export const words = Object.fromEntries(process.argv.slice(2).map((w) => {
  const at = w.indexOf('=');
  return at < 0 ? [w, true] : [w.slice(0, at), w.slice(at + 1)];
}));

const folder = path.join(ROOT, 'concepts/careers-chapter/place');

/**
 * Opens the page that shows one place. A builder gives full paths: place=<the place's folder> scene=<a script>.
 * sharp is 1 for a picture as wide as the page and 2 for one twice as wide.
 */
export async function open({ place, state, camera, scene, wide = 1280, high = 720, sharp = 1, still, speed, people, mbit } = {}) {
  const port = Number(words.port || 7300);
  const server = await serve(port);
  const b = await browser();
  const page = await b.newPage({ viewport: { width: wide, height: high }, deviceScaleFactor: sharp });
  const errors = errorsOf(page);
  if (mbit) {
    const control = await page.context().newCDPSession(page);
    await control.send('Network.enable');
    await control.send('Network.emulateNetworkConditions', { offline: false, latency: 30, downloadThroughput: mbit * 125000, uploadThroughput: mbit * 125000 });
  }
  const q = new URLSearchParams({ web: `${path.relative(folder, path.resolve(place))}/web/` });
  for (const [name, value] of Object.entries({ state, camera, still, speed, people })) {
    if (value !== undefined) {
      q.set(name, value);
    }
  }
  if (scene) {
    q.set('scene', path.relative(folder, path.resolve(scene)));
  }
  await page.goto(`${server.url}concepts/careers-chapter/place/view.html?${q}`);
  try {
    await page.waitForFunction(() => window.kit && window.kit.ready, null, { timeout: 120000 });
  } catch (e) {
    await b.close();
    server.close();
    throw new Error(`the place did not get ready. ${errors.join('\n')}`);
  }
  return { page, b, errors, close: async () => { await b.close(); server.close(); } };
}

/** One picture as the page shows it. */
export async function picture(page, file) {
  await page.waitForTimeout(350);
  return page.screenshot({ path: file, type: file.endsWith('.png') ? 'png' : 'jpeg', ...(file.endsWith('.png') ? {} : { quality: 92 }) });
}

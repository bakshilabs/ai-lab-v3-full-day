// Single pictures of ?at= names of one level, for looking at one thing quickly.   NODE_PATH=$(npm root -g) node shot.mjs 2-biggest-tomato-challenge wish try-1 …   [--size 1366x768] [--q "&fx=on"]
import path from 'path'; import { pathToFileURL, fileURLToPath } from 'url'; import { hand } from './hand.mjs';
const [folder, ...rest] = process.argv.slice(2), names = []; for (let i = 0; i < rest.length; i++) { if (rest[i].startsWith('--')) { i++; continue; } names.push(rest[i]); }
const H = await hand(pathToFileURL(path.join(path.dirname(fileURLToPath(import.meta.url)), '..', folder, 'x')).href, 'shot'); try { await H.names(names, H.opt('q', '')); } catch (e) { await H.fail(e); } await H.finish(false);

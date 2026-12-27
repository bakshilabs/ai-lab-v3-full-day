// The closing: a picture of every step to be judged.   node shot.mjs --all --both      (port 9509; see ../shared/shot.mjs)
import { shots } from '../shared/shot.mjs'; import { fileURLToPath } from 'url';
const Q = []; for (const n of [1, 2, 3]) for (const k of ['', '-hint', '-other', '-meant', '-shown']) Q.push([`q${n}${k || '-asked'}`, `at=q${n}${k}&order=bac`]);
await shots(fileURLToPath(new URL('.', import.meta.url)), 9509, ['arrive', 'board', 'board-2', 'card-1', 'card-2', 'card-3', ...Q, ['postcard', 'at=postcard&disc=none'], ['postcard-stamp', 'at=postcard-stamp&disc=75'], 'class', 'earth', 'earth-2']);

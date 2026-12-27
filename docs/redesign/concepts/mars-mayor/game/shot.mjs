// The city map and the shell on it: a picture of each state.   node shot.mjs --all --both      (port 9510; see ../levels/shared/shot.mjs)
import { shots } from '../levels/shared/shot.mjs'; import { fileURLToPath } from 'url';
await shots(fileURLToPath(new URL('.', import.meta.url)), 9510, [['map-0', 'map=0'], ['map-1', 'map=1'], ['map-2', 'map=2'], ['map-3', 'map=3'], ['map-4', 'map=4'], ['map-5', 'map=5'], ['map-6', 'map=6'], ['map-7', 'map=7'], ['map-9', 'map=9'], ['choices', 'map=9&choices=1']]);

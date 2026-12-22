// Pictures of the Studio by their ?at= names:  node shot.mjs [--size=1366] [names]
import { shots } from '../../station/level-tools.mjs'; const L = {}; for (const [k, w] of [['invite', 3], ['rooms', 3], ['things', 3], ['crew', 3], ['held-room', 3], ['colours', 4], ['porthole', 6], ['card-three', 5], ['filled', 6], ['night', 5], ['sure', 3]]) L[k] = [k, w]; await shots(import.meta.url, 9408, L);

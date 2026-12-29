// sample.js: one sample world of My Robot Farm, for the checks (?world=full) and for the invitation's picture. No child ever meets it in the game.
const _ = null, c = 'carrot', l = 'lettuce', k = 'kale', p = 'pumpkin', t = 'thistle', d = 'dock', b = 'bindweed', K = 'Keep', P = 'Pull';
export const sampleWorld = () => ({ v: 1, robot: { who: 'pip', paint: 4, emblem: 'bee', hat: 'straw' },
  plants: [k, k, t, c, l, b, p, p, p,   k, l, t, c, t, d, l, t, c,   b, k, d, c, c, t, l, l, k,   _, k, k, _, b, c, t, l, _],
  tags: [K, _, _, _, K, _, _, K, _,   _, K, P, _, P, _, K, _, _,   _, _, P, _, _, P, K, _, _,   _, _, _, _, _, _, _, _, _], rain: false,
  things: [{ kind: 'scarecrow', spot: 1 }, { kind: 'hive', spot: 3 }, { kind: 'hen', spot: 2 }, { kind: 'lantern', spot: 5 }, { kind: 'crate', spot: 6 }, { kind: 'duck', spot: 8 }, { kind: 'basket', spot: 9 }, { kind: 'pumpkin', spot: 11 }, { kind: 'hen', spot: 4 }] });

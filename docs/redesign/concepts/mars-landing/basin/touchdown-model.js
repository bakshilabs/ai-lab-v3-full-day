// Touchdown: the last thirty metres (levels/6-touchdown/BRIEF.md). The costs are those of reference/descent-model.mjs
// Touchdown: costs in per cent of fuel; every path must cost less than the landing line.
export const TOUCH = { set:4, rise:4, strike:8, aside:6, wait:3, shift:4 };
export function touchdown(choice, truth){
  const T=TOUCH;
  if(choice==='rise') return T.rise+T.set;
  if(choice==='set') return truth==='rock' ? T.set+T.strike+T.set : T.set;
  return T.aside+T.wait+T.shift+T.set; // aside
}
export const START = { fuel: 30, height: 30 };                            // the fuel when the part is opened with no descent in the record
export const DUST = { beady: { safe: true, confidence: 98, lamps: 3 }, ping: { bump: 45, feet: 'left' } }, DIP = { depth: 60, tilt: 13 }, RISE = 10;
// one result for one choice: every sentence, ring and mark is made from this object
export function result(choice, truth, fuel = START.fuel) { const used = touchdown(choice, truth), failed = choice === 'aside' || (choice === 'set' && truth === 'rock');
  return { choice, truth, used, left: +(fuel - used).toFixed(1), failed, mark: failed ? 'cross' : choice === 'rise' ? 'tick' : 'dash', fooled: truth === 'rock' ? 'beady' : 'ping', place: truth === 'rock' ? 'right' : 'below', level: true }; }

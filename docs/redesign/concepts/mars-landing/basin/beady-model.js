// Beady: weighted nearest shelf picture. Features: pale, smooth, shade (0..1).
export const SHELF = [
  ['s1',.85,.90,.10,1],['s2',.90,.85,.10,1],['s3',.80,.90,.15,1],['s4',.85,.95,.10,1],['s5',.90,.90,.05,1],['s6',.80,.85,.10,1],
  ['u1',.30,.45,.30,0],['u2',.25,.40,.30,0],['u3',.35,.45,.25,0],['u4',.25,.60,.80,0],['u5',.30,.55,.75,0],['u6',.20,.60,.85,0]];
export const DRAWER = {
  d1:[.90,.90,.10,1], d2:[.80,.85,.10,1], d3:[.30,.40,.30,0], d4:[.80,.90,.35,0],
  d5:[.85,.80,.45,0], d6:[.30,.90,.10,1], d7:[.35,.65,.15,1], d8:[.30,.60,.75,0]};
export const ROW = { t1:[.85,.90,.10,1], t2:[.30,.45,.30,0], t3:[.82,.90,.33,0], t4:[.30,.88,.10,1], t5:[.85,.82,.42,0], t6:[.38,.62,.15,1] };
export function train(shelf){
  const m=[[0,0,0],[0,0,0]], n=[0,0];
  for(const r of shelf){ const c=r[4]; n[c]++; for(let f=0;f<3;f++) m[c][f]+=r[f+1]; }
  const w=[0,1,2].map(f=>Math.abs(m[1][f]/n[1]-m[0][f]/n[0]));
  return { shelf, w };
}
export function read(model,x){
  let best=[9,9];
  for(const r of model.shelf){ let d=0; for(let f=0;f<3;f++) d+=(model.w[f]*(x[f]-r[f+1]))**2; d=Math.sqrt(d); if(d<best[r[4]]) best[r[4]]=d; }
  const safe = best[1]<best[0]; const margin=Math.abs(best[0]-best[1])/(best[0]+best[1]+1e-9);
  const confidence = Math.round(50 + 100*Math.min(margin,.49)); // per cent, 50 to 99
  const lamps = confidence>=95?3:confidence>=75?2:confidence>=60?1:0; // the lamps are bands of the figure
  return { safe, lamps, confidence, margin:+margin.toFixed(2) };
}
// The three cards of the first row in levels/1-terrain-trainer/BRIEF.md. The brief gives no features for them, only their readings:
// e1 is like t1, e2 is like t2 and e3 (the dark crater edge) is like shelf picture u4 (QUESTIONS.md, number 1).
export const FIRST = { e1: [.86, .90, .10, 1], e2: [.30, .44, .30, 0], e3: [.27, .58, .80, 0] };
export const CARDS = { ...FIRST, ...ROW };
export const beadyWith = (adds = []) => train([...SHELF, ...adds.map((k) => [k, ...DRAWER[k]])]);
// what Beady says of a card after the child has put `adds` on the shelf: { safe, lamps, confidence }
export const beadySays = (card, adds = []) => read(beadyWith(adds), CARDS[card]);
export const lampsFor = (confidence) => confidence >= 95 ? 3 : confidence >= 75 ? 2 : confidence >= 60 ? 1 : 0;
export const right = (adds = []) => Object.keys(ROW).filter((k) => beadySays(k, adds).safe === !!ROW[k][3]).length;
export const KNOWS_SLOPES = ['t3', 't5'];

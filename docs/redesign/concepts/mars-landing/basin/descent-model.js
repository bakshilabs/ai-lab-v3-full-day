// Final Descent: fuel is time. Checked numbers for levels/5-final-descent/BRIEF.md.
// Fuel starts at 100 per cent and burns 0.25 per cent a second whenever the engine is lit.
// Legs (seconds): 1000>800 20, 800>400 40, 400>150 30, 150>30 30 (60 m is reached 22.5 s into the last leg).
// A gate window lasts up to 20 s; [Hover] adds 20 s each press. A sideways move costs 6. An abort climb from 60 m to 150 m costs 8.
// The landing line is 20: if the fuel reaches it before Petrel is at 30 m over flat ground, Petrel aborts to orbit and the attempt has failed.
export const RULE = { burn:.25, legs:[20,40,30,30], to60:22.5, window:20, move:6, climb:8, line:20 };
export const FLAT = { 1:true, 2:false, 3:false };
// what the landing guide heads for at each gate, by set (1 long shadows, 2 fresh dust, 3 dust-devil tracks)
export const GUIDE = { 1:[1,1,3], 2:[1,1,2], 3:[1,1,2] };
// a path is a list of choices, one per gate visit: {wait: seconds of the window used, hover: extra presses, go: 'guide' | 1 | 2 | 3}
export function fly(set, path){
  const R=RULE; let fuel=100, over=1, log=[], alarms=0, i=0;
  const burn=(s)=>{ fuel-=s*R.burn; };
  const failed=()=>fuel<=R.line;
  for(let g=0; g<3; g++){
    burn(R.legs[g]); if(failed()) return {ok:false, at:`leg ${g+1}`, fuel:+fuel.toFixed(1), alarms, log};
    const c=path[i++]||{wait:R.window,go:'guide'};
    burn(c.wait+(c.hover||0)*R.window);
    const target=c.go==='guide'?GUIDE[set][g]:c.go;
    if(target!==over){ fuel-=R.move; over=target; }
    log.push(`gate ${g+1}: ${c.go==='guide'?'guide':'own'} to spot ${target}, fuel ${fuel.toFixed(1)}`);
    if(failed()) return {ok:false, at:`gate ${g+1}`, fuel:+fuel.toFixed(1), alarms, log};
  }
  for(;;){
    if(FLAT[over]){ burn(R.legs[3]); return failed()? {ok:false, at:'last leg', fuel:+fuel.toFixed(1), alarms, log} : {ok:true, fuel:+fuel.toFixed(1), alarms, log}; }
    burn(R.to60); alarms++; fuel-=R.climb; log.push(`ground alarm at 60 m over spot ${over}, climb, fuel ${fuel.toFixed(1)}`);
    if(failed()) return {ok:false, at:'climb', fuel:+fuel.toFixed(1), alarms, log};
    const c=path[i++]||{wait:R.window,go:'guide'};
    burn(c.wait+(c.hover||0)*R.window);
    const target=c.go==='guide'?over:c.go;   // the guide stays over its own spot
    if(target!==over){ fuel-=R.move; over=target; }
    log.push(`gate 3 again: ${c.go==='guide'?'guide':'own'} to spot ${target}, fuel ${fuel.toFixed(1)}`);
    if(failed()) return {ok:false, at:'gate 3 again', fuel:+fuel.toFixed(1), alarms, log};
  }
}
export const GATES = [800, 400, 150], HEIGHTS = [1000, 800, 400, 150, 30];
// Beady's reading of the three spots at each gate, by set: [safe, confidence]. In set 3 spot 3 stays not safe, 80, at every gate, because dust-devil tracks on spot 1 change nothing on spot 3 (ANSWERS.md, point 2)
export const READINGS = { early: { 1: [true, 97], 2: [true, 82], 3: [false, 80] }, blow: [true, 78],   // at gate 2 spot 1 drops to 78 for three seconds
  1: { 1: [false, 96], 2: [false, 79], 3: [true, 98] }, 2: { 1: [true, 98], 2: [true, 98], 3: [true, 98] }, 3: { 1: [false, 95], 2: [true, 84], 3: [false, 80] } };
// what Ping's side view shows under each spot: the slope in degrees, the tallest rock in centimetres
export const PING = { 1: { slope: 2, rock: 10 }, 2: { slope: 2, rock: 70 }, 3: { slope: 14, rock: 10 } }, SLOPE_MARK = 10;
// the height after so many seconds of a leg
export const heightAt = (leg, s) => { const a = HEIGHTS[leg], b = HEIGHTS[leg + 1], k = Math.max(0, Math.min(1, s / RULE.legs[leg])); return a + (b - a) * k; };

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
// Touchdown: costs in per cent of fuel; every path must cost less than the landing line.
export const TOUCH = { set:4, rise:4, strike:8, aside:6, wait:3, shift:4 };
export function touchdown(choice, truth){
  const T=TOUCH;
  if(choice==='rise') return T.rise+T.set;
  if(choice==='set') return truth==='rock' ? T.set+T.strike+T.set : T.set;
  return T.aside+T.wait+T.shift+T.set; // aside
}
if (process.argv[1].endsWith('descent-model.mjs')) {
  const G={wait:10,go:'guide'}, P={wait:20,go:'guide'};
  const paths={
    'ideal (guide, guide, own to 1 at gate 3)':[G,G,{wait:10,go:1}],
    'looks at everything (hover once at gate 3)':[P,P,{wait:20,hover:1,go:1}],
    'passive, then own to 1 after the alarm':[P,P,P,{wait:10,go:1}],
    'passive throughout':[P,P,P,P,P],
    'careless (own to 2 at gate 1, guide, guide, own to 1)':[{wait:5,go:2},G,G,{wait:10,go:1}],
    'takes over at every gate (2, 3, 2), then 1':[{wait:5,go:2},{wait:5,go:3},{wait:5,go:2},{wait:5,go:1}],
    'own to 1 at every gate':[{wait:5,go:1},{wait:5,go:1},{wait:5,go:1}],
  };
  for(const set of [1,2,3]) for(const [name,p] of Object.entries(paths)){ const r=fly(set,p); console.log(`set ${set} | ${name.padEnd(52)} | ${r.ok?'lands':'ABORT at '+r.at} | fuel ${r.fuel} | alarms ${r.alarms}`); }
  for(const c of ['rise','set','aside']) for(const t of ['rock','clear']) console.log('touchdown',c,t,'costs',touchdown(c,t));
}

// The Earth, the sky and the Sun (DIRECTION.md section 4). One Earth serves every level: a turning ball with a day side, a night side with city lights,
// drifting cloud and a thin bright rim of air, over a very dark blue sky with stars, and a small steady red point for the opening and the closing.
//   const E = earth(s, o)          s is a stage scene. It is always drawn behind everything, so it may be seen through any window
//   E.frame(cam, { py, px, big })  puts the Earth's upper edge at that height in the picture (pixels of 1280 by 524). big: 0 to 1, how close it is (near 1 the edge is almost flat)
//   E.under(cam, share, big)       the same, with the Earth filling that share of the picture's height from below
//   E.sun([x, y, z])               where the Sun is; the day side, the rim and the glow follow it.  E.showSun(k)  draws the white Sun itself
//   E.turn(angle)                  which part of the Earth is below;  E.speed  how fast it turns;  E.red(px, py, cam)  the red point;  E.swirl(), E.twinkle()  toys
import { THREE, renderer } from '../../level-kit/stage.js';
const NOISE = `float h3(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}
float vn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){float a=.5,s=0.;for(int i=0;i<6;i++){s+=a*vn(p);p=p*2.03+7.1;a*=.5;}return s;}`;
const TONE_END = '\n#include <tonemapping_fragment>\n#include <colorspace_fragment>';
export function earth(s, o = {}) { const LIMB = 330, g = new THREE.Group(); s.scene.add(g);
  s.scene.background = new THREE.Color('#0a1330');
  const U = { sun: { value: new THREE.Vector3(0.4, 0.8, 0.4).normalize() }, turn: { value: new THREE.Matrix3() }, drift: { value: 0 }, R: { value: 100 }, near: { value: 1 }, c: { value: new THREE.Vector3() }, swirl: { value: 0 }, k: { value: o.bright ?? 1 } };
  const back = (m, order) => { m.renderOrder = order; m.frustumCulled = false; g.add(m); return m; };
  const V = 'varying vec3 n;varying vec3 w;void main(){n=normalize(position);vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}';
  const globe = back(new THREE.Mesh(new THREE.SphereGeometry(1, 160, 100), new THREE.ShaderMaterial({ uniforms: U, depthTest: false, depthWrite: false, vertexShader: V, fragmentShader: `uniform vec3 sun;uniform mat3 turn;uniform float drift,swirl,k,near;varying vec3 n;varying vec3 w;${NOISE}
    float fb3(vec3 p){return .53*vn(p)+.29*vn(p*2.1+5.)+.18*vn(p*4.3+9.);}
    void main(){vec3 N=normalize(n),p=turn*N;float F=1.3+near*1.35,fw=length(fwidth(p))*F;     // near: the larger the Earth, the finer its picture, so that seas, land and cloud are always a readable size
      vec3 q=p*F;vec3 wq=q+vec3(fb3(q*1.4+3.),fb3(q*1.4+9.),fb3(q*1.4+17.))*1.1;float h=fbm(wq+2.3)-.53,edge=.0;float land=h+ (vn(q*34.)-.5)*.022*smoothstep(.05,.01,fw);
      float ca=cos(drift),sa=sin(drift);vec3 pc=vec3(p.x*ca-p.z*sa,p.y,p.x*sa+p.z*ca)*F*1.7;vec3 cq=pc+vec3(fb3(pc+4.),fb3(pc+11.),fb3(pc+23.))*(1.7+swirl);float cloud=smoothstep(.47,.64,fbm(cq*vec3(1.,1.7,1.)+31.));cloud*=.72+.28*smoothstep(.3,.6,vn(cq*7.));
      float d=dot(N,sun),day=smoothstep(-.06,.30,d);vec3 V=normalize(cameraPosition-w);float rim=1.-max(dot(N,V),0.);
      vec3 sea=mix(vec3(.010,.10,.34),vec3(.02,.24,.52),smoothstep(-.16,-.02,h));sea=mix(sea,vec3(.06,.52,.62),smoothstep(-.025,.0,h));
      float dry=fb3(q*1.3+61.);vec3 l=mix(vec3(.045,.19,.085),vec3(.105,.29,.10),smoothstep(.0,.05,h));l=mix(l,vec3(.42,.21,.105),smoothstep(.54,.66,dry));l=mix(l,vec3(.40,.29,.22),smoothstep(.10,.15,h));l=mix(l,vec3(.92),smoothstep(.20,.23,h));l*=.86+.28*vn(q*16.);
      float isl=smoothstep(.0,.004+fw*.4,land);vec3 col=mix(sea,l,isl);float glint=pow(max(dot(reflect(-sun,N),V),0.),30.)*(1.-isl);col*=1.-.35*smoothstep(.1,.6,cloud);col=mix(col,vec3(.93,.95,1.),cloud*.95);
      vec3 lit=col*(mix(vec3(1.,.50,.46),vec3(1.05,1.03,1.),smoothstep(.02,.42,d))*day*1.0+vec3(.016,.028,.075))+vec3(1.,.93,.86)*glint*.45*(1.-cloud)*day;
      float lamps=0.;for(int i=0;i<2;i++){vec3 g=q*(i==0?26.:58.);vec3 c=floor(g),f=fract(g)-.5;float town=smoothstep(.46,.68,fb3(q*3.4+41.));float on=step(1.-(i==0?.20:.62)*town,h3(c+3.));float r=length(f);lamps+=on*smoothstep(.42,.05,r)*(i==0?1.5:.75);}lamps*=isl*(1.-smoothstep(.13,.2,h));
      lit+=vec3(1.75,1.05,.55)*lamps*(1.-day)*(1.-cloud*.75)*2.2;
      vec3 air=mix(vec3(.05,.11,.32),mix(vec3(1.05,.50,.50),vec3(.30,.62,1.05),smoothstep(-.02,.30,d)),smoothstep(-.22,.12,d));lit=mix(lit,air,clamp(pow(rim,2.4+near*1.15)*.95,0.,.9));
      gl_FragColor=vec4(lit*k,1.);${TONE_END}}` })), -8);
  const air = back(new THREE.Mesh(new THREE.SphereGeometry(1, 128, 80), new THREE.ShaderMaterial({ uniforms: U, blending: THREE.AdditiveBlending, depthTest: false, depthWrite: false, vertexShader: V, fragmentShader: `uniform vec3 sun,c;uniform float R,k;varying vec3 w;void main(){vec3 r=normalize(w-cameraPosition),t=c-cameraPosition;float b=dot(t,r);vec3 q=t-r*b;float h=(length(q)-R)/(R*.022);if(h<0.){gl_FragColor=vec4(0.);return;}
      vec3 n=normalize(-q);float d=dot(n,sun),lit=smoothstep(-.32,.22,d);vec3 col=mix(vec3(1.4,.62,.52),vec3(.34,.68,1.25),smoothstep(-.04,.26,d));float a=exp(-h*3.2)*1.15+exp(-h*.75)*.16*smoothstep(3.6,1.,h);gl_FragColor=vec4(col*a*(lit+.05)*k,1.);${TONE_END}}` })), -7);
  // stars: two sizes of small white points, spread evenly, and never over the Earth because the Earth is drawn after them
  const pts = (n, size, lo) => { const p = new Float32Array(n * 3), c = new Float32Array(n * 3); let sd = 11 + n; const r = () => ((sd = (sd * 16807) % 2147483647) / 2147483647); for (let i = 0; i < n; i++) { const y = r() * 2 - 1, a = r() * 6.283, q = Math.sqrt(1 - y * y); p.set([Math.cos(a) * q * 360, y * 360, Math.sin(a) * q * 360], i * 3); const b = lo + (1 - lo) * r(), t = r(); c.set([b * (0.86 + 0.14 * t), b * 0.94, b * (1.02 - 0.1 * t)], i * 3); }
    const ge = new THREE.BufferGeometry(); ge.setAttribute('position', new THREE.BufferAttribute(p, 3)); ge.setAttribute('color', new THREE.BufferAttribute(c, 3)); return back(new THREE.Points(ge, new THREE.PointsMaterial({ size, sizeAttenuation: false, vertexColors: true, depthTest: false, depthWrite: false, fog: false })), -10); };
  const stars = [pts(5200, 1.6, 0.25), pts(420, 3, 0.7)];
  // the Sun: a white disc with a soft halo
  const halo = (stops) => { const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'), gr = x.createRadialGradient(128, 128, 0, 128, 128, 128); for (const [a, b] of stops) gr.addColorStop(a, b); x.fillStyle = gr; x.fillRect(0, 0, 256, 256); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };
  const spr = (t, size, k, order) => { const m = back(new THREE.Sprite(new THREE.SpriteMaterial({ map: t, blending: THREE.AdditiveBlending, depthTest: false, depthWrite: false, fog: false, color: new THREE.Color(k, k, k) })), order); m.scale.setScalar(size); m.visible = false; return m; };
  const sunS = spr(halo([[0, '#ffffff'], [0.10, '#ffffff'], [0.14, 'rgba(255,214,214,0.5)'], [0.24, 'rgba(255,170,178,0.2)'], [0.42, 'rgba(255,150,165,0.05)'], [0.6, 'rgba(255,140,160,0)'], [1, 'rgba(255,140,160,0)']]), 110, 2.2, -9);
  const redS = spr(halo([[0, '#ffffff'], [0.12, '#ff8a6a'], [0.3, 'rgba(255,70,40,0.75)'], [0.6, 'rgba(255,50,30,0.16)'], [1, 'rgba(255,40,20,0)']]), 11, 1.8, -6);
  const E = { group: g, U, speed: 0.004, angle: o.turn ?? 0.6, tilt: o.tilt ?? 0.35, stars, globe };
  const dirAt = (cam, px, py) => { const f = cam.at.map((v, i) => v - cam.eye[i]), F = new THREE.Vector3(...f).normalize(), r = new THREE.Vector3().crossVectors(F, new THREE.Vector3(0, 1, 0)).normalize(), u = new THREE.Vector3().crossVectors(r, F), k = Math.tan(cam.fov * Math.PI / 360); return F.addScaledVector(r, (px / 1280 * 2 - 1) * k * 1280 / 524).addScaledVector(u, (1 - py / 524 * 2) * k).normalize(); };
  E.frame = (cam, { py = 300, px = 640, big = 0.8 } = {}) => { const al = (20 + 66 * big) * Math.PI / 180, d = dirAt(cam, px, py), e = new THREE.Vector3(...cam.eye), side = new THREE.Vector3().crossVectors(new THREE.Vector3(...cam.at).sub(e), new THREE.Vector3(0, 1, 0)).normalize(); const down = d.clone().applyAxisAngle(side, -al), D = LIMB / Math.cos(al), R = LIMB * Math.tan(al);
    const c = e.clone().addScaledVector(down, D); globe.position.copy(c); globe.scale.setScalar(R); air.position.copy(c); air.scale.setScalar(R * 1.09); U.c.value.copy(c); U.R.value = R; U.near.value = Math.min(6, Math.tan(al)); for (const p of stars) p.position.copy(e); E.cam = cam; E.up = c.clone().sub(e).normalize().negate(); E.c = c; E.R = R; if (E.sunAt) place(); return E; };
  E.under = (cam, share, big) => E.frame(cam, { py: 524 * (1 - share), big });
  const place = () => { const e = new THREE.Vector3(...E.cam.eye); sunS.position.copy(e).addScaledVector(U.sun.value, 350); }; E.sun = (v) => { U.sun.value.set(...v).normalize(); E.sunAt = v; if (E.cam) place(); return E; };
  E.sunOn = (cam, px, py) => E.sun(dirAt(cam, px, py).toArray());   // the Sun behind that pixel of the picture
  E.showSun = (k) => { sunS.visible = k > 0; sunS.material.color.setScalar(2.2 * k); return E; };
  E.red = (cam, px, py) => { redS.visible = true; redS.position.set(...cam.eye).addScaledVector(dirAt(cam, px, py), 340); return E; };
  const m4 = new THREE.Matrix4(), q1 = new THREE.Matrix4(); let tw = 0; E.turn = (a) => { E.angle = a; m4.makeRotationZ(E.tilt).multiply(q1.makeRotationX(a)); U.turn.value.setFromMatrix4(m4); return E; }; E.turn(E.angle);
  E.swirl = () => { U.swirl.value = 1; return 'swirl'; }; E.twinkle = () => { tw = 1; return 'twinkle'; };
  E.tick = (t, dt) => { E.turn(E.angle + dt * E.speed); U.swirl.value *= Math.exp(-dt * 1.5); U.drift.value += dt * (0.0012 + U.swirl.value * 0.05); if (tw > 0) { tw -= dt; stars[1].material.size = 3 + Math.max(0, tw) * 2; } };
  E.frame({ eye: [0, 0, 10], at: [0, 0, 0], fov: 40 }, { py: 330, big: 0.8 }); return E; }

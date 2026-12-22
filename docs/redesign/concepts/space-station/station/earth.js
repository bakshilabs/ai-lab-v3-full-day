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
const TONE_END = '#include <tonemapping_fragment>\n#include <colorspace_fragment>';
let MAP = null;
// the Earth's own picture, painted once: how high the land is, cloud, city lights, how dry
function map() { if (MAP) return MAP; const rt = new THREE.WebGLRenderTarget(4096, 2048, { generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, wrapS: THREE.RepeatWrapping, anisotropy: 8, depthBuffer: false });
  const m = new THREE.ShaderMaterial({ vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: `varying vec2 v;${NOISE}
  void main(){float a=v.x*6.28318530718,b=(v.y-.5)*3.14159265;vec3 n=vec3(cos(b)*cos(a),sin(b),-cos(b)*sin(a));
    vec3 w=n*1.9+vec3(fbm(n*2.6+3.),fbm(n*2.6+9.),fbm(n*2.6+17.))*.9;float land=fbm(w+2.3);land=smoothstep(.47,.80,land+.05*fbm(n*22.));
    vec3 q=n*3.2;q+=vec3(fbm(q+4.),fbm(q+11.),fbm(q+23.))*1.5;float cloud=smoothstep(.50,.72,fbm(q*vec3(1.,1.9,1.)+31.));cloud*=.55+.45*smoothstep(.35,.6,fbm(n*17.+5.));
    vec3 c=floor(n*230.);float near=smoothstep(.002,.05,land)*(1.-smoothstep(.26,.6,land));float towns=smoothstep(.50,.72,fbm(n*7.+41.));float city=step(1.-.42*towns*near,h3(c+3.))*(.35+.65*h3(c+9.));
    float dry=fbm(n*4.+61.);gl_FragColor=vec4(land,cloud,city*near,dry);}`, depthTest: false });
  const sc = new THREE.Scene(); sc.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), m)); const was = renderer.getRenderTarget(); renderer.setRenderTarget(rt); renderer.render(sc, new THREE.Camera()); renderer.setRenderTarget(was); return (MAP = rt.texture); }

export function earth(s, o = {}) { const LIMB = 330, g = new THREE.Group(); s.scene.add(g);
  s.scene.background = new THREE.Color('#0a1330');
  const U = { map: { value: map() }, sun: { value: new THREE.Vector3(0.4, 0.8, 0.4).normalize() }, turn: { value: new THREE.Matrix3() }, drift: { value: 0 }, R: { value: 100 }, c: { value: new THREE.Vector3() }, swirl: { value: 0 }, k: { value: o.bright ?? 1 } };
  const back = (m, order) => { m.renderOrder = order; m.frustumCulled = false; g.add(m); return m; };
  const V = 'varying vec3 n;varying vec3 w;void main(){n=normalize(position);vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}';
  const globe = back(new THREE.Mesh(new THREE.SphereGeometry(1, 160, 100), new THREE.ShaderMaterial({ uniforms: U, depthTest: false, depthWrite: false, vertexShader: V, fragmentShader: `uniform sampler2D map;uniform vec3 sun;uniform mat3 turn;uniform float drift,swirl,k;varying vec3 n;varying vec3 w;${NOISE}
    vec2 at(vec3 p){return vec2(atan(-p.z,p.x)/6.28318530718,asin(clamp(p.y,-1.,1.))/3.14159265+.5);}
    vec4 tx(vec3 p){vec2 u=at(p);vec2 dx=dFdx(u),dy=dFdy(u);dx.x-=floor(dx.x+.5);dy.x-=floor(dy.x+.5);return textureGrad(map,u,dx,dy);}
    void main(){vec3 N=normalize(n),p=turn*N;vec4 a=tx(p);float fine=vn(p*420.)*.5+vn(p*900.)*.5;float land=a.r+ (fine-.5)*.035;
      float ca=cos(drift),sa=sin(drift);vec3 pc=vec3(p.x*ca-p.z*sa,p.y,p.x*sa+p.z*ca);float cloud=tx(pc).g;cloud=clamp(cloud*(.82+.4*fine),0.,1.);
      float d=dot(N,sun),day=smoothstep(-.06,.30,d);vec3 V=normalize(cameraPosition-w);float rim=1.-max(dot(N,V),0.);
      vec3 sea=mix(vec3(.018,.17,.42),vec3(.05,.42,.60),smoothstep(-.05,.03,a.r-.02+(.5-abs(a.r))*.02));sea=mix(sea,vec3(.10,.62,.66),smoothstep(.0,.02,a.r)*(1.-step(.03,land)));
      vec3 green=mix(vec3(.13,.40,.16),vec3(.30,.52,.20),step(.42,a.a)),tan_=vec3(.68,.50,.28),high=vec3(.50,.40,.33);vec3 l=mix(green,tan_,smoothstep(.52,.60,a.a));l=mix(l,high,step(.55,land));l=mix(l,vec3(.92),step(.86,land));l*=.86+.28*step(.5,vn(p*150.));
      vec3 col=mix(sea,l,step(.03,land));float glint=pow(max(dot(reflect(-sun,N),V),0.),38.)*(1.-step(.03,land));col=mix(col,vec3(.95,.97,1.),cloud*.94);
      vec3 lit=col*(mix(vec3(1.,.55,.50),vec3(1.05,1.03,1.),smoothstep(.02,.42,d))*day*1.55+vec3(.012,.022,.06))+vec3(1.,.93,.86)*glint*.55*(1.-cloud)*day;
      float lamps=a.b*(1.-day)*(1.-cloud*.8);lit+=vec3(1.7,1.02,.52)*lamps*2.6;
      vec3 air=mix(vec3(.07,.13,.34),mix(vec3(1.1,.52,.50),vec3(.40,.72,1.15),smoothstep(-.02,.30,d)),smoothstep(-.22,.12,d));lit=mix(lit,air,clamp(pow(rim,3.2)*.95,0.,.9));
      gl_FragColor=vec4(lit*k,1.);${TONE_END}}` })), -8);
  const air = back(new THREE.Mesh(new THREE.SphereGeometry(1, 128, 80), new THREE.ShaderMaterial({ uniforms: U, transparent: true, blending: THREE.AdditiveBlending, depthTest: false, depthWrite: false, vertexShader: V, fragmentShader: `uniform vec3 sun,c;uniform float R,k;varying vec3 w;void main(){vec3 r=normalize(w-cameraPosition),t=c-cameraPosition;float b=dot(t,r);vec3 q=t-r*b;float h=(length(q)-R)/(R*.022);if(h<0.){gl_FragColor=vec4(0.);return;}
      vec3 n=normalize(-q);float d=dot(n,sun),lit=smoothstep(-.32,.22,d);vec3 col=mix(vec3(1.4,.62,.52),vec3(.34,.68,1.25),smoothstep(-.04,.26,d));float a=exp(-h*3.2)*1.15+exp(-h*.75)*.16;gl_FragColor=vec4(col*a*(lit+.05)*k,1.);${TONE_END}}` })), -7);
  // stars: two sizes of small white points, spread evenly, and never over the Earth because the Earth is drawn after them
  const pts = (n, size, lo) => { const p = new Float32Array(n * 3), c = new Float32Array(n * 3); let sd = 11 + n; const r = () => ((sd = (sd * 16807) % 2147483647) / 2147483647); for (let i = 0; i < n; i++) { const y = r() * 2 - 1, a = r() * 6.283, q = Math.sqrt(1 - y * y); p.set([Math.cos(a) * q * 360, y * 360, Math.sin(a) * q * 360], i * 3); const b = lo + (1 - lo) * r(), t = r(); c.set([b * (0.86 + 0.14 * t), b * 0.94, b * (1.02 - 0.1 * t)], i * 3); }
    const ge = new THREE.BufferGeometry(); ge.setAttribute('position', new THREE.BufferAttribute(p, 3)); ge.setAttribute('color', new THREE.BufferAttribute(c, 3)); return back(new THREE.Points(ge, new THREE.PointsMaterial({ size, sizeAttenuation: false, vertexColors: true, transparent: true, depthTest: false, depthWrite: false, fog: false })), -10); };
  const stars = [pts(5200, 1.6, 0.25), pts(420, 3, 0.7)];
  // the Sun: a white disc with a soft halo
  const halo = (stops) => { const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'), gr = x.createRadialGradient(128, 128, 0, 128, 128, 128); for (const [a, b] of stops) gr.addColorStop(a, b); x.fillStyle = gr; x.fillRect(0, 0, 256, 256); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };
  const spr = (t, size, k, order) => { const m = back(new THREE.Sprite(new THREE.SpriteMaterial({ map: t, blending: THREE.AdditiveBlending, transparent: true, depthTest: false, depthWrite: false, fog: false, color: new THREE.Color(k, k, k) })), order); m.scale.setScalar(size); m.visible = false; return m; };
  const sunS = spr(halo([[0, '#ffffff'], [0.10, '#ffffff'], [0.15, 'rgba(255,238,236,0.55)'], [0.4, 'rgba(255,205,205,0.12)'], [1, 'rgba(255,190,190,0)']]), 110, 2.2, -9);
  const redS = spr(halo([[0, '#ffffff'], [0.12, '#ff8a6a'], [0.3, 'rgba(255,70,40,0.75)'], [0.6, 'rgba(255,50,30,0.16)'], [1, 'rgba(255,40,20,0)']]), 11, 1.8, -6);
  const E = { group: g, U, speed: 0.004, angle: o.turn ?? 0.6, tilt: o.tilt ?? 0.35, stars, globe };
  const dirAt = (cam, px, py) => { const f = cam.at.map((v, i) => v - cam.eye[i]), F = new THREE.Vector3(...f).normalize(), r = new THREE.Vector3().crossVectors(F, new THREE.Vector3(0, 1, 0)).normalize(), u = new THREE.Vector3().crossVectors(r, F), k = Math.tan(cam.fov * Math.PI / 360); return F.addScaledVector(r, (px / 1280 * 2 - 1) * k * 1280 / 524).addScaledVector(u, (1 - py / 524 * 2) * k).normalize(); };
  E.frame = (cam, { py = 300, px = 640, big = 0.8 } = {}) => { const al = (20 + 66 * big) * Math.PI / 180, d = dirAt(cam, px, py), e = new THREE.Vector3(...cam.eye), side = new THREE.Vector3().crossVectors(new THREE.Vector3(...cam.at).sub(e), new THREE.Vector3(0, 1, 0)).normalize(); const down = d.clone().applyAxisAngle(side, -al), D = LIMB / Math.cos(al), R = LIMB * Math.tan(al);
    const c = e.clone().addScaledVector(down, D); globe.position.copy(c); globe.scale.setScalar(R); air.position.copy(c); air.scale.setScalar(R * 1.09); U.c.value.copy(c); U.R.value = R; for (const p of stars) p.position.copy(e); E.cam = cam; E.up = c.clone().sub(e).normalize().negate(); E.c = c; E.R = R; if (E.sunAt) place(); return E; };
  E.under = (cam, share, big) => E.frame(cam, { py: 524 * (1 - share), big });
  const place = () => { const e = new THREE.Vector3(...E.cam.eye); sunS.position.copy(e).addScaledVector(U.sun.value, 350); }; E.sun = (v) => { U.sun.value.set(...v).normalize(); E.sunAt = v; if (E.cam) place(); return E; };
  E.sunOn = (cam, px, py) => E.sun(dirAt(cam, px, py).toArray());   // the Sun behind that pixel of the picture
  E.showSun = (k) => { sunS.visible = k > 0; sunS.material.color.setScalar(2.2 * k); return E; };
  E.red = (cam, px, py) => { redS.visible = true; redS.position.set(...cam.eye).addScaledVector(dirAt(cam, px, py), 340); return E; };
  const m4 = new THREE.Matrix4(), q1 = new THREE.Matrix4(); let tw = 0; E.turn = (a) => { E.angle = a; m4.makeRotationZ(E.tilt).multiply(q1.makeRotationX(a)); U.turn.value.setFromMatrix4(m4); return E; }; E.turn(E.angle);
  E.swirl = () => { U.swirl.value = 1; return 'swirl'; }; E.twinkle = () => { tw = 1; return 'twinkle'; };
  E.tick = (t, dt) => { E.turn(E.angle + dt * E.speed); U.swirl.value *= Math.exp(-dt * 1.5); U.drift.value += dt * (0.0012 + U.swirl.value * 0.05); if (tw > 0) { tw -= dt; stars[1].material.size = 3 + Math.max(0, tw) * 2; } };
  E.frame({ eye: [0, 0, 10], at: [0, 0, 0], fov: 40 }, { py: 330, big: 0.8 }); return E; }

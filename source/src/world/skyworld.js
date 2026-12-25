// The world inside the computer: floating islands of dark rock with light in
// its cracks, pale trees, waterfalls and clouds. Cables join the islands like
// nerve cells, and signals run along them.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { Kit, mats, night, clock, rng, detail, taperTube, NOISE, uNoise } from './kit.js';

export const SEA = -44; // how high the water is
const V3 = (x, y, z) => new THREE.Vector3(x, y, z), T2 = Math.PI * 2;
export const rimAt = (r, a, s) => r * (1 + Math.sin(a * 2 + s) * 0.05 + Math.sin(a * 5 + s * 3) * 0.035 + Math.sin(a * 13 + s) * 0.012);
// smooth noise, for shaping rock
const hash = (x, y, z) => { const n = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453; return n - Math.floor(n); };
function noise(x, y, z) { const X = Math.floor(x), Y = Math.floor(y), Z = Math.floor(z), f = (t) => t * t * (3 - 2 * t), u = f(x - X), v = f(y - Y), w = f(z - Z), L = (a, b, t) => a + (b - a) * t; return L(L(L(hash(X, Y, Z), hash(X + 1, Y, Z), u), L(hash(X, Y + 1, Z), hash(X + 1, Y + 1, Z), u), v), L(L(hash(X, Y, Z + 1), hash(X + 1, Y, Z + 1), u), L(hash(X, Y + 1, Z + 1), hash(X + 1, Y + 1, Z + 1), u), v), w); }
const ridge = (x, y, z) => 1 - Math.abs(noise(x, y, z) * 2 - 1);

const C = (h) => new THREE.Color(h), GRASS = [C('#2f8f78'), C('#4fc09a'), C('#4a63d0')], ROCK = [C('#3b4256'), C('#2a3042'), C('#4a5169')], LOW = C('#171b29'), MOSS = C('#6fa99c');
const rockMat = detail(new THREE.MeshLambertMaterial({ vertexColors: true }), {
  key: 'rock', height: 'mix((fbm(p*vec3(.9,1.7,.9))*.55+fbm(p*3.6)*.16)*1.25, fbm(p*2.6)*.1, smoothstep(.55,.85,wn.y))',
  paint: `float g=smoothstep(.55,.85,wn.y); float a=fbm(p*vec3(.7,1.6,.7)); diffuseColor.rgb*=mix(.55+.95*a, .6+.8*a, g);
    float cr=abs(n3(p*vec3(.32,.22,.32)+n3(p*.9)*.7)-.5); float area=smoothstep(.5,.68,n3(p*.13+9.)); float vein=(1.-smoothstep(.0,.013,cr))*(1.-g)*area; float run=.55+.45*sin(p.y*.35+uTime*1.3+p.x*.4);
    vec3 hue=shine(n3(p*vec3(.09,.05,.09))*2.2+.1); totalEmissiveRadiance+=mix(vec3(.16,.38,1.),hue,uNight)*(vein+(1.-smoothstep(0.,.05,cr))*.12*(1.-g)*area)*run*mix(1.1,7.5,uNight);
    float spot=smoothstep(.56,.78,n3(p*.55+3.)); totalEmissiveRadiance+=uNight*g*hue*(.08+.85*spot*(.7+.3*sin(uTime*.8+p.x*.3+p.z*.2)));`,
});
export function rockGeometry(r, depth, seed, q = 1) {
  const A = Math.round(96 * q), top = [0.3, 0.6, 0.82, 0.93, 0.985], under = Math.round(32 * q), pos = [0, 0, 0], col = [GRASS[0].r, GRASS[0].g, GRASS[0].b], idx = [], c = new THREE.Color();
  const put = (x, y, z) => { pos.push(x, y, z); col.push(c.r, c.g, c.b); };
  for (const k of top) for (let i = 0; i < A; i++) { const a = (i / A) * T2, R = rimAt(r, a, seed) * k, x = Math.cos(a) * R, z = -Math.sin(a) * R, n = noise(x * 0.16 + seed, 3, z * 0.16); c.copy(GRASS[0]).lerp(GRASS[1], n).lerp(GRASS[2], THREE.MathUtils.smoothstep(noise(x * 0.1, seed, z * 0.1), 0.5, 0.8) * 0.8); put(x, k > 0.9 ? -((k - 0.9) ** 2) * 60 : 0, z); }
  for (let j = 1; j <= under; j++) for (let i = 0; i < A; i++) {
    const u = j / under, a = (i / A) * T2, ca = Math.cos(a), sa = -Math.sin(a), prof = (1 - u) ** 0.7 * (1 - 0.26 * Math.sin(u * 3.1)) + 0.012, f = 2.6 / Math.sqrt(r), y = -0.55 - u * depth * (0.86 + 0.28 * noise(ca * 2.2 + seed, sa * 2.2, 1));
    const rg = ridge(ca * r * 0.2 * f + seed, y * 0.05, sa * r * 0.2 * f), big = noise(ca * r * 0.13 * f + seed * 3, y * 0.11, sa * r * 0.13 * f), st = noise(seed, y * 0.75, ca) - 0.5, fine = noise(ca * r * 0.5 * f, y * 0.4, sa * r * 0.5 * f) - 0.5;
    const R = rimAt(r, a, seed) * prof * (0.8 + rg * 0.24 + big * 0.2 + st * 0.12 + fine * 0.12 * Math.min(1, u * 8)), lean = u * u * r * 0.22;
    c.copy(ROCK[0]).lerp(ROCK[big > 0.5 ? 1 : 2], Math.abs(big - 0.5) * 1.8).lerp(LOW, u * 0.6); const m = noise(ca * 4 + seed, 0, sa * 4); if (u < 0.05 + m * 0.24) c.lerp(MOSS, 0.75); if (u < 0.06) c.multiplyScalar(0.75);
    put(ca * R + Math.cos(seed * 5) * lean, y, sa * R + Math.sin(seed * 5) * lean);
  }
  for (let i = 0; i < A; i++) idx.push(0, 1 + i, 1 + ((i + 1) % A));
  for (let j = 1; j < top.length + under; j++) for (let i = 0; i < A; i++) { const p = 1 + j * A + i, p1 = 1 + j * A + ((i + 1) % A), o = p - A, o1 = p1 - A; idx.push(o, p, o1, p, p1, o1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
}
const rock = (g) => { const m = new THREE.Mesh(g, rockMat); m.castShadow = m.receiveShadow = true; return m; };

// ── leaves and grass: thousands of small real shapes that move in the wind ──
const leafMat = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide });
leafMat.onBeforeCompile = (s) => {
  s.uniforms.uTime = clock; s.uniforms.uNight = night; s.uniforms.uNoise = uNoise;
  s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uTime; varying vec4 vG; varying vec3 vHue;' + NOISE).replace('#include <begin_vertex>', `#include <begin_vertex>
    vG=vec4(position,position.y);
    float wv=position.x*.7+position.z*.5;
    #ifdef USE_INSTANCING
      vG.xyz=(instanceMatrix*vec4(position,1.)).xyz; wv+=instanceMatrix[3].x*.35+instanceMatrix[3].z*.3;
    #endif
    vHue=shine(textureLod(uNoise,vG.xyz*vec3(.09,.05,.09)/16.,0.).r*2.2+.1); float am=clamp(position.y*.5,0.,1.); transformed.x+=(sin(uTime*1.5+wv)+.5*sin(uTime*3.7+wv*2.3))*.07*am; transformed.y+=sin(uTime*2.3+wv*1.7)*.03*am;`);
  s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nuniform float uNight,uTime; varying vec4 vG; varying vec3 vHue;`).replace('#include <normal_fragment_begin>', THREE.ShaderChunk.normal_fragment_begin.replace('gl_FrontFacing ? 1.0 : - 1.0', '1.0')).replace('#include <emissivemap_fragment>', '{ float tip=smoothstep(.05,.75,vG.w), tree=step(1.2,vG.w); vec3 hue=vHue; float wave=.65+.35*sin(uTime*.9-length(vG.xz)*.22); vec3 e=mix(hue*tip*tip*1.15, diffuseColor.rgb*1.45, tree); totalEmissiveRadiance+=mix(diffuseColor.rgb*.1, e*wave, uNight); }');
};
function leaves(blobs, n, size, from, to, rand, droop = 0) {
  const pos = [], nor = [], col = [], a = C(from), b = C(to), c = new THREE.Color(), d = V3(), u = V3(), v = V3(), total = blobs.reduce((s, q) => s + q[3] ** 2, 0);
  for (const [x, y, z, r] of blobs) for (let i = 0; i < (n * r * r) / total; i++) {
    d.set(rand() - 0.5, rand() - 0.5, rand() - 0.5).normalize(); const k = r * (0.62 + 0.42 * rand() ** 0.5), px = x + d.x * k, py = y + d.y * k * 0.68, pz = z + d.z * k; u.set(rand() - 0.5, rand() - 0.5 - droop, rand() - 0.5).normalize(); v.crossVectors(u, d).normalize(); const L = size * (0.6 + rand() * 0.8), w = L * 0.42;
    const p = [[0, 0], [0.45, 1], [1, 0], [0.45, -1]].map(([f, s]) => [px + u.x * L * f + v.x * w * s, py + u.y * L * f + v.y * w * s, pz + u.z * L * f + v.z * w * s]);
    const h = THREE.MathUtils.clamp((d.y * 0.6 + 0.5) * 0.75 + rand() * 0.35, 0, 1); c.copy(a).lerp(b, h).multiplyScalar(0.55 + 0.5 * (k / r)); const nx = d.x, ny = d.y + 0.35, nz = d.z, l = Math.hypot(nx, ny, nz);
    for (const q of [0, 1, 2, 0, 2, 3]) { pos.push(...p[q]); nor.push(nx / l, ny / l, nz / l); col.push(c.r, c.g, c.b); }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); return g;
}
const tone = (g, c) => { const h = g.index ? g.toNonIndexed() : g; h.deleteAttribute('uv'); const k = C(c), n = h.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) a.set([k.r, k.g, k.b], i * 3); h.setAttribute('color', new THREE.BufferAttribute(a, 3)); return h; };
const barkMat = detail(new THREE.MeshLambertMaterial({ vertexColors: true }), { key: 'bark', height: 'fbm(p*vec3(5.,1.2,5.))*.14', paint: 'diffuseColor.rgb*=.5+fbm(p*vec3(6.,1.5,6.));' });
function tree(kind, rand) {
  const h = 2.6, wood = [taperTube([[0, -0.3, 0], [0.18, 1, 0.05], [-0.08, 2, 0.1], [0.1, h + 0.4, 0]], 0.24, 0.07, 14, 9), ...[[1, 0.3], [-0.9, 0.5], [0.2, -1]].map(([x, z], i) => taperTube([[0.05, 1.5 + i * 0.25, 0.05], [x * 0.5, 2.2 + i * 0.2, z * 0.5], [x * 0.95, 2.8 + i * 0.15, z * 0.95]], 0.1, 0.03, 8, 6))];
  const blobs = [[0.1, h + 0.7, 0, 1.15], [1, h + 0.3, 0.35, 0.8], [-0.95, h + 0.35, 0.5, 0.85], [0.25, h + 0.25, -1, 0.8]], pal = [['#5a1fb8', '#c583ff'], ['#143fc4', '#5cc4ff'], ['#c0127a', '#ff7fd0'], ['#0a7a5c', '#5ff5b0']][kind];
  return { wood: tone(mergeGeometries(wood), '#4a4358'), leaf: leaves(blobs, 760, 0.25, pal[0], pal[1], rand) };
}
function bigTree(rand) {
  const g = new THREE.Group(), wood = [taperTube([[0, -1, 0], [0.7, 3.6, 0.3], [-0.5, 7.6, 0.1], [0.3, 12.5, 0]], 1.7, 0.55, 40, 18, 0.7)], blobs = [[0, 15.6, 0, 4.6]], hang = [];
  for (let i = 0; i < 9; i++) { const a = i * 0.7 + 0.2, c = Math.cos(a), s = Math.sin(a), L = 5 + (i % 3) * 1.2; wood.push(taperTube([[c * 0.6, 2.6, s * 0.6], [c * 1.7, 1, s * 1.7], [c * 3.6, 0.35, s * 3.6], [c * L, -0.35, s * L]], 0.62, 0.1, 18, 10)); }
  for (let i = 0; i < 8; i++) { const a = i * 0.785 + 0.3, c = Math.cos(a), s = Math.sin(a), L = 5.4 + (i % 3) * 1.4, y = 7 + (i % 4) * 1.2; wood.push(taperTube([[0, y, 0], [c * L * 0.4, y + 1.4, s * L * 0.4], [c * L * 0.75, y + 2.9, s * L * 0.75], [c * L, y + 4, s * L]], 0.52, 0.12, 18, 9)); blobs.push([c * L, y + 4.6, s * L, 3.1 + (i % 2) * 0.6]); for (let j = 0; j < 4; j++) hang.push([c * L + Math.cos(j * 1.7) * 2.1, y + 3.4, s * L + Math.sin(j * 1.7) * 2.1, 2.2 + ((i + j) % 4) * 1.1]); }
  const w = new THREE.Mesh(tone(mergeGeometries(wood), '#4d465e'), barkMat), l = new THREE.Mesh(leaves(blobs, 9000, 0.6, '#8a1fb8', '#ff9be0', rand), leafMat); w.castShadow = w.receiveShadow = l.castShadow = l.receiveShadow = true; g.add(w, l);
  const k = new Kit(); for (const [x, y, z, len] of hang) { k.tube([[x, y, z], [x + 0.1, y - len / 2, z], [x, y - len, z]], 0.02, '#8f86b5', { seg: 5, sides: 4 }); k.ball(0.13, len > 4 ? '#2f8bff' : '#35f0a0', x, y - len, z, { mat: 'glow', seg: 10, s: [1, 1.5, 1] }); } g.add(k.build({ cast: false })); return g;
}

const COMMON = `uniform vec3 uFog; uniform float uNight,uT; ${NOISE}`;
export const SKY = `
  vec3 skyAt(vec3 v, vec3 uP, float t, float night){ float y=v.y; vec3 sunD=normalize(vec3(-.46,.5,.58));
    vec3 a=mix(vec3(.86,.78,.95), vec3(1.,.70,.83), smoothstep(-.02,.09,y)); a=mix(a, vec3(.66,.64,.97), smoothstep(.05,.27,y)); a=mix(a, vec3(.27,.43,.90), smoothstep(.2,.62,y)); a=mix(a, vec3(.10,.22,.66), smoothstep(.55,1.,y)); a+=vec3(1.,.9,.85)*pow(max(dot(v,sunD),0.),60.)*.5;
    vec3 b=mix(vec3(.16,.16,.50), vec3(.36,.16,.60), smoothstep(-.01,.10,y)); b=mix(b, vec3(.05,.06,.26), smoothstep(.08,.42,y)); b=mix(b, vec3(.012,.014,.07), smoothstep(.4,.95,y));
    if(night>.01&&y>.02){ vec2 q=v.xz/(y+.35); float w=n3(vec3(q*1.5+vec2(t*.02,0.),t*.03)); float c1=1.-abs(n3(vec3(q.x*2.2+w*2.5,q.y*1.1,3.+t*.02))*2.-1.); float ray=.55+.45*n3(vec3(q.x*16.+w*8.,q.y*5.,t*.15)); float au=pow(clamp(c1,0.,1.),5.)*ray*smoothstep(.04,.2,y)*smoothstep(.85,.35,y); b+=mix(mix(vec3(.02,.95,.55),vec3(.50,.12,1.),smoothstep(.12,.34,y+.15*w)),vec3(1.,.12,.6),smoothstep(.36,.62,y+.1*w))*au*1.05; }
    vec2 cp=v.xz/(max(y,0.)+.16); float ci=fbm(vec3(cp*vec2(1.1,3.2)+t*.01,2.)); float cl=smoothstep(.5,.82,ci)*smoothstep(.03,.25,y); a=mix(a, vec3(1.,.95,.98), cl*.55); b+=vec3(.12,.16,.36)*cl*.5;
    float mw=fbm(v*3.+4.); b+=vec3(.10,.12,.32)*smoothstep(.45,.8,mw)*smoothstep(.55,.1,abs(dot(v,normalize(vec3(.6,.5,.3)))))*.9;
    vec3 g=floor(v*190.); float sr=h31(g+3.); b+=step(.9965,sr)*smoothstep(.42,.0,length(fract(v*190.)-.5))*smoothstep(.0,.25,y)*(1.2+2.*fract(sr*777.));
    vec3 c=mix(a,b,night); vec3 r=normalize(cross(uP,vec3(.25,1.,0.))), u=cross(r,uP); vec2 q=vec2(dot(v,r),dot(v,u))/.25; float l=length(q);
    if(dot(v,uP)>0.){ float z=sqrt(max(0.,1.-l*l)); vec3 sn=vec3(q,z); float dl=dot(sn,normalize(vec3(-.75,.45,.5))); float lit=smoothstep(-.15,.9,dl); float w=fbm(vec3(q.x*1.6,q.y*7.,z*1.6)); float band=fbm(vec3(q.x*.9+w*.5,q.y*9.+w*1.6,1.));
      vec3 pc=mix(vec3(.62,.60,.90),vec3(.98,.86,.93),smoothstep(.3,.7,band)); vec3 pn=mix(vec3(.10,.20,.62),vec3(.62,.70,1.),smoothstep(.3,.7,band)); vec3 pd=mix(c, pc, .22+.62*lit); vec3 pk=pn*(.42+1.1*lit); float in_=smoothstep(1.,.99,l);
      c=mix(c, mix(pd,pk,night), in_); c+=mix(vec3(.25,.25,.3),vec3(.12,.25,.8),night)*exp(-max(0.,l-1.)*9.)*(1.-in_)*.35*smoothstep(-1.,1.,dot(q,vec2(-.75,.45)));
      vec2 e=vec2(q.x*.94+q.y*.34,(q.y*.94-q.x*.34)*4.4); float rr=length(e); float ring=smoothstep(1.3,1.36,rr)*smoothstep(2.05,1.96,rr)*(.35+.65*n3(vec3(rr*26.,1.,1.))); if(l<1.&&e.y>0.) ring=0.; c=mix(c, mix(vec3(1.,.95,1.),vec3(.55,.66,1.),night), ring*.6); }
    return c; }`;

export async function makeSkyWorld(layout, time, breathe = async () => {}) {
  const group = new THREE.Group(), rand = rng(11), solids = [], spheres = [], uFog = { value: new THREE.Color() }, U = { uT: time, uNight: night, uFog, uNoise }, CS = '\n#include <colorspace_fragment>\n';
  // The sky is painted once into two pictures, day and night. On screen it is only looked up.
  const painter = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 32), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, uniforms: { ...U, uP: { value: V3(0.42, 0.235, -0.88).normalize() } },
    vertexShader: 'varying vec3 d; void main(){ d=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position*50.,1.); gl_Position=p.xyww; }', fragmentShader: `varying vec3 d; ${COMMON} uniform vec3 uP; ${SKY} void main(){ gl_FragColor=vec4(pow(skyAt(normalize(d),uP,uT,uNight),vec3(2.2)),1.);${CS}}` }));
  const sky = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, uniforms: { ...U, uDay: { value: null }, uDark: { value: null } }, vertexShader: painter.material.vertexShader,
    fragmentShader: `varying vec3 d; uniform samplerCube uDay,uDark; uniform float uNight; void main(){ vec3 v=d; vec3 c=uNight>=1.?textureCube(uDark,v).rgb:uNight<=0.?textureCube(uDay,v).rgb:mix(textureCube(uDay,v).rgb,textureCube(uDark,v).rgb,uNight); gl_FragColor=vec4(c,1.);${CS}}` }));
  painter.frustumCulled = false; sky.frustumCulled = false; sky.renderOrder = -1; group.add(sky);

  // the sea: slow waves, tiny lights that drift in the water, and the glow of the islands above
  const pools = [{ c: layout.hub.centre, r: layout.hub.r }, ...layout.plots.map((p) => ({ c: p.centre, r: p.r }))];
  const sea = new THREE.Mesh(new THREE.CircleGeometry(1500, 64).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({ defines: { POOLS: pools.length }, uniforms: { ...U, uPool: { value: pools.map((p) => V3(p.c.x, p.c.z, p.r)) } }, vertexShader: 'varying vec3 w; void main(){ vec4 p=modelMatrix*vec4(position,1.); w=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }',
    fragmentShader: `varying vec3 w; ${COMMON} uniform vec3 uPool[POOLS]; void main(){ vec3 V=cameraPosition-w; float d=length(V); V/=d; float far=smoothstep(60.,420.,d); vec2 p=w.xz; float t=uT;
      vec3 q1=vec3(p*.075+vec2(t*.05,t*.03),t*.07), q2=vec3(p*.23-vec2(t*.09,-t*.05),t*.12); vec4 s1=texture(uNoise,q1/16.), s2=texture(uNoise,q2/16.); float h=s1.g*1.2+s2.g*.45; vec2 sl=(s1.ba-.5)*2.6+(s2.ba-.5)*1.2;
      vec3 n=normalize(vec3(-sl.x,1.,-sl.y)); n=normalize(mix(n,vec3(0.,1.,0.),far*.8)); float fr=.03+.97*pow(1.-clamp(dot(n,V),0.,1.),5.); vec3 R=reflect(-V,n);
      vec3 day=vec3(0.), nt=vec3(0.); if(uNight<1.){ day=mix(vec3(.10,.28,.62),vec3(.25,.62,.80),smoothstep(.7,1.1,h)); day=mix(day,mix(vec3(.95,.74,.88),vec3(.45,.55,.93),smoothstep(0.,.5,R.y)),fr*.85); day+=vec3(1.,.9,.85)*pow(max(dot(R,normalize(vec3(-.46,.5,.58))),0.),180.)*1.2; }
      if(uNight>0.){ nt=mix(vec3(.004,.02,.09),vec3(.01,.07,.20),smoothstep(.6,1.1,h)); nt+=mix(vec3(.22,.20,.62),vec3(.05,.10,.34),smoothstep(0.,.4,R.y))*fr*.8;
      float big=n3(vec3(p*.021,t*.012)); vec3 hue=shine(big*2.4+.05); float w1=n3(vec3(p*.10+vec2(big*3.,t*.05),t*.06)); float line=pow(clamp(1.-abs(w1*2.-1.),0.,1.),9.); float line2=pow(1.-abs(n3(vec3(p*.27+w1*2.,t*.09))*2.-1.),10.); float patches=smoothstep(.36,.66,n3(vec3(p*.033+5.,t*.02)));
      nt+=hue*(line*.8+line2*.45)*patches*(1.-far*.75); vec2 g=p*1.1+n.xz*2.; vec2 id=floor(g); float s=h31(vec3(id,2.)); nt+=shine(s*7.)*step(.93,s)*smoothstep(.34,.0,length(fract(g)-.5))*(.5+.5*sin(t*2.+s*90.))*2.6*smoothstep(110.,25.,d);
      for(int i=0;i<POOLS;i++){ float k=length(p-uPool[i].xy)/uPool[i].z; float ring=pow(.5+.5*sin(k*13.-t*1.4+w1*5.),6.)*smoothstep(3.,.8,k); nt+=shine(float(i)*.37+.33)*(exp(-k*k*.9)*(.16+.5*line2+.35*smoothstep(.8,1.2,h))+ring*.16); } }
      vec3 c=mix(day,nt,uNight); c=mix(pow(max(c,0.),vec3(mix(2.2,1.25,uNight))),uFog,smoothstep(150.,820.,d)); gl_FragColor=vec4(c,1.);${CS}}` })); sea.position.y = SEA; group.add(sea);

  // soft clouds: many overlapping puffs that always face the camera
  const pc = document.createElement('canvas'); pc.width = pc.height = 256; { const x = pc.getContext('2d'), rr = rng(5); for (let i = 0; i < 150; i++) { const a = rr() * T2, d = rr() ** 0.8 * 78, r = 16 + rr() * 34, X = 128 + Math.cos(a) * d, Y = 128 + Math.sin(a) * d * 0.85, g = x.createRadialGradient(X, Y, 0, X, Y, r), al = 0.16 * (1 - d / 120); g.addColorStop(0, `rgba(255,255,255,${al})`); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 256, 256); } }
  const puffs = []; const cluster = (x, y, z, w, h, n, s) => { for (let i = 0; i < n; i++) { const u = rand() * 2 - 1; puffs.push([x + u * w, y + rand() * h * (1 - u * u), z + (rand() - 0.5) * w * 0.7, s * (0.6 + rand() * 0.8), rand()]); } };
  for (let i = 0; i < 8; i++) { const a = i * 0.79 + 0.4, d = 95 + ((i * 41) % 100); cluster(Math.cos(a) * d, i % 3 === 2 ? 46 : -24 - (i % 3) * 5, -Math.sin(a) * d, 17 + (i % 3) * 6, 6, 5, 20); }
  for (let i = 0; i < 14; i++) { const a = i * 0.45, d = 430 + (i % 3) * 60; cluster(Math.cos(a) * d, -34, -Math.sin(a) * d, 60, 40 + (i % 4) * 22, 2, 120); }
  const cg = new THREE.InstancedBufferGeometry(); cg.index = new THREE.PlaneGeometry(1, 1).index; cg.setAttribute('position', new THREE.PlaneGeometry(1, 1).attributes.position); cg.setAttribute('uv', new THREE.PlaneGeometry(1, 1).attributes.uv); cg.setAttribute('at', new THREE.InstancedBufferAttribute(new Float32Array(puffs.flatMap((p) => p.slice(0, 3))), 3)); cg.setAttribute('k', new THREE.InstancedBufferAttribute(new Float32Array(puffs.flatMap((p) => p.slice(3))), 2)); cg.instanceCount = puffs.length;
  const clouds = new THREE.Mesh(cg, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { ...U, uMap: { value: new THREE.CanvasTexture(pc) } }, vertexShader: `attribute vec3 at; attribute vec2 k; uniform float uT; varying vec2 v; varying float vD,vK; void main(){ v=uv; vK=k.y; vec3 c=at; c.x+=sin(uT*.02+k.y*6.)*6.; vec4 m=viewMatrix*vec4(c,1.); float a=k.y*6.28; vec2 q=mat2(cos(a),-sin(a),sin(a),cos(a))*position.xy; m.xy+=q*k.x*vec2(1.25,.9); vD=-m.z; gl_Position=projectionMatrix*m; }`,
    fragmentShader: `varying vec2 v; varying float vD,vK; uniform sampler2D uMap; ${COMMON} void main(){ float ang=vK*6.28; vec2 q=v-.5; float up=dot(q,vec2(sin(ang),cos(ang)))+.5; float a=texture2D(uMap,v).a; float s=smoothstep(.1,.85,up*.75+a*.25); vec3 c=mix(vec3(.56,.57,.90),vec3(1.,.95,.975),s); c=mix(c, mix(vec3(.03,.05,.18),vec3(.20,.22,.60),s), uNight); c=mix(pow(max(c,0.),vec3(2.2)),uFog,smoothstep(130.,900.,vD)); gl_FragColor=vec4(c,a*.85*smoothstep(4.,34.,vD));${CS}}` })); clouds.frustumCulled = false; clouds.renderOrder = 3; group.add(clouds);

  const water = new THREE.ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false, side: THREE.DoubleSide, vertexShader: 'varying vec2 v; varying vec3 w; void main(){ v=uv; w=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: `varying vec2 v; varying vec3 w; ${COMMON} void main(){ float y=v.x; float f=fbm(vec3(v.y*11.,y*7.-uT*1.15,1.)), g=fbm(vec3(v.y*34.,y*12.-uT*1.9,5.)); float s=smoothstep(.25,.8,f*.6+g*.5); vec3 c=mix(vec3(.55,.68,.92),vec3(1.),s); c=mix(c,mix(vec3(.02,.16,.55),vec3(.25,.85,1.),s),uNight);
      float edge=smoothstep(0.,.3,v.y-.12*fbm(vec3(y*9.-uT,2.,2.)))*smoothstep(1.,.7,v.y+.12*fbm(vec3(y*9.-uT,7.,2.))); float a=edge*mix(.85,smoothstep(.3,.8,f*.55+g*.55),smoothstep(.2,.7,y))*(1.-smoothstep(.8,1.,y)); gl_FragColor=vec4(pow(max(c,0.),vec3(2.2))*mix(1.,2.4,uNight),a);${CS}}` });
  function waterfall(target, r, seed, a, w, len) {
    const R = rimAt(r, a, seed), ox = Math.cos(a), oz = -Math.sin(a), pos = [], uv = [], idx = [], line = [[-5.5, 0.08], [-1.5, 0.08], [0.2, -0.1], [1.2, -0.9], [1.9, -3], [2.4, -len * 0.3], [2.7, -len * 0.65], [2.9, -len]].map(([d, y]) => V3(d, y, 0)), cv = new THREE.CatmullRomCurve3(line), N = 30;
    for (let i = 0; i <= N; i++) { const p = cv.getPoint(i / N); for (let j = 0; j <= 4; j++) { const s = j / 2 - 1, W = w * (0.8 + (i / N) * 0.7), b = (1 - s * s) * 0.25; pos.push(ox * (R + p.x + b) - oz * W * s, p.y, oz * (R + p.x + b) + ox * W * s); uv.push(i / N, j / 4); if (i < N && j < 4) { const q = i * 5 + j; idx.push(q, q + 1, q + 5, q + 1, q + 6, q + 5); } } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); const m = new THREE.Mesh(g, water); m.renderOrder = 1; target.add(m);
  }

  // things that are repeated: trees, blades of grass, vines and crystals
  const treeAt = [[], [], [], []], loose = [], lawns = [], shrooms = [], vineLeaf = [], cable = new Kit(), gems = new Kit(), M = new THREE.Matrix4(), q = new THREE.Quaternion(), UP = V3(0, 1, 0), at = (o, x, y, z) => V3(x, y, z).applyAxisAngle(UP, o.yaw ?? 0).add(o.c);
  const trunks = [], addTree = (o, x, z, s, kind) => { const p = at(o, x, 0, z); trunks.push(p); treeAt[kind].push(new THREE.Matrix4().compose(p, q.setFromAxisAngle(UP, rand() * 6), V3(s, s * (0.9 + rand() * 0.3), s))); };
  function crystal(o, x, z, s) { const c = ['#2f7bff', '#9a4dff', '#20d8a0', '#ff4fb8'][Math.floor(rand() * 4)]; for (let i = 0; i < 5; i++) { const a = i * 1.35 + rand(), t = i ? 0.35 + rand() * 0.3 : 0.06, h = s * (i ? 0.8 + rand() * 0.7 : 2), w = s * (i ? 0.16 : 0.26), p = at(o, x + Math.cos(a) * (i ? s * 0.35 : 0), h * 0.42, z + Math.sin(a) * (i ? s * 0.35 : 0)), r = [Math.sin(a) * t, 0, -Math.cos(a) * t]; gems.add(new THREE.CylinderGeometry(w * 0.92, w, h, 6), c, { p: p.toArray(), r, mat: 'glow', flat: true }); const tip = V3(0, h / 2 + w * 0.75, 0).applyEuler(new THREE.Euler(...r)).add(p); gems.add(new THREE.ConeGeometry(w * 0.92, w * 1.5, 6), c, { p: tip.toArray(), r, mat: 'glow', flat: true }); } }
  function grass(o, r, seed, n, skip) { const blades = r > 10 ? [] : loose; if (r > 10) lawns.push({ c: o.c, blades }); for (let i = 0; i < n; i++) { const a = rand() * T2, d = Math.sqrt(rand()) * 0.95, R = rimAt(r, a, seed) * d, x = Math.cos(a) * R, z = -Math.sin(a) * R; if (skip?.(x, z)) continue; const p = at(o, x, d > 0.9 ? -0.12 : -0.02, z), s = 0.5 + rand() * 0.9 * (0.4 + noise(x * 0.3 + seed, 1, z * 0.3)); blades.push(new THREE.Matrix4().compose(p, q.setFromEuler(new THREE.Euler((rand() - 0.5) * 0.7, rand() * 6, (rand() - 0.5) * 0.7)), V3(s, s, s))); } }
  function glowers(o, r, seed, n, skip) { for (let i = 0; i < n; i++) { const a = rand() * T2, R = rimAt(r, a, seed) * (0.35 + rand() * 0.57), x = Math.cos(a) * R, z = -Math.sin(a) * R; if (skip?.(x, z)) continue; const hue = Math.floor(rand() * 4); for (let j = 0; j < 4; j++) { const b = j * 1.9 + rand(), e = j ? 0.35 + rand() * 0.5 : 0, s = (j ? 0.35 : 0.8) + rand() * 0.5; shrooms.push([new THREE.Matrix4().compose(at(o, x + Math.cos(b) * e, -0.06, z + Math.sin(b) * e), q.setFromEuler(new THREE.Euler((rand() - 0.5) * 0.35, rand() * 6, (rand() - 0.5) * 0.35)), V3(s, s * (0.8 + rand() * 0.7), s)), hue]); } } }
  function vines(o, r, seed, n, len) { for (let i = 0; i < n; i++) { const a = rand() * T2, R = rimAt(r, a, seed) * 0.985, L = len * (0.3 + rand()), x = Math.cos(a) * R, z = -Math.sin(a) * R, e = 1.02 + rand() * 0.05, w = rand() * 0.8 - 0.4; const pts = [at(o, x * 0.95, -0.05, z * 0.95), at(o, x * e, -0.8, z * e), at(o, x * e + w * 0.4, -L * 0.5, z * e), at(o, x * e + w, -L, z * e)]; cable.add(taperTube(pts, 0.05, 0.012, 9, 4), '#4d7f78'); const cv = new THREE.CatmullRomCurve3(pts), m = Math.round(L * 4); for (let j = 2; j < m; j++) { const p = cv.getPoint(j / m), s = 0.22 + rand() * 0.26; vineLeaf.push(new THREE.Matrix4().compose(p, q.setFromEuler(new THREE.Euler(rand() * 6, rand() * 6, rand() * 6)), V3(s, s, s))); } if (i % 3 === 0) gems.ball(0.1, i % 2 ? '#2f8bff' : '#a45cff', pts[3].x, pts[3].y, pts[3].z, { mat: 'glow', seg: 8, s: [1, 1.7, 1] }); } }

  // the middle island
  const H = layout.hub, hub = new THREE.Group(); hub.position.copy(H.centre); hub.add(rock(rockGeometry(H.r, H.depth, 2.4)), bigTree(rand)); waterfall(hub, H.r, 2.4, -1.15, 1.9, H.centre.y - SEA); waterfall(hub, H.r, 2.4, 2.4, 1.3, H.centre.y - SEA); group.add(hub);
  const ho = { c: H.centre }; grass(ho, H.r, 2.4, 3000); glowers(ho, H.r, 2.4, 22); vines(ho, H.r, 2.4, 26, 12); for (let i = 0; i < 9; i++) { const a = i * 0.72 + 0.4, d = 10.5 + (i % 3) * 1.4; if (i % 3 === 2) crystal(ho, Math.cos(a) * d, Math.sin(a) * d, 1.1); else addTree(ho, Math.cos(a) * d, Math.sin(a) * d, 0.8 + rand() * 0.5, i % 4); }
  solids.push({ c: H.centre, r: H.r, depth: H.depth }); for (let y = 1; y < 12; y += 2.5) spheres.push({ p: H.centre.clone().add(V3(0, y, 0)), r: 1.9 }); spheres.push({ p: H.centre.clone().add(V3(0, 13, 0)), r: 8 });

  await breathe();
  for (const [i, p] of layout.plots.entries()) {
    await breathe(); const seed = i * 1.7 + 0.6, o = { c: p.centre, yaw: p.yaw }, g = new THREE.Group(); g.position.copy(p.centre); g.rotation.y = p.yaw; g.add(rock(rockGeometry(p.r, p.depth, seed))); const spots = [];
    for (let j = 0; j < 80 && spots.length < 8; j++) { const a = rand() * T2, d = (0.55 + rand() * 0.34) * p.r, x = Math.cos(a) * d, z = Math.sin(a) * d; if ((Math.abs(x) > 7.4 || z < -9) && spots.every(([k, w]) => Math.hypot(k - x, w - z) > 2.6)) { spots.push([x, z]); if (spots.length % 3 === 0) crystal(o, x, z, 0.7 + rand() * 0.5); else addTree(o, x, z, 0.8 + rand() * 0.6, (i + spots.length) % 4); } }
    const busy = (x, z) => (Math.abs(x) < 6.6 && z < 2 && z > -8.2) || Math.hypot(x, z - 8.2) < 3.6; grass(o, p.r, seed, 2100, busy); glowers(o, p.r, seed, 20, busy); vines(o, p.r, seed, 20, 9);
    const k = new Kit(); k.cyl(3.4, 3.5, 0.18, '#11141d', 0, 0, 8.2, { seg: 64, mat: 'metal' }); k.torus(3.05, 0.045, p.color ?? '#2f6bff', 0, 0.2, 8.2, { r: [Math.PI / 2, 0, 0], seg: 72, mat: 'glow' }); k.torus(1.5, 0.025, '#7fa6ff', 0, 0.2, 8.2, { r: [Math.PI / 2, 0, 0], seg: 48, mat: 'glow' }); for (let j = 0; j < 12; j++) { const a = j * 0.5236; k.box(0.05, 0.03, 0.8, '#7fa6ff', Math.cos(a) * 2.3, 0.18, 8.2 + Math.sin(a) * 2.3, { r: [0, -a + Math.PI / 2, 0], mat: 'glow', round: 0 }); }
    k.box(1.8, 0.06, 3.2, '#1b1f2b', 0, 0.02, 3.5); g.add(k.build()); if (i % 3 !== 1) waterfall(g, p.r, seed, i % 2 ? -0.35 : 3.5, 1.3, p.centre.y - SEA); group.add(g); solids.push({ c: p.centre, r: p.r, depth: p.depth });
  }
  await breathe();

  // cables with signals running along them
  const strands = [];
  layout.plots.forEach((p, i) => { for (const s of [-1, 0, 1]) { const side = V3(-p.out.z, 0, p.out.x), a = H.centre.clone().addScaledVector(p.out, H.r * 0.86).addScaledVector(side, s * 1.2).add(V3(0, -2.2, 0)), b = p.centre.clone().addScaledVector(p.out, -p.r * 0.86).addScaledVector(side, -s * 1.2).add(V3(0, -2.2, 0)), c1 = a.clone().lerp(b, 0.33).add(V3(0, -6 - (i % 3) - s, 0)).addScaledVector(side, -s * 1.7), c2 = a.clone().lerp(b, 0.7).add(V3(0, -6 + s, 0)).addScaledVector(side, s * 1.7); strands.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([a, c1, c2, b]), 70, 0.1 + (s ? 0 : 0.06), 7)); } });
  group.add(new THREE.Mesh(mergeGeometries(strands), new THREE.ShaderMaterial({ uniforms: U, vertexShader: 'varying vec2 v; varying vec3 n; varying float d; void main(){ v=uv; n=normalize(mat3(modelMatrix)*normal); vec4 m=modelViewMatrix*vec4(position,1.); d=-m.z; gl_Position=projectionMatrix*m; }', fragmentShader: `varying vec2 v; varying vec3 n; varying float d; ${COMMON} void main(){ float g=pow(fract(v.x*2.-uT*.28),18.); vec3 c=vec3(.012,.015,.026)*(1.+3.*max(0.,n.y))*(.7+.5*step(.12,fract(v.x*60.))); c=mix(c,uFog,smoothstep(95.,430.,d)*.8); c+=mix(vec3(.12,.32,1.1),shine(v.x*1.3)*3.,uNight)*g*1.6; gl_FragColor=vec4(c,1.);${CS}}` })));

  // smaller rocks, all around
  const bits = [], blocked = (v, r) => solids.some((s) => Math.hypot(v.x - s.c.x, v.z - s.c.z) < s.r + r + 7) || (Math.abs(v.x) < 17 + r && v.z > 10 && v.z < 92 && v.y > -11 && v.y < 26);
  for (let i = 0, n = 0; i < 400 && n < 32; i++) { const a = rand() * T2, d = 28 + rand() * (layout.far - 18), r = 1.6 + rand() ** 2 * 6, v = V3(Math.cos(a) * d, -24 + rand() * 52, -Math.sin(a) * d); if (blocked(v, r)) continue; n++; const seed = rand() * 6, depth = r * (1.8 + rand() * 1.4), o = { c: v }; bits.push(rockGeometry(r, depth, seed, 0.32).translate(v.x, v.y, v.z)); solids.push({ c: v, r, depth }); grass(o, r, seed, Math.round(r * r * 11)); vines(o, r, seed, 3 + Math.round(r), r * 1.5); if (r > 2.2) { addTree(o, r * 0.2, 0, 0.7 + r * 0.09, n % 4); if (n % 2) crystal(o, -r * 0.45, r * 0.3, 0.7); } else crystal(o, 0, 0, 0.55); }
  group.add(rock(mergeGeometries(bits)));

  await breathe();
  // stone arches to fly through
  [[0.5, 0.52, 14], [2.0, 0.55, 12], [2.75, 1.45, 17], [-0.2, 1.42, 16]].forEach(([a, k, R], n) => {
    const c = V3(Math.cos(a) * layout.R * k, [2, 6, -4, 5][n], -Math.sin(a) * layout.R * k); if (n < 2 && layout.plots.some((p) => p.centre.distanceTo(c) < 34)) return;
    const pts = []; for (let i = 0; i <= 12; i++) { const t = -0.35 + (i / 12) * (Math.PI + 0.7); pts.push(V3(Math.cos(t) * R, Math.sin(t) * R * 0.85, Math.sin(i * 1.3) * 0.9)); }
    const curve = new THREE.CatmullRomCurve3(pts), S = 90, B = 28, g = new THREE.TubeGeometry(curve, S, 1, B), P = g.attributes.position, col = [], cc = new THREE.Color(), N0 = g.attributes.normal, nn = V3(), cp = V3();
    for (let i = 0; i <= S; i++) { curve.getPointAt(i / S, cp); const end = Math.min(1, 0.12 + Math.sin((i / S) * Math.PI) * 6); for (let j = 0; j <= B; j++) { const e = i * (B + 1) + j; nn.fromBufferAttribute(N0, e); const x = cp.x + nn.x * 2, y = cp.y + nn.y * 2, z = cp.z + nn.z * 2, big = noise(x * 0.22 + n * 9, y * 0.22, z * 0.22), rr = (1.35 + big * 1.6 + ridge(x * 0.4, y * 0.25, z * 0.4) * 0.7 + (noise(x, y * 0.8, z) - 0.5) * 0.5) * end; P.setXYZ(e, cp.x + nn.x * rr, cp.y + nn.y * rr, cp.z + nn.z * rr); cc.copy(ROCK[0]).lerp(ROCK[1], big).lerp(GRASS[0], THREE.MathUtils.smoothstep(nn.y, 0.45, 0.8)); col.push(cc.r, cc.g, cc.b); } }
    g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.computeVertexNormals(); const arch = rock(g); arch.position.copy(c); arch.rotation.y = a - Math.PI / 2; group.add(arch); arch.updateMatrixWorld();
    for (let i = 3; i < 11; i++) { const w = pts[i].clone().add(V3(0, -1.5, 0)).applyMatrix4(arch.matrixWorld), L = 2 + rand() * 5, end = w.clone().add(V3(0, -L, 0)); cable.add(taperTube([w, w.clone().lerp(end, 0.5).add(V3(0.15, 0, 0)), end], 0.05, 0.012, 8, 4), '#4d7f78'); for (let j = 1; j < L * 4; j++) { const s = 0.2 + rand() * 0.25; vineLeaf.push(new THREE.Matrix4().compose(w.clone().lerp(end, j / (L * 4)), q.setFromEuler(new THREE.Euler(rand() * 6, rand() * 6, rand() * 6)), V3(s, s, s))); } } for (let i = 0; i <= 16; i++) spheres.push({ p: curve.getPoint(i / 16).applyMatrix4(arch.matrixWorld), r: 2.6 });
  });
  const giants = []; for (let i = 0; i < 13; i++) { const a = -0.5 + i * 0.36, d = layout.far + 130 + (i % 3) * 80, r = 22 + (i % 4) * 8; giants.push(rockGeometry(r, r * 2.7, i + 0.3, 0.6).translate(Math.cos(a) * d, 4 + ((i * 7) % 5) * 13, -Math.sin(a) * d)); } group.add(new THREE.Mesh(mergeGeometries(giants), rockMat));

  await breathe();
  // one draw call for all trees of a kind, all grass, all vine leaves
  const many = (g, m, list, cast) => { const im = new THREE.InstancedMesh(g, m, list.length); list.forEach((x, i) => im.setMatrixAt(i, x)); im.castShadow = cast; im.receiveShadow = true; im.frustumCulled = false; group.add(im); return im; };
  treeAt.forEach((list, i) => { const t = tree(i, rand); many(t.wood, barkMat, list, true); many(t.leaf, leafMat, list, true); });
  const blade = new THREE.BufferGeometry(); blade.setAttribute('position', new THREE.Float32BufferAttribute([-0.05, 0, 0, 0.05, 0, 0, 0.035, 0.35, 0.03, -0.05, 0, 0, 0.035, 0.35, 0.03, -0.035, 0.35, 0.03, -0.035, 0.35, 0.03, 0.035, 0.35, 0.03, 0.02, 0.72, 0.13], 3)); blade.setAttribute('normal', new THREE.Float32BufferAttribute(Array.from({ length: 9 }, () => [0, 1, 0]).flat(), 3)); { const lo = C('#1f6f62'), mid = C('#3fae92'), hi = C('#8fe8ff'); blade.setAttribute('color', new THREE.Float32BufferAttribute([lo, lo, mid, lo, mid, mid, mid, mid, hi].flatMap((k) => [k.r, k.g, k.b]), 3)); } many(blade, leafMat, loose, false); for (const l of lawns) { l.mesh = many(blade, leafMat, l.blades, false); l.mesh.frustumCulled = true; }
  const leaf = new THREE.BufferGeometry(); leaf.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0, 0.45, 0.42, 0.1, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0.45, -0.42, 0.1], 3)); leaf.setAttribute('normal', new THREE.Float32BufferAttribute(Array.from({ length: 6 }, () => [0, 0.5, 0.87]).flat(), 3)); { const a = C('#23806c'), b = C('#6fe0b8'); leaf.setAttribute('color', new THREE.Float32BufferAttribute([a, b, b, a, b, b].flatMap((k) => [k.r, k.g, k.b]), 3)); } many(leaf, leafMat, vineLeaf, false);
  const cap = [new THREE.LatheGeometry([[0, 0.62], [0.16, 0.6], [0.3, 0.5], [0.36, 0.36], [0.3, 0.34], [0.04, 0.4]].map(([a, b]) => new THREE.Vector2(a, b)), 9), taperTube([[0, 0, 0], [0.04, 0.2, 0], [0, 0.42, 0]], 0.05, 0.035, 4, 4)], tints = ['#1f7dff', '#17e0a0', '#8a3dff', '#ff3fae'].map(C);
  const shroom = new THREE.InstancedMesh(mergeGeometries([tone(cap[0], '#ffffff'), tone(cap[1], '#6f7fb0')]), detail(new THREE.MeshLambertMaterial({ vertexColors: true }), { key: 'shroom', paint: 'float up=smoothstep(.2,1.,wn.y); totalEmissiveRadiance+=vColor.rgb*mix(.15,1.5,uNight)*(.45+.9*(1.-up))*(.8+.2*sin(uTime*1.2+p.x+p.z));' }), shrooms.length); shrooms.forEach(([m, h], i) => { shroom.setMatrixAt(i, m); shroom.setColorAt(i, tints[h]); }); shroom.frustumCulled = false; group.add(shroom);
  group.add(cable.build(), gems.build());

  // glowing jellyfish that swim through the air
  const bell = new THREE.SphereGeometry(1, 18, 9, 0, T2, 0, 1.75), arm = []; for (let i = 0; i < 9; i++) { const a = i * 0.698, r = i % 2 ? 0.75 : 0.35, w = i % 2 ? 0.07 : 0.16, g = new THREE.PlaneGeometry(w * 2, 3.4 + (i % 3) * 0.9, 1, 10); g.translate(0, -(3.4 + (i % 3) * 0.9) / 2, 0); g.rotateY(a); g.translate(Math.cos(a) * r, -0.1, Math.sin(a) * r); arm.push(g); }
  const jg = new THREE.InstancedBufferGeometry(), jm = mergeGeometries([bell, ...arm]); jg.index = jm.index; jg.setAttribute('position', jm.attributes.position); jg.setAttribute('normal', jm.attributes.normal); const JN = 22, jat = new Float32Array(JN * 4);
  for (let i = 0; i < JN; i++) { const a = i * 2.4, d = i < 6 ? 26 + i * 5 : 45 + rand() * (layout.far - 45); jat.set([Math.cos(a) * d, i < 6 ? 13 + i * 2.5 : -8 + rand() * 46, -Math.sin(a) * d, rand()], i * 4); } jg.setAttribute('at', new THREE.InstancedBufferAttribute(jat, 4)); jg.instanceCount = JN;
  const jelly = new THREE.Mesh(jg, new THREE.ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, vertexShader: 'attribute vec4 at; uniform float uT; varying vec3 vN,vV; varying float vY,vS; void main(){ float t=uT*(1.1+at.w*.6)+at.w*40.; vec3 p=position; float b=sin(t); float edge=smoothstep(1.,-.2,p.y); p.xz*=1.+b*.16*edge; p.y*=p.y>0.?1.-b*.1:1.; float l=max(0.,-p.y); p.x+=sin(t*.8-l*1.3+at.w*9.)*l*.16; p.z+=cos(t*.7-l*1.1)*l*.16; vec3 q=p*(1.3+at.w*1.9); q+=at.xyz+vec3(sin(uT*.13+at.w*20.)*7.,sin(uT*.31+at.w*30.)*2.5+b*.35,cos(uT*.11+at.w*12.)*7.); vY=position.y; vS=at.w; vN=normal; vV=cameraPosition-q; gl_Position=projectionMatrix*viewMatrix*vec4(q,1.); }',
    fragmentShader: `varying vec3 vN,vV; varying float vY,vS; ${COMMON} void main(){ float f=pow(max(0.,1.-abs(dot(normalize(vN),normalize(vV)))),2.); vec3 c=shine(vS*5.3); float a=vY>-.25?.16+f*.95:.42*smoothstep(-4.6,-.2,vY); gl_FragColor=vec4(mix(c,vec3(1.),f*.35)*a*mix(.45,1.7,uNight),1.);${CS}}` })); jelly.frustumCulled = false; jelly.renderOrder = 4; group.add(jelly);

  // a magic circle and a pillar of light where the dragon lands
  const spell = [], disc = new THREE.PlaneGeometry(8.4, 8.4).rotateX(-Math.PI / 2), pillar = new THREE.CylinderGeometry(2.7, 2.9, 15, 32, 1, true); layout.plots.forEach((p, i) => { for (const [g, y, kind] of [[disc, 0.24, 0], [pillar, 7.6, 1]]) { const q = g.index ? g.toNonIndexed() : g.clone(), c = p.at(0, y, 8.2); q.translate(c.x, c.y, c.z); const n = q.attributes.position.count, k = new Float32Array(n * 2); for (let j = 0; j < n; j++) k.set([kind, i], j * 2); q.setAttribute('k', new THREE.BufferAttribute(k, 2)); spell.push(q); } });
  const magic = new THREE.Mesh(mergeGeometries(spell), new THREE.ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, vertexShader: 'attribute vec2 k; varying vec2 v,vK; varying float vFar; void main(){ v=uv; vK=k; float d=length(cameraPosition.xz-position.xz); vFar=mix(mix(.4,1.,smoothstep(12.,34.,d)),smoothstep(16.,42.,d),k.x); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: `varying vec2 v,vK; varying float vFar; ${COMMON} float ln(float d,float w){ return 1.-smoothstep(w*.4,w,abs(d)); } float star(vec2 p,float n,float R){ float a=atan(p.y,p.x), s=6.28318/n; a=mod(a+s*.5,s)-s*.5; return length(p)*cos(a)-R; }
      void main(){ vec3 c=shine(vK.y*.29+.68); float a; if(vK.x>.5){ a=pow(clamp(1.-v.y,0.,1.),2.2)*(.16+.22*n3(vec3(v.x*30.,v.y*3.-uT*.9,vK.y))); }
      else { vec2 p=(v-.5)*2.; float r=length(p), an=atan(p.y,p.x), t=uT*.35; vec2 q=mat2(cos(t),-sin(t),sin(t),cos(t))*p, o=mat2(cos(-t*.7),-sin(-t*.7),sin(-t*.7),cos(-t*.7))*p; a=ln(r-.93,.022)+ln(r-.80,.012)+ln(star(q,3.,.40),.02)*step(r,.8)+ln(star(-q,3.,.40),.02)*step(r,.8)+ln(r-.40,.014)+ln(star(o,5.,.2),.016)*step(r,.4);
        float ru=an/6.28318*22.+t*2.; vec2 g=vec2(fract(ru),(r-.80)/.13); if(g.y>0.&&g.y<1.){ float id=floor(ru); a+=step(.45,h31(vec3(id,floor(g.y*4.),floor(g.x*3.))))*step(.15,g.x)*step(g.x,.85); } a+=exp(-r*r*5.)*.25; a*=smoothstep(1.,.95,r)*(.8+.2*sin(uT*2.)); }
      gl_FragColor=vec4(c*a*vFar*mix(.6,1.9,uNight),1.);${CS}}` })); magic.renderOrder = 4; magic.frustumCulled = false; group.add(magic);

  // shooting stars
  const comet = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShaderMaterial({ uniforms: { ...U, uA: { value: V3(0, 1, -1) }, uB: { value: V3(1, 1, -1) }, uK: { value: 0 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, vertexShader: 'uniform vec3 uA,uB; uniform float uK; varying vec2 v; void main(){ v=uv; vec3 d=mix(uA,uB,uK-(1.-uv.x)*.28); vec3 s=normalize(cross(uB-uA,d)); vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(d*50.+s*(uv.y-.5)*.55*uv.x,1.); gl_Position=p.xyww; }', fragmentShader: `varying vec2 v; uniform float uK; ${COMMON} void main(){ float a=pow(clamp(v.x,0.,1.),3.)*smoothstep(.5,.0,abs(v.y-.5))*smoothstep(0.,.2,uK)*smoothstep(1.28,.9,uK)*uNight; gl_FragColor=vec4(mix(vec3(1.,.4,.85),vec3(.8,.95,1.),v.x)*a*3.,1.); }` })); comet.frustumCulled = false; group.add(comet); let cometT = 2;

  // floating specks, always around the player
  const N = 380, pp = new Float32Array(N * 3), ps = new Float32Array(N); for (let i = 0; i < N; i++) { pp.set([rand() * 70, rand() * 40, rand() * 70], i * 3); ps[i] = rand(); }
  const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(pp, 3)); pg.setAttribute('s', new THREE.BufferAttribute(ps, 1));
  const seedMat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { ...U, uPx: { value: 1 }, uC: { value: V3(0, 0, 0) } }, vertexShader: 'attribute float s; uniform float uT,uPx; uniform vec3 uC; varying float v; void main(){ vec3 b=vec3(70.,40.,70.); vec3 p=position+vec3(sin(uT*.4+s*30.)*2.,-uT*(.3+s*.4),cos(uT*.3+s*20.)*2.); p=mod(p-uC,b)-b*.5+uC; v=s; vec4 m=viewMatrix*vec4(p,1.); gl_PointSize=min(14.,uPx*(70.+90.*s)/-m.z); gl_Position=projectionMatrix*m; }',
    fragmentShader: `varying float v; ${COMMON} void main(){ float l=length(gl_PointCoord-.5); if(l>.5) discard; vec3 c=mix(vec3(1.,.93,.97), shine(v*3.)*3., uNight); gl_FragColor=vec4(c,smoothstep(.5,.05,l)*mix(.6,1.,uNight));${CS}}` });
  const seeds = new THREE.Points(pg, seedMat); seeds.frustumCulled = false; group.add(seeds);

  return { group, sky, painter, trunks, solids, spheres, uFog, seedMat, clouds, update(t, eye, dt = 0) { const cu = comet.material.uniforms; cu.uK.value += dt * 1.1; if ((cometT -= dt) < 0) { cometT = 2.5 + rand() * 4; const a = rand() * T2, y = 0.45 + rand() * 0.5; cu.uA.value.set(Math.cos(a), y, Math.sin(a)); cu.uB.value.set(Math.cos(a + 0.7), y - 0.32, Math.sin(a + 0.7)); cu.uK.value = 0; } for (const l of lawns) l.mesh.visible = l.c.distanceTo(eye) < 105; seedMat.uniforms.uC.value.copy(eye); } };
}

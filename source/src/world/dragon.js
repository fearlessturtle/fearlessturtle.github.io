// The creature you fly with: a black mechanical dragon with pastel wings.
// The whole body bends in the vertex shader, so it is only a few draw calls.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { Kit, night, taperTube } from './kit.js';

const BLACK = '#0c0f17', DARK = '#1a1f2d', STEEL = '#8d9ac0', BLUE = '#3f7dff';
const radius = (z) => { // along the body, from the tail (-9) to the head (4.4)
  const k = [[-9, 0.03], [-6.5, 0.12], [-4, 0.25], [-2, 0.46], [-0.4, 0.62], [0.9, 0.68], [2, 0.42], [3, 0.27], [4.2, 0.25]];
  for (let i = 1; i < k.length; i++) if (z <= k[i][0]) { const t = (z - k[i - 1][0]) / (k[i][0] - k[i - 1][0]), s = t * t * (3 - 2 * t); return k[i - 1][1] + (k[i][1] - k[i - 1][1]) * s; } return 0.24;
};
const spineY = (z) => (z > 1 ? 0.13 * (z - 1) ** 1.7 : z < -3 ? -0.012 * (z + 3) ** 2 : 0);

function wingPoints(s) {
  const v = (x, y, z) => new THREE.Vector3(x * s, y, z), shoulder = v(0.45, 0.32, 1.15), elbow = v(2.1, 0.75, 1.95), wrist = v(3.7, 0.95, 2.2);
  return { shoulder, elbow, wrist, tips: [v(8.3, 0.15, 0.5), v(7.3, 0, -2), v(5.6, -0.05, -3.3), v(3.7, 0, -3.5), v(1.9, 0.05, -2.9), v(0.35, 0.1, -1.7)] };
}
function membrane(s) {
  const { shoulder, elbow, wrist, tips } = wingPoints(s), pos = [], uv = [], col = [], idx = [], c = new THREE.Color(), pal = ['#6f9cff', '#7fb0ff', '#a08cff', '#b89cff', '#8ca4ff', '#6fb4ff', '#6f9cff'].map((x) => new THREE.Color(x)), p = new THREE.Vector3(), a = new THREE.Vector3();
  const R = 12, T = 10; const edges = [...tips, shoulder, elbow];
  for (let f = 0; f < edges.length - 1; f++) { const base = pos.length / 3; for (let i = 0; i <= R; i++) for (let j = 0; j <= T; j++) {
    const r = i / R, t = j / T, dip = f < tips.length - 1 ? 0.2 * Math.sin(Math.PI * t) * r : 0; a.copy(edges[f]).lerp(edges[f + 1], t); p.copy(wrist).lerp(a, r * (1 - dip)); p.y += Math.sin(Math.PI * t) * r * 0.16 + Math.sin(Math.PI * r) * 0.12;
    pos.push(p.x, p.y, p.z); uv.push(f + t, r); c.copy(pal[f % 7]).lerp(pal[(f + 1) % 7], t); c.lerp(new THREE.Color('#1a2a66'), (1 - r) * 0.55); col.push(c.r, c.g, c.b); if (i < R && j < T) { const q = base + i * (T + 1) + j; idx.push(q, q + 1, q + T + 1, q + 1, q + T + 2, q + T + 1); }
  } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
}

export function makeDragon() {
  const root = new THREE.Group(), tilt = new THREE.Group(), body = new THREE.Group(); root.add(tilt); tilt.add(body); body.scale.setScalar(0.86);
  const u = { uF: { value: 0 }, uA: { value: 0.6 }, uTurn: { value: 0 }, uLift: { value: 0 }, uNight: night };
  const BEND = `float ax=max(0.,abs(position.x)-.45), wing=step(.7,abs(position.x))*smoothstep(4.,2.6,position.z);
    float lift=sin(uF-ax*.42)*uA*pow(ax*.32,1.35)*wing + ax*ax*.012*wing; transformed.y+=lift; transformed.x-=sign(position.x)*abs(lift)*.16*wing;
    float zt=max(0.,-position.z-.8), zh=max(0.,position.z-1.2);
    transformed.y+=sin(uF*.6+zt*.62)*zt*.07 + sin(uF)*-.1*uA - uLift*zt*zt*.012 + uLift*zh*zh*.05; transformed.x+=sin(uF*.42+zt*.55)*zt*.075 + uTurn*(zh*zh*.075 - zt*zt*.022);`;
  const bend = (m, extra) => { m.onBeforeCompile = (s) => { Object.assign(s.uniforms, u); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uF,uA,uTurn,uLift;').replace('#include <begin_vertex>', `#include <begin_vertex>\n${BEND}`); extra?.(s); }; m.customProgramCacheKey = () => 'dragon' + (extra ? extra.name : ''); return m; };

  const k = new Kit();
  // spine: overlapping armour plates with light between them
  for (let i = 0, z = 3.9; z > -8.8; i++) {
    const r = radius(z), y = spineY(z), L = Math.max(0.2, r * 0.95), pitch = -Math.atan((spineY(z + 0.1) - spineY(z - 0.1)) / 0.2);
    k.ball(r, BLACK, 0, y, z, { s: [0.93, 0.95, 1.35 * (L / r) * 0.8], mat: 'gloss', seg: 22 });
    k.add(new THREE.SphereGeometry(r * 1.09, 22, 9, 0, 6.2832, 0, 1.25), i % 2 ? DARK : BLACK, { p: [0, y + r * 0.05, z], r: [pitch - 0.16, 0, 0], s: [0.98, 1, (L / r) * 0.92], mat: 'metal' });
    if (r > 0.1) k.torus(r * 0.965, 0.016 + r * 0.022, BLUE, 0, y, z - L * 0.52, { r: [pitch, 0, 0], mat: 'glow', seg: 30 });
    if (r > 0.07 && (z < -0.4 || z > 1.75)) k.add(new THREE.ConeGeometry(r * 0.17, r * (z > 1.6 ? 1.25 : 0.95), 5), '#c9cdfb', { p: [0, y + r * 1.32, z - r * 0.25], r: [-0.95, 0, 0], s: [0.45, 1, 1], mat: 'glow' });
    z -= L * 0.86;
  }
  // saddle
  k.ball(0.5, '#4a5fe0', 0, 0.62, 0.62, { s: [0.92, 0.36, 1.25], mat: 'gloss', seg: 26 }); k.torus(0.44, 0.03, '#9fb0ff', 0, 0.7, 0.62, { r: [Math.PI / 2, 0, 0], s: [0.95, 1.3, 1], mat: 'glow', seg: 40 });
  // tail blade
  k.add(new THREE.OctahedronGeometry(0.42, 0), '#3d62d8', { p: [0, spineY(-9), -9.3], s: [1.15, 0.08, 1.7], mat: 'glow' });
  // head
  const hy = spineY(4.3);
  k.ball(0.36, BLACK, 0, hy + 0.05, 4.5, { s: [0.92, 0.82, 1.25], mat: 'gloss' }); k.add(taperTube([[0, hy + 0.06, 4.6], [0, hy - 0.02, 5.2], [0, hy - 0.12, 5.75]], 0.27, 0.12, 12, 14), BLACK, { mat: 'gloss' });
  k.add(taperTube([[0, hy + 0.2, 4.35], [0, hy + 0.17, 5], [0, hy + 0.02, 5.72]], 0.2, 0.07, 12, 10), DARK, { mat: 'metal', s: [1.15, 1, 1] }); k.add(taperTube([[0, hy - 0.2, 4.5], [0, hy - 0.27, 5.1], [0, hy - 0.27, 5.55]], 0.16, 0.06, 10, 10), DARK, { mat: 'metal', s: [1.2, 1, 1] });
  for (const s of [-1, 1]) {
    k.ball(0.085, '#cfe4ff', s * 0.25, hy + 0.13, 4.86, { s: [0.6, 0.55, 1.5], r: [0.1, s * 0.25, 0], mat: 'lamp', seg: 14 }); k.add(taperTube([[s * 0.2, hy + 0.25, 4.98], [s * 0.3, hy + 0.27, 4.7], [s * 0.36, hy + 0.3, 4.35]], 0.05, 0.03, 8, 6), STEEL, { mat: 'metal' });
    k.add(taperTube([[s * 0.2, hy + 0.27, 4.4], [s * 0.36, hy + 0.55, 3.85], [s * 0.5, hy + 0.62, 3.2], [s * 0.5, hy + 0.85, 2.65]], 0.085, 0.012, 16, 8), STEEL, { mat: 'metal' }); k.add(taperTube([[s * 0.29, hy + 0.05, 4.35], [s * 0.52, hy + 0.1, 3.95], [s * 0.68, hy + 0.05, 3.5]], 0.065, 0.01, 12, 7), STEEL, { mat: 'metal' });
    k.add(taperTube([[s * 0.24, hy - 0.05, 4.7], [s * 0.2, hy - 0.08, 5.2], [s * 0.1, hy - 0.12, 5.7]], 0.014, 0.01, 10, 5), BLUE, { mat: 'glow' }); k.ball(0.022, BLUE, s * 0.07, hy, 5.86, { mat: 'glow', seg: 8 });
    // legs, folded back
    for (const [z, l] of [[1.1, 0.8], [-1.5, 1]]) { const y = -0.25; k.add(taperTube([[s * 0.42, y, z], [s * 0.66, y - 0.42, z + 0.1], [s * 0.6, y - 0.62, z - 0.6 * l]], 0.19, 0.1, 12, 10), BLACK, { mat: 'gloss' }); k.add(taperTube([[s * 0.6, y - 0.62, z - 0.6 * l], [s * 0.58, y - 0.55, z - 1.2 * l], [s * 0.56, y - 0.68, z - 1.6 * l]], 0.09, 0.05, 10, 8), STEEL, { mat: 'metal' }); for (const q of [-1, 0, 1]) k.add(taperTube([[s * 0.56 + q * 0.05, y - 0.68, z - 1.55 * l], [s * 0.56 + q * 0.1, y - 0.76, z - 1.8 * l], [s * 0.56 + q * 0.11, y - 0.86, z - 1.92 * l]], 0.035, 0.006, 6, 6), '#c9d3f3', { mat: 'metal' }); k.ball(0.075, BLUE, s * 0.62, y - 0.62, z - 0.6 * l, { mat: 'glow', seg: 12 }); }
    // wing bones
    const w = wingPoints(s); k.add(taperTube([w.shoulder, w.shoulder.clone().lerp(w.elbow, 0.5).add(new THREE.Vector3(0, 0.12, 0)), w.elbow], 0.21, 0.12, 14, 12), BLACK, { mat: 'gloss' }); k.add(taperTube([w.elbow, w.elbow.clone().lerp(w.wrist, 0.5).add(new THREE.Vector3(0, 0.06, 0.05)), w.wrist], 0.12, 0.085, 14, 10), DARK, { mat: 'metal' });
    for (const j of [w.shoulder, w.elbow, w.wrist]) { k.ball(0.165, STEEL, j.x, j.y, j.z, { mat: 'metal', seg: 16 }); k.torus(0.165, 0.028, BLUE, j.x, j.y, j.z, { mat: 'glow', r: [Math.PI / 2, 0, 0], seg: 20 }); }
    w.tips.slice(0, 5).forEach((t, i) => { const m = w.wrist.clone().lerp(t, 0.5); m.y += 0.16; k.add(taperTube([w.wrist, m, t], i ? 0.055 : 0.085, 0.012, 22, 7), i ? DARK : BLACK, { mat: 'metal' }); if (!i) { const e = w.wrist.clone().lerp(t, 0.5); k.add(taperTube([w.wrist.clone().add(new THREE.Vector3(0, 0.08, 0.03)), e.add(new THREE.Vector3(0, 0.235, 0.05)), t.clone().add(new THREE.Vector3(0, 0.02, 0))], 0.022, 0.006, 22, 5), BLUE, { mat: 'glow' }); } });
    k.add(new THREE.ConeGeometry(0.05, 0.4, 8), '#c9d3f3', { p: [w.wrist.x, w.wrist.y + 0.1, w.wrist.z + 0.25], r: [1.2, 0, 0], mat: 'metal' });
  }
  const M = {
    metal: () => bend(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.27, metalness: 0.95 })), gloss: () => bend(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.2, metalness: 0.55 })),
    glow: () => bend(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.4 }), function glow(s) { s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uNight,uF;').replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance+=vColor.rgb*mix(1.5,2.3,uNight)*(.85+.15*sin(uF));'); }),
    lamp: () => bend(new THREE.MeshBasicMaterial({ vertexColors: true, color: new THREE.Color(3, 3, 3) }), function lamp() {}),
  };
  for (const [name, list] of Object.entries(k.lists)) { const m = new THREE.Mesh(mergeGeometries(list), M[name]()); m.castShadow = name !== 'glow' && name !== 'lamp'; m.receiveShadow = m.castShadow; m.frustumCulled = false; body.add(m); }
  const skin = new THREE.Mesh(mergeGeometries([membrane(1), membrane(-1)]), bend(new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, transparent: true, opacity: 0.8, roughness: 0.55, metalness: 0.05 }), function skin(s) {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vW;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvW=uv;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vW; uniform float uNight,uF;').replace('#include <emissivemap_fragment>', `
      float t=fract(vW.x), r=vW.y, id=floor(vW.x); float lane=abs(fract(t*4.+.5)-.5), w=fwidth(t*4.)*1.1; float on=step(.35,fract(sin(floor(t*4.+.5)*7.+id*3.)*9.)); float ln=(1.-smoothstep(w*.5,w*1.6,lane))*on*smoothstep(.3,.4,r);
      float rw=fwidth(r*7.); float ring=(1.-smoothstep(rw*.5,rw*1.5,abs(fract(r*7.)-.5)))*step(.6,fract(sin(floor(r*7.)*13.+floor(t*4.)*5.+id)*7.)); float run=pow(fract(r*1.3-uF*.12+id*.2),6.);
      vec3 hue=mix(mix(vec3(.05,.45,1.),vec3(.08,.62,1.),smoothstep(.25,.6,r)),vec3(.42,.24,1.),smoothstep(.6,.95,r)); diffuseColor.rgb=mix(diffuseColor.rgb,hue*.55,uNight*.75); vec3 li=mix(vec3(.45,.65,1.),hue,uNight)*(ln+ring*.7)*(.35+run*2.4); totalEmissiveRadiance+=li*mix(.8,2.4,uNight)+diffuseColor.rgb*mix(.1,.5,uNight); diffuseColor.a=mix(diffuseColor.a,.95,smoothstep(.93,1.,r))*mix(.92,.75,smoothstep(.2,.8,r));`);
  })); skin.frustumCulled = false; skin.renderOrder = 2; skin.castShadow = true; body.add(skin);

  const saddle = new THREE.Object3D(); body.add(saddle);
  const s = { pos: new THREE.Vector3(), h: Math.PI, v: 0, vy: 0, turn: 0, bank: 0, pitch: 0, roll: 0, vel: new THREE.Vector3() };
  return {
    root, saddle, state: s, uniforms: u,
    drive(dt, input) {
      const top = input.boost ? 44 : 24, want = input.fwd > 0 ? top * input.fwd : input.fwd * 9;
      s.v += (want - s.v) * Math.min(1, dt * (input.fwd ? 1.7 : 1.1)); s.vy += (input.lift * (input.boost ? 18 : 12.5) - s.vy) * Math.min(1, dt * 3);
      s.turn += (input.turn - s.turn) * Math.min(1, dt * 4.5); s.h += s.turn * 1.5 * dt; s.vel.set(Math.sin(s.h) * s.v, s.vy, Math.cos(s.h) * s.v); s.pos.addScaledVector(s.vel, dt);
    },
    pose(dt, t) {
      s.bank += (-s.turn * (0.25 + Math.min(1, Math.abs(s.v) / 20) * 0.55) - s.bank) * Math.min(1, dt * 4.5); s.pitch += (THREE.MathUtils.clamp(-s.vy * 0.034, -0.5, 0.5) - s.pitch) * Math.min(1, dt * 4.5); s.roll = Math.max(0, s.roll - dt * 1.1);
      const e = s.roll * s.roll * (3 - 2 * s.roll); root.position.copy(s.pos); root.position.y += Math.sin(u.uF.value + 2.6) * 0.16 * u.uA.value; root.rotation.y = s.h; tilt.rotation.set(s.pitch, 0, s.bank + e * Math.PI * 2);
      saddle.position.set(0, 0.84 - Math.sin(u.uF.value) * 0.1 * u.uA.value - 1.2, 0.5);
      const glide = Math.abs(s.v) > 20 && s.vy < 1, work = Math.max(0, s.vy) * 0.2 + (glide ? 0 : 0.5), k = Math.min(1, dt * 2.5); u.uF.value += dt * (2.7 + work * 1.1); u.uA.value += ((glide ? 0.35 : 0.75 + Math.min(0.5, work * 0.15)) - u.uA.value) * k; u.uTurn.value += (s.turn - u.uTurn.value) * k; u.uLift.value += (THREE.MathUtils.clamp(s.vy * 0.07, -1, 1) - u.uLift.value) * k;
    },
  };
}

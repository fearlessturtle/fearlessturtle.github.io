// The rider: an anime girl with a cat-ear headset. She is drawn like a cartoon,
// in two tones with an outline. Her joints are moved by a little code in pose().
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { Kit, taperTube } from './kit.js';

const SKIN = '#ffe0d2', HAIR = '#b78cff', TIP = '#ff7fc8', INK = '#1b1230', PINK = '#ff5fb8', CYAN = '#4fe3ff', WHITE = '#fff2fa', H = Math.PI / 2;

function faceTexture() { // two faces side by side: eyes open, eyes closed
  const c = document.createElement('canvas'); c.width = 1024; c.height = 512; const x = c.getContext('2d');
  for (const shut of [0, 1]) {
    x.save(); x.translate(256 + shut * 512, 256);
    for (const s of [-1, 1]) {
      x.save(); x.translate(s * 98, 34); x.scale(s, 1); // drawn once, mirrored for the other eye
      if (shut) { x.strokeStyle = '#3a1c4a'; x.lineWidth = 11; x.lineCap = 'round'; x.beginPath(); x.moveTo(-46, 6); x.quadraticCurveTo(2, 42, 54, 0); x.stroke(); x.lineWidth = 6; for (const [a, b] of [[34, 22], [50, 14]]) { x.beginPath(); x.moveTo(a, b - 8); x.lineTo(a + 12, b + 6); x.stroke(); } }
      else {
        const eye = () => { x.beginPath(); x.moveTo(-46, 4); x.bezierCurveTo(-40, -62, 34, -72, 54, -14); x.bezierCurveTo(58, 26, 40, 60, 4, 62); x.bezierCurveTo(-28, 62, -44, 36, -46, 4); };
        eye(); x.fillStyle = '#ffffff'; x.fill(); x.save(); eye(); x.clip();
        const g = x.createLinearGradient(0, -56, 0, 62); g.addColorStop(0, '#3b1590'); g.addColorStop(0.45, '#8a3dff'); g.addColorStop(0.75, '#ff62c4'); g.addColorStop(1, '#ffd0ee'); x.fillStyle = g; x.beginPath(); x.ellipse(4, 4, 38, 56, 0, 0, 7); x.fill(); x.fillStyle = '#1c0a45'; x.beginPath(); x.ellipse(4, 0, 15, 24, 0, 0, 7); x.fill(); x.fillStyle = 'rgba(40,12,70,.35)'; x.fillRect(-60, -70, 130, 34);
        x.fillStyle = '#ffffff'; x.beginPath(); x.ellipse(-9, -22, 13, 17, 0.2, 0, 7); x.fill(); x.beginPath(); x.arc(18, 24, 8, 0, 7); x.fill(); x.fillStyle = '#7df3ff'; x.beginPath(); x.ellipse(2, 42, 17, 8, 0, 0, 7); x.fill(); x.restore();
        x.strokeStyle = '#2a1238'; x.lineCap = 'round'; x.lineWidth = 13; x.beginPath(); x.moveTo(-47, 0); x.bezierCurveTo(-38, -66, 34, -76, 58, -18); x.stroke(); x.lineWidth = 7; for (const [a, b, d, e] of [[46, -40, 66, -52], [55, -24, 74, -30]]) { x.beginPath(); x.moveTo(a, b); x.lineTo(d, e); x.stroke(); } x.lineWidth = 4; x.beginPath(); x.moveTo(-14, 64); x.quadraticCurveTo(16, 68, 36, 50); x.stroke();
      }
      x.strokeStyle = '#8d5fc0'; x.lineWidth = 7; x.lineCap = 'round'; x.beginPath(); x.moveTo(-34, -92); x.quadraticCurveTo(6, -110, 46, -88); x.stroke();
      const b = x.createRadialGradient(18, 88, 2, 18, 88, 36); b.addColorStop(0, 'rgba(255,96,140,.6)'); b.addColorStop(1, 'rgba(255,96,140,0)'); x.fillStyle = b; x.fillRect(-30, 50, 100, 76); x.restore();
    }
    x.strokeStyle = '#a03a5c'; x.lineWidth = 7; x.lineCap = 'round'; x.lineJoin = 'round'; x.beginPath(); x.moveTo(-24, 140); x.quadraticCurveTo(-12, 154, 0, 142); x.quadraticCurveTo(12, 154, 24, 140); x.stroke(); x.fillStyle = '#e8a595'; x.beginPath(); x.ellipse(0, 100, 5, 3, 0, 0, 7); x.fill(); x.restore();
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}

export function makeHero(night) {
  const U = { uNight: night, uFace: { value: faceTexture() }, uShut: { value: 0 } };
  const toon = new THREE.ShaderMaterial({ uniforms: U, vertexColors: true, vertexShader: 'attribute float face; varying vec3 vC,vN,vV,vO; varying float vF; void main(){ vC=color; vO=position; vF=face; vN=normalize(mat3(modelMatrix)*normal); vec4 w=modelMatrix*vec4(position,1.); vV=cameraPosition-w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }',
    fragmentShader: `varying vec3 vC,vN,vV,vO; varying float vF; uniform float uNight,uShut; uniform sampler2D uFace; void main(){ vec3 n=normalize(vN), v=normalize(vV), c=vC; if(vF>.5&&vO.z>.02){ vec2 q=(vO.xy-vec2(0.,.30))/.74+.5; vec4 f=texture2D(uFace,vec2(q.x*.5+uShut*.5,q.y)); if(q.x>0.&&q.x<1.) c=mix(c,f.rgb,f.a); }
      float l=dot(n,normalize(vec3(-.45,.75,.5))); float lit=smoothstep(-.06,.02,l+vF*.35); vec3 shade=mix(vec3(.72,.62,.86),vec3(.50,.40,.82),uNight); vec3 o=c*mix(shade,mix(vec3(1.06),vec3(.98,.95,1.05),uNight),lit); float rim=pow(1.-clamp(dot(n,v),0.,1.),3.5); o+=mix(vec3(.25),mix(vec3(1.,.3,.8),vec3(.25,.8,1.),step(0.,n.x)),uNight)*rim*(1.-vF)*.75; gl_FragColor=vec4(o,1.);\n#include <colorspace_fragment>\n}` });
  const line = new THREE.ShaderMaterial({ side: THREE.BackSide, vertexShader: 'void main(){ vec4 p=modelViewMatrix*vec4(position,1.); vec3 n=normalize(normalMatrix*normal); p.xyz+=n*min(.03,.0011*-p.z+.006); gl_Position=projectionMatrix*p; }', fragmentShader: 'void main(){ gl_FragColor=vec4(.055,.02,.11,1.); }' });
  const glow = new THREE.MeshBasicMaterial({ vertexColors: true, color: new THREE.Color(2.1, 2.1, 2.1) }), sheer = new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.55, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending });
  // a joint is a group that carries one merged, outlined mesh
  const joint = (parent, x, y, z, build) => {
    const g = new THREE.Group(), k = new Kit(); g.position.set(x, y, z); parent.add(g); build?.(k);
    for (const [name, list] of Object.entries(k.lists)) { const geo = mergeGeometries(list.map((q) => { if (!q.attributes.face) q.setAttribute('face', new THREE.BufferAttribute(new Float32Array(q.attributes.position.count).fill(q.userData.face ?? 0), 1)); return q; })); const m = new THREE.Mesh(geo, name === 'glow' ? glow : name === 'glass' ? sheer : toon); m.frustumCulled = false; g.add(m); if (name === 'solid') { const o = new THREE.Mesh(geo, line); o.frustumCulled = false; g.add(o); } else if (name === 'glass') m.renderOrder = 4; }
    return g;
  };
  const G = { mat: 'glow' }, root = new THREE.Group(), hips = joint(root, 0, 0.98, 0, (k) => {
    k.ball(0.2, INK, 0, 0.02, 0, { s: [1, 0.72, 0.85] });
    // a pleated skirt
    const P = 72, pos = [], idx = []; for (let j = 0; j <= 5; j++) for (let i = 0; i <= P; i++) { const a = (i / P) * H * 4, u = j / 5, r = 0.185 + u * 0.215 + Math.abs(((i / 4) % 1) - 0.5) * 0.075 * u; pos.push(Math.cos(a) * r, 0.13 - u * 0.36, Math.sin(a) * r * 0.92); if (j < 5 && i < P) { const q = j * (P + 1) + i; idx.push(q, q + 1, q + P + 1, q + 1, q + P + 2, q + P + 1); } }
    const s = new THREE.BufferGeometry(); s.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); s.setIndex(idx); s.computeVertexNormals(); k.add(s, '#ff9ed6', { top: '#ff4fae' }); k.torus(0.4, 0.013, CYAN, 0, -0.215, 0, { r: [H, 0, 0], s: [1.04, 0.95, 1], seg: 48, ...G }); k.torus(0.19, 0.03, WHITE, 0, 0.13, 0, { r: [H, 0, 0], s: [1, 0.86, 1] });
  });
  const chest = joint(hips, 0, 0.13, 0, (k) => {
    k.add(new THREE.LatheGeometry([[0, 0], [0.17, 0], [0.185, 0.1], [0.225, 0.24], [0.22, 0.36], [0.14, 0.47], [0.075, 0.5], [0, 0.5]].map(([a, b]) => new THREE.Vector2(a, b)), 28), INK, { s: [1, 1, 0.8] }); // jacket
    k.cyl(0.066, 0.072, 0.16, SKIN, 0, 0.45, 0, { seg: 16 }); k.tube([[0, 0.01, 0.148], [0, 0.2, 0.19], [0, 0.38, 0.17]], 0.012, PINK, G); k.torus(0.187, 0.014, PINK, 0, 0.03, 0, { r: [H, 0, 0], s: [1, 0.82, 1], ...G });
    for (const s of [-1, 1]) { k.tube([[s * 0.04, 0.48, 0.09], [s * 0.12, 0.47, 0.03], [s * 0.1, 0.49, -0.08], [0, 0.5, -0.12]], 0.045, WHITE); k.add(new THREE.SphereGeometry(0.06, 12, 8), PINK, { p: [s * 0.075, 0.4, 0.17], s: [1.25, 0.75, 0.5], r: [0, 0, s * 0.4] }); }
    k.ball(0.03, CYAN, 0, 0.4, 0.185, { seg: 10, ...G });
    // little wings of light
    for (const s of [-1, 1]) for (const [a, L, w] of [[0.75, 0.72, 0.17], [0.1, 0.56, 0.14], [-0.5, 0.4, 0.1]]) { const o = new THREE.CircleGeometry(1, 20); k.add(o, a > 0.3 ? '#ff7fd0' : '#6fd8ff', { p: [s * (0.08 + Math.cos(a) * L * 0.5), 0.3 + Math.sin(a) * L * 0.5, -0.2 - L * 0.12], r: [0, s * 0.35, s > 0 ? a : Math.PI - a], s: [L * 0.52, w, 1], mat: 'glass' }); }
  });
  const head = joint(chest, 0, 0.56, 0, (k) => {
    const g = new THREE.SphereGeometry(0.33, 40, 30), P = g.attributes.position; // round on top, a small chin below
    for (let i = 0; i < P.count; i++) { let x = P.getX(i), y = P.getY(i), z = P.getZ(i); const d = THREE.MathUtils.clamp(-y / 0.33, 0, 1); x *= 0.95 - 0.42 * d ** 1.7; z = z * (0.9 - 0.3 * d ** 2) + (z > 0 ? 0.02 : -0.03) * d; y = y < 0 ? y * 1.02 : y * 0.96; P.setXYZ(i, x, y + 0.31, z); } g.computeVertexNormals(); k.add(g, SKIN); k.lists.solid.at(-1).userData.face = 1;
    const back = new THREE.SphereGeometry(0.365, 32, 22, 0, H * 4, 0, 1.98); k.add(back, HAIR, { p: [0, 0.335, -0.035], r: [-0.62, 0, 0], s: [1, 1, 1] });
    const lock = (pts, r, e, s = [1, 1, 1]) => k.add(taperTube(pts, r, e, 12, 8), HAIR, { top: undefined, s });
    for (const [x, L, w] of [[-0.25, 0.22, 0.075], [-0.165, 0.25, 0.08], [-0.07, 0.2, 0.08], [0.03, 0.25, 0.08], [0.12, 0.2, 0.08], [0.205, 0.25, 0.075], [0.275, 0.21, 0.06]]) lock([[x * 0.45, 0.66, 0.12], [x * 0.85, 0.58, 0.285 - Math.abs(x) * 0.25], [x * 1.05, 0.58 - L * 0.55, 0.355 - Math.abs(x) * 0.42], [x * 1.1 + 0.012, 0.58 - L, 0.345 - Math.abs(x) * 0.42]], w, 0.008);
    for (const s of [-1, 1]) k.add(taperTube([[s * 0.29, 0.48, 0.13], [s * 0.345, 0.3, 0.16], [s * 0.335, 0.1, 0.17], [s * 0.285, -0.1, 0.17]], 0.062, 0.008, 14, 8), TIP, { top: HAIR });
    // headset with cat ears
    k.torus(0.385, 0.026, WHITE, 0, 0.34, -0.02, { arc: Math.PI, seg: 40 }); for (const s of [-1, 1]) { k.cyl(0.115, 0.115, 0.09, WHITE, s * 0.37, 0.27, -0.01, { r: [0, 0, H], seg: 24 }); k.torus(0.082, 0.016, CYAN, s * 0.42, 0.315, -0.01, { r: [0, H, 0], ...G }); k.add(new THREE.ConeGeometry(0.115, 0.22, 4), WHITE, { p: [s * 0.2, 0.755, -0.02], r: [0, H / 2, -s * 0.36], s: [1, 1, 0.6] }); k.add(new THREE.ConeGeometry(0.066, 0.14, 4), PINK, { p: [s * 0.2, 0.745, 0.03], r: [0, H / 2, -s * 0.36], s: [1, 1, 0.5], ...G }); }
  });
  const tails = [-1, 1].map((s) => joint(head, s * 0.29, 0.5, -0.13, (k) => {
    k.torus(0.07, 0.026, CYAN, s * 0.04, -0.02, 0, { r: [0, 0.5, 0.6 * s], ...G }); k.add(taperTube([[0, 0, 0], [s * 0.2, 0.05, -0.05], [s * 0.36, -0.28, -0.1], [s * 0.33, -0.75, -0.12], [s * 0.42, -1.2, -0.2]], 0.115, 0.012, 26, 12, 1.6), TIP, { top: HAIR });
    k.add(taperTube([[0, 0, 0], [s * 0.16, 0, -0.1], [s * 0.25, -0.35, -0.19], [s * 0.22, -0.7, -0.2], [s * 0.15, -1.0, -0.28]], 0.09, 0.01, 22, 10, 1.6), TIP, { top: HAIR }); k.add(taperTube([[0, 0, 0], [s * 0.24, 0.02, 0.02], [s * 0.42, -0.3, 0.02], [s * 0.47, -0.62, -0.02], [s * 0.58, -0.86, -0.04]], 0.06, 0.008, 20, 8, 1.6), TIP, { top: HAIR });
  }));
  const arms = [-1, 1].map((s) => { const up = joint(chest, s * 0.235, 0.39, 0, (k) => { k.ball(0.095, INK, 0, 0, 0, { seg: 16 }); k.tube([[0, 0, 0], [0, -0.14, 0], [0, -0.28, 0]], 0.08, INK, { end: 0.085, sides: 12 }); k.torus(0.088, 0.011, PINK, 0, -0.14, 0, { r: [H, 0, 0], seg: 20, ...G }); }), low = joint(up, 0, -0.28, 0, (k) => { k.tube([[0, 0.02, 0], [0, -0.12, 0], [0, -0.23, 0]], 0.085, INK, { end: 0.105, sides: 14 }); k.torus(0.1, 0.018, CYAN, 0, -0.23, 0, { r: [H, 0, 0], seg: 22, ...G }); k.tube([[0, -0.18, 0], [0, -0.3, 0]], 0.04, SKIN, { sides: 8 }); k.ball(0.058, SKIN, 0, -0.32, 0.005, { s: [0.75, 1.15, 0.9], seg: 14 }); }); return { up, low }; });
  const legs = [-1, 1].map((s) => { const up = joint(hips, s * 0.1, -0.04, 0, (k) => { k.tube([[0, 0, 0], [0, -0.22, 0], [0, -0.43, 0]], 0.092, SKIN, { end: 0.066, sides: 14 }); k.tube([[0, -0.27, 0], [0, -0.43, 0]], 0.08, INK, { end: 0.072, sides: 14 }); k.torus(0.081, 0.011, PINK, 0, -0.27, 0, { r: [H, 0, 0], seg: 22, ...G }); }), low = joint(up, 0, -0.43, 0, (k) => { k.ball(0.072, INK, 0, 0, 0, { seg: 14 }); k.tube([[0, 0, 0], [0, -0.13, -0.012], [0, -0.24, 0]], 0.072, INK, { end: 0.06, sides: 14 }); k.tube([[0, -0.2, 0], [0, -0.4, 0]], 0.09, WHITE, { end: 0.084, sides: 14 }); k.box(0.17, 0.12, 0.31, WHITE, 0, -0.5, 0.05, { round: 0.05 }); k.box(0.18, 0.035, 0.32, PINK, 0, -0.515, 0.05, { round: 0.012, ...G }); k.torus(0.093, 0.014, CYAN, 0, -0.21, 0, { r: [H, 0, 0], seg: 22, ...G }); }); return { up, low }; });

  root.scale.setScalar(1.18); let phase = 0, blink = 2; const now = {}, sway = { x: 0, z: 0, vx: 0, vz: 0 }, last = new THREE.Vector3(), w = new THREE.Vector3(), inv = new THREE.Quaternion();
  return {
    root,
    // act: 'ride', 'walk' or 'jump'. speed 0..1
    pose(dt, t, act, speed = 0, rise = 0) {
      phase += dt * (5 + speed * 8.5); const s = Math.sin(phase), c = Math.cos(phase), v = act === 'walk' ? speed : 0, idle = Math.sin(t * 1.9) * 0.03;
      const want = act === 'ride' ? { hy: 0, lean: 0.2 + rise * 0.25, head: -0.14, ll: -1.18, rl: -1.18, lz: -0.5, rz: 0.5, lk: 1.35, rk: 1.35, la: -0.95 - idle, ra: -0.95 - idle, az: 0.16, le: -0.35, re: -0.35 }
        : act === 'jump' ? { hy: 0, lean: 0.1, head: -0.1, ll: -1, rl: 0.35, lz: -0.05, rz: 0.05, lk: 1.4, rk: 0.7, la: -2.4, ra: -2.1, az: 0.65, le: -0.3, re: -0.3 }
          : { hy: Math.abs(c) * 0.075 * v - 0.02 * v, lean: 0.17 * v + idle * 0.5, head: -0.1 * v + idle, ll: s * 0.95 * v, rl: -s * 0.95 * v, lz: -0.03, rz: 0.03, lk: 0.12 + Math.max(0, -c) * 1.35 * v, rk: 0.12 + Math.max(0, c) * 1.35 * v, la: -s * 0.95 * v + 0.05, ra: s * 0.95 * v + 0.05, az: 0.16 + 0.06 * v + idle, le: -0.25 - 1.05 * v, re: -0.25 - 1.05 * v };
      const k = 1 - Math.exp(-dt * (act === 'walk' && v > 0.2 ? 26 : 11)); for (const n in want) now[n] = (now[n] ?? want[n]) + (want[n] - (now[n] ?? want[n])) * k;
      hips.position.y = 0.98 + now.hy; chest.rotation.x = now.lean; chest.rotation.y = s * 0.12 * v; hips.rotation.y = -s * 0.1 * v; head.rotation.x = now.head - now.lean * 0.6; head.rotation.y = act === 'walk' && !v ? Math.sin(t * 0.6) * 0.22 : 0; head.rotation.z = Math.sin(t * 0.8) * 0.035;
      legs[0].up.rotation.set(now.ll, 0, now.lz); legs[1].up.rotation.set(now.rl, 0, now.rz); legs[0].low.rotation.x = now.lk; legs[1].low.rotation.x = now.rk; arms[0].up.rotation.set(now.la, 0, -now.az); arms[1].up.rotation.set(now.ra, 0, now.az); arms[0].low.rotation.x = now.le; arms[1].low.rotation.x = now.re;
      // her hair lags behind, like on a spring
      root.getWorldPosition(w); const move = w.clone().sub(last).divideScalar(Math.max(dt, 0.008)); last.copy(w); if (move.length() > 80) move.set(0, 0, 0); move.applyQuaternion(root.getWorldQuaternion(inv).invert()); const gx = THREE.MathUtils.clamp(move.z * 0.055, -0.4, 1.15) - move.y * 0.02, gz = THREE.MathUtils.clamp(-move.x * 0.05, -0.6, 0.6);
      sway.vx += ((gx - sway.x) * 60 - sway.vx * 7) * dt; sway.vz += ((gz - sway.z) * 60 - sway.vz * 7) * dt; sway.x += sway.vx * dt; sway.z += sway.vz * dt; tails.forEach((g, i) => g.rotation.set(sway.x + Math.sin(t * 2.2 + i) * 0.05 + (v ? s * 0.08 : 0), 0, sway.z + (i ? 1 : -1) * (0.05 + Math.max(0, sway.x) * 0.25)));
      blink -= dt; U.uShut.value = blink < 0.12 ? 1 : 0; if (blink < 0) blink = 1.8 + ((t * 7.3) % 3);
    },
  };
}

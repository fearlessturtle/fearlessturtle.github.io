// The wallet you hold at the slot machine. Coins fly into it, and the browser remembers how much is inside.
import * as THREE from 'three';
import { Kit } from './kit.js';
import { audio } from '../audio.js';

export function makeWallet(scene, tray) { // tray: where the machine keeps its coins
  const root = new THREE.Group(), k = new Kit(); k.box(0.62, 0.42, 0.09, '#ff6fb4', 0, -0.21, 0, { round: 0.04 }); k.box(0.63, 0.2, 0.1, '#ff9fd0', 0, 0.02, 0.002, { round: 0.04 }); k.cyl(0.035, 0.035, 0.03, '#ffe6b0', 0, 0.03, 0.055, { r: [Math.PI / 2, 0, 0], mat: 'metal', seg: 20 }); for (const [x, c] of [[-0.09, '#ff9fd0'], [0.02, '#ffd9e8'], [0.12, '#cfe4ff']]) k.box(0.3, 0.14, 0.012, c, x, 0.17, -0.02, { round: 0, r: [0, 0, x * 0.6] });
  for (const s of [-1, 1]) { k.box(0.12, 0.17, 0.14, '#ffdccb', s * 0.33, -0.24, 0, { round: 0 }); for (let i = 0; i < 3; i++) k.box(0.06, 0.036, 0.05, '#ffd2be', s * 0.285, -0.22 + i * 0.048, 0.07, { round: 0 }); k.box(0.18, 0.06, 0.18, '#a9e4ff', s * 0.35, -0.31, -0.02, { round: 0 }); k.box(0.17, 0.5, 0.17, '#33205a', s * 0.37, -0.8, -0.04, { round: 0, r: [0, 0, s * 0.1] }); }
  root.add(k.build({ cast: false, receive: false })); const c = document.createElement('canvas'); c.width = 280; c.height = 90; const x = c.getContext('2d'), map = new THREE.CanvasTexture(c); map.colorSpace = THREE.SRGBColorSpace; const face = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.148), new THREE.MeshBasicMaterial({ map, transparent: true })); face.position.set(0, -0.105, 0.047); root.add(face); const touch = Object.assign(new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.62, 0.12)), { visible: false }); root.add(touch); root.visible = false; scene.add(root);
  let money = 0, seen = -1, count = 0, at = 0; try { money = Math.max(0, Math.min(9999999, Math.floor(+localStorage.getItem('wallet')) || 0)); } catch { /* private window */ } count = money; const save = () => { try { localStorage.setItem('wallet', money); } catch { /* private window */ } };
  const draw = () => { x.clearRect(0, 0, 280, 90); x.font = '700 50px Consolas, "Cascadia Code Variable", monospace'; x.textAlign = 'center'; x.fillStyle = '#4a2f86'; x.fillText('$ ' + Math.round(count), 140, 62, 270); map.needsUpdate = true; };
  const coinG = new THREE.CylinderGeometry(0.13, 0.13, 0.04, 18), coinM = new THREE.MeshStandardMaterial({ color: '#ffd76e', metalness: 0.3, roughness: 0.35, emissive: '#8a5a10' }), billG = new THREE.BoxGeometry(0.42, 0.02, 0.22), billM = new THREE.MeshStandardMaterial({ color: '#b4efd0', roughness: 0.8 }), flying = [], from = new THREE.Vector3(), to = new THREE.Vector3(), home = new THREE.Vector3();
  const throwCoins = (n, out) => { for (let i = 0; i < n; i++) { const m = new THREE.Mesh(i % 4 === 3 ? billG : coinG, i % 4 === 3 ? billM : coinM); m.visible = false; scene.add(m); flying.push({ m, t: -i * 0.07, out, x: Math.random() - 0.5, share: 1 / n }); } };
  return {
    root, touch, get money() { return money; }, get flying() { return flying.length; },
    put(n) { if (n <= 0) return; money += n; save(); throwCoins(Math.min(18, Math.max(4, Math.ceil(n / 10))), false); },
    take(n) { const v = Math.min(n, money); if (v <= 0) return 0; money -= v; save(); throwCoins(Math.min(8, Math.max(2, Math.ceil(v / 10))), true); return v; },
    step(cam, dt, show, t) {
      at += ((show ? 1 : 0) - at) * Math.min(1, dt * 6); root.visible = at > 0.02; const D = 1.5, h = Math.tan(THREE.MathUtils.degToRad(cam.fov / 2)) * D, w = h * cam.aspect, s = Math.min(1, w / 0.62) * 0.8;
      root.scale.setScalar(s); home.set(Math.max(-w + 0.46 * s, -1.2), -h + 0.33 * s - (1 - at) * 0.9 + Math.sin(t * 1.3) * 0.006, -D); root.quaternion.copy(cam.quaternion); root.position.copy(home).applyQuaternion(cam.quaternion).add(cam.position); root.rotateX(-0.16); root.updateMatrixWorld(true);
      for (let i = flying.length - 1; i >= 0; i--) { const f = flying[i]; f.t += dt * 1.5; if (f.t < 0) continue; const u = Math.min(1, f.t), e = u * u * (3 - 2 * u); from.copy(tray); from.z += f.x * 1.6; to.copy(root.position); to.y += 0.1; if (f.out) { home.copy(from); from.copy(to); to.copy(home); } f.m.visible = true; f.m.position.lerpVectors(from, to, e); f.m.position.y += Math.sin(u * Math.PI) * 0.7; f.m.scale.setScalar(f.out ? 0.3 + e * 0.7 : 1 - e * 0.72); f.m.rotation.set(u * 9 + f.x, u * 5, f.x * 3); if (u >= 1) { scene.remove(f.m); flying.splice(i, 1); audio.tone('sine', 1300 + Math.random() * 500, 1900, 0.09, 0.07); } }
      const step = Math.max(1, Math.abs(money - count) * dt * 4); count = Math.abs(money - count) <= step ? money : count + Math.sign(money - count) * step; if (Math.round(count) !== seen) { seen = Math.round(count); draw(); }
    },
  };
}

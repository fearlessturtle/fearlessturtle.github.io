// Polaroids on two strings. Click them to come closer, then click one to hold it.
import * as THREE from 'three';
import { photos } from '../content.js';
import { rng } from './kit.js';
import { paint } from './room.js';

const TINTS = ['#ffd3e6', '#cfe4ff', '#e0d4ff', '#d2f3e2'], CLIPS = ['#ff9dc4', '#8fb8ff', '#b594ff', '#7fd8b0'];

export function makeAlbum(scene, hot, k) {
  const r = rng(21), Z = -3.2, list = photos.slice(0, 8), half = Math.ceil(list.length / 2), cards = [], card = new THREE.BoxGeometry(1.5, 1.8, 0.03), eye = new THREE.Vector3();
  const rope = (x, y) => y - 0.32 * Math.sin(((x - 8.8) / 6.6) * Math.PI);
  for (const y of [10, 7.4]) k.tube(Array.from({ length: 13 }, (_, i) => { const x = 8.8 + (i / 12) * 6.6; return [x, rope(x, y), Z]; }), 0.022, '#ffe3f1', { seg: 40, sides: 5 });
  list.forEach((p, i) => {
    const row = i < half ? 0 : 1, n = row ? list.length - half : half, col = row ? i - half : i, x = 12.1 + (col - (n - 1) / 2) * 1.6 + (r() - 0.5) * 0.14, y = rope(x, row ? 7.4 : 10);
    const draw = (img) => (c, w, h) => { // white card, square picture, a line written under it
      c.fillStyle = '#fffdf8'; c.fillRect(0, 0, w, h); c.fillStyle = TINTS[i % 4]; c.fillRect(26, 26, w - 52, w - 52); if (img) { const s = Math.min(img.width, img.height); c.drawImage(img, (img.width - s) / 2, (img.height - s) / 2, s, s, 26, 26, w - 52, w - 52); }
      c.fillStyle = '#4b3f72'; c.textAlign = 'center'; c.font = '30px Consolas, "Cascadia Code Variable", monospace'; c.fillText(p.text, w / 2, h - 42, w - 50);
    };
    const map = paint(480, 576, draw()), img = new Image(); img.onload = () => { draw(img)(map.image.getContext('2d'), 480, 576); map.needsUpdate = true; }; img.src = p.src;
    const side = new THREE.MeshBasicMaterial({ color: '#efe6f2' }), m = new THREE.Mesh(card, [side, side, side, side, new THREE.MeshBasicMaterial({ map, color: '#f4f0f4' }), side]); m.position.set(x, y - 0.94, Z + 0.06); m.rotation.z = (r() - 0.5) * 0.16;
    k.box(0.1, 0.3, 0.09, CLIPS[i % 4], x, y - 0.18, Z + 0.1, { round: 0.02 }); scene.add(hot(m, 'photo:' + i)); cards.push({ m, at: m.position.clone(), q: m.quaternion.clone(), u: 0 });
  });
  let held = -1;
  return {
    take(i) { held = held === i ? -1 : i; }, back() { held = -1; }, get held() { return held; },
    dim(n) { for (const { m } of cards) m.material[4].color.setScalar(0.96 - n * 0.3); },
    step(dt, cam, calm) {
      cards.forEach((c, i) => {
        const goal = held === i ? 1 : 0; if (!c.u && !goal) return; c.u = calm ? goal : Math.abs(goal - c.u) < 0.002 ? goal : c.u + (goal - c.u) * Math.min(1, dt * 7);
        const d = Math.max(3.1, 2.5 / cam.aspect); cam.getWorldDirection(eye); eye.multiplyScalar(d).add(cam.position); c.m.position.lerpVectors(c.at, eye, c.u); c.m.quaternion.slerpQuaternions(c.q, cam.quaternion, c.u);
      });
    },
  };
}

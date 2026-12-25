// The one real book in the bookcase. It slides out, turns its cover to you, and then it opens.
import * as THREE from 'three';
import { Kit } from './kit.js';
import { paint } from './room.js';

const FONT = 'Consolas, "Cascadia Code Variable", monospace', BLUE = '#4f68c8', GOLD = '#ffe9b4';
const smooth = (x) => x * x * (3 - 2 * x);

export function makeNovel(at) {
  const k = new Kit(), D = 1.12, HI = 1.52, T = 0.36; // depth, height, thickness
  for (const s of [-1, 1]) k.box(D, HI, 0.04, BLUE, 0, 0, s * (T / 2 - 0.02), { round: 0.015 });
  k.box(0.05, HI, T, BLUE, -D / 2 + 0.02, 0, 0, { round: 0.015 }); k.box(D - 0.08, HI - 0.08, T - 0.08, '#fff6e4', 0.01, 0.04, 0, { round: 0.01 });
  const group = k.build(), face = (w, h, map) => new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ roughness: 0.8, map }));
  const spine = face(T, HI, paint(106, 448, (x, w, h) => {
    x.fillStyle = BLUE; x.fillRect(0, 0, w, h); x.fillStyle = GOLD; for (const y of [16, 28, h - 34, h - 22]) x.fillRect(0, y, w, 6);
    x.translate(w / 2, h / 2); x.rotate(Math.PI / 2); x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = `700 44px ${FONT}`; x.fillText('Wuthering', 0, -21, 340); x.fillText('Heights', 0, 25, 340);
  })); spine.position.set(-D / 2 - 0.012, HI / 2, 0); spine.rotation.y = -Math.PI / 2;
  const cover = face(D, HI, paint(440, 598, (x, w, h) => {
    x.fillStyle = BLUE; x.fillRect(0, 0, w, h); x.strokeStyle = GOLD; x.lineWidth = 7; x.strokeRect(24, 24, w - 48, h - 48); x.lineWidth = 2; x.strokeRect(38, 38, w - 76, h - 76);
    x.fillStyle = GOLD; x.textAlign = 'center'; x.font = `700 62px ${FONT}`; x.fillText('Wuthering', w / 2, 180, 350); x.fillText('Heights', w / 2, 254, 350); x.font = '84px sans-serif'; x.fillText('♥', w / 2, 390); x.font = `32px ${FONT}`; x.fillText('Emily Brontë', w / 2, 510, 340);
  })); cover.position.set(0, HI / 2, T / 2 + 0.012);
  group.add(spine, cover); group.position.set(at.x, at.y, at.z); let u = 0;
  return {
    group,
    step(dt, out, calm) {
      const goal = out ? 1 : 0; if (u === goal) return; u = calm ? goal : Math.min(1, Math.max(0, u + Math.sign(goal - u) * dt / 1.3));
      const a = smooth(Math.min(1, u / 0.45)), b = smooth(Math.max(0, (u - 0.35) / 0.65));
      group.position.set(at.x - a * 1.5 - b * 0.7, at.y + b * 0.12, at.z); group.rotation.y = -b * Math.PI / 2;
    },
  };
}

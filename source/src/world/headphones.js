// The headphones on the desk. Put them on and a real song plays, in YouTube's own player.
import * as THREE from 'three';
import { Kit } from './kit.js';
import { song } from '../content.js';

const smooth = (x) => x * x * (3 - 2 * x);

export function makeHeadphones(scene, hot, x, y, z) {
  const k = new Kit(); k.torus(0.42, 0.05, '#fce0ee', 0, 0.28, 0, { arc: Math.PI }); k.torus(0.42, 0.028, '#d2f0e4', 0, 0.34, 0, { arc: Math.PI });
  for (const s of [-1, 1]) {
    k.cyl(0.26, 0.26, 0.15, '#fce0ee', s * 0.45, 0, 0, { r: [0, 0, Math.PI / 2], s: [1.2, 1, 1] }); k.torus(0.2, 0.075, '#fffaf4', s * 0.34, 0.075, 0, { r: [0, Math.PI / 2, 0], s: [1, 1.2, 1] }); k.torus(0.17, 0.014, '#ffb0d8', s * 0.535, 0.075, 0, { r: [0, Math.PI / 2, 0], s: [1, 1.2, 1], mat: 'lamp' });
    k.add(new THREE.ConeGeometry(0.2, 0.36, 4), '#fff8fb', { p: [s * 0.27, 0.86, 0], r: [0, 0.785, -s * 0.35], s: [1, 1, 0.5] }); k.add(new THREE.ConeGeometry(0.11, 0.22, 4), '#ffb4d8', { p: [s * 0.27, 0.84, 0.07], r: [0, 0.785, -s * 0.35], s: [1, 1, 0.5], mat: 'lamp' });
  }
  const group = new THREE.Group(), home = new THREE.Vector3(x, y, z), eye = new THREE.Vector3(); group.add(k.build()); group.position.copy(home);
  const touch = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.7, 0.9)); touch.visible = false; touch.position.y = 0.1; group.add(touch); scene.add(hot(group, 'headphones'));

  // the player, and a cushion at each side of the view while they are on
  const card = document.createElement('div'); card.id = 'song'; card.hidden = true;
  card.innerHTML = '<i class="cup l"></i><i class="cup r"></i><section aria-label="Now playing"><header><span></span><button class="pill icon" aria-label="Take the headphones off"><svg viewBox="0 0 24 24"><path class="wave" d="M6 6l12 12M18 6L6 18"/></svg></button></header><div></div></section>';
  card.querySelector('span').textContent = `${song.artist} - ${song.title}`; document.body.append(card);
  const slot = card.querySelector('section > div'); let on = false, u = 0;
  function play() {
    const f = document.createElement('iframe'), q = new URLSearchParams({ autoplay: 1, start: song.start, playsinline: 1, rel: 0, loop: 1, playlist: song.youtube });
    f.title = `${song.artist} - ${song.title}`; f.allow = 'autoplay; encrypted-media; picture-in-picture'; f.referrerPolicy = 'strict-origin-when-cross-origin'; f.src = `https://www.youtube-nocookie.com/embed/${song.youtube}?${q}`; slot.replaceChildren(f);
  }
  return {
    group, get on() { return on; }, closeButton: card.querySelector('button'),
    wear(v) { if (on === v) return; on = v; card.hidden = !on; if (on) play(); else slot.replaceChildren(); },
    step(dt, cam, calm) {
      const goal = on ? 1 : 0; if (u === goal) return; u = calm ? goal : Math.min(1, Math.max(0, u + Math.sign(goal - u) * dt / 0.9)); const e = smooth(u);
      eye.copy(cam.position); eye.y += 0.35; group.position.lerpVectors(home, eye, e); group.position.y += Math.sin(e * Math.PI) * 0.5; group.rotation.y = e * 0.3; group.scale.setScalar(1 + e * 0.5); group.visible = u < 0.97;
    },
  };
}

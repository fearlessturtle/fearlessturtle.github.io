// The dressing table. The mirror shows the rider for real, and you paint on her face with what lies on the table.
import * as THREE from 'three';
import { Kit } from './kit.js';
import { makeHero, makeup } from './hero.js';
import { audio } from '../audio.js';

const H = Math.PI / 2;
// how: 'dab' covers, 'mist' builds up softly, 'dust' sprinkles, 'wipe' cleans. size is in pixels of the face.
export const TOOLS = [
  ...['#e8457c', '#ff7d8e', '#b04a9a', '#ff9d7a'].map((c) => ({ kind: 'lipstick', c, how: 'dab', size: 1.1 })), ...['#ff9dbb', '#ffb493'].map((c) => ({ kind: 'blush', c, how: 'mist', size: 3.6 })),
  ...['#a98bff', '#7fc0ff', '#7fdcb8', '#ff9ed6'].map((c) => ({ kind: 'shadow', c, how: 'mist', size: 2.3 })), { kind: 'liner', c: '#33205a', how: 'dab', size: 0.6 }, { kind: 'glitter', c: '#ffe08a', how: 'dust', size: 3 }, { kind: 'wipe', c: '#ffffff', how: 'wipe', size: 3 },
];
const Z = [2.3, 1.98, 1.66, 1.34, 0.85, 0.27, -0.3, -0.66, -1.02, -1.38, -1.75, -2.1, -2.5];

export function makeVanity(scene, hot, { x, y, z, mirror }) { // x, y, z: the front edge of the table top
  const items = TOOLS.map((t, i) => {
    const k = new Kit();
    if (t.kind === 'lipstick') { k.cyl(0.095, 0.095, 0.24, ['#cfe0ff', '#fff0c4', '#d9ccff', '#c6efdc'][i], 0, 0, 0, { mat: 'gloss', seg: 18 }); k.cyl(0.075, 0.075, 0.1, '#ffe6b0', 0, 0.24, 0, { mat: 'metal', seg: 18 }); k.cyl(0.03, 0.062, 0.2, t.c, 0, 0.34, 0, { mat: 'gloss', seg: 18 }); }
    if (t.kind === 'blush') { k.cyl(0.27, 0.27, 0.09, i % 2 ? '#d9ccff' : '#c6efdc', 0, 0, 0, { mat: 'gloss' }); k.cyl(0.21, 0.21, 0.02, t.c, 0, 0.085, 0, { mat: 'matte' }); }
    if (t.kind === 'shadow') { k.box(0.5, 0.07, 0.36, '#fff8ef', 0, 0, 0, { round: 0.02 }); k.box(0.36, 0.03, 0.27, t.c, 0, 0.06, 0, { mat: 'matte', round: 0.01 }); }
    if (t.kind === 'liner') { k.cyl(0.13, 0.13, 0.12, '#ffd9c8', 0, 0, 0, { seg: 18 }); k.cyl(0.04, 0.04, 0.5, '#6b4fa8', 0, 0.1, 0, { seg: 10 }); k.cyl(0.004, 0.04, 0.12, t.c, 0, 0.6, 0, { seg: 10 }); }
    if (t.kind === 'glitter') { k.cyl(0.15, 0.15, 0.26, '#ffe9a8', 0, 0, 0, { mat: 'soft', seg: 20 }); k.cyl(0.16, 0.16, 0.09, '#cfe0ff', 0, 0.26, 0, { mat: 'gloss', seg: 20 }); }
    if (t.kind === 'wipe') for (let n = 0; n < 4; n++) k.cyl(0.19, 0.19, 0.05, '#ffffff', 0, n * 0.055, 0, { mat: 'cloth', seg: 24 });
    const g = k.build(); g.position.set(x, y, z + Z[i]); g.add(Object.assign(new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.8, 0.33)), { visible: false })); scene.add(hot(g, 'tool:' + i)); return g;
  });
  const dot = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.03, 8, 28).rotateX(H), new THREE.MeshBasicMaterial({ color: '#ff8fc4' })); scene.add(dot);

  // the reflection: the same girl in a room of her own, looked at from the front
  const target = new THREE.WebGLRenderTarget(512, 512, { type: THREE.HalfFloatType, samples: 4 }), own = new THREE.Scene(), cam = new THREE.PerspectiveCamera(25, 1, 0.1, 20), wall = document.createElement('canvas'); wall.width = wall.height = 64;
  { const q = wall.getContext('2d'), g = q.createLinearGradient(0, 0, 64, 64); g.addColorStop(0, '#d3f0e2'); g.addColorStop(0.5, '#e6dcfb'); g.addColorStop(1, '#cfe4fb'); q.fillStyle = g; q.fillRect(0, 0, 64, 64); own.background = new THREE.CanvasTexture(wall); own.background.colorSpace = THREE.SRGBColorSpace; }
  const twin = makeHero({ value: 0 }); own.add(twin.root); cam.position.set(0, 2.36, 3.35); cam.lookAt(0, 2.36, 0); cam.updateMatrixWorld();
  const glass = new THREE.Mesh(new THREE.CircleGeometry(1.5, 56), new THREE.MeshBasicMaterial({ map: target.texture })); target.texture.wrapS = THREE.RepeatWrapping; target.texture.repeat.x = -1; target.texture.offset.x = 1; glass.position.copy(mirror); glass.rotation.y = H; glass.updateMatrixWorld(); scene.add(hot(glass, 'mirror'));

  const brush = new Kit(); brush.cyl(0.035, 0.05, 0.8, '#d9ccff', 0, 0.2, 0, { mat: 'gloss', seg: 12 }); brush.cyl(0.055, 0.055, 0.12, '#ffe6b0', 0, 0.1, 0, { mat: 'metal', seg: 12 }); const wand = brush.build(), tip = new THREE.Mesh(new THREE.SphereGeometry(0.075, 14, 10).scale(1, 1.4, 1), new THREE.MeshBasicMaterial()); wand.add(tip); wand.rotation.set(0.5, 0, -0.75); wand.visible = false; scene.add(wand);
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(); let tool = 0, last = null, sound = 0;
  const choose = (i) => { tool = i; tip.material.color.set(TOOLS[i].c); audio.tone('sine', 660 + i * 30, 900 + i * 30, 0.12, 0.08); }; tip.material.color.set(TOOLS[0].c);
  return {
    choose, get tool() { return tool; },
    // where on her face a point of the mirror is, in pixels of the makeup
    face(uv) { ndc.set(1 - uv.x * 2, uv.y * 2 - 1); twin.root.updateMatrixWorld(true); ray.setFromCamera(ndc, cam); const hit = ray.intersectObject(twin.face)[0]; return hit ? { x: hit.uv.x * makeup.w, y: (1 - hit.uv.y) * makeup.h } : null; },
    hover(point) { wand.visible = !!point; if (point) wand.position.copy(point).x += 0.12; },
    stroke(uv) { const p = this.face(uv); if (p) { makeup.paint(TOOLS[tool], last ?? p, p); if (sound <= 0) { sound = 0.12; audio.tone('sine', 1200 + Math.random() * 300, 900, 0.06, 0.025); } } last = p; },
    lift() { if (last) makeup.save(); last = null; },
    step(renderer, dt, t, active) {
      sound -= dt; items.forEach((g, i) => { g.position.y += (y + (active && i === tool ? 0.16 : 0) - g.position.y) * 0.2; }); dot.visible = active; dot.position.set(x, y + 0.03, z + Z[tool]); if (!active) wand.visible = false;
      twin.pose(dt, t, 'still'); renderer.setRenderTarget(target); renderer.render(own, cam); renderer.setRenderTarget(null);
    },
  };
}

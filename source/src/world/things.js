// Everything around the desk that you can pick up or press. A thing flies into your hand
// and does its trick; click it again for more, drag to turn it, click elsewhere to put it back.
import * as THREE from 'three';
import { Kit, rng } from './kit.js';
import { paint, plush } from './room.js';

const FONT = 'Consolas, "Cascadia Code Variable", monospace', H = Math.PI / 2, HAND = 2.4;
const smooth = (x) => x * x * (3 - 2 * x), rand = (a, b) => a + Math.random() * (b - a), pickOne = (a) => a[Math.floor(Math.random() * a.length)];
const PINKS = ['#ff8fc4', '#ffb4d8', '#c6a6ff'], PASTEL = ['#ffb4d8', '#c6b6ff', '#a9dcff', '#b4efd4', '#ffe0a8'];
const NOVELS = [
  { c: '#fffaf4', ink: '#6a4f9a', title: ['Frankenstein'], by: 'Mary Shelley', line: 'Beware; for I am fearless, and therefore powerful.' },
  { c: '#d2f0e4', ink: '#2f6a55', title: ['Pride and', 'Prejudice'], by: 'Jane Austen', line: 'You must allow me to tell you how ardently I admire and love you.' },
  { c: '#f8bad6', ink: '#8a2f5c', title: ['Jane Eyre'], by: 'Charlotte Brontë', line: 'I am no bird; and no net ensnares me.' },
];
const wrap = (x, text, w) => { const out = ['']; for (const word of text.split(' ')) { const t = (out[out.length - 1] + ' ' + word).trim(); if (x.measureText(t).width > w) out.push(word); else out[out.length - 1] = t; } return out; };

export function makeThings(scene, hot) {
  const list = new Map(), env = {}, eye = new THREE.Vector3(), side = new THREE.Vector3(), up = new THREE.Vector3(), q = new THREE.Quaternion(), e3 = new THREE.Euler(), tmp = new THREE.Vector3();
  let held = null, spinX = 0, spinY = 0, now = 0;

  // ── small things that fly: hearts, drops, bubbles, flames ──
  const hs = new THREE.Shape(); for (let i = 0; i <= 30; i++) { const a = (i / 30) * Math.PI * 2; hs[i ? 'lineTo' : 'moveTo'](Math.sin(a) ** 3, (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) / 16); }
  const shapes = { heart: new THREE.ShapeGeometry(hs), ball: new THREE.SphereGeometry(1, 10, 8), note: new THREE.ShapeGeometry([new THREE.Shape([[-0.1, -0.6], [0.1, -0.6], [0.1, 0.5], [0.7, 0.2], [0.7, 0.5], [0.1, 0.9], [-0.1, 0.9]].map((p) => new THREE.Vector2(...p))), new THREE.Shape(Array.from({ length: 14 }, (_, i) => new THREE.Vector2(-0.3 + Math.cos(i * 0.449) * 0.4, -0.65 + Math.sin(i * 0.449) * 0.28)))]) };
  const bits = Array.from({ length: 48 }, () => { const m = new THREE.Mesh(shapes.ball, new THREE.MeshBasicMaterial({ transparent: true, side: THREE.DoubleSide, depthWrite: false })); m.visible = false; scene.add(m); return { m, v: new THREE.Vector3(), life: 0, len: 1, g: 0, s: 1 }; }); let nextBit = 0;
  function puff(shape, color, at, v, { size = 0.05, len = 1.2, g = 0, alpha = 1 } = {}) { const b = bits[nextBit = (nextBit + 1) % bits.length]; b.m.geometry = shapes[shape]; b.m.material.color.set(color); b.m.position.copy(at); b.v.copy(v); b.life = b.len = len; b.g = g; b.s = size; b.a = alpha; b.m.visible = true; }
  const spray = (n, shape, colors, at, o = {}) => { for (let i = 0; i < n; i++) puff(shape, pickOne(colors), tmp.copy(at).addScaledVector(side, rand(-0.12, 0.12)), new THREE.Vector3().addScaledVector(side, rand(-0.7, 0.7)).addScaledVector(up, rand(0.3, 1)), { size: rand(0.03, 0.07), len: rand(0.9, 1.6), ...o }); };
  const beep = (...a) => env.audio.tone(...a), soundOn = () => { if (!env.audio.on) { env.audio.toggle(); env.pressed(); } };
  const spotOn = (t, x, y, z) => t.group.localToWorld(new THREE.Vector3(x, y, z));

  // ── things you can take. `at` is the middle of the thing, `tilt` how it lies in the hand ──
  function thing(id, inner, at, o) {
    const group = new THREE.Group(); group.add(inner); group.position.set(...at); group.rotation.y = o.turn ?? 0; scene.add(hot(group, 'thing:' + id));
    const t = { id, group, inner, home: group.position.clone(), rest: group.quaternion.clone(), base: group.scale.x, size: 1, tilt: [0.12, 0, 0], shift: [0, 0], wait: 0.75, u: 0, squash: 0, ...o }; list.set(id, t); return t;
  }
  const squeeze = (t) => { t.squash = 1; }, SEE = '#33294d';

  // plush animals: a squeeze and some hearts, and the little dragon breathes pastel fire
  const pet = (id, args, at, turn, scale, size, act) => { const g = plush(...args); g.scale.setScalar(scale); g.position.y = -0.95 * scale; const w = new THREE.Group(); w.add(g); return thing(id, w, [at[0], at[1] + 0.95 * scale, at[2]], { turn, size, act }); };
  pet('cat', ['#fff0f7', '#ffb4d8', 'cat'], [-4.55, 3.18, 1], 0.5, 0.55, 1.1, (t) => { squeeze(t); beep('sine', 980, 1500, 0.09, 0.16); beep('sine', 1500, 900, 0.14, 0.14, 0.1); spray(9, 'heart', PINKS, spotOn(t, 0, 0.35, 0.3)); });
  pet('dragon', ['#c9b4ff', '#ffd6ee', 'dragon'], [4.95, 6.31, -0.75], -0.35, 0.95, 0.62, (t) => { squeeze(t); env.audio.roar(); t.fire = 0.9; });

  // the cup: every click is a sip, and an empty cup fills up again
  { const k = new Kit(), pts = [[0, 0], [0.2, 0], [0.23, 0.04], [0.24, 0.5], [0.225, 0.51], [0.21, 0.48], [0.2, 0.06], [0, 0.05]].map(([a, b]) => new THREE.Vector2(a, b)); k.add(new THREE.LatheGeometry(pts, 40), '#f4d3e2', { p: [0, -0.25, 0] }); k.torus(0.14, 0.032, '#f4d3e2', 0.232, 0.01, 0, { arc: Math.PI, r: [0, 0, -H] });
    const g = k.build(), drink = new THREE.Mesh(new THREE.CircleGeometry(0.205, 32).rotateX(-H), new THREE.MeshStandardMaterial({ color: '#8f5f4c', roughness: 0.3 })); drink.position.y = 0.16; g.add(drink);
    thing('cup', g, [3.35, 3.43, 0.75], { size: 1.3, tilt: [0.66, 0.5, 0], level: 4, act(t) { if (t.level > 0) { t.level--; t.sip = 1; for (let i = 0; i < 3; i++) beep('sine', 260 + i * 60, 180, 0.09, 0.16, 0.2 + i * 0.14); } else { t.level = 4; beep('sine', 300, 900, 0.7, 0.12); spray(8, 'heart', PINKS, spotOn(t, 0, 0.3, 0)); } },
      step(t, dt, inHand) { const y = -0.19 + t.level * 0.0875; drink.position.y += (y - drink.position.y) * Math.min(1, dt * 4); drink.scale.setScalar(0.9 + (drink.position.y + 0.2) * 0.25); t.sip = Math.max(0, (t.sip ?? 0) - dt / 1.1); t.lean = Math.sin(smooth(t.sip) * Math.PI) * 0.75; t.steam = (t.steam ?? 0) - dt; if (t.level && t.steam < 0) { t.steam = inHand ? 0.22 : 0.7; puff('ball', '#ffffff', spotOn(t, rand(-0.1, 0.1), 0.26, rand(-0.1, 0.1)), new THREE.Vector3(rand(-0.06, 0.06), 0.35, 0), { size: 0.045, len: 1.3, alpha: 0.16 }); } } }); }

  // three novels; the cover opens on a line
  const novels = NOVELS.map((n, i) => {
    const k = new Kit(), w = 1.05, l = 1.5, T = 0.15; k.box(w, 0.025, l, n.c, 0, -T / 2, 0, { round: 0.01 }); k.box(0.03, T, l, n.c, -w / 2 + 0.015, -T / 2, 0, { round: 0.01 }); k.box(w - 0.06, T - 0.05, l - 0.06, '#fffdf6', 0.01, -T / 2 + 0.025, 0, { round: 0.008 });
    const g = k.build(), sheet = (draw) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).rotateX(-H), new THREE.MeshStandardMaterial({ roughness: 0.85, map: paint(420, 600, draw) })); return m; };
    const page = sheet((x, W, L) => { x.fillStyle = '#fffdf6'; x.fillRect(0, 0, W, L); x.fillStyle = SEE; x.textAlign = 'center'; x.font = `34px ${FONT}`; const rows = wrap(x, n.line, 340); rows.forEach((r, j) => x.fillText(r, W / 2, L / 2 - (rows.length - 1) * 24 + j * 48 - 20)); x.fillStyle = n.ink; x.font = `24px ${FONT}`; x.fillText(n.by, W / 2, L - 70, 360); });
    page.scale.set(w - 0.07, 1, l - 0.07); page.position.set(0.01, T / 2 - 0.022, 0); g.add(page);
    const lid = new THREE.Group(), kl = new Kit(); kl.box(w, 0.022, l, n.c, w / 2, 0, 0, { round: 0.01 }); lid.add(kl.build()); lid.position.set(-w / 2, T / 2 - 0.018, 0); const front = sheet((x, W, L) => { x.fillStyle = n.c; x.fillRect(0, 0, W, L); x.strokeStyle = n.ink; x.lineWidth = 5; x.strokeRect(24, 24, W - 48, L - 48); x.fillStyle = n.ink; x.textAlign = 'center'; x.font = `700 48px ${FONT}`; n.title.forEach((r, j) => x.fillText(r, W / 2, 210 + j * 60, 340)); x.font = '60px sans-serif'; x.fillText('♥', W / 2, 400); x.font = `28px ${FONT}`; x.fillText(n.by, W / 2, 520, 340); }); front.scale.set(w - 0.01, 1, l - 0.01); front.position.set(w / 2, 0.024, 0); lid.add(front); g.add(lid);
    return thing('novel' + i, g, [-4.85, 3.255 + i * 0.16, -0.1], { turn: H + 0.14 * (i - 1) + 0.1, size: 0.82, tilt: [H - 0.15, 0, 0], shift: [0.22, 0], wait: 1.3, act(t) { t.open = !t.open; beep('triangle', 900, 300, 0.12, 0.05); }, step(t, dt) { if (held !== t) t.open = false; const a = t.open ? 2.75 : 0; lid.rotation.z += (a - lid.rotation.z) * Math.min(1, dt * 6); } });
  });

  // the mouse: a click changes the wallpaper on the computer
  { const k = new Kit(); k.ball(0.27, '#fffaf4', 0, 0, 0, { s: [0.72, 0.62, 1.3], mat: 'gloss', seg: 36 }); k.box(0.035, 0.05, 0.14, '#ff8fc4', 0, 0.128, -0.19, { mat: 'soft' }); k.box(0.006, 0.02, 0.26, '#b79bd0', 0, 0.13, -0.17, { round: 0 }); const touch = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.4, 0.8)); touch.visible = false; const g = k.build(); g.add(touch);
    thing('mouse', g, [2.45, 3.25, 0.42], { size: 0.95, tilt: [0.95, 0.25, 0], shift: [0.62, -0.5], act(t) { squeeze(t); beep('square', 2200, 1400, 0.03, 0.08); if (!env.desktop.minimised) { env.desktop.minimise(); t.mine = true; } env.desktop.wallpaper(); }, back(t) { if (t.mine) env.desktop.restore(); t.mine = false; } }); }

  // the speakers play and stop the music, and their cones move with it
  for (const [n, x] of [['speakerL', -3.55], ['speakerR', 3.45]]) {
    const k = new Kit(); k.box(0.78, 1.35, 0.8, '#fffaf4', 0, -0.675, 0, { round: 0.06 }); k.torus(0.25, 0.022, '#ffb0d8', 0, -0.295, 0.41, { mat: 'lamp' }); k.cyl(0.1, 0.1, 0.05, '#f6cde0', 0, 0.315, 0.39, { r: [H, 0, 0], mat: 'metal' });
    const g = k.build(), c = new Kit(); c.add(new THREE.SphereGeometry(0.23, 24, 10, 0, 6.3, 0, 1.1), '#cbbdf2', { r: [H, 0, 0] }); const cone = c.build(); cone.position.set(0, -0.295, 0.21); g.add(cone);
    thing(n, g, [x, 3.855, -1.35], { size: 0.66, tilt: [0.1, -0.45, 0], act(t) { squeeze(t); env.music(); }, step(t, dt, inHand, music) { const v = music ? music.levels()[2] / 255 : 0; cone.position.z = 0.21 + v * 0.13; cone.scale.setScalar(1 + v * 0.12); t.sing = (t.sing ?? 0) - dt; if (v > 0.25 && t.sing < 0) { t.sing = inHand ? 0.35 : 0.9; puff('note', pickOne(PASTEL), spotOn(t, rand(-0.2, 0.2), 0.2, 0.5), new THREE.Vector3(rand(-0.3, 0.3), 0.55, 0.15), { size: inHand ? 0.07 : 0.13, len: 1.7 }); } } });
  }

  // the plant: water it, and it blossoms
  { const k = new Kit(), leaves = []; k.cyl(0.85, 0.62, 1.7, '#fce0ee', 0, 0, 0, { seg: 48 }); k.cyl(0.78, 0.78, 0.05, '#fffaf4', 0, 1.6, 0, { mat: 'matte' });
    for (let i = 0; i < 15; i++) { const a = i * 2.4, h = 2.7 + (i % 5) * 0.62, c = Math.cos(a), s = Math.sin(a) * 0.7, R = 0.9 + (i % 3) * 0.35; k.tube([[0, 1.6, 0], [c * 0.3, h * 0.8, s * 0.3], [c * R, h, s * R]], 0.035, '#cbbdf2', { seg: 12, end: 0.02 }); const g = new THREE.PlaneGeometry(1.05, 0.66, 8, 4), P = g.attributes.position; for (let j = 0; j < P.count; j++) { const x = P.getX(j) / 1.05 + 0.5, y = P.getY(j) / 0.33; P.setXYZ(j, x * 1.05, y * 0.36 * Math.sin(Math.PI * Math.min(1, x * 0.93 + 0.05)) ** 0.75, Math.abs(y) * 0.07 - x * x * 0.32); } g.rotateX(-H); g.computeVertexNormals(); k.add(g, '#b4c0ff', { p: [c * R, h, s * R], r: [0, -Math.atan2(s, c), 0.15], mat: 'leaf' }); leaves.push([c * R, h + 0.08, s * R]); }
    const g = k.build(); g.position.y = -2.2; const buds = leaves.map((p, i) => { const f = new Kit(); for (let j = 0; j < 5; j++) { const a = j * 1.257; f.ball(0.15, PASTEL[[0, 4, 3][i % 3]], Math.cos(a) * 0.17, 0, Math.sin(a) * 0.17, { s: [1, 0.45, 1], seg: 10 }); } f.ball(0.1, '#fff3c4', 0, 0.05, 0, { seg: 10 }); const b = f.build(); b.position.set(...p); b.rotation.set(0.5, i, 0.3); b.visible = false; g.add(b); return b; });
    thing('plant', g, [-7.6, 2.2, -1.4], { size: 0.235, bloom: 0, act(t) { for (let i = 0; i < 16; i++) puff('ball', pickOne(['#8fd0ff', '#b8e4ff']), spotOn(t, rand(-1.4, 1.4), 3.4, rand(-0.6, 0.6)), new THREE.Vector3(0, -0.2, 0), { size: 0.022, len: 0.8, g: 2.2 }); for (let i = 0; i < 5; i++) beep('sine', rand(900, 1700), 700, 0.08, 0.07, i * 0.09); t.goal = t.goal >= 1 ? 0.34 : Math.min(1, (t.goal ?? 0) + 0.34); },
      step(t, dt) { t.bloom += ((t.goal ?? 0) - t.bloom) * Math.min(1, dt * 1.6); buds.forEach((b, i) => { const s = Math.max(0, Math.min(1, t.bloom * 16 - i)); b.visible = s > 0.02; b.scale.setScalar(Math.max(0.01, smooth(s))); }); } }); }

  // ── things that stay where they are ──
  // the panels on the wall are a small xylophone
  const NOTES = [523, 587, 659, 784, 880, 1047, 1319, 440, 1175], hex = new THREE.CylinderGeometry(0.52, 0.52, 0.09, 6).rotateX(H);
  const panels = [[0, 0], [1, 0], [2, 0], [0.5, 1], [1.5, 1], [2.5, 1], [1, 2], [2, -1], [3, 0]].map(([a, b], i) => { const m = new THREE.Mesh(hex, new THREE.MeshBasicMaterial()); m.position.set(-4.15 + a * 0.98, 9.05 + b * 0.85, -3); m.userData.c = (i * 3) % 4; m.material.color.set(PASTEL[m.userData.c]); scene.add(hot(m, 'hex:' + i)); return { m, flash: 0 }; });
  // the light bar above the monitor
  const LAMPS = [['#c9b8ff', 1, '#fff1ea'], ['#ffcf8a', 3.4, '#ffd9a0'], ['#ff8fcb', 3, '#ffb4dc'], ['#7fc4ff', 3, '#b8e0ff'], ['#c9b8ff', 0, '#a79bb8']]; let lamp = 0; const bulb = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.035, 0.055), new THREE.MeshBasicMaterial({ color: LAMPS[0][2] })); bulb.position.set(0, 7.03, -0.77); scene.add(bulb);
  const box = (act, w, h, d, x, y, z) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d)); m.position.set(x, y, z); m.updateMatrixWorld(); hot(m, act); }; box('bar', 3.1, 0.24, 0.3, 0, 7.06, -0.78); box('pc', 1.8, 3.06, 2.56, 4.95, 4.75, -0.95); box('window', 5.7, 8.4, 0.1, -8.4, 7.3, -3.5);
  // turbo: the fans race and their rings run through the rainbow
  let turbo = false; const rings = [[4.63, 5.33, -1.9, 0.3], [5.3, 3.76, 0.2, 0.38], [5.3, 4.73, 0.2, 0.38], [5.3, 5.7, 0.2, 0.38]].map(([x, y, z, r]) => { const m = new THREE.Mesh(new THREE.TorusGeometry(r, 0.045, 8, 48), new THREE.MeshBasicMaterial()); m.position.set(x, y, z); m.visible = false; scene.add(m); return m; });
  // the weather outside: clear, rain, a rainbow, snow
  let sky = 0; const N = 220, r = rng(5), drops = Array.from({ length: N }, () => [-12.2 + r() * 7.6, 2.6 + r() * 9.4, -5.35 + r() * 1.5, 0.7 + r() * 0.6]);
  const rainG = new THREE.BufferGeometry(), rainP = new Float32Array(N * 6); rainG.setAttribute('position', new THREE.BufferAttribute(rainP, 3)); const rain = new THREE.LineSegments(rainG, new THREE.LineBasicMaterial({ color: '#e4f4ff', transparent: true, opacity: 0 })); rain.frustumCulled = false; scene.add(rain);
  const flake = paint(32, 32, (x) => { x.fillStyle = '#fff'; x.beginPath(); x.arc(16, 16, 13, 0, 7); x.fill(); }), snowG = new THREE.BufferGeometry(), snowP = new Float32Array(N * 3); snowG.setAttribute('position', new THREE.BufferAttribute(snowP, 3)); const snow = new THREE.Points(snowG, new THREE.PointsMaterial({ map: flake, size: 0.19, transparent: true, opacity: 0, depthWrite: false })); snow.frustumCulled = false; scene.add(snow);
  const cloud = new THREE.Mesh(new THREE.PlaneGeometry(8.6, 10), new THREE.MeshBasicMaterial({ color: '#7f90b8', transparent: true, opacity: 0, depthWrite: false })); cloud.position.set(-8.4, 7.2, -5.45); scene.add(cloud);
  const bow = new THREE.Mesh(new THREE.PlaneGeometry(7.4, 5), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, map: paint(512, 346, (x) => { ['#ff9fb8', '#ffc79a', '#fff0a0', '#a8ecc0', '#9fd2ff', '#c8b0ff'].forEach((c, i) => { x.strokeStyle = c; x.lineWidth = 15; x.beginPath(); x.arc(256, 340, 236 - i * 14, Math.PI, 0); x.stroke(); }); }) })); bow.position.set(-8.4, 6.6, -5.42); scene.add(bow);
  const veil = [cloud.material, bow.material, rain.material, snow.material], WEATHER = [[0, 0, 0, 0], [0.42, 0, 0.75, 0], [0, 0.85, 0, 0], [0.5, 0, 0, 1]];

  function put() { if (!held) return; held.back?.(held); held = null; }
  return {
    env, list, get held() { return held?.id ?? null; }, get turbo() { return turbo; }, get lamp() { return LAMPS[lamp]; }, get sky() { return sky; }, put,
    // drag: turn what you hold
    spin(dx, dy) { spinY += dx * 0.01; spinX = Math.max(-1.3, Math.min(1.3, spinX + dy * 0.008)); },
    // returns true when the click was for one of these
    use(act) {
      if (held && act !== 'thing:' + held.id) { const was = act?.startsWith('thing:'); put(); beep('triangle', 500, 260, 0.12, 0.08); if (!was) return true; }
      if (act?.startsWith('thing:')) { const t = list.get(act.slice(6)); if (held === t) { if (t.u > 0.7) { t.due = 0; t.act(t); } return true; } held = t; spinX = spinY = 0; t.due = t.wait; env.audio.hop(); return true; }
      if (act?.startsWith('hex:')) { soundOn(); const i = +act.slice(4), p = panels[i]; p.flash = 1; p.m.userData.c = (p.m.userData.c + 1) % PASTEL.length; beep('sine', NOTES[i], NOTES[i], 0.9, 0.22); beep('triangle', NOTES[i] * 2, NOTES[i] * 2, 0.4, 0.06); return true; }
      if (act === 'bar') { lamp = (lamp + 1) % LAMPS.length; bulb.material.color.set(LAMPS[lamp][2]); beep('square', 1500, 1100, 0.03, 0.06); return true; }
      if (act === 'pc') { turbo = !turbo; beep('sawtooth', turbo ? 90 : 420, turbo ? 420 : 80, 0.8, 0.07); return true; }
      if (act === 'window') { sky = (sky + 1) % WEATHER.length; if (sky === 1) for (let i = 0; i < 14; i++) beep('sine', rand(1200, 2200), 900, 0.05, 0.04, i * 0.07); else env.audio.chime(); return true; }
      return false;
    },
    step(dt, t, cam, calm, music) {
      now = t; side.set(1, 0, 0).applyQuaternion(cam.quaternion); up.set(0, 1, 0).applyQuaternion(cam.quaternion); const fit = Math.min(1, cam.aspect * 1.25);
      novels.forEach((n, i) => { n.home.y += (3.255 + 0.16 * novels.slice(0, i).filter((m) => m !== held).length - n.home.y) * Math.min(1, dt * 9); });
      for (const o of list.values()) {
        const inHand = o === held, goal = inHand ? 1 : 0; if (o.u !== goal) o.u = calm ? goal : Math.max(0, Math.min(1, o.u + Math.sign(goal - o.u) * dt / 0.6));
        if (inHand && o.due > 0 && (o.due -= dt) <= 0) o.act(o);
        o.squash = Math.max(0, o.squash - dt / 0.45); const e = smooth(o.u), z = Math.sin(o.squash * Math.PI * 2) * o.squash * 0.22;
        if (o.u > 0 || o.squash > 0 || o.list || o.home.y !== o.group.position.y) {
          cam.getWorldDirection(eye); eye.multiplyScalar(HAND).add(cam.position).addScaledVector(side, o.shift[0] * fit).addScaledVector(up, o.shift[1] * fit - 0.04 + (calm ? 0 : Math.sin(t * 1.6) * 0.015));
          e3.set(o.tilt[0] + spinX + (o.lean ?? 0), o.tilt[1] + spinY + (calm ? 0 : Math.sin(t * 0.9) * 0.07), o.tilt[2]); if (inHand) (o.grip ??= new THREE.Quaternion()).setFromEuler(e3); q.copy(cam.quaternion).multiply(o.grip ?? o.rest);
          o.group.position.lerpVectors(o.home, eye, e); o.group.position.y += Math.sin(e * Math.PI) * 0.25; o.group.quaternion.slerpQuaternions(o.rest, q, e); const s = 1 + (o.size * fit - 1) * e; o.group.scale.set(s * (1 + z), s * (1 - z), s * (1 + z));
        }
        o.step?.(o, dt, inHand && o.u > 0.8, music);
        if (o.fire > 0) { o.fire -= dt; const m = spotOn(o, 0, 0.15, 0.6), f = tmp.set(0, 0, 1).transformDirection(o.group.matrixWorld).clone(); for (let i = 0; i < 2; i++) puff('ball', pickOne(['#ff9f7a', '#ffd27a', '#ff8fc4', '#a9b4ff']), m, f.clone().multiplyScalar(rand(0.5, 1)).addScaledVector(side, rand(-0.35, 0.35)).addScaledVector(up, rand(-0.45, 0.1)), { size: rand(0.03, 0.06), len: 0.8 }); }
      }
      for (const b of bits) if (b.life > 0) { b.life -= dt; if (b.life <= 0) { b.m.visible = false; continue; } b.v.y -= b.g * dt; b.m.position.addScaledVector(b.v, dt); b.m.quaternion.copy(cam.quaternion); const k = b.life / b.len; b.m.scale.setScalar(b.s * Math.min(1, (1 - k) * 6 + 0.2)); b.m.material.opacity = b.a * Math.min(1, k * 2); }
      for (const p of panels) { p.flash = Math.max(0, p.flash - dt * 1.6); p.m.material.color.set(PASTEL[p.m.userData.c]).multiplyScalar(1 + p.flash * 1.3); p.m.position.z = -3 + Math.sin(p.flash * Math.PI) * 0.16; }
      rings.forEach((m, i) => { m.visible = turbo; if (turbo) m.material.color.setHSL((t * 0.35 + i * 0.16) % 1, 0.95, 0.68).multiplyScalar(1.5); });
      veil.forEach((m, i) => { const g = WEATHER[sky][i]; m.opacity += (g - m.opacity) * Math.min(1, dt * 1.8); }); rain.visible = rain.material.opacity > 0.01; snow.visible = snow.material.opacity > 0.01; cloud.visible = cloud.material.opacity > 0.01; bow.visible = bow.material.opacity > 0.01;
      if (rain.visible || snow.visible) drops.forEach((d, i) => { d[1] -= dt * d[3] * (sky === 1 || rain.material.opacity > 0.3 ? 11 : 1.1); if (d[1] < 2.6) d[1] += 9.4; const x = d[0] + (snow.visible ? Math.sin(t + i) * 0.18 : 0); rainP.set([d[0], d[1], d[2], d[0] + 0.04, d[1] + 0.5, d[2]], i * 6); snowP.set([x, d[1], d[2]], i * 3); }), rainG.attributes.position.needsUpdate = snowG.attributes.position.needsUpdate = true;
    },
  };
}

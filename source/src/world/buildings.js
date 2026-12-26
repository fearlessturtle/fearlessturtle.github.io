// One function per building. Each is modelled facing +z, around its own origin,
// and returns { group, colliders, update?, height }.
//   colliders: boxes { x, z, hx, hz } you cannot fly through
//   height:    where the camera looks
import * as THREE from 'three';
import { Kit, sign, board, mats, night } from './kit.js';

const CREAM = '#eceffa', INK = '#0d1018', WOOD = '#2a3046', STONE = '#20242f';
const loader = new THREE.TextureLoader();

function place(mesh, x, y, z, ry = 0, rx = 0) { mesh.position.set(x, y, z); mesh.rotation.set(rx, ry, 0); return mesh; }

// ── NeuroScope: a lab with a neuron under a glass dome ──────
function lab(plot) {
  const k = new Kit(), c = plot.color;
  k.box(10.4, 0.35, 8.6, STONE, 0, 0, 0.2);
  k.box(8, 3.7, 4.2, '#f7f4ee', -0.2, 0.35, -1.6, { round: 0.35 });
  k.box(8.3, 0.4, 4.5, c, -0.2, 3.9, -1.6, { round: 0.18 });
  k.box(8.1, 0.28, 4.3, INK, -0.2, 0.35, -1.6);
  // door and windows
  k.box(1.7, 2.3, 0.2, INK, 2.2, 0.35, 0.5); k.box(1.35, 2, 0.12, '#8fd8ff', 2.2, 0.4, 0.6, { mat: 'glow', round: 0 });
  k.box(0.08, 2, 0.2, INK, 2.2, 0.4, 0.62, { round: 0 });
  // dome
  k.cyl(2.35, 2.5, 0.5, '#e3e6ee', -0.2, 4.3, -1.6, { seg: 36 });
  k.torus(2.3, 0.1, c, -0.2, 4.82, -1.6, { r: [Math.PI / 2, 0, 0], seg: 48 });
  k.add(new THREE.SphereGeometry(2.25, 36, 18, 0, Math.PI * 2, 0, Math.PI / 2), '#fff', { p: [-0.2, 4.8, -1.6], mat: 'glass' });
  for (let i = 0; i < 4; i++) k.torus(2.26, 0.035, '#ffffff', -0.2, 4.8, -1.6, { r: [0, (i * Math.PI) / 4, 0], arc: Math.PI, seg: 32 });
  // servers and antenna
  k.box(1.1, 0.9, 1.2, '#c9cfdc', 3, 4.3, -2.2); k.cyl(0.05, 0.05, 2.4, INK, 3.3, 5.1, -2.2, { seg: 6 });
  k.ball(0.14, '#5c8dff', 3.3, 7.6, -2.2, { mat: 'glow' });
  // electrode array
  k.box(7.4, 0.35, 2.7, '#20264a', -0.9, 0.35, 2.6, { round: 0.1 });
  const contacts = [];
  for (let i = 0; i < 9; i++) for (let j = 0; j < 3; j++) {
    const x = -4.1 + i * 0.8, z = 1.8 + j * 0.8;
    k.cyl(0.27, 0.27, 0.05, '#8fb0ff', x, 0.7, z, { seg: 16 });
    contacts.push([x, z, (i * 7 + j * 5) % 11]);
  }
  const group = k.build();

  const spikes = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.1, 0.16, 1, 8).translate(0, 0.5, 0),
    new THREE.MeshBasicMaterial({ color: '#7fb4ff' }), contacts.length);
  spikes.frustumCulled = false; group.add(spikes);

  // the neuron
  const n = new Kit();
  const blue = '#4d8bff';
  n.ball(0.62, blue, 0, 0, 0, { mat: 'glow', s: [1, 1.1, 1] });
  const arms = [[1.5, 0.9, 0.3], [-1.4, 0.7, 0.5], [0.4, 1.35, -0.9], [-0.6, 1.3, -0.6], [1.2, -0.5, 1], [-1.2, -0.55, 0.8], [0.1, -0.6, -1.5]];
  arms.forEach(([x, y, z], i) => {
    const w = i % 2 ? 0.25 : -0.25;
    n.tube([[0, 0, 0], [x * 0.4 + w, y * 0.45, z * 0.4], [x * 0.75, y * 0.7 - w, z * 0.8], [x, y, z]], 0.085, blue, { mat: 'glow' });
    n.ball(0.15, '#cfe3ff', x, y, z, { mat: 'glow', seg: 10 });
    n.tube([[x * 0.6, y * 0.6, z * 0.6], [x * 0.8 - w, y * 0.95, z * 0.7], [x * 0.85 - w * 2, y * 1.15, z * 0.75]], 0.05, blue, { mat: 'glow' });
  });
  const neuron = n.build({ cast: false }); neuron.position.set(-0.2, 5.55, -1.6); group.add(neuron);

  if (plot.images?.[0]) {
    const s = board(loader.load(plot.images[0].src, (t) => { t.colorSpace = THREE.SRGBColorSpace; }), 4.1, 2.3);
    const f = new Kit().box(4.4, 2.6, 0.2, INK, 0, -1.3, 0).build();
    group.add(place(f, -2, 2.45, 0.56), place(s, -2, 2.45, 0.68));
  }
  group.add(place(sign(plot.title, { w: 6.4, h: 1.25 }), -0.2, 0, 0));
  const last = group.children.at(-1); last.position.set(-0.2, 4.72, 0.95);
  const back = new Kit().box(6.6, 1.45, 0.16, CREAM, 0, -0.72, 0).build(); back.position.set(-0.2, 4.72, 0.85); group.add(back);

  const m = new THREE.Matrix4(), v = new THREE.Vector3(), q = new THREE.Quaternion(), s = new THREE.Vector3();
  return {
    group, height: 4.2, colliders: [{ x: 0, z: 0.2, hx: 5.2, hz: 4.3 }],
    update(t) {
      neuron.rotation.y = t * 0.25;
      const beat = 1 + 0.06 * Math.max(0, Math.sin(t * 3)) ** 8; neuron.scale.setScalar(beat);
      contacts.forEach(([x, z, o], i) => {
        const h = 0.12 + 1.5 * Math.max(0, Math.sin(t * 1.7 - x * 0.9 + o * 0.5)) ** 10;
        m.compose(v.set(x, 0.74, z), q, s.set(1, h, 1)); spikes.setMatrixAt(i, m);
      });
      spikes.instanceMatrix.needsUpdate = true;
    },
  };
}

// ── Assignment Grader: papers go in blank and come out checked ─
function paperTexture(done) {
  const c = document.createElement('canvas'); c.width = 128; c.height = 168;
  const x = c.getContext('2d');
  x.fillStyle = '#fffdf6'; x.fillRect(0, 0, 128, 168); x.fillStyle = '#9aa3bd';
  for (let i = 0; i < 8; i++) x.fillRect(14, 18 + i * 17, 40 + ((i * 37) % 58), 6);
  if (done) {
    x.strokeStyle = '#2f6bff'; x.lineWidth = 17; x.lineCap = x.lineJoin = 'round';
    x.beginPath(); x.moveTo(30, 88); x.lineTo(56, 118); x.lineTo(102, 46); x.stroke();
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function grader(plot) {
  const k = new Kit(), c = plot.color;
  k.box(10.2, 0.3, 8.4, STONE, 0, 0, 0);
  k.box(8, 3.8, 4, c, 0, 0.3, -1.9, { round: 0.12 });
  k.box(8.2, 0.5, 4.2, '#151924', 0, 0.3, -1.9);
  // saw-tooth roof with north lights
  for (let i = 0; i < 3; i++) {
    const x = -2.7 + i * 2.7;
    const s = new THREE.Shape([new THREE.Vector2(-1.35, 0), new THREE.Vector2(1.35, 0), new THREE.Vector2(1.35, 1.7)]);
    const g = new THREE.ExtrudeGeometry(s, { depth: 4.2, bevelEnabled: false }); g.translate(0, 0, -2.1);
    k.add(g, CREAM, { p: [x, 4.1, -1.9] });
    k.box(0.1, 1.2, 3.6, '#cfe3ff', x + 1.36, 4.3, -1.9, { mat: 'glow', round: 0 });
  }
  k.cyl(0.42, 0.55, 4, '#151924', 3, 4.1, -3.2); k.cyl(0.55, 0.55, 0.3, CREAM, 3, 8, -3.2);
  for (const x of [-2.9, 2.9]) k.window(1.3, 1.5, x, 1.4, 0.12);
  // conveyor
  k.box(9.6, 0.7, 1.5, INK, 0, 0.3, 2.5); k.box(9.7, 0.14, 1.3, '#1a1e2c', 0, 1, 2.5);
  for (let i = 0; i < 12; i++) k.cyl(0.14, 0.14, 1.56, '#8fb0ff', -4.4 + i * 0.8, -0.13, 2.5, { r: [Math.PI / 2, 0, 0], seg: 10 });
  // the checking machine
  k.box(2.7, 0.6, 2.1, CREAM, 0, 1.75, 2.5, { round: 0.2 }); k.box(0.5, 1.7, 2.1, CREAM, -1.1, 0.3, 2.5); k.box(0.5, 1.7, 2.1, CREAM, 1.1, 0.3, 2.5);
  k.cyl(0.26, 0.26, 0.16, INK, 0.8, 2.33, 2.5); k.ball(0.22, '#a9c6ff', 0.8, 2.55, 2.5, { mat: 'glow' });
  k.box(1.5, 0.3, 0.08, '#a9f0dc', 0, 1.9, 3.56, { mat: 'glow', round: 0 });
  // in and out trays
  for (let i = 0; i < 5; i++) k.box(0.9, 0.09, 1.15, i % 2 ? '#fffdf6' : '#e9e2d2', -4.35 + (i % 2) * 0.06, 1.14 + i * 0.09, 2.5, { round: 0 });
  const group = k.build();
  group.add(place(sign(plot.title, { w: 6.6, h: 1.15 }), 0, 3.35, 0.2));

  const blank = new THREE.MeshStandardMaterial({ map: paperTexture(false), side: 2 });
  const done = new THREE.MeshStandardMaterial({ map: paperTexture(true), side: 2 });
  const sheets = Array.from({ length: 6 }, () => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1.05, 1.35), blank); m.rotation.x = -Math.PI / 2 + 0.12; m.castShadow = true; group.add(m); return m;
  });
  return {
    group, height: 3.6, colliders: [{ x: 0, z: 0, hx: 5.1, hz: 4.2 }],
    update(t) {
      sheets.forEach((s, i) => {
        const u = ((t * 0.11 + i / sheets.length) % 1), x = -4.4 + u * 9.2;
        s.position.set(x, 1.24 + (u > 0.95 ? -(u - 0.95) * 8 : 0), 2.5);
        s.material = x > 0 ? done : blank; s.visible = u > 0.02;
      });
    },
  };
}

// ── Exam Scheduler: a clock tower and a wall-sized timetable ──
function clocktower(plot) {
  const k = new Kit(), c = plot.color;
  k.box(10.2, 0.3, 8, STONE, 0, 0, 0);
  k.box(3.5, 9.2, 3.5, CREAM, -2.6, 0.3, -1.6, { round: 0.15 });
  for (const y of [3.4, 6.1, 9.3]) k.box(3.8, 0.28, 3.8, '#a9b6dc', -2.6, y, -1.6);
  k.cyl(0.05, 2.85, 2.9, '#131722', -2.6, 9.58, -1.6, { seg: 4, r: [0, Math.PI / 4, 0] });
  k.cyl(0.05, 0.05, 1, '#8fb0ff', -2.6, 12.3, -1.6, { seg: 6 }); k.ball(0.2, '#8fb0ff', -2.6, 13.2, -1.6);
  k.window(0.9, 1.4, -2.6, 4.2, 0.18);
  k.box(1.4, 2.2, 0.2, '#131722', -2.6, 0.3, 0.2); k.cyl(0.7, 0.7, 0.2, '#131722', -2.6, 2.4, 0.2, { r: [Math.PI / 2, 0, 0] });
  // hall
  k.box(5.6, 5, 3.2, c, 1.9, 0.3, -1.7, { round: 0.15 });
  k.gable(6, 1.7, 3.9, '#131722', 1.9, 5.3, -1.7);
  k.box(5, 3, 0.2, INK, 1.95, 0.95, 0);
  // clock faces
  for (const [x, z, ry] of [[-2.6, 0.2, 0], [-0.8, -1.6, Math.PI / 2], [-4.4, -1.6, -Math.PI / 2]]) {
    k.cyl(1.35, 1.35, 0.16, '#a9b6dc', x, 7.72, z, { r: [Math.PI / 2, 0, -ry], seg: 36 });
    k.cyl(1.15, 1.15, 0.2, '#e8f0ff', x, 7.7, z, { r: [Math.PI / 2, 0, -ry], seg: 36, mat: 'glow' });
  }
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    k.box(0.07, i % 3 ? 0.14 : 0.26, 0.05, INK, -2.6 + Math.sin(a) * 0.95, 7.8 + Math.cos(a) * 0.95 - (i % 3 ? 0.07 : 0.13), 0.32, { r: [0, 0, -a], round: 0 });
  }
  // desks outside
  for (const x of [0.2, 2, 3.8]) { k.box(1.2, 0.1, 0.8, WOOD, x, 1, 2.4); k.box(1, 0.7, 0.1, WOOD, x, 0.3, 2.4); k.box(0.7, 0.12, 0.6, '#131722', x, 0.75, 3.3); k.box(0.5, 0.45, 0.4, '#131722', x, 0.3, 3.3); k.box(0.5, 0.03, 0.4, '#fffdf6', x, 1.1, 2.4, { round: 0 }); }
  const group = k.build();
  group.add(place(sign(plot.title, { w: 5, h: 0.95 }), 1.95, 4.4, 0.02));

  const hand = (w, h) => { const g = new THREE.BoxGeometry(w, h, 0.05).translate(0, h / 2 - 0.08, 0); const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: INK })); m.position.set(-2.6, 7.8, 0.36); group.add(m); return m; };
  const hour = hand(0.13, 0.65), min = hand(0.09, 0.95); min.position.z = 0.4;

  // timetable: the squares fill in, one constraint at a time
  const cols = 6, rows = 4, cell = new THREE.InstancedMesh(new THREE.BoxGeometry(0.68, 0.56, 0.08), new THREE.MeshBasicMaterial(), cols * rows);
  const pal = ['#f3bfd6', '#f3c6da', '#b9ecdc', '#8fb0ff'].map((x) => new THREE.Color(x)), off = new THREE.Color('#1c2236');
  const m4 = new THREE.Matrix4(), order = [...Array(24).keys()].map((i) => (i * 7 + 3) % 24);
  for (let i = 0; i < 24; i++) { cell.setMatrixAt(i, m4.makeTranslation(-0.0 + (i % 6) * 0.78, 1.42 + Math.floor(i / 6) * 0.69, 0.13)); cell.setColorAt(i, off); }
  group.add(cell);
  let shown = -1;
  return {
    group, height: 5, colliders: [{ x: 0, z: -0.8, hx: 5.1, hz: 3 }, { x: 2, z: 2.8, hx: 2.8, hz: 1 }],
    update(t) {
      const d = new Date(), mm = d.getMinutes() + d.getSeconds() / 60;
      min.rotation.z = -(mm / 60) * Math.PI * 2; hour.rotation.z = -(((d.getHours() % 12) + mm / 60) / 12) * Math.PI * 2;
      const s = Math.min(24, Math.floor((t * 2.5) % 32));
      if (s !== shown) {
        shown = s; for (let i = 0; i < 24; i++) cell.setColorAt(order[i], i < s ? pal[(order[i] * 5 + (order[i] >> 2)) % 4] : off);
        cell.instanceColor.needsUpdate = true;
      }
    },
  };
}

// ── Sports Manager: a stadium with a match going on ─────────
function stadium(plot) {
  const k = new Kit(), c = plot.color;
  k.box(12, 0.25, 9, STONE, 0, 0, 0);
  const seats = [c, '#f3c6da', '#f7f4ee'];
  for (let r = 0; r < 4; r++) {
    k.box(11.4 , 0.75 * (r + 1), 0.72, '#2a2f3e', 0, 0.25, -2.5 - r * 0.7, { round: 0.04 });
    for (let i = 0; i < 17; i++) k.box(0.46, 0.34, 0.4, seats[(i * 3 + r * 5 + ((i * r) % 4)) % 3], -5.2 + i * 0.65, 0.25 + 0.75 * (r + 1), -2.45 - r * 0.7, { round: 0.06 });
  }
  k.box(11.8, 0.25, 3.4, '#f7f4ee', 0, 6, -3.7, { r: [-0.16, 0, 0] });
  for (const x of [-5.5, -1.8, 1.8, 5.5]) k.cyl(0.1, 0.1, 5.8, INK, x, 0.25, -4.9, { seg: 8 });
  // goals
  for (const s of [-1, 1]) {
    const x = s * 4.6;
    for (const z of [-0.2, 1.9]) k.cyl(0.07, 0.07, 1.4, '#ffffff', x, 0.3, z, { seg: 8 });
    k.box(0.14, 0.14, 2.24, '#ffffff', x, 1.65, 0.85, { round: 0.05 });
    for (let i = 0; i < 6; i++) k.tube([[x, 1.7, -0.2 + i * 0.42], [x + s * 0.55, 1.1, -0.2 + i * 0.42], [x + s * 0.7, 0.3, -0.2 + i * 0.42]], 0.018, '#ffffff', { seg: 5 });
  }
  // floodlights
  for (const x of [-5.6, 5.6]) {
    k.cyl(0.1, 0.16, 7.4, '#11141d', x, 0.25, 3.9, { seg: 10 }); k.box(1.7, 1, 0.25, INK, x, 7.2, 3.8, { r: [0.35, x > 0 ? -0.5 : 0.5, 0] });
    for (let i = 0; i < 6; i++) k.ball(0.2, '#f2f6ff', x - 0.5 + (i % 3) * 0.5, 7.45 + (i > 2 ? 0.45 : 0), 3.62, { mat: 'glow', seg: 10 });
  }
  const group = k.build();
  const cv = document.createElement('canvas'); cv.width = 1024; cv.height = 560; const x = cv.getContext('2d');
  for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? '#8ccbb8' : '#9ad8c5'; x.fillRect(i * 128, 0, 128, 560); }
  x.strokeStyle = '#fff'; x.lineWidth = 8; x.strokeRect(24, 24, 976, 512); x.beginPath(); x.moveTo(512, 24); x.lineTo(512, 536); x.moveTo(602, 280); x.arc(512, 280, 90, 0, 7); x.stroke();
  x.strokeRect(24, 130, 140, 300); x.strokeRect(860, 130, 140, 300);
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const pitch = new THREE.Mesh(new THREE.PlaneGeometry(10, 5.5), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.95 }));
  pitch.receiveShadow = true; group.add(place(pitch, 0, 0.27, 0.85, 0, -Math.PI / 2));
  group.add(place(sign(plot.title, { w: 7, h: 1.2 }), 0, 6.1, -1.9));
  // two teams of table-football players
  const team = [];
  for (let i = 0; i < 8; i++) {
    const p = new Kit(), col = i % 2 ? '#2f6bff' : '#2f6bff';
    p.cyl(0.2, 0.26, 0.62, col, 0, 0.12, 0, { seg: 12 }); p.ball(0.19, '#e9ecf8', 0, 0.92, 0, { seg: 12 }); p.cyl(0.3, 0.3, 0.1, INK, 0, 0, 0, { seg: 12 });
    const g = p.build(); g.userData.home = [-3.2 + i * 0.92, 0.85 + (i % 4 - 1.5) * 1.05]; group.add(g); team.push(g);
  }
  const ball = new Kit().ball(0.2, '#ffffff', 0, 0, 0, { seg: 12 }).build(); group.add(ball);
  return {
    group, height: 3.4, colliders: [{ x: 0, z: -0.1, hx: 6, hz: 4.3 }],
    update(t) {
      const bx = Math.sin(t * 0.7) * 3.9, bz = 0.85 + Math.sin(t * 1.13) * 1.7;
      ball.position.set(bx, 0.48 + Math.abs(Math.sin(t * 4)) * 0.25, bz);
      team.forEach((p, i) => {
        const [hx, hz] = p.userData.home;
        p.position.set(hx + (bx - hx) * 0.22 + Math.sin(t + i) * 0.2, 0.28 + Math.abs(Math.sin(t * 6 + i)) * 0.07, hz + (bz - hz) * 0.3);
      });
    },
  };
}

// ── The Conscious Machine: a round stage with an old piano and its player ──
function stage(plot) {
  const k = new Kit(), WINE = '#4a2230', DARK = '#1a1220', GOLD = '#c98a4a', LACE = '#f3ead9', BLUE = '#5aa8ff', z = -1.2;
  k.cyl(5, 5.2, 0.45, DARK, 0, 0, 0, { seg: 48, mat: 'gloss' }); k.torus(5.05, 0.08, GOLD, 0, 0.42, 0, { r: [Math.PI / 2, 0, 0], seg: 64, mat: 'metal' });
  // the piano: its lower case, the shelf with the keys, and the glass with the works behind it
  k.box(4.6, 1.9, 1.3, WINE, 0, 0.45, z); k.box(4.8, 0.22, 2.2, WINE, 0, 2.2, z + 0.5); k.box(4.6, 1.7, 1, WINE, 0, 2.4, z - 0.15); k.box(4.9, 0.18, 1.3, DARK, 0, 4.1, z - 0.1);
  for (const x of [-2.15, 2.15]) { k.cyl(0.13, 0.19, 1.75, WINE, x, 0.45, z + 1.4, { seg: 14 }); k.box(0.3, 0.42, 1.1, WINE, x, 2.4, z + 0.95); }
  k.box(4, 1.1, 0.06, '#0b1a33', 0, 2.8, z + 0.36, { round: 0 }); k.box(3.2, 1, 0.06, '#0b1a33', 0, 0.85, z + 0.66, { round: 0 });
  for (let i = 0; i < 24; i++) k.box(0.05, 0.45 + 0.3 * Math.sin(i * 0.26), 0.05, i % 4 ? '#cfe3ff' : BLUE, -1.8 + i * 0.157, 2.9, z + 0.42, { mat: 'glow', round: 0 });
  k.box(4.1, 0.1, 0.75, '#fdf6e6', 0, 2.42, z + 1.12, { round: 0 });
  for (let i = 1; i < 28; i++) { k.box(0.015, 0.11, 0.75, INK, -2.05 + i * 0.1464, 2.42, z + 1.12, { round: 0 }); if (![0, 3].includes(i % 7)) k.box(0.085, 0.1, 0.45, INK, -2.05 + i * 0.1464, 2.5, z + 0.97, { round: 0 }); }
  // a gothic arch with roses
  for (const s of [-1, 1]) {
    k.box(0.4, 4.4, 0.4, DARK, s * 3, 0.45, z - 1.1); k.tube([[s * 3, 4.8, z - 1.1], [s * 2.75, 6.1, z - 1.1], [s * 1.7, 7.4, z - 1.1], [0, 8.6, z - 1.1]], 0.19, DARK, { seg: 24 });
    k.cyl(0.02, 0.3, 1.3, DARK, s * 3.55, 4.7, z - 1.1, { seg: 6 }); k.box(0.42, 4.3, 0.42, DARK, s * 3.55, 0.45, z - 1.1);
    [[2.95, 5.2], [2.65, 6.3], [1.75, 7.35], [3.2, 3.9], [3.05, 2.6]].forEach(([x, y], i) => { k.ball(0.24, LACE, s * x, y, z - 0.82, { seg: 9 }); k.ball(0.13, i % 2 ? '#ffd9e4' : '#ffffff', s * x, y, z - 0.63, { seg: 8 }); });
  }
  k.torus(0.72, 0.09, DARK, 0, 6.7, z - 1.1, { seg: 36 }); k.torus(0.3, 0.06, GOLD, 0, 6.7, z - 1.1, { seg: 24, mat: 'metal' });
  // candles: on the piano, and on the floor
  const flames = [];
  const candle = (x, y, d, h) => { k.cyl(0.09, 0.1, h, '#fff4dc', x, y, d, { seg: 10 }); flames.push([x, y + h + 0.16, d]); };
  for (const s of [-1, 1]) {
    k.cyl(0.05, 0.22, 0.6, GOLD, s * 1.75, 4.28, z - 0.1, { mat: 'metal', seg: 12 }); k.box(0.95, 0.06, 0.08, GOLD, s * 1.75, 4.86, z - 0.1, { mat: 'metal' });
    for (const d of [-0.42, 0, 0.42]) candle(s * 1.75 + d, 4.92, z - 0.1, d ? 0.42 : 0.62);
    candle(s * 3.7, 0.45, 1.5, 0.7); candle(s * 4.05, 0.45, 1, 0.45); candle(s * 3.35, 0.45, 1.95, 0.35);
  }
  const group = k.build();
  // she sits with her back to us, in lace and a veil
  const g = new Kit(), y = 0.45, d = 1.35;
  g.cyl(0.45, 1.35, 1.35, LACE, 0, y, d, { seg: 28 }); g.torus(1.33, 0.09, '#ffffff', 0, y + 0.07, d, { r: [Math.PI / 2, 0, 0], seg: 36 }); g.torus(1.02, 0.06, '#ffffff', 0, y + 0.55, d, { r: [Math.PI / 2, 0, 0], seg: 36 });
  g.cyl(0.42, 0.34, 1.05, LACE, 0, y + 1.3, d - 0.05, { seg: 20 }); g.cyl(0.2, 0.62, 0.5, '#ffffff', 0, y + 1.95, d - 0.05, { seg: 20 });
  g.ball(0.4, '#dfe3ea', 0, y + 2.8, d - 0.1); g.cyl(0.38, 0.62, 1.15, '#ffffff', 0, y + 1.95, d + 0.12, { seg: 20, mat: 'glass' }); g.ball(0.45, '#fffaf0', 0, y + 2.88, d - 0.02, { s: [1, 0.95, 1] });
  for (const s of [-1, 1]) g.tube([[s * 0.42, y + 2.15, d - 0.1], [s * 0.72, y + 1.75, d - 0.55], [s * 0.6, y + 2.18, z + 1.2]], 0.12, '#cdd3de', { end: 0.08, mat: 'metal' });
  const player = g.build(); group.add(player);
  const fires = flames.map(([x, h, q]) => { const f = new Kit().ball(0.1, '#ffb45c', 0, 0, 0, { mat: 'lamp', seg: 8, s: [0.75, 1.7, 0.75] }).build({ cast: false }); f.position.set(x, h, q); group.add(f); return f; });
  // the wheel behind the lower glass
  const w = new Kit().torus(0.36, 0.07, BLUE, 0, 0, 0, { mat: 'glow', seg: 28 }); for (let i = 0; i < 4; i++) w.box(0.7, 0.05, 0.05, '#cfe3ff', 0, -0.025, 0, { mat: 'glow', round: 0, r: [0, 0, (i * Math.PI) / 4] });
  const wheel = w.build({ cast: false }); wheel.position.set(0, 1.35, z + 0.74); group.add(wheel);
  group.add(place(sign(plot.title, { w: 5.2, h: 0.8 }), 0, 0.95, 4.72, 0, -0.18)); group.add(new Kit().box(5.4, 0.98, 0.14, GOLD, 0, 0.46, 4.62, { r: [-0.18, 0, 0], mat: 'metal' }).build());
  return {
    group, height: 3.8, colliders: [{ x: 0, z: 0, hx: 4.6, hz: 4.4 }],
    update(t) { wheel.rotation.z = -t * 0.6; player.rotation.z = Math.sin(t * 0.9) * 0.02; fires.forEach((f, i) => f.scale.setScalar(1 + Math.sin(t * 9 + i * 2.1) * 0.1 + Math.sin(t * 14.3 + i) * 0.06)); },
  };
}

// ── The default: a corner shop in the project's colour ────────
function shop(plot) {
  const k = new Kit(), c = plot.color ?? '#2f6bff', dark = '#' + new THREE.Color(c).multiplyScalar(0.45).getHexString();
  k.box(9, 0.3, 8, STONE, 0, 0, 0);
  k.box(7, 3.9, 4.4, CREAM, 0, 0.3, -1.5, { round: 0.12 });
  k.box(7.15, 0.9, 4.55, WOOD, 0, 0.3, -1.5);
  k.gable(7.8, 2.4, 5.4, dark, 0, 4.2, -1.5);
  k.window(3.4, 1.5, -1.1, 1.55, 0.72); k.box(1.5, 2.6, 0.2, dark, 2.2, 0.3, 0.72); k.box(0.9, 1, 0.1, '#cfe3ff', 2.2, 1.6, 0.84, { mat: 'glow' });
  k.awning(7, 1.6, c, '#eceffa', 0, 3.5, 0.65, 9);
  k.box(4, 0.95, 0.9, WOOD, -1.1, 0.3, 2); k.box(4.3, 0.12, 1.1, '#3a4260', -1.1, 1.25, 2);
  for (const x of [-2.4, -1.1, 0.2]) { k.cyl(0.36, 0.36, 0.14, c, x, 0.95, 3.1); k.cyl(0.06, 0.06, 0.65, INK, x, 0.3, 3.1, { seg: 8 }); }
  for (const x of [-3.7, 3.7]) k.lantern(x, 2.9, 1.7, '#bcd4ff', 1.15);
  k.box(0.9, 1.6, 0.9, '#20242f', 2.4, 5.2, -2.4);
  const group = k.build();
  group.add(place(sign(plot.title, { w: 5.8, h: 1.1 }), 0, 5, 1.32));
  const b = new Kit().box(6, 1.3, 0.14, CREAM, 0, -0.65, 0).build(); group.add(place(b, 0, 5, 1.22));
  return { group, height: 3.4, colliders: [{ x: 0, z: -0.4, hx: 4.4, hz: 3.9 }] };
}

// ── CV: a print shop with a giant sheet and a giant pencil ────
function cv(plot) {
  const k = new Kit();
  k.box(9.4, 0.3, 7.8, STONE, 0, 0, 0);
  k.box(4.2, 3.4, 3.8, '#efc6da', 2.4, 0.3, -1.6, { round: 0.12 });
  k.gable(4.8, 1.8, 4.6, '#131722', 2.4, 3.7, -1.6);
  k.window(1.7, 1.3, 1.7, 1.5, 0.32); k.box(1.1, 2.3, 0.18, '#131722', 3.6, 0.3, 0.3); k.awning(4.2, 1.2, '#131722', '#eceffa', 2.4, 3.2, 0.25, 7);
  // easel
  for (const x of [-4, -0.4]) k.box(0.22, 7.2, 0.22, WOOD, x, 0.2, -0.55, { r: [-0.1, 0, 0] });
  k.box(4.4, 0.24, 0.6, WOOD, -2.2, 0.95, 0.12);
  k.box(4.1, 5.5, 0.14, '#e9dcc3', -2.2, 1.15, -0.2, { r: [-0.1, 0, 0], round: 0.03 });
  // pencil, leaning on the sheet
  const pr = [-0.12, 0, 0.3];
  const g = new THREE.CylinderGeometry(0.34, 0.34, 5.2, 6); k.add(g, '#2f6bff', { p: [0.65, 3.4, 0.75], r: pr });
  const at = (d) => new THREE.Vector3(0, d, 0).applyEuler(new THREE.Euler(...pr)).add(new THREE.Vector3(0.65, 3.4, 0.75)).toArray();
  k.add(new THREE.CylinderGeometry(0.34, 0.06, 0.8, 6), '#e8e2f6', { p: at(-3), r: pr }); k.add(new THREE.CylinderGeometry(0.1, 0.02, 0.26, 6), INK, { p: at(-3.28), r: pr });
  k.add(new THREE.CylinderGeometry(0.36, 0.36, 0.4, 12), '#b9c0d0', { p: at(2.8), r: pr }); k.add(new THREE.CylinderGeometry(0.34, 0.34, 0.4, 12), '#efc6da', { p: at(3.2), r: pr });
  const group = k.build();
  const c = document.createElement('canvas'); c.width = 620; c.height = 840; const x = c.getContext('2d');
  x.fillStyle = '#fffdf6'; x.fillRect(0, 0, 620, 840); x.fillStyle = '#2f6bff'; x.fillRect(0, 0, 620, 210);
  x.fillStyle = '#eceffa'; x.font = '700 150px Consolas, "Cascadia Code Variable", sans-serif'; x.fillText('CV', 250, 160);
  x.fillStyle = '#cfe3ff'; x.beginPath(); x.arc(130, 110, 74, 0, 7); x.fill(); x.fillStyle = INK; x.beginPath(); x.arc(130, 96, 26, 0, 7); x.fill(); x.beginPath(); x.arc(130, 168, 46, Math.PI, 0); x.fill();
  for (let i = 0; i < 13; i++) { x.fillStyle = i % 4 ? '#c3c8d6' : INK; x.fillRect(50, 262 + i * 42, i % 4 ? 330 + ((i * 97) % 180) : 200, i % 4 ? 14 : 22); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  group.add(place(board(t, 3.8, 5.15), -2.2, 3.9, -0.1, 0, -0.1));
  return { group, height: 3.6, colliders: [{ x: 0, z: -0.8, hx: 4.7, hz: 3 }] };
}

// ── Contact: a lighthouse and a letterbox ─────────────────────
function lighthouse(plot) {
  const k = new Kit();
  k.cyl(4.2, 4.8, 0.7, '#2a2f3e', 0, 0, -0.8, { seg: 14, flat: true });
  for (let i = 0; i < 9; i++) { const a = i * 0.75; k.add(new THREE.DodecahedronGeometry(0.8 + (i % 3) * 0.25), '#343a4c', { p: [Math.cos(a) * 4.3, 0.4, -0.8 - Math.abs(Math.sin(a)) * 3.8], r: [i, i * 2, 0], flat: true }); }
  const H = 9, r = (y) => 2 - (y / H) * 0.75;
  for (let i = 0; i < 6; i++) { const h = H / 6; k.cyl(r((i + 1) * h), r(i * h), h, i % 2 ? '#2f6bff' : '#eceffa', 0, 0.7 + i * h, -0.8, { seg: 32 }); }
  k.cyl(1.9, 1.6, 0.35, INK, 0, 9.7, -0.8, { seg: 28 }); k.torus(1.8, 0.05, INK, 0, 10.7, -0.8, { r: [Math.PI / 2, 0, 0] });
  for (let i = 0; i < 12; i++) k.cyl(0.035, 0.035, 0.7, INK, Math.cos(i * 0.5236) * 1.8, 10, -0.8 + Math.sin(i * 0.5236) * 1.8, { seg: 6 });
  k.cyl(0.55, 0.55, 1.1, '#e8f0ff', 0, 10.15, -0.8, { mat: 'glow' }); k.cyl(0.95, 0.95, 1.5, '#fff', 0, 10.05, -0.8, { mat: 'glass', seg: 24 });
  k.cyl(0.1, 1.35, 1.1, '#2f6bff', 0, 11.55, -0.8, { seg: 24 }); k.ball(0.17, INK, 0, 12.75, -0.8);
  k.box(1.1, 1.9, 0.5, '#131722', 0, 0.7, 1.05); k.window(0.55, 0.8, 0, 4.1, 0.98, { bars: false });
  // letterbox
  k.cyl(0.12, 0.12, 1.3, INK, 3.1, 0, 2.6, { seg: 10 }); k.box(1.1, 0.75, 1.5, '#2f6bff', 3.1, 1.25, 2.6, { round: 0.1 });
  k.cyl(0.55, 0.55, 1.5, '#2f6bff', 3.1, 1.25, 2.6, { r: [Math.PI / 2, 0, 0], seg: 20 }); k.box(0.7, 0.1, 0.06, INK, 3.1, 1.7, 3.36); k.box(0.06, 0.7, 0.3, '#2f6bff', 3.7, 1.9, 2.4);
  const group = k.build();
  group.add(place(sign(plot.title, { w: 3.6, h: 0.95 }), -2.9, 2.4, 2.75, 0.15));
  const post = new Kit(); for (const x of [-1.4, 1.4]) post.box(0.18, 2.4, 0.18, WOOD, x, 0, 0); const pg = post.build(); group.add(place(pg, -2.9, 0, 2.62, 0.15));

  const beamMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { uNight: night },
    vertexShader: 'varying float v; void main(){ v = uv.y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }',
    fragmentShader: `varying float v; uniform float uNight; void main(){ gl_FragColor = vec4(1.,.76,.33, pow(v,2.) * .3 * uNight);
      #include <colorspace_fragment>
    }`,
  });
  const cone = new THREE.CylinderGeometry(0.3, 3, 24, 24, 1, true).translate(0, -12, 0).rotateZ(Math.PI / 2);
  const beam = new THREE.Group(); for (const ry of [0, Math.PI]) { const m = new THREE.Mesh(cone, beamMat); m.rotation.y = ry; m.renderOrder = 3; beam.add(m); }
  beam.position.set(0, 10.7, -0.8); group.add(beam);
  return {
    group, height: 5.4, colliders: [{ x: 0, z: -0.8, hx: 4, hz: 4 }, { x: -2.9, z: 2.6, hx: 1.8, hz: 0.4 }, { x: 3.1, z: 2.6, hx: 0.6, hz: 0.8 }],
    update(t) { beam.rotation.y = t * 0.55; beam.visible = night.value > 0.02; },
  };
}

const builders = { lab, grader, clocktower, stadium, stage, shop, cv, lighthouse };
export const makeBuilding = (plot) => (builders[plot.building] ?? shop)(plot);

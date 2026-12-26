// The computer on the desk: a small desktop with a notepad behind the game, and a keyboard you can press.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { audio } from '../audio.js';
import { diary as DIARY } from '../content.js';
import { vivid } from './room.js';

const W = 1280, H = 720, BAR = 56, TOP = 40, MONO = 'Consolas, "Cascadia Code Variable", monospace', NOTE = innerWidth < innerHeight * 0.9 ? { x: 335, y: 60, w: 610, h: 570 } : { x: 190, y: 60, w: 1010, h: 570 }, ROW = 33, SIZE = 25;
const FIRST = DIARY + '\n\n';

// ── the keyboard: every key is its own small block ──
const KEYS = [
  [0, ['Escape', 'Digit1', 'Digit2', 'Digit3', 'Digit4', 'Digit5', 'Digit6', 'Digit7', 'Digit8', 'Digit9', 'Digit0', 'Minus', 'Equal', 'Backquote', 'Backspace'], 'esc 1 2 3 4 5 6 7 8 9 0 - = ? del'],
  [0.08, ['Tab', 'KeyQ', 'KeyW', 'KeyE', 'KeyR', 'KeyT', 'KeyY', 'KeyU', 'KeyI', 'KeyO', 'KeyP', 'BracketLeft', 'BracketRight', 'Backslash'], 'tab q w e r t y u i o p ( ) !'],
  [0.12, ['CapsLock', 'KeyA', 'KeyS', 'KeyD', 'KeyF', 'KeyG', 'KeyH', 'KeyJ', 'KeyK', 'KeyL', 'Semicolon', 'Quote', 'Enter'], 'caps a s d f g h j k l ; " enter'],
  [0.18, ['ShiftLeft', 'KeyZ', 'KeyX', 'KeyC', 'KeyV', 'KeyB', 'KeyN', 'KeyM', 'Comma', 'Period', 'Slash', 'ShiftRight'], 'shift z x c v b n m , . / shift'],
];
export function makeKeyboard() {
  const list = []; KEYS.forEach(([o, codes, names], r) => { const n = names.split(' '); codes.forEach((code, i) => list.push({ code, name: n[i], x: -1.51 + o + i * 0.215, z: -0.44 + r * 0.215, w: 0.19, c: i === 0 || i === codes.length - 1 ? '#fffaf4' : (i + r) % 9 === 4 ? '#bfecd9' : (i * 2 + r) % 11 === 3 ? '#b9c6ff' : '#f8cadf' })); });
  for (const [code, name, x, w, c] of [['ControlLeft', 'ctrl', -1.44, 0.33, '#fffaf4'], ['AltLeft', 'alt', -1.05, 0.33, '#fffaf4'], ['Space', '', 0.05, 1.7, '#d2f0e4'], ['AltRight', 'alt', 1.12, 0.33, '#fffaf4'], ['Heart', '♥', 1.5, 0.24, '#ffb0d4']]) list.push({ code, name, x, z: 0.42, w, c });
  const group = new THREE.Group(), n = list.length, caps = new THREE.InstancedMesh(new RoundedBoxGeometry(1, 0.13, 0.185, 2, 0.035), new THREE.MeshStandardMaterial({ roughness: 0.45 }), n), sheet = document.createElement('canvas'); sheet.width = sheet.height = 1024; caps.castShadow = true; caps.receiveShadow = true;
  const x = sheet.getContext('2d'); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#fff'; list.forEach((k, i) => { x.font = `700 ${k.name.length > 1 ? (k.name.length > 3 ? 38 : 48) : 78}px ${MONO}`; x.fillText(k.name.length === 1 ? k.name.toUpperCase() : k.name, (i % 8) * 128 + 64, Math.floor(i / 8) * 128 + 66, 118); list[i].t = 0; list[i].down = 0; caps.setColorAt(i, vivid(new THREE.Color(k.c))); });
  const map = new THREE.CanvasTexture(sheet); map.anisotropy = 4; const cell = new Float32Array(n * 2); list.forEach((_, i) => cell.set([i % 8, 7 - Math.floor(i / 8)], i * 2)); const face = new THREE.PlaneGeometry(0.15, 0.15).rotateX(-Math.PI / 2); face.setAttribute('cell', new THREE.InstancedBufferAttribute(cell, 2));
  const names = new THREE.InstancedMesh(face, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { m: { value: map } }, vertexShader: 'attribute vec2 cell; varying vec2 v; void main(){ v=(uv+cell)/8.; gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.); }', fragmentShader: 'varying vec2 v; uniform sampler2D m; void main(){ float a=texture2D(m,v).a; if(a<.05) discard; gl_FragColor=vec4(.11,.05,.26,a); }' }), n); caps.frustumCulled = names.frustumCulled = false; group.add(caps, names);
  const M = new THREE.Matrix4(), q = new THREE.Quaternion(), p = new THREE.Vector3(), s = new THREE.Vector3(), one = new THREE.Vector3(1, 1, 1), place = (i) => { const k = list[i], y = 0.195 - k.down * 0.06; caps.setMatrixAt(i, M.compose(p.set(k.x, y, k.z), q, s.set(k.w, 1, 1))); names.setMatrixAt(i, M.compose(p.set(k.x, y + 0.067, k.z), q, one)); }; list.forEach((_, i) => place(i)); caps.computeBoundingSphere();
  return {
    group, caps, list, press(i, hold = false) { const k = list[i]; if (!k) return; k.t = hold ? 9 : 0.12; audio.tone('square', k.w > 1 ? 190 : 300 + (i % 7) * 24, 120, 0.035, 0.035); }, find: (code) => list.findIndex((k) => k.code === code), release(i) { if (list[i]) list[i].t = Math.min(list[i].t, 0.04); }, up() { for (const k of list) k.t = Math.min(k.t, 0.04); },
    step(dt) { let moved = false; list.forEach((k, i) => { k.t = Math.max(0, k.t - dt); const goal = k.t > 0 ? 1 : 0; if (Math.abs(goal - k.down) < 0.01) { if (k.down !== goal) { k.down = goal; place(i); moved = true; } return; } k.down += (goal - k.down) * Math.min(1, dt * 34); place(i); moved = true; }); if (moved) caps.instanceMatrix.needsUpdate = names.instanceMatrix.needsUpdate = true; },
  };
}

// ── the screen: a desktop, and in front of it the window with the game ──
const PAPERS = [['#c9dcff', '#e3d6ff', '#ffe0ea'], ['#ffc9a8', '#ff9fc4', '#8f7be0'], ['#1c2a6a', '#3f4fb0', '#8f7be0'], ['#c4f5dc', '#a9e2f5', '#b8c4ff'], ['#ffe9a8', '#ffc4d8', '#ffd9f0']]; // wallpapers

export function makeDesktop(scene, hot, glass, S) {
  const canvas = document.createElement('canvas'); canvas.width = W; canvas.height = H; const x = canvas.getContext('2d'), map = new THREE.CanvasTexture(canvas); map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 8;
  const back = new THREE.Mesh(new THREE.PlaneGeometry(S.w, S.h), new THREE.MeshBasicMaterial({ map, color: new THREE.Color(0.9, 0.9, 0.9) })); back.position.copy(S.at); back.position.z -= 0.009; scene.add(hot(back, 'desktop'));
  const strip = document.createElement('canvas'); strip.width = W; strip.height = 44; const bar = new THREE.CanvasTexture(strip); bar.colorSpace = THREE.SRGBColorSpace; const barH = (S.w * 44) / W, title = new THREE.Mesh(new THREE.PlaneGeometry(S.w, barH), new THREE.MeshBasicMaterial({ map: bar })); title.position.set(0, S.h / 2 - barH / 2, 0.004); glass.add(hot(title, 'enter'));
  const less = Object.assign(new THREE.Mesh(new THREE.PlaneGeometry(0.42, barH * 1.25)), { visible: false }); less.position.set(S.w / 2 - 0.36, S.h / 2 - barH / 2, 0.012); glass.add(hot(less, 'minimise'));
  { const b = strip.getContext('2d'); b.fillStyle = '#e4dcff'; b.fillRect(0, 0, W, 44); b.fillStyle = '#3a2a66'; b.font = `600 22px ${MONO}`; b.fillText('pandora.exe', 18, 30); b.fillStyle = '#ffffff'; b.beginPath(); b.roundRect(W - 116, 5, 68, 34, 8); b.fill(); b.fillStyle = '#3a2a66'; b.fillRect(W - 93, 24, 22, 4); }
  const area = document.createElement('textarea'); area.id = 'typing'; area.setAttribute('aria-label', 'Notepad'); area.spellcheck = false; area.autocapitalize = 'off'; area.maxLength = 9000; area.value = FIRST; try { const old = localStorage.getItem('diary2'); if (old !== null) area.value = old.slice(0, 9000); } catch { /* private window */ } document.body.append(area); area.selectionStart = area.selectionEnd = area.value.length;
  let paper = 0, gone = 0, goal = 0, open = true, scroll = 0, dirty = true, blink = 0, cols = 60, follow = false; // follow: keep the caret in view, but not while you scroll to read
  const cat = [[1, 0, 0, 0, 1], [1, 1, 0, 1, 1], [1, 1, 1, 1, 1], [1, 2, 1, 2, 1], [1, 1, 3, 1, 1], [0, 1, 1, 1, 0]];
  // cat.png: half a cat, the other half is its mirror. Click the picture and the cat answers
  const PIC = { x: 380, y: 52, w: 520, h: 560 }, FUR = { o: '#3a2a66', b: '#b79bff', l: '#efe6ff', e: '#2a1d4d', w: '#ffffff', p: '#ff9fcb' }, HALF = ['..oo......', '.obbo.....', '.obpbo....', '.obppboooo', '.obbbbbbbb', '.obbbbbbbb', '.obbbbbbbb', 'obbbewbbbb', 'obbbeebbbb', 'obbbeebbbp', 'obppbbbolo', '.obbbbbboo', '..oobbbbbb', '...obbblll', '..obbbblll', '..obbbblll', '..obbobbll', '..obbobbbb', '...ooooooo'];
  let pic = false, purr = 0;
  function drawCat() {
    const { x: X, y: Y, w, h } = PIC, q = 18, cx = X + (w - 20 * q) / 2, cy = Y + 138, px = (i, j, c, n = 1, m = 1) => { x.fillStyle = c; x.fillRect(cx + i * q, cy + j * q, n * q, m * q); };
    x.fillStyle = 'rgba(60,40,110,.25)'; x.fillRect(X + 8, Y + 10, w, h); x.fillStyle = '#ffd9ec'; x.fillRect(X, Y, w, TOP); x.fillStyle = '#7a2f5c'; x.textAlign = 'left'; x.font = `600 22px ${MONO}`; x.fillText('cat.png - Pictures', X + 16, Y + 28); x.textAlign = 'center'; x.font = `600 28px ${MONO}`; x.fillText('×', X + w - 26, Y + 29);
    x.save(); x.beginPath(); x.rect(X, Y + TOP, w, h - TOP); x.clip(); const g = x.createLinearGradient(0, Y, 0, Y + h); g.addColorStop(0, '#26357f'); g.addColorStop(0.6, '#7f6fd6'); g.addColorStop(1, '#ffb9d6'); x.fillStyle = g; x.fillRect(X, Y + TOP, w, h - TOP);
    x.fillStyle = '#fff3c4'; x.beginPath(); x.arc(X + 400, Y + 122, 52, 0, 7); x.fill(); x.fillStyle = '#ffffff'; for (const [a, b] of [[60, 80], [130, 120], [220, 76], [300, 110], [40, 200], [480, 230], [470, 70], [90, 270]]) x.fillRect(X + a, Y + b, 6, 6); x.fillStyle = '#8fd8b8'; x.fillRect(X, Y + h - 90, w, 90); x.fillStyle = '#73c4a2'; for (let i = 0; i < 13; i++) x.fillRect(X + i * 42 + (i % 3) * 7, Y + h - 90 + (i % 4) * 18, 18, 6);
    for (const [i, j, n, m] of [[17, 15, 4, 3], [20, 10, 2, 7]]) { px(i, j, FUR.o, n, m); } px(17, 16, FUR.b, 4, 1); px(20.5, 10.5, FUR.b, 1, 6);
    HALF.forEach((row, j) => [...row].forEach((c, i) => { if (c === '.') return; let k = FUR[c]; if (purr > 0 && (c === 'e' || c === 'w')) k = j === 8 ? FUR.e : FUR.b; px(i, j, k); px(19 - i, j, k); }));
    if (purr > 0) { x.fillStyle = '#fffdf8'; x.beginPath(); x.roundRect(X + 30, Y + 66, 150, 54, 14); x.fill(); x.fillStyle = '#c8407f'; x.font = `700 26px ${MONO}`; x.fillText('meow ♥', X + 105, Y + 102); } x.restore();
  }
  const save = () => { try { localStorage.setItem('diary2', area.value); } catch { /* private window */ } };
  // break the text into rows of the window; every row knows where it starts in the text
  function rows() { const out = []; let at = 0; for (const line of area.value.split('\n')) { let from = 0; do { let cut = Math.min(line.length, from + cols); if (cut < line.length) { const sp = line.lastIndexOf(' ', cut); if (sp > from + 8) cut = sp + 1; } out.push({ t: line.slice(from, cut), at: at + from, first: from === 0 }); from = cut; } while (from < line.length); at += line.length + 1; } return out; }
  const caretRow = (r) => { const c = area.selectionEnd; let n = 0; r.forEach((q, i) => { if (q.at <= c) n = i; }); return n; }, SEEN = Math.floor((NOTE.h - 74) / ROW);
  function draw() {
    const g = x.createLinearGradient(0, 0, W, H); PAPERS[paper].forEach((c, i) => g.addColorStop(i / 2, c)); x.fillStyle = g; x.fillRect(0, 0, W, H); x.fillStyle = 'rgba(255,255,255,.35)'; for (const [a, b, r] of [[980, 170, 120], [1090, 190, 90], [870, 200, 80], [260, 560, 110], [380, 590, 80]]) { x.beginPath(); x.arc(a, b, r, 0, 7); x.fill(); }
    x.textAlign = 'center'; const icon = (a, b, name, art) => { x.fillStyle = 'rgba(255,255,255,.75)'; x.beginPath(); x.roundRect(a, b, 84, 84, 18); x.fill(); art(a, b); x.fillStyle = '#3a2a66'; x.font = `600 20px ${MONO}`; x.fillText(name, a + 42, b + 110); };
    icon(50, 66, 'pandora.exe', (a, b) => { x.fillStyle = '#2f55c8'; x.fillRect(a + 14, b + 14, 56, 56); x.fillStyle = '#58cc6c'; x.fillRect(a + 26, b + 36, 32, 8); x.fillStyle = '#4a3a6a'; x.fillRect(a + 32, b + 44, 20, 8); x.fillRect(a + 38, b + 52, 8, 8); }); icon(50, 210, 'diary.txt', (a, b) => { x.fillStyle = '#fff3c4'; x.fillRect(a + 20, b + 12, 44, 60); x.fillStyle = '#b79bff'; for (let i = 0; i < 4; i++) x.fillRect(a + 27, b + 24 + i * 11, i === 3 ? 18 : 30, 4); }); icon(50, 354, 'cat.png', (a, b) => cat.forEach((r, j) => r.forEach((v, i) => { if (v) { x.fillStyle = ['', '#b79bff', '#3a2a66', '#ff8fc4'][v]; x.fillRect(a + 17 + i * 10, b + 13 + j * 10, 10, 10); } })));
    if (open) {
      const { x: X, y: Y, w, h } = NOTE; x.fillStyle = 'rgba(60,40,110,.22)'; x.fillRect(X + 8, Y + 10, w, h); x.fillStyle = '#fffdf8'; x.fillRect(X, Y, w, h); x.fillStyle = '#d6efe2'; x.fillRect(X, Y, w, TOP); x.fillStyle = '#2f5a48'; x.textAlign = 'left'; x.font = `600 22px ${MONO}`; x.fillText('diary.txt - Notepad', X + 16, Y + 28); x.textAlign = 'center'; x.font = `600 28px ${MONO}`; x.fillText('×', X + w - 26, Y + 29); x.fillStyle = '#f3efff'; x.fillRect(X, Y + TOP, 62, h - TOP);
      x.save(); x.beginPath(); x.rect(X, Y + TOP, w, h - TOP); x.clip(); x.font = `${SIZE}px ${MONO}`; const cw = x.measureText('m').width; cols = Math.floor((w - 92) / cw); const r = rows(), here = caretRow(r); if (follow) { if (here < scroll) scroll = here; if (here >= scroll + SEEN) scroll = here - SEEN + 1; } scroll = Math.max(0, Math.min(scroll, Math.max(0, r.length - SEEN))); let no = r.slice(0, scroll + 1).filter((q) => q.first).length - (r[scroll]?.first ? 1 : 0);
      const a = area.selectionStart, b = area.selectionEnd; r.slice(scroll, scroll + SEEN + 1).forEach((q, i) => { const y = Y + TOP + 32 + i * ROW; if (q.first) { no++; x.fillStyle = '#a89cc8'; x.textAlign = 'right'; x.fillText(no, X + 50, y); } x.textAlign = 'left'; if (b > a && b > q.at && a < q.at + q.t.length) { const s0 = Math.max(0, a - q.at), s1 = Math.min(q.t.length, b - q.at); x.fillStyle = '#cfe0ff'; x.fillRect(X + 76 + s0 * cw, y - 23, (s1 - s0) * cw, ROW - 2); }
        const t = q.t; x.fillStyle = /^\s*\/\//.test(t) ? '#4f9a5c' : /^\s*\[x\]/.test(t) ? '#8a80a8' : /^\s*["“]/.test(t) ? '#c8407f' : /^[a-z ]+:\s*$/i.test(t) ? '#3f62d0' : '#33294d'; x.fillText(t, X + 76, y); if (i + scroll === here && blink < 0.55 && a === b) { x.fillStyle = '#d6458f'; x.fillRect(X + 76 + (area.selectionEnd - q.at) * cw, y - 23, 3, ROW - 4); } }); if (r.length > SEEN) { const H0 = h - TOP - 16, bh = H0 * SEEN / r.length; x.fillStyle = '#d9cffa'; x.beginPath(); x.roundRect(X + w - 13, Y + TOP + 8 + (H0 - bh) * scroll / (r.length - SEEN), 7, bh, 4); x.fill(); } x.restore();
    }
    if (pic) drawCat();
    x.fillStyle = 'rgba(255,255,255,.82)'; x.fillRect(0, H - BAR, W, BAR); x.textAlign = 'left'; x.font = `600 20px ${MONO}`; for (const [a, name, on] of [[16, 'pandora.exe', goal === 0], [212, 'diary.txt', open], ...(pic ? [[408, 'cat.png', true]] : [])]) { x.fillStyle = on ? '#dcd2ff' : '#f1edff'; x.beginPath(); x.roundRect(a, H - BAR + 8, 182, 40, 10); x.fill(); x.fillStyle = '#3a2a66'; x.fillText(name, a + 22, H - BAR + 35); } const d = new Date(); x.textAlign = 'right'; x.fillStyle = '#3a2a66'; x.fillText(`${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`, W - 22, H - BAR + 35); map.needsUpdate = true;
  }
  const seen = () => { dirty = true; blink = 0; }, changed = () => { follow = true; seen(); }; area.addEventListener('input', () => { changed(); save(); }); area.addEventListener('select', seen); draw(); document.fonts?.ready.then(() => { dirty = true; });
  const desk = {
    area, wallpaper() { paper = (paper + 1) % PAPERS.length; seen(); }, get minimised() { return goal === 1; }, get noteOpen() { return open; }, minimise() { goal = 1; seen(); }, restore(now) { goal = 0; if (now) gone = 0; seen(); },
    focus() { if (goal === 1 && open) { area.focus({ preventScroll: true }); seen(); } }, blur() { area.blur(); }, get text() { return area.value; },
    type(k, shift) { // a key on the keyboard in the room
      if (goal === 0 || !open) return; const at = area.selectionStart, end = area.selectionEnd; if (k.code === 'Backspace') area.setRangeText('', at === end ? Math.max(0, at - 1) : at, end, 'end'); else { const t = k.code === 'Enter' ? '\n' : k.code === 'Space' ? ' ' : k.code === 'Tab' ? '  ' : k.name.length === 1 ? (shift ? k.name.toUpperCase() : k.name) : ''; if (!t || area.value.length >= 9000) return; area.setRangeText(t, at, end, 'end'); } changed(); save();
    },
    click(uv) { // a click on the desktop. It answers with 'game' when the game should come back
      const a = uv.x * W, b = (1 - uv.y) * H, inside = (X, Y, w, h) => a >= X && a < X + w && b >= Y && b < Y + h;
      if (pic && inside(PIC.x, PIC.y, PIC.w, PIC.h)) { if (b < PIC.y + TOP) { if (a > PIC.x + PIC.w - 60) pic = false; } else { purr = 1.6; audio.tone('sine', 760, 1250, 0.16, 0.12); audio.tone('sine', 1250, 620, 0.34, 0.12, 0.16); } seen(); return 'desk'; } if (pic && inside(408, H - BAR, 182, BAR)) { pic = false; seen(); return 'desk'; }
      if (inside(16, H - BAR, 182, BAR) || (!(open && inside(NOTE.x, NOTE.y, NOTE.w, NOTE.h)) && inside(30, 50, 130, 135))) return 'game'; if (inside(212, H - BAR, 182, BAR)) { open = !open; pic = false; seen(); return open ? 'note' : 'desk'; }
      if (open && inside(NOTE.x, NOTE.y, NOTE.w, NOTE.h)) { if (b < NOTE.y + TOP) { if (a > NOTE.x + NOTE.w - 60) { open = false; seen(); return 'desk'; } return 'note'; } x.font = `${SIZE}px ${MONO}`; const cw = x.measureText('m').width, r = rows(), q = r[Math.min(r.length - 1, scroll + Math.max(0, Math.floor((b - NOTE.y - TOP - 6) / ROW)))], c = q.at + Math.max(0, Math.min(q.t.length, Math.round((a - NOTE.x - 76) / cw))); area.selectionStart = area.selectionEnd = c; changed(); return 'note'; }
      if (inside(30, 200, 130, 135)) { open = true; pic = false; seen(); return 'note'; } if (inside(30, 344, 130, 135)) { pic = true; seen(); } return 'desk';
    },
    scroll(n) { follow = false; scroll = Math.max(0, Math.min(rows().length - SEEN, scroll + n)); dirty = true; },
    key(code) { // the hidden text field knows nothing about the rows, so up and down are done here
      const n = { ArrowUp: -1, ArrowDown: 1, PageUp: -SEEN, PageDown: SEEN }[code]; if (!n) return void setTimeout(changed); const r = rows(), here = caretRow(r); if (here < scroll || here >= scroll + SEEN) return desk.scroll(n);
      const q = r[Math.max(0, Math.min(r.length - 1, here + n))]; area.selectionStart = area.selectionEnd = q.at + Math.min(q.t.length, area.selectionEnd - r[here].at); changed();
    },
    step(dt, trip, using) {
      gone += (goal - gone) * Math.min(1, dt * 9); if (Math.abs(goal - gone) < 0.004) gone = goal; const e = gone * gone * (3 - 2 * gone); glass.scale.setScalar(Math.max(0.001, 1 - e)); glass.position.set(S.at.x - e * S.w * 0.42, S.at.y - e * S.h * 0.46, S.at.z); glass.visible = e < 0.99; title.visible = trip === 0;
      if (goal === 0 && gone === 0) return; if (purr > 0 && (purr -= dt) <= 0) dirty = true; const was = blink < 0.55; blink = (blink + dt) % 1.1; if (dirty || (using && open && was !== blink < 0.55)) { dirty = false; draw(); }
    },
  };
  return desk;
}

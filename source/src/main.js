import * as THREE from 'three';
import { FontLoader } from 'three/addons/loaders/FontLoader.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import '@fontsource-variable/cascadia-code';
import './style.css';
import capsFont from './fonts/mono-caps.json';
import { me, projects } from './content.js';
import { makeLayout, makeRoute } from './world/layout.js';
import { makeBuilding } from './world/buildings.js';
import { makeSkyWorld } from './world/skyworld.js';
import { makeDragon } from './world/dragon.js';
import { makeHero } from './world/hero.js';
import { makeVanity } from './world/vanity.js';
import { makePlayer } from './world/player.js';
import { makeWallet } from './world/wallet.js';
import { makeScope } from './world/scope.js';
import { makeBook } from './book.js';
import { makeRoom, SCREEN } from './world/room.js';
import { Kit, night, clock, lit, fine } from './world/kit.js';
import { audio } from './audio.js';
import { ui } from './ui.js';

const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const places = [
  ...projects,
  { id: 'cv', title: 'CV', building: 'cv', color: '#ff7ac4' },
  { id: 'contact', title: 'Say hello', building: 'lighthouse', color: '#c98bff' },
];
const { clamp } = THREE.MathUtils, turnTo = (a, b) => Math.atan2(Math.sin(b - a), Math.cos(b - a)), smooth = (x) => x * x * (3 - 2 * x);

let renderer;
try { renderer = new THREE.WebGLRenderer({ canvas: document.querySelector('#world'), antialias: false, powerPreference: 'high-performance' }); } catch { /* no 3D here */ }
if (renderer) boot(); else { ui.init({}); ui.flat(); }

async function boot() {
  // signs are painted with the page's font, so wait for it (but not for long)
  await Promise.race([document.fonts.load('600 40px Consolas, "Cascadia Code Variable"', 'MİÜ'), new Promise((r) => setTimeout(r, 900))]);
  const breathe = () => new Promise((r) => setTimeout(r)); // lets the page draw a frame in the middle of long work

  // ── part one: the room. It is small, so it can show while the world is still being built ──
  const layout = makeLayout(places), time = clock, FOV = 42, canvas = renderer.domElement; let W = 1, H = 1, ratio = 1, mode = 'room', trip = 0, world = null, wanted = null;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap; renderer.shadowMap.autoUpdate = false; renderer.shadowMap.needsUpdate = true; // nothing that throws a shadow in the room moves
  const target = new THREE.WebGLRenderTarget(800, 450, { type: THREE.HalfFloatType }), roomCam = new THREE.PerspectiveCamera(FOV, 1, 0.3, 120);
  // glow around bright things, then film-like colours
  const composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 2 })), view = new RenderPass(new THREE.Scene(), roomCam), bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.2, 0.55, 1);
  { const size = bloom.setSize.bind(bloom); bloom.setSize = (w, h) => size(w / 2, h / 2); } // a soft glow does not need many pixels
  bloom.materialHighPassFilter.fragmentShader = bloom.materialHighPassFilter.fragmentShader.replace(/vec4 texel = texture2D\( tDiffuse, vUv \);/, '$&\n texel = min( max( texel, vec4( 0. ) ), vec4( 40. ) );'); // one broken pixel must never spread over the picture
  composer.addPass(view); composer.addPass(bloom); composer.addPass(new OutputPass());
  // what shiny things reflect: a few soft lights in the dark, blurred
  const pm = new THREE.PMREMGenerator(renderer), studio = new THREE.Scene(); studio.background = new THREE.Color('#2a1838'); for (const [c, p, x, y, z, w, h] of [['#ffb3e0', 5, 0, 6, 0, 7, 7], ['#ff5fb4', 7, -6, 1, 0, 2, 5], ['#7fb8ff', 7, 6, 1, 0, 2, 5], ['#d9b0ff', 3, 0, 0, 6, 8, 2], ['#ffffff', 5, 2, 3, -6, 3, 2]]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(p), side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); studio.add(m); }
  const shine = pm.fromScene(studio, 0.03).texture;

  const waiting = document.createElement('canvas'); waiting.width = 512; waiting.height = 288; const wait = new THREE.CanvasTexture(waiting); wait.colorSpace = THREE.SRGBColorSpace;
  const progress = (k) => { // a heart that fills up on the monitor
    const x = waiting.getContext('2d'); x.fillStyle = '#1a0a26'; x.fillRect(0, 0, 512, 288); ['01100110', '11111111', '11111111', '11111111', '01111110', '00111100', '00011000'].forEach((row, b) => [...row].forEach((c, a) => { if (c === '1') { x.fillStyle = 1 - b / 7 <= k + 0.01 ? '#ff5fb8' : '#4a2352'; x.fillRect(184 + a * 18, 66 + b * 18, 16, 16); } })); x.strokeStyle = '#ff9ad2'; x.lineWidth = 3; x.strokeRect(156, 226, 200, 14); x.fillStyle = '#ff9ad2'; x.fillRect(160, 230, 192 * k, 6); wait.needsUpdate = true;
  }; progress(0);
  const room = makeRoom(wait, layout.plots); room.scene.environment = shine; room.light(0); document.body.dataset.light = 'day'; const player = makePlayer(); room.scene.add(player.root); const wallet = makeWallet(room.scene, room.tray); room.slots.refill = (n) => wallet.take(n); let vanity = null, scope = null, book = null;
  const mouse = new THREE.Vector2(), aimed = new THREE.Vector2(); addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' && !calm) aimed.set((e.clientX / innerWidth) * 2 - 1, (e.clientY / innerHeight) * 2 - 1); });
  const tmpR = new THREE.Vector3(); let yaw = 0, yawGoal = 0, pitch = 0, pitchGoal = 0, spot = null, roam = null, swap = false, ease = 0, lastT = 0, lookX = 0, lookY = 0; const s0 = new THREE.Vector3(), s1 = new THREE.Vector3(); const facing = () => Math.abs(Math.atan2(Math.sin(yaw), Math.cos(yaw))) < 0.6, turned = () => document.body.classList.add('turned');
  const fromP = new THREE.Vector3(), fromQ = new THREE.Quaternion();
  const UP = new THREE.Vector3(0, 1, 0), rp = new THREE.Vector3(), ra = new THREE.Vector3(), rOff = new THREE.Vector2();
  function aimRoom(t) { // from the chair, to so close that the screen fills the window
    mouse.lerp(aimed, 0.05); const tall = W / H < 0.9, u = smooth(trip), T = Math.tan(THREE.MathUtils.degToRad(FOV / 2)), fill = Math.min(SCREEN.h / 2 / T, SCREEN.w / 2 / (T * (W / H))) * 0.985, narrow = Math.max(1, 1.55 / (W / H)), sway = calm ? 0 : Math.sin(t * 0.25) * 0.35;
    rp.set((tall ? 0.3 : -1.1) + sway + mouse.x * 0.7, 6.7 - mouse.y * 0.35, tall ? 17 : Math.min(18.5, 12.2 * narrow)); ra.set(tall ? 0 : 0.45, tall ? 5.6 : 5.75, -0.9); rOff.set(0, 0);
    // look around: drag, the arrow keys, or just move the mouse towards a side
    yaw += (yawGoal - yaw) * (calm ? 1 : 0.12); pitch += (pitchGoal - pitch) * (calm ? 1 : 0.12); const a = (yaw - mouse.x * Math.abs(mouse.x) * 0.32) * (1 - smooth(Math.min(1, trip * 1.5)));
    { const back = (1 - Math.cos(a)) / 2, side = Math.sin(a) ** 2; ra.sub(rp).applyAxisAngle(UP, a); tmpR.copy(ra).setY(0).normalize(); rp.addScaledVector(tmpR, -5.5 * Math.max(back, side * 0.95)); rp.y += back * 0.8; ra.add(rp); ra.y -= 2.4 * Math.max(back, side * 0.7); } ra.y += Math.tan(pitch) * 12 * (1 - u);
    if (roam) { rp.set(roam.x, 6.5 + (calm ? 0 : Math.sin(roam.step * 1.7) * 0.07), roam.z); ra.set(0, Math.tan(pitch) * 12 * (1 - u) - 2.6, -12).applyAxisAngle(UP, a).add(rp); }
    if (ui.open && W > 820) rOff.set(W * 0.17, 0);
    rp.lerp(tmpR.set(SCREEN.at.x, SCREEN.at.y, SCREEN.at.z + fill), u); ra.lerp(SCREEN.at, Math.min(1, u * 1.6)); rOff.multiplyScalar(1 - smooth(Math.min(1, trip * 1.4)));
    if (spot) { // at the arcade machine, lying in bed, and so on
      const p = room.spots[spot]; rOff.set(0, 0);
      if (p.at) { const d = Math.max(p.h / 2 / T, p.w / 2 / (T * (W / H))) * 1.12; ra.copy(p.at); rp.copy(p.at); rp.x += p.face[0] * d; rp.y += d * 0.1; }
      else { rp.copy(p.from); if (p.w) rp.z = Math.max(rp.z, p.to.z + p.w / 2 / (T * (W / H))); rp.y += calm ? 0 : Math.sin(t * 1.1) * 0.05; ra.copy(p.to).sub(p.from).applyAxisAngle(UP, lookX); ra.y += lookY * 6; ra.add(rp); }
    }
    // glide from the last view to the new one
    if (swap) { swap = false; ease = calm ? 0 : 1; fromP.copy(roomCam.position); fromQ.copy(roomCam.quaternion); } ease = Math.max(0, ease - clamp(t - lastT, 0, 0.05) / 1.1); lastT = t;
    roomCam.position.copy(rp); roomCam.lookAt(ra); if (ease > 0) { const e = smooth(ease); roomCam.position.lerp(fromP, e); roomCam.quaternion.slerp(fromQ, e); } roomCam.updateMatrixWorld(); roomCam.setViewOffset(W, H, rOff.x, rOff.y, W, H);
  }
  // the room and the game each have their own day and night
  let dusk = 0, duskGoal = 0, gameDark = 1; const sunMoon = () => { const n = inRoom() ? duskGoal : gameDark; document.body.dataset.light = n ? 'night' : 'day'; return !!n; };
  const inRoom = () => mode === 'room' || mode === 'in' || mode === 'out';
  function setMode(m) { mode = m; sunMoon(); document.body.dataset.act = m; document.body.dataset.mode = ['land', 'hop', 'walk', 'mount'].includes(m) ? 'fly' : m; }
  function resize() { W = innerWidth; H = innerHeight; roomCam.aspect = W / H; renderer.setPixelRatio(ratio); renderer.setSize(W, H, false); composer.setPixelRatio(ratio); composer.setSize(W, H); if (world) { world.camera.aspect = W / H; } }
  addEventListener('resize', resize);
  // Picture quality. It starts at a guess, then steps down by itself until movement is smooth.
  const LEVELS = [[1.25, 4, 1], [1, 2, 1], [0.85, 2, 1], [0.7, 0, 1], [0.55, 0, 0], [0.42, 0, 0]]; let level = 1, settled = false, before = 0, times = [], last = 0, idle = 8;
  const store = { get: () => { try { return +localStorage.getItem('quality') || 0; } catch { return 0; } }, set: (v) => { try { localStorage.setItem('quality', v); } catch { /* private window */ } } };
  function quality(l) {
    level = clamp(l, 0, LEVELS.length - 1); const [r, samples, glow] = LEVELS[level]; ratio = Math.min(devicePixelRatio, 1.25) * r; if (level) ratio = Math.min(ratio, r); bloom.enabled = !!glow;
    for (const t of [composer.renderTarget1, composer.renderTarget2]) if (t.samples !== samples) { t.samples = samples; t.dispose(); } target.setSize(level > 2 ? 560 : 800, level > 2 ? 315 : 450); resize(); times = []; idle = 6;
  }
  { const g = renderer.getContext(), info = g.getExtension('WEBGL_debug_renderer_info'), name = info ? g.getParameter(info.UNMASKED_RENDERER_WEBGL) : ''; quality(Math.max(/swiftshader|basic render|llvmpipe/i.test(name) ? 4 : /intel|uhd|iris|radeon\(tm\) (vega|graphics)|mali|adreno/i.test(name) ? 2 : 1, store.get() - 1)); }
  setMode('room'); view.scene = room.scene; view.camera = roomCam;
  // the graphics card prepares its programs in the background, where the browser can do that
  const prepare = (sc, cam) => { renderer.setRenderTarget(composer.renderTarget1); const done = renderer.compileAsync(sc, cam).catch(() => {}); renderer.setRenderTarget(null); return Promise.race([done, new Promise((r) => setTimeout(r, 9000))]); };
  aimRoom(0); await prepare(room.scene, roomCam); composer.render(); document.body.classList.add('ready');
  let first = performance.now(); renderer.setAnimationLoop((now) => { const dt = clamp((now - first) / 1000, 0, 0.05); first = now; time.value += dt; room.update(time.value); aimRoom(time.value); composer.render(); });
  const early = (e) => { // a click before the world is ready is remembered
    wanted = { act: 'enter' }; if (e.type !== 'click') return; const r = new THREE.Raycaster(); r.setFromCamera(new THREE.Vector2((e.clientX / innerWidth) * 2 - 1, 1 - (e.clientY / innerHeight) * 2), roomCam); const hit = r.intersectObjects(room.hits, true)[0]; if (hit) wanted = { act: hit.object.userData.act, hit };
  }; canvas.addEventListener('click', early); addEventListener('keydown', early);

  // ── part two: the world inside the computer ──
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(FOV, 1, 0.5, 2400), screenCam = new THREE.PerspectiveCamera(FOV, SCREEN.w / SCREEN.h, 0.5, 2400); let steps = 0; const next = async () => { progress(Math.min(0.9, ++steps / 16)); await breathe(); };
  scene.fog = new THREE.Fog('#d5e6dc', 110, 620); scene.environment = shine;
  const hemi = new THREE.HemisphereLight(), sun = new THREE.DirectionalLight(); scene.add(hemi, sun, sun.target); const SUN = new THREE.Vector3(-46, 84, 58);
  await next();

  const sky = await makeSkyWorld(layout, time, next); scene.add(sky.group);
  const boxes = [], updates = [];
  for (const plot of layout.plots) {
    await next(); const b = makeBuilding(plot); plot.view = b; b.group.position.copy(plot.site); b.group.rotation.y = plot.yaw; scene.add(b.group);
    for (const k of b.colliders) { const p = plot.at(k.x, 0, k.z - 3); boxes.push({ x: p.x, z: p.z, y: plot.centre.y, top: plot.centre.y + (plot.building === 'clocktower' || plot.building === 'lighthouse' ? 13 : 7.5), hx: k.hx, hz: k.hz, c: Math.cos(plot.yaw), s: Math.sin(plot.yaw) }); }
    if (b.update) updates.push(b.update);
  }

  // the name, floating in the way
  const font = new FontLoader().parse(capsFont), tints = ['#4f95ff', '#8f7dff', '#4fd884', '#7fbcff'];
  const rows = [me.shortName].flat(), glyphs = rows.flatMap((row, line) => {
    const list = [...row.toLocaleUpperCase('en')].filter((c) => c !== ' ').map((c) => {
      const g = new THREE.ExtrudeGeometry(font.generateShapes(c, 4.6 * Math.min(1, 6 / row.length)), { depth: 1.3, bevelEnabled: true, bevelSize: 0.09, bevelThickness: 0.1, bevelSegments: 3, curveSegments: 12 });
      g.computeBoundingBox(); const w = g.boundingBox.max.x - g.boundingBox.min.x; g.center(); return { g, w };
    });
    let gx = -list.reduce((a, b) => a + b.w + 0.7, -0.7) / 2; for (const l of list) { l.x = gx + l.w / 2; l.y = 9.5 + (rows.length - 1 - line) * 6.2; gx += l.w + 0.7; } return list;
  });
  const letters = glyphs.map(({ g, x, y }, i) => { const mesh = new Kit().add(g, '#10131c', { mat: 'gloss' }).add(g, tints[i % 4], { mat: 'glow', s: [0.9, 0.93, 1.03] }).build(); const home = new THREE.Vector3(x, y + Math.sin(i * 1.4) * 0.5, 30 - Math.abs(x) * 0.1); mesh.position.copy(home); scene.add(mesh); return { mesh, home, v: new THREE.Vector3(), r: new THREE.Vector3(), spin: new THREE.Vector3(), i }; });

  const rider = (fine.value = 0.8, makeDragon()), S = rider.state; fine.value = 1; scene.add(rider.root);
  const spawn = () => { S.pos.copy(layout.start); S.h = Math.PI; S.v = S.vy = S.turn = S.roll = 0; S.vel.set(0, 0, 0); }; spawn();

  vanity = makeVanity(room.scene, room.hot, room.vanity); await next();
  scope = makeScope(); await next(); book = makeBook(() => (room.things.held ? room.things.put() : rise()), () => audio.tone('triangle', 900, 300, 0.12, 0.03));
  const lens = document.createElement('div'); lens.id = 'lens'; lens.innerHTML = '<button aria-label="Zoom in">+</button><button aria-label="Zoom out">&minus;</button>'; document.body.append(lens); lens.children[0].onclick = () => scope.zoom(0.72); lens.children[1].onclick = () => scope.zoom(1.4);
  const hero = makeHero(night), P = { pos: new THREE.Vector3(), h: 0, v: 0, vy: 0, spin: 0 }; scene.add(hero.root); await next();

  // sparks: behind the wings, and wherever something magical happens
  const N = 170, sparks = Array.from({ length: N }, () => ({ life: 0, p: new THREE.Vector3(), v: new THREE.Vector3(), s: 1 })), sparkMesh = new THREE.InstancedMesh(new THREE.OctahedronGeometry(0.11), new THREE.MeshBasicMaterial(), N), GLOW = ['#4f8dff', '#8a6bff', '#4fe08a', '#7fb8ff', '#dfeaff'].map((c) => new THREE.Color(c).multiplyScalar(2.6)); for (let i = 0; i < N; i++) sparkMesh.setColorAt(i, GLOW[i % 5]); sparkMesh.frustumCulled = false; scene.add(sparkMesh); let sparkI = 0, sparkT = 0;
  const spark = (x, y, z, vx = 0, vy = 0, vz = 0, size = 1) => { const p = sparks[sparkI++ % N]; p.life = 1; p.s = size; p.p.set(x, y, z); p.v.set(vx, vy, vz); };
  const burst = (p, n, speed) => { for (let i = 0; i < n; i++) { const a = i * 2.4, u = 1 - (2 * (i + 0.5)) / n, q = Math.sqrt(1 - u * u); spark(p.x, p.y, p.z, Math.cos(a) * q * speed, u * speed + 2, Math.sin(a) * q * speed, 1.7); } };

  // the sky is painted into a picture once, and the day sky only when it is asked for
  const painted = {}, skyOnly = new THREE.Scene(), paintSky = (n) => { if (painted[n]) return; painted[n] = true; const was = night.value; night.value = n; skyOnly.add(sky.painter); const cube = new THREE.WebGLCubeRenderTarget(1024, { type: THREE.HalfFloatType, generateMipmaps: false }); new THREE.CubeCamera(0.1, 200, cube).update(renderer, skyOnly); sky.sky.material.uniforms[n ? 'uDark' : 'uDay'].value = cube.texture; night.value = was; };
  paintSky(1); await next();

  // ── input ──
  let reach = null, auto = null, focus = null, orbit = 0, tilt = 0, zoom = 1, darkGoal = 1, after = null, seat = true, home = null, goal = null, leap = null, skip = null, pending = null, inDoor = false, jumped = false;
  const keys = new Set(), input = { fwd: 0, turn: 0, lift: 0, boost: false };
  const KEY = { ArrowUp: 'u', KeyW: 'u', ArrowDown: 'd', KeyS: 'd', ArrowLeft: 'l', KeyA: 'l', ArrowRight: 'r', KeyD: 'r', ShiftLeft: 'boost', ShiftRight: 'boost', Space: 'up', KeyQ: 'up', KeyX: 'down', KeyC: 'down', KeyZ: 'down' };
  addEventListener('keydown', (e) => {
    if (!book.root.hidden && e.code !== 'Escape') { if (KEY[e.code] === 'l' || KEY[e.code] === 'r') { e.preventDefault(); book.turn(KEY[e.code] === 'l' ? -1 : 1); } else if (e.code === 'Space' && !e.target.closest?.('button')) { e.preventDefault(); book.turn(1); } return; }
    if (spot === 'desk' && e.code !== 'Escape') { const i = room.keyboard.find(e.code); if (i >= 0 && !e.repeat) room.keyboard.press(i, true); if (e.target === room.desktop.area) { if (e.code === 'Tab') { e.preventDefault(); room.desktop.type({ code: 'Tab' }); } else if (/^(Arrow(Up|Down)|Page(Up|Down))$/.test(e.code) && !e.shiftKey) { e.preventDefault(); room.desktop.key(e.code); } else if (!/^(Shift|Control|Alt|Meta)/.test(e.code)) room.desktop.key(e.code); return; } if (e.target.closest?.('button, a')) return; if (room.desktop.minimised) { room.desktop.focus(); return; } if (e.code === 'Enter') { e.preventDefault(); enterComputer(); } else if (['Space', 'ArrowUp', 'ArrowDown'].includes(e.code)) e.preventDefault(); return; }
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.code === 'Escape') { if (ui.open) ui.hide(); else if (room.things.held) room.things.put(); else if (spot) rise(); else leave(); return; }
    if (spot === 'book') return;
    if (e.target.closest?.('button, a, .shots') && ['Enter', 'Space', 'ArrowLeft', 'ArrowRight'].includes(e.code)) return;
    if (mode === 'visit' && e.code === 'KeyE') return mount();
    if (ui.open) return;
    if (spot === 'telescope') { const d = { l: [1, 0], r: [-1, 0], u: [0, 1], d: [0, -1] }[KEY[e.code]]; if (d) { e.preventDefault(); scope.turn(d[0] * 0.004, d[1] * 0.004); } else if (e.key === '+' || e.key === '=') scope.zoom(0.8); else if (e.key === '-') scope.zoom(1.25); return; }
    if (spot) { if (KEY[e.code] || e.code === 'Enter') { e.preventDefault(); if (spot === 'arcade') { if (!e.repeat && (KEY[e.code] === 'up' || e.code === 'Enter')) room.game.press(); if (KEY[e.code]) keys.add(KEY[e.code]); } else if (spot === 'slots') { if (KEY[e.code] === 'd') rise(); else if (!e.repeat) room.slots.press(); } else if (spot === 'sofa' && (KEY[e.code] === 'l' || KEY[e.code] === 'r')) { if (!e.repeat) musicKey(KEY[e.code] === 'l' ? 'prev' : 'next'); } else if (spot === 'sofa' && KEY[e.code] === 'up') { if (!e.repeat) musicKey('play'); } else if (KEY[e.code] !== 'l' && KEY[e.code] !== 'r') rise(); } return; }
    if (e.code === 'KeyN' && !e.repeat && mode === 'room') return document.querySelector('#night').click();
    if (mode === 'room') { if (['l', 'r', 'u', 'd'].includes(KEY[e.code])) { e.preventDefault(); keys.add(KEY[e.code]); turned(); if (!roam && (KEY[e.code] === 'u' || KEY[e.code] === 'd')) startRoam(); } else if (KEY[e.code] === 'up' || e.code === 'Enter') { e.preventDefault(); enterComputer(); } return; }
    if (KEY[e.code]) { e.preventDefault(); keys.add(KEY[e.code]); if (KEY[e.code] !== 'boost') auto = goal = null; }
    else if (e.repeat) return;
    else if (e.code === 'KeyE' || e.code === 'Enter') act();
    else if (e.code === 'KeyH') { audio.roar(); if (!S.roll) S.roll = 1; }
    else if (e.code === 'KeyN') document.querySelector('#night').click();
    else if (e.code === 'KeyR') reset();
    else if (e.code === 'KeyM') ui.show('projects');
  });
  addEventListener('keyup', (e) => { keys.delete(KEY[e.code]); if (spot === 'desk') room.keyboard.release(room.keyboard.find(e.code)); }); addEventListener('blur', () => keys.clear());

  const stick = document.querySelector('#stick'), knob = stick.firstElementChild, ptr = new Map(), thumb = new THREE.Vector2(); let stickId = null, moved = 0;
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  const hitBoxes = layout.plots.map((p) => { const m = new THREE.Mesh(new THREE.BoxGeometry(16, 13, 13)); m.position.copy(p.site).add(new THREE.Vector3(0, 5, 0)); m.rotation.y = p.yaw; m.userData.act = p.id; m.updateMatrixWorld(); return m; });
  const playing = () => mode === 'fly' || mode === 'walk';
  // sit down at the arcade machine or lie down on the bed, and get up again
  function sit(id) { room.things.put(); if (spot === id) return; leaveSpot(); spot = id; swap = true; lookX = lookY = 0; keys.clear(); audio.hop(); document.body.dataset.spot = id; if (id === 'sofa') musicOn(); if (id === 'book') { const s = spot; setTimeout(() => spot === s && book.show(), calm ? 0 : 1900); } if (id === 'telescope') scope.reset(); if (id === 'desk') room.desktop.focus(); turned(); canvas.style.cursor = ''; }
  function leaveSpot() { room.things.put(); if (!spot) return; room.game.rest(); room.slots.drop(); vanity.lift(); vanity.hover(null); book.hide(); room.album.back(); room.headphones.wear(false); room.desktop.blur(); room.keyboard.up(); keys.clear(); delete document.body.dataset.spot; const [x, z] = room.spots[spot].stand; spot = null; roam = { x, z, gx: x, gz: z, step: 0 }; face(); }
  function rise() { if (!spot) return; swap = true; leaveSpot(); }
  // walk around the room: click on the floor, or use the keys
  const face = () => { roomCam.getWorldDirection(tmpR); yaw = yawGoal = Math.atan2(-tmpR.x, -tmpR.z); pitch = pitchGoal = 0; };
  function startRoam() { if (roam) return; swap = true; roam = { x: clamp(roomCam.position.x, -4, 12), z: clamp(roomCam.position.z, 4, 14), step: 0 }; roam.gx = roam.x; roam.gz = roam.z; face(); }
  const BLOCKS = [[-7, -4, 7.8, 2.4], [-16, 5.6, -5.8, 14], [-16, 3, -13, 6], [-14.6, -1, -10.8, 2.8], [14.4, 0, 18, 11], [12.6, 12.4, 18, 21.2], [-7, 19.6, 7, 26], [8.4, 20.8, 18, 26], [-16, 15.2, -10.8, 22], [-2.4, 14.4, 3.4, 20], [5, 1.4, 9, 5.4], [-9.4, 21.4, -6.8, 26]];
  const free = (o, x, z) => { o[x] = clamp(o[x], -13.4, 13.8); o[z] = clamp(o[z], 0, 22.6); for (const [a, b, c, d] of BLOCKS) if (o[x] > a && o[x] < c && o[z] > b && o[z] < d) { const q = [o[x] - a, c - o[x], o[z] - b, d - o[z]], m = q.indexOf(Math.min(...q)); if (m === 0) o[x] = a; else if (m === 1) o[x] = c; else if (m === 2) o[z] = b; else o[z] = d; } };
  function wander(dt) {
    if (!roam) return; const f = (keys.has('u') ? 1 : 0) - (keys.has('d') ? 1 : 0), x0 = roam.x, z0 = roam.z; if (f) { roam.x -= Math.sin(yaw) * f * 9 * dt; roam.z -= Math.cos(yaw) * f * 9 * dt; roam.gx = roam.x; roam.gz = roam.z; }
    else { const dx = roam.gx - roam.x, dz = roam.gz - roam.z, d = Math.hypot(dx, dz), v = Math.min(d, Math.min(11, 2 + d * 3) * dt); if (d > 0.02) { roam.x += (dx / d) * v; roam.z += (dz / d) * v; } } free(roam, 'x', 'z'); roam.step += Math.hypot(roam.x - x0, roam.z - z0);
  }
  const things = room.things; Object.assign(things.env, { read: (id) => { room.desktop.blur(); book.show(id); }, shut: () => { book.hide(); if (spot === 'desk') room.desktop.focus(); }, audio, pressed: () => pressed(), desktop: room.desktop, music: () => { room.headphones.wear(false); if (audio.on && audio.music?.playing) { audio.music.stop(); audio.music.skip(1); } else musicOn(); } });
  room.headphones.closeButton.onclick = () => { room.headphones.wear(false); if (spot === 'desk') room.desktop.focus(); };
  const spotMark = new THREE.Mesh(new THREE.RingGeometry(0.42, 0.58, 40).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#a98bff', transparent: true, opacity: 0.8, depthWrite: false })); spotMark.position.y = 0.09; spotMark.visible = false; room.scene.add(spotMark);
  const pressed = () => document.querySelector('#sound').setAttribute('aria-pressed', audio.on), musicOn = () => { audio.playMusic(); pressed(); }, musicKey = (k) => { audio.musicKey(k); pressed(); };
  // do what was clicked in the room
  function use(act, was) {
    if (spot === 'telescope') { if (Math.hypot(ndc.x * W, ndc.y * H) > Math.min(W, H) * 0.86) rise(); return; }
    if (things.use(act)) return; if (act === 'minimise') { room.desktop.minimise(); sit('desk'); return room.desktop.focus(); }
    if (act === 'key') { sit('desk'); const i = was.instanceId, k = room.keyboard.list[i]; if (!k) return; room.keyboard.press(i); if (k.code.startsWith('Shift')) shifted = !shifted; else { if (k.code === 'Escape') return; room.desktop.type(k, shifted); shifted = false; } return room.desktop.focus(); }
    if (act === 'desktop') { const r = room.desktop.click(was.uv); sit('desk'); if (r === 'game') room.desktop.restore(); else if (r === 'note') room.desktop.focus(); return; }
    if (act === 'cash') { sit('slots'); return wallet.put(room.slots.empty()); } if (act === 'wallet') { const n = wallet.take(50); if (n) room.slots.add(n); return; }
    if (act === 'headphones') { sit('desk'); audio.music?.stop(); room.headphones.wear(!room.headphones.on); return; } if (act === 'player') return musicKey(player.press(was.uv)); if (act === 'lever' || (act === 'slots' && spot === 'slots')) { sit('slots'); return room.slots.press(); } if (act?.startsWith('tool:')) { sit('vanity'); return vanity.choose(+act.slice(5)); } if (act === 'mirror') return sit('vanity');
    if (act === 'record') return audio.music?.playing ? musicKey('next') : sit('sofa'); if (act?.startsWith('photo:')) { const near = spot === 'photos'; sit('photos'); if (near) room.album.take(+act.slice(6)); return; } if (act === spot) return; if (room.spots[act]) return sit(act);
    if (act === 'floor') { if (spot) rise(); else startRoam(); roam.gx = was.point.x; roam.gz = was.point.z; free(roam, 'gx', 'gz'); return turned(); }
    if (act === 'enter') return enterComputer(); const p = plotOf(act); if (p) { if (p.app) openApp(p); else go(act); } else if (spot) rise();
  }
  const aimShip = (e) => { const p = room.spots.arcade, y = tmpR.copy(p.at).setZ(p.at.z - 1.35).project(roomCam).x, z = tmpR.copy(p.at).setZ(p.at.z + 1.35).project(roomCam).x, n = (e.clientX / innerWidth) * 2 - 1; room.game.aim(clamp((n - y) / (z - y), 0, 1)); };
  const plane = new THREE.Plane(UP, 0), ground0 = new THREE.Vector3(); let found = null;
  const pick = (e) => {
    ndc.set((e.clientX / innerWidth) * 2 - 1, 1 - (e.clientY / innerHeight) * 2); found = null;
    if (mode === 'room') {
      ray.setFromCamera(ndc, roomCam); if (wallet.root.visible && spot === 'slots' && ray.intersectObject(wallet.touch)[0]) return 'wallet'; if (player.root.visible && (found = ray.intersectObject(player.front)[0])) return 'player'; { const all = ray.intersectObjects(room.hits, true); found = (spot === 'vanity' && all.find((h) => h.object.userData.act !== 'vanity')) || all[0]; } if (found) return found.object.userData.act;
      if (ray.ray.intersectPlane(plane, ground0) && ground0.x > -15.4 && ground0.x < 16.9 && ground0.z > -3 && ground0.z < 24.9) { found = { point: ground0 }; return 'floor'; } if (!roam && !spot && facing()) return 'enter'; if (spot && room.spots[spot].at) return; const d = ray.ray.direction, o = ray.ray.origin, far = Math.min(d.x ? ((d.x > 0 ? 15.8 : -14.4) - o.x) / d.x : 1e9, d.z ? ((d.z > 0 ? 23.6 : -1.4) - o.z) / d.z : 1e9); found = { point: ground0.set(o.x + d.x * Math.max(0, far), 0, o.z + d.z * Math.max(0, far)) }; return 'floor';
    }
    ray.setFromCamera(ndc, camera); if (!seat && ray.ray.distanceToPoint(S.pos) < 3.2) return 'dragon'; return ray.intersectObjects(hitBoxes, true)[0]?.object.userData.act;
  };
  // things that you hold and move: the lever, and the makeup brush
  let grab = null, shifted = false, dragged = 0; const pull = (p) => room.slots.drag((p.y - p.y0) / (H * 0.2));
  canvas.addEventListener('pointerdown', (e) => {
    ptr.set(e.pointerId, { x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY }); try { canvas.setPointerCapture(e.pointerId); } catch { /* already gone */ } moved = 0;
    grab = null; if (mode === 'room') { const act = pick(e); if (act === 'lever' || (spot === 'slots' && act === 'slots')) grab = 'lever'; else if (spot === 'vanity' && act === 'mirror') { grab = 'brush'; vanity.stroke(found.uv); } else if (spot === 'arcade' && act === 'arcade') { grab = 'ship'; room.game.press(); aimShip(e); } }
    if (e.pointerType === 'touch' && playing() && stickId === null) { stickId = e.pointerId; stick.style.translate = `${e.clientX}px ${e.clientY}px`; knob.style.translate = '0 0'; }
  });
  canvas.addEventListener('pointermove', (e) => {
    const p = ptr.get(e.pointerId);
    if (!p) { if (e.pointerType === 'mouse') { const act = (mode === 'room' || mode === 'visit' || playing()) && pick(e); spotMark.visible = act === 'floor'; if (spotMark.visible) { spotMark.position.x = found.point.x; spotMark.position.z = found.point.z; } if (spot === 'vanity') vanity.hover(act === 'mirror' ? found.point : null); canvas.style.cursor = act === 'lever' ? 'ns-resize' : act === 'mirror' && spot === 'vanity' ? 'none' : act ? 'pointer' : playing() || mode === 'room' ? 'grab' : ''; } return; }
    const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY; moved = Math.max(moved, Math.hypot(p.x - p.x0, p.y - p.y0));
    if (e.pointerId === stickId) { if (moved < 8) return; auto = goal = null; stick.classList.add('on'); thumb.set(p.x - p.x0, p.y - p.y0); const l = Math.min(1, thumb.length() / 56); thumb.setLength(l); knob.style.translate = `${thumb.x * 56}px ${thumb.y * 56}px`; }
    else if (grab === 'lever') { if (moved > 6) pull(p); } else if (grab === 'brush') { const act = pick(e); vanity.hover(act === 'mirror' ? found.point : null); if (act === 'mirror') vanity.stroke(found.uv); } else if (grab === 'ship') aimShip(e); else if (mode === 'room' && room.things.held) { if (moved > 8) room.things.spin(dx, dy); } else if (spot === 'telescope') scope.turn(dx / H * 0.018, dy / H * 0.018); else if (spot && room.spots[spot].at) { if (Math.abs(p.x - p.x0) > 40) rise(); } else if (spot === 'desk' && room.desktop.minimised && room.desktop.noteOpen) { lookX = clamp(lookX + dx * 0.004, -0.6, 0.6); dragged += dy; const n = Math.trunc(dragged / 18); if (n) { dragged -= n * 18; room.desktop.scroll(-n); } } else if (spot) { lookX = clamp(lookX + dx * 0.004, -1.1, 1.1); lookY = clamp(lookY + dy * 0.003, -0.9, 0.7); }
    else if (mode === 'room') { if (moved > 8) { yawGoal += dx * 0.0042; pitchGoal = clamp(pitchGoal + dy * 0.0025, -0.4, 0.4); turned(); } }
    else if (playing() && e.pointerType === 'mouse') { orbit -= dx * 0.005; tilt = clamp(tilt + dy * 0.004, -0.5, 0.9); }
  });
  const up = (e) => {
    ptr.delete(e.pointerId); if (e.pointerId === stickId) { stickId = null; thumb.set(0, 0); stick.classList.remove('on'); }
    const had = grab; grab = null; if (had === 'brush') return vanity.lift(); if (had === 'ship') return; if (had === 'lever' && moved > 6) { room.slots.drop(); return sit('slots'); }
    if (e.type !== 'pointerup' || moved > 8) return; const act = (mode === 'room' || mode === 'visit' || playing()) && pick(e); if (mode === 'room') return use(act, found); if (!act) return;
    if (act === 'dragon') return mount(); const p = plotOf(act); if (p.app && (mode === 'walk' || mode === 'visit') && p === home) openApp(p); else go(act);
  };
  canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);
  canvas.addEventListener('wheel', (e) => { e.preventDefault(); if (mode === 'room' && room.things.held) return; if (spot === 'telescope') return scope.zoom(Math.exp(e.deltaY * 0.0012)); if (spot === 'desk' && room.desktop.minimised) return room.desktop.scroll(Math.sign(e.deltaY) * 2); if (spot) { if (e.deltaY > 0) rise(); return; } if (roam && mode === 'room') return; if (mode === 'room' && e.deltaY < 0) enterComputer(); else zoom = clamp(zoom * Math.exp(e.deltaY * 0.0008), 0.6, 2); }, { passive: false });

  // ── moving between places ──
  const plotOf = (id) => layout.plots.find((p) => p.id === id);
  function enterComputer(then) { if (mode !== 'room') return; rise(); room.desktop.restore(true); spotMark.visible = false; ui.hide(true); after = typeof then === 'function' ? then : null; keys.clear(); yaw = Math.atan2(Math.sin(yaw), Math.cos(yaw)); yawGoal = pitchGoal = 0; audio.chime(); setMode('in'); if (calm) trip = 1; }
  function leave() { if (room.things.held) return room.things.put(); if (spot) return rise(); if (inRoom() || mode === 'land' || mode === 'hop' || mode === 'mount') return; ui.hide(true); auto = focus = goal = home = skip = pending = null; seat = true; keys.clear(); thumb.set(0, 0); spawn(); orbit = tilt = 0; zoom = 1; trip = calm ? 0 : 1; setMode('out'); flash(); }
  const flash = () => { const f = document.querySelector('#flash'); f.classList.remove('go'); void f.offsetWidth; f.classList.add('go'); };
  const saddle = new THREE.Vector3(), foot = new THREE.Vector3(), local = (plot, p, out = new THREE.Vector3()) => out.copy(p).sub(plot.centre).applyAxisAngle(UP, -plot.yaw);
  const DOOR = 3.5, PERCH = [-10.5, 4.6, 6.5], ground = (plot, p) => { const l = local(plot, p, foot); return plot.centre.y + (Math.hypot(l.x, l.z - 8.2) < 3.4 ? 0.19 : 0.02); };
  function openApp(plot) { audio.chime(); audio.music?.hush(true); keys.clear(); renderer.setAnimationLoop(null); ui.app(plot, () => { if (audio.on) audio.music?.hush(false); last = performance.now(); idle = 10; renderer.setAnimationLoop(loop); canvas.focus(); }); }
  function visit(plot) { auto = goal = null; focus = home = plot; setMode('visit'); S.v = S.vy = 0; S.vel.set(0, 0, 0); P.v = 0; keys.clear(); thumb.set(0, 0); audio.chime(); inDoor = true; ui.show(plot.id); }
  // the dragon glides down to the magic circle, and then its rider hops off
  function land(plot, then) { auto = null; home = plot; keys.clear(); setMode('land'); const to = plot.at(0, 1.9, 8.2), far = to.distanceTo(S.pos); leap = { t: 0, len: Math.max(1.1, far / 17), up: Math.max(0, far - 8) * 0.16, from: S.pos.clone(), to, h: S.h + turnTo(S.h, plot.yaw + Math.PI), then }; }
  function hopOff() { const { then } = leap; seat = false; audio.hop(); P.h = home.yaw + Math.PI; P.v = P.vy = 0; leap = { t: 0, from: hero.root.position.clone(), to: home.at(0, 0.02, 4.6), then }; burst(leap.from, 16, 3); setMode('hop'); }
  function mount() { if (mode !== 'walk' && mode !== 'visit') return; ui.hide(true); focus = goal = null; keys.clear(); audio.hop(); leap = { t: 0, from: P.pos.clone(), dragon: S.pos.clone() }; burst(P.pos, 16, 3); setMode('mount'); }
  function act() { if (mode === 'fly') { if (reach) land(reach); } else mount(); }
  function walkTo(plot) { goal = { p: plot.at(0, 0, DOOR), plot }; }
  function place(plot) { seat = false; home = plot; P.pos.copy(plot.at(0, 0.02, DOOR)); P.h = plot.yaw; P.v = P.vy = 0; S.pos.copy(plot.at(...PERCH)); S.h = plot.yaw + Math.PI - 0.6; S.v = S.vy = S.turn = 0; S.vel.set(0, 0, 0); cut = true; }
  function go(id) {
    const plot = plotOf(id); if (!plot) return; if (mode === 'room') return enterComputer(() => go(id)); if (!playing() && mode !== 'visit') return;
    ui.hide(true); if (calm) { place(plot); return visit(plot); } if (!seat && home === plot) { focus = null; setMode('walk'); return walkTo(plot); } if (!seat) { pending = id; return mount(); }
    setMode('fly'); focus = null; const route = makeRoute(layout, S.pos, S.h, plot), len = route.getLength(); auto = { plot, route, len, d: 0, v: Math.max(4, S.v), cruise: Math.max(24, len / 3.8) };
  }
  function reset() { if (!playing()) return; auto = goal = home = skip = null; seat = true; setMode('fly'); spawn(); cut = true; orbit = tilt = 0; zoom = 1; }

  ui.init({
    places, onStart: enterComputer, onGo: go, onEnter: act, onApp: (id) => openApp(plotOf(id)), onReset: reset, onLeave: leave, onLift: (k, on) => { if (on) { keys.add(k); auto = goal = null; } else keys.delete(k); }, onSound: () => audio.toggle(), onNight: () => { if (inRoom()) duskGoal = 1 - duskGoal; else darkGoal = gameDark = darkGoal ? 0 : 1; return sunMoon(); },
    onClose: () => { if (mode === 'visit') { setMode('walk'); focus = null; } canvas.focus(); },
  });
  function route() {
    const id = location.hash.slice(1), plot = plotOf(id);
    if (plot) { place(plot); visit(plot); } else if (id === 'projects') ui.show('projects');
  }
  addEventListener('hashchange', route);

  // ── day and night inside the computer ──
  let glowing = 0.5; const C = (a, b) => [new THREE.Color(a), new THREE.Color(b)], TINT = { sun: C('#fff4e2', '#a4baff'), hs: C('#dfeaff', '#5080f4'), hg: C('#9fb39a', '#163472'), fog: C('#86b8ea', '#142e80') };
  const mix = (t, k, n) => t.copy(TINT[k][0]).lerp(TINT[k][1], n);
  function light(n) {
    night.value = n; mix(sun.color, 'sun', n); mix(hemi.color, 'hs', n); mix(hemi.groundColor, 'hg', n); mix(scene.fog.color, 'fog', n); sky.uFog.value.copy(scene.fog.color);
    if (n < 1) paintSky(0); sun.intensity = 4.2 - n * 3; hemi.intensity = 1.1 + n * 0.25; scene.environmentIntensity = 0.7; for (const m of lit) m.emissiveIntensity = m.userData.base + n * 0.6; glowing = 0.28 + n * 0.3;
  }

  // ── cameras ──
  const camPos = new THREE.Vector3(), camAt = new THREE.Vector3(), wantPos = new THREE.Vector3(), wantAt = new THREE.Vector3(), off = new THREE.Vector2(), wantOff = new THREE.Vector2(), tmp = new THREE.Vector3();
  let cut = true, chase = Math.PI;
  const between = (p, a, b) => { const dx = b.x - a.x, dz = b.z - a.z, u = clamp(((p.x - a.x) * dx + (p.z - a.z) * dz) / (dx * dx + dz * dz), 0, 0.8); return Math.hypot(p.x - a.x - dx * u, p.z - a.z - dz * u); };
  function aim(dt, t) {
    const tall = W / H < 0.9, side = W > 820; wantOff.set(0, 0);
    if (mode === 'visit' && focus) {
      const y = focus.yaw + 0.16, d = 25 * (tall ? 1.3 : 1); wantAt.copy(focus.site); wantAt.y += focus.view.height; wantPos.set(focus.site.x + Math.sin(y) * d, wantAt.y + 6, focus.site.z + Math.cos(y) * d);
      if (side) wantOff.x = Math.min(250, W * 0.2); else wantOff.y = H * 0.29;
    } else if (!inRoom()) {
      const foot = mode === 'walk' || mode === 'hop' || mode === 'mount', who = foot ? P : S, bend = turnTo(chase, who.h); if (mode !== 'walk' || (P.v > 0.5 && Math.abs(bend) < 2.5)) chase += bend * (1 - Math.exp(-dt * (foot ? 1.5 : 3.2))); const a = chase + orbit, e = (foot ? 0.24 : 0.31) + tilt, d = (mode === 'walk' ? 9.5 : foot ? 13 : mode === 'land' ? 16 : 19 + Math.abs(S.v) * 0.13) * zoom * (tall ? 1.45 : 1);
      if (foot) { wantAt.copy(mode === 'walk' ? P.pos : hero.root.position); wantAt.y += 2; wantPos.set(wantAt.x - Math.sin(a) * Math.cos(e) * d, wantAt.y + Math.sin(e) * d, wantAt.z - Math.cos(a) * Math.cos(e) * d); } else {
      wantAt.copy(S.pos).addScaledVector(tmp.set(Math.sin(a), 0, Math.cos(a)), 5); wantAt.y += 2.2 + S.vy * 0.12; wantPos.set(S.pos.x - Math.sin(a) * Math.cos(e) * d, S.pos.y + 1 + Math.sin(e) * d, S.pos.z - Math.cos(a) * Math.cos(e) * d); }
      for (const s of sky.solids) { const h = Math.hypot(wantPos.x - s.c.x, wantPos.z - s.c.z); if (h < s.r + 2 && wantPos.y < s.c.y + 2 && wantPos.y > s.c.y - 6) wantPos.y = s.c.y + 2; }
      if (!ptr.size && (seat ? Math.abs(S.v) > 3 || auto : P.v > 3)) { orbit *= Math.exp(-dt * 0.7); tilt *= Math.exp(-dt * 0.7); } if (ui.open && side) wantOff.x = W * 0.16;
    } else { // seen from the room: the same view you get on entering
      const a = Math.sin(t * 0.12) * (mode === 'room' ? 0.1 : 0.02) + Math.PI; wantAt.copy(S.pos).addScaledVector(tmp.set(Math.sin(a), 0, Math.cos(a)), 5); wantAt.y += 2.2; wantPos.set(S.pos.x - Math.sin(a) * 18.1, S.pos.y + 6.6, S.pos.z - Math.cos(a) * 18.1); chase = Math.PI;
    }
    for (const p of layout.plots) p.view.group.visible = !(mode === 'visit' && focus && p !== focus && between(p.site, wantPos, focus.site) < 9);
    const k = cut || calm ? 1 : 1 - Math.exp(-dt * (mode === 'fly' ? 6.5 : mode === 'visit' ? 2.4 : mode === 'walk' ? 7 : 4)); cut = false; camPos.lerp(wantPos, k); camAt.lerp(wantAt, k); off.lerp(wantOff, k);
    camera.position.copy(camPos); camera.lookAt(camAt); camera.setViewOffset(W, H, off.x, off.y, W, H); screenCam.position.copy(camPos); screenCam.lookAt(camAt);
    sun.target.position.copy(seat ? S.pos : P.pos); sun.position.copy(sun.target.position).add(SUN);
  }
  // ── one step of the world ──
  const m4 = new THREE.Matrix4(), q0 = new THREE.Quaternion(), vv = new THREE.Vector3(), n3 = new THREE.Vector3();
  const push = (nx, ny, nz, depth) => { S.pos.x += nx * depth; S.pos.y += ny * depth; S.pos.z += nz * depth; const into = S.vel.x * nx + S.vel.y * ny + S.vel.z * nz; if (into < -9) audio.bump(-into * 0.5); if (into < 0 && ny < 0.7) S.v *= Math.exp(into * 0.012); if (ny > 0.7 && S.vy < 0) S.vy = 0; };
  function collide() {
    const R = 1.6;
    for (const s of sky.solids) {
      const dx = S.pos.x - s.c.x, dz = S.pos.z - s.c.z, d = Math.hypot(dx, dz) || 1, y = S.pos.y - s.c.y; if (d > s.r + R || y > R || y < -s.depth) continue;
      if (y > -2.6) push(0, 1, 0, R - y); else { const r = s.r * (1 + y / s.depth) ** 0.72 + R; if (d < r) push(dx / d, 0, dz / d, r - d); }
    }
    for (const b of sky.spheres) { n3.copy(S.pos).sub(b.p); const d = n3.length() || 1; if (d < b.r + R) { push(n3.x / d, n3.y / d, n3.z / d, b.r + R - d); S.pos.x -= (n3.z / d) * 0.14; S.pos.z += (n3.x / d) * 0.14; } } // slide around, never stick
    for (const b of boxes) {
      if (S.pos.y > b.top + R || S.pos.y < b.y - 1) continue; const dx = S.pos.x - b.x, dz = S.pos.z - b.z, lx = dx * b.c - dz * b.s, lz = dx * b.s + dz * b.c, qx = clamp(lx, -b.hx, b.hx), qz = clamp(lz, -b.hz, b.hz); let nx = lx - qx, nz = lz - qz; const d = Math.hypot(nx, nz); if (d >= R) continue;
      if (d < 0.01 || S.pos.y > b.top) push(0, 1, 0, b.top + R - S.pos.y); else { nx /= d; nz /= d; push(nx * b.c + nz * b.s, 0, -nx * b.s + nz * b.c, R - d); }
    }
    const d = Math.hypot(S.pos.x, S.pos.z); if (d > layout.far) push(-S.pos.x / d, 0, -S.pos.z / d, (d - layout.far) * 0.2); if (S.pos.y < -36) { S.pos.y = -36; S.vy = Math.max(0, S.vy); } if (S.pos.y > 62) { S.pos.y = 62; S.vy = Math.min(0, S.vy); }
  }
  // everything the rider does when she is not in the saddle
  function afoot(dt, input) {
    S.v *= Math.exp(-dt * 3); S.vy *= Math.exp(-dt * 3); S.turn *= Math.exp(-dt * 4); S.vel.set(0, 0, 0); let sp = 0, air = false;
    if (mode === 'land') { leap.t = Math.min(1, leap.t + dt / leap.len); const u = smooth(leap.t); S.pos.lerpVectors(leap.from, leap.to, u); S.pos.y += Math.sin(u * Math.PI) * leap.up; S.h += turnTo(S.h, leap.h) * Math.min(1, dt * 4); if (leap.t >= 1) { burst(home.at(0, 0.5, 8.2), 30, 7); audio.chime(); hopOff(); } return; }
    if (mode !== 'mount') { S.pos.lerp(vv.copy(home.at(...PERCH)).setY(home.centre.y + PERCH[1] + Math.sin(time.value * 0.9) * 0.5), 1 - Math.exp(-dt * 1.6)); S.h += turnTo(S.h, home.yaw + Math.PI - 0.6) * (1 - Math.exp(-dt * 1.6)); }
    if (mode === 'hop' || mode === 'mount') {
      const up = mode === 'mount'; leap.t = Math.min(1, leap.t + dt / (up ? 1.25 : 1)); const u = leap.t; if (up) { S.pos.lerpVectors(leap.dragon, home.at(0, 3.4, 8.2), smooth(Math.min(1, u * 1.5))); S.h += turnTo(S.h, home.yaw) * Math.min(1, dt * 5); }
      P.pos.lerpVectors(leap.from, up ? saddle : leap.to, smooth(u)); P.pos.y += Math.sin(u * Math.PI) * (up ? 3.6 : 2.6); P.h += turnTo(P.h, up ? S.h : home.yaw + Math.PI) * Math.min(1, dt * 6); if (sparkI % 2 || u < 0.9) spark(P.pos.x, P.pos.y + 1, P.pos.z, 0, -1, 0, 1.2);
      hero.root.position.copy(P.pos); hero.root.rotation.set(0, P.h + smooth(u) * Math.PI * 2, 0); hero.pose(dt, time.value, 'jump'); if (u < 1) return;
      if (up) { seat = true; skip = home; home = null; S.vy = 8; setMode('fly'); chase = S.h; burst(saddle, 20, 5); const id = pending; pending = null; if (id) go(id); } else { burst(P.pos, 18, 4); setMode('walk'); if (leap.then) walkTo(home); inDoor = false; } return;
    }
    if (mode === 'walk') {
      let x = 0, z = 0; if (goal) { vv.copy(goal.p).sub(P.pos).setY(0); if (vv.length() < 0.5) { const p = goal.plot; goal = null; return visit(p); } x = vv.x; z = vv.z; sp = 0.8; }
      else { const has = (k) => (!ui.open && keys.has(k) ? 1 : 0); let f = has('u') - has('d'), q = has('l') - has('r'); if (stickId !== null && moved >= 8) { f = -thumb.y; q = -thumb.x; } const m = Math.min(1, Math.hypot(f, q)); if (m > 0.1) { const a = chase + orbit + Math.atan2(q, f); x = Math.sin(a); z = Math.cos(a); sp = m * (input.boost ? 1.5 : 1); } }
      if (sp) P.h += turnTo(P.h, Math.atan2(x, z)) * (1 - Math.exp(-dt * 11)); P.v += (sp * 8.5 - P.v) * (1 - Math.exp(-dt * 9)); P.pos.x += Math.sin(P.h) * P.v * dt; P.pos.z += Math.cos(P.h) * P.v * dt;
      // keep out of walls and trunks, and on the island
      for (const b of boxes) { if (Math.abs(b.y - home.centre.y) > 0.1 || Math.hypot(P.pos.x - b.x, P.pos.z - b.z) > 14) continue; const dx = P.pos.x - b.x, dz = P.pos.z - b.z, lx = dx * b.c - dz * b.s, lz = dx * b.s + dz * b.c, qx = b.hx + 0.6 - Math.abs(lx), qz = b.hz + 0.6 - Math.abs(lz); if (qx > 0 && qz > 0) { const nx = qx < qz ? Math.sign(lx) * qx : 0, nz = qx < qz ? 0 : Math.sign(lz) * qz; P.pos.x += nx * b.c + nz * b.s; P.pos.z += -nx * b.s + nz * b.c; } }
      for (const k of sky.trunks) { const dx = P.pos.x - k.x, dz = P.pos.z - k.z, d = Math.hypot(dx, dz); if (d < 0.8 && d > 0.001 && Math.abs(k.y - home.centre.y) < 1) { P.pos.x += (dx / d) * (0.8 - d); P.pos.z += (dz / d) * (0.8 - d); } }
      { const dx = P.pos.x - home.centre.x, dz = P.pos.z - home.centre.z, d = Math.hypot(dx, dz), most = home.r * 0.88; if (d > most) { P.pos.x -= (dx / d) * (d - most); P.pos.z -= (dz / d) * (d - most); } }
      const floor = ground(home, P.pos); if (keys.has('up') && P.pos.y <= floor + 0.02) { P.vy = 10.5; audio.hop(); burst(P.pos, 8, 2.5); } P.vy -= 25 * dt; P.pos.y += P.vy * dt; if (P.pos.y <= floor) { P.pos.y = floor; P.vy = 0; } air = P.pos.y > floor + 0.15;
      const l = local(home, P.pos, foot), at = Math.hypot(l.x, l.z - DOOR); if (!inDoor && at < 1.9 && !goal && !air) return visit(home); if (at > 3.2) inDoor = false;
    } else { P.pos.y = ground(home, P.pos); P.h += turnTo(P.h, home.yaw - 0.1) * Math.min(1, dt * 5); }
    hero.root.position.copy(P.pos); hero.root.rotation.set(0, P.h, 0); hero.pose(dt, time.value, air ? 'jump' : 'walk', Math.min(1.25, P.v / 8.5));
  }
  function step(dt) {
    const t = (time.value += dt);
    if (mode === 'in') { trip = Math.min(1, trip + dt / 1.9); if (trip >= 1) { trip = 0; roam = null; yaw = yawGoal = 0; setMode('fly'); cut = true; flash(); ui.started(); const f = after; after = null; f?.(); } }
    else if (mode === 'out') { trip = Math.max(0, trip - dt / 1.6); if (trip <= 0) setMode('room'); }
    if (auto) {
      const left = auto.len - auto.d; auto.v += (Math.min(auto.cruise, Math.max(1.5, left * 1.7)) - auto.v) * Math.min(1, dt * 2.5); auto.d = Math.min(auto.len, auto.d + auto.v * dt); const p = auto.route.getPointAt(auto.d / auto.len), g = auto.route.getTangentAt(Math.min(1, auto.d / auto.len + 0.01));
      S.pos.copy(p); const slow = left < 14, d = turnTo(S.h, slow ? auto.plot.yaw + Math.PI - 0.5 : Math.atan2(g.x, g.z)); S.h += d * Math.min(1, dt * 4); S.turn += (clamp(d * 1.6, -1, 1) - S.turn) * Math.min(1, dt * 5); S.v = auto.v; S.vy = g.y * auto.v; S.vel.copy(g).multiplyScalar(auto.v); if (left < 2.5) land(auto.plot, 'door');
    } else {
      const on = mode === 'fly' && !ui.open, has = (k) => (on && keys.has(k) ? 1 : 0); input.fwd = has('u') - has('d'); input.turn = has('l') - has('r'); input.lift = has('up') - has('down'); input.boost = !!has('boost');
      if (on && stickId !== null && moved >= 8) { input.fwd = Math.max(0.35, 1 - Math.abs(thumb.y) * 0.3); input.turn = -thumb.x; input.lift = -thumb.y * 1.1; }
      if (seat && mode !== 'land') { rider.drive(dt, input); if (mode === 'fly') collide(); } else afoot(dt, input);
    }
    rider.pose(dt, t); rider.root.updateMatrixWorld(true); rider.saddle.getWorldPosition(saddle);
    if (seat) { hero.root.position.copy(saddle); rider.saddle.getWorldQuaternion(hero.root.quaternion); hero.pose(dt, t, 'ride', Math.min(1, Math.abs(S.v) / 24), clamp(S.v / 44, 0, 1)); } audio.drive(mode === 'fly' ? S.v * 0.6 : 0);

    for (const l of letters) { // hit letters spin away, then drift back
      vv.copy(l.mesh.position).sub(S.pos); const d = vv.length(); if (mode === 'fly' && d < 4.3 && S.vel.lengthSq() > 4) { l.v.addScaledVector(vv.divideScalar(d || 1), 7).addScaledVector(S.vel, 0.55); l.spin.set(Math.sin(l.i * 3 + t), Math.cos(l.i * 2 + t), Math.sin(l.i + t)).multiplyScalar(5); S.v *= 0.93; audio.bump(9); }
      vv.copy(l.home).sub(l.mesh.position); vv.y += Math.sin(t * 1.1 + l.i) * 0.3; l.v.addScaledVector(vv, dt * 1.1).multiplyScalar(Math.exp(-dt * 1.3)); l.mesh.position.addScaledVector(l.v, dt); l.spin.multiplyScalar(Math.exp(-dt * 1.4)); l.r.addScaledVector(l.spin, dt); l.r.multiplyScalar(Math.exp(-dt * 0.9 * Math.max(0, 1 - l.spin.length()))); l.mesh.rotation.set(l.r.x, l.r.y, l.r.z);
    }
    sparkT -= dt; if (S.v > 9 && sparkT < 0) { sparkT = S.v > 25 ? 0.018 : 0.04; const q = sparkI % 2 ? 6 : -6; spark(S.pos.x + Math.cos(S.h) * q, S.pos.y + 0.4, S.pos.z - Math.sin(S.h) * q, 0, -0.6, 0); }
    sparks.forEach((p, i) => { p.life = Math.max(0, p.life - dt * 0.9); p.v.multiplyScalar(Math.exp(-dt * 1.8)); p.p.addScaledVector(p.v, dt); sparkMesh.setMatrixAt(i, m4.compose(p.p, q0, vv.setScalar(p.life * p.s))); }); sparkMesh.instanceMatrix.needsUpdate = true;

    if (mode === 'fly' && !auto && !ui.open) for (const p of layout.plots) { const d = p.pad.distanceTo(S.pos); if (p === skip) { if (d > 17) skip = null; } else if (d < 9) { land(p); break; } }
    reach = null; if (mode === 'fly' && !auto) { let best = 42; for (const p of layout.plots) { const d = p.pad.distanceTo(S.pos); if (d < best) { best = d; reach = p; } } }
    ui.prompt(ui.open ? '' : mode === 'walk' ? 'ride' : reach ? 'land' : '');
    if (Math.abs(darkGoal - night.value) > 0.001) light(clamp(night.value + Math.sign(darkGoal - night.value) * dt * (calm ? 99 : 0.8), 0, 1));
    for (const u of updates) u(calm ? 6 : t); sky.update(t, seat ? S.pos : P.pos, dt); aim(dt, t); if (inRoom()) { if (dusk !== duskGoal) { dusk = calm ? duskGoal : clamp(dusk + Math.sign(duskGoal - dusk) * dt * 1.2, 0, 1); room.light(dusk); } room.keyboard.step(dt); room.desktop.step(dt, trip, spot === 'desk'); room.roll(dt, spot === 'desk'); room.novel.step(dt, spot === 'book', calm); room.album.step(dt, roomCam, calm); room.headphones.step(dt, roomCam, calm); room.things.step(dt, t, roomCam, calm, audio.on && audio.music?.playing ? audio.music : null); const hand = room.things.held; if (hand !== (document.body.dataset.held ?? null)) { if (hand) document.body.dataset.held = hand; else delete document.body.dataset.held; } if (mode === 'room') { room.slots.step(dt); wander(dt); } if (spot === 'arcade') { if (ease < 0.3) room.game.step(dt, (keys.has('r') ? 1 : 0) - (keys.has('l') ? 1 : 0), keys.has('up') || keys.has('u') || grab === 'ship'); } else if (mode === 'room') yawGoal += ((keys.has('l') ? 1 : 0) - (keys.has('r') ? 1 : 0)) * dt * 1.7; const tune = audio.on && audio.music?.playing ? audio.music : null; room.update(t, !!spot, tune); aimRoom(t); wallet.step(roomCam, dt, mode === 'room' && spot === 'slots', t); peep = spot === 'telescope' && ease < 0.3; if (lens.classList.contains('on') !== peep) lens.classList.toggle('on', peep); if (peep) scope.step(dt, t, W / H, duskGoal); player.step(roomCam, dt, mode === 'room' && (spot === 'sofa' || (tune && !room.things.held && (!spot || spot === 'bed'))), spot === 'sofa', audio.on ? audio.music : null, t); if (spot === 'vanity' || (mode === 'room' && dressed < 2)) { dressed++; vanity.step(renderer, dt, t, spot === 'vanity'); } }
    // names above the islands
    camera.updateMatrixWorld(); if (playing() && !ui.open) for (const p of layout.plots) { vv.copy(p.site); vv.y += p.view.height * 2 + 4; const d = vv.distanceTo(S.pos); vv.project(camera); ui.label(p.id, vv.z < 1, (vv.x * 0.5 + 0.5) * W, (0.5 - vv.y * 0.5) * H, d, p === home || d < 24); }
  }
  let peep = false, odd = 0, dressed = 0;
  function draw() {
    bloom.strength = inRoom() ? 0.12 + dusk * 0.16 : glowing; if (!inRoom()) { view.scene = scene; view.camera = camera; return composer.render(); }
    if (peep) { view.scene = scope.scene; view.camera = scope.cam; return composer.render(); }
    if (mode !== 'room' || (odd++ % (level > 2 ? 3 : 2) === 0 && (spot ? spot === 'sofa' || spot === 'desk' : Math.cos(yaw) > 0.2) && room.glass.visible)) { renderer.setRenderTarget(target); renderer.render(scene, screenCam); renderer.setRenderTarget(null); }
    view.scene = room.scene; view.camera = roomCam; composer.render();
  }

  light(1); cut = true; world = { camera, sky }; resize(); aim(0.016, 0); steps = 15; await next(); await prepare(scene, screenCam); progress(1);
  canvas.removeEventListener('click', early); removeEventListener('keydown', early);
  function pace(ms) {
    if (settled || document.hidden) return; if (idle > 0) { idle--; return; } times.push(ms); if (times.length < 16) return;
    const m = times.sort((a, b) => a - b)[8]; times = []; if (m < 24) { before = 0; return; }
    if (before && m > before * 0.93) { settled = true; return quality(level - 1); } // fewer pixels did not help, so keep the better picture
    if (level === LEVELS.length - 1) { settled = true; return; } before = m > 55 ? 0 : m; quality(level + (m > 55 ? 2 : 1)); store.set(level);
  }
  function loop(now) { const raw = (now - last) / 1000; last = now; step(clamp(raw, 0, 0.05)); draw(); if (!checked && mode === 'fly') check(); pace(raw * 1000); }
  // If the graphics card shows nothing at all in there, switch to the simplest way of drawing.
  let checked = 0, seen = 0; function check() { if (++seen < 30) return; checked = 1; const g = renderer.getContext(), w = g.drawingBufferWidth, px = new Uint8Array(w * 4); g.readPixels(0, g.drawingBufferHeight >> 1, w, 1, g.RGBA, g.UNSIGNED_BYTE, px); let lit = 0; for (let i = 0; i < px.length; i += 4) if (px[i] + px[i + 1] + px[i + 2] > 24) lit++; if (lit < w * 0.05) { settled = true; quality(4); } }
  step(0.016); renderer.setRenderTarget(target); renderer.render(scene, screenCam); renderer.setRenderTarget(null); room.glass.material.map = target.texture; draw(); last = performance.now(); renderer.setAnimationLoop(loop); document.body.classList.add('playable'); route(); if (wanted && mode === 'room' && !ui.open) use(wanted.act, wanted.hit);
  if (import.meta.env.DEV) window.app = { wallet, scope, book, audio, sit, vanity, player, use, pick, get roam() { return roam; }, get reach() { return reach; }, get found() { return found; }, roomCam, rise, get spot() { return spot; }, composer, step, draw, S, layout, renderer, scene, camera, room, letters, bloom, quality, P, hero, act, mount, openApp: (id) => openApp(plotOf(id)), get seat() { return seat; }, get inDoor() { return inDoor; }, turn: (v) => { yaw = yawGoal = v; }, go, reset, ui, light, get mode() { return mode; }, set dark(v) { darkGoal = v; }, stop: () => renderer.setAnimationLoop(null) };
}

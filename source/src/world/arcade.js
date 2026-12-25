// The little game on the arcade machine. It is drawn on a canvas that is the machine's screen.
import * as THREE from 'three';
import { audio } from '../audio.js';

const W = 324, H = 306, COLS = 7, ROWS = 4, TONES = ['#ffb3d6', '#cdb8ff', '#a8dcff', '#b8f0d4'];
const BUG = [['00100100', '01111110', '11011011', '11111111', '01011010', '10000001'], ['00100100', '01111110', '11011011', '11111111', '01011010', '01000010']];
const SHIP = ['0001000', '0011100', '1111111', '1101011'], HEART = ['01010', '11111', '01110', '00100'];

export function makeArcade() {
  const canvas = document.createElement('canvas'); canvas.width = W; canvas.height = H; const x = canvas.getContext('2d'), texture = new THREE.CanvasTexture(canvas); texture.colorSpace = THREE.SRGBColorSpace;
  let best = 0; try { best = +localStorage.getItem('arcade') || 0; } catch { /* private window */ }
  const g = { state: 'ready', score: 0, lives: 3, wave: 0, ship: W / 2, goal: null, bugs: [], shots: [], bombs: [], bits: [], ox: 0, oy: 0, dir: 1, cool: 0, hurt: 0, t: 0, tilt: 0 };
  const sprite = (rows, px, py, s, c) => { x.fillStyle = c; rows.forEach((row, b) => [...row].forEach((v, a) => { if (v === '1') x.fillRect(Math.round(px + a * s), Math.round(py + b * s), s, s); })); };
  const text = (s, px, py, size, c, align = 'left') => { x.font = `700 ${size}px Consolas, "Cascadia Code Variable", monospace`; x.textAlign = align; x.fillStyle = c; x.fillText(s, px, py); };
  const wave = () => { g.bugs = []; for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) g.bugs.push({ x: 24 + c * 36, y: 44 + r * 27, r }); g.ox = 0; g.oy = Math.min(48, g.wave * 9); g.dir = 1; g.shots = []; g.bombs = []; };
  const start = () => { Object.assign(g, { state: 'play', score: 0, lives: 3, wave: 0, ship: W / 2, goal: null, hurt: 0 }); wave(); audio.chime(); };
  const over = () => { g.state = 'over'; g.t = 0; if (g.score > best) { best = g.score; try { localStorage.setItem('arcade', best); } catch { /* private window */ } } };
  const burst = (px, py, c) => { for (let i = 0; i < 10; i++) g.bits.push({ x: px, y: py, a: Math.cos(i * 0.63) * 70, b: Math.sin(i * 0.63) * 70, l: 0.5, c }); };

  function draw() {
    x.fillStyle = '#17102e'; x.fillRect(0, 0, W, H); for (let i = 0; i < 40; i++) { x.fillStyle = `rgba(255,235,250,${0.25 + 0.3 * Math.sin(g.t * 2 + i)})`; x.fillRect((i * 83) % W, (i * 47 + g.t * (6 + (i % 3) * 5)) % H, 2, 2); }
    text(String(g.score).padStart(4, '0'), 12, 22, 16, '#fff0f9'); text('HI ' + String(Math.max(best, g.score)).padStart(4, '0'), W / 2, 22, 13, '#cdb8ff', 'center'); for (let i = 0; i < g.lives; i++) sprite(HEART, W - 28 - i * 22, 10, 3, '#ff9ccc');
    const frame = BUG[Math.floor(g.t * 2.4) % 2]; for (const b of g.bugs) sprite(frame, b.x + g.ox, b.y + g.oy, 3, TONES[b.r]);
    if (g.state !== 'over' && (g.hurt <= 0 || Math.floor(g.t * 12) % 2)) sprite(SHIP, g.ship - 14, H - 32, 4, '#ffd9ee');
    x.fillStyle = '#fff3b8'; for (const s of g.shots) x.fillRect(s.x - 1.5, s.y, 3, 11); x.fillStyle = '#ff9ccc'; for (const s of g.bombs) x.fillRect(s.x - 2, s.y, 4, 9); for (const p of g.bits) { x.globalAlpha = p.l * 2; x.fillStyle = p.c; x.fillRect(p.x, p.y, 4, 4); } x.globalAlpha = 1;
    if (g.state !== 'play') { x.fillStyle = 'rgba(23,16,46,.72)'; x.fillRect(0, 176, W, 70); text(g.state === 'over' ? 'GAME OVER' : 'PLAY', W / 2, 208, 26, '#ffb3d6', 'center'); if (Math.sin(g.t * 5) > -0.4) text('< SPACE >', W / 2, 234, 15, '#fff0f9', 'center'); }
    texture.needsUpdate = true;
  }
  function step(dt, move, fire) { // move is -1, 0 or 1
    g.t += dt; g.tilt += (move - g.tilt) * Math.min(1, dt * 14); for (const p of g.bits) { p.x += p.a * dt; p.y += p.b * dt; p.l -= dt; } g.bits = g.bits.filter((p) => p.l > 0);
    if (g.state === 'play') {
      if (move) { g.goal = null; g.ship += move * 190 * dt; } else if (g.goal !== null) g.ship += Math.max(-260 * dt, Math.min(260 * dt, g.goal - g.ship)); g.ship = Math.max(16, Math.min(W - 16, g.ship)); g.cool -= dt; g.hurt -= dt;
      if (fire && g.cool <= 0) { g.cool = 0.3; g.shots.push({ x: g.ship, y: H - 44 }); audio.tone('square', 880, 420, 0.1, 0.05); }
      const speed = 16 + g.wave * 7 + (1 - g.bugs.length / (COLS * ROWS)) * 70, xs = g.bugs.map((b) => b.x + g.ox); g.ox += g.dir * speed * dt; if (g.dir > 0 ? Math.max(...xs) > W - 32 : Math.min(...xs) < 8) { g.dir = -g.dir; g.oy += 9; }
      if (g.bugs.length && Math.random() < dt * (0.7 + g.wave * 0.25)) { const b = g.bugs[Math.floor(Math.random() * g.bugs.length)]; g.bombs.push({ x: b.x + g.ox + 12, y: b.y + g.oy + 18 }); }
      for (const s of g.shots) { s.y -= 300 * dt; const i = g.bugs.findIndex((b) => s.x > b.x + g.ox - 2 && s.x < b.x + g.ox + 26 && s.y > b.y + g.oy - 8 && s.y < b.y + g.oy + 20); if (i >= 0) { const [b] = g.bugs.splice(i, 1); s.y = -99; g.score += (ROWS - b.r) * 10; burst(b.x + g.ox + 12, b.y + g.oy + 9, TONES[b.r]); audio.tone('square', 300, 90, 0.14, 0.07); } }
      for (const s of g.bombs) { s.y += (105 + g.wave * 12) * dt; if (g.hurt <= 0 && Math.abs(s.x - g.ship) < 16 && s.y > H - 40 && s.y < H - 14) { s.y = H + 99; g.lives--; g.hurt = 1.5; burst(g.ship, H - 26, '#ff9ccc'); audio.tone('sawtooth', 220, 60, 0.4, 0.1); } }
      g.shots = g.shots.filter((s) => s.y > -20); g.bombs = g.bombs.filter((s) => s.y < H + 9); if (!g.bugs.length) { g.wave++; g.score += 50; wave(); audio.star(); } if (g.lives <= 0 || g.bugs.some((b) => b.y + g.oy > H - 58)) over();
    }
    draw();
  }
  wave(); draw(); document.fonts?.ready.then(draw);
  return { texture, step, state: g, press() { if (g.state === 'ready' || (g.state === 'over' && g.t > 0.6)) start(); }, aim(u) { g.goal = u * W; }, rest() { if (g.state === 'play') { g.state = 'ready'; g.bits = []; g.lives = 3; g.wave = 0; wave(); draw(); } } };
}

// The slot machine: three reels on a canvas, and a lever that you pull. It only plays with pretend coins.
import * as THREE from 'three';
import { audio } from '../audio.js';

const W = 420, H = 220, STEP = 104, C = { p: '#ff8fc4', q: '#ffc6e0', y: '#ffd76e', w: '#ffffff', l: '#b79bff', d: '#6b4fa8', g: '#8fd9b0', b: '#8fc9ff', r: '#ff6f91', k: '#3a2358' };
const ART = { // eight by eight pixels each
  heart: ['.pp..pp.', 'pqqppppp', 'pqpppppp', 'pppppppp', '.pppppp.', '..pppp..', '...pp...', '........'],
  cat: ['l......l', 'll....ll', 'llllllll', 'lkllllkl', 'llllllll', 'lqlkklql', '.llllll.', '........'],
  cherry: ['....gg..', '...g.g..', '..g...g.', '.rr..rr.', 'rwrrrwrr', 'rrrrrrrr', '.rr..rr.', '........'],
  moon: ['..yyy...', '.yyy....', 'yyy.....', 'yyy.....', 'yyyy...y', '.yyyyyy.', '..yyyy..', '........'],
  gem: ['.bbbbbb.', 'bwwbbbbb', 'bwbbbbdb', '.bbbbdb.', '..bbdb..', '...bb...', '........', '........'],
  bow: ['p......p', 'ppp..ppp', 'pqpyypqp', 'ppppyppp', 'ppp..ppp', 'p......p', '........', '........'],
}, KINDS = Object.keys(ART), PAYS = { heart: 200, cat: 120, gem: 90, bow: 70, moon: 60, cherry: 50 };

export function makeSlots(lever) {
  const canvas = document.createElement('canvas'); canvas.width = W; canvas.height = H; const x = canvas.getContext('2d'), texture = new THREE.CanvasTexture(canvas); texture.colorSpace = THREE.SRGBColorSpace;
  const icons = Object.fromEntries(KINDS.map((k) => { const c = document.createElement('canvas'); c.width = c.height = 8; const q = c.getContext('2d'); ART[k].forEach((row, j) => [...row].forEach((v, i) => { if (C[v]) { q.fillStyle = C[v]; q.fillRect(i, j, 1, 1); } })); return [k, c]; }));
  const strips = [0, 1, 2].map((n) => KINDS.map((_, i) => KINDS[(i * (n === 1 ? 5 : 1) + n * 2) % KINDS.length])), reels = [0, 1, 2].map((n) => ({ at: n, from: 0, to: n, t: 1, len: 1 }));
  const g = { coins: 100, spinning: false, win: 0, note: '', pull: 0, held: false, auto: 0, t: 0, last: 0 };
  const mod = (a, n) => ((a % n) + n) % n, shown = () => reels.map((r, n) => strips[n][mod(Math.round(r.at), KINDS.length)]);

  function draw() {
    const flash = g.win > 0 && Math.floor(g.t * 8) % 2; x.fillStyle = flash ? '#ffd9ee' : '#e9dcff'; x.fillRect(0, 0, W, H);
    reels.forEach((r, n) => { const X = 18 + n * 132; x.save(); x.beginPath(); x.rect(X, 14, 120, 150); x.clip(); x.fillStyle = '#fffafd'; x.fillRect(X, 14, 120, 150); x.imageSmoothingEnabled = false; const base = Math.floor(r.at), f = r.at - base; for (let i = -1; i < 3; i++) x.drawImage(icons[strips[n][mod(base + i, KINDS.length)]], X + 20, 53 + (f - i) * STEP, 80, 80); const s = x.createLinearGradient(0, 14, 0, 164); s.addColorStop(0, 'rgba(90,60,150,.4)'); s.addColorStop(0.28, 'rgba(90,60,150,0)'); s.addColorStop(0.72, 'rgba(90,60,150,0)'); s.addColorStop(1, 'rgba(90,60,150,.4)'); x.fillStyle = s; x.fillRect(X, 14, 120, 150); x.restore(); });
    x.fillStyle = '#ff8fc4'; for (const [a, s] of [[4, 1], [W - 4, -1]]) { x.beginPath(); x.moveTo(a, 80); x.lineTo(a + 12 * s, 89); x.lineTo(a, 98); x.fill(); }
    x.font = '700 26px Consolas, "Cascadia Code Variable", monospace'; x.fillStyle = '#4a2f86'; x.textAlign = 'left'; x.fillText('$ ' + g.coins, 20, 202); x.textAlign = 'right'; x.fillStyle = '#d6458f'; x.fillText(g.note, W - 20, 202); texture.needsUpdate = true;
  }
  function spin() {
    if (g.spinning) return; g.note = ''; if (g.coins < 5) { const more = refill?.(50) || 0; g.coins += more || 100; g.note = more ? 'wallet -' + more : 'gift +100'; } g.coins -= 5; g.spinning = true; g.win = 0;
    const lucky = Math.random() < 0.22 ? KINDS[Math.floor(Math.random() * KINDS.length)] : null; // luckier than a real one
    reels.forEach((r, n) => { const stop = lucky ? strips[n].indexOf(lucky) : Math.floor(Math.random() * KINDS.length); r.from = Math.round(r.at) % KINDS.length; r.to = KINDS.length * (4 + n * 2) + stop; r.t = 0; r.len = 1.3 + n * 0.55; });
  }
  function settle() {
    g.spinning = false; const s = shown(), three = s[0] === s[1] && s[1] === s[2], two = s[0] === s[1] || s[1] === s[2] || s[0] === s[2], win = three ? PAYS[s[0]] : two ? 10 : 0; g.coins += win; g.win = win ? (three ? 3 : 0.9) : 0; g.note = win ? '+' + win : '';
    if (three) { audio.star(); audio.chime(); } else if (two) audio.chime(); else audio.tone('sine', 260, 180, 0.25, 0.1);
  }
  let refill = null; draw(); document.fonts?.ready.then(draw);
  return {
    texture, state: g, shown,
    set refill(f) { refill = f; },
    // money out of the machine, and back in
    empty() { if (g.spinning || !g.coins) return 0; const n = g.coins; g.coins = 0; g.note = '-' + n; draw(); return n; }, add(n) { g.coins += n; g.note = '+' + n; draw(); },
    drag(d) { g.held = true; g.pull = Math.max(0, Math.min(1, d)); if (d < 0.5) g.fired = false; if (g.pull > 0.8 && !g.fired) { g.fired = true; spin(); audio.tone('triangle', 180, 90, 0.18, 0.2); } }, // 0 is up, 1 is all the way down
    drop() { if (!g.held) return; g.held = false; if (g.pull > 0.4 && !g.fired) spin(); g.fired = false; },
    press() { if (!g.auto && !g.spinning) g.auto = 1; },
    step(dt) {
      g.t += dt; g.win = Math.max(0, g.win - dt);
      if (g.auto) { g.pull += dt * 4.5; if (g.pull >= 1) { g.pull = 1; g.auto = 0; spin(); audio.tone('triangle', 180, 90, 0.18, 0.2); } } else if (!g.held) g.pull += (0 - g.pull) * (1 - Math.exp(-dt * 9));
      lever.rotation.x = -0.3 + g.pull * 1.75; if (!g.spinning && !g.win && Math.floor(g.t) === g.last) return; g.last = Math.floor(g.t);
      let busy = false; for (const r of reels) if (r.t < 1) { r.t = Math.min(1, r.t + dt / r.len); const u = 1 - (1 - r.t) ** 3, was = Math.floor(r.at); r.at = r.from + (r.to - r.from) * u; if (r.t === 1) audio.tone('square', 240, 120, 0.09, 0.08); else if (Math.floor(r.at) !== was) audio.tone('square', 700, 650, 0.02, 0.02); if (r.t < 1) busy = true; }
      if (g.spinning && !busy) settle(); draw();
    },
  };
}

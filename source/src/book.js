// The blue book in the bookcase: all of Wuthering Heights (Emily Brontë, 1847), with pages that turn.
const LINE = 21, ROWS = 25, WIDTH = 372, SIZE = 14, FONT = `${SIZE}px Consolas, "Cascadia Code Variable", monospace`, LOVE = 'he’s more myself than I am';

export function makeBook(onClose, onTurn) {
  const root = document.createElement('div'); root.id = 'book'; root.hidden = true; root.setAttribute('role', 'dialog'); root.setAttribute('aria-label', 'Wuthering Heights');
  root.innerHTML = '<div class="tome"><i class="hand l"></i><i class="hand r"></i><div class="cover"></div><div class="page l"></div><div class="page r"></div><div class="leaf" hidden><div class="page r"></div><div class="page l"></div></div><button class="ribbon" aria-label="Go to the line about Heathcliff"></button><button class="turn back" aria-label="Previous page"><svg viewBox="0 0 24 24"><path class="wave" d="M15 5l-7 7 7 7"/></svg></button><button class="turn next" aria-label="Next page"><svg viewBox="0 0 24 24"><path class="wave" d="M9 5l7 7-7 7"/></svg></button></div>';
  document.body.append(root); const $ = (s) => root.querySelector(s), tome = $('.tome'), left = $('.tome > .page.l'), right = $('.tome > .page.r'), leaf = $('.leaf'), front = leaf.children[0], back = leaf.children[1];
  let pages = null, love = 2, at = 0, side = 1, busy = false, one = false; // at: the left page that is open; side: which one a phone shows

  // break the text into lines and the lines into pages
  function lay(text) {
    const x = document.createElement('canvas').getContext('2d'); x.font = FONT; const wide = new Map(), measure = (w) => { let v = wide.get(w); if (v === undefined) wide.set(w, (v = x.measureText(w).width)); return v; }, space = measure(' ');
    const out = [{ kind: 'title' }, { kind: 'quote' }]; let page = null; const fresh = () => { page = { lines: [] }; out.push(page); }, put = (l) => { if (page.lines.length >= ROWS) fresh(); page.lines.push(l); return out.length - 1; };
    for (const para of text.split('\n')) {
      if (/^CHAPTER [IVXL]+$/.test(para)) { fresh(); page.lines.push({}, { t: para, kind: 'head' }, {}); continue; }
      const words = para.split(' '), marked = para.indexOf(LOVE); let row = [], used = 22, first = true, chars = 0, from = 0;
      const flush = (last) => { const t = row.join(' '), l = { t, first, last }; if (marked >= 0) { const a = Math.max(0, marked - from), b = Math.min(t.length, marked + LOVE.length - from); if (b > a && a < t.length) l.mark = [a, b]; } const n = put(l); if (l.mark) love = n; from = chars; row = []; used = 0; first = false; };
      for (const w of words) { const v = measure(w); if (row.length && used + space + v > WIDTH) flush(false); used += (row.length ? space : 0) + v; row.push(w); chars += w.length + 1; } flush(true);
    }
    return out;
  }
  function fill(el, n) {
    el.replaceChildren(); const p = pages[n]; el.classList.toggle('none', !p); if (!p) return; const add = (cls, text, to = el) => { const d = document.createElement(cls === 'mark' ? 'mark' : 'div'); if (cls !== 'mark') d.className = cls; d.textContent = text; to.append(d); return d; };
    if (p.kind === 'title') { add('big', 'Wuthering Heights'); add('by', 'Emily Brontë'); add('by small', '1847'); return; }
    if (p.kind === 'quote') { add('love', 'he is more myself than i am'); add('by', '♥'); add('by small', 'Catherine, chapter IX'); return; }
    for (const l of p.lines) { const d = add('line' + (l.kind ? ' ' + l.kind : '') + (l.first ? ' first' : '') + (l.t && !l.last && !l.kind ? ' full' : ''), ''); if (l.mark) { d.append(l.t.slice(0, l.mark[0])); add('mark', l.t.slice(...l.mark), d); d.append(l.t.slice(l.mark[1])); } else d.textContent = l.t ?? ''; }
    add('no', n + 1);
  }
  const show = () => { fill(left, at); fill(right, at + 1); tome.classList.toggle('left', one && side === 0); $('.back').disabled = at === 0 && (!one || side === 0); $('.next').disabled = at + 2 >= pages.length && (!one || side === 1); };
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function open(to) { // turn one leaf, however many pages it skips
    to -= to % 2; if (busy || to === at || to < 0 || to >= pages.length) return; onTurn(); const ahead = to > at; if (calm) { at = to; return show(); } busy = true;
    if (ahead) { fill(front, at + 1); fill(back, to); fill(right, to + 1); } else { fill(front, to + 1); fill(back, at); fill(left, to); } leaf.hidden = false;
    const run = leaf.animate([{ transform: `rotateY(${ahead ? 0 : -180}deg)` }, { transform: `rotateY(${ahead ? -180 : 0}deg)` }], { duration: 620, easing: 'cubic-bezier(.45,.05,.3,1)' }); run.onfinish = run.oncancel = () => { busy = false; at = to; show(); leaf.hidden = true; };
  }
  function turn(d) { if (!pages || busy) return; if (one && ((d > 0 && side === 0) || (d < 0 && side === 1))) { side = d > 0 ? 1 : 0; onTurn(); return show(); } if (one && at + d * 2 >= 0 && at + d * 2 < pages.length) side = d > 0 ? 0 : 1; open(at + d * 2); }
  const fit = () => { one = innerWidth < innerHeight * 0.95; const w = one ? 470 : 1010, s = Math.min((innerWidth - (one ? 16 : 60)) / w, (innerHeight - (one ? 150 : 90)) / 640, 1.5); tome.style.setProperty('--s', s); tome.classList.toggle('one', one); if (pages) show(); };
  addEventListener('resize', () => root.hidden || fit());
  $('.next').onclick = () => turn(1); $('.back').onclick = () => turn(-1); $('.ribbon').onclick = () => { if (!pages) return; const n = at === love - (love % 2) ? 0 : love; side = n ? love % 2 : 1; if (n - (n % 2) === at) show(); else open(n); };
  let x0 = null; root.addEventListener('pointerdown', (e) => { x0 = e.clientX; }); root.addEventListener('pointerup', (e) => { if (x0 === null) return; const d = e.clientX - x0; x0 = null; if (e.target.closest('button')) return; if (Math.abs(d) > 45) return turn(d < 0 ? 1 : -1); if (Math.abs(d) > 8 || getSelection()?.toString()) return; if (!e.target.closest('.tome')) return onClose(); const r = tome.getBoundingClientRect(); turn(e.clientX > r.left + r.width / 2 ? 1 : -1); });
  root.addEventListener('wheel', (e) => { if (Math.abs(e.deltaY) > 20) turn(e.deltaY > 0 ? 1 : -1); }, { passive: true });
  return {
    root, turn, get at() { return at; }, get pages() { return pages; }, get love() { return love; },
    async show() {
      root.hidden = false; at = 0; side = 1; if (!pages) { pages = [{ kind: 'title' }, { kind: 'quote' }]; fit(); try { const r = await fetch(new URL('books/wuthering-heights.txt', document.baseURI)); if (!r.ok) throw new Error(r.status); const text = await r.text(); await document.fonts?.load(FONT); pages = lay(text); } catch { pages = null; } if (!pages) { pages = [{ kind: 'title' }, { kind: 'quote' }]; fit(); pages = null; return; } } fit();
    },
    hide() { root.hidden = true; },
  };
}

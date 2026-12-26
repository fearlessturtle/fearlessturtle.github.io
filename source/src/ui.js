// The parts of the page that are not 3D: title, buttons, and the side panel.
import { me, projects } from './content.js';

const $ = (s) => document.querySelector(s);
export function el(tag, attrs = {}, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) if (v != null) k.startsWith('on') ? e.addEventListener(k.slice(2), v) : e.setAttribute(k, v);
  e.append(...kids.flat().filter((x) => x != null)); return e;
}
const link = (l, cls = 'btn') => el('a', { class: cls, href: l.url, ...(l.url.startsWith('mailto:') ? {} : { target: '_blank', rel: 'noopener' }) }, l.label);
// some embedded pages may not change their address
const setHash = (u) => { try { history.replaceState(null, '', u); } catch { /* fine without */ } };
let openApp = (id) => { location.href = projects.find((p) => p.id === id).app; }; // without 3D, just go there
const myLinks = me.links.filter((l) => l.url);

function projectBody(p) {
  const shots = p.images?.length ? el('div', { class: 'shots', tabindex: '0', 'aria-label': 'Pictures of ' + p.title }, p.images.map((i) => el('img', { src: i.src, alt: i.alt, width: 1120, height: 630, loading: 'lazy', ...(p.app ? { class: 'opens', onclick: () => openApp(p.id) } : {}) }))) : null;
  return [
    el('p', { class: 'kind' }, p.kind), el('h2', { id: 'panel-title' }, p.title), el('p', { class: 'lead' }, p.summary),
    p.app ? el('div', { class: 'row' }, el('button', { class: 'btn', onclick: () => openApp(p.id) }, 'Open ' + p.title)) : null, shots,
    (p.text ?? []).map((t) => el('p', {}, t)),
    p.points?.length ? el('ul', {}, p.points.map((t) => el('li', {}, t))) : null,
    p.tech?.length ? el('p', { class: 'tech' }, el('b', {}, 'Made with '), p.tech.join(', ')) : null,
    p.links?.length ? el('div', { class: 'row' }, p.links.map((l, i) => link(l, i || p.app ? 'btn quiet' : 'btn'))) : null,
  ].flat();
}
function cvBody() {
  return [
    el('h2', { id: 'panel-title' }, 'My CV'),
    ...(me.cvUrl
      ? [el('p', { class: 'lead' }, 'The short version of everything on these islands, on paper.'), el('div', { class: 'row' }, link({ label: 'Open my CV', url: me.cvUrl }))]
      : [el('p', { class: 'lead' }, 'The CV is still at the printer. It will be linked here soon.'), myLinks.length ? el('div', { class: 'row' }, myLinks.map((l) => link(l, 'btn quiet'))) : null]),
  ];
}
function contactBody() {
  return [el('h2', { id: 'panel-title' }, 'Say hello'), el('p', { class: 'lead' }, 'You can find me here:'), el('div', { class: 'row' }, myLinks.map((l) => link(l)))];
}
function placesBody(go) {
  return [
    el('h2', { id: 'panel-title' }, me.name), el('p', {}, me.intro),
    el('div', { class: 'list' }, projects.map((p) => el('article', {},
      el('h3', {}, p.title), el('p', {}, p.summary), el('p', { class: 'tech' }, (p.tech ?? []).join(', ')),
      el('div', { class: 'row' }, p.app ? el('button', { class: 'btn small', onclick: () => openApp(p.id) }, 'Open') : null, el('button', { class: p.app ? 'btn quiet small' : 'btn small', onclick: () => go(p.id) }, go.is3D ? 'Fly there' : 'Read more'), (p.links ?? []).map((l) => link(l, 'btn quiet small')))))),
    el('h2', {}, 'CV and contact'),
    el('div', { class: 'row' }, me.cvUrl ? link({ label: 'Open my CV', url: me.cvUrl }) : el('button', { class: 'btn', onclick: () => go('cv') }, 'My CV'), myLinks.map((l) => link(l, 'btn quiet'))),
  ];
}

export const ui = {
  open: null,
  init({ places = [], onStart, onGo, onClose, onNight, onSound, onReset, onEnter, onLeave, onApp, onLift }) {
    if (onApp) openApp = onApp;
    this.go = onGo; this.onClose = onClose;
    document.title = me.name; $('#name').textContent = me.name;
    $('#leave').onclick = onLeave;
    for (const [id, k] of [['#rise', 'up'], ['#sink', 'down']]) { const b = $(id); b.onpointerdown = (e) => { e.preventDefault(); b.setPointerCapture(e.pointerId); onLift(k, true); }; b.onpointerup = b.onpointercancel = () => onLift(k, false); b.oncontextmenu = (e) => e.preventDefault(); }
    this.labels = Object.fromEntries(places.map((p) => { const b = el('button', { class: 'mark', tabindex: '-1', 'aria-label': p.title, 'data-name': p.title, onclick: () => onGo(p.id) }); $('#labels').append(b); return [p.id, b]; })); $('#places').onclick = () => this.show('projects');
    $('#cv').onclick = () => onGo('cv');
    if (me.cvUrl) $('#cv').replaceWith(el('a', { id: 'cv', class: 'pill icon', href: me.cvUrl, target: '_blank', rel: 'noopener', title: 'My CV', 'aria-label': 'My CV' }, ...$('#cv').childNodes));
    $('#night').onclick = () => { const n = onNight(); $('#night').setAttribute('aria-pressed', n); };
    $('#sound').onclick = () => { const s = onSound(); $('#sound').setAttribute('aria-pressed', s); };
    $('#reset').onclick = onReset; $('#prompt').onclick = onEnter; $('#close').onclick = () => this.hide();
  },
  show(id) {
    const p = projects.find((x) => x.id === id), body = p ? projectBody(p) : id === 'cv' ? cvBody() : id === 'contact' ? contactBody() : placesBody(Object.assign((x) => this.go(x), { is3D: !document.body.classList.contains('flat') }));
    $('#panel-body').replaceChildren(...body.flat().filter(Boolean)); $('#panel').scrollTop = 0; $('#panel').hidden = false; document.body.classList.add('reading'); this.open = id;
    $('#close').focus({ preventScroll: true });
    if (location.hash.slice(1) !== id) setHash('#' + id);
  },
  hide(silent) {
    if (!this.open) return; this.open = null; $('#panel').hidden = true; document.body.classList.remove('reading'); setHash(location.pathname + location.search);
    if (!silent) this.onClose?.();
  },
  started() { document.activeElement?.blur(); $('#help').classList.remove('gone'); clearTimeout(this.timer); this.timer = setTimeout(() => $('#help').classList.add('gone'), 9000); },
  // a name tag that follows an island; it hides when you are close
  label(id, front, x, y, d, close) {
    const b = this.labels[id], show = front && !close && x > 40 && x < innerWidth - 40 && y > 70 && y < innerHeight - 90;
    b.classList.toggle('on', show); if (show) { b.style.translate = `calc(${x.toFixed(1)}px - 50%) calc(${y.toFixed(1)}px - 100%)`; }
  },
  // what E, or a tap on the button, does now: 'ride' the dragon, or 'land' and hop off
  prompt(what) { const b = $('#prompt'); if (this.asked === what) return; this.asked = what; if (what) { b.dataset.state = what; b.setAttribute('aria-label', what === 'ride' ? 'Get on the dragon' : 'Land and get off'); } b.classList.toggle('on', !!what); b.tabIndex = what ? 0 : -1; },
  // a project that runs inside the site
  app(plot, onEnd) {
    const box = $('#inside'), frame = el('iframe', { src: plot.app, title: plot.title, allow: 'fullscreen; autoplay; midi' }); box.prepend(frame); box.hidden = false; setHash('#' + plot.id); frame.onload = () => frame.contentWindow?.focus();
    const end = () => { box.hidden = true; frame.remove(); removeEventListener('keydown', esc, true); onEnd(); }, esc = (e) => { if (e.code === 'Escape') { e.stopPropagation(); end(); } }; addEventListener('keydown', esc, true); $('#inside-close').onclick = end; $('#inside-close').focus();
  },
  flat() { document.body.classList.add('flat'); this.go = (id) => this.show(id); this.show('projects'); },
};

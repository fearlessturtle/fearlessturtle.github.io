// The screens of Sports Manager. Every rule and number comes from the Java code in engine.js.
import * as engine from './engine.js';

const $ = (s) => document.querySelector(s), app = $('#app'), KEY = 'sports-manager-save';
const h = (tag, props = {}, ...inside) => {
  const { on = {}, style, ...rest } = props, node = Object.assign(document.createElement(tag), rest);
  if (style) for (const [k, v] of Object.entries(style)) node.style.setProperty(k, v);
  for (const [k, f] of Object.entries(on)) node.addEventListener(k, f);
  node.append(...inside.flat().filter((x) => x != null && x !== false)); return node;
};
const p = (className, text) => h('p', { className }, text), chip = (className, text) => h('span', { className: `chip ${className}` }, text);
const button = (kind, text, click, more = {}) => h('button', { type: 'button', className: kind, on: { click }, ...more }, text);
const club = (t) => `${t.crest} ${t.name}`, badge = (t, text = club(t)) => h('span', { className: 'chip badge', style: { '--club': t.color } }, text);
const orbs = () => [1, 2, 3].map((i) => h('i', { className: `orb orb-${i}`, ariaHidden: 'true' }));
const show = (className, ...inside) => { clearInterval(live); $('#toast').hidden = true; app.className = className; app.replaceChildren(...inside.flat()); scrollTo(0, 0); };
let mine = null, sport = '', live, hush;
const say = (text) => { $('#toast').textContent = text; $('#toast').hidden = false; clearTimeout(hush); hush = setTimeout(() => { $('#toast').hidden = true; }, 3600); };
const ball = () => sport === 'Basketball', league = () => { const l = JSON.parse(engine.league(mine ?? '')); mine = l.mine.name; sport = l.sport; return l; };
const head = (eyebrow, title, ...right) => h('header', {}, h('div', {}, p('eyebrow', eyebrow), title), h('div', { className: 'right' }, ...right));

// ---- main menu
function menu() {
  const pick = h('select', { ariaLabel: 'Sport' }, ['Basketball', 'Football'].map((s) => h('option', {}, s))); pick.value = 'Football';
  const file = h('input', { type: 'file', accept: '.json,application/json', hidden: true, on: { change: async () => { if (file.files[0]) load(await file.files[0].text()); } } });
  let kept = null; try { kept = localStorage.getItem(KEY); } catch { /* storage can be switched off */ }
  show('menu', orbs(), h('div', { className: 'stage' },
    h('section', { className: 'hero' }, p('eyebrow', 'MATCHDAY CONTROL'), h('h1', {}, 'Sports Manager'), p('copy', 'Pick a sport. Build your team. Dominate.'),
      h('div', { className: 'chips' }, chip('football', 'Football'), chip('basketball', 'Basketball'), chip('save', 'Save / Load')), p('note', 'Crush your season. Save it. Come back for more.')),
    h('section', { className: 'card jump' }, h('h2', {}, 'Jump in'), p('sub', 'Pick a sport. Go.'), pick,
      h('div', { className: 'row' }, button('primary', 'Start Game', () => { mine = null; engine.start(pick.value); board(); }), button('secondary', 'Load Game', () => kept ? load(kept) : file.click())),
      h('div', { className: 'row' }, kept ? button('ghost', 'Load from a file', () => file.click()) : null, h('a', { className: 'ghost', href: 'https://github.com/fearlessturtle/216project', target: '_blank', rel: 'noopener' }, 'See the code')), file)));
}
function load(text) { try { mine = engine.load(text); board(); say('Game loaded.'); } catch { say('Please choose a file made by Save Game.'); } }

// ---- the league
function board(note) {
  const l = league(), next = l.next;
  const pick = h('select', { ariaLabel: 'Managed club', on: { change: () => { mine = pick.value; board(); } } }, l.teams.map((t) => h('option', { value: t.name }, club(t)))); pick.value = mine;
  let title = 'No fixtures available', detail = 'Season complete';
  if (next) { const home = next.home.name === mine, away = next.away.name === mine, other = home ? next.away : next.home;
    if (home || away) { title = `${home ? 'Home' : 'Away'} game vs ${club(other)}`; detail = `Opponent: ${club(other)}`; } else { title = `${club(next.home)} vs ${club(next.away)}`; detail = 'League schedule'; } }
  const cell = (text, tag = 'td') => h(tag, {}, String(text));
  show('light', head('THE STANDINGS', h('div', {}, h('h1', {}, `${sport} Control Room`), p('line', 'You control the league. Make the right moves.'),
    h('div', { className: 'fixture' }, p('eyebrow', 'UP NEXT'), h('h2', {}, title), p('line', detail))), chip('gold', `Week: ${l.week}`), h('label', { className: 'line' }, 'Managed Club ', pick), badge(l.mine)),
  h('section', { className: 'card grow' }, h('div', { className: 'cap' }, h('h2', {}, 'The table'), p('sub', "Win = 2 points. Draw = 1 point. That's it.")),
    h('div', { className: 'scroll' }, h('table', {}, h('thead', {}, h('tr', {}, ['#', 'Team', 'P', 'W', 'D', 'L', 'Pts', 'GD'].map((t) => cell(t, 'th')))),
      h('tbody', {}, l.table.map((r, i) => h('tr', { className: r.name === mine ? 'mine' : '' }, [i + 1, club(r), r.played, r.wins, r.draws, r.losses, r.points, r.difference].map((t) => cell(t)))))))),
  h('footer', {}, button('secondary', 'Squad', () => squad()), button('secondary', 'Training', training), button('ghost', 'Save Game', save), h('span', { className: 'grow line' }, note ?? `Managing ${club(l.mine)}`),
    button('ghost', 'Home', menu), button('primary', l.over ? 'New Season' : 'Proceed to Match', () => { if (l.over) { engine.newSeason(); board('New season started.'); } else before(l); })));
}
function save() {
  const text = engine.save(mine); let kept = true; try { localStorage.setItem(KEY, text); } catch { kept = false; }
  const a = h('a', { href: URL.createObjectURL(new Blob([text], { type: 'application/json' })), download: `${sport.toLowerCase()}-${mine.toLowerCase().replace(/\W+/g, '-')}.json` }); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 9000);
  say(kept ? 'Game saved in this browser and as a file.' : 'Game saved as a file.');
}

// ---- squad and coaches
function squad(coaches = false) {
  const t = JSON.parse(engine.squad(mine)), tab = (text, on, go) => button(`tab${on ? ' on' : ''}`, text, go, { ariaPressed: String(on) });
  const table = (names, rows) => h('div', { className: 'scroll' }, h('table', { className: 'roster' }, h('thead', {}, h('tr', {}, names.map((n) => h('th', {}, n)))), h('tbody', {}, rows.map(([kind, ...cells]) => h('tr', { className: kind }, cells.map((c) => h('td', {}, String(c))))))));
  show('light', head('THE SQUAD', h('h1', {}, 'Your squad. Your coaches. Right here.'), badge(t, `${t.crest} Active Club: ${t.name}`)),
    h('section', { className: 'card grow' }, h('div', { className: 'tabs' }, tab('Players', !coaches, () => squad()), tab('Coaches', coaches, () => squad(true))),
      h('div', { className: 'cap' }, h('h2', {}, coaches ? 'Coaches' : 'Players'), p('sub', coaches ? "Who's coaching this week." : "Who's ready. Who needs rest.")),
      coaches ? table(['Name', 'Speciality', 'Exp (yrs)', 'Bonus'], t.coaches.map((c) => ['', c.name, c.speciality, c.experience, c.bonus]))
        : table(['Name', 'Pos', 'Rating', 'Status'], t.players.map((q) => [q.injured ? 'injured' : q.available ? '' : 'tired', q.name, q.position, q.rating, q.injured ? `INJURED (${q.games} games)` : `${q.available ? 'Available' : 'Tired'} (${q.stamina} stamina)`]))),
    h('footer', {}, badge(t, `Managing: ${club(t)}`), h('span', { className: 'grow' }), button('ghost', 'Back', () => board())));
}

// ---- training
function training() {
  const t = JSON.parse(engine.squad(mine)), week = league().week, chosen = new Set(), drills = new Set(); let coach = -1;
  const boost = chip('emerald', ''), who = h('h2', {}, 'None'), bonus = chip('gold', ''), status = badge(t, `Training deck: ${club(t)}`), players = h('div', { className: 'list' }), staff = h('div', { className: 'list' });
  const refresh = () => { boost.textContent = `Squad boost: +${(coach < 0 ? 1 : t.coaches[coach].bonus) * Math.max(drills.size, 1)} Level Up`; };
  const row = (text, on, set) => { const b = button(on ? 'on' : '', text, () => { b.classList.toggle('on', set()); b.ariaPressed = String(b.classList.contains('on')); refresh(); }, { ariaPressed: String(on) }); return b; };
  const fill = (from) => players.replaceChildren(...from.map((q, i) => row(`${q.name} (${q.position})  Rating:${q.rating}  Stamina:${q.stamina}${q.injured ? ' [INJURED]' : q.available ? '' : ' [TIRED]'}`, chosen.has(i), () => { if (!chosen.delete(i)) chosen.add(i); return chosen.has(i); })));
  staff.append(...t.coaches.map((c, i) => row(`${c.name}  |  ${c.speciality}  |  +${c.bonus} bonus`, false, () => { coach = coach === i ? -1 : i; who.textContent = coach < 0 ? 'None' : c.name; bonus.textContent = coach < 0 ? '' : `+${c.bonus} Bonus  |  ${c.speciality}`; bonus.hidden = coach < 0; return coach === i; }))); bonus.hidden = true;
  const drill = (text) => h('label', { className: 'drill' }, h('input', { type: 'checkbox', on: { change: (e) => { if (e.target.checked) drills.add(text); else drills.delete(text); refresh(); } } }), text);
  fill(t.players); refresh();
  show('light', head('TRAIN THIS WEEK', h('h1', {}, 'Pick drills. Pick a coach. Go.'), chip('gold', `Week ${week}`)),
    h('div', { className: 'two' }, h('section', { className: 'card' }, h('div', { className: 'cap' }, h('h2', {}, 'Training Menu'), p('sub', "What's the focus?")), h('div', { className: 'drills' }, ['Shooting', 'Defense', 'Cardio', 'Passing'].map(drill)),
      h('div', { className: 'cap' }, h('h2', {}, 'Your Squad'), button('ghost small', 'Select all', () => { t.players.forEach((_, i) => chosen.add(i)); fill(t.players); })), players, h('p', {}, boost)),
    h('section', { className: 'card' }, h('h2', {}, 'Coaches'), p('sub', 'Pick a coach'), staff, p('sub', 'Coach:'), who, h('p', {}, bonus))),
    h('footer', {}, status, h('span', { className: 'grow' }), button('ghost', 'Back', () => board()), button('primary', 'Start Training', () => {
      if (!drills.size) return say('Please select at least one drill.'); if (!chosen.size) return say('Please select at least one player.');
      const n = engine.train(mine, coach, Int32Array.from(chosen)); t.players = JSON.parse(engine.squad(mine)).players; fill(t.players);
      say(n && coach >= 0 ? `Squad Leveled Up. ${n} player(s) trained successfully by ${t.coaches[coach].name}.` : `${n} player(s) trained successfully.`);
    })));
}

// ---- before the match
function before(l) {
  const { home, away } = l.next, ours = home.name === mine || away.name === mine;
  const side = (text, kind, t) => h('div', { className: 'side' }, chip(kind, text), h('h2', {}, club(t)));
  show('dark', orbs(), head('READY?', p('line', "Last chance to prep. Then you're on.")), h('section', { className: 'card night preview pop' },
    h('div', { className: 'chips' }, chip('broadcast', `${sport.toUpperCase()} BROADCAST`), chip('mood', ball() ? 'The floor is about to get loud' : 'The tunnel is buzzing before kickoff')), h('h2', {}, 'UP NEXT'),
    h('div', { className: 'versus' }, side('HOME', 'home', home), h('div', { className: 'side' }, h('b', { className: 'vs' }, 'VS'), p('line', 'One match')), side('AWAY', 'away', away)),
    p('copy', ball() ? `${mine}. ${home.name} vs ${away.name}. Let's go.` : `${mine} takes the field. ${home.name} meets ${away.name}. Your move.`),
    h('div', { className: 'chips' }, chip('meta', ball() ? '4 quarters / 12 minutes each' : '2 halves / 45 minutes each'), chip('meta', `Managed club: ${mine}`)),
    p('copy', ours ? 'Your club is under the lights.' : ball() ? 'Tip-off energy is loading.' : 'Kickoff energy is loading.'),
    h('div', { className: 'row' }, button('ghost', 'Back', () => board()), button('primary', 'Start Match', match))));
}

// ---- the match. The engine plays it at once; the page shows the events one after the other
const NAMES = () => ({ GOAL: ball() ? 'SCORE!' : 'GOAL!', YELLOW_CARD: ball() ? 'FOUL!' : 'YELLOW CARD!', RED_CARD: 'RED CARD!', SUBSTITUTION: 'SUBSTITUTION', INJURY: 'INJURY', PERIOD_END: ball() ? 'QUARTER END' : 'HALF-TIME', MATCH_END: 'FULL TIME' });
const KIND = { GOAL: 'goal', YELLOW_CARD: 'foul', RED_CARD: 'foul', SUBSTITUTION: 'sub', INJURY: 'injury', PERIOD_END: 'period', MATCH_END: 'final' };
const summary = (e) => [e.player, e.team].filter(Boolean).join(' | ') || 'The match story keeps moving.', moments = (n) => `${n} ${n === 1 ? 'moment' : 'moments'}`;
function pulse(e) {
  const s = `${e.home}-${e.away}`;
  return { GOAL: `${ball() ? 'Score!' : 'Goal!'} ${summary(e)} | ${s}`, YELLOW_CARD: `${ball() ? 'You feel the foul pressure rise.' : 'You can feel the tempers flare.'} ${s}`, RED_CARD: `A send-off changes everything. ${s}`, SUBSTITUTION: `Fresh legs are entering the contest. ${s}`,
    INJURY: `Medical staff are rushing toward the sideline. ${s}`, PERIOD_END: ball() ? 'Quarter break. You wait for the next run.' : 'Half-time. You wait for the next tactical swing.', MATCH_END: `The final whistle is in. ${s}` }[e.type];
}
function momentum(e) {
  const s = `${e.home}-${e.away}`;
  return { GOAL: `${ball() ? 'The scoreboard just jumped.' : 'The place is going nuts.'} ${s}`, YELLOW_CARD: `${ball() ? 'Foul trouble. Watch it.' : 'Getting heated now.'} ${s}`, RED_CARD: `That changes everything. ${s}`, SUBSTITUTION: `Fresh players on. ${s}`,
    INJURY: `Someone's down. Backup time. ${s}`, PERIOD_END: ball() ? 'Quarter break. Regroup and go.' : 'Half-time. Time to adjust.', MATCH_END: "The whistle's coming." }[e.type];
}
function headline(minute, events) {
  const n = (...types) => events.filter((e) => types.includes(e.type)).length, goals = n('GOAL'), cards = n('YELLOW_CARD', 'RED_CARD'), subs = n('SUBSTITUTION'), hurt = n('INJURY');
  if (n('MATCH_END')) return 'FULL TIME'; if (n('PERIOD_END')) return ball() ? 'QUARTER TURN' : 'HALF-TIME TURN'; if (goals >= 2) return 'SCORING BURST'; if (goals && cards + hurt) return 'HIGH-DRAMA MINUTE';
  if (cards >= 2) return 'DISCIPLINE CHECK'; if (hurt) return 'MEDICAL ALERT'; if (subs >= 2) return 'BENCH WAVE'; if (goals) return ball() ? 'SCORE WINDOW' : 'GOAL WINDOW'; if (cards) return 'PRESSURE CHECK'; return 'TACTICAL SWAP';
}
const tone = (events) => ['MATCH_END', 'GOAL', 'INJURY', 'YELLOW_CARD', 'RED_CARD', 'SUBSTITUTION', 'PERIOD_END'].map((t) => events.some((e) => e.type === t) && KIND[t]).find(Boolean);
function match() {
  const m = JSON.parse(engine.play(mine)), { home, away } = m, groups = new Map(), at = home.name === mine, ours = at || away.name === mine;
  const intro = [['Broadcast ready', `${home.name} vs ${away.name} is locked in.`, 'period'], ['Match line', ours ? at ? `You are behind ${home.name} as they defend home turf against ${away.name}.` : `You are behind ${away.name} as they attack the road crowd in ${home.name}.`
    : ball() ? `You watch ${home.name} and ${away.name} trade runs in a fast, high-scoring night.` : `You watch ${home.name} and ${away.name} brace for a tense, one-moment swing.`, 'sub']];
  const best = h('div', { className: 'best', tabIndex: 0 }, intro.map(([a, b, c]) => h('article', { className: `event ${c}` }, h('div', { className: 'cap' }, chip('minute', 'Live'), h('small', {}, 'Opening snapshot')), h('h3', {}, a), h('p', {}, b))));
  const feed = h('div', { className: 'feed', tabIndex: 0 }, intro.map(([a, b, c]) => h('article', { className: `event ${c}` }, h('h3', {}, a), h('p', {}, b))));
  const hs = h('b', {}, '0'), as = h('b', {}, '0'), beat = p('line', ball() ? 'Tip-off is loading. The floor is about to get loud.' : 'Kickoff is loading. The atmosphere is ready to crack open.'), swing = chip('swing', ball() ? "One run. That's all it takes." : 'One goal. Game changer.');
  const results = button('primary', 'See Results', () => after(m), { disabled: true }), skip = button('ghost', 'Skip to the end', () => { while (step()); });
  const best1 = h('div', {}, p('eyebrow', 'KEY MOMENTS'), best), full = h('div', { hidden: true }, p('eyebrow', 'FULL REPORT'), feed), order = [];
  const tabs = [['Best Moments', best1], ['Full Play-by-Play', full]].map(([text, page], i, all) => button(`tab${i ? '' : ' on'}`, text, () => { tabs.forEach((t, j) => { t.classList.toggle('on', i === j); all[j][1].hidden = i !== j; }); feed.scrollTop = 1e6; }));
  let i = 0;
  const step = () => {
    const e = m.events[i++]; if (!e) { clearInterval(live); return false; }
    hs.textContent = e.home; as.textContent = e.away; beat.textContent = pulse(e); swing.textContent = momentum(e);
    let g = groups.get(e.minute);
    if (!g) { g = { events: [], rows: h('div', { className: 'rows' }), a: h('h3'), b: h('h3'), n1: h('small'), n2: h('small'), text: h('p') };
      g.card = h('article', {}, h('div', { className: 'cap' }, chip('minute', `${e.minute}'`), g.a, h('span', { className: 'grow' }), g.n1), g.rows); g.short = h('article', {}, h('div', { className: 'cap' }, chip('minute', `${e.minute}'`), g.n2), g.b, g.text);
      groups.set(e.minute, g); feed.append(g.card); best.append(g.short); order.push(g); if (order.length > 5) order.shift().short.remove(); }
    g.events.push(e); const kind = tone(g.events); g.card.className = `event ${kind}`; g.short.className = `event ${kind}`; g.a.textContent = g.b.textContent = headline(e.minute, g.events); g.n1.textContent = g.n2.textContent = moments(g.events.length); g.text.textContent = `${moments(g.events.length)} condensed into the ${e.minute}' window.`;
    g.rows.append(h('div', { className: `line-row ${KIND[e.type]}` }, chip(KIND[e.type], NAMES()[e.type]), h('div', {}, h('p', {}, summary(e)), e.text ? h('small', {}, e.text) : null)));
    feed.scrollTop = 1e6; best.scrollLeft = 1e6; if (i >= m.events.length) { results.disabled = false; skip.hidden = true; clearInterval(live); } return true;
  };
  show('dark', orbs(), head('LIVE', p('line', "You're in. Watch what happens.")), h('section', { className: 'card night grow live' },
    h('div', { className: 'cap top' }, h('div', { className: 'grow' }, h('h2', {}, 'Match Updates'), beat, swing), h('div', { className: 'score' }, p('eyebrow', 'LIVE SCORE'), h('div', {}, hs, h('i', {}, '-'), as), h('small', {}, `${club(home)} - ${club(away)}`))),
    h('div', { className: 'tabs' }, tabs), best1, full), h('footer', { className: 'night' }, h('span', { className: 'grow line' }, 'Watch it unfold. Updates as it happens.'), skip, results));
  live = setInterval(step, Math.max(60, Math.min(800, 12000 / m.events.length)));
}

// ---- after the match
function after(m) {
  const { home, away, homeScore: a, awayScore: b, events } = m, diff = Math.abs(a - b), winner = (a > b ? home : away).name, close = diff <= (ball() ? 3 : 1), n = (...t) => events.filter((e) => t.includes(e.type)).length;
  const banner = a === b ? 'ALL SQUARE' : winner === mine ? close ? 'BUZZER THRILLER' : 'YOUR CLUB WINS' : close ? 'A HEARTBREAKER' : 'YOUR CLUB FALLS SHORT', ours = home.name === mine || away.name === mine;
  const last = events.filter((e) => ['GOAL', 'INJURY', 'RED_CARD', 'SUBSTITUTION'].includes(e.type)).at(-1);
  const story = (ball() ? diff <= 5 ? 'That came down to the wire. Last basket was everything.' : "Ran them off the court. It wasn't even close." : a === b ? 'Nothing between them today.' : diff <= 1 ? 'One goal. That was it. One moment changed everything.' : 'Totally outplayed them. They never had a shot.')
    + (last ? ` Final moment: ${last.minute}' ${last.type === 'GOAL' && ball() ? 'SCORE' : last.type}${last.player ? ` ${last.player}` : ''}${last.team ? ` (${last.team})` : ''}${last.text ? ` - ${last.text}` : ''}` : '');
  const side = (t, s) => h('div', { className: 'side' }, h('h2', {}, club(t)), h('b', { className: 'big' }, String(s)));
  show('dark', orbs(), head('THE FINAL SCORE', p('line', "That's it. Here's what went down.")), h('section', { className: `card night result pop ${a === b ? 'draw' : a > b ? 'won-home' : 'won-away'}` }, h('h2', {}, 'RESULT'), h('h1', {}, ours || a === b ? banner : close ? 'DOWN TO THE WIRE' : `${winner} TAKE IT`), p('copy', story),
    h('div', { className: 'versus' }, side(home, a), h('b', { className: 'vs' }, 'VS'), side(away, b)),
    h('div', { className: 'chips' }, chip('goal', `${ball() ? 'Scores' : 'Goals'} ${n('GOAL')}`), chip('foul', `${ball() ? 'Fouls' : 'Cards'} ${n('YELLOW_CARD', 'RED_CARD')}`), chip('injury', `Injuries ${n('INJURY')}`), chip('sub', `Subs ${n('SUBSTITUTION')}`))),
  h('footer', { className: 'night' }, h('span', { className: 'grow' }), button('primary', 'Back', () => board())));
}

try {
  const [people, clubs] = await Promise.all(['names.json', 'team_names.json'].map((f) => fetch(f).then((r) => r.text())));
  engine.main?.([]); engine.names(people, clubs); menu();
} catch (e) { console.error(e); app.textContent = 'Sports Manager could not start. Reload the page to try again.'; }

// The screens of Exam Scheduler. Imports, schedules and checks come from the Java code in engine.js.
import * as engine from './engine.js';

const $ = (s) => document.querySelector(s), page = $('#page'), box = $('#box');
const h = (tag, props = {}, ...inside) => {
  const { on = {}, style, ...rest } = props, node = Object.assign(document.createElement(tag), rest);
  if (style) node.style.cssText = style;
  for (const [k, f] of Object.entries(on)) node.addEventListener(k, f);
  node.append(...inside.flat().filter((x) => x != null && x !== false)); return node;
};
const p = (className, text) => h('p', { className }, text), title = (text) => h('h2', {}, text), sub = (text) => h('h3', {}, text);
const button = (className, text, click, more = {}) => h('button', { type: 'button', className, on: { click }, ...more }, text);
const pick = (label, options, value, change = () => {}) => { const s = h('select', { ariaLabel: label, on: { change } }, options.map(([v, t]) => h('option', { value: v }, t))); s.value = value; return s; };
const wait = (ms) => new Promise((done) => setTimeout(done, ms));

let data = JSON.parse(engine.data()), at = 'import';
const refresh = () => { data = JSON.parse(engine.data()); for (const c of data.courses) c.count = c.students.length; };
const course = (code) => data.courses.find((c) => c.code === code), planned = () => data.dates.length > 0;
const date = (c) => data.dates[c.day] ?? `Day ${c.day + 1}`, time = (c) => data.times[c.slot] ? `${data.times[c.slot].start} - ${data.times[c.slot].end}` : `Slot ${c.slot + 1}`;
const dmy = (iso) => iso.split('-').reverse().join('/'), weekday = (iso) => new Date(`${iso}T12:00`).toLocaleDateString('en-GB', { weekday: 'long' });
const byTime = (a, b) => a.day - b.day || a.slot - b.slot;

// ---- message boxes and files
function ask(heading, text, ...answers) {
  return new Promise((done) => {
    const end = (v) => { box.onclose = null; box.close(); done(v); };
    box.className = ''; box.replaceChildren(h('h3', {}, heading), h('pre', {}, text), h('div', { className: 'row end' }, answers.length ? answers.map(([t, v, kind = '']) => button(kind, t, () => end(v))) : button('primary', 'OK', () => end(true))));
    box.onclose = () => done(false); if (!box.open) box.showModal();
  });
}
function save(name, rows) {
  const url = URL.createObjectURL(new Blob([`${rows.join('\n')}\n`], { type: 'text/csv' })), a = h('a', { href: url, download: name });
  document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 4000); ask('Export Complete', `Schedule exported to ${name}`);
}

// ---- tables: a click on a column's name sorts by it
function table(columns, rows, { color = () => '', hint = () => '', empty = 'No content in table' } = {}) {
  let by = -1, up = true; const body = h('tbody'), heads = columns.map(([name], i) => h('th', { scope: 'col' }, columns[i][1] ? button('', name, () => { up = by === i ? !up : true; by = i; draw(); }) : name));
  const draw = () => {
    const list = by < 0 ? rows : [...rows].sort((a, b) => { const x = (columns[by][2] ?? columns[by][1])(a), y = (columns[by][2] ?? columns[by][1])(b); return (typeof x === 'number' ? x - y : String(x).localeCompare(String(y))) * (up ? 1 : -1); });
    heads.forEach((t, i) => { t.ariaSort = i === by ? (up ? 'ascending' : 'descending') : 'none'; });
    body.replaceChildren(...list.length ? list.map((r) => h('tr', { style: color(r) ? `--tint:${color(r)}` : '', className: color(r) ? 'tinted' : '', title: hint(r) }, columns.map(([, text, , node]) => h('td', {}, node ? node(r) : String(text(r)))))) : [h('tr', {}, h('td', { colSpan: columns.length, className: 'none' }, empty))]);
  };
  draw(); return h('div', { className: 'table' }, h('table', {}, h('thead', {}, h('tr', {}, heads)), body));
}
function searchable(place, what, list, key, make) {
  const count = p('count', ''), holder = h('div', { className: 'grow' }), field = h('input', { type: 'search', placeholder: place, ariaLabel: place, on: { input: () => draw() } });
  const draw = () => { const q = field.value.trim().toLowerCase(), found = list.filter((x) => x[key].toLowerCase().includes(q)); holder.replaceChildren(make(found)); count.textContent = found.length === list.length ? `Total: ${list.length} ${what}` : `Showing: ${found.length} of ${list.length} ${what}`; };
  draw(); return [h('div', { className: 'row' }, field, button('', 'Clear', () => { field.value = ''; draw(); }), count), holder];
}

// ---- import
const FILES = [['students', '👤', 'Student Data'], ['courses', '📚', 'Course Data'], ['classrooms', '🏛️', 'Classroom Data'], ['enrollments', '📝', 'Enrollment Data']];
const texts = {}, names = {}, states = {}; let messages = '';
function importPage() {
  const log = h('textarea', { readOnly: true, rows: 9, ariaLabel: 'Import messages', placeholder: 'Validation messages and import results will appear here...', value: messages });
  const all = button('primary', '📥 Import All', run, { disabled: FILES.some(([k]) => texts[k] == null) });
  const cards = FILES.map(([key, icon, name]) => {
    const file = h('input', { type: 'file', accept: '.csv,text/csv', hidden: true, on: { change: async () => { const f = file.files[0]; if (!f) return; texts[key] = await f.text(); names[key] = f.name; states[key] = ['File selected - Ready to import', 'blue']; go('import'); } } });
    return h('section', { className: 'card' }, h('div', { className: 'icon' }, icon), h('div', {}, sub(name), p('dim', `${key}.csv`)), button('dark small', 'Browse...', () => file.click()), file,
      h('input', { readOnly: true, placeholder: 'No file selected', ariaLabel: `${name} file`, value: names[key] ?? '' }), p(`state ${states[key]?.[1] ?? ''}`, states[key]?.[0] ?? 'Not Loaded'));
  });
  page.replaceChildren(title('📁 Data Integration'), p('lead', 'Upload CSV files to initialize the exam scheduling process.'),
    h('div', { className: 'row sample' }, h('p', {}, 'No files at hand? Try it with 500 students, 30 courses and 15 classrooms.'), button('primary', 'Load sample data', sample)),
    h('div', { className: 'cards' }, cards), h('section', { className: 'card wide' }, sub('Import Messages'), log), h('div', { className: 'row end' }, button('', 'Clear All', clear), all));
}
async function sample() {
  await Promise.all(FILES.map(async ([k]) => { texts[k] = await (await fetch(`sample/${k}.csv`)).text(); names[k] = `${k}.csv (sample)`; })); run();
}
function clear() { for (const [k] of FILES) { delete texts[k]; delete names[k]; delete states[k]; } messages = ''; engine.clear(); done = null; status(); go('import'); }
function run() {
  const results = JSON.parse(engine.importAll(...FILES.map(([k]) => texts[k]))), line = '='.repeat(40); done = null; messages = 'Starting import process...\n\n';
  results.forEach((r, i) => { const key = FILES[i][0]; states[key] = r.ok ? [`Loaded: ${r.count} records`, 'green'] : ['Error - See messages below', 'red']; messages += `Importing ${key}...\n${r.message}\n`; });
  status(); messages += results.every((r) => r.ok) ? `\n${line}\nIMPORT SUCCESSFUL!\n${line}\n- Loaded ${data.students.length} students\n- Loaded ${data.courses.length} courses\n- Loaded ${data.rooms.length} classrooms\n- Data is ready for viewing and scheduling\n`
    : `\n${line}\nIMPORT COMPLETED WITH ERRORS\n${line}\nPlease check the error messages above and fix the CSV files.\n`;
  go('import'); const log = $('textarea'); log.scrollTop = log.scrollHeight;
}

// ---- lists
const side = (heading, count, items) => { const panel = h('aside', { className: 'card detail' }, h('div', { className: 'row' }, sub(heading), button('small', 'Close', () => panel.remove())), h('ul', {}, items.map((x) => h('li', {}, x))), p('count', count)); page.querySelector('.detail')?.remove(); page.querySelector('.split').append(panel); panel.scrollIntoView({ block: 'nearest' }); };
function studentsPage() {
  page.replaceChildren(title('Student Management'), h('div', { className: 'split' }, h('div', {}, ...searchable('Search by Student ID...', 'students', data.students, 'id', (list) => table([
    ['Student ID', (s) => s.id], ['Enrolled Courses', (s) => s.courses.length], ['Actions', null, null, (s) => button('small', 'View Details', () => side(`Student ID: ${s.id}`, `Total: ${s.courses.length} courses`, s.courses))]], list)))));
}
function coursesPage() {
  page.replaceChildren(title('Course Management'), h('div', { className: 'split' }, h('div', {}, ...searchable('Search by Course Code...', 'courses', data.courses, 'code', (list) => table([
    ['Course Code', (c) => c.code], ['Enrolled Students', (c) => c.count], ['Assigned Classroom', (c) => c.room || 'Not Assigned'], ['Exam Date/Time', (c) => c.scheduled ? `Day ${c.day + 1}, Slot ${c.slot + 1}` : 'Not Scheduled', (c) => c.day * 100 + c.slot],
    ['Actions', null, null, (c) => button('small', 'View Students', () => side(`Students Enrolled in ${c.code}`, `Total: ${c.count} students`, c.students))]], list)))));
}
function roomsPage() {
  const total = data.rooms.reduce((n, r) => n + r.capacity, 0), exams = (r) => data.courses.filter((c) => c.room === r.id).length;
  page.replaceChildren(title('Classroom Management'), table([['Classroom ID', (r) => r.id], ['Capacity', (r) => r.capacity], ['Status', () => 'Available'], ['Utilization', (r) => exams(r) ? `${exams(r)} exam${exams(r) > 1 ? 's' : ''}` : 'Not Scheduled', exams]], data.rooms),
    h('div', { className: 'row sums' }, p('', `Total Classrooms: ${data.rooms.length}`), p('', `Total Capacity: ${total}`), p('', `Average Capacity: ${(total / (data.rooms.length || 1)).toFixed(1)}`)));
}

// ---- schedules of one student, of the courses, of one classroom
const chosen = { student: '', room: '' };
function studentPlan() {
  const s = data.students.find((x) => x.id === chosen.student), list = s ? s.courses.map(course).filter(Boolean).sort(byTime) : [];
  const same = (c) => list.filter((o) => o !== c && o.scheduled && o.day === c.day), clash = (c) => c.scheduled && same(c).some((o) => o.slot === c.slot), busy = (c) => c.scheduled && same(c).length > 0, next = (c) => c.scheduled && list.some((o) => o.scheduled && o.day === c.day - 1);
  page.replaceChildren(title('Student Schedule View'), h('div', { className: 'row' }, h('span', {}, 'Select Student:'), pick('Student', [['', 'Choose a student...'], ...data.students.map((x) => [x.id, x.id])], chosen.student, (e) => { chosen.student = e.target.value; studentPlan(); }),
    button('', '📥 Export CSV', () => s ? save(`schedule_student_${s.id}.csv`, ['Student ID,Course,Date,Time,Classroom', ...list.map((c) => c.scheduled ? `${s.id},${c.code},"${date(c)}",${time(c)},${c.room}` : `${s.id},${c.code},"Not Scheduled",-,-`)]) : ask('No Student', 'Please select a student first.'))),
  sub(s ? `Exam Schedule for: ${s.id}` : 'No student selected'), table([['Course', (c) => c.code], ['Date', (c) => c.scheduled ? date(c) : 'Not Scheduled'], ['Time', (c) => c.scheduled ? time(c) : '-'], ['Classroom', (c) => c.room || '-']], list, { empty: 'Select a student to view their exam schedule',
    color: (c) => clash(c) ? '#ffcdd2' : busy(c) ? '#fff3cd' : next(c) ? '#e3f2fd' : '', hint: (c) => clash(c) ? 'Conflict: Multiple exams at same time!' : busy(c) ? 'Warning: Multiple exams on this day' : next(c) ? 'Info: Exam on consecutive day' : '' }));
}
const DAYS = ['#E3F2FD', '#E8F5E9', '#FFF8E1', '#FCE4EC', '#F3E5F5', '#E0F7FA', '#FBE9E7'], later = (c) => c.scheduled ? c.day * 100 + c.slot : 1e9;
function coursePlan() {
  const list = [...data.courses].sort((a, b) => later(a) - later(b)), day = (c) => c.scheduled ? `${dmy(date(c))} (${weekday(date(c))})` : 'Not Scheduled';
  page.replaceChildren(title('Course Schedule View'), h('div', { className: 'row' }, p('lead', 'All courses and their exam assignments'), button('', '📥 Export CSV', () => save('schedule_courses.csv', ['Course Code,Date,Time,Classroom,Enrolled Students', ...list.map((c) => `${c.code},"${day(c)}",${c.scheduled ? time(c) : '-'},${c.room || '-'},${c.count}`)]))),
    table([['Course Code', (c) => c.code], ['Enrolled Students', (c) => c.count], ['Exam Date', day, later], ['Exam Time', (c) => c.scheduled ? time(c) : '-', (c) => c.slot], ['Classroom', (c) => c.room || '-']], list, { color: (c) => c.scheduled ? DAYS[c.day % 7] : '#F5F5F5' }));
}
function roomPlan() {
  const r = data.rooms.find((x) => x.id === chosen.room), list = r ? data.courses.filter((c) => c.scheduled && c.room === r.id).sort(byTime) : [], use = (c) => Math.floor(c.count * 100 / r.capacity), slots = data.dates.length * data.times.length;
  page.replaceChildren(title('Classroom Schedule View'), h('div', { className: 'row' }, h('span', {}, 'Select Classroom:'), pick('Classroom', [['', 'Choose a classroom...'], ...data.rooms.map((x) => [x.id, x.id])], chosen.room, (e) => { chosen.room = e.target.value; roomPlan(); }),
    button('', '📥 Export CSV', () => !r ? ask('No Classroom', 'Please select a classroom first.') : !list.length ? ask('No Data', 'No schedule data to export.') : save(`schedule_classroom_${r.id}.csv`, ['Classroom,Date,Time,Course,Students', ...list.map((c) => `${r.id},"${dmy(date(c))}",${time(c)},${c.code},${c.count}`)]))),
  sub(r ? `Schedule for: ${r.id} (Capacity: ${r.capacity})` : 'No classroom selected'), table([['Date', (c) => dmy(date(c)), (c) => c.day], ['Time', time, (c) => c.slot], ['Course', (c) => c.code], ['Students', (c) => c.count], ['Utilization', (c) => `${use(c)}%`, use]], list,
    { empty: r ? 'No exams in this classroom' : 'Select a classroom to view its exam schedule', color: (c) => use(c) >= 90 ? '#FFCDD2' : use(c) >= 70 ? '#FFF9C4' : '#C8E6C9' }),
  p('count', r && slots ? `Overall Utilization: ${Math.floor(list.length * 100 / slots)}% (${list.length}/${slots} slots used, ${list.reduce((n, c) => n + c.count, 0)} total students)` : 'Overall Utilization: 0% (No schedule data available)'));
}

// ---- the generator
const soon = () => { const d = new Date(); d.setDate(d.getDate() + 7); return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((n) => String(n).padStart(2, '0')).join('-'); };
const set = { days: 8, slots: 4, start: soon(), minutes: 120, time: '09:00', strategy: 'STUDENT_FRIENDLY', near: false }; let done = null, note = null;
function schedulePage() {
  const total = h('b', {}), sum = () => { total.textContent = `${set.days} days × ${set.slots} slots = ${set.days * set.slots} total time slots`; }; sum();
  const number = (key, label, min, max, step = 1) => h('label', {}, label, h('input', { type: 'number', min, max, step, value: set[key], on: { change: (e) => { set[key] = Math.min(max, Math.max(min, Math.round(+e.target.value || min))); e.target.value = set[key]; sum(); } } }));
  const state = p(`state ${note?.[1] ?? 'green'}`, note?.[0] ?? `✓ Ready - ${data.courses.length} courses, ${data.rooms.length} classrooms, ${data.students.length} students`);
  const used = new Set(data.courses.filter((c) => c.scheduled).map((c) => c.room)).size, stat = (value, name) => h('div', {}, h('strong', {}, String(value)), h('span', {}, name));
  page.replaceChildren(title('📅 Auto Schedule Generator'), p('lead', 'Configure and generate an optimized exam schedule using CSP algorithm with intelligent heuristics.'),
    h('section', { className: 'card config' }, sub('⚙️ Schedule Configuration'), h('div', { className: 'fields' }, number('days', 'Number of Days', 1, 30), number('slots', 'Slots per Day', 1, 10),
      h('label', {}, 'Start Date', h('input', { type: 'date', value: set.start, on: { change: (e) => { set.start = e.target.value; } } })), number('minutes', 'Slot Duration (min)', 30, 240, 30),
      h('label', {}, 'Optimization Strategy', pick('Optimization Strategy', [['STUDENT_FRIENDLY', 'Student Friendly (Default)'], ['MINIMIZE_DAYS', 'Minimize Days'], ['MINIMIZE_CLASSROOMS', 'Minimize Classrooms']], set.strategy, (e) => { set.strategy = e.target.value; })),
      h('label', {}, 'Day Start Time', pick('Day Start Time', ['08:00', '08:30', '09:00', '09:30', '10:00'].map((t) => [t, t]), set.time, (e) => { set.time = e.target.value; })),
      h('label', { className: 'check' }, h('input', { type: 'checkbox', checked: set.near, on: { change: (e) => { set.near = e.target.checked; } } }), 'Allow back-to-back')),
    h('div', { className: 'summary' }, '📊 Total Time Slots: ', total)),
    h('div', { className: 'row' }, button('primary', '🚀 Generate Schedule', () => generate(false)), planned() && button('', '🔄 Regenerate', () => generate(true)), state),
    h('div', { className: 'row between' }, sub('📆 Generated Schedule'), button('', '📥 Export CSV', exportGrid)), planned() ? grid() : p('empty', "Click 'Generate Schedule' to create an exam schedule"),
    h('section', { className: 'card stats' }, stat(data.courses.length, 'Total Courses'), stat(data.courses.filter((c) => c.scheduled).length, 'Scheduled'), stat(used, 'Classrooms Used'), stat(done == null ? '-' : done < 1000 ? `${done}ms` : `${(done / 1000).toFixed(2)}s`, 'Generation Time')));
}
async function generate(again) {
  if (!set.start) return ask('Missing Date', 'Please select a start date for the exam period.');
  const slots = set.days * set.slots, room = slots * data.rooms.length;
  if (room < data.courses.length) return ask('Insufficient Capacity', `Not enough time slots! You have ${data.courses.length} courses but only ${room} total capacity (${slots} slots × ${data.rooms.length} classrooms).\n\nPlease increase days or slots per day.`);
  const state = page.querySelector('.state'); state.className = 'state blue'; state.textContent = `⏳ ${again ? 'Regenerating' : 'Generating'} schedule...`; page.querySelectorAll('.primary').forEach((b) => { b.disabled = true; }); await wait(40);
  const t = performance.now(), why = engine.generate(set.days, set.slots, set.start, set.minutes, set.time, set.strategy, set.near, again), ms = Math.round(performance.now() - t);
  if (why) { note = ['❌ Generation failed', 'red']; if (at === 'schedule') schedulePage(); return ask('Generation Failed', `${why}\n\nTry:\n• Increasing number of days\n• Increasing slots per day\n• Adding more classrooms`); }
  done = ms; note = ['✓ Schedule generated successfully!', 'green']; refresh(); if (at === 'schedule') schedulePage(); page.querySelector('.grid').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}
let held = null;
function grid() {
  const cells = [h('div', { className: 'head' }), ...data.dates.map((d, i) => h('div', { className: 'head' }, `Day ${i + 1}`, h('br'), d))];
  data.times.forEach((t, slot) => { cells.push(h('div', { className: 'head' }, t.start, h('br'), '-', h('br'), t.end)); data.dates.forEach((_, day) => cells.push(cell(day, slot))); });
  return h('div', { className: 'scroll' }, h('div', { className: 'grid', style: `grid-template-columns:84px repeat(${data.dates.length},minmax(168px,1fr))` }, cells));
}
function cell(day, slot) {
  const exams = data.courses.filter((c) => c.scheduled && c.day === day && c.slot === slot).sort((a, b) => a.room.localeCompare(b.room));
  const node = h('div', { className: `cell ${exams.length >= 3 ? 'full' : exams.length === 2 ? 'two' : ''}`, on: {
    dragenter: () => { if (held) node.dataset.drop = engine.check(held.code, day, slot, held.room) ? 'no' : 'yes'; }, dragover: (e) => { if (held) e.preventDefault(); }, dragleave: (e) => { if (!node.contains(e.relatedTarget)) delete node.dataset.drop; },
    drop: async (e) => {
      e.preventDefault(); const c = held; held = null; delete node.dataset.drop; if (!c || (c.day === day && c.slot === slot)) return;
      const why = engine.check(c.code, day, slot, c.room); if (why && !await ask('Move would violate constraints', `${why}\n\nDo you want to move anyway?`, ['No', false], ['Yes', true, 'danger'])) return; move(c, day, slot, c.room, !!why);
    } } }, exams.length ? exams.map((c) => h('button', { type: 'button', className: 'exam', draggable: true, title: `${c.code}\n${c.room}\nDrag to move, click to edit`, on: { click: () => edit(c), dragstart: (e) => { held = c; e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', c.code); }, dragend: () => { held = null; } } }, h('b', {}, c.code), ` (${c.room})`)) : '-');
  return node;
}
function move(c, day, slot, room, forced) {
  if (!engine.move(c.code, day, slot, room)) return ask('Edit Failed', 'Could not update the exam assignment. The exam may be locked.');
  note = forced ? ['⚠️ Exam moved (with override)', 'amber'] : ['✓ Exam moved successfully', 'green']; refresh(); const x = page.querySelector('.scroll').scrollLeft; schedulePage(); page.querySelector('.scroll').scrollLeft = x;
}
function edit(c) {
  const room = data.rooms.find((r) => r.id === c.room), status = h('b'), why = h('pre'), check = h('div', { className: 'check-box' }, status, why);
  const day = pick('Day', data.dates.map((d, i) => [i, `Day ${i + 1} (${d})`]), c.day, look), slot = pick('Time Slot', data.times.map((t, i) => [i, `Slot ${i + 1} (${t.start} - ${t.end})`]), c.slot, look), where = pick('Classroom', data.rooms.map((r) => [r.id, `${r.id} (Capacity: ${r.capacity})`]), c.room, look);
  const apply = button('primary', 'Apply', () => { box.close(); move(c, +day.value, +slot.value, where.value, false); });
  const force = button('danger', 'Apply Anyway', async () => { const to = [+day.value, +slot.value, where.value]; if (await ask('Override Constraint Violations?', `You are about to apply changes that violate hard constraints:\n\n${why.textContent}\n\nThis may cause scheduling conflicts for students. Are you sure?`, ['No', false], ['Yes', true, 'danger'])) move(c, ...to, true); });
  function look() { const bad = engine.check(c.code, +day.value, +slot.value, where.value); status.textContent = bad ? 'Constraint violations found!' : '✓ No constraint violations'; why.textContent = bad; check.dataset.bad = !!bad; apply.disabled = !!bad; force.hidden = !bad; }
  look(); box.onclose = null; box.className = 'edit';
  box.replaceChildren(h('h3', {}, 'Exam Details'), h('div', { className: 'about' }, h('b', {}, `Course: ${c.code}`), h('span', {}, `Students enrolled: ${c.count}`), h('span', {}, `Current: Day ${c.day + 1}, Slot ${c.slot + 1}, Room ${c.room}`), h('span', {}, `Capacity: ${c.count}/${room.capacity} (${Math.round(c.count * 100 / room.capacity)}% utilization)`)),
    h('label', {}, 'Day:', day), h('label', {}, 'Time Slot:', slot), h('label', {}, 'Classroom:', where), check, h('div', { className: 'row end' }, force, button('', 'Cancel', () => box.close()), apply)); if (!box.open) box.showModal();
}
function exportGrid() {
  if (!planned()) return ask('No Schedule', 'Please generate a schedule first.');
  save('schedule_calendar.csv', [['Time Slot', ...data.dates].join(','), ...data.times.map((t, slot) => [`${t.start}-${t.end}`, ...data.dates.map((_, day) => `"${data.courses.filter((c) => c.scheduled && c.day === day && c.slot === slot).map((c) => `${c.code} (${c.room})`).join('; ')}"`)].join(','))]);
}

// ---- the frame around the pages
const PAGES = { import: ['• Import Data', importPage], students: ['• Students', studentsPage], 'student-list': ['→ Student List', studentsPage], 'student-plan': ['→ Student Schedule', studentPlan], courses: ['• Courses', coursesPage], 'course-list': ['→ Course List', coursesPage], 'course-plan': ['→ Course Schedule', coursePlan],
  rooms: ['• Classrooms', roomsPage], 'room-list': ['→ Classroom List', roomsPage], 'room-plan': ['→ Classroom Schedule', roomPlan], schedule: ['• Schedule', schedulePage] };
const GROUP = { students: 'student-', courses: 'course-', rooms: 'room-' };
function go(name) { at = GROUP[name] ? `${GROUP[name]}list` : name; bar(); PAGES[at][1](); page.scrollTop = 0; }
function bar() {
  const off = !data.courses.length || !data.rooms.length || !data.students.length;
  $('#side').replaceChildren(...Object.entries(PAGES).map(([k, [text]]) => { const child = text[0] === '→'; if (child && !at.startsWith(k.replace(/-.*/, '-'))) return ''; return button(`${child ? 'sub' : ''} ${k === at ? 'on' : ''}`, text, () => go(k), { disabled: off && k !== 'import' }); }));
}
function status() { refresh(); note = null; chosen.student = chosen.room = ''; $('#loaded').textContent = data.students.length ? `Loaded: ${data.students.length} Students, ${data.courses.length} Courses, ${data.rooms.length} Classrooms` : 'Ready - No data loaded'; }
const HELP = `1. IMPORT DATA
Choose four CSV files and press "Import All", or press "Load sample data".
• students.csv: a heading, then one ID a line, such as Std_ID_001
• courses.csv: a heading, then one code a line, such as CourseCode_01
• classrooms.csv: a heading, then ID;capacity, such as Classroom_01;50
• enrollments.csv: a course code, then on the next line its students, such as ['Std_ID_001', 'Std_ID_002']

2. GENERATE A SCHEDULE
Open "Schedule", choose the days, slots, start and strategy, and press "Generate Schedule". No student gets two exams at the same time or more than two on a day.

3. EDIT IT
Drag an exam to another slot, or click it to change its day, slot or classroom. You are warned about conflicts before a change is made.

4. LOOK IT UP
"Students", "Courses" and "Classrooms" each have a list and a schedule. Every schedule can be exported as CSV.`;
$('#help').onclick = () => ask('📅 Exam Scheduling System - User Guide', HELP);
$('#theme').onclick = () => { const dark = document.documentElement.classList.toggle('dark'); $('#theme').textContent = dark ? '🌞' : '🌙'; };
go('import');

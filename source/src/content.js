// ─────────────────────────────────────────────────────────────
//  This is the only file you need to edit to change the site.
// ─────────────────────────────────────────────────────────────

export const me = {
  // The big floating letters you can fly into. Every line is a row. Short rows look best.
  shortName: ['MILENA', 'LARISSA'],
  name: 'Milena Larissa Ünal',
  intro:
    'I build software, from neural signal analysis to sports games. Each floating island inside my computer is one of my projects.',

  // Your CV. Paste any link (Google Drive, Notion, LinkedIn...), or put a
  // file named cv.pdf in the public/ folder and write './cv.pdf' here.
  // While this is empty, the CV building says that the CV is coming soon.
  cvUrl: './cv.pdf',

  // Leave a value empty to hide it.
  links: [
    { label: 'GitHub', url: 'https://github.com/fearlessturtle' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/milena-larissa-%C3%BCnal-876092424' },
    { label: 'Email', url: 'mailto:milenalarissaunal@gmail.com' },
  ],
};

// What the notepad on the computer says when somebody opens it.
export const diary = `It hangs above the rooftops as though it owns every secret ever whispered beneath it. I opened my curtains just to look at it, and somehow twenty minutes disappeared. I wonder if the moon gets bored of watching us. Imagine seeing thousands of generations fall in love, betray one another, write poems, make promises and die, only to rise again every evening and find us doing precisely the same foolish things.

I sometimes think I belong to the night more than I belong to the day.

In daylight, I am expected to be reasonable. To answer messages, remember appointments, eat properly and participate in conversations about ordinary things. But at night, I am allowed to be peculiar. I can stand by the window in my nightdress and wonder whether the stars are actually holes in the ceiling of another universe.`;

// The song in the headphones on the desk. It plays in YouTube's own player.
//   youtube   the letters after watch?v= in the address of the video
//   start     the second where it begins
export const song = { artist: 'sombr', title: 'undressed', youtube: 'CtRn6eqVnvY', start: 124 };

// The songs of the music player on the sofa and of the speakers on the desk. They play in YouTube's own player,
// and the songs made by the browser follow them.
//   file      the name on the screen of the music player
//   youtube   the letters after watch?v= in the address of the video
export const songs = [
  { artist: 'Britney Spears', title: 'Gimme More', file: 'gimme_more.mp4', youtube: 'elueA2rofoo' },
  { artist: 'Britney Spears', title: 'Criminal', file: 'criminal.mp4', youtube: 's6b33PTbGxk' },
  { artist: 'Britney Spears', title: 'Oops!... I Did It Again', file: 'oops_i_did_it_again.mp4', youtube: 'CduA0TULnow' },
  { artist: 'Britney Spears', title: '...Baby One More Time', file: 'baby_one_more_time.mp4', youtube: 'C-u5WLJ9Yk4' },
];

// The polaroids on the wall of the room, up to eight. Put your own pictures in
// public/photos/ and change the names and the words under them here.
export const photos = [
  { src: './photos/1.jpg', text: 'first flight' },
  { src: './photos/2.jpg', text: 'full moon' },
  { src: './photos/3.jpg', text: 'me, before the party' },
  { src: './photos/4.jpg', text: 'home, sweet home' },
  { src: './photos/5.jpg', text: 'the lab, 9 am' },
  { src: './photos/6.jpg', text: 'plushie sleepover' },
  { src: './photos/7.jpg', text: 'so close to 200' },
  { src: './photos/8.jpg', text: '3 am, still coding' },
];

// To add a project, copy one block and change it. A new floating island
// with its own building appears by itself. The first project gets the best spot,
// nearly straight ahead.
//
//   id        the address of the project: yoursite.com/#id (a-z, 0-9 and -)
//   building  'lab', 'grader', 'clocktower', 'stadium', 'stage' or 'shop'
//             ('shop' suits anything, and takes its colour from `color`)
//   images    files in public/images/, shown in the panel (optional)
//   app       a page that opens inside the site when you click the project (optional)
export const projects = [
  {
    id: 'neuroscope',
    title: 'NeuroScope',
    kind: 'Research software',
    building: 'lab',
    color: '#2f6bff',
    app: './neuroscope/index.html',
    summary: 'Records, analyses and visualizes neural signals.',
    text: [
      'NeuroScope opens recordings from the Cortical Labs CL1, Open Ephys, Mentalab Explore, EDF, CSV and NumPy, and treats them all the same way: signal cleaning, spectra, spikes, bursts, connectivity and interactive 3D views.',
      'You can explore the results inside a 3D laboratory, with Pixel the cat as your guide.',
    ],
    points: [
      'A case study on public EEG from 30 people found the expected rise in alpha power with closed eyes in all 30, by a median of 8.8 dB.',
      'Six learning experiments on simulated networks, each with a control group.',
      'Every recording is marked as synthetic, simulated, recorded or of unknown origin.',
    ],
    tech: ['Python', 'Streamlit', '3D', 'Signal processing'],
    images: [
      { src: './images/neuroscope-world.webp', alt: 'The NeuroScope 3D laboratory, with Pixel the cat over an electrode array' },
      { src: './images/neuroscope-teach.webp', alt: 'A simulated network plays the double-slit game' },
      { src: './images/neuroscope-dashboard.webp', alt: 'The NeuroScope dashboard with a synthetic recording' },
    ],
    links: [{ label: 'See the code', url: 'https://github.com/fearlessturtle/NeuroScope' }],
  },
  {
    id: 'sports-manager',
    app: './sports-manager/index.html',
    title: 'Sports Manager',
    kind: 'Team project',
    building: 'stadium',
    color: '#b9ecdc',
    summary: 'A manager game for football and basketball teams.',
    text: [
      'Pick a team, train it, choose the tactics and play through a league. The fixtures, the matches and the standings are all simulated.',
    ],
    points: [
      'Football and basketball run on the same core, so another sport can be added beside them.',
      'Save a season and come back to it later.',
    ],
    tech: ['Java', 'JavaFX', 'JUnit'],
    images: [],
    links: [{ label: 'See the code', url: 'https://github.com/fearlessturtle/216project' }],
  },
  {
    id: 'exam-scheduler',
    app: './exam-scheduler/index.html',
    title: 'Exam Scheduler',
    kind: 'Team project',
    building: 'clocktower',
    color: '#c9bbf7',
    summary: 'Finds an exam timetable in which nobody has two exams at once.',
    text: [
      'A desktop app that imports students, courses and classrooms, then searches for a timetable that respects every rule. It treats the timetable as a constraint satisfaction problem and solves it by backtracking.',
    ],
    points: [
      'No student sits two exams at the same time.',
      'No classroom hosts two exams at once, or more students than it has seats.',
      'Shows the result by calendar, classroom, course or student.',
    ],
    tech: ['Java', 'JavaFX', 'SQLite', 'Constraint solving'],
    images: [],
    links: [{ label: 'See the code', url: 'https://github.com/haxala1r/se302' }],
  },
  {
    id: 'conscious-machine',
    app: 'https://fearlessturtle.github.io/player-piano/',
    title: 'The Conscious Machine',
    kind: 'Interdisciplinary research and creative technology',
    building: 'stage',
    color: '#5b1220',
    summary: 'Can a machine dream? A clockwork girl plays the piano in the dark.',
    text: [
      'An interactive piece about artificial intelligence, consciousness and music. Listen to her, ask her something, or sit down and play yourself.',
      'It asks whether a machine can ever feel what it does, or only behave as if it did. It is a question, not an answer.',
    ],
    points: [
      'Reads theories of mind side by side, the disputed ones too, and lists its sources.',
      'Punch your name into a paper roll and hear how it sounds.',
      'In English and Turkish.',
    ],
    tech: ['JavaScript', 'three.js', 'Blender', 'Web Audio', 'MIDI'],
    images: [{ src: './images/conscious-machine.webp', alt: 'A clockwork girl in a white lace gown plays an old piano by candlelight' }],
    links: [{ label: 'See the code', url: 'https://github.com/fearlessturtle/player-piano' }],
  },
];

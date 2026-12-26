# Milena's island

A 3D portfolio made with [three.js](https://threejs.org). It starts in a pastel room with a computer, an arcade machine and a slot machine you can play, a dressing table with makeup, a sofa with a music player and a bed you can lie on. Visitors drag to look around and click to go into the screen. There a pixel girl rides a mechanical dragon between glowing islands above a glowing sea. She hops off on an island and walks around, and every island is a project.

## Run it

You need [Node.js](https://nodejs.org) 22 or newer.

```bash
npm start
```

On Windows you can also double-click `start.bat`: it opens the ready-made site in `dist/` without installing anything.

`npm start` builds the site first, so it opens fast. It also installs what is missing. Use `npm run dev` while you change things: it opens more slowly, but shows every change at once.

## Change what it says

Everything is in [`src/content.js`](src/content.js).

- **CV link**: paste it into `cvUrl`. Or put `cv.pdf` in `public/` and write `./cv.pdf`.
- **New project**: copy a block in `projects` and change it. A new floating island with its building appears by itself, and a small model of it on the shelf in the room (the first five). `building` can be `lab`, `grader`, `clocktower`, `stadium`, `stage` or `shop`. Use `shop` for anything, in any `color`.
- **A project that runs in the browser**: put it in a folder in `public/` and give the project `app: './folder/index.html'`. It then opens inside the site, as NeuroScope does. `app` can also be a full address, as for The Conscious Machine.
- **LinkedIn and email**: fill in `links`. Empty ones stay hidden.
- **Pictures**: put them in `public/images/` and list them under `images`.

Each project has its own address, such as `/#neuroscope`. `/#cv` opens the CV building and `/#projects` opens the plain list.

## Put it online

The site lives at https://fearlessturtle.github.io, which GitHub Pages serves from the top folder of the repository `fearlessturtle.github.io`. This folder is `source/` there.

After a change, run `npm run build`, copy everything inside `dist/` over the files in the top folder of the repository, and push. If the address changes, change `og:image` in `index.html` too, so that LinkedIn and chat apps show the picture.

## Controls

| | |
|---|---|
| WASD or arrows | Fly, or walk on an island |
| Space, X (or the two buttons) | Up (or jump), down |
| N, or the sun and moon button | Day or night. The room and the game each keep their own |
| Click the chair or the keyboard | Sit down at the computer. The line button of the game window puts it away, and behind it is a notepad you can type in |
| Click the telescope | Look at the sky. Drag to turn, scroll to zoom |
| Click the bookcase | Takes out Wuthering Heights to read. Arrows turn the pages, the ribbon goes to chapter IX |
| Click a plush, the cup, a book, the mouse, a speaker or the plant | Takes it in your hand. Click again for its trick, drag to turn it, click elsewhere to put it back |
| Click a novel on the desk | Frankenstein, Pride and Prejudice or Jane Eyre, to read from the first page to the last |
| Click the window, the wall panels, the light bar or the computer case | Weather, notes, lamp colours, turbo fans |
| Click the headphones on the desk | Puts them on and plays the song set in `src/content.js`, in YouTube's player |
| Click the polaroids on the wall | Go closer, then click one to hold it. Your own pictures go in `public/photos/`, their names in `src/content.js` |
| `cash_out()` on the slot machine | Moves the money into the wallet. Click the wallet to put 50 back |
| E near an island | Land and hop off. E again gets back on |
| Shift, H | Faster, roll |
| Fly to a light circle | Land and hop off |
| E, Enter, or click the dragon | Get back on the dragon |
| Click a building or its name | Fly there, or open it if you are there |
| Drag, wheel | Turn the camera, zoom |
| Click the arcade machine | Play with the arrows and Space |
| Slot machine | Pull its lever down with the mouse, from anywhere in the room |
| Click the floor, or W A S D | Walk around the room. Dragging looks around |
| Click the dressing table | Pick something on the table, then rub it on in the mirror. Each thing only colours its own place, shown by dots. The white pads clean |
| Click the sofa | Hold the music player. Its buttons change, pause and play the songs. The Britney Spears songs play in YouTube's player |
| Click the bed | Lie down |
| M, R | Projects, start over |
| Esc | Back to the room |

On a phone, drag anywhere to fly and tap a name to go there. Browsers without WebGL get a plain page with the same content.

## Where things are

| File | |
|---|---|
| `src/content.js` | Your text and links |
| `src/world/buildings.js` | One function per building |
| `src/world/room.js` | The room and the computer |
| `src/world/arcade.js`, `src/world/slots.js` | The arcade game and the slot machine |
| `src/world/computer.js` | The desktop, the notepad (its first text is `FIRST`) and the keyboard |
| `src/book.js`, `src/world/scope.js`, `src/world/wallet.js` | The book, the telescope and the wallet |
| `src/world/vanity.js`, `src/world/player.js` | The dressing table with its mirror, and the music player |
| `src/jukebox.js` | The list of songs, from `src/content.js` in YouTube's player and then from `src/music.js` |
| `src/music.js` | Songs made by the browser |
| `src/world/skyworld.js` | Floating islands, waterfalls, clouds, sky |
| `src/world/hero.js` | The girl on the dragon |
| `src/world/dragon.js` | The dragon and how it flies |
| `src/world/layout.js` | Where the islands float |
| `src/main.js` | Cameras, input, light, collisions |

`public/neuroscope/` is the 3D laboratory of [NeuroScope](https://github.com/fearlessturtle/neuroscope) with one example recording, made by its own Python code from synthetic data. `public/neuroscope/app/` is the full Python app, unchanged in `neuroscope.zip`. It runs in the browser with [stlite](https://github.com/whitphx/stlite) (Apache 2.0) and [Pyodide](https://pyodide.org) (MPL 2.0); `site_app.py` replaces what a browser cannot do. Its `stlite`, `python` and `wheels` folders are large, so the copy in `source/` leaves them out: take them from `neuroscope/app/` in the same repository.

`public/sports-manager/` and `public/exam-scheduler/` are [Sports Manager](https://github.com/fearlessturtle/216project) and [Exam Scheduler](https://github.com/haxala1r/se302) for the browser. Their rules are the original Java code, in `java/`, compiled with [TeaVM](https://teavm.org) (Apache 2.0); the screens are redrawn in HTML from the JavaFX views. After a change in `java/<name>`, run `mvn package` there and copy `target/web/engine.js` to `public/<name>/`.

Font: Consolas where it is installed (Windows), otherwise Cascadia Code, under the SIL Open Font License. The four novels are in the public domain.

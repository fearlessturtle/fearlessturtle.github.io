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
- **New project**: copy a block in `projects` and change it. A new floating island with its building appears by itself, and a small model of it on the shelf in the room (the first five). `building` can be `lab`, `grader`, `clocktower`, `stadium` or `shop`. Use `shop` for anything, in any `color`.
- **A project that runs in the browser**: put it in a folder in `public/` and give the project `app: './folder/index.html'`. It then opens inside the site, as NeuroScope does.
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
| N, or the sun and moon button | Day or night, in the room and in the game |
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
| Click the sofa | Hold the music player. Its buttons change, pause and play the songs |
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
| `src/world/vanity.js`, `src/world/player.js` | The dressing table with its mirror, and the music player |
| `src/music.js` | The songs, made by the browser |
| `src/world/skyworld.js` | Floating islands, waterfalls, clouds, sky |
| `src/world/hero.js` | The girl on the dragon |
| `src/world/dragon.js` | The dragon and how it flies |
| `src/world/layout.js` | Where the islands float |
| `src/main.js` | Cameras, input, light, collisions |

`public/neuroscope/` is the 3D laboratory of [NeuroScope](https://github.com/fearlessturtle/neuroscope) with one example recording, made by its own Python code from synthetic data. Pages that need the full Python app say so and link to the code.

Font: JetBrains Mono, under the SIL Open Font License.

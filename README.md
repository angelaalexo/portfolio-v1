# Angela's portfolio

Plain HTML, CSS and JavaScript. No build step. `index.html` is the home page, `project.html` shows one project (`?p=id`).

Run it locally with `python3 -m http.server`, then open http://localhost:8000.

Edit `content.js` to change the badge, typed roles, projects, 3D pictures, posters and videos. If you change the badge photo, regenerate `assets/badge-photo.js` too (it is only used when the page is opened straight from disk).

The badge is [Lanyard Pass by BuiltByKern](https://www.framer.com/marketplace/components/lanyard-pass/), a free Framer Marketplace component used under Framer’s community terms. `vendor/badge.js` is the built version with React and three.js (both MIT); `badge/` holds its entry file and Framer stand-ins. The component source is not included, so put your own copy in `badge/` to rebuild.

The 3D images and the animation were rendered from [blender-projects](https://github.com/angelaalexo/blender-projects), with lighting and framing adjusted for the web.

Fonts: Archivo, Space Grotesk, Instrument Serif, UnifrakturMaguntia, Anton, DM Serif Display and Covered By Your Grace (SIL Open Font License). Icons: [Devicon](https://devicon.dev) (MIT).

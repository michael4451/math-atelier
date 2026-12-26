# Math Atelier

An interactive course that works offline: logic, set theory, combinatorics, graph theory, modular and complex numbers, generating functions, group theory, Galois theory, Fourier analysis and zeta functions. 53 lessons, 58 labs, plain HTML, CSS and JavaScript with no build step and no dependencies.

## Use it

- **From disk:** open `index.html` in a browser.
- **On GitHub Pages:** put these files at the root of a repository, then choose Settings, Pages, Deploy from a branch, `main`, `/ (root)`. Keep the empty `.nojekyll` file.
- **Offline or on a phone:** open the published page once while online. When the sidebar says "Works offline", use the browser's Install or Add to Home Screen.

Progress and review history stay in that browser only. They are not synced between devices.

## Change it

| Path | What it holds |
| --- | --- |
| `js/lessons-*.js` | Lesson text, practice problems and questions. The first answer listed is the right one; the app shuffles them. |
| `js/labs-*.js` | The interactive labs, placed in a lesson with `@lab name`. |
| `js/groups.js` | Finite group calculations. |
| `js/tex.js` | Turns the `$...$` notation into MathML. Supports only the commands the course uses. |
| `js/core.js`, `js/app.js` | Text markup, lab controls, pages, progress and review. |
| `sw.js` | Offline copy. Add any new file to `FILES`. |

# Mihail Petrov portfolio

A static website in plain HTML, CSS and JavaScript. There is no build step.

| File | What it holds |
|---|---|
| `js/content.js` | Jobs, projects, skills, education. Edit this to update the site. |
| `index.html` | Page structure, the About text and contact links |
| `css/style.css` | Design. Change the `--sky` values for another colour. |
| `js/main.js` | Filter, theme, menu, scroll, cursor and hover effects |
| `js/vendor/` | Lenis 1.3.23, the smooth-scroll library (MIT licence) |
| `assets/` | Photo, CV and fonts |

## Run it

Open `index.html` in a browser, or run `npx serve`.

## Deploy to Vercel

Push the folder to a GitHub repository, import it in Vercel and choose the "Other" preset. Leave the build command empty.

To replace the CV, overwrite `assets/Mihail_Petrov_CV_EN.pdf` with the new file under the same name.

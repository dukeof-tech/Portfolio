# Duke · Portfolio website

A fast, static portfolio: plain HTML, CSS and JavaScript. There's no build step, so it works on any free host.

**Live:** https://dukedesigns.vercel.app (deploys automatically from `main` via Vercel)

```
site/
├── index.html        Homepage (hero, Design ↔ Code, work, about, skills, services, contact)
├── crost-flow.html   Crost Flow case study
├── privacy.html, terms.html, 404.html
├── robots.txt, sitemap.xml   Add new pages to the sitemap
├── styles.css        All styles; colours and fonts are tokens at the top
├── script.js         Theme toggle, Design ↔ Code switch, draggable skills, contact form
├── cv/               CV source (cv.html + Geist fonts)
└── assets/
    ├── favicon.svg
    ├── avatar.jpg     Illustrated avatar (hero)
    ├── photo.jpg      Headshot (About, front photo)
    ├── photo-2.jpg    Seated portrait (About, back photo; tap the stack to shuffle)
    └── Adeyemi-Dennis-CV.pdf   Your CV (source: cv/cv.html)
```

## Preview it on your computer

```bash
cd site
python3 -m http.server 4321
```

Then open http://localhost:4321

## Things to add

1. **Your photos:** `avatar.jpg` (illustration) shows in the hero, and `photo.jpg` (headshot) in About. The seated portrait, `photo-2.jpg`, sits behind it as a second tilted card. Visitors can click or tap the stack to swap which photo is in front.
2. **Your CV:** `assets/Adeyemi-Dennis-CV.pdf`, downloaded by the "CV" button in the nav. To update it, edit `cv/cv.html`, print it to PDF (A4, no headers), and replace this file.
3. **Testimonials:** in `index.html`, find `id="testimonials"`, remove the word `hidden`, and replace the 3 placeholder quotes with real ones.
4. **Personal projects:** in `index.html`, replace the two "Personal project · In progress" cards. You can copy the Crost Flow card as a template, and `crost-flow.html` as a template for the case study page.
5. **New images:** save them as WebP at 640, 1000 and 1600px wide in `assets/work/` and copy an existing `<img>` tag. The JPGs there are the originals.

## Contact form

The form opens the visitor's email app with the message pre-filled, so no server is needed. If you'd rather receive messages directly, sign up for a free form service such as Formspree, then set the form's `action` to their URL and remove the submit handler in `script.js`.

## The station's materials

`den.js` draws the station with real-world materials: painted hull panels, dark coating, blue paint, brushed metal, gold foil, windows and solar cells. The panel, foil and metal textures are painted by the graphics card when the page opens (`BAKE`), and `FS` lights them with sun, shadow and reflections. Each point of a part's outline is `[radius, height, material, glow]`; the material numbers are listed above `var parts`. `kit()` adds equipment boxes and `pipes()` adds pipes. If 3D isn't available, the page falls back to the plain list of panels.

## Spotify in the Den

The Den's Music part shows what's playing now, or what was played last. `api/spotify.js` runs on Vercel and asks Spotify; `spotify.js` draws the card. The keys are environment variables in Vercel and are never in this repo. The connection lasts 6 months, then the connect script has to be run again. The local preview can't run `api/`, so the card says Spotify is quiet there.

## The walls in the Den

`wall.js` draws both walls, the records and the posters: it hangs them on the inside of a sphere, fits that to the screen and opens the sheet beside it. `music.js` and `watching.js` only say what goes on each wall, and `music.css` styles both.

## Favourites in the Den

`watching.js` holds the shows and films, one line each: picture name, title, years, group, length, made by, text. Posters are 540 × 810 WebP files in `assets/watching/`, and the full-size ones are kept outside the site in `../posters/`. When you add one, update the line under "My favourites" in `den.html` too.

## Music collection in the Den

`music.js` holds the artists and albums, and `music.css` draws the records. The one you point at comes forward at twice its size. Each album is one line: picture name, title, date, type, guest, text, and two colours for the record's label. Add `'ice'` or `'diamond'` after the colours for a special record (`assets/music/ice.svg`, `diamond.svg`). An album without label colours has no cover yet and shows a plain sleeve with its title. Covers are 720px square WebP files in `assets/music/<artist>/`. Each artist is one block in `ARTISTS`, and the names at the top of the collection switch between them (`#music/burna-boy`). Artists without records are in the `MORE` list and show as names that open Spotify. When you add records, update the line under "My collection" in `den.html` too (it is only seen before the script runs). Full-size covers are kept outside the site in `../album-covers/`.

## Change colours or fonts

Open `styles.css`. The top of the file has the tokens:
- `--accent` is the blue (`#2F4BFF` light, `#6A80FF` dark)
- `--bg` / `--surface` are the background and card colours
- `--font` / `--mono` are Geist and Geist Mono, hosted in `assets/fonts/`

## Put it online (free)

**Netlify (easiest):** go to app.netlify.com/drop and drag the `site` folder onto the page. You get a live link straight away.

**Vercel or GitHub Pages:** push the `site` folder to a GitHub repo (e.g. `github.com/dukeof-tech/portfolio`), then import it on vercel.com, or turn on Pages in the repo settings.

**Custom domain:** once you buy one (e.g. `dukedesigns.com`), add it in your host's domain settings and follow their DNS steps.

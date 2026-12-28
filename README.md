# Mykyta Tsivkunov — Portfolio

Portfolio website of a UX/UI designer. A plain static site: HTML, CSS and JavaScript, with no build step and no dependencies.

## Structure

```
index.html            markup of all sections: header, hero, Selected Works, What I offer, Contact, footer
styles.css            all styles (glass, animations); at the top the self-hosted fonts (assets/fonts: Space Grotesk, Inter Tight, Sofia Sans, Source Serif 4, no requests to Google), at the end the loading screen
script.js             1. SETTINGS — settings (glass, the particle headline)
                      2. a small runtime that connects the markup and the logic
                      3. page logic: header, magnet grid, particles, line colour, grid layout
raumfinder-desk.html  the Raumfinder Desk case study page (case.css, case.js — grid layout)
raumfinder-app.html   the Raumfinder App case study page, on the same shell; its colours and own blocks: case.css, .cs-app
sitemap.xml           pages for search engines (linked in robots.txt); a new case page gets a line here
lightbox.js           lightbox for the case study images
parallax.js           image parallax for browsers without scroll-driven animations
focus.js              focus ring colour following the accessibility-focus-color rule (loaded on every page)
hlines.js             extends the horizontal grid lines to the edges of the screen
header.js             widths of the header cells on every page, in whole grid columns (one row, two on phones)
tone.js               line colour of the floating glass cells (header)
cursor.js             the hero cursor (square + diamond) on every page, desktop only; its colour follows the background (after tone.js); also shown in the lightbox and in any modal
prefs.js              EN | DE language and the Animation switch on every page; adds the switches' cell itself to the header of the case studies, Impressum, Datenschutz and 404 (layout: header.js)
assets/img/           Raumfinder project previews and case study images
```

## How to view it

The most accurate way is a local server (everything works this way, including the automatic header line colour over images):

```
python3 -m http.server 8000
```

then open http://localhost:8000. You can also simply double-click `index.html`: the site works, but the header lines over the project images may be detected less accurately.

The fonts Space Grotesk, Inter Tight, Source Serif 4 and Sofia Sans (hero headline) live in `assets/fonts/` and are loaded at the top of `styles.css`, so the site also works offline.

## Where to change what

- **Texts, links, contacts** — directly in `index.html`.
- **Glass, text and settings of the particle headline** — the `SETTINGS` object at the top of `script.js`.
- **Colours, spacing, fonts** — `styles.css` and the inline styles in `index.html`.
- **Column widths on the grid** — in `script.js`: `workLayout`, `contactLayout`, `footerLayout`. Project previews take 14 cells of the hero grid. The header: `header.js`. The text on the hero: `placeInfo` in `script.js`.

- **Case study images** — the `figure.cs-hero` block in `raumfinder-desk.html`: a 2000 × 1400 image in a 2:1 frame with parallax. To open in the lightbox, the image is wrapped in `a.cs-zoom[data-lightbox]`: `href` is the full-size file, `data-w` / `data-h` its size in pixels.

## Markup bindings

Instead of a framework, `index.html` uses attributes that `script.js` fills in:

- `data-text="path"` — text from `renderVals()`;
- `data-tpl-attribute="… {{ path }} …"` — an attribute value (for example `data-tpl-style`, `data-tpl-class`);
- `data-if="path"` — the element is shown only while the value is true;
- `data-on-event="path"` — an event handler;
- `data-ref="path"` — a function that receives the element once on load.

## Design system: rules

The rules apply to all current and future pages of the portfolio. A new page loads `styles.css` and the shared scripts (`focus.js`, `hlines.js`, `tone.js`, `cursor.js`), and the rules then work on it by themselves.

### accessibility-focus-color

Everything that can be reached with the keyboard (Tab) shows a focus ring: 2 px, 3 px away from the element (`:focus-visible` in `styles.css`).

The ring colour is taken from the background the element sits on, in HSL: the same hue (H) and saturation (S), with lightness (L) **30 higher**. If L + 30 goes above 100 %, the ring is **30 darker** than the background instead.

| Background | Background HSL | Ring |
|---|---|---|
| Raumfinder Desk case study page, `#0F5A70` | 194 76 25 | 194 76 55 |
| Raumfinder App case study page, `#882F0F` | 16 80 30 | 16 80 60 |
| Selected Works and What I offer, `#2C423F` | 172 20 22 | 172 20 52 |
| Contact and the main page footer, `#DCE5DF` | 140 15 88 | 140 15 58 (88 + 30 > 100, so − 30) |

- The colour is never set by hand: at the moment of focus, `focus.js` measures what is actually painted around the element (the semi-transparent header glass, the lightbox backdrop and so on are blended, images are skipped down to the surface beneath them) and writes the result to `--focus`. So the rule also works on new pages and in new sections with any background.
- No page or component sets its own focus colour. Only the offset may change: for example, on image links (`.cs-zoom`) the ring sits 6 px inside the image edge.
- `outline: none` without a replacement is not allowed: if an element draws its focus differently, a ring of the same colour (`var(--focus)`) must remain.

### Horizontal grid lines

A line that runs across the full width of the grid frame (from the left to the right guide) continues to the edges of the screen (`hlines.js`). Lines that end inside the frame stay as they are.

## Publishing

The site runs on GitHub Pages: everything pushed to the `main` branch on GitHub appears on the site within a minute or two. There is no build step;
GitHub serves the files as they are (`.nojekyll` turns off Jekyll processing).

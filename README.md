# Portfolio — William Oliveira

Personal portfolio site: one page that consolidates two public GitHub identities
and one shared LinkedIn, and sends the visitor into the actual repositories.

**Live:** <https://thealphaengineercode.github.io/>

## What it is

The page is built as the artefact its subject produces: an **inspection record**.
Every project is a numbered finding with a classification, verified measurements
and a link to the repository that proves them. Nothing on the page claims a number
that the linked repository cannot confirm.

The first viewport is an offshore support vessel rendered in WebGL, an RPAS flying
its inspection orbit over the working deck, with three annotation callouts anchored
to real points in the 3D model. Scrolling the page flies the inspection descent:
the camera drops from an overflight at +40 m through the waterline to the seabed,
past the subsea manifold, while a depth gauge in the left rail reads the descent.

## Current state

| Area | State |
| --- | --- |
| Content | Complete, bilingual (pt-BR / English) with a language switcher |
| 3D scene | Hand-written WebGL, no library; graceful fallback to the CSS grounds |
| Motion | Scroll-driven descent, scan sweep, sonar ping, pointer reticle; all disabled under `prefers-reduced-motion` |
| Responsive | Verified at 1440 and 390 px, both languages, no horizontal overflow |
| Dependencies | None — no build step, no npm install, no external requests |
| Verification | `node check.mjs` — 61 assertions, no install required |
| Analytics | None |

## Why no framework

The whole site is three files plus self-hosted font subsets. A build step would add
a toolchain to maintain for a page that changes a few times a year, and every
external request (fonts, CDN, analytics) is a third party that can break or track.
Fonts are subset to latin and latin-ext and served from the repository, so the page
makes zero requests outside its own origin.

## Running locally

Any static file server works. With Node installed:

```bash
npx --yes http-server . -p 4173
# or: python -m http.server 4173
```

Then open <http://127.0.0.1:4173/>.

Opening `index.html` directly from the filesystem also works, except that the
self-hosted fonts may be blocked by the browser's file:// origin rules.

## Structure

```text
index.html    markup, content in Portuguese (the English strings live in app.js)
style.css     the whole visual system
app.js        language switch, scan reveal, WebGL scene and the descent
fonts/        self-hosted woff2 subsets + @font-face declarations
check.mjs     the verification pass (not served content; delete it and nothing breaks)
DESIGN.md     the visual system as built
PRODUCT.md    durable product truth this site must preserve
```

## Verifying

```bash
node check.mjs
```

Node 24+ and an installed Chrome, nothing else — it drives the browser over CDP
using the runtime's own `WebSocket` and `fetch`, so there is still no `npm
install`. Set `CHROME=/path/to/chrome` if the binary is somewhere unusual.

It loads the page at 1440 and 390 px in both languages and asserts the things
that have actually broken here before: a console error, a horizontal scrollbar,
a font that silently never loaded, a `data-i18n` key present in the markup but
missing from `EN`. It then samples ninety frames of a real count-up and fails if
a measured value ever renders negative or overshoots — and it also checks that
the *unclamped* formula still would fail, so the test cannot quietly stop
proving anything.

## Deploying

Published from this repository, which is the `TheAlphaEngineerCode` user site —
the name `thealphaengineercode.github.io` is what puts it on the root URL rather
than under a path. Pages serves the repository root as-is and `.nojekyll` is
present so Jekyll does not process the files.

Pushing to `main` deploys. There is no build step and no workflow: the branch is
the artefact.

## Editing the content

- **Text** lives in `index.html` in Portuguese. Every translatable node carries a
  `data-i18n` key; the English string for that key lives in the `EN` object at the
  top of `app.js`. Adding a key in one place without the other leaves that node in
  Portuguese in English mode — the fallback is deliberate, never a blank.
- **A new project** is one `<li class="record">` in the register, following the
  existing pattern: `record--offshore` or `record--engineering` sets the accent
  colour, and the ID (`OFF-03`, `ENG-05`) is also the anchor. Its
  `<p class="record__status">` needs `data-state="ok"` if the work is shipped and
  in service, or `data-state="wip"` if it is still declared as being built — that
  attribute is the only thing driving the green or amber lamp.
- **A new colour** means a new row in the `.law` key above the register, or it
  does not go in. The key is on the page precisely so no colour can mean two
  things; see `DESIGN.md` for the table it has to match.
- **The 3D scene** is generated in `app.js` from `STATIONS_HULL`, `WATER` and
  `SEABED`; there is no model file to replace. The hull is a loft over transverse
  stations, so widening the vessel is a change to one table of numbers.
- **The depth bands** in the gauge come from `STATIONS`, keyed by metres below the
  waterline. Change the camera range and the labels follow, because the label is
  derived from the depth rather than from the scroll position.

## Licence

The code is free to reuse. The content — name, biography, work history, project
claims and contact details — is not.

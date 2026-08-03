<div align="center">

# William Oliveira — Portfolio

**A portfolio built as an inspection record — every claim wired to the repository that proves it.**

Most developer portfolios ask you to take their numbers on faith. This one is written the way
its subject writes reports offshore: each project is a **numbered finding** with a
classification, measured values and a **declared limit**, and every number on the page lives
inside the public repository linked beside it. Open it and check — that is what public is for.

[![Deploy](https://github.com/TheAlphaEngineerCode/thealphaengineercode.github.io/actions/workflows/pages/pages-build-deployment/badge.svg)](https://github.com/TheAlphaEngineerCode/thealphaengineercode.github.io/actions/workflows/pages/pages-build-deployment)
[![Live](https://img.shields.io/badge/live-thealphaengineercode.github.io-ffb703.svg)](https://thealphaengineercode.github.io/)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)
[![Checks](https://img.shields.io/badge/checks-159_passing-3fb950.svg)](#verifying)
[![Dependencies](https://img.shields.io/badge/dependencies-0-7dd3fc.svg)](#why-no-framework)

</div>

---

## Current state — read this before cloning

**Live at <https://thealphaengineercode.github.io/>.** Complete and deployed: six findings,
bilingual pt-BR / English from one dictionary, a hand-written WebGL scene, and 159 assertions
that run against the built page.

**This is a personal site, not a template.** The code is yours to reuse; the content — name,
biography, work history, project claims, contact addresses — is not. See
[License](#license), which is deliberately split.

What does **not** exist here, said plainly: no build step, no package manifest, no framework,
no analytics, no backend, and no external request of any kind. That is not an omission to be
fixed later — it is the design, and [Why no framework](#why-no-framework) explains the cost it
buys.

---

## The problem

A recruiter comparing candidates has perhaps forty seconds per portfolio and no way to
separate a real system from a styled README. The category's answer — a dark grid of cards,
each with a project name, a gradient and a stack of logos — makes every candidate look
identical and asks the reader to trust an adjective. "Robust", "scalable", "production-ready"
cost nothing to type.

> The number that cannot be checked is worth less than no number at all.

## The solution

The page is the artefact its subject produces at sea: an inspection record. Each project is a
finding with an identifier (`OFF-01`, `ENG-02`), a channel, measured values, a stated status
and a **declared limit** — what the system does *not* do, in its own words, opened in place.
Every measurement is one that the linked repository can confirm, and a published colour key
above the register means no colour on the page carries two meanings.

Scrolling is the inspection descent: the camera drops from an overflight at +40 m, through the
waterline, to the seabed and the subsea manifold, while a depth gauge reads the camera's real
height. The station label is derived from the depth, never from the scroll position, so the
word and the number beside it cannot contradict each other.

## Why it's different

| The usual developer portfolio | This one |
| --- | --- |
| Adjectives — "robust", "scalable", "production-ready" | **Numbers**, each next to the repository that holds it |
| Capabilities listed, weaknesses omitted | Every finding opens to a **declared limit**, in its own words |
| Colour as decoration, a gradient per card | A **published colour key**: one colour, one meaning, printed on the page |
| A grid of identical cards | A register — a report is a table, so this is a table |
| Claims about the site itself taken on trust | `check.mjs` asserts them against the built page, including "zero external requests" |
| Framework, build step, CDN, analytics tag | Three files, no dependency, nothing loaded from anyone else |

## Why no framework

The whole site is three files plus self-hosted font subsets. A build step would add a
toolchain to maintain for a page that changes a few times a year, and every external request —
a CDN, a font host, an analytics tag — is a third party that can break, slow down or track the
reader. Fonts are subset to latin and latin-ext and served from this repository, so the page
makes **zero requests outside its own origin**, which the verification pass asserts.

## Architecture (at a glance)

```text
index.html    markup; content authored in Portuguese
style.css     the whole visual system
app.js        language switch, scan reveal, WebGL scene and the descent
fonts/        self-hosted woff2 subsets + @font-face declarations
cv/           the CV as a PDF, one per language; the switch moves the file
check.mjs     the verification pass (not served content; delete it and nothing breaks)
DESIGN.md     the visual system as built
PRODUCT.md    durable product truth this site must preserve
```

The 3D scene has no model file: the hull is generated in `app.js` as a loft over the
transverse stations in `STATIONS_HULL`, so widening the vessel is a change to one table of
numbers. Portuguese lives in the markup and English in the `EN` object at the top of `app.js`
— one dictionary, never two copies of the page.

## Quick start

Any static file server works. With Node installed:

```bash
npx --yes http-server . -p 4173
# or: python -m http.server 4173
```

Then open <http://127.0.0.1:4173/>.

Opening `index.html` straight from the filesystem also works, except that the self-hosted
fonts may be blocked by the browser's `file://` origin rules.

## Verifying

```bash
node check.mjs
```

Node 24+ and an installed Chrome, nothing else — it drives the browser over CDP using the
runtime's own `WebSocket` and `fetch`, so there is still no `npm install`. Set
`CHROME=/path/to/chrome` if the binary is somewhere unusual.

**159 assertions**, over both viewports and both languages, aimed at the things that have
actually broken here rather than at a screenshot diff:

| Asserted | Because it broke |
| --- | --- |
| Console clean, no failed request | — |
| No horizontal overflow, page or nav | the mobile nav used to scroll, stranding the focus ring off-screen |
| The last nav link sits inside the bar | same, and focus does not scroll it back |
| The display font is really applied | `fonts.css` once repeated the folder in `url()`, so no font ever loaded |
| Every `data-i18n` key has an English string | the fallback is silent by design, so nothing else would notice |
| Both CVs exist, are real PDFs, and are not truncated | a PDF checked out in text mode keeps its header and loses its tail |
| Each language's button serves that language's file | the selector said `.btn--cv` and the class is `.btn--file`, so English served the Portuguese PDF while the label changed |
| The `?v=` stamp matches the assets it versions | Pages caches for ten minutes, and a stale `app.js` against a fresh `index.html` renders half-translated |
| The tab title and description follow the language switch | they used to be frozen in one language while the page switched under them |
| Counters never render negative | `rAF` hands back a frame time that can predate the start, and the readout flashed `−5` |

The counter guard is proved in both directions: it samples ninety frames of a real count-up
**and** checks that the unclamped formula still would fail, so the test cannot quietly stop
proving anything.

## Deploying

Published from this repository, which is the `TheAlphaEngineerCode` user site — naming it
`thealphaengineercode.github.io` is what puts it on the root URL rather than under a path.
Pages serves the repository root as-is, and `.nojekyll` stops Jekyll from processing the
files.

Pushing to `main` deploys. There is no build step and no workflow: **the branch is the
artefact.**

## Editing the content

- **Text** lives in `index.html` in Portuguese. Every translatable node carries a `data-i18n`
  key whose English string sits in the `EN` object in `app.js`. Adding a key on one side only
  leaves that node in Portuguese in English mode — the fallback is deliberate, never a blank,
  and `check.mjs` fails on the mismatch so it cannot go unnoticed.
- **A new project** is one `<li class="record">` in the register: `record--offshore` or
  `record--engineering` sets the channel colour, and the ID (`OFF-03`, `ENG-05`) is also the
  anchor. Its `<p class="record__status">` needs `data-state="ok"` when the work is shipped
  and in service or `data-state="wip"` while it is still declared as being built — that
  attribute is the only thing driving the green or amber lamp.
- **A new colour** means a new row in the colour key above the register, or it does not go in.
  The key is on the page precisely so that no colour can mean two things; `DESIGN.md` holds
  the table it has to match.
- **Nothing in the top bar scrolls.** Anything that would overflow it wraps. That rule exists
  because a scrolling strip left a focusable link outside the clip, and it is asserted.
- **After changing `style.css`, `app.js` or `fonts/fonts.css`, update the `?v=` stamp** on all
  three tags in `index.html`. `node check.mjs` recomputes the hash, fails when it drifts and
  prints the value to paste in — so this is one you get told about rather than one you have to
  remember. It matters because Portuguese lives in the markup and English in the script:
  without the stamp, a reader on a ten-minute-old cache can get a fresh `index.html` with a
  stale `app.js` and see a page that is half-translated. `fonts.css` is stamped for the same
  reason — a wrong folder in its `url()` once meant no font loaded at all.
- **The depth bands** come from `STATIONS`, keyed by metres below the waterline. Change the
  camera range and the labels follow, because the label is derived from the depth rather than
  from the scroll position.

Read `DESIGN.md` before changing anything visual and `PRODUCT.md` before changing anything
claimed. Neither is decoration: they are why the page is allowed to say what it says.

## Roadmap

The site is finished for its purpose; what remains is upkeep rather than construction.

- Point the LinkedIn *About* section at this URL, replacing the dead
  `thedevoffshore.github.io/profissional`
- Add each new public system as a finding, with its numbers and its declared limit
- Decide on a custom domain (currently the `github.io` subdomain)
- Replace the placeholder avatar with a real photograph

## Contributing

This is a personal site, so pull requests changing its content are not accepted. Bug reports
are genuinely welcome — if something renders wrong, breaks at a viewport size, misbehaves with
a keyboard or a screen reader, or a number here disagrees with the repository it points at,
please open an issue. The last of those is the most serious.

## License

The code is under the **MIT License** — see [LICENSE](./LICENSE), which is the standard text
kept unmodified so that tooling can recognise it. Reuse it, including commercially.

Two things sit outside that grant, and [NOTICE.md](./NOTICE.md) says so in full: the
**content** — name, biography, work history, project claims and contact addresses — is
published to be checked, not republished; and the **fonts** in [`fonts/`](./fonts/) are
redistributed under the SIL Open Font License 1.1, detailed in
[`fonts/LICENSE.md`](./fonts/LICENSE.md).

Strip the content and the fonts and what is left is MIT, owing nothing but the copyright
notice.

# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Plain static HTML/CSS/JS, zero runtime dependencies and no build step — user's
answer. Deploy target is GitHub Pages under the `TheAlphaEngineerCode` account,
which constrains the answer to files that can be served as-is from a repository.
3D and motion must therefore be hand-written (WebGL/canvas/CSS 3D), not pulled
from a library.

## Users

Primary: technical recruiters and engineering leads hiring for backend, platform
engineering, DevSecOps and developer-tools roles. They arrive from a LinkedIn
profile or a GitHub profile link, usually on desktop, usually skimming several
candidates in one sitting, and they decide in well under a minute whether to open
the code or close the tab.

Secondary, not the design target: offshore/maritime recruiters, who must still
find the RPAS credentials without the site being about them.

## Product Purpose

A single personal portfolio surface for William Oliveira that consolidates two
public GitHub identities and one shared LinkedIn into one place, and sends the
visitor into the actual repositories. Success is a repository opened or a contact
message sent. It also replaces the dead portfolio link
(`thedevoffshore.github.io/profissional`) still published in the LinkedIn About
section — that account was deleted and returns 404.

## Positioning

An engineer who operated in the environment before writing software for it:
certified offshore RPAS pilot (ANAC, DECEA, SARPAS, NR-34/37) working in aerial
monitoring and applied AI for the offshore sector, who builds systems that expose
the evidence behind a decision, declare their own limits, and leave final
authority with the person signing the report rather than the model. No
neighboring portfolio can truthfully copy the deck-to-compiler path.

## Operating Context

The visitor is comparing candidates. They will cross-check every claim against
the public repositories one click away, so an unverifiable number is worse than
no number. The two GitHub accounts are deliberately kept editorially separate
(general engineering vs offshore); the LinkedIn is shared. Both GitHub profiles
already carry a finished visual identity — Matrix Red for engineering, navy/cyan
telemetry for offshore — and a unified LinkedIn cover already merges them.

## Capabilities and Constraints

- Static site, no backend, no forms that need a server, no analytics account
  currently owned.
- Content in pt-BR and English with a visible language switcher; one shared
  dictionary rather than duplicated pages. Spanish was declined for this build.
- Every project claim must link to a public repository.
- Undecided: custom domain (currently none — `github.io` subdomain), and whether
  a real photo replaces the current cyborg avatar.

## Brand Commitments

- Name: William Oliveira. The line under the name reads
  `SOFTWARE & IA | SISTEMAS OFFSHORE`, and `SOFTWARE & AI | OFFSHORE SYSTEMS` in
  English — set by the user on 01/08/2026. Offshore stays on the first screen on
  purpose: it is the half of the positioning no neighbouring portfolio can
  truthfully copy, and a line without it was briefly tried and reversed.

  The `<title>` and `og:title` were brought into line on 01/08/2026. The title
  follows the language switch, the same way the meta description already did, so
  the tab agrees with the page in whichever language the reader picked. The `og:`
  tags stay in Portuguese: a crawler reads the markup once and never touches the
  switch, and Portuguese is the language this page is authored in.

  The two GitHub profile banners followed on 03/08/2026: they read
  `SOFTWARE & AI · TRUSTWORTHY SYSTEMS` (general) and
  `SOFTWARE & AI · OFFSHORE SYSTEMS` (offshore), so the role reads the same
  wherever a recruiter lands first. The prose under each banner, and the meta
  description on this page, were rewritten in the same pass — a headline saying
  one thing while the paragraph below it says another is worse than either line
  alone.

  One thing still does **not** match, and it is not an oversight to be tidied up
  here: the LinkedIn cover reads `SOFTWARE ENGINEER · OFFSHORE SYSTEMS`. It is
  the one surface outside this repository, so it moves by hand — that is the
  line to reconcile when the cover is redone.
- Principles already published as chips on the cover: `EVIDENCE-DRIVEN`,
  `OPERATIONS-FIRST`.
- Two account identities that must not be blended into one brand:
  `TheAlphaEngineerCode` (general) and `TheAlphaOffshoreCode` (offshore).
- Existing palettes are binding, taken from the live profile banners:
  - Engineering "Matrix Red": `#170305`, `#24060a`, `#33090e`, `#c1121f`,
    `#ff4438`, `#ff8d80`, `#ffb35c`, `#ffe1da`.
  - Offshore telemetry: `#020817`, `#031328`, `#05172e`, `#082c4a`, `#2f81f7`,
    `#58a6ff`, `#79c0ff`, `#7dd3fc`, `#dbeafe`, `#f0f7ff`.
- Contact identities are split by domain: `the.engineer.code@gmail.com` (general)
  and `the.offshore.code@gmail.com` (offshore). `wm.alphamode@gmail.com` is never
  published.

## Evidence on Hand

Public repositories, all with green CI and an open license unless noted:

| Project | Account | Verified facts |
|---|---|---|
| Ocean Command | Offshore | 25 tables, RBAC with 36 permissions, 214 tests; Next.js, TypeScript, PostgreSQL |
| ProofForge | Engineering | Proof-Carrying Change; Apache-2.0; deployed on Render |
| Marine Structural Inspector | Offshore | 20 tests; FastAPI, SQLite, Claude vision; classifies, never measures; no authentication by design |
| Alpha Graph Code | Engineering | 278 tests in the implemented package; compiler for AI workflows, Apache-2.0 |
| AccessForge | Engineering | 48 tests, CI + CodeQL green; TypeScript, Fastify; Phases 0–1 of 13 |
| The Alpha Cloud | Engineering | Control plane: auth, tenant isolation, RBAC, audit. GitHub still reports the license as `NOASSERTION` |

Experience, stated by role only — the user asked for no employer to be named on
this surface, since the portfolio is his and not theirs: Offshore RPAS Pilot (Aug
2025–present), Continuous Service Technician N3 (May–Aug 2025), AI Systems
Operator N2 (Nov 2024–May 2025). Independent developer as TheAlphaEngineerCode
since Jan 2024. Education: Technologist in Systems Analysis and Development,
Estácio (2021–2025). Based in São José dos Campos, SP, Brazil.

Absent and not to be fabricated: testimonials, client names, employer names or
logos, download counts, stars beyond the real ones (0–1 per repo), and any
professional photograph.

## Product Principles

1. **Every claim is one click from its proof.** Numbers appear only when the
   linked repository can be opened to check them.
2. **Two identities, one person.** The offshore and engineering domains stay
   editorially distinct on the page instead of being averaged into a generic
   "full-stack developer".
3. **Stated limits are part of the pitch.** Honest phases and known gaps are
   shown, not hidden — the same rule the projects' READMEs follow.
4. **The visitor is skimming.** Anything that delays the first meaningful line of
   information is a cost, however impressive it looks.

## Accessibility & Inclusion

Heavy motion and 3D are explicitly requested, so `prefers-reduced-motion` must
turn them off rather than merely slow them, matching what the profile banner SVGs
already do. Keyboard reachability and visible focus are required — the author
publishes an accessibility-testing platform, and a recruiter checking that claim
will test this page first.

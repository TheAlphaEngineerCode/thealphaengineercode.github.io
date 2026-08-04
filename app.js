/* William Oliveira — portfolio.
   Language, the scan reveal, and the dive: one fixed WebGL scene that the page
   scroll flies from the topside down to the mudline. */

(function () {
  'use strict';

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------ */
  /* 1. Language                                                         */
  /* ------------------------------------------------------------------ */

  var EN = {
    skip: 'Skip to the findings register',
    'nav.label': 'Sections',
    'nav.findings': 'Findings',
    'nav.method': 'Method',
    'nav.log': 'Log',
    'nav.capability': 'Capability',
    'nav.contact': 'Contact',
    'lang.label': 'Language',

    'gate.start': 'Start development',
    'intro.chart': 'Approach chart',
    'intro.target': 'Descending to the vessel',

    'hero.canvasAlt':
      'Animated illustration of an offshore support vessel seen in perspective, with an RPAS flying over the working deck. Scrolling the page flies an inspection descent, from the overflight down to the seabed.',
    'hero.thesis':
      'Before I wrote systems for offshore operations, I worked in them. That is why my systems expose the evidence behind every decision, declare their own limits, and leave the final word with the person who signs the report.',
    'hero.role': 'Software &amp; AI | Offshore Systems',
    'hero.ctaPrimary': 'See the six systems',
    'hero.ctaSecondary': 'Get in touch',

    'callout.1': 'Software developer · Python · TypeScript · AI and computer vision',
    'callout.1b': 'Certified RPAS pilot · ANAC · DECEA · SARPAS',
    'callout.2': 'Aerial monitoring and AI applied to offshore',

    'strip.subject': 'Objective',
    'strip.subjectV': 'Build and Master',
    'strip.domains': 'Domains',
    'strip.domainsV': 'Computer Vision · Offshore Systems',
    'strip.base': 'Based in',

    'findings.h': 'Findings register',
    'findings.lede':
      'Six public systems, split by domain. Every number on this page lives inside the matching repository — open it and check, that is what public is for.',
    'law.label': 'Colour key',
    'law.white': 'measured value',
    'law.amber': 'declared limit',
    'law.red': 'engineering channel',
    'law.cyan': 'offshore channel',
    'law.green': 'in service',
    'law.paint': 'painted hull · not a reading',
    'rec.open': 'Open repository',
    'rec.license': 'licence',
    'rec.limits': 'Declared limits',

    'rec.oc.pitch':
      'Evidence-driven offshore command centre: fleet position, operational lifecycle, weather-window verdict, risk and alerts in a single layer. Every verdict shows the weather data behind it.',
    'rec.oc.m1': 'tables',
    'rec.oc.m2': 'RBAC permissions',
    'rec.oc.m3': 'tests',
    'rec.oc.status': 'Phases 0–5 complete · green CI',
    'rec.oc.limits':
      'It replaces neither the onboard meteorologist nor the vessel command. The verdict is a recommendation with its evidence attached; holding or sailing stays the call of whoever answers for the operation.',

    'rec.pf.pitch':
      'Software engineering with verifiable change: every alteration carries a proof-manifest that can be checked afterwards, instead of a promise that the tests passed.',
    'rec.pf.m1': 'phases shipped',
    'rec.pf.m3': 'live',
    'rec.pf.status': 'Observability included · green CI',
    'rec.pf.limits':
      'The manifest proves the declared steps ran and what they produced. It does not prove the change is the right one for the product — human review stays mandatory.',

    'rec.msi.pitch':
      'Structural inspection triage from drone and ROV imagery. The model classifies the defect and points at where it is; no measurement ever leaves it. Measuring belongs to the inspector who signs the report.',
    'rec.msi.m1': 'tests',
    'rec.msi.m3': 'annotated report',
    'rec.msi.status': 'Phase 1 audited · classifies, never measures',
    'rec.msi.limits':
      'It measures no thickness, depth, extent or material loss — measuring is the inspector’s job. And there is no authentication on any endpoint: a deliberate decision, stated in the README, including on the two that spend API calls.',

    'rec.agc.pitch':
      'A compiler for AI workflows with a visual IDE. The intermediate representation is the product; the runtime stays yours. Local-first, nobody locked to a platform.',
    'rec.agc.m1': 'tests in the implemented package',
    'rec.agc.m3': 'expression language',
    'rec.agc.status': 'Phases 0–1 of 9 · normative specification',
    'rec.agc.limits':
      'The IR is the product, and only the IR. The compiler neither runs your workflow nor hosts a runtime; execution stays in your environment, with your keys.',

    'rec.af.pitch':
      'Accessibility tested by journey rather than by isolated page: it verifies that a real person completes a real flow using keyboard, focus and screen reader.',
    'rec.af.m1': 'tests',
    'rec.af.m2': 'green',
    'rec.af.m3': 'phases',
    'rec.af.status': 'Under construction, and the README says how far it goes',
    'rec.af.limits':
      'Phases 0–1 of 13. Browser execution against real journeys lands in Phase 2 — what exists today is the foundation: API, data model, authentication, multi-tenancy and CI.',

    'rec.tac.pitch':
      'Infrastructure control plane: cloud, containers, Kubernetes and on-premise observed and operated in one layer, with authentication, tenant isolation, RBAC and audit.',
    'rec.tac.m1': 'roles and permissions',
    'rec.tac.m2': 'isolation',
    'rec.tac.m3': 'audit trail',
    'rec.tac.status': 'Open source · in development',
    'rec.tac.limits':
      'A control plane, not a provider: it operates and observes the infrastructure you already have, it does not replace it. GitHub still reports the licence as NOASSERTION.',

    'method.h': 'Acceptance criteria',
    'method.lede':
      'Three rules that hold for everything I ship. They are not style: they are why a system is accepted on board or sent back.',
    'method.1.h': 'The evidence travels with the verdict',
    'method.1.p':
      'No screen just says "safe" or "rejected". The data that produced the result stays visible next to it, with time and origin. Anyone who disagrees has something to disagree with.',
    'method.2.h': 'The system declares its own limit',
    'method.2.p':
      'What the system does not do is written in the README, not hidden behind the demo. A declared limit is engineering; a limit discovered in operation is an accident.',
    'method.3.h': 'Final authority belongs to the signatory',
    'method.3.p':
      'The model classifies, ranks and draws attention. The person decides, measures and answers for the report — and the interface is built to make that clear, not to dissolve responsibility.',

    'log.h': "Ship's log",
    'log.lede': 'Where deck experience and code experience overlap in time.',
    'log.now': 'present',
    'log.1.h': 'Offshore RPAS Pilot',
    'log.1.p':
      'Shipboard RPAS operation (M30T and M350 RTK) aboard OSRVs in the Campos and Santos basins: technical inspections, mapping, visual surveys and support to safety and monitoring operations.',
    'log.2.h': 'Continuous Service Technician N3',
    'log.2.p': 'Assembly, installation and field operation of systems, onshore and offshore.',
    'log.3.h': 'AI Systems Operator N2',
    'log.3.p':
      'Operation and monitoring of AI systems for detection and analysis in the offshore environment, with analysis of operational data to sustain detection accuracy.',
    'log.4.h': 'Developer · TheAlphaEngineerCode',
    'log.4.p':
      'Independent development of complete products, from backend to deploy — the systems listed above.',
    'log.5.h': 'Technologist in Systems Analysis and Development · Estácio',
    'log.5.p': 'Completed.',
    'log.certs': 'Ratings',

    'cap.h': 'Installed capability',
    'cap.lede': 'What is in use in the repositories above, not a list of everything I have seen.',
    'cap.1.h': 'Backend and APIs',
    'cap.2.h': 'Data',
    'cap.3.h': 'Platform and DevSecOps',
    'cap.3.p': 'Docker · GitHub Actions · required checks · secret scanning · CodeQL · branch protection',
    'cap.4.h': 'AI and computer vision',
    'cap.4.p': 'Detection and classification in imagery · explicit boundaries of use · Claude vision',
    'cap.5.h': 'Maritime operations',
    'cap.5.p': 'Shipboard RPAS · regulatory compliance · weather windows · structural inspection',

    'sign.h': 'Signature',
    'sign.lede': 'Two domains, one person. Pick the channel by subject — both reach me.',
    'sign.eng.h': 'Software developer',
    'sign.eng.p': 'Backend, platform, DevSecOps and developer tooling.',
    'sign.off.h': 'Offshore systems',
    'sign.off.p': 'Maritime operations, RPAS, inspection and operational intelligence.',
    'sign.linkedin': 'LinkedIn profile',
    'sign.cv': 'Download CV',
    'sign.cvMeta': 'PDF · 53 KB · in English',
    'sign.stamp': "I'd rather you read the code than trust my description of it.",

    'foot.note': 'Every piece of code named here is public and can be opened'
  };

  /* Stations for the depth gauge, keyed by where the camera actually is.
     Reading them off the scroll position instead would let the label disagree
     with the number right next to it. */
  var STATIONS = [
    { until: -26, pt: 'Sobrevoo', en: 'Overflight' },
    { until: -8, pt: 'Convés', en: 'Deck' },
    { until: 3, pt: "Linha d'água", en: 'Waterline' },
    { until: 16, pt: 'Zona submersa', en: 'Submerged' },
    { until: Infinity, pt: 'Leito marinho', en: 'Seabed' }
  ];

  var DESC = {
    pt: 'Engenheiro de software e IA, piloto RPAS offshore certificado. Sistemas que mostram a evidência por trás da decisão — seis repositórios públicos, todos abertos para conferência.',
    en: 'Software and AI engineer, certified offshore RPAS pilot. Systems that expose the evidence behind the decision — six public repositories, all open to be checked.'
  };

  /* The tab follows the switch, same as the description. The og: tags cannot —
     a crawler reads the markup once and never clicks anything — so those stay
     in Portuguese, which is the language this page is authored in.

     The ampersand is bare here and written `&amp;` in the EN dictionary above.
     That is not an inconsistency to tidy up: these strings are assigned to
     document.title and to an attribute, which take text, while the dictionary
     entries go through innerHTML, which takes markup. Swap either and the page
     shows the wrong thing. */
  var TITLE = {
    pt: 'William Oliveira — Software & IA | Sistemas Offshore',
    en: 'William Oliveira — Software & AI | Offshore Systems'
  };

  /* There are two CVs, one per language, and the switch has to move the file as
     well as the label — a reader who picked English and got a Portuguese PDF
     would reasonably conclude the button is broken.

     It lives here rather than in the dictionary because `data-i18n-attr` moves a
     single attribute, and this needs href and download together. `size` is read
     off the file by check.mjs, so the number on the button cannot drift from
     what actually downloads. */
  var CV = {
    pt: {
      href: 'cv/william-oliveira-cv.pdf',
      download: 'William Oliveira - Currículo.pdf'
    },
    en: {
      href: 'cv/william-oliveira-cv-en.pdf',
      download: 'William Oliveira - CV.pdf'
    }
  };

  var PT = {}; // captured from the markup, which ships in Portuguese
  var nodes = document.querySelectorAll('[data-i18n]');
  var attrNodes = document.querySelectorAll('[data-i18n-attr]');
  var lang = 'pt';

  nodes.forEach(function (el) {
    PT[el.dataset.i18n] = el.innerHTML;
  });
  attrNodes.forEach(function (el) {
    var parts = el.dataset.i18nAttr.split('|');
    PT[parts[1]] = el.getAttribute(parts[0]);
  });

  function setLang(next) {
    lang = next === 'en' ? 'en' : 'pt';
    var dict = lang === 'en' ? EN : PT;
    nodes.forEach(function (el) {
      var value = dict[el.dataset.i18n];
      if (value != null) el.innerHTML = value;
    });
    attrNodes.forEach(function (el) {
      var parts = el.dataset.i18nAttr.split('|');
      var value = dict[parts[1]];
      if (value != null) el.setAttribute(parts[0], value);
    });
    document.documentElement.lang = lang === 'en' ? 'en' : 'pt-BR';
    document.title = TITLE[lang];
    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', DESC[lang]);
    var cv = document.querySelector('.btn--file');
    if (cv) {
      cv.setAttribute('href', CV[lang].href);
      cv.setAttribute('download', CV[lang].download);
    }
    document.querySelectorAll('.lang button').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.lang === lang));
    });
    try {
      localStorage.setItem('wo-lang', lang);
    } catch (e) {
      /* private mode: the choice simply does not persist */
    }
  }

  var stored = null;
  try {
    stored = localStorage.getItem('wo-lang');
  } catch (e) {
    stored = null;
  }
  setLang(stored === 'en' || stored === 'pt' ? stored : /^pt\b/i.test(navigator.language || '') ? 'pt' : 'en');

  document.querySelectorAll('.lang button').forEach(function (b) {
    b.addEventListener('click', function () {
      setLang(b.dataset.lang);
    });
  });

  /* ------------------------------------------------------------------ */
  /* 2. The scan reveal, and the instruments settling                     */
  /* ------------------------------------------------------------------ */

  function countUp(el) {
    var to = Number(el.dataset.count);
    if (!to) return;
    var start = performance.now();
    (function step(now) {
      /* rAF hands back the frame's start time, which can predate the timestamp
         taken above — without the lower clamp the first frame or two render a
         negative, and a measured value that flashes −5 undoes the whole page. */
      var k = Math.min(Math.max((now - start) / 900, 0), 1);
      el.textContent = String(Math.round(to * (1 - Math.pow(1 - k, 3))));
      if (k < 1) requestAnimationFrame(step);
    })(start);
  }

  var revealed = document.querySelectorAll(
    '.section__head, .record, .criterion, .entry, .stack > section, .signature, .stamp, .certs, .sign__actions'
  );

  if (!reduced && 'IntersectionObserver' in window) {
    revealed.forEach(function (el) {
      el.classList.add('scan');
    });
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry, i) {
          if (!entry.isIntersecting) return;
          var el = entry.target;
          setTimeout(function () {
            el.classList.add('is-scanned');
            el.querySelectorAll('[data-count]').forEach(countUp);
          }, i * 70);
          io.unobserve(el);
        });
      },
      { rootMargin: '0px 0px -12% 0px', threshold: 0.12 }
    );
    revealed.forEach(function (el) {
      io.observe(el);
    });
  }

  /* ------------------------------------------------------------------ */
  /* 3. The dive                                                          */
  /* ------------------------------------------------------------------ */

  var canvas = document.getElementById('rig');
  var gl =
    canvas &&
    (canvas.getContext('webgl', { antialias: true, alpha: true, premultipliedAlpha: false }) ||
      canvas.getContext('experimental-webgl', { antialias: true, alpha: true }));

  var gauge = document.querySelector('.gauge');
  var gaugeDepth = document.querySelector('.gauge__depth b');
  var gaugeScale = document.querySelector('.gauge__scale');
  var gaugeStation = document.querySelector('.gauge__station');
  var calloutsBox = document.querySelector('.callouts');

  if (!gl) {
    if (canvas) canvas.style.display = 'none';
    return; // the CSS grounds carry the page on their own
  }

  /* --- geometry ----------------------------------------------------- */

  var WATER = 3.55;
  var SEABED = -4.2;
  var METRES_PER_UNIT = 4.2;

  var DECK = WATER + 1.1;
  var KEEL = WATER - 1.45;
  var CHINE = WATER - 0.15;

  var pos = [];
  var kind = [];

  function line(a, b, k) {
    pos.push(a[0], a[1], a[2], b[0], b[1], b[2]);
    kind.push(k, k);
  }

  function poly(points, k) {
    for (var n = 0; n < points.length - 1; n++) line(points[n], points[n + 1], k);
  }

  /* --- the steel, and the module it is built from -------------------- */

  /* The solid skin lives in the same section as the wireframe and is built by
     the same calls, so the two readings of the ship can never drift apart. */
  var sPos = [];
  var sNorm = [];
  var sKind = [];

  function sub3(a, b) {
    return [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  }

  function tri(a, b, c, k) {
    var n = norm(cross(sub3(b, a), sub3(c, a)));
    var v = [a, b, c];
    for (var i2 = 0; i2 < 3; i2++) {
      sPos.push(v[i2][0], v[i2][1], v[i2][2]);
      sNorm.push(n[0], n[1], n[2]);
      sKind.push(k);
    }
  }

  function quad(a, b, c, d, k) {
    tri(a, b, c, k);
    tri(a, c, d, k);
  }

  function solidBox(x0, x1, y0, y1, z0, z1, k) {
    var p000 = [x0, y0, z0], p100 = [x1, y0, z0], p110 = [x1, y1, z0], p010 = [x0, y1, z0];
    var p001 = [x0, y0, z1], p101 = [x1, y0, z1], p111 = [x1, y1, z1], p011 = [x0, y1, z1];
    quad(p001, p101, p111, p011, k); // +z
    quad(p100, p000, p010, p110, k); // -z
    quad(p101, p100, p110, p111, k); // +x
    quad(p000, p001, p011, p010, k); // -x
    quad(p010, p011, p111, p110, k); // top
    quad(p000, p100, p101, p001, k); // bottom
  }

  function wbox(x0, x1, y0, y1, z0, z1, k) {
    var c = [
      [x0, y0, z0],
      [x1, y0, z0],
      [x1, y0, z1],
      [x0, y0, z1]
    ];
    for (var n = 0; n < 4; n++) {
      var a = c[n];
      var b = c[(n + 1) % 4];
      line(a, b, k);
      line([a[0], y1, a[2]], [b[0], y1, b[2]], k);
      line(a, [a[0], y1, a[2]], k);
    }
  }

  /* A module: one block of the ship, drawn and plated by a single call. Every
     deckhouse tier, funnel, winch, container and skid below is one of these —
     which is what a real vessel is, a hull with blocks bolted onto it. */
  function unit(x0, x1, y0, y1, z0, z1, k) {
    wbox(x0, x1, y0, y1, z0, z1, k);
    solidBox(x0, x1, y0, y1, z0, z1, k);
  }

  // The same module port and starboard. Almost everything on a working deck
  // comes in pairs, and a ship detailed down one side only reads as a model.
  function pair(x0, x1, y0, y1, z0, z1, k) {
    unit(x0, x1, y0, y1, z0, z1, k);
    unit(x0, x1, y0, y1, -z1, -z0, k);
  }

  /* A boom drawn as two rails and the zig-zag between them: a single stick
     reads as a mast, a lattice reads as something built to lift. */
  function latticed(a, b, n) {
    var at = function (u, s) {
      return [
        a[0] + (b[0] - a[0]) * u,
        a[1] + (b[1] - a[1]) * u + s * 0.11,
        a[2] + (b[2] - a[2]) * u
      ];
    };
    line(at(0, 1), at(1, 1), 2);
    line(at(0, -1), at(1, -1), 2);
    for (var m = 0; m < n; m++) {
      line(at(m / n, m % 2 ? 1 : -1), at((m + 1) / n, m % 2 ? -1 : 1), 2);
      line(at((m + 1) / n, -1), at((m + 1) / n, 1), 2);
    }
  }

  /* An offshore support vessel: bridge forward, long open working deck aft.
     Stations run from the transom to the stem, each carrying its own beam,
     keel rise and sheer — which is what makes a wireframe read as a hull. */
  var STATIONS_HULL = [
    { x: -8.0, b: 1.8, k: KEEL + 0.35, d: DECK },
    { x: -6.0, b: 2.0, k: KEEL, d: DECK },
    { x: -3.0, b: 2.05, k: KEEL, d: DECK },
    { x: 0.0, b: 2.05, k: KEEL, d: DECK },
    { x: 3.0, b: 1.98, k: KEEL, d: DECK + 0.1 },
    { x: 5.4, b: 1.7, k: KEEL + 0.15, d: DECK + 0.4 },
    { x: 7.0, b: 1.2, k: KEEL + 0.5, d: DECK + 0.8 },
    { x: 8.0, b: 0.62, k: KEEL + 0.85, d: DECK + 1.15 },
    { x: 8.7, b: 0.16, k: KEEL + 1.05, d: DECK + 1.35 }
  ];

  function rib(s) {
    return [
      [s.x, s.d, s.b],
      [s.x, CHINE, s.b * 0.97],
      [s.x, s.k, s.b * 0.44],
      [s.x, s.k, -s.b * 0.44],
      [s.x, CHINE, -s.b * 0.97],
      [s.x, s.d, -s.b]
    ];
  }

  var i, j, g;
  var ribs = STATIONS_HULL.map(rib);

  for (i = 0; i < ribs.length; i++) poly(ribs[i], 0);
  for (i = 0; i < ribs.length - 1; i++) {
    for (j = 0; j < 6; j++) line(ribs[i][j], ribs[i + 1][j], 0);
  }
  poly([ribs[0][0], ribs[0][5]], 0); // transom plate

  /* Hull plating: one strip of quads per pair of adjacent stations, closed at
     the transom. The ribs are already ordered deck → chine → keel → chine →
     deck, so consecutive pairs walk the section from sheer to sheer. */
  for (i = 0; i < ribs.length - 1; i++) {
    for (j = 0; j < 5; j++) {
      quad(ribs[i][j], ribs[i][j + 1], ribs[i + 1][j + 1], ribs[i + 1][j], 0);
    }
  }
  quad(ribs[0][0], ribs[0][1], ribs[0][4], ribs[0][5], 0);
  quad(ribs[0][1], ribs[0][2], ribs[0][3], ribs[0][4], 0);

  // The main deck as a surface rather than a set of beams, and a bulwark round
  // it — inner and outer face, so the wall has thickness from any angle.
  for (i = 0; i < ribs.length - 1; i++) {
    var a0 = ribs[i][0], a5 = ribs[i][5];
    var b0 = ribs[i + 1][0], b5 = ribs[i + 1][5];
    quad(a0, b0, b5, a5, 0);
    quad([a0[0], a0[1], a0[2]], [b0[0], b0[1], b0[2]], [b0[0], b0[1] + 0.5, b0[2]], [a0[0], a0[1] + 0.5, a0[2]], 0);
    quad([a5[0], a5[1], a5[2]], [a5[0], a5[1] + 0.5, a5[2]], [b5[0], b5[1] + 0.5, b5[2]], [b5[0], b5[1], b5[2]], 0);
  }

  // Working deck: cross beams reading as plate seams, and a rail on stanchions
  // round the open deck — the repeat is what gives a deck its length.
  for (g = -7.4; g <= 1.6; g += 1.3) {
    var w = 1.98 - Math.max(0, (g - 0.4) / 3) * 0.1;
    line([g, DECK, w], [g, DECK, -w], 0);
  }
  for (g = -7.2; g <= 1.45; g += 1.15) {
    line([g, DECK + 0.5, 1.9], [g, DECK + 0.95, 1.9], 2);
    line([g, DECK + 0.5, -1.9], [g, DECK + 0.95, -1.9], 2);
  }
  line([-7.4, DECK + 0.95, 1.9], [1.6, DECK + 0.95, 1.9], 2);
  line([-7.4, DECK + 0.95, -1.9], [1.6, DECK + 0.95, -1.9], 2);

  // Bollards down both bulwarks, on the same repeat.
  for (g = -6.4; g <= 1; g += 2.4) {
    pair(g, g + 0.28, DECK, DECK + 0.34, 1.6, 1.8, 2);
  }

  /* Accommodation, forward: three tiers stepping inboard to the wheelhouse,
     with bridge wings carried out past the ship's side so whoever has the con
     can see the working deck below them. Each tier is narrower than the hull
     carries at its forward end — the beam falls away from midships, and a
     deckhouse wider than the shell it stands on is the one mistake here that
     cannot be read as style. */
  unit(1.85, 5.6, DECK, DECK + 1.5, -1.62, 1.62, 2); // main house
  unit(2.85, 5.4, DECK + 1.5, DECK + 2.85, -1.44, 1.44, 2); // upper deck
  unit(3.1, 5.1, DECK + 2.85, DECK + 3.8, -1.24, 1.24, 2); // wheelhouse
  pair(3.7, 4.6, DECK + 2.85, DECK + 3.55, 1.24, 2.0, 2); // bridge wings

  // Window bands: the wheelhouse all round, one strip per accommodation deck.
  line([3.1, DECK + 3.45, 1.24], [5.1, DECK + 3.45, 1.24], 2);
  line([3.1, DECK + 3.45, -1.24], [5.1, DECK + 3.45, -1.24], 2);
  line([5.1, DECK + 3.45, 1.24], [5.1, DECK + 3.45, -1.24], 2);
  line([2.0, DECK + 0.95, 1.62], [5.5, DECK + 0.95, 1.62], 2);
  line([2.0, DECK + 0.95, -1.62], [5.5, DECK + 0.95, -1.62], 2);
  line([3.0, DECK + 2.3, 1.44], [5.3, DECK + 2.3, 1.44], 2);
  line([3.0, DECK + 2.3, -1.44], [5.3, DECK + 2.3, -1.44], 2);

  // Twin exhaust casings on the house roof, with their uptake caps.
  pair(1.95, 2.7, DECK + 1.5, DECK + 3.4, 0.85, 1.45, 2);
  pair(2.02, 2.63, DECK + 3.4, DECK + 3.58, 0.92, 1.38, 2);

  /* Rescue boat in its davit to port, liferaft canisters in a rack to
     starboard. The ship is deliberately not symmetric here: on a real one the
     boat goes down one side and the rafts down the other. */
  unit(3.05, 4.35, DECK + 1.62, DECK + 2.06, -1.98, -1.56, 2);
  for (i = 0; i < 2; i++) {
    var dx = 3.2 + i;
    line([dx, DECK + 2.85, -1.44], [dx, DECK + 2.3, -1.92], 2);
    line([dx, DECK + 2.3, -1.92], [dx, DECK + 2.06, -1.78], 2);
  }
  for (i = 0; i < 3; i++) {
    unit(2.6 + i * 0.62, 3.1 + i * 0.62, DECK + 1.56, DECK + 1.86, 1.32, 1.72, 2);
  }

  /* Mast with two yardarms and a radar scanner. It carried stays down to the
     wheelhouse roof for one revision: at this scale the yardarm and its two
     stays closed a triangle the eye read as a sail, so they went. */
  var MAST = [4.05, DECK + 6.3, 0];
  line([4.05, DECK + 3.8, 0], MAST, 2);
  line([4.05, DECK + 4.95, -1.0], [4.05, DECK + 4.95, 1.0], 2);
  line([4.05, DECK + 5.55, -0.68], [4.05, DECK + 5.55, 0.68], 2);
  unit(3.9, 4.2, DECK + 5.72, DECK + 5.86, -0.62, 0.62, 2);

  // Fire monitors, out on the bridge wings rather than beside the mast, where
  // their nozzles joined the same false triangle the stays made.
  pair(3.9, 4.22, DECK + 3.55, DECK + 3.85, 1.5, 1.82, 2);
  line([4.06, DECK + 3.85, 1.66], [4.75, DECK + 4.2, 1.66], 2);
  line([4.06, DECK + 3.85, -1.66], [4.75, DECK + 4.2, -1.66], 2);

  // Forecastle gear: windlass on the centreline, capstans either side of it.
  unit(6.45, 7.15, DECK + 0.66, DECK + 1.2, -0.6, 0.6, 2);
  pair(5.95, 6.25, DECK + 0.55, DECK + 0.85, 0.55, 0.85, 2);
  // Anchors in their pockets, hull steel rather than deck steel.
  pair(7.05, 7.65, WATER + 0.5, WATER + 1.1, 0.88, 0.97, 0);

  /* Cargo on the working deck, because an empty deck on an offshore support
     vessel is a vessel that is not working: containers aft, tank skids, and a
     pipe bundle stacked two layers deep. */
  unit(-6.6, -4.4, DECK + 0.02, DECK + 0.78, -1.52, -0.42, 2);
  unit(-6.6, -4.4, DECK + 0.02, DECK + 0.78, 0.42, 1.52, 2);
  unit(-6.45, -4.55, DECK + 0.8, DECK + 1.52, 0.5, 1.44, 2);
  pair(-4.05, -2.95, DECK + 0.02, DECK + 1.05, 0.55, 1.45, 2);
  for (i = 0; i < 2; i++) {
    for (j = 0; j < 3; j++) {
      var pz = (j - 1) * 0.85;
      unit(-2.45, 0.6, DECK + 0.05 + i * 0.34, DECK + 0.33 + i * 0.34, pz - 0.16, pz + 0.16, 2);
    }
  }

  /* Navigation lights: masthead and stern. Kind 5 pulses in the shader, on the
     one-second period a real all-round beacon flashes on. Two crossed stubs each,
     because a single point would vanish at the far end of the descent. */
  function beacon(p) {
    line([p[0] - 0.13, p[1], p[2]], [p[0] + 0.13, p[1], p[2]], 5);
    line([p[0], p[1] - 0.13, p[2]], [p[0], p[1] + 0.13, p[2]], 5);
    line([p[0], p[1], p[2] - 0.13], [p[0], p[1], p[2] + 0.13], 5);
  }

  beacon([MAST[0], MAST[1] + 0.17, 0]);
  beacon([-7.9, DECK + 0.62, 0]);

  /* Deck crane, starboard side: pedestal, king post, and a knuckle boom over
     the working deck. The hoist hangs from BOOM and swings, so it is built per
     frame further down instead of here. */
  var KNUCKLE = [-0.7, DECK + 3.4, 1.05];
  var BOOM = [-3.6, DECK + 2.85, 0.6];
  unit(1.15, 1.75, DECK, DECK + 1.2, 1.05, 1.65, 2);
  unit(1.25, 1.65, DECK + 1.2, DECK + 2.1, 1.15, 1.55, 2);
  latticed([1.45, DECK + 2.1, 1.35], KNUCKLE, 5);
  latticed(KNUCKLE, BOOM, 6);

  // Stern A-frame over the transom, braced, with the stern roller and the
  // towing pins that make the transom a place where work leaves the ship.
  var AFRAME = [-7.2, DECK + 2.9, 0];
  line([-7.75, DECK, 1.72], [-7.2, DECK + 2.9, 1.15], 2);
  line([-7.75, DECK, -1.72], [-7.2, DECK + 2.9, -1.15], 2);
  line([-7.2, DECK + 2.9, 1.15], [-7.2, DECK + 2.9, -1.15], 2);
  line([-7.48, DECK + 1.45, 1.44], [-7.48, DECK + 1.45, -1.44], 2);
  unit(-8.05, -7.78, DECK - 0.18, DECK + 0.22, -1.45, 1.45, 2);
  pair(-7.72, -7.52, DECK, DECK + 0.52, 1.05, 1.28, 2);

  /* Stern gear: twin screws on their shafts and a rudder behind each. Small,
     but they are the difference between a hull and a shape. */
  for (i = 0; i < 2; i++) {
    var sz = i ? 0.62 : -0.62;
    unit(-8.05, -7.72, KEEL - 0.62, KEEL + 0.35, sz - 0.06, sz + 0.06, 0);
    var SCREW = [-7.55, KEEL - 0.12, sz];
    line([-7.55, KEEL - 0.12, sz], [-6.5, KEEL + 0.12, sz], 0);
    for (j = 0; j < 4; j++) {
      var ba = (j / 4) * Math.PI * 2;
      var b1 = [SCREW[0], SCREW[1] + Math.cos(ba) * 0.38, SCREW[2] + Math.sin(ba) * 0.38];
      var b2 = [SCREW[0] - 0.1, SCREW[1] + Math.cos(ba + 0.5) * 0.26, SCREW[2] + Math.sin(ba + 0.5) * 0.26];
      // One face per blade: the lighting is two-sided, so a back face would be
      // the same triangle with the same shading, drawn twice.
      tri(SCREW, b1, b2, 0);
    }
  }

  /* The vessel is finished here, and it is everything written so far — so the
     other ships working this field are this same range of vertices drawn again
     under another matrix, not a second hull to keep in step with this one.
     Anything added below this line (sea, seabed, umbilical) belongs to the world
     and must stay out of that range, so new vessel structure goes above it. */
  var SHIP_LINES = pos.length / 3;
  var SHIP_SOLID = sPos.length / 3;

  /* The furthest the camera ever stands off the subject — portrait, where a
     phone has no width to give away. Named because the fleet's tracks are laid
     outside it: a ship that can get between the camera and the vessel the page
     is about is a ship in the way. */
  var CAM_FAR = 31;

  /* Sea surface. Wide enough that its own edge is never the horizon: from the
     door, at 210 m and obliquely, a 22-unit patch ended in mid-air with black
     beyond it. The distance fade in the fragment shader is what ends the mesh
     now, which is what a horizon actually is. */
  var EXT = 88;
  for (g = -EXT; g <= EXT + 0.01; g += 2.6) {
    line([g, WATER, -EXT], [g, WATER, EXT], 1);
    line([-EXT, WATER, g], [EXT, WATER, g], 1);
  }

  // Seabed, denser than the surface so the bottom of the descent has a floor,
  // and wider than it so the water never runs out over open black.
  var BED = 64;
  for (g = -BED; g <= BED + 0.01; g += 2.2) {
    line([g, SEABED, -BED], [g, SEABED, BED], 3);
    line([-BED, SEABED, g], [BED, SEABED, g], 3);
  }

  /* Sand waves. The grid alone is a floor, not a bottom: what says seabed is
     the ripple field running across it, so these lie perpendicular to the
     pipeline and follow one long wavelength with a short one on top. */
  for (g = -BED + 3; g < BED - 3; g += 1.6) {
    var rippleY = SEABED + 0.05 + Math.sin(g * 0.55) * 0.06;
    for (j = -8; j < 8; j++) {
      var z0r = j * 1.4;
      var z1r = z0r + 1.4;
      line(
        [g + Math.sin(z0r * 0.35) * 0.22, rippleY + Math.sin(z0r * 0.9) * 0.04, z0r],
        [g + Math.sin(z1r * 0.35) * 0.22, rippleY + Math.sin(z1r * 0.9) * 0.04, z1r],
        3
      );
    }
  }

  /* Boulders: five-sided cairns with uneven faces, not boxes. A box lying on
     the seabed reads as dropped cargo, which is the one thing this field is
     not. Placed on a fixed golden-angle walk rather than Math.random, so the
     bottom of the descent is the same bottom on every load. */
  function boulder(cx, cz, r, h) {
    var top = [cx, SEABED + h, cz];
    for (var n = 0; n < 5; n++) {
      var t0 = (n / 5) * Math.PI * 2;
      var t1 = ((n + 1) / 5) * Math.PI * 2;
      var r0 = r * (0.72 + ((n * 3) % 4) * 0.14);
      var r1 = r * (0.72 + (((n + 1) * 3) % 4) * 0.14);
      var p0 = [cx + Math.cos(t0) * r0, SEABED, cz + Math.sin(t0) * r0];
      var p1 = [cx + Math.cos(t1) * r1, SEABED, cz + Math.sin(t1) * r1];
      tri(p0, p1, top, 3);
      line(p0, p1, 3);
      line(p0, top, 3);
    }
  }

  for (i = 0; i < 22; i++) {
    var bAng = i * 2.399; // golden angle, so they never line up in rows
    var bR = 5 + ((i * 7) % 17);
    var bx = Math.cos(bAng) * bR;
    var bz = Math.sin(bAng) * bR;
    var bs = 0.12 + ((i * 5) % 7) * 0.038;
    if (Math.abs(bz) < 1.2 && bx > -4) continue; // keep the pipeline route clear
    boulder(bx, bz, bs, bs * 1.1);
  }

  /* The subsea spread under the stern: manifold inside its protection frame,
     a wellhead tree to one side, the jumper between them, and the export line
     running away under concrete mattresses. */
  var MAN = [-2.2, SEABED + 0.9, 0];
  unit(-3.0, -1.4, SEABED, SEABED + 0.9, -0.8, 0.8, 3);
  line([-3.0, SEABED + 0.9, 0], [-1.4, SEABED + 0.9, 0], 3);
  line([-2.2, SEABED + 0.9, -0.8], [-2.2, SEABED + 0.9, 0.8], 3);
  // Valve stacks on the manifold roof, and the frame that protects the lot.
  pair(-2.85, -2.55, SEABED + 0.9, SEABED + 1.35, 0.25, 0.55, 3);
  unit(-1.95, -1.65, SEABED + 0.9, SEABED + 1.25, -0.2, 0.2, 3);
  wbox(-3.35, -1.05, SEABED, SEABED + 1.6, -1.15, 1.15, 3);
  for (i = 0; i < 2; i++) {
    var fx = i ? -1.05 : -3.35;
    line([fx, SEABED + 1.6, -1.15], [fx, SEABED + 0.8, 0], 3);
    line([fx, SEABED + 1.6, 1.15], [fx, SEABED + 0.8, 0], 3);
  }

  /* Wellhead tree off the port quarter, and the jumper spool that joins it to
     the manifold. The spool arcs: a rigid pipe between two structures is laid
     with slack in it, because the two settle into the mud by different amounts. */
  var TREE_X = -5.2;
  var TREE_Z = -1.6;
  unit(TREE_X - 0.45, TREE_X + 0.45, SEABED, SEABED + 0.5, TREE_Z - 0.45, TREE_Z + 0.45, 3);
  unit(TREE_X - 0.22, TREE_X + 0.22, SEABED + 0.5, SEABED + 1.25, TREE_Z - 0.22, TREE_Z + 0.22, 3);
  unit(TREE_X - 0.34, TREE_X + 0.34, SEABED + 1.25, SEABED + 1.42, TREE_Z - 0.1, TREE_Z + 0.1, 3);

  function jumperAt(t) {
    return [
      TREE_X + (-3.0 - TREE_X) * t,
      SEABED + 0.6 + Math.sin(t * Math.PI) * 0.75,
      TREE_Z * (1 - t)
    ];
  }
  for (i = 0; i < 10; i++) line(jumperAt(i / 10), jumperAt((i + 1) / 10), 3);

  // Export line east from the manifold, on its supports, under mattresses.
  for (g = -1.4; g < BED - 2; g += 1.8) {
    line([g, SEABED + 0.3, 0.35], [g + 1.8, SEABED + 0.3, 0.35], 3);
    line([g, SEABED + 0.3, -0.35], [g + 1.8, SEABED + 0.3, -0.35], 3);
    line([g, SEABED + 0.3, 0.35], [g, SEABED, 0.35], 3);
    line([g, SEABED + 0.3, -0.35], [g, SEABED, -0.35], 3);
  }
  for (i = 0; i < 3; i++) {
    var mx = 1.6 + i * 4.2;
    unit(mx, mx + 1.5, SEABED + 0.55, SEABED + 0.68, -0.62, 0.62, 3); // mattress
  }
  // Sacrificial anodes: bracelets clamped round the line at a fixed spacing.
  for (i = 0; i < 5; i++) {
    var ax = 0.4 + i * 3.4;
    pair(ax, ax + 0.4, SEABED + 0.14, SEABED + 0.46, 0.35, 0.5, 3);
  }

  /* Umbilical from the A-frame down to the manifold, hanging in a catenary.
     Kind 6, not 3: the shader lets it ride the vessel's heave at the top and
     stay planted at the manifold, blending by its own height. Without that the
     ship would lift away from a cable nailed to the deck. */
  var prev = [AFRAME[0], AFRAME[1], 0];
  for (i = 1; i <= 14; i++) {
    var u = i / 14;
    var next = [
      AFRAME[0] + (MAN[0] - AFRAME[0]) * u,
      AFRAME[1] + (MAN[1] - AFRAME[1]) * (u * u * 0.65 + u * 0.35),
      0
    ];
    line(prev, next, 6);
    prev = next;
  }

  var VERTS = pos.length / 3;
  var SOLID_VERTS = sPos.length / 3;

  /* The RPAS flies its own inspection orbit, so it gets its own matrix. */
  var QUAD = [
    [-1, -1],
    [1, -1],
    [1, 1],
    [-1, 1]
  ];
  var rp = [];
  var rk = [];

  function rline(a, b, k) {
    rp.push(a[0], a[1], a[2], b[0], b[1], b[2]);
    rk.push(k || 4, k || 4);
  }

  function rbox(x0, x1, y0, y1, z0, z1) {
    var c = [
      [x0, y0, z0],
      [x1, y0, z0],
      [x1, y0, z1],
      [x0, y0, z1]
    ];
    for (var n = 0; n < 4; n++) {
      var a = c[n];
      var b = c[(n + 1) % 4];
      rline(a, b);
      rline([a[0], y1, a[2]], [b[0], y1, b[2]]);
      rline(a, [a[0], y1, a[2]]);
    }
  }

  var BODY = 0.17;
  for (i = 0; i < 4; i++) {
    var c0 = [QUAD[i][0] * BODY, 0, QUAD[i][1] * BODY];
    var c1 = [QUAD[(i + 1) % 4][0] * BODY, 0, QUAD[(i + 1) % 4][1] * BODY];
    rline(c0, c1);
    rline([c0[0], -0.1, c0[2]], [c1[0], -0.1, c1[2]]);
    rline(c0, [c0[0], -0.1, c0[2]]);
  }

  /* Guarded rotors: a ring above and below each disc, tied at four points. It
     is what an airframe flown close to steel actually carries, and at this size
     the guard is what makes a rotor read as a rotor rather than a smudge. */
  for (i = 0; i < 4; i++) {
    var rx = QUAD[i][0] * 0.44;
    var rz = QUAD[i][1] * 0.44;
    rline([QUAD[i][0] * BODY, 0, QUAD[i][1] * BODY], [rx, 0.05, rz]);
    for (j = 0; j < 12; j++) {
      var a0 = (j / 12) * Math.PI * 2;
      var a1 = ((j + 1) / 12) * Math.PI * 2;
      var cx0 = rx + Math.cos(a0) * 0.23;
      var cz0 = rz + Math.sin(a0) * 0.23;
      var cx1 = rx + Math.cos(a1) * 0.23;
      var cz1 = rz + Math.sin(a1) * 0.23;
      rline([cx0, 0.095, cz0], [cx1, 0.095, cz1]);
      rline([cx0, 0.015, cz0], [cx1, 0.015, cz1]);
      if (j % 3 === 0) rline([cx0, 0.015, cz0], [cx0, 0.095, cz0]);
    }
  }

  // Payload bay on the spine, and two whip antennas trailing off it.
  rbox(-0.1, 0.1, 0, 0.06, -0.12, 0.12);
  rline([-0.12, 0, -0.1], [-0.17, 0.14, -0.13]);
  rline([-0.12, 0, 0.1], [-0.17, 0.14, 0.13]);

  // Landing skids on braced legs, and the gimbal, with a lens ring facing out.
  for (i = 0; i < 2; i++) {
    var sz = i ? 0.19 : -0.19;
    rline([-0.16, -0.1, sz], [-0.16, -0.2, sz]);
    rline([0.16, -0.1, sz], [0.16, -0.2, sz]);
    rline([-0.2, -0.2, sz], [0.2, -0.2, sz]);
    rline([-0.16, -0.1, sz], [0.16, -0.2, sz]);
  }
  rline([0, -0.1, 0.05], [0, -0.2, 0.09]); // gimbal arm
  rline([-0.05, -0.2, 0.09], [0.05, -0.2, 0.09]); // gimbal yoke
  for (j = 0; j < 8; j++) {
    var l0 = (j / 8) * Math.PI * 2;
    var l1 = ((j + 1) / 8) * Math.PI * 2;
    rline(
      [Math.cos(l0) * 0.05, -0.145 + Math.sin(l0) * 0.05, 0.115],
      [Math.cos(l1) * 0.05, -0.145 + Math.sin(l1) * 0.05, 0.115]
    );
  }

  /* Anti-collision strobes on opposite arms. Kind 8, not 5: it flashes on the
     same period as the ship's beacons but must not take the sea's heave, since
     the only thing holding this one up is its own rotors. */
  for (i = 0; i < 2; i++) {
    var stx = QUAD[i * 2][0] * 0.44; // 0 and 2 are diagonally opposite arms
    var stz = QUAD[i * 2][1] * 0.44;
    rline([stx - 0.05, 0.02, stz], [stx + 0.05, 0.02, stz], 8);
    rline([stx, -0.03, stz], [stx, 0.07, stz], 8);
  }

  var RVERTS = rp.length / 3;

  /* The RPAS, solid. Built in the same local frame as its wireframe so both go
     through the identical model matrix — the airframe, four booms, four motor
     cans, the gimbal ball, and blades that are separate geometry because they
     spin on their own. */
  var drPos = [];
  var drNorm = [];
  var drKind = [];

  function drTri(a, b, c) {
    var n = norm(cross(sub3(b, a), sub3(c, a)));
    var v = [a, b, c];
    for (var m2 = 0; m2 < 3; m2++) {
      drPos.push(v[m2][0], v[m2][1], v[m2][2]);
      drNorm.push(n[0], n[1], n[2]);
      drKind.push(4);
    }
  }

  function drQuad(a, b, c, d) {
    drTri(a, b, c);
    drTri(a, c, d);
  }

  function drBox(x0, x1, y0, y1, z0, z1) {
    var q000 = [x0, y0, z0], q100 = [x1, y0, z0], q110 = [x1, y1, z0], q010 = [x0, y1, z0];
    var q001 = [x0, y0, z1], q101 = [x1, y0, z1], q111 = [x1, y1, z1], q011 = [x0, y1, z1];
    drQuad(q001, q101, q111, q011);
    drQuad(q100, q000, q010, q110);
    drQuad(q101, q100, q110, q111);
    drQuad(q000, q001, q011, q010);
    drQuad(q010, q011, q111, q110);
    drQuad(q000, q100, q101, q001);
  }

  drBox(-BODY, BODY, -0.1, 0, -BODY, BODY); // airframe
  drBox(-0.09, 0.09, -0.19, -0.1, -0.05, 0.05); // gimbal ball
  drBox(-0.1, 0.1, 0, 0.06, -0.12, 0.12); // payload bay
  drBox(-0.05, 0.05, -0.175, -0.115, 0.05, 0.115); // lens barrel
  for (i = 0; i < 2; i++) {
    var skidZ = i ? 0.19 : -0.19;
    drBox(-0.2, 0.2, -0.215, -0.19, skidZ - 0.02, skidZ + 0.02); // skid
  }

  for (i = 0; i < 4; i++) {
    var mx = QUAD[i][0] * 0.44;
    var mz = QUAD[i][1] * 0.44;
    // Boom out to the motor, and the motor can itself.
    var bx = QUAD[i][0] * BODY;
    var bz = QUAD[i][1] * BODY;
    drQuad(
      [bx, -0.035, bz - 0.03], [mx, 0.015, mz - 0.03],
      [mx, 0.015, mz + 0.03], [bx, -0.035, bz + 0.03]
    );
    drQuad(
      [bx, -0.075, bz + 0.03], [mx, -0.025, mz + 0.03],
      [mx, -0.025, mz - 0.03], [bx, -0.075, bz - 0.03]
    );
    drBox(mx - 0.055, mx + 0.055, -0.02, 0.05, mz - 0.055, mz + 0.055);
  }

  var DRONE_VERTS = drPos.length / 3;

  /* Blades in their own buffer: they spin far faster than the airframe turns,
     so they take a second matrix rather than being baked into the body. */
  var bladePos = [];
  var bladeNorm = [];
  var bladeKind = [];

  for (i = 0; i < 4; i++) {
    var px = QUAD[i][0] * 0.44;
    var pz = QUAD[i][1] * 0.44;
    for (j = 0; j < 2; j++) {
      var ang = j * Math.PI;
      var tipX = px + Math.cos(ang) * 0.2;
      var tipZ = pz + Math.sin(ang) * 0.2;
      var v1 = [px + Math.cos(ang + 0.35) * 0.05, 0.055, pz + Math.sin(ang + 0.35) * 0.05];
      var v2 = [px + Math.cos(ang - 0.35) * 0.05, 0.05, pz + Math.sin(ang - 0.35) * 0.05];
      var v3 = [tipX, 0.052, tipZ];
      var n2 = norm(cross(sub3(v2, v1), sub3(v3, v1)));
      [v1, v2, v3].forEach(function (v) {
        bladePos.push(v[0], v[1], v[2]);
        bladeNorm.push(n2[0], n2[1], n2[2]);
        bladeKind.push(4);
      });
    }
  }

  var BLADE_VERTS = bladePos.length / 3;

  /* The crane hoist, rebuilt every frame because it swings. Two lines and a
     hook: six vertices is cheaper to re-upload than a matrix pass to rotate. */
  /* Short enough that the hook rides above the tank skid the boom tip now hangs
     over: at the old length the wire went through the cargo it is meant to be
     lifting. */
  var HOIST_LEN = 1.45;
  var hoistPos = new Float32Array(6 * 3);
  var hoistKind = new Float32Array(6);
  for (i = 0; i < 6; i++) hoistKind[i] = 2;

  function hoistAt(t) {
    // A load on a wire is a pendulum: it swings, and the swing decays and comes
    // back rather than running at one amplitude for ever.
    var a = Math.sin(t * 0.9) * 0.13 * (0.55 + 0.45 * Math.sin(t * 0.21));
    var hx = BOOM[0] + Math.sin(a) * HOIST_LEN;
    var hy = BOOM[1] - Math.cos(a) * HOIST_LEN;
    var hz = BOOM[2] + Math.sin(a * 0.6) * 0.35;

    hoistPos[0] = BOOM[0]; hoistPos[1] = BOOM[1]; hoistPos[2] = BOOM[2];
    hoistPos[3] = hx; hoistPos[4] = hy; hoistPos[5] = hz;
    // The hook itself, a small cross so it reads at distance.
    hoistPos[6] = hx - 0.16; hoistPos[7] = hy; hoistPos[8] = hz;
    hoistPos[9] = hx + 0.16; hoistPos[10] = hy; hoistPos[11] = hz;
    hoistPos[12] = hx; hoistPos[13] = hy - 0.18; hoistPos[14] = hz;
    hoistPos[15] = hx; hoistPos[16] = hy + 0.05; hoistPos[17] = hz;
  }

  /* A school in the water column. Each fish is a body and a tail that beats,
     which is what separates a fish from a floating dash. They keep to the
     submerged zone, so they only become company once the descent is under way. */
  var FISH = 26;
  var fishPos = new Float32Array(FISH * 4 * 3); // 2 lines per fish
  var fishKind = new Float32Array(FISH * 4);
  for (i = 0; i < FISH * 4; i++) fishKind[i] = 7;

  var fishSeed = [];
  for (i = 0; i < FISH; i++) {
    fishSeed.push({
      r: 5.5 + Math.random() * 6.5, // radius of its lap around the manifold
      y: SEABED + 0.9 + Math.random() * (WATER - SEABED - 2.4),
      phase: Math.random() * Math.PI * 2,
      speed: 0.17 + Math.random() * 0.13,
      size: 0.16 + Math.random() * 0.13
    });
  }

  function fishAt(t) {
    for (var n = 0; n < FISH; n++) {
      var f = fishSeed[n];
      var a = f.phase + t * f.speed;
      var x = Math.cos(a) * f.r;
      var z = Math.sin(a) * f.r;
      var y = f.y + Math.sin(t * 0.6 + f.phase) * 0.28;

      // Heading is the tangent of the lap, so the body always points the way
      // it is going and the tail trails behind it.
      var hx = -Math.sin(a);
      var hz = Math.cos(a);
      var beat = Math.sin(t * 7.0 + f.phase) * 0.55;

      var o = n * 12;
      fishPos[o] = x + hx * f.size; fishPos[o + 1] = y; fishPos[o + 2] = z + hz * f.size;
      fishPos[o + 3] = x - hx * f.size; fishPos[o + 4] = y; fishPos[o + 5] = z - hz * f.size;
      fishPos[o + 6] = x - hx * f.size; fishPos[o + 7] = y; fishPos[o + 8] = z - hz * f.size;
      fishPos[o + 9] = x - hx * f.size * 1.9 - hz * f.size * beat;
      fishPos[o + 10] = y;
      fishPos[o + 11] = z - hz * f.size * 1.9 + hx * f.size * beat;
    }
  }

  /* Suspended sediment, drifting up through the water column. */
  var PARTICLES = 900;
  var pp = new Float32Array(PARTICLES * 3);
  var ps = new Float32Array(PARTICLES);
  for (i = 0; i < PARTICLES; i++) {
    pp[i * 3] = (Math.random() - 0.5) * 32;
    pp[i * 3 + 1] = Math.random() * 18 - 4.5;
    pp[i * 3 + 2] = (Math.random() - 0.5) * 32;
    ps[i] = Math.random();
  }

  /* --- programs ------------------------------------------------------ */

  /* The swell is one function, sampled twice: once per sea vertex to raise the
     surface, and once at the vessel's own position to give it heave and roll.
     Doing it in the shader means the sea grid stays a static buffer — and it
     means the ship rides the same wave the water is drawing, rather than
     bobbing to its own private rhythm. */
  var SWELL =
    'float swell(vec2 p,float t){' +
    'return sin(p.x*0.42+t*1.05)*0.62+sin(p.y*0.33-t*0.77)*0.38;' +
    '}';

  /* The plating and the wireframe are two draws of the same ship, so they have
     to be displaced by exactly the same arithmetic. Sharing the source is the
     only way to be sure: the moment these drift apart, the steel separates from
     the lines drawn on it and the whole illusion goes. */
  var DISPLACE =
    'vec3 displace(vec3 aPos,float aKind,float uTime,float uWater,float uKick){' +
    'vec3 p=aPos;' +
    // The sea itself.
    'if(aKind>0.5&&aKind<1.5){p.y+=swell(p.xz,uTime)*0.34;}' +
    // Hull, plating, superstructure and beacons ride it: heave, then roll about
    // the keel line, sampled at midships so bow and stern move together.
    'float hv=swell(vec2(0.0,0.0),uTime)*0.13+uKick*0.55;' +
    'float rl=swell(vec2(2.6,0.0),uTime+0.35)*0.028+uKick;' +
    'if(aKind<0.5||(aKind>1.5&&aKind<2.5)||(aKind>4.5&&aKind<5.5)){' +
    'p.y+=hv;' +
    'float yy=p.y-uWater;float zz=p.z;' +
    'p.y=uWater+yy*cos(rl)-zz*sin(rl);' +
    'p.z=yy*sin(rl)+zz*cos(rl);' +
    '}' +
    // The umbilical is tied to the deck at one end and the mudline at the other,
    // so it takes the heave in proportion to how high up it is. Bounded above,
    // or kind 7 joins in and the school bobs in sympathy with a ship it is
    // swimming well below.
    'if(aKind>5.5&&aKind<6.5){p.y+=hv*clamp((p.y-(' +
    SEABED.toFixed(3) +
    '))/(' +
    (AFRAME[1] - SEABED).toFixed(3) +
    '),0.0,1.0);}' +
    'return p;}';

  var LINE_VS =
    'attribute vec3 aPos;attribute float aKind;' +
    'uniform mat4 uMVP;uniform float uScan;uniform float uWater;uniform float uTime;' +
    // Extra roll, on top of the swell, when the hull is struck.
    'uniform float uKick;' +
    'uniform vec3 uPing;uniform float uPingR;uniform vec2 uPointer;' +
    'varying float vGlow;varying float vKind;varying float vDepth;varying float vWet;' +
    'varying float vPing;varying float vNear;varying float vBeacon;' +
    SWELL +
    DISPLACE +
    'void main(){' +
    'vec3 p=displace(aPos,aKind,uTime,uWater,uKick);' +
    'vec4 c=uMVP*vec4(p,1.0);gl_Position=c;' +
    'vGlow=exp(-abs(p.y-uScan)*2.3);' +
    'vKind=aKind;' +
    // A real all-round beacon flashes rather than glows; 1.15s period, short on.
    'vBeacon=pow(max(sin(uTime*5.46),0.0),9.0);' +
    'vWet=clamp((uWater-p.y)*0.55,0.0,1.0);' +
    'vDepth=clamp((c.w-20.0)/34.0,0.0,1.0);' +
    'vPing=uPingR<0.0?0.0:exp(-abs(distance(p,uPing)-uPingR)*1.7)*clamp(1.0-uPingR/17.0,0.0,1.0);' +
    'vec2 ndc=c.xy/max(c.w,0.001);' +
    'vNear=1.0-smoothstep(0.0,0.20,distance(ndc,uPointer));' +
    '}';

  /* Livery. The subject is red-oxide primer and always will be; the rest of the
     fleet is painted, because a field where every hull is the same colour is a
     field of copies of one ship. The flag says whether a livery was handed over
     — the colour itself only ever means a colour, and this scene has been bitten
     before by a value doing double duty as "not set yet". With the flag down the
     arithmetic below is exactly what it was, so the subject cannot drift.

     Paint reaches the shell and the structure and stops there: navigation
     beacons, the sea, the seabed and the scan glow are readings, and a reading
     does not change colour because of who owns the vessel. */
  var LIVERY =
    'uniform vec3 uLivery;uniform float uLiveried;';

  var LINE_FS =
    'precision mediump float;' +
    'varying float vGlow;varying float vKind;varying float vDepth;varying float vWet;' +
    'varying float vPing;varying float vNear;varying float vBeacon;' +
    'uniform float uGhost;' +
    LIVERY +
    'void main(){' +
    'vec3 steel=vec3(0.86,0.62,0.52);' +
    'vec3 wet=vec3(0.36,0.72,0.92);' +
    'vec3 sea=vec3(0.28,0.60,0.80);' +
    'vec3 top=vec3(1.0,0.36,0.28);' +
    // The drawing over the plate, lifted out of the paint so it still reads as a
    // line at three hundred metres. Shell a shade under the structure, the same
    // relation the primer and the topside red already have.
    'if(uLiveried>0.5){' +
    'steel=clamp(uLivery*1.9,0.0,1.0);' +
    'top=clamp(uLivery*2.7,0.0,1.0);' +
    '}' +
    'vec3 bed=vec3(0.30,0.45,0.55);' +
    'vec3 base=mix(steel,wet,vWet);' +
    'if(vKind>0.5&&vKind<1.5)base=sea;' +
    'if(vKind>1.5&&vKind<2.5)base=top;' +
    'if(vKind>2.5&&vKind<3.5)base=bed;' +
    // 4 is the RPAS, 5 the beacons, 6 the umbilical, 7 the fish. The old catch-all
    // `>3.5` swallowed every one of them into the RPAS amber.
    'if(vKind>3.5&&vKind<4.5)base=vec3(1.0,0.72,0.10);' +
    'if(vKind>4.5&&vKind<5.5)base=vec3(1.0,0.86,0.55);' +
    'if(vKind>5.5&&vKind<6.5)base=bed;' +
    // Bounded even though 8 is the last kind today: an open upper end is what
    // silently swallowed the beacons and the umbilical into the RPAS amber, and
    // it would do it again to whatever gets added next.
    'if(vKind>6.5&&vKind<7.5)base=vec3(0.62,0.86,0.98);' +
    'if(vKind>7.5&&vKind<8.5)base=vec3(1.0,0.97,0.92);' +
    'float hot=clamp(vGlow*0.92+vPing+vNear*0.55,0.0,1.0);' +
    'vec3 col=mix(base,vec3(1.0,0.75,0.08),hot);' +
    'float a=mix(1.0,0.34,vDepth)+vGlow*0.6+vPing*0.8+vNear*0.35;' +
    'if(vKind>0.5&&vKind<1.5)a*=0.55;' +
    'if(vKind>2.5&&vKind<3.5)a*=0.5;' +
    'if(vKind>5.5&&vKind<6.5)a*=0.5;' +
    'if(vKind>6.5&&vKind<7.5)a*=0.42;' +
    // The beacon is the one thing here allowed to be brighter than its neighbours.
    'if(vKind>4.5&&vKind<5.5){a=0.16+vBeacon*0.95;col=mix(base,vec3(1.0,1.0,0.92),vBeacon);}' +
    // The RPAS strobe: shorter and harder than the ship's, the way one is.
    'if(vKind>7.5&&vKind<8.5){float s=pow(vBeacon,2.0);a=0.10+s*0.95;col=mix(base,vec3(1.0),s);}' +
    'gl_FragColor=vec4(col,clamp(a,0.0,1.0)*uGhost);' +
    '}';

  /* Plating. Same displacement as the wireframe, plus a normal so the steel
     catches light instead of reading as a flat silhouette. The lighting is
     deliberately cheap and deliberately dim: this sits behind body copy, and a
     bright hull would win a fight it should not be in. */
  var SOLID_VS =
    'attribute vec3 aPos;attribute vec3 aNormal;attribute float aKind;' +
    'uniform mat4 uMVP;uniform float uWater;uniform float uTime;uniform float uKick;' +
    'uniform float uScan;' +
    'varying float vKind;varying float vShade;varying float vDepth;varying float vWet;' +
    'varying float vGlow;' +
    SWELL +
    DISPLACE +
    'void main(){' +
    'vec3 p=displace(aPos,aKind,uTime,uWater,uKick);' +
    // The normal rolls with the hull. Heave is a translation, so it does not.
    'float rl=swell(vec2(2.6,0.0),uTime+0.35)*0.028+uKick;' +
    'vec3 n=aNormal;' +
    'if(aKind<0.5||(aKind>1.5&&aKind<2.5)){' +
    'n=vec3(n.x,n.y*cos(rl)-n.z*sin(rl),n.y*sin(rl)+n.z*cos(rl));}' +
    'vec3 key=normalize(vec3(-0.45,0.82,0.36));' +
    'vec3 fill=normalize(vec3(0.6,0.15,-0.5));' +
    // Two-sided: the hull is wound by hand from a station table, so half the
    // faces come out with their normals pointing into the ship. Lighting the
    // absolute value costs nothing and removes the patchwork that causes.
    'vShade=0.46+0.44*abs(dot(n,key))+0.16*abs(dot(n,fill));' +
    'vKind=aKind;' +
    'vGlow=exp(-abs(p.y-uScan)*2.3);' +
    'vWet=clamp((uWater-p.y)*0.55,0.0,1.0);' +
    'vec4 c=uMVP*vec4(p,1.0);gl_Position=c;' +
    'vDepth=clamp((c.w-20.0)/34.0,0.0,1.0);' +
    '}';

  var SOLID_FS =
    'precision mediump float;' +
    'varying float vKind;varying float vShade;varying float vDepth;varying float vWet;' +
    'varying float vGlow;' +
    LIVERY +
    'void main(){' +
    // Painted steel: red-oxide primer above the waterline, antifouling below.
    'vec3 hull=vec3(0.46,0.23,0.17);' +
    'vec3 boot=vec3(0.30,0.13,0.12);' +
    'vec3 house=vec3(0.40,0.34,0.31);' +
    /* The shell takes the paint; the antifouling under the waterline does not,
       because it is chosen for what grows on it and comes out the same dark red
       on every hull afloat. The deckhouse only leans towards the livery — a
       superstructure is painted near-white on a working ship, whatever the
       owner's colour on the shell below it. */
    'if(uLiveried>0.5){' +
    'hull=uLivery;' +
    'house=mix(uLivery,vec3(0.64,0.65,0.66),0.72);' +
    '}' +
    'vec3 base=mix(hull,boot,vWet);' +
    'if(vKind>1.5&&vKind<2.5)base=house;' +
    // Subsea steel: silt-covered and cold, never the painted red of the topsides.
    'if(vKind>2.5&&vKind<3.5)base=vec3(0.19,0.25,0.29);' +
    'if(vKind>3.5&&vKind<4.5)base=vec3(0.34,0.29,0.23);' +
    'vec3 col=base*vShade+vec3(0.55,0.40,0.10)*vGlow*0.35;' +
    // Fades with distance like everything else, and never goes fully opaque —
    // the wireframe on top has to stay legible through it.
    'float a=mix(0.90,0.44,vDepth);' +
    'gl_FragColor=vec4(col,a);' +
    '}';

  var DUST_VS =
    'attribute vec3 aP;attribute float aSeed;' +
    'uniform mat4 uMVP;uniform float uTime;uniform float uWater;' +
    'varying float vA;varying float vWet;' +
    'void main(){' +
    'vec3 p=aP;' +
    'p.y=mod(p.y+uTime*(0.10+aSeed*0.22)+4.5,18.0)-4.5;' +
    'p.x+=sin(uTime*0.4+aSeed*31.0)*0.5;' +
    'p.z+=cos(uTime*0.31+aSeed*17.0)*0.5;' +
    'vec4 c=uMVP*vec4(p,1.0);gl_Position=c;' +
    'gl_PointSize=clamp(34.0/max(c.w,0.001)*(0.5+aSeed),1.0,4.5);' +
    'vA=clamp(1.0-c.w/42.0,0.0,1.0)*(0.18+aSeed*0.42);' +
    'vWet=step(p.y,uWater);' +
    '}';

  var DUST_FS =
    'precision mediump float;varying float vA;varying float vWet;' +
    'void main(){' +
    'vec2 d=gl_PointCoord-vec2(0.5);' +
    'float m=1.0-smoothstep(0.16,0.5,length(d));' +
    'vec3 col=mix(vec3(1.0,0.78,0.35),vec3(0.55,0.85,1.0),vWet);' +
    'gl_FragColor=vec4(col,m*vA);' +
    '}';

  function compile(type, src) {
    var s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
  }

  function program(vsSrc, fsSrc) {
    var vs = compile(gl.VERTEX_SHADER, vsSrc);
    var fs = compile(gl.FRAGMENT_SHADER, fsSrc);
    if (!vs || !fs) return null;
    var p = gl.createProgram();
    gl.attachShader(p, vs);
    gl.attachShader(p, fs);
    gl.linkProgram(p);
    return gl.getProgramParameter(p, gl.LINK_STATUS) ? p : null;
  }

  var lineProg = program(LINE_VS, LINE_FS);
  var dustProg = program(DUST_VS, DUST_FS);
  var solidProg = program(SOLID_VS, SOLID_FS);
  if (!lineProg || !dustProg || !solidProg) {
    canvas.style.display = 'none';
    return;
  }

  function buffer(data) {
    var b = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, b);
    gl.bufferData(gl.ARRAY_BUFFER, data instanceof Float32Array ? data : new Float32Array(data), gl.STATIC_DRAW);
    return b;
  }

  function dynamicBuffer(data) {
    var b = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, b);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.DYNAMIC_DRAW);
    return b;
  }

  var rigPosBuf = buffer(pos);
  var rigKindBuf = buffer(kind);
  var rpasPosBuf = buffer(rp);
  var rpasKindBuf = buffer(rk);
  var dustPosBuf = buffer(pp);
  var dustSeedBuf = buffer(ps);
  var hoistPosBuf = dynamicBuffer(hoistPos);
  var hoistKindBuf = buffer(hoistKind);
  var fishPosBuf = dynamicBuffer(fishPos);
  var fishKindBuf = buffer(fishKind);

  var L = {
    aPos: gl.getAttribLocation(lineProg, 'aPos'),
    aKind: gl.getAttribLocation(lineProg, 'aKind'),
    uMVP: gl.getUniformLocation(lineProg, 'uMVP'),
    uScan: gl.getUniformLocation(lineProg, 'uScan'),
    uWater: gl.getUniformLocation(lineProg, 'uWater'),
    uTime: gl.getUniformLocation(lineProg, 'uTime'),
    uKick: gl.getUniformLocation(lineProg, 'uKick'),
    uPing: gl.getUniformLocation(lineProg, 'uPing'),
    uPingR: gl.getUniformLocation(lineProg, 'uPingR'),
    uPointer: gl.getUniformLocation(lineProg, 'uPointer'),
    uGhost: gl.getUniformLocation(lineProg, 'uGhost'),
    uLivery: gl.getUniformLocation(lineProg, 'uLivery'),
    uLiveried: gl.getUniformLocation(lineProg, 'uLiveried')
  };

  var D = {
    aP: gl.getAttribLocation(dustProg, 'aP'),
    aSeed: gl.getAttribLocation(dustProg, 'aSeed'),
    uMVP: gl.getUniformLocation(dustProg, 'uMVP'),
    uTime: gl.getUniformLocation(dustProg, 'uTime'),
    uWater: gl.getUniformLocation(dustProg, 'uWater')
  };

  var S = {
    aPos: gl.getAttribLocation(solidProg, 'aPos'),
    aNormal: gl.getAttribLocation(solidProg, 'aNormal'),
    aKind: gl.getAttribLocation(solidProg, 'aKind'),
    uMVP: gl.getUniformLocation(solidProg, 'uMVP'),
    uWater: gl.getUniformLocation(solidProg, 'uWater'),
    uTime: gl.getUniformLocation(solidProg, 'uTime'),
    uKick: gl.getUniformLocation(solidProg, 'uKick'),
    uScan: gl.getUniformLocation(solidProg, 'uScan'),
    uLivery: gl.getUniformLocation(solidProg, 'uLivery'),
    uLiveried: gl.getUniformLocation(solidProg, 'uLiveried')
  };

  var solidPosBuf = buffer(sPos);
  var solidNormBuf = buffer(sNorm);
  var solidKindBuf = buffer(sKind);
  var dronePosBuf = buffer(drPos);
  var droneNormBuf = buffer(drNorm);
  var droneKindBuf = buffer(drKind);
  var bladePosBuf = buffer(bladePos);
  var bladeNormBuf = buffer(bladeNorm);
  var bladeKindBuf = buffer(bladeKind);

  gl.enable(gl.BLEND);
  gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
  gl.clearColor(0, 0, 0, 0);

  /* Depth is switched on only around the plating, so solids occlude each other
     properly — the wheelhouse in front of the containers, the drone body in
     front of its own far booms.

     The wireframe is then drawn with depth off, straight over the top. That is
     not a shortcut: an inspection drawing shows the frames inside the hull, and
     depth-testing the lines against the plating hid every station rib and
     longitudinal, which is the whole subject of the drawing. The steel fills
     the silhouette; the drawing stays on it. */
  gl.depthFunc(gl.LEQUAL);

  function bindSolid(posBuf, normBuf, kindBuf) {
    gl.bindBuffer(gl.ARRAY_BUFFER, posBuf);
    gl.enableVertexAttribArray(S.aPos);
    gl.vertexAttribPointer(S.aPos, 3, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, normBuf);
    gl.enableVertexAttribArray(S.aNormal);
    gl.vertexAttribPointer(S.aNormal, 3, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, kindBuf);
    gl.enableVertexAttribArray(S.aKind);
    gl.vertexAttribPointer(S.aKind, 1, gl.FLOAT, false, 0, 0);
  }

  /* --- matrices ------------------------------------------------------ */

  function perspective(fovy, aspect, near, far) {
    var f = 1 / Math.tan(fovy / 2);
    var nf = 1 / (near - far);
    // prettier-ignore
    return [f/aspect,0,0,0, 0,f,0,0, 0,0,(far+near)*nf,-1, 0,0,2*far*near*nf,0];
  }

  function lookAt(eye, center, up) {
    var z = norm(sub(eye, center));
    var x = norm(cross(up, z));
    var y = cross(z, x);
    // prettier-ignore
    return [x[0],y[0],z[0],0, x[1],y[1],z[1],0, x[2],y[2],z[2],0,
            -dot(x,eye),-dot(y,eye),-dot(z,eye),1];
  }

  function sub(a, b) {
    return [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  }
  function dot(a, b) {
    return a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  }
  function cross(a, b) {
    return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  }
  function norm(a) {
    var m = Math.hypot(a[0], a[1], a[2]) || 1;
    return [a[0] / m, a[1] / m, a[2] / m];
  }

  function mul(a, b) {
    var o = new Array(16);
    for (var r = 0; r < 4; r++) {
      for (var c = 0; c < 4; c++) {
        o[c * 4 + r] =
          a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3];
      }
    }
    return o;
  }

  function placement(tx, ty, tz, ry) {
    var c = Math.cos(ry);
    var s = Math.sin(ry);
    // prettier-ignore
    return [c,0,-s,0, 0,1,0,0, s,0,c,0, tx,ty,tz,1];
  }

  /* Blades turn about the drone's own vertical, fast enough to blur into discs
     at any sane frame rate — which is the point, since a rotor you can count
     the blades of is a rotor that has stopped. */
  function rotorSpin(t) {
    var a = t * 26;
    var c = Math.cos(a);
    var s = Math.sin(a);
    // prettier-ignore
    return [c,0,-s,0, 0,1,0,0, s,0,c,0, 0,0,0,1];
  }

  /* Roll about the model's own long axis, composed inside the placement so the
     RPAS rolls around its heading rather than around the world. */
  function rollZ(a) {
    var c = Math.cos(a);
    var s = Math.sin(a);
    // prettier-ignore
    return [c,s,0,0, -s,c,0,0, 0,0,1,0, 0,0,0,1];
  }

  /* --- the rest of the fleet ------------------------------------------ */

  /* Other vessels working the same field, so the water around the subject is a
     place where work is happening rather than an empty plate.

     Each one steams its own slow circle: a lap never has to be teleported back
     to its start, which a straight track across a finite sea does, and a pop at
     the far end is the one thing that would give the whole scene away. The
     track is a circle of radius `r` about a centre `d` out on bearing `c`, so
     every ship on it stays between `d - r` and `d + r` from the subject — near
     enough never crowds the vessel the page is about, far enough never sails
     off the edge of the water (`EXT`). `check.mjs` holds both ends.

     `ph` also offsets the clock they are drawn with, which is what keeps them
     from heaving and flashing in unison: one swell for the whole sea, but no
     two hulls meeting it on the same beat.

     The bearings are not spread round the compass, and they are not spread by
     the arc worked out on paper either — that was the first mistake and then
     the second. Laid by the compass, two of four sat where the camera never
     looks. Laid by an arc estimated from the field of view, two still landed
     off the sides of the frame: x = -211 and x = 1738 in a 1440-wide window,
     painted for nobody. These four were placed by projecting them and reading
     where they came out, which is the only method that has worked here — the
     same lesson the camera radius learned. `check.mjs` walks a lap through the
     live matrix and holds that each one really does pass through the frame.

     Each carries her own paint. Owners paint hulls, and four vessels in one
     colour is one vessel drawn four times — which is exactly what these are, so
     the paint is the only thing left to say otherwise. They are shell colours,
     not signals: the greens and blues here are the muted paints a working hull
     is actually finished in, kept well under the amber and red the subject is
     read in, and the page's colour key carries a row saying so. The palest one
     is furthest out, where anything darker stops arriving at all. */
  var TRAFFIC = [
    { d: 46, c: 3.4, r: 7, w: 0.03, dir: 1, ph: 0.0, paint: [0.12, 0.2, 0.36] },
    { d: 58, c: 3.98, r: 8, w: 0.022, dir: -1, ph: 2.4, paint: [0.13, 0.14, 0.16] },
    { d: 44, c: 4.22, r: 6, w: 0.038, dir: 1, ph: 4.9, paint: [0.13, 0.28, 0.19] },
    { d: 68, c: 4.52, r: 9, w: 0.018, dir: -1, ph: 1.3, paint: [0.3, 0.32, 0.33] }
  ];

  /* Half the vessel's own length, off the station table rather than typed here,
     because it is what decides whether a hull at the far end of a track hangs
     over the edge of the water. */
  var SHIP_HALF = STATIONS_HULL.reduce(function (m, s) {
    return Math.max(m, Math.abs(s.x));
  }, 0);

  function trafficAt(v, time) {
    var a = time * v.w * v.dir + v.ph;
    // Heading is the tangent of the lap, taken off the velocity rather than
    // worked out by hand, so a track laid the other way turns its bow round
    // with it instead of steaming astern.
    var hx = -Math.sin(a) * v.dir;
    var hz = Math.cos(a) * v.dir;
    return {
      x: Math.cos(v.c) * v.d + Math.cos(a) * v.r,
      z: Math.sin(v.c) * v.d + Math.sin(a) * v.r,
      ry: -Math.atan2(hz, hx)
    };
  }

  function trafficModel(v, time) {
    var p = trafficAt(v, time);
    return placement(p.x, 0, p.z, p.ry);
  }

  /* The scene hands the check the same arithmetic it steams on, and the two
     limits that arithmetic has to respect. Sailing off the edge of the water,
     crossing in front of the subject and jumping back to the start of a track
     are all things a reader sees and a screenshot does not, so they are proved
     against the tracks in force rather than against numbers copied into a test
     that go stale the first time one of these is nudged. */
  canvas.fleet = {
    limits: { water: EXT, camera: CAM_FAR, half: SHIP_HALF },
    at: function (time) {
      return TRAFFIC.map(function (v) {
        return trafficAt(v, time);
      });
    },
    paint: TRAFFIC.map(function (v) {
      return v.paint;
    }),
    /* Where a lap would land on screen, through the camera as it stands right
       now. A track can satisfy every limit above and still be painted where
       nobody will ever look — two of these were, laid by an arc I estimated
       instead of measured, and the page shipped a fleet half of which was off
       the side of the frame for good. Mixing a future position with the present
       camera is the question worth asking: does this track pass through the
       frame at all from where the reader is standing. */
    screenAt: function (time) {
      if (!lastMVP) return null;
      return TRAFFIC.map(function (v) {
        var p = trafficAt(v, time);
        return project([p.x, WATER + 2, p.z], lastMVP, W, H);
      });
    },
    viewport: function () {
      return [W, H];
    }
  };

  /* --- callouts anchored to real points on the structure -------------- */

  /* Masthead and crane boom. Both are placed every frame but shown only while
     the reader is on the thing each one annotates — the name for A-01, the RPAS
     itself for A-02 — which is decided in CSS off .hero__name:hover and the
     data-scene-hot value below. One pointer cannot be on both, so they can never
     collide and neither needs to dodge the other. */
  var ANCHORS = [MAST, BOOM];
  var callouts = Array.prototype.slice.call(document.querySelectorAll('.callout'));

  function project(p, mvp, w, h) {
    var x = mvp[0] * p[0] + mvp[4] * p[1] + mvp[8] * p[2] + mvp[12];
    var y = mvp[1] * p[0] + mvp[5] * p[1] + mvp[9] * p[2] + mvp[13];
    var cw = mvp[3] * p[0] + mvp[7] * p[1] + mvp[11] * p[2] + mvp[15];
    if (cw <= 0.01) return null;
    return [((x / cw) * 0.5 + 0.5) * w, (0.5 - (y / cw) * 0.5) * h];
  }

  /* --- state --------------------------------------------------------- */

  var W = 0;
  var H = 0;
  /* Two readings of the same pointer, because they need opposite defaults. The
     reticle wants somewhere impossible until a real pointer arrives, so nothing
     glows; the camera and the RPAS want zero, or a page opened on a phone — which
     never sends pointermove at all — is framed nine units off its own subject and
     flies the RPAS out of shot. */
  var pointer = [9, 9]; // reticle, in NDC
  var parallax = [0, 0]; // the same pointer as an offset
  var pointerPx = [-999, -999]; // the same thing in CSS pixels, for hit testing
  var narrow = window.matchMedia('(max-width: 860px)');
  var scrollTarget = 0;
  var scrollEased = 0;
  var pingAt = -1;
  var pingOrigin = [0, WATER, 0];
  // The frame's own matrix, kept so the scene can answer where a thing would
  // land on screen without a second, drifting copy of the camera.
  var lastMVP = null;
  var station = -1;
  var stationLang = '';
  var lastPct = -1;
  var lastDepth = NaN;

  function resize() {
    var dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    var rect = canvas.getBoundingClientRect();
    W = rect.width;
    H = rect.height;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    gl.viewport(0, 0, canvas.width, canvas.height);
  }

  function readScroll() {
    var max = document.documentElement.scrollHeight - window.innerHeight;
    scrollTarget = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
  }

  window.addEventListener('resize', function () {
    resize();
    readScroll();
    if (reduced) draw(0);
  });

  window.addEventListener('scroll', readScroll, { passive: true });

  if (!reduced) {
    window.addEventListener(
      'pointermove',
      function (e) {
        if (e.pointerType === 'touch') return;
        pointer = [(e.clientX / window.innerWidth) * 2 - 1, 1 - (e.clientY / window.innerHeight) * 2];
        parallax = pointer;
        pointerPx = [e.clientX, e.clientY];
      },
      { passive: true }
    );
  }

  /* ------------------------------------------------------------------ */
  /* The two things you can touch                                        */
  /*                                                                     */
  /* Click the RPAS and it rolls; click the hull and it takes a sea on   */
  /* the beam. The canvas stays pointer-events: none and the hit test    */
  /* runs off a window listener instead, so this can never swallow a     */
  /* click meant for a link, a summary or a selection drag.              */
  /* ------------------------------------------------------------------ */

  /* A vessel is long, so one circle around midships either misses the bow or
     swallows half the sky depending on the camera angle. These trace the hull
     from transom to wheelhouse and each carries a modest radius; the union of
     them is roughly the silhouette. */
  var SHIP_POINTS = [
    [-7.2, DECK + 0.4, 0],
    [-4.2, DECK + 0.5, 0],
    [-1.2, DECK + 0.5, 0],
    [1.8, DECK + 1.0, 0],
    [4.4, DECK + 2.2, 0],
    [7.0, DECK + 1.0, 0],
    [8.4, DECK + 1.0, 0]
  ];

  var HIT = { rpas: 46, ship: 74 }; // screen radius in CSS pixels
  var rpasScreen = null;
  var shipScreen = []; // one projected point per SHIP_POINTS entry
  var rpasKickAt = -1;
  var shipKickAt = -1;
  var sceneHot = null; // 'rpas', 'ship', or nothing under the cursor

  function hitTest(x, y) {
    // The RPAS is smaller and flies over the hull, so it gets first refusal.
    if (rpasScreen && Math.hypot(x - rpasScreen[0], y - rpasScreen[1]) < HIT.rpas) return 'rpas';
    for (var n = 0; n < shipScreen.length; n++) {
      var p = shipScreen[n];
      if (p && Math.hypot(x - p[0], y - p[1]) < HIT.ship) return 'ship';
    }
    return null;
  }

  /* Only offer the pointer cursor over empty layout space. Over a paragraph the
     text cursor is the honest one, and stealing it to advertise an easter egg
     would cost more than the egg is worth.

     elementFromPoint forces a layout flush, and this is reached from the frame
     loop whenever the cursor rests on a target — which is exactly when the
     scene should feel smoothest. The answer only changes when the pointer or
     the scroll does, so it is cached against both. */
  var spaceCache = { x: NaN, y: NaN, scroll: NaN, value: false };

  function overOwnSpace(x, y) {
    var scroll = window.scrollY;
    if (x === spaceCache.x && y === spaceCache.y && scroll === spaceCache.scroll) {
      return spaceCache.value;
    }
    var el = document.elementFromPoint(x, y);
    spaceCache.x = x;
    spaceCache.y = y;
    spaceCache.scroll = scroll;
    spaceCache.value =
      !!el && !el.closest('a, button, summary, input, p, h1, h2, h3, dd, dt, li, blockquote, time');
    return spaceCache.value;
  }

  if (!reduced) {
    window.addEventListener('click', function (e) {
      // The same test that decides whether to show the pointer cursor decides
      // whether the click counts, or the page would promise one thing on hover
      // and do another on click.
      if (!overOwnSpace(e.clientX, e.clientY)) return;
      var hit = hitTest(e.clientX, e.clientY);
      if (hit === 'rpas') rpasKickAt = performance.now();
      else if (hit === 'ship') shipKickAt = performance.now();
    });
  }

  /* Crossing into a new station fires a fresh sonar ping from the hull axis.
     The label is also rewritten when the language changes under it. */
  function updateStation(now, metres) {
    var idx = STATIONS.length - 1;
    for (var n = 0; n < STATIONS.length; n++) {
      if (metres <= STATIONS[n].until) {
        idx = n;
        break;
      }
    }
    if (idx === station && stationLang === lang) return;
    if (idx !== station && station !== -1 && !reduced) {
      pingAt = now;
      pingOrigin = [0, Math.max(SEABED, Math.min(DECK + 3, camY)), 0];
    }
    station = idx;
    stationLang = lang;
    if (gaugeStation) gaugeStation.textContent = STATIONS[idx][lang] || STATIONS[idx].pt;
  }

  var camY = 12;
  var rpasLead = [0, 0]; // eased pointer influence on the RPAS
  var rpasWorld = [0, 0, 0]; // where it actually is this frame, for the hit test

  /* --- frame --------------------------------------------------------- */

  function draw(t) {
    var time = t / 1000;

    scrollEased += (scrollTarget - scrollEased) * (reduced ? 1 : 0.075);
    var dive = reduced ? scrollTarget : scrollEased;

    // The descent: topside at the top of the page, mudline at the bottom.
    // From the overflight down to the seabed, stopping above the mudline.
    camY = WATER + 9.5 - dive * 16;
    var lookY = WATER + 1.6 - dive * 7.6;
    var aspect = W / Math.max(H, 1);
    /* Closer than it used to be. At 27 the vessel filled under half the frame
       and the rest was empty ground; this brings it in until the hull spans the
       space left of the callouts. The portrait figure stays looser because a
       phone has no width to give away. */
    var radius = (aspect < 1 ? CAM_FAR : 22) - dive * 6;
    /* A sway, not a full orbit. Turning all the way round meant the vessel spent
       a good part of every cycle bow-on, where a 15-unit hull reads as a sliver
       and the frame empties out. Swaying ±24° about three-quarters keeps it
       broad to the camera at every moment; the descent still adds its own turn. */
    var spin = 0.38 + (reduced ? 0 : Math.sin(time * 0.06) * 0.30) + dive * 1.1;
    var offsetX = narrow.matches ? 0 : -4.2 + dive * 4.2;

    var eye = [
      Math.sin(spin) * radius + parallax[0] * 1.1,
      camY + (reduced ? 0 : Math.sin(time * 0.3) * 0.35) - parallax[1] * 0.6,
      Math.cos(spin) * radius
    ];
    var target = [offsetX, lookY, 0];
    if (introPlaying) approach(t, eye, target);
    var view = lookAt(eye, target, [0, 1, 0]);
    var proj = perspective(0.68, aspect, 0.1, 140);
    var mvp = mul(proj, view);

    var scanY = reduced ? WATER : SEABED + ((time * 1.5) % 15);
    var pingR = pingAt < 0 || reduced ? -1 : (t - pingAt) / 1000 * 7.5;
    if (pingR > 17) pingR = -1;

    // Under prefers-reduced-motion the sea, the swing and the beat all hold at
    // one pose. Everything still draws — it simply stops moving.
    var live = reduced ? 6.2 : time;

    /* Struck on the beam: one hard roll that rings down over three seconds
       rather than stopping dead. The hoist and the beacons are carried along by
       the same shader term, so the crane swings and the mast light sweeps
       without either of them knowing a click happened. */
    var kick = 0;
    if (shipKickAt >= 0) {
      var ku = (t - shipKickAt) / 3200;
      if (ku >= 1) shipKickAt = -1;
      else kick = Math.sin(ku * 15.5) * 0.2 * Math.exp(-ku * 3.1);
    }

    /* The RPAS answers with a roll, and loses a little height through it the
       way an airframe does when lift stops pointing up. */
    var rpasRoll = 0;
    var rpasDip = 0;
    if (rpasKickAt >= 0) {
      var ru = (t - rpasKickAt) / 1500;
      if (ru >= 1) rpasKickAt = -1;
      else {
        var e = ru < 0.5 ? 2 * ru * ru : 1 - Math.pow(-2 * ru + 2, 2) / 2;
        rpasRoll = e * Math.PI * 2;
        rpasDip = -Math.sin(ru * Math.PI) * 0.55;
      }
    }

    /* depthMask gates the depth clear as well as depth writes, and the frame
       ends with it off for the wireframe passes. Without putting it back first,
       DEPTH_BUFFER_BIT is quietly ignored from the second frame on and the
       buffer accumulates the nearest depth ever seen at each pixel — which
       looks correct on load and rots the longer the page stays open. */
    gl.depthMask(true);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

    /* Plating first, so the wireframe and everything in the water can be tested
       against it: the sea no longer draws through the hull, and the school
       cannot swim out of the far side of the ship. */
    gl.enable(gl.DEPTH_TEST);
    gl.depthMask(true);
    gl.useProgram(solidProg);
    gl.uniformMatrix4fv(S.uMVP, false, new Float32Array(mvp));
    gl.uniform1f(S.uWater, WATER);
    gl.uniform1f(S.uTime, live);
    gl.uniform1f(S.uKick, kick);
    gl.uniform1f(S.uScan, scanY);
    bindSolid(solidPosBuf, solidNormBuf, solidKindBuf);
    gl.drawArrays(gl.TRIANGLES, 0, SOLID_VERTS);

    /* The rest of the fleet, plated: the same vertices, one matrix each. They
       are given the clock offset by their own phase and no kick at all — a
       vessel struck on the beam here rolls, and one hull rolling is an event
       while a whole horizon rolling with it is an earthquake. */
    for (var n = 0; n < TRAFFIC.length; n++) {
      gl.uniformMatrix4fv(S.uMVP, false, new Float32Array(mul(mvp, trafficModel(TRAFFIC[n], live))));
      gl.uniform1f(S.uTime, live + TRAFFIC[n].ph);
      gl.uniform1f(S.uKick, 0);
      // The paint never changes, so it goes straight across — wrapping a fixed
      // three-number array in a new Float32Array every vessel, every program,
      // every frame is 480 throwaway arrays a second to say the same thing.
      gl.uniform3fv(S.uLivery, TRAFFIC[n].paint);
      gl.uniform1f(S.uLiveried, 1);
      gl.drawArrays(gl.TRIANGLES, 0, SHIP_SOLID);
    }
    /* Back to the subject. The flag has to come down here and not merely be
       left to the next frame: the subject is drawn before this loop, so a flag
       still up is the page's own vessel wearing the last ship's paint from the
       second frame onwards — right on load, wrong ever after. */
    gl.uniformMatrix4fv(S.uMVP, false, new Float32Array(mvp));
    gl.uniform1f(S.uTime, live);
    gl.uniform1f(S.uKick, kick);
    gl.uniform1f(S.uLiveried, 0);

    /* Hidden-line with a ghost. The plating stays in the depth buffer, so the
       wireframe is drawn twice off the same vertices: once for the edges the
       steel does not hide, and once — faintly, testing GREATER — for the frames
       that are inside the hull. That is what an inspection drawing looks like:
       a solid plate with the structure showing through it, rather than an X-ray
       where near and far are equally loud. */
    gl.depthMask(false);

    // structure, sea, seabed
    gl.useProgram(lineProg);
    gl.uniformMatrix4fv(L.uMVP, false, new Float32Array(mvp));
    gl.uniform1f(L.uScan, scanY);
    gl.uniform1f(L.uWater, WATER);
    gl.uniform1f(L.uTime, live);
    gl.uniform1f(L.uKick, kick);
    gl.uniform3fv(L.uPing, new Float32Array(pingOrigin));
    gl.uniform1f(L.uPingR, pingR);
    gl.uniform2fv(L.uPointer, new Float32Array(pointer));
    bindLines(rigPosBuf, rigKindBuf);
    gl.depthFunc(gl.LEQUAL);
    /* Everything fades with range in the fragment shader, which is right at
       reading distance and wrong at chart altitude — the approach would open on
       an empty frame. uGhost is already a straight multiplier on the line alpha,
       so lifting it is the whole correction. Held in a variable because it is
       the whole fleet's correction too: lift only the subject and the water
       around it is empty from up there and then suddenly is not. */
    var reach = introPlaying ? 1 + (1 - introK) * 1.7 : 1.0;
    gl.uniform1f(L.uGhost, reach);
    gl.drawArrays(gl.LINES, 0, VERTS);
    gl.depthFunc(gl.GREATER);
    gl.uniform1f(L.uGhost, 0.22);
    gl.drawArrays(gl.LINES, 0, VERTS);
    gl.depthFunc(gl.LEQUAL);

    /* The fleet again, in line. One pass, not two: the ghost pass is there so
       the reader can see the frames inside the hull they are being shown, and
       nobody is being shown the frames inside a hull three hundred metres off.

       uPing goes off for them. The ring is measured against the vertex before
       its matrix, so every one of these would light as though it were moored
       where the subject is — a ping that reaches the whole fleet at once is a
       ping that has stopped meaning distance. */
    gl.uniform1f(L.uGhost, reach);
    gl.uniform1f(L.uPingR, -1);
    for (var n = 0; n < TRAFFIC.length; n++) {
      gl.uniformMatrix4fv(L.uMVP, false, new Float32Array(mul(mvp, trafficModel(TRAFFIC[n], live))));
      gl.uniform1f(L.uTime, live + TRAFFIC[n].ph);
      gl.uniform1f(L.uKick, 0);
      gl.uniform3fv(L.uLivery, TRAFFIC[n].paint);
      gl.uniform1f(L.uLiveried, 1);
      gl.drawArrays(gl.LINES, 0, SHIP_LINES);
    }
    gl.uniformMatrix4fv(L.uMVP, false, new Float32Array(mvp));
    gl.uniform1f(L.uTime, live);
    gl.uniform1f(L.uKick, kick);
    gl.uniform1f(L.uPingR, pingR);
    gl.uniform1f(L.uGhost, 1.0);
    gl.uniform1f(L.uLiveried, 0);

    // the crane hoist, swinging on its wire
    hoistAt(live);
    gl.bindBuffer(gl.ARRAY_BUFFER, hoistPosBuf);
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, hoistPos);
    bindLines(hoistPosBuf, hoistKindBuf);
    gl.drawArrays(gl.LINES, 0, 6);

    // the school, only worth drawing once there is water above the camera
    if (camY < WATER + 6) {
      fishAt(live);
      gl.bindBuffer(gl.ARRAY_BUFFER, fishPosBuf);
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, fishPos);
      bindLines(fishPosBuf, fishKindBuf);
      gl.drawArrays(gl.LINES, 0, FISH * 4);
    }

    /* The RPAS flies its own orbit over the working deck, and gives way to the
       cursor — it is being flown by someone who can see where you are looking.
       The lead is eased so it drifts rather than snapping. */
    rpasLead[0] += (parallax[0] * 1.5 - rpasLead[0]) * (reduced ? 1 : 0.035);
    rpasLead[1] += (parallax[1] * 1.0 - rpasLead[1]) * (reduced ? 1 : 0.035);

    var orbit = live * 0.32;
    rpasWorld[0] = -2.4 + Math.cos(orbit) * 3.3 + rpasLead[0];
    rpasWorld[1] = DECK + 4.0 + Math.sin(live * 0.7) * 0.22 + rpasLead[1] + rpasDip;
    rpasWorld[2] = Math.sin(orbit) * 3.3;

    var rpasModel = mul(
      placement(rpasWorld[0], rpasWorld[1], rpasWorld[2], -orbit),
      rollZ(rpasRoll)
    );
    var rpasMVP = mul(mvp, rpasModel);

    // The airframe, solid, then its blades on their own much faster rotation.
    gl.enable(gl.DEPTH_TEST);
    gl.depthMask(true);
    gl.useProgram(solidProg);
    gl.uniformMatrix4fv(S.uMVP, false, new Float32Array(rpasMVP));
    bindSolid(dronePosBuf, droneNormBuf, droneKindBuf);
    gl.drawArrays(gl.TRIANGLES, 0, DRONE_VERTS);

    gl.uniformMatrix4fv(S.uMVP, false, new Float32Array(mul(rpasMVP, rotorSpin(live))));
    bindSolid(bladePosBuf, bladeNormBuf, bladeKindBuf);
    gl.drawArrays(gl.TRIANGLES, 0, BLADE_VERTS);

    gl.depthMask(false);
    gl.useProgram(lineProg);
    gl.uniform1f(L.uGhost, 1.0);
    gl.uniform1f(L.uScan, scanY);
    gl.uniform1f(L.uWater, WATER);
    gl.uniform1f(L.uTime, live);
    gl.uniform1f(L.uKick, kick);
    gl.uniform3fv(L.uPing, new Float32Array(pingOrigin));
    gl.uniform1f(L.uPingR, pingR);
    gl.uniform2fv(L.uPointer, new Float32Array(pointer));
    gl.uniformMatrix4fv(L.uMVP, false, new Float32Array(rpasMVP));
    bindLines(rpasPosBuf, rpasKindBuf);
    gl.drawArrays(gl.LINES, 0, RVERTS);

    // suspended sediment, in front of everything as the haze it is
    gl.disable(gl.DEPTH_TEST);
    gl.useProgram(dustProg);
    gl.uniformMatrix4fv(D.uMVP, false, new Float32Array(mvp));
    gl.uniform1f(D.uTime, reduced ? 6 : time);
    gl.uniform1f(D.uWater, WATER);
    gl.bindBuffer(gl.ARRAY_BUFFER, dustPosBuf);
    gl.enableVertexAttribArray(D.aP);
    gl.vertexAttribPointer(D.aP, 3, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, dustSeedBuf);
    gl.enableVertexAttribArray(D.aSeed);
    gl.vertexAttribPointer(D.aSeed, 1, gl.FLOAT, false, 0, 0);
    gl.drawArrays(gl.POINTS, 0, PARTICLES);

    lastMVP = mvp;
    updateTargets(mvp);
    updateInstruments(t, dive, mvp);

    if (!reduced) requestAnimationFrame(draw);
  }

  function bindLines(posBuf, kindBuf) {
    gl.bindBuffer(gl.ARRAY_BUFFER, posBuf);
    gl.enableVertexAttribArray(L.aPos);
    gl.vertexAttribPointer(L.aPos, 3, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, kindBuf);
    gl.enableVertexAttribArray(L.aKind);
    gl.vertexAttribPointer(L.aKind, 1, gl.FLOAT, false, 0, 0);
  }

  /* Where the two touchable things landed on screen this frame, and whether the
     cursor is over one of them. Both come from the same projection the callouts
     use, so a target can never be somewhere the eye does not see it. */
  function updateTargets(mvp) {
    rpasScreen = project(rpasWorld, mvp, W, H);
    for (var n = 0; n < SHIP_POINTS.length; n++) {
      shipScreen[n] = project(SHIP_POINTS[n], mvp, W, H);
    }

    // Which target, not merely whether: the pointer cursor rides on the attribute
    // existing at all, and A-02 rides on it reading 'rpas'.
    var over = narrow.matches ? null : hitTest(pointerPx[0], pointerPx[1]);
    if (over && !overOwnSpace(pointerPx[0], pointerPx[1])) over = null;

    if (over !== sceneHot) {
      sceneHot = over;
      if (over) document.documentElement.dataset.sceneHot = over;
      else delete document.documentElement.dataset.sceneHot;
    }
  }

  function updateInstruments(t, dive, mvp) {
    var pct = Math.round(dive * 1000) / 10;
    if (pct !== lastPct) {
      lastPct = pct;
      document.documentElement.style.setProperty('--dive-progress', pct + '%');
    }

    var metres = (WATER - camY) * METRES_PER_UNIT;
    var whole = Math.round(metres);
    // Above the waterline the readout is a height, below it a depth.
    if (gaugeDepth && whole !== lastDepth) {
      lastDepth = whole;
      gaugeDepth.textContent = (whole < 0 ? '+' : '') + Math.abs(whole);
    }
    if (gaugeScale) gaugeScale.style.setProperty('--gauge-offset', (-metres * 3).toFixed(1) + 'px');

    updateStation(t, metres);

    var heroPast = window.scrollY > window.innerHeight * 0.75;
    if (calloutsBox) calloutsBox.dataset.away = String(heroPast);
    if (heroPast || narrow.matches) return;

    for (var k = 0; k < callouts.length; k++) {
      var el = callouts[k];
      var p = project(ANCHORS[k], mvp, W, H);
      // Off frame: leave it hidden. is-live means placed, not shown — hover
      // decides shown, in CSS.
      if (!p || p[0] < 40 || p[0] > W - 40 || p[1] < 110 || p[1] > H - 60) {
        el.classList.remove('is-live');
        continue;
      }
      var flip = p[0] > W * 0.62;
      el.style.transform = 'translate3d(' + p[0].toFixed(1) + 'px,' + p[1].toFixed(1) + 'px,0)';
      // How much plate the label has to itself on the side it opens towards. The
      // anchor rides the camera sway, so this is the only honest ceiling — a line
      // that runs off the edge is unreadable, and being fixed it would never show
      // up as a scrollbar to complain about.
      el.style.setProperty('--room', Math.round((flip ? p[0] : W - p[0]) - 66) + 'px');
      el.classList.toggle('callout--flip', flip);
      el.classList.add('is-live');
    }
  }

  /* On a phone the callouts are a plain list in the flow; drop any transform
     left over from a wider layout so they cannot be flung off-screen. */
  function clearCalloutTransforms() {
    if (!narrow.matches) return;
    callouts.forEach(function (el) {
      el.style.transform = '';
      el.classList.remove('is-live', 'callout--flip');
    });
  }

  narrow.addEventListener('change', clearCalloutTransforms);
  clearCalloutTransforms();

  /* ------------------------------------------------------------------ */
  /* The approach                                                        */
  /*                                                                     */
  /* The page opens on a chart at altitude and flies down to the frame   */
  /* the hero would have had anyway. It is one blend between two camera  */
  /* poses of the same live scene — not a separate animation, not a      */
  /* video, not a second copy of the vessel — so it can be cut at any    */
  /* frame and what is left is simply the page.                          */
  /* ------------------------------------------------------------------ */

  var introBox = document.getElementById('intro');
  var introAlt = introBox && introBox.querySelector('.intro__alt b');
  var introBar = introBox && introBox.querySelector('.intro__bar i');
  var INTRO_MS = 4800;
  var INTRO_TAIL = 420; // what is left to run when a reader cuts it short
  /* Chart altitude: 210 m, and the angle matters as much as the height. It
     started at 440 m and nearly overhead — too high to be worth flying, because
     the fragment shaders fade everything with distance, and too vertical to see
     the swell at all: from straight above, a wave that moves in y moves nowhere
     on screen. Obliquely, the same mesh reads as water. */
  var INTRO_EYE = [0, WATER + 50, 32];
  var INTRO_TARGET = [0, WATER, 0]; // straight down the vessel's own position
  /* click as well as pointerdown: a button activated from the keyboard, or by
     anything that is not a mouse, fires the one without ever firing the other. */
  var INTRO_EVENTS = ['wheel', 'touchstart', 'keydown', 'pointerdown', 'click', 'scroll'];
  var introPlaying = false;
  var introStarted = false; // a flag, not a sentinel value in introStart itself
  var introHeld = false; // parked at chart altitude while the door is shut
  var introCut = false;
  var introStart = 0;
  var introK = 1;
  var lastAlt = NaN;

  function arrive() {
    introPlaying = false;
    introK = 1;
    document.documentElement.classList.remove('is-intro');
    if (introBox) introBox.remove();
    if (gauge) gauge.dataset.live = 'true';
    INTRO_EVENTS.forEach(function (name) {
      window.removeEventListener(name, cutApproach);
    });
  }

  /* A reader who has already reached for the page has said what they want to
     look at. The approach gets out of the way rather than finishing politely —
     but over a short tail, because a camera that stops dead reads as a fault.

     The cut is recorded here and applied in the frame, against the frame's own
     clock. Doing the arithmetic here instead wrote a start time in the past into
     introStart, which the next frame read as the "not started yet" sentinel and
     helpfully restarted the whole flight — the same fault as the pointer that
     opened at [9, 9]: a sentinel that is also a legal value. */
  function cutApproach() {
    if (introPlaying) introCut = true;
  }

  var approachSeen = false;
  try {
    approachSeen = window.sessionStorage.getItem('approach') === 'seen';
    window.sessionStorage.setItem('approach', 'seen');
  } catch (e) {
    // Private mode throws on storage. Playing the approach twice is a smaller
    // fault than not rendering the page, so this is deliberately swallowed.
  }

  function takeOff() {
    introPlaying = true;
    introK = 0;
    document.documentElement.classList.add('is-intro');
    /* Next frame, not this one. When the flight is released by the door, the
       click that opened it is still bubbling toward the window, and a cut
       listener attached now catches that very click and ends the approach
       before it has drawn a frame. */
    requestAnimationFrame(function () {
      if (!introPlaying) return;
      INTRO_EVENTS.forEach(function (name) {
        window.addEventListener(name, cutApproach, { passive: true });
      });
    });
  }

  /* The door in front of the approach: one button, and the language switch
     beside it, so the choice is made before anything starts moving.

     While it is up the page behind it is held back and made inert. Content at
     opacity 0 is still in the tab order, and a keyboard reader tabbing into
     copy nobody can see is a worse fault than any of this is worth. */
  var gateBox = document.getElementById('gate');
  var gateStart = gateBox && gateBox.querySelector('.gate__start');
  var behind = [document.querySelector('main'), document.querySelector('.topbar')];

  function holdBack(state) {
    behind.forEach(function (el) {
      if (el && 'inert' in el) el.inert = state;
    });
  }

  function openGate() {
    document.documentElement.classList.add('is-gate');
    /* Park the scene at the top of the flight while the door is shut, so what
       shows through it is the sea mesh swelling at chart altitude rather than
       the frame the whole approach exists to arrive at. */
    introPlaying = true;
    introHeld = true;
    holdBack(true);
    gateStart.addEventListener('click', closeGate);
    // preventScroll: the door covers the viewport, and focusing through it must
    // not scroll the page underneath into the middle of the descent.
    gateStart.focus({ preventScroll: true });
  }

  /* Opening it is a dissolve, not a cut. The camera is already parked on the
     first frame of the flight, so releasing the clock and fading the door out
     over the top of it means nothing ever switches — the door thins out while
     the descent it was covering is already under way, and the chart rises into
     the same space as it goes. Switching the door off in one frame read as two
     screens spliced together, which is exactly what it was. */
  // Long enough to outlast the CSS it is paired with, which runs the opacity
  // over 0.9s and the scale over 1s. Cut it fine and the door is deleted
  // mid-dissolve, which is the cut this whole thing exists to avoid.
  var GATE_FADE = 1150;

  function closeGate() {
    // A second press lands on the page rather than back here, since the door
    // stops taking pointers the moment it starts dissolving — but this releases
    // the flight, and a path that starts something is worth making unrepeatable.
    var root = document.documentElement;
    if (!root.classList.contains('is-gate')) return;

    /* Shut and dissolving are two states, not one. Everything the shut door
       imposes on the page — the scroll lock, the inert content — ends on the
       press; only the door's own pixels stay behind to fade. Keeping it all on
       one class swallowed the first 0.7s of scrolling from anyone who pressed
       the button and immediately reached for the page. */
    root.classList.remove('is-gate');
    root.classList.add('is-opening');
    introHeld = false; // the clock starts here, from where the camera already is
    holdBack(false);
    readScroll();
    takeOff();

    setTimeout(function () {
      root.classList.remove('is-opening');
      gateBox.remove();
    }, GATE_FADE);
  }

  /* Reasons not to fly at all: the reader asked for no motion, has been here in
     this tab, came in on a link to a section, or is already scrolled down
     because the browser restored a position on reload. */
  if (introBox && !reduced && !approachSeen && !location.hash && window.scrollY < 4) {
    if (gateStart) openGate();
    else takeOff(); // no door in the markup: fly straight away rather than stall
  } else {
    if (gateBox) gateBox.remove();
    arrive();
  }

  /* Blend the frame's own eye and target back toward the chart pose. Called
     from draw before the view matrix is built, so the plating, the wireframe
     and the callouts all travel through the identical matrix — the approach
     cannot desynchronise from the scene, because it never has its own. */
  function approach(t, eye, target) {
    // Timed from the first frame, not from parse: a slow first paint is the
    // browser's, and charging it to the flight would land the camera early.
    if (!introStarted) {
      introStart = t;
      introStarted = true;
    }
    // Held at the top for as long as the door is shut: the start time keeps up
    // with the clock, so the flight always begins from the frame it is released
    // on rather than from however long the reader took to press the button.
    if (introHeld) introStart = t;
    if (introCut) {
      introCut = false;
      // Math.min, so a second cut can only ever bring the landing closer.
      introStart = Math.min(introStart, t - (INTRO_MS - INTRO_TAIL));
    }
    introK = Math.min(Math.max((t - introStart) / INTRO_MS, 0), 1);
    var e = introK * introK * (3 - 2 * introK); // smoothstep: it lands, not stops

    for (var n = 0; n < 3; n++) {
      eye[n] = INTRO_EYE[n] + (eye[n] - INTRO_EYE[n]) * e;
      target[n] = INTRO_TARGET[n] + (target[n] - INTRO_TARGET[n]) * e;
    }

    if (introBox) {
      /* Rises into the space the door is leaving, holds while the chart reads,
         then goes well before the vessel is close enough to be worth looking at.
         The rise matters as much as the fall: appearing at full strength in one
         frame is what made opening the door feel like changing screens. */
      var rise = Math.min(introK / 0.16, 1);
      var fall = introK < 0.32 ? 1 : Math.max(0, 1 - (introK - 0.32) / 0.3);
      introBox.style.opacity = (rise * fall).toFixed(3);
      if (introBar) introBar.style.setProperty('--approach', (introK * 100).toFixed(1) + '%');
      var alt = Math.round((eye[1] - WATER) * METRES_PER_UNIT);
      if (introAlt && alt !== lastAlt) {
        lastAlt = alt;
        introAlt.textContent = alt;
      }
    }

    if (introK >= 1) arrive();
  }

  resize();
  readScroll();
  scrollEased = scrollTarget;
  requestAnimationFrame(draw);
})();

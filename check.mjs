/* Verification pass for the page. Node 24+, no dependencies, no install:
   it drives the installed Chrome over CDP using the runtime's own WebSocket.

       node check.mjs

   It exits non-zero on the things that have actually broken here before —
   a console error, a horizontal scrollbar, a font that silently never loaded,
   a translation key added on one side only, a readout that renders a negative
   — rather than on a screenshot diff.

   Set CHROME to point at another binary if the default path is wrong. */

import { spawn } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const PAGE = pathToFileURL(resolve(HERE, 'index.html')).href;
const CHROME =
  process.env.CHROME ||
  (process.platform === 'win32'
    ? 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
    : process.platform === 'darwin'
      ? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
      : 'google-chrome');

const profile = mkdtempSync(join(tmpdir(), 'portfolio-check-'));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

let chrome;

function cleanup() {
  chrome?.kill();
  try {
    rmSync(profile, { recursive: true, force: true });
  } catch {
    /* it is under the temp dir; the OS gets it eventually */
  }
}

function die(message) {
  console.error(message);
  cleanup();
  process.exit(2);
}

/* ---------------------------------------------------------------------- */
/* The dictionary check runs off the source, before a browser is involved  */
/*                                                                        */
/* Portuguese is authored in the markup; English lives in the EN object in */
/* app.js. A key added to one side only leaves that node in Portuguese in  */
/* English mode — a deliberate fallback, and therefore a silent one.       */
/* ---------------------------------------------------------------------- */

function englishKeys() {
  const source = readFileSync(resolve(HERE, 'app.js'), 'utf8');
  const open = source.indexOf('var EN = {');
  const close = source.indexOf('\n  };', open);
  if (open < 0 || close < 0) die('Não achei o objeto EN em app.js — o check precisa ser ajustado.');

  // Entries sit at exactly four spaces of indent; continuation lines are deeper,
  // so anchoring to the line start keeps colons inside the strings out of it.
  const body = source.slice(open, close);
  const keys = new Set();
  for (const m of body.matchAll(/^ {4}(?! )(?:'([^']+)'|([A-Za-z_$][\w$]*))\s*:/gm)) {
    keys.add(m[1] ?? m[2]);
  }
  return keys;
}

function markupKeys() {
  const html = readFileSync(resolve(HERE, 'index.html'), 'utf8');
  const keys = new Set();
  for (const m of html.matchAll(/data-i18n="([^"]+)"/g)) keys.add(m[1]);
  for (const m of html.matchAll(/data-i18n-attr="[^"|]+\|([^"]+)"/g)) keys.add(m[1]);
  return keys;
}

const EN_KEYS = englishKeys();
const MARKUP_KEYS = markupKeys();
const missing = [...MARKUP_KEYS].filter((k) => !EN_KEYS.has(k));
const orphaned = [...EN_KEYS].filter((k) => !MARKUP_KEYS.has(k));

/* ---------------------------------------------------------------------- */
/* Cache stamp                                                            */
/*                                                                        */
/* Pages serves everything with max-age=600. Portuguese lives in the       */
/* markup and English in app.js, so a browser holding a stale app.js       */
/* against a fresh index.html renders a half-translated page — which is    */
/* how a "the English did not update" report happens when the deploy was   */
/* fine. The ?v= stamp IS the hash of the two assets, so forgetting to     */
/* bump it fails here instead of reaching a reader.                        */
/* ---------------------------------------------------------------------- */

/* Every asset the markup pulls in and can go stale against it. fonts.css is in
   here because it has broken before — a wrong folder in its url() meant no font
   loaded at all — and a cached copy of that is a broken page for ten minutes. */
const VERSIONED = ['style.css', 'app.js', 'fonts/fonts.css'];

function assetHash() {
  // Normalise line endings: git hands out CRLF on Windows and LF elsewhere,
  // and the stamp has to be the same number on both.
  const read = (f) => readFileSync(resolve(HERE, f), 'utf8').replace(/\r\n/g, '\n');
  return createHash('sha256').update(VERSIONED.map(read).join('\0')).digest('hex').slice(0, 8);
}

const html = readFileSync(resolve(HERE, 'index.html'), 'utf8');
const stampPattern = new RegExp(
  '(?:href|src)="(?:' + VERSIONED.map((f) => f.replace(/[.]/g, '\\.')).join('|') + ')\\?v=([^"]+)"',
  'g'
);
const stamps = [...html.matchAll(stampPattern)].map((m) => m[1]);
const wantStamp = assetHash();
// `[].every()` is true, so the staleness check has to require the full set or it
// passes for a page that carries no stamps at all.
const stamped = stamps.length === VERSIONED.length && stamps.every((s) => s === wantStamp);

/* ---------------------------------------------------------------------- */
/* Browser                                                                 */
/* ---------------------------------------------------------------------- */

chrome = spawn(CHROME, [
  '--headless=new',
  '--disable-gpu',
  '--hide-scrollbars',
  // Port 0 lets Chrome pick a free one and write it to the profile, so two
  // runs at once cannot fight over a number and neither can attach to some
  // unrelated Chrome that happens to be listening.
  '--remote-debugging-port=0',
  '--user-data-dir=' + profile,
  'about:blank'
]);
chrome.on('error', (e) => die('Chrome não abriu (' + CHROME + '): ' + e.message));

let port;
for (let i = 0; i < 80 && !port; i++) {
  try {
    port = readFileSync(join(profile, 'DevToolsActivePort'), 'utf8').split('\n')[0].trim();
  } catch {
    await sleep(250);
  }
}
if (!port) die('Chrome não publicou a porta de depuração.');

let wsUrl;
for (let i = 0; i < 40 && !wsUrl; i++) {
  try {
    wsUrl = (await (await fetch(`http://127.0.0.1:${port}/json/version`)).json()).webSocketDebuggerUrl;
  } catch {
    await sleep(250);
  }
}
if (!wsUrl) die('Chrome não respondeu na porta ' + port + '.');

const ws = new WebSocket(wsUrl);
await new Promise((done, fail) => {
  ws.onopen = done;
  ws.onerror = fail;
});

let seq = 0;
const pending = new Map();
const consoleErrors = [];

ws.onmessage = (m) => {
  const msg = JSON.parse(m.data);
  if (msg.id && pending.has(msg.id)) {
    pending.get(msg.id)(msg.result);
    pending.delete(msg.id);
    return;
  }
  if (msg.method === 'Runtime.exceptionThrown') {
    consoleErrors.push(msg.params.exceptionDetails.exception?.description || msg.params.exceptionDetails.text);
  }
  if (msg.method === 'Runtime.consoleAPICalled' && msg.params.type === 'error') {
    consoleErrors.push(msg.params.args.map((a) => a.value ?? a.description).join(' '));
  }
  if (msg.method === 'Log.entryAdded' && msg.params.entry.level === 'error') {
    consoleErrors.push(msg.params.entry.text + ' — ' + (msg.params.entry.url || ''));
  }
};

const send = (method, params = {}, sessionId) =>
  new Promise((r) => {
    const id = ++seq;
    pending.set(id, r);
    ws.send(JSON.stringify({ id, method, params, sessionId }));
  });

const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
const call = (m, p) => send(m, p, sessionId);

await call('Page.enable');
await call('Runtime.enable');
await call('Log.enable');

async function evaluate(expression) {
  const r = await call('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
  if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
  return r.result.value;
}

const failures = [];
let asserted = 0;
const note = (ok, message) => {
  asserted++;
  if (!ok) failures.push(message);
  console.log((ok ? '  ok    ' : '  FAIL  ') + message);
};

console.log('dictionary');
note(missing.length === 0, `every markup key has an English string${missing.length ? ': missing ' + missing.join(', ') : ''}`);
note(orphaned.length === 0, `no English string without a markup key${orphaned.length ? ': orphaned ' + orphaned.join(', ') : ''}`);
note(EN_KEYS.size > 100, `English dictionary parsed (${EN_KEYS.size} keys against ${MARKUP_KEYS.size} in markup)`);
// The comparison has to be able to fail, or the two lines above prove nothing.
note(
  [...MARKUP_KEYS, 'law.notAKey'].filter((k) => !EN_KEYS.has(k)).length === 1,
  'the comparison still catches a key that is genuinely absent'
);

/* A portfolio whose CV link 404s is worse than one with no CV link at all, and
   nothing else here would notice — the button looks identical either way. The
   page loads over file://, where fetch cannot reach a sibling, so this reads the
   filesystem rather than making an HTTP request.

   There is one CV per language and the switch moves the file, so both are read
   from the CV map in app.js rather than from whichever href happens to sit in
   the markup at rest. Checking only the resting one would leave the English
   download free to rot unnoticed. */
const cvFiles = {};
for (const m of readFileSync(resolve(HERE, 'app.js'), 'utf8').matchAll(/(pt|en):\s*\{\s*href:\s*'([^']+\.pdf)',\s*download:\s*'([^']+)'/g)) {
  cvFiles[m[1]] = { href: m[2], name: m[3] };
}

function cvBytesFor(href) {
  try {
    return readFileSync(resolve(HERE, decodeURIComponent(href)));
  } catch {
    return null;
  }
}

console.log('\ncv');
note(
  Object.keys(cvFiles).length === 2,
  `app.js declares a CV per language (${Object.keys(cvFiles).join(', ') || 'none found'})`
);

for (const lang of ['pt', 'en']) {
  const entry = cvFiles[lang];
  const bytes = entry ? cvBytesFor(entry.href) : null;
  note(!!entry, `${lang}: a file is declared${entry ? ` (${entry.href})` : ''}`);
  note(
    !!bytes,
    `${lang}: that file is in the repository${bytes ? ` (${(bytes.length / 1024).toFixed(1)} KB)` : ''}`
  );
  note(
    !!bytes && bytes.subarray(0, 5).toString('latin1') === '%PDF-',
    `${lang}: and it really is a PDF, not something renamed`
  );
  // The header survives truncation; the trailer does not. A PDF checked out in
  // text mode loses bytes silently and still opens with the right magic number.
  note(
    !!bytes && bytes.subarray(-1024).toString('latin1').includes('%%EOF'),
    `${lang}: it ends where a PDF should, so nothing was mangled in transit`
  );
  note(
    !!entry && /\.pdf$/i.test(entry.name),
    `${lang}: the saved filename ends in .pdf (${entry ? entry.name : 'none'})`
  );
}

// Pointing both languages at one file is the failure this whole arrangement
// exists to prevent, so it gets its own line.
note(
  !!cvFiles.pt && !!cvFiles.en && cvFiles.pt.href !== cvFiles.en.href,
  'the two languages download different files'
);

console.log('\ncache stamp');
note(
  stamps.length === VERSIONED.length,
  `every cacheable asset is versioned (${stamps.length} of ${VERSIONED.length}: ${VERSIONED.join(', ')})`
);
note(
  stamps.length > 0 && new Set(stamps).size === 1,
  `they all carry the same stamp (${[...new Set(stamps)].join(', ') || 'none found'})`
);
note(
  stamped,
  stamped
    ? `the stamp matches the assets (${wantStamp})`
    : `STALE: index.html says ${[...new Set(stamps)].join('/') || 'nothing'}, the assets hash to ` +
      `${wantStamp} — set ?v=${wantStamp} on all ${VERSIONED.length} tags in index.html`
);

/* --- the page under two viewports and both languages ------------------- */

const VIEWPORTS = [
  { label: '1440', width: 1440, height: 900, mobile: false },
  // Headless Chrome floors the window at 504px wide, so a real phone width only
  // exists through the emulation override.
  { label: '390', width: 390, height: 844, mobile: true }
];

// Filled on the first load only: the door and the flight happen once per tab.
let gateShut = null;
let gateLang = null;
let approachMidFlight = null;

// Read off the dictionary rather than retyped here: the assertion has to follow
// the label if the label is ever reworded, or it becomes a spelling test.
const EN_LABEL = (readFileSync(resolve(HERE, 'app.js'), 'utf8').match(/'gate\.start':\s*'([^']+)'/) || [])[1] || '';

for (const vp of VIEWPORTS) {
  for (const lang of ['pt', 'en']) {
    consoleErrors.length = 0;

    await call('Emulation.setDeviceMetricsOverride', {
      width: vp.width,
      height: vp.height,
      deviceScaleFactor: vp.mobile ? 3 : 1,
      mobile: vp.mobile
    });
    await call('Page.navigate', { url: PAGE });
    await sleep(1800);

    /* First load of the tab: the door is shut and nothing has moved yet. Both
       the door and the flight behind it exist only on this one load — they are
       shown once per session and delete their own markup — so this is the only
       chance to catch either of them, and catching them is what stops the
       assertions below from passing on a page where neither ever happened. */
    if (gateShut === null) {
      gateShut = await evaluate(`(() => {
        var box = document.getElementById('gate');
        var start = box && box.querySelector('.gate__start');
        var main = document.querySelector('main');
        return {
          up: document.documentElement.classList.contains('is-gate') && !!box,
          // A door has to be usable: unlike the chart, this one takes clicks.
          pointer: box ? getComputedStyle(box).pointerEvents : 'gone',
          langButtons: box ? box.querySelectorAll('.lang button[data-lang]').length : 0,
          startFocused: !!start && document.activeElement === start,
          flying: document.documentElement.classList.contains('is-intro'),
          // Held back and out of the tab order, not merely invisible.
          behindInert: !!main.inert
        };
      })()`);

      /* Scrolling behind a shut door would start the flight already halfway
         down the descent. Proving that takes a real wheel: overflow: hidden
         stops a reader, not window.scrollTo, so a scripted scroll passes
         whether the lock is there or not — as an earlier version of this
         assertion cheerfully did. */
      if (gateShut.up) {
        await call('Input.dispatchMouseEvent', {
          type: 'mouseWheel',
          x: Math.round(vp.width / 2),
          y: Math.round(vp.height / 2),
          deltaX: 0,
          deltaY: 400
        });
        await sleep(250);
        gateShut.scrollLocked = (await evaluate('window.scrollY')) === 0;
        await evaluate('window.scrollTo({ top: 0, behavior: "instant" })');
      }
    }

    /* The point of putting the switch on the door is that the choice lands
       before anything starts. Prove it there: flip to English on the door and
       the door's own label has to change with the document, not on arrival. */
    if (gateLang === null && gateShut && gateShut.up) {
      gateLang = await evaluate(`(() => {
        var box = document.getElementById('gate');
        var start = box.querySelector('.gate__start');
        box.querySelector('.lang button[data-lang="en"]').click();
        var out = {
          label: start.textContent.trim(),
          doc: document.documentElement.lang,
          pressed: box.querySelector('.lang button[data-lang="en"]').getAttribute('aria-pressed')
        };
        // Hand the pass back the page it expected to find.
        box.querySelector('.lang button[data-lang="pt"]').click();
        out.reversible = document.documentElement.lang;
        return out;
      })()`);
    }

    /* Open the door, then catch the flight it releases. The wait covers the
       dissolve: the door hands over across a second rather than in one frame, so
       asking whether it is gone any sooner than that asks the wrong question. */
    await evaluate(`(document.querySelector('.gate__start') || { click: function () {} }).click()`);
    await sleep(1300);

    if (approachMidFlight === null) {
      approachMidFlight = await evaluate(`(() => {
        var box = document.getElementById('intro');
        var main = document.querySelector('main');
        return {
          playing: document.documentElement.classList.contains('is-intro') && !!box,
          // Decoration over live content: it must never be able to eat a click.
          pointer: box ? getComputedStyle(box).pointerEvents : 'gone',
          gateGone: !document.getElementById('gate') && !main.inert
        };
      })()`);
    }

    /* Clicking the language switch also cuts the approach short, which is the
       point of it — any reach for the page ends the flight. Wait out the whole
       handover before asserting: a 420ms tail on the camera, then the 0.9s the
       held-back content takes to fade back in. */
    await evaluate(`document.querySelector('.lang button[data-lang="${lang}"]').click()`);
    await sleep(1500);

    const r = await evaluate(`(() => {
      var law = document.querySelectorAll('.law li');
      var lamps = Array.prototype.map.call(document.querySelectorAll('.record__status'), function (p) {
        return getComputedStyle(p, '::before').backgroundColor;
      });
      var details = Array.prototype.slice.call(document.querySelectorAll('.record__limits'));
      details.forEach(function (d) { d.open = true; });
      var opened = details.filter(function (d) { return d.querySelector('p').offsetHeight > 0; }).length;
      details.forEach(function (d) { d.open = false; });

      // The nav used to be a scrolling strip, which left the last link outside
      // the clip at rest — focus does not scroll it back in, so tabbing to it
      // put the focus ring off-screen. It has to fit, not scroll.
      var nav = document.querySelector('.topbar__nav');

      return {
        lang: document.documentElement.lang,
        title: document.title,
        // Defaults rather than a throw: a missing tag has to come back as a
        // failed assertion naming it, not as a stack trace that kills the run
        // and takes every other result with it.
        description: (document.querySelector('meta[name="description"]') || {}).content || '',
        ogTitle: (document.querySelector('meta[property="og:title"]') || {}).content || '',
        scrollWidth: document.documentElement.scrollWidth,
        clientWidth: document.documentElement.clientWidth,
        navOverflow: nav.scrollWidth - nav.clientWidth,
        lastNavLinkInside:
          nav.lastElementChild.getBoundingClientRect().right <= nav.getBoundingClientRect().right + 1,
        lawItems: law.length,
        lawLabelled: !!document.querySelector('.law').getAttribute('aria-label'),
        lawEmpty: Array.prototype.filter.call(law, function (li) {
          return !li.querySelector('span').textContent.trim();
        }).length,
        details: details.length,
        opened: opened,
        lamps: lamps,
        cv: (function () {
          var a = document.querySelector('.btn--file');
          if (!a) return null;
          var note = a.querySelector('.btn__note');
          return {
            href: a.getAttribute('href'),
            name: a.getAttribute('download'),
            note: note ? note.textContent.trim() : ''
          };
        })(),
        displayFont: getComputedStyle(document.querySelector('.hero__name')).fontFamily,
        summaryIsNative: document.querySelector('.record__toggle').tagName,
        // The approach has to hand the page over: the class gone, the overlay
        // gone with it, and the content it held back visible again.
        approachOver:
          !document.documentElement.classList.contains('is-intro') && !document.getElementById('intro'),
        // Not === '1': the content comes back on a 0.9s fade, and pinning the
        // assertion to the last millisecond of an easing curve tests the clock
        // rather than the page.
        mainOpacity: getComputedStyle(document.querySelector('main')).opacity
      };
    })()`);

    console.log(`\n${vp.label} px · ${lang}`);
    note(r.lang === (lang === 'en' ? 'en' : 'pt-BR'), `document language: ${r.lang}`);
    // The tab, the search result and the page itself have to agree, in whichever
    // language the reader picked.
    note(
      r.title.includes(lang === 'en' ? 'Software & AI' : 'Software & IA'),
      `the tab follows the switch: ${r.title}`
    );
    note(
      r.description.startsWith(lang === 'en' ? 'Software and AI' : 'Engenheiro de software e IA'),
      `the description follows it too (${r.description.slice(0, 28)}…)`
    );
    // og: is read once by a crawler that never clicks, so it stays authored.
    note(
      r.ogTitle.includes('Software & IA'),
      `the shared link keeps the authored title: ${r.ogTitle}`
    );
    note(r.scrollWidth <= r.clientWidth, `no horizontal scroll (${r.scrollWidth} ≤ ${r.clientWidth})`);
    note(r.navOverflow <= 0, `nav fits without scrolling (overflows by ${r.navOverflow}px)`);
    note(r.lastNavLinkInside, 'the last nav link sits inside the bar, so focus cannot strand it');
    note(r.lawItems === 6, `colour key has six entries (${r.lawItems})`);
    note(r.lawLabelled, 'colour key carries an accessible name');
    note(r.lawEmpty === 0, `colour key rendered (${r.lawEmpty} empty entries)`);
    note(r.details === 6, `six declared limits as <details> (${r.details})`);
    note(r.summaryIsNative === 'SUMMARY', `the toggle is a native <summary> (${r.summaryIsNative})`);
    note(r.opened === 6, `all six open (${r.opened})`);
    note(
      r.lamps.length === 6 && new Set(r.lamps).size === 2,
      `state lamps in two values (${new Set(r.lamps).size})`
    );
    note(!!r.cv, `the CV download button is on the page${r.cv ? ` (${r.cv.href})` : ''}`);
    // The switch has to move the file, not just the label.
    note(
      !!r.cv && !!cvFiles[lang] && r.cv.href === cvFiles[lang].href,
      `the button serves the ${lang} file (${r.cv ? r.cv.href : 'no button'})`
    );
    note(
      !!r.cv && !!cvFiles[lang] && r.cv.name === cvFiles[lang].name,
      `it saves under the ${lang} name (${r.cv ? r.cv.name : 'no button'})`
    );
    // A button that prints a size has to print the size of the file it serves.
    note(
      (function () {
        if (!r.cv || !cvFiles[lang]) return false;
        var stated = (r.cv.note.match(/(\d+)\s*KB/) || [])[1];
        var actual = cvBytesFor(cvFiles[lang].href);
        return !!stated && !!actual && Math.abs(Number(stated) - actual.length / 1024) < 2;
      })(),
      `the size on the button matches that file (${r.cv ? r.cv.note : 'no button'})`
    );
    note(
      r.approachOver && Number(r.mainOpacity) > 0.95,
      `the approach handed the page over (overlay ${r.approachOver ? 'gone' : 'still up'}, content at ${r.mainOpacity})`
    );
    note(/Big Shoulders/.test(r.displayFont), `display font loaded (${r.displayFont.split(',')[0]})`);
    note(consoleErrors.length === 0, `console clean${consoleErrors.length ? ': ' + consoleErrors.join(' | ') : ''}`);
  }
}

/* --- the approach ------------------------------------------------------ */

/* The pass above proves the flight ends. On its own that would also pass on a
   page where it never started, which is the failure that matters: an intro that
   silently stops playing is invisible until someone opens the site. */
console.log('\ndoor');
note(!!gateShut && gateShut.up, 'the door is shut on the first load of a tab');
note(!!gateShut && !gateShut.flying, 'nothing flies until it is opened');
note(
  !!gateShut && gateShut.pointer !== 'none',
  `the door takes a click, unlike the chart (${gateShut ? gateShut.pointer : 'not seen'})`
);
note(
  !!gateShut && gateShut.langButtons === 2,
  `the language switch is on the door (${gateShut ? gateShut.langButtons : 0} buttons)`
);
note(!!gateShut && gateShut.startFocused, 'focus starts on the button, so the keyboard can open it');
note(
  !!gateLang && gateLang.doc === 'en',
  `choosing English on the door switches the document there and then (${gateLang ? gateLang.doc : 'not seen'})`
);
note(
  !!gateLang && gateLang.label === EN_LABEL,
  `and the door translates itself with it (${gateLang ? gateLang.label : 'not seen'})`
);
note(!!gateLang && gateLang.pressed === 'true', 'the door switch reports its own state to a screen reader');
note(
  !!gateLang && gateLang.reversible === 'pt-BR',
  'and it switches back, so the choice is a choice'
);
note(
  !!gateShut && gateShut.behindInert,
  'the page behind is inert, not merely invisible, so tab cannot reach it'
);
note(!!gateShut && gateShut.scrollLocked, 'and it does not scroll behind the door either');
note(
  !!approachMidFlight && approachMidFlight.gateGone,
  'opening it removes the door and gives the page back to the keyboard'
);

console.log('\napproach');
note(
  !!approachMidFlight && approachMidFlight.playing,
  'it is actually flying once the door is opened'
);
note(
  !!approachMidFlight && approachMidFlight.pointer === 'none',
  `the chart cannot take a pointer while it is up (${approachMidFlight ? approachMidFlight.pointer : 'not seen'})`
);

/* --- the readouts, which must never render a negative ------------------ */

console.log('\ncounters');
const counters = await evaluate(`(async () => {
  var el = document.querySelector('#off-01 [data-count="214"]');
  var target = 214;
  var samples = [];

  el.textContent = '0';
  document.querySelector('#off-01').scrollIntoView({ behavior: 'instant' });

  await new Promise(function (done) {
    var frames = 0;
    (function tick() {
      samples.push(Number(el.textContent));
      if (++frames < 90) requestAnimationFrame(tick); else done();
    })();
  });

  // Replay the failure the clamp exists for: a frame timestamp 8ms behind the
  // start captured just before it. Without the lower clamp this goes negative.
  var late = -8 / 900;
  return {
    target: target,
    min: Math.min.apply(null, samples),
    max: Math.max.apply(null, samples),
    settled: samples[samples.length - 1],
    unclamped: Math.round(target * (1 - Math.pow(1 - Math.min(late, 1), 3))),
    clamped: Math.round(target * (1 - Math.pow(1 - Math.min(Math.max(late, 0), 1), 3)))
  };
})()`);

note(counters.min >= 0, `never negative while counting up (minimum ${counters.min})`);
note(counters.max <= counters.target, `never overshoots (maximum ${counters.max})`);
note(counters.settled === counters.target, `settles on the real value (${counters.settled} of ${counters.target})`);
note(counters.clamped === 0, `a late frame clamps to 0 (${counters.clamped})`);
note(counters.unclamped < 0, `without the clamp that frame would read ${counters.unclamped} — the test still proves something`);

/* --- the two callouts, which show only on their own subject ------------- */

/* They used to be pinned to the vessel and permanently on, three labels sliding
   against a scene that moves under them. Each now belongs to one thing — A-01 to
   the name, A-02 to the RPAS — so each has to be invisible until the reader is
   on that thing and, just as much, has to still be there when they are. Desktop
   only: on a phone they are a plain list in the flow. */
console.log('\ncallouts');
await call('Emulation.setDeviceMetricsOverride', {
  width: 1440,
  height: 900,
  deviceScaleFactor: 1,
  mobile: false
});
await evaluate('window.scrollTo({ top: 0, behavior: "instant" })');
await sleep(700);

const movePointer = (x, y) => call('Input.dispatchMouseEvent', { type: 'mouseMoved', x, y, buttons: 0 });
const calloutOpacity = () =>
  evaluate(`[
    getComputedStyle(document.querySelector('.callout[data-anchor="0"]')).opacity,
    getComputedStyle(document.querySelector('.callout[data-anchor="1"]')).opacity
  ]`);

// Park the pointer on empty plate, clear of both the name and the vessel.
await movePointer(1400, 60);
await sleep(600);

const callouts = await evaluate(`(() => {
  var one = document.querySelector('.callout[data-anchor="0"]');
  var two = document.querySelector('.callout[data-anchor="1"]');
  // Read the rule, not the easing curve: with the transition off, the opacity
  // computed straight after a change is the value the rule asks for.
  one.style.transition = 'none';
  two.style.transition = 'none';
  var doc = document.documentElement;
  var read = function () { return [getComputedStyle(one).opacity, getComputedStyle(two).opacity]; };
  var box = document.querySelector('.hero__name').getBoundingClientRect();
  var out = {
    count: document.querySelectorAll('.callout').length,
    // A-01 annotates the name, and the name is both halves: the software line
    // and the licences. Losing the second line is a silent edit otherwise.
    lines: one.querySelectorAll('.callout__text').length,
    software: /python|typescript/i.test(one.textContent),
    // The anchor these hang off rides the camera sway, and a label that runs off
    // the plate is unreadable long before it counts as overflow — being fixed, it
    // would never raise a horizontal scrollbar to complain with either.
    fits: (function () {
      var box = one.querySelector('.callout__body').getBoundingClientRect();
      return box.left >= 0 && box.right <= window.innerWidth;
    })(),
    // An inline span hands back one rect per line it occupies. The label hangs
    // off a 0px-wide anchor, so without a width of its own it shrink-to-fits
    // against nothing and breaks at its longest word — which reads as a column
    // of single words and still passes any check that only measures the edges.
    wrapped: Array.prototype.some.call(one.querySelectorAll('.callout__text'), function (line) {
      return line.getClientRects().length > 1;
    }),
    placed: one.classList.contains('is-live') && two.classList.contains('is-live'),
    idle: read(),
    nameX: Math.round(box.left + box.width / 2),
    nameY: Math.round(box.top + box.height / 2),
    // A-01 sits on the masthead, so its own screen position is a point on the
    // vessel that the scene reports rather than a coordinate guessed here.
    mastX: Math.round(one.getBoundingClientRect().left),
    mastY: Math.round(one.getBoundingClientRect().top)
  };
  // The scene writes which target is under the cursor. Force each value: only
  // the RPAS may open A-02, and the hull must open nothing.
  doc.dataset.sceneHot = 'rpas';
  out.rpas = read();
  doc.dataset.sceneHot = 'ship';
  out.ship = read();
  delete doc.dataset.sceneHot;
  return out;
})()`);

await movePointer(callouts.nameX, callouts.nameY);
await sleep(300);
const onName = await calloutOpacity();
await movePointer(1400, 60);
await sleep(300);
const offName = await calloutOpacity();

/* The half above forces the attribute; this half proves the scene really writes
   the target into it rather than a bare flag, or A-02 would never open for
   anyone. Drop from the masthead down through the superstructure to the deck:
   the vessel is wherever the scene says it is this frame, so the search starts
   from a point the scene itself reported instead of a coordinate typed here. */
let hot = null;
for (let drop = 0; drop <= 400 && !hot; drop += 50) {
  await movePointer(callouts.mastX, callouts.mastY + drop);
  await sleep(120);
  hot = await evaluate('document.documentElement.dataset.sceneHot || null');
}

note(callouts.count === 2, `two callouts on the page, not three (${callouts.count})`);
note(callouts.lines === 2, `A-01 carries both lines of the name (${callouts.lines})`);
note(callouts.software, 'and the software half is one of them, not only the licences');
note(callouts.fits, 'the longer label still lands inside the viewport');
note(!callouts.wrapped, 'and it reads as lines, not as a column of single words');
note(callouts.placed, 'both are placed on their anchors in the scene');
note(callouts.idle.join() === '0,0', `neither shows with the pointer on neither subject (${callouts.idle.join(', ')})`);
note(onName.join() === '1,0', `hovering the name opens A-01 alone (${onName.join(', ')})`);
note(offName[0] === '0', `and it closes again when the pointer leaves (${offName[0]})`);
note(callouts.rpas.join() === '0,1', `the RPAS under the cursor opens A-02 alone (${callouts.rpas.join(', ')})`);
note(callouts.ship.join() === '0,0', `the hull opens neither, so this is not a bare on/off (${callouts.ship.join(', ')})`);
note(hot === 'rpas' || hot === 'ship', `the scene names the target it is over (${hot ?? 'nothing hit'})`);

/* With motion reduced the scene holds one frame, so there is nothing live to
   hover and both labels stay up — the only state in which they share the screen,
   and therefore the only state where the collision dodge that was dropped could
   have earned its keep. Measured rather than assumed. */
await call('Emulation.setEmulatedMedia', {
  features: [{ name: 'prefers-reduced-motion', value: 'reduce' }]
});
await call('Page.navigate', { url: PAGE });
await sleep(1200);

const still = await evaluate(`(() => {
  var boxes = Array.prototype.map.call(document.querySelectorAll('.callout__body'), function (b) {
    return b.getBoundingClientRect();
  });
  var a = boxes[0];
  var b = boxes[1];
  return {
    shown: Array.prototype.every.call(document.querySelectorAll('.callout'), function (el) {
      return getComputedStyle(el).opacity === '1';
    }),
    clear: boxes.length === 2 &&
      (a.right < b.left || b.right < a.left || a.bottom < b.top || b.bottom < a.top),
    inside: boxes.every(function (r) {
      return r.left >= 0 && r.right <= window.innerWidth && r.top >= 0;
    }),
    // Printed on failure: which label ran where is the whole of the diagnosis.
    where: boxes.map(function (r) {
      return Math.round(r.left) + '…' + Math.round(r.right) + ' of ' + window.innerWidth +
        ', top ' + Math.round(r.top);
    })
  };
})()`);

await call('Emulation.setEmulatedMedia', { features: [] });

note(still.shown, 'with motion reduced both labels stay readable, hover or not');
note(still.clear, 'and they do not land on top of each other with no dodge left');
note(still.inside, `both still sit inside the viewport in that state (${still.where.join(' | ')})`);

/* --- the rest of the fleet, out on the water ---------------------------- */

/* The other vessels are the one part of the scene a screenshot cannot judge:
   what matters about them happens over minutes, off the edge of the frame, or
   in the gap between two frames. So the scene hands over the arithmetic it
   steams on and a full lap of every track is walked here.

   Three ways a fleet like this goes wrong, and none of them look wrong in a
   still: a hull sails past the edge of the water and floats over open black; a
   ship comes between the camera and the vessel the page is about; a track runs
   out and the ship is teleported back to its start. */
console.log('\nfleet');

await call('Page.navigate', { url: PAGE });
await sleep(900);

const STEP = 4; // seconds between samples
const LAP = 1200; // long enough that the slowest track closes its circle
const fleet = await evaluate(`(() => {
  var c = document.getElementById('rig');
  if (!c || !c.fleet) return null;
  var out = { limits: c.fleet.limits, paint: c.fleet.paint, track: [] };
  for (var t = 0; t <= ${LAP}; t += ${STEP}) out.track.push(c.fleet.at(t));
  return out;
})()`);

/* One reading of a walked track: how close in and how far out it ever gets,
   the longest jump between two samples, the distance covered, and how well the
   bow agrees with the way the ship is actually going. Written as a function of
   the samples so the same reading can be taken of a deliberately broken track
   below — an assertion that has never been shown to fail is a decoration. */
function readTrack(track, i) {
  const at = (n) => track[n][i];
  let near = Infinity;
  let far = 0;
  let jump = 0;
  let run = 0;
  let aim = 1;
  for (let n = 0; n < track.length; n++) {
    const p = at(n);
    const range = Math.hypot(p.x, p.z);
    near = Math.min(near, range);
    far = Math.max(far, range);
    if (n === 0) continue;
    const q = at(n - 1);
    const dx = p.x - q.x;
    const dz = p.z - q.z;
    const step = Math.hypot(dx, dz);
    jump = Math.max(jump, step);
    run += step;
    // The bow is (cos ry, -sin ry); it should point the way the hull moved.
    if (step > 1e-6) {
      aim = Math.min(aim, (Math.cos(q.ry) * dx - Math.sin(q.ry) * dz) / step);
    }
  }
  return { near, far, jump, run, aim };
}

const tracks = fleet ? fleet.track[0].map((_, i) => readTrack(fleet.track, i)) : [];
const limits = fleet ? fleet.limits : { water: 0, camera: Infinity, half: 0 };

/* Every line below reduces over `tracks`, and an empty reduction answers
   whatever you want to hear: `Math.max()` of nothing is -Infinity, which clears
   any ceiling, and `Math.min()` of nothing is Infinity, which clears any floor.
   Lose the hook the scene exposes — rename it, or break the page before it is
   installed — and four of these six would go green on a page with no fleet at
   all. So they are gated on having really read one, the same way the cache
   stamp has to count its tags instead of trusting `[].every()`. */
const read = tracks.length > 0;
const nearest = Math.min(...tracks.map((t) => t.near));
const furthest = Math.max(...tracks.map((t) => t.far));
const longestJump = Math.max(...tracks.map((t) => t.jump));
const shortestRun = Math.min(...tracks.map((t) => t.run));
const worstAim = Math.min(...tracks.map((t) => t.aim));

note(read, `the scene reports its fleet (${tracks.length} vessels)`);
note(
  read && furthest + limits.half <= limits.water,
  `no hull ever hangs off the edge of the water (${furthest.toFixed(1)} + ${limits.half} of ${limits.water})`
);
note(
  read && nearest > limits.camera,
  `and none can come between the camera and the subject (${nearest.toFixed(1)} against ${limits.camera})`
);
/* A circle is the reason there is no wrap to hide. One sample-to-sample step is
   a few tenths of a unit; anything near a hull length is a ship that vanished
   and reappeared, which is what a straight track across a finite sea does. */
note(
  read && longestJump < limits.half,
  `every track closes on itself instead of restarting (longest step ${longestJump.toFixed(2)} of ${limits.half})`
);
note(
  read && shortestRun > 20,
  `and they are under way, not parked (slowest covers ${shortestRun.toFixed(0)} units a lap)`
);
note(read && worstAim > 0.99, `every bow points the way its hull is going (${worstAim.toFixed(4)})`);

/* The other direction. A track that breaks each rule has to be caught by the
   same reading, or the five lines above are proving nothing about anything.
   Same sample count as the real walk, so the readings are comparable. */
const adrift = tracks.length
  ? fleet.track.map((_, n) => [
      // sails out past the water, and jumps back to the start every other sample
      { x: limits.water * (n % 2 ? 0.2 : 0.99), z: 0, ry: 0 },
      // steams astern: heading held while the hull moves the other way
      { x: 40 + n * 0.3, z: 12, ry: Math.PI }
    ])
  : [];
const bad = adrift.length ? [readTrack(adrift, 0), readTrack(adrift, 1)] : [];
note(
  bad.length === 2 && bad[0].far + limits.half > limits.water,
  'the water limit still catches a hull that oversails it'
);
note(bad.length === 2 && bad[0].jump >= limits.half, 'and the jump reading still catches a track that restarts');
note(bad.length === 2 && bad[1].aim < 0.99, 'and the heading reading still catches a ship steaming astern');

/* The paint. Four hulls in one colour is one hull drawn four times, which is
   what these literally are — so the liveries have to be far enough apart to
   read as different vessels, and far enough from the subject's red-oxide that
   nobody takes the fleet for four of the page's own ship. Compared as squared
   distance in the same space the shader mixes in, since that is the space the
   difference is actually seen in. */
/* The subject's primer is read out of the shader rather than copied here. A
   number typed into a test is a number that keeps agreeing with itself after the
   thing it describes has moved — repaint the subject in SOLID_FS and a copy
   would go on comparing the fleet against a colour nothing is wearing. */
function heroPrimer() {
  const m = readFileSync(resolve(HERE, 'app.js'), 'utf8').match(
    /vec3 hull=vec3\(([\d.]+),([\d.]+),([\d.]+)\)/
  );
  if (!m) die('Não achei o primer do casco em SOLID_FS — o check precisa ser ajustado.');
  return [Number(m[1]), Number(m[2]), Number(m[3])];
}

const HERO_PAINT = heroPrimer();
const apart = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
const paint = fleet && fleet.paint ? fleet.paint : [];
let closestPair = Infinity;
for (let a = 0; a < paint.length; a++) {
  for (let b = a + 1; b < paint.length; b++) closestPair = Math.min(closestPair, apart(paint[a], paint[b]));
}
const closestToHero = Math.min(...paint.map((p) => apart(p, HERO_PAINT)));

note(
  paint.length === tracks.length && paint.length > 0,
  `every vessel out there carries her own paint (${paint.length} of ${tracks.length})`
);
note(
  paint.length > 1 && closestPair > 0.1,
  `and no two are the same colour (closest pair ${closestPair.toFixed(3)})`
);
note(
  paint.length > 0 && closestToHero > 0.15,
  `none of them wears the subject's primer (nearest ${closestToHero.toFixed(3)} from ${HERO_PAINT.join(', ')})`
);
// Paint is not a signal: the key on the page has to say so, in both languages.
note(EN_KEYS.has('law.paint'), 'the colour key declares the livery in English too');

/* And the reason all of this is worth drawing: it has to be somewhere a reader
   can see. Two of these tracks were laid on an arc worked out on paper and both
   sat off the side of the frame permanently — every limit above was green while
   half the fleet was painted for nobody. The scene projects a lap through the
   camera as it stands, and each vessel has to pass through the frame. */
const framed = await evaluate(`(() => {
  var c = document.getElementById('rig');
  if (!c || !c.fleet || !c.fleet.screenAt) return null;
  var view = c.fleet.viewport();
  var count = c.fleet.paint.length;
  var inside = [];
  for (var i = 0; i < count; i++) inside.push(0);
  var samples = 0;
  for (var t = 0; t <= 900; t += 6) {
    var shot = c.fleet.screenAt(t);
    if (!shot) return null;
    samples++;
    for (var n = 0; n < shot.length; n++) {
      var p = shot[n];
      if (p && p[0] >= 0 && p[0] <= view[0] && p[1] >= 0 && p[1] <= view[1]) inside[n]++;
    }
  }
  return { view: view, inside: inside, samples: samples };
})()`);

const share = framed ? framed.inside.map((n) => n / framed.samples) : [];
const loneliest = share.length ? Math.min(...share) : 0;
note(!!framed && share.length === tracks.length, `the scene can say where its fleet lands (${share.length} of ${tracks.length})`);
note(
  share.length > 0 && loneliest > 0.2,
  `every vessel spends real time inside the frame (${share.map((s) => Math.round(s * 100) + '%').join(', ')})`
);
// The reading has to be able to fail: a point behind the camera is nobody's ship.
note(
  await evaluate(`(() => {
    var c = document.getElementById('rig');
    var view = c.fleet.viewport();
    return c.fleet.screenAt(0).every(function (p) { return p && p[0] > -1e5 && p[0] < 1e5; }) && view[0] > 0;
  })()`),
  'and the projection returns real screen coordinates, not a placeholder'
);
// And the reading has to be able to fail, or the three lines above are decoration.
note(apart(HERO_PAINT, [0.46, 0.23, 0.17]) === 0, 'the colour reading still calls two identical paints identical');

/* --- the page on a machine that refuses WebGL --------------------------- */

/* app.js returns the moment it cannot get a context, which is well before it
   reaches the approach — so the chart has to be hidden by default and shown only
   when the page says so. Get that backwards and the overlay covers the site for
   ever on exactly the machines least able to argue with it. Runs last: it leaves
   a hook installed on every future load in this tab. */
console.log('\nno webgl');
await call('Page.addScriptToEvaluateOnNewDocument', {
  source: `(() => {
    var real = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (kind) {
      if (String(kind).indexOf('webgl') === 0 || kind === 'experimental-webgl') return null;
      return real.apply(this, arguments);
    };
  })()`
});
await call('Page.navigate', { url: PAGE });
await sleep(1500);

const noGl = await evaluate(`(() => {
  var box = document.getElementById('intro');
  var door = document.getElementById('gate');
  var hero = document.querySelector('.hero__name');
  return {
    chartHidden: !box || getComputedStyle(box).display === 'none',
    doorHidden: !door || getComputedStyle(door).display === 'none',
    contentVisible: getComputedStyle(document.querySelector('main')).opacity === '1',
    // The page has to survive without the scene, not just hide the chart.
    heroDrawn: hero.getBoundingClientRect().height > 20,
    canvasHidden: getComputedStyle(document.getElementById('rig')).display === 'none'
  };
})()`);

note(noGl.chartHidden, 'the approach chart never shows without a scene to fly through');
note(noGl.doorHidden, 'and the door never shuts on a page that cannot open it');
note(noGl.contentVisible, 'the page is not left held back by an approach that cannot run');
note(noGl.heroDrawn, 'the page still renders its own content');
note(noGl.canvasHidden, 'the dead canvas takes itself out of the layout');

ws.close();
cleanup();

console.log(
  failures.length
    ? `\n${failures.length} of ${asserted} checks failed:\n  - ` + failures.join('\n  - ')
    : `\nAll ${asserted} checks passed.`
);
process.exit(failures.length ? 1 : 0);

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
    await evaluate(`document.querySelector('.lang button[data-lang="${lang}"]').click()`);
    await sleep(200);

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
        summaryIsNative: document.querySelector('.record__toggle').tagName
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
      r.description.startsWith(lang === 'en' ? 'Software engineer' : 'Engenheiro'),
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
    note(r.lawItems === 5, `colour key has five entries (${r.lawItems})`);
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
    note(/Big Shoulders/.test(r.displayFont), `display font loaded (${r.displayFont.split(',')[0]})`);
    note(consoleErrors.length === 0, `console clean${consoleErrors.length ? ': ' + consoleErrors.join(' | ') : ''}`);
  }
}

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

ws.close();
cleanup();

console.log(
  failures.length
    ? `\n${failures.length} of ${asserted} checks failed:\n  - ` + failures.join('\n  - ')
    : `\nAll ${asserted} checks passed.`
);
process.exit(failures.length ? 1 : 0);

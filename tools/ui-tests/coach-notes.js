// An outside coach's commentary (tools/claude-coach --commentary) is kept in "My matches" and shown in the replay viewer's log.
// Plays a computer-v-computer match in test mode (?simtest, served over a local http server), adds two notes, then checks the
// saved file and the viewer.   node tools/ui-tests/coach-notes.js
const { chromium, check, done, ROOT } = require('./lib');
const http = require('http'), fs = require('fs'), path = require('path');

(async () => {
  const srv = http.createServer((q, s) => fs.readFile(path.join(ROOT, 'index.html'), (e, d) => { s.writeHead(200, { 'content-type': 'text/html' }); s.end(d); })).listen(0);
  const port = srv.address().port, browser = await chromium.launch(), page = await browser.newPage(), errors = [];
  page.on('pageerror', e => errors.push(String(e)));
  await page.goto(`http://localhost:${port}/index.html?simtest`);
  await page.evaluate(() => { AI.set(0, true); AI.set(1, true); window.launchMatch('orc', 'human', { replaceOk: true }); });
  let n = 0;
  for (let i = 0; i < 40 && n < 2; i++) {
    await page.waitForTimeout(700);
    n = await page.evaluate(n => {
      const b = document.getElementById('btn-lineup-confirm'); if (b && b.offsetParent) b.click();
      if (!REC.debug().cur || (state.turn[0] || 0) < 1 + n * 2) return n;
      REC.note('Claude', n ? 'Second note.' : "Blitzing their thrower <b>now</b> while the cage forms, it's open."); return n + 1;
    }, n);
  }
  const r = await page.evaluate(() => {
    const file = REC.debug().now(), notes = [];
    file.gameLog.commandArray.forEach(c => c.reportList.reports.forEach(x => { if (x.reportId === 'bludbowlNote') notes.push(x); }));
    FREP.start(file);
    const shown = [];
    FREP.debug().D.frames.forEach(F => (F.lines || []).forEach(l => { if (l[2] === 'note') shown.push(l[1]); }));
    return { notes, shown };
  });
  check(r.notes.length === 2 && r.notes[0].who === 'Claude', 'the saved match keeps both notes', r.notes);
  check(r.shown.length === 2 && /^Claude: Blitzing/.test(r.shown[0]) && /&lt;b&gt;now/.test(r.shown[0]) && /it&#39;s open/.test(r.shown[0]), 'the viewer shows them in full, as text (not HTML)', r.shown);
  check(!errors.length, 'no page errors', errors);
  srv.close();
  await done(browser);
})();

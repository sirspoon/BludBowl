// Claude v the game's AI, to watch: the coach server's ?vs=x page gives Team 1 to brain x and Team 2 to the coach. Starts
// tools/claude-coach/server.js with the random brain, plays a computer-v-computer match in test mode and checks that only
// Team 2's questions reach the server, with the Coach's read in its turn prompts.   node tools/ui-tests/claude-vs.js
const { chromium, check, done, ROOT } = require('./lib');
const { spawn } = require('child_process'), fs = require('fs'), path = require('path');

(async () => {
  const port = 8791, logs = path.join(ROOT, 'tools/claude-coach/logs'), before = new Set(fs.existsSync(logs) ? fs.readdirSync(logs) : []);
  const srv = spawn(process.execPath, [path.join(ROOT, 'tools/claude-coach/server.js'), '--brain', 'random', '--port', String(port)], { stdio: 'ignore' });
  await new Promise(r => setTimeout(r, 800));
  const browser = await chromium.launch(), page = await browser.newPage(), errors = [];
  page.on('pageerror', e => errors.push(String(e)));
  await page.goto(`http://127.0.0.1:${port}/index.html?vs=x&simtest`);
  const aip = await page.evaluate(() => JSON.stringify(window.AIP));
  check(aip === '[{"brain":"x"},{"brain":"dref"}]', 'the page gives Team 1 to brain x and Team 2 to the coach', aip);
  // (simtest: the hello probe's 1.5 s timeout fires at once, so say the server is there by hand)
  await page.evaluate(p => localStorage.setItem('bb-dref-url', 'http://127.0.0.1:' + p), port);
  await page.evaluate(() => { AIX.drefOK = true; AIX.drefName = 'Claude'; AIX.drefRich = true; AI.set(0, true); AI.set(1, true); window.launchMatch('orc', 'woodelf', { replaceOk: true }); });
  for (let i = 0; i < 40; i++) {
    await page.waitForTimeout(500);
    const t = await page.evaluate(() => { const b = document.getElementById('btn-lineup-confirm'); if (b && b.offsetParent) b.click(); return (state.turn[1] || 0) + (state.half - 1) * 8; });
    if (t >= 9) break;
  }
  const files = fs.readdirSync(logs).filter(f => !before.has(f));
  const rows = files.flatMap(f => fs.readFileSync(path.join(logs, f), 'utf8').trim().split('\n').map(l => JSON.parse(l)));
  const turns = rows.filter(r => r.q === 'turn' && /^You coach/.test(r.prompt || ''));   // (a retry logs only its tail)
  check(turns.length > 3, 'the coach was asked for its turns', turns.length);
  check(rows.every(r => r.me == null || r.me === 1), 'only for Team 2', [...new Set(rows.map(r => r.me))]);
  check(turns.every(r => /Coach's read:/.test(r.prompt) && /agile/.test(r.prompt)), "each turn prompt has the Coach's read");
  const mid = rows.filter(r => /is part-way through/.test(r.prompt || ''));   // (v6.45: a player part-way through an action is in the options)
  check(mid.every(r => !/No player can act any more/.test(r.prompt)), 'a player part-way through an action (after "continue") can carry on', `${mid.length} asked`);
  check(!errors.length, 'no page errors', errors);
  files.forEach(f => fs.unlinkSync(path.join(logs, f)));
  srv.kill();
  await done(browser);
})();

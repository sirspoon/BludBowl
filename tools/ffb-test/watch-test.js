// Watch a robot match on the test FFB server in BludBowl's I Like to Watch > Live now (see README.md). Phone size.
// node tools/ffb-test/watch-test.js   (the FFB server must be running on port 22227)
// watch a robot match on our FFB server in BludBowl
const { chromium, openGame, check, done } = require('../ui-tests/lib');
const fs = require('fs'), { spawn } = require('child_process');
(async () => {
  const game = 'w' + Date.now() % 100000;
  const bots = spawn(require('path').join(__dirname, 'pair.sh'), [game, '150'], { stdio: 'ignore', env: Object.assign({}, process.env, { TURN_MS: '5000' }) });
  const b = await chromium.launch();
  const { ctx, page, errors } = await openGame(b, { viewport: { width: 412, height: 860 } });
  await ctx.route('https://cdnjs.cloudflare.com/ajax/libs/lz-string/**', r => r.fulfill({ contentType: 'application/javascript', body: fs.readFileSync(require.resolve('lz-string/libs/lz-string.min.js'), 'utf8') }));
  page.on('console', m => { if (m.type() === 'error') console.log('console:', m.text().slice(0, 200)); });
  await page.waitForTimeout(+process.env.WAIT0 || 3000);
  await page.evaluate(() => { document.getElementById('frep-ask').classList.remove('hidden'); });
  const gid = fs.readFileSync('/tmp/' + game + '.id', 'utf8').trim(); console.log('game id', gid);
  await page.evaluate(g => FLIVE.watch({ server: 'ws://127.0.0.1:22227/command', coach: 'bludbowl', key: 'test', game: g }), gid);
  let st = null;
  for (let i = 0; i < 40; i++) { await page.waitForTimeout(1000); st = await page.evaluate(() => { const d = FLIVE.debug(), D = FREP.debug().D; return { note: document.getElementById('frep-note').textContent, started: d.S && d.S.started, cmds: d.S ? d.S.cmds.size : 0, frames: D ? D.frames.length : 0, at: FREP.debug().at, on: FREP.on() }; }); if (st.started && st.frames > 5) break; }
  console.log(st);
  check(st.started, 'joined as a spectator and got the match so far', st);
  const f1 = st.frames;
  await page.waitForTimeout(25000);
  const st2 = await page.evaluate(() => { const d = FLIVE.debug(), D = FREP.debug().D; return { cmds: d.S.cmds.size, pushed: d.S.pushed, frames: D.frames.length, at: FREP.debug().at, live: document.getElementById('frep-live').textContent, onPitch: state.players.filter(p => p.x >= 0).length, turn: state.turn, log: document.getElementById('message-log').innerText.slice(-300) }; });
  console.log(st2);
  check(st2.frames > f1, 'new moves keep arriving', [f1, st2.frames]);
  check(st2.at >= st2.frames - 4, 'playback keeps up with the match', [st2.at, st2.frames]);
  check(st2.onPitch >= 20, 'players on the pitch', st2.onPitch);
  await page.screenshot({ path: require('../ui-tests/lib').OUT + '/fumbbl-live.png' });
  check(!errors.length, 'no page errors', errors);
  bots.kill();
  await done(b);
})();

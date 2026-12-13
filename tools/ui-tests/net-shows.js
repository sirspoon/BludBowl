// The half-time show and the full-time celebrations in two-device play (v6.58): the host's show sends NET 'show' (with its tempo,
// and for full time the seed for the referee and stampers), and the guest plays it silently when handed that message.
// node tools/ui-tests/net-shows.js [outDir]
const { chromium, OUT, check, done, openGame } = require('./lib');
(async () => {
  const browser = await chromium.launch();
  const { page, errors } = await openGame(browser, { viewport: { width: 900, height: 600 } });
  await page.evaluate(() => { localStorage.setItem('bb-replays', '0'); AI.set(0, true); AI.set(1, true); window.launchMatch('orc', 'human', { replaceOk: true }); });
  await page.waitForTimeout(1500);
  const sent = await page.evaluate(() => {
    const got = []; const s0 = NET.show; NET.show = d => got.push(d);
    VSINTRO.finish && VSINTRO.finish();
    CHEER.show(() => {}); const ht = CHEER.playing(); CHEER.finish();
    state.score = [2, 1]; FULLTIME.show(() => {}); const ft = FULLTIME.playing(); FULLTIME.finish();
    NET.show = s0; return { got, ht, ft };
  });
  check(sent.ht && sent.ft, 'host: both shows play', sent);
  check(sent.got.length === 2 && sent.got[0].k === 'ht' && sent.got[0].bpm > 0, 'host: the half-time show is sent with its tempo', sent.got[0]);
  check(sent.got[1] && sent.got[1].k === 'ft' && Number.isFinite(sent.got[1].seed), 'host: the celebrations are sent with a seed', sent.got[1]);
  // the guest: handed the host's messages as NET would deliver them
  const g = await page.evaluate(d => {
    const got = []; const s0 = NET.show; NET.show = x => got.push(x);
    CHEER.show(null, { quiet: true, bpm: d[0].bpm }); const ht = CHEER.playing();
    return { ht, sentBack: got.length };
  }, sent.got);
  check(g.ht && g.sentBack === 0, 'guest: plays the half-time show when told, and sends nothing back', g);
  await page.waitForTimeout(4000); await page.screenshot({ path: `${OUT}/net-halftime-guest.png` });
  await page.evaluate(d => { CHEER.finish(); FULLTIME.show(null, { quiet: true, bpm: d.bpm, seed: d.seed }); }, sent.got[1]);
  check(await page.evaluate(() => FULLTIME.playing()), 'guest: plays the celebrations when told');
  await page.waitForTimeout(5000); await page.screenshot({ path: `${OUT}/net-fulltime-guest.png` });
  check(!errors.length, 'no page errors', errors.join(' | '));
  await done(browser);
})();

// Full-time celebrations (FULLTIME): after the FULL TIME whistle of a match watched live, the winners celebrate (or both teams, for a
// draw), then the FULL TIME board follows; a tap skips it; never with the cheerleader shows setting off or in ?simtest.
// node tools/ui-tests/full-time.js [outDir]
const { chromium, OUT, check, done, openGame } = require('./lib');
async function toKickoff(page, a, b) {
  await page.evaluate(([a, b]) => { localStorage.setItem('bb-replays', '0'); AI.set(0, true); AI.set(1, true); window.launchMatch(a, b, { replaceOk: true }); }, [a, b]);
  for (let i = 0; i < 300; i++) {
    await page.waitForTimeout(200);
    const ok = await page.evaluate(() => { try { CLOCK.set(16); VSINTRO.finish(); } catch (e) {} const b = document.getElementById('btn-lineup-confirm'); if (b && b.offsetParent) b.click(); return state.turn[0] >= 1 || state.turn[1] >= 1; });
    if (ok) break;
  }
  await page.evaluate(() => { CLOCK.set(1); AI.setPaused(true); ['modal-choice', 'modal-dice', 'modal-roll', 'modal-team-reroll', 'modal-announce'].forEach(id => document.getElementById(id).classList.add('hidden')); });
}
const shown = page => page.evaluate(() => { const e = document.getElementById('fulltime-show'); return !!e && e.style.display === 'flex'; });
const board = page => page.evaluate(() => window.__ftb > 0);   // (fullTimeBoard has been called: in this test other notices from the cut-short match can cover it)
const spy = page => page.evaluate(() => { const o = fullTimeBoard; window.__ftb = 0; fullTimeBoard = function () { window.__ftb++; return o(); }; });
(async () => {
  const browser = await chromium.launch();
  for (const [vp, name] of [[{ width: 1280, height: 800 }, 'desktop'], [{ width: 412, height: 860 }, 'phone']]) {
    const { page, errors } = await openGame(browser, { viewport: vp });
    await toKickoff(page, 'orc', 'human'); await spy(page);
    await page.evaluate(() => { state.score = [2, 1]; triggerGameOver(); });
    await page.waitForTimeout(2500);
    check(await shown(page), `${name}: the celebrations play after the whistle`);
    check(await page.evaluate(() => /win!/.test(document.querySelector('#fulltime-show .ft-h').textContent)), `${name}: the winners' name is up`, await page.evaluate(() => document.querySelector('#fulltime-show .ft-h').textContent));
    check(!(await board(page)), `${name}: the FULL TIME board waits`);
    await page.screenshot({ path: `${OUT}/full-time-${name}-a.png` });
    await page.waitForTimeout(3000); await page.screenshot({ path: `${OUT}/full-time-${name}-b.png` });
    await page.click('#fulltime-show');
    await page.waitForTimeout(700);
    check(!(await shown(page)) && await board(page), `${name}: a tap skips to the FULL TIME board`);
    check(!errors.length, `${name}: no page errors`, errors.join(' | '));
    await page.context().close();
  }
  { // a draw, then the setting off
    const { page, errors } = await openGame(browser, { viewport: { width: 1280, height: 800 } });
    await toKickoff(page, 'goblin', 'dwarf');
    await page.evaluate(() => { state.score = [1, 1]; state.half = 1; triggerGameOver(); });
    await page.waitForTimeout(1500);
    check(await shown(page) && /draw/i.test(await page.evaluate(() => document.querySelector('#fulltime-show .ft-h').textContent)), 'a draw: both teams, "It\'s a draw!"');
    await page.waitForTimeout(6000); await page.screenshot({ path: `${OUT}/full-time-draw.png` });
    await page.evaluate(() => FULLTIME.finish());
    check(!errors.length, 'draw: no page errors', errors.join(' | '));
    await page.context().close();
  }
  {
    const { page } = await openGame(browser, { viewport: { width: 1280, height: 800 } });
    await page.evaluate(() => localStorage.setItem('bb-cheer-show', '0'));
    await toKickoff(page, 'orc', 'human'); await spy(page);
    await page.evaluate(() => { state.score = [0, 1]; triggerGameOver(); });
    await page.waitForTimeout(800);
    check(!(await shown(page)) && await board(page), 'with the cheerleader shows off: straight to the FULL TIME board');
    await page.context().close();
  }
  {
    const { page } = await openGame(browser, { viewport: { width: 1280, height: 800 }, query: '?simtest' });
    await page.evaluate(() => { state.score = [1, 0]; triggerGameOver(); });
    await page.waitForTimeout(500);
    check(!(await shown(page)), '?simtest: never');
    await page.context().close();
  }
  await done(browser);
})();

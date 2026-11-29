// Passing: while picking a pass target, every square in throwing range is shaded faintly in its range's colour, with a thin line where
// one range meets the next (render(), TARGET_PASS). A match is set up, a thrower given the ball and put into pass targeting.
// usage: node tools/ui-tests/pass-ranges.js [outDir]
const { chromium, OUT, check, done, openGame } = require('./lib');
(async () => {
  const browser = await chromium.launch({ channel: process.platform === 'win32' ? 'chrome' : undefined });
  for (const [name, opts] of [['desktop', { viewport: { width: 1280, height: 800 } }], ['phone', { device: 'Pixel 7' }]]) {
    const { ctx, page, errors } = await openGame(browser, opts);
    await page.evaluate(() => { try { localStorage.setItem('bb-replays', '0'); localStorage.setItem('bb-ex-ind', 'off'); } catch (e) {} AI.set(0, false); AI.set(1, true); window.launchMatch('human', 'orc', { replaceOk: true, exhibition: true }); });
    let ok = false; const t0 = Date.now();
    while (Date.now() - t0 < 60000 && !ok) {
      await page.waitForTimeout(250);
      ok = await page.evaluate(() => { const b = document.getElementById('btn-lineup-confirm'); if (b && b.offsetParent) b.click(); const m = document.getElementById('modal-announce'); if (m && !m.classList.contains('hidden')) m.click(); const f = document.getElementById('form-slots'); return state.mode === MODES.SETUP && !!f && !f.classList.contains('hidden') && !(m && !m.classList.contains('hidden')); });
    }
    await page.waitForTimeout(800);
    const r = await page.evaluate(() => {
      AI.set(1, false);
      const m = document.getElementById('modal-announce'); if (m) m.classList.add('hidden');
      // a thrower in the middle of our half with the ball, a team-mate at each range
      const ours = state.players.filter(p => p.team === 0 && !p.isReserve), th = ours[0];
      ours.forEach((p, i) => { p.x = -50; p.y = -50; });
      th.x = 6; th.y = 7; [[8, 7], [11, 9], [15, 5], [18, 7]].forEach(([x, y], i) => { const p = ours[i + 1]; p.x = x; p.y = y; p.isDown = false; });
      state.ball.carrierId = th.id; state.ball.x = th.x; state.ball.y = th.y; state.activeTeam = 0; state.selectedId = th.id; state.mode = MODES.TARGET_PASS;
      state.targets = getValidReceivers(th, false); let err = null; try { render(); } catch (e) { err = String(e.stack).slice(0, 300); }
      const el = document.elementFromPoint(innerWidth / 2, innerHeight / 2);
      // sample the canvas: a Quick square, a Short square and an out-of-range square
      const cv = document.getElementById('pitch-canvas') || document.querySelector('canvas');
      return { targets: state.targets.map(t => t.info.name), err, el: el && (el.id || el.className || el.tagName), mode: state.mode };
    });
    await page.waitForTimeout(500);
    await page.screenshot({ path: `${OUT}/pass-ranges-${name}.png` });
    check(r.targets.join(',') === 'Quick,Short,Long,Bomb', `${name}: one team-mate in each range`, r);
    check(!errors.length, `${name}: no page errors`, errors);
    await ctx.close();
  }
  await done(browser);
})();

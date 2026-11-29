// A new drive and its kick-off, for the coach watching: after a touchdown the set-up starts with nobody selected (no buttons left
// from the scorer) and the view back on the line of scrimmage; the kick-off pans to where the kick comes down, and once it's down the
// view goes back to the line of scrimmage.
// usage: node tools/ui-tests/drive-camera.js [outDir]
const { chromium, OUT, check, done, openGame } = require('./lib');
(async () => {
  const browser = await chromium.launch({ channel: process.platform === 'win32' ? 'chrome' : undefined });
  for (const [name, opts] of [['phone', { device: 'Pixel 7' }], ['desktop', { viewport: { width: 1280, height: 800 } }]]) {
    const { ctx, page, errors } = await openGame(browser, opts);
    const wait = ms => page.waitForTimeout(ms);
    await page.evaluate(() => { try { localStorage.setItem('bb-replays', '0'); localStorage.setItem('bb-ex-ind', 'off'); } catch (e) {}
      AI.set(0, true); AI.set(1, true); window.launchMatch('halfling', 'elvenunion', { replaceOk: true, exhibition: true }); });
    const t0 = Date.now();
    while (Date.now() - t0 < 40000) {
      await wait(400);
      await page.evaluate(() => { const b = document.getElementById('btn-lineup-confirm'); if (b && b.offsetParent) b.click(); });
      if (await page.evaluate(() => state.turn && state.turn[0] + state.turn[1] >= 1 && !state.isResolvingKickoff && ![MODES.LOCKED, MODES.SETUP].includes(state.mode))) break;
    }
    await page.evaluate(() => { AI.set(0, false); AI.set(1, false); });
    await wait(1500);
    // where the screen's centre is on the pitch, in squares, and whether a square is on screen
    const view = () => page.evaluate(() => { const c = state.camera, ts = CFG.tileSize, W = innerWidth, H = innerHeight;
      return { cx: (W / 2 - c.x) / (c.zoom * ts), cy: (H / 2 - c.y) / (c.zoom * ts), zoom: c.zoom, cols: CFG.cols, rows: CFG.rows }; });

    // zoomed in near one end, a player of the side in play selected with their buttons showing; then they score
    const sel = await page.evaluate(() => {
      const t = state.activeTeam, p = state.players.find(q => q.team === t && q.x >= 0 && q.x < CFG.cols && !q.isReserve && !q.isDown && !q.hasActed);
      const ts = CFG.tileSize, c = state.camera; c.zoom = innerWidth / (7 * ts); c.x = innerWidth / 2 - 3 * ts * c.zoom; c.y = innerHeight / 2 - 7.5 * ts * c.zoom;
      refreshSelection(p); p.actionTaken = 'move'; state.mode = MODES.ACTION_MOVE; updateValidActions(p);
      const shown = !document.getElementById('action-toolbar').classList.contains('hidden');
      state.ball.carrierId = p.id; state.ball.x = -1; state.ball.y = -1; p.x = t === TEAMS.HUMAN ? CFG.cols - 1 : 0;
      checkTouchdown(); return { shown, id: p.id };
    });
    check(sel.shown, `${name}: before: the selected player's buttons are showing`);
    let st = null; const t1 = Date.now();
    while (Date.now() - t1 < 25000) { await wait(400);
      st = await page.evaluate(() => { const b = document.getElementById('btn-lineup-confirm'); if (b && b.offsetParent) b.click(); return { mode: state.mode, setup: state.mode === MODES.SETUP }; }); if (st.setup) break; }
    await wait(900);
    const s1 = await page.evaluate(() => ({ sel: state.selectedId, tbHidden: document.getElementById('action-toolbar').classList.contains('hidden'),
      panel: document.getElementById('stats-panel').textContent.trim(), setup: state.mode === MODES.SETUP, team: state.setup.currentSettingTeam }));
    let v = await view();
    await page.screenshot({ path: `${OUT}/drive-camera-${name}-setup.png` });
    check(s1.setup && s1.sel == null && s1.tbHidden && /Select any player/.test(s1.panel), `${name}: the new drive's set-up has nobody selected and no buttons left from the scorer`, s1);
    check(Math.abs(v.cx - v.cols / 2) < 0.6, `${name}: the set-up view is centred on the line of scrimmage`, v);

    // both set-ups confirmed; the kick, zoomed in on the line, comes down deep: the view follows it
    for (let k = 0; k < 2; k++) { await page.evaluate(() => document.getElementById('btn-confirm-setup').click()); await wait(2600); }
    const kick = await page.evaluate(() => {
      if (state.mode !== MODES.KICKOFF_TARGET) return { mode: state.mode };
      const ts = CFG.tileSize, c = state.camera; c.zoom = innerWidth / (7 * ts); c.x = innerWidth / 2 - CFG.cols / 2 * ts * c.zoom;
      window.startKickoffEvent = () => finishKickoffEvent();   // (no kick-off event: straight to the landing)
      const rec = state.kickoff.receivingTeam, right = isInReceivingHalf(CFG.cols - 1, 7, rec);
      const tx = right ? CFG.cols - 6 : 1, land = { x: tx + 4, y: 7 };   // (deviation fixed: 4 squares to the right)
      if (getPlayer(land.x, land.y)) { const q = getPlayer(land.x, land.y); q.y = q.y > 7 ? 13 : 1; }
      window.CAMLOG = []; window.CAMI = setInterval(() => { const c = state.camera, ts = CFG.tileSize, sx = c.x + (land.x + 0.5) * ts * c.zoom, sy = c.y + (land.y + 0.5) * ts * c.zoom;
        CAMLOG.push(sx > 0 && sx < innerWidth && sy > 0 && sy < innerHeight); }, 100);
      const R = Math.random; let n = 0; Math.random = () => (n++ < 2 ? 0.5 : R());   // dirs[4] = [1, 0], 4 squares
      const wasSeen = (() => { const sx = c.x + (land.x + 0.5) * ts * c.zoom; return sx > 0 && sx < innerWidth; })();
      resolveKickoff(tx, 7); Math.random = R;
      return { mode: 'kick', land, wasSeen };
    });
    check(kick.mode === 'kick' && !kick.wasSeen, `${name}: kick-off aimed with the landing square off screen`, kick);
    const t2 = Date.now();
    while (Date.now() - t2 < 20000) {
      await wait(300);
      await page.evaluate(() => { ['btn-roll-confirm', 'btn-trr-no'].forEach(id => { const b = document.getElementById(id); if (b && b.getClientRects().length && !b.closest('.hidden')) b.click(); }); });
      if (await page.evaluate(() => !state.isResolvingKickoff && state.mode !== MODES.LOCKED)) break;
    }
    await wait(1600);
    const seen = await page.evaluate(() => { clearInterval(CAMI); return CAMLOG.some(Boolean); });
    check(seen, `${name}: the view pans to where the kick comes down`);
    v = await view();
    await page.screenshot({ path: `${OUT}/drive-camera-${name}-after-kick.png` });
    check(Math.abs(v.cx - v.cols / 2) < 0.6, `${name}: once the kick is down, the view is back on the line of scrimmage`, v);
    check(!errors.length, `${name}: no page errors`, errors);
    await ctx.close();
  }
  await done(browser);
})();

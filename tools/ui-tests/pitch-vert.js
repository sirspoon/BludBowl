// Settings > Pitch direction "Up and down" (VIEW in index.html): the canvas is turned a quarter left, the whole pitch fits on a phone
// held upright, a tap on a player's square (by touch and by mouse) selects that player, a drag pans the right way, the players and
// the pitch text stand upright, and "Across" puts everything back. Phone portrait / landscape and desktop; Auto follows the screen.
// usage: node tools/ui-tests/pitch-vert.js [outDir]
const { chromium, OUT, check, done, openGame } = require('./lib');
(async () => {
  const browser = await chromium.launch({ channel: process.platform === 'win32' ? 'chrome' : undefined });
  for (const [name, opts, pref] of [['phone', { device: 'Pixel 7' }, '1'], ['phone-auto', { device: 'Pixel 7' }, 'auto'], ['landscape', { viewport: { width: 880, height: 400 } }, '1'], ['desktop', { viewport: { width: 1280, height: 800 } }, '1']]) {
    const { ctx, page, errors } = await openGame(browser, opts);
    const wait = ms => page.waitForTimeout(ms);
    await page.evaluate(pref => { try { localStorage.setItem('bb-replays', '0'); localStorage.setItem('bb-ex-ind', 'off'); localStorage.setItem('bb-pitch-vert', pref); } catch (e) {}
      VIEW.set(pref); AI.set(0, false); AI.set(1, false); window.launchMatch('human', 'orc', { replaceOk: true, exhibition: true }); }, pref);
    const t0 = Date.now();
    while (Date.now() - t0 < 30000) {
      await wait(400);
      await page.evaluate(() => { const b = document.getElementById('btn-lineup-confirm'); if (b && b.offsetParent) b.click(); const v = document.getElementById('vs-intro'); if (v && v.style.display === 'block') v.click(); });
      if (await page.evaluate(() => state.mode === MODES.SETUP && !VSINTRO.playing())) break;
    }
    await wait(2500);   // (the curtain lifts)
    const info = await page.evaluate(() => {
      const r = canvas.getBoundingClientRect(), ts = CFG.tileSize, c = state.camera, z = c.zoom;
      const a = VIEW.out(c.x, c.y), b = VIEW.out(c.x + CFG.cols * ts * z, c.y + CFG.rows * ts * z);   // the pitch's corners on the real screen
      return { vert: VIEW.vert, W: innerWidth, H: innerHeight, cw: r.width, ch: r.height, x0: Math.min(a.x, b.x), x1: Math.max(a.x, b.x), y0: Math.min(a.y, b.y), y1: Math.max(a.y, b.y), mode: state.mode };
    });
    const wantVert = pref === '1' || info.H > info.W;
    check(info.vert === wantVert, `${name}: up and down is ${wantVert ? 'on' : 'off'}`, info);
    check(Math.abs(info.cw - info.W) < 2 && Math.abs(info.ch - info.H) < 2, `${name}: the turned canvas fills the screen`, info);
    if (wantVert) check(info.x0 >= -1 && info.x1 <= info.W + 1 && info.y0 >= 0 && info.y1 <= info.H && info.y1 - info.y0 > info.x1 - info.x0, `${name}: the whole pitch is on screen, standing up and down`, info);
    // a tap on a player of the side in play selects them
    const tgt = await page.evaluate(() => {
      const p = state.players.find(q => q.team === state.activeTeam && q.x >= 0 && q.x < CFG.cols && !q.isReserve && !q.isDown); if (!p) return null;
      const ts = CFG.tileSize, c = state.camera, o = VIEW.out(c.x + (p.x + 0.5) * ts * c.zoom, c.y + (p.y + 0.5) * ts * c.zoom); refreshSelection(null);
      return { id: p.id, x: o.x, y: o.y };
    });
    if (!check(!!tgt, `${name}: a player to tap`, info)) { await ctx.close(); continue; }
    if (opts.device) await page.touchscreen.tap(tgt.x, tgt.y); else await page.mouse.click(tgt.x, tgt.y);
    await wait(400);
    check(await page.evaluate(id => state.selectedId === id, tgt.id), `${name}: tapping the player's square selects them`, tgt);
    await wait(300); await page.screenshot({ path: `${OUT}/pitch-vert-${name}.png` });
    if (wantVert) {   // zoomed out: the stands and dugouts round the pitch
      await page.evaluate(() => { const c = state.camera; c.zoom *= 0.6; const W = VIEW.W(), H = VIEW.H(), ts = CFG.tileSize; c.x = W / 2 - CFG.cols * ts * c.zoom / 2; c.y = H / 2 - CFG.rows * ts * c.zoom / 2; });
      await wait(300); await page.screenshot({ path: `${OUT}/pitch-vert-${name}-stadium.png` });
    }
    // a mouse drag moves the pitch with the pointer
    const c0 = await page.evaluate(() => { const ts = CFG.tileSize, c = state.camera; return VIEW.out(c.x + 5 * ts * c.zoom, c.y + 5 * ts * c.zoom); });
    await page.mouse.move(info.W / 2, info.H / 2); await page.mouse.down(); await page.mouse.move(info.W / 2 + 30, info.H / 2 + 50, { steps: 5 }); await page.mouse.up();
    const c1 = await page.evaluate(() => { const ts = CFG.tileSize, c = state.camera; return VIEW.out(c.x + 5 * ts * c.zoom, c.y + 5 * ts * c.zoom); });
    check(c1.x - c0.x > 20 && c1.x - c0.x < 33 && c1.y - c0.y > 20 && c1.y - c0.y < 53,   // (a little less where the view meets its edge)
       `${name}: a drag moves the pitch with the pointer`, { c0, c1 });
    // a pass close-up (PASSFX, its own stage over the pitch) plays through: the ball flies smoothly and ends in the catcher's hands
    if (wantVert) {
      const rp = page.evaluate(() => new Promise(res => {
        const on = state.players.filter(p => p.x >= 0 && !p.isDown), a = on.filter(p => p.team === 0), T = a[0], Cc = a[1];
        const r = { kind: 'pass', team: 0, players: [{ id: T.id, x: 5, y: 7 }, { id: Cc.id, x: 12, y: 5 }], gb: { id: T.id }, thr: T.id, tgt: { x: 12, y: 5 }, land: { x: 12, y: 5 }, res: 'ok', catch: { id: Cc.id, ok: true } };
        const out = [], t0 = performance.now();
        const f = () => { const b = PASSFX.ball(); if (b) out.push(Object.assign({}, b)); if (PASSFX.busy() && performance.now() - t0 < 20000) requestAnimationFrame(f); else res(out); };
        PASSFX.play(r, 0, null); requestAnimationFrame(f);
      }));
      await wait(2200); await page.screenshot({ path: `${OUT}/pitch-vert-${name}-replay.png` });
      const fr = await rp;
      let jump = 0; for (let i = 1; i < fr.length; i++) if (fr[i].held !== fr[i - 1].held) jump = Math.max(jump, Math.hypot(fr[i].x - fr[i - 1].x, fr[i].y - fr[i - 1].y));
      check(fr.length > 20 && fr[fr.length - 1].held && jump < 12, `${name}: a pass replay plays through, the ball ending in the catcher's hands`, { frames: fr.length, jump: +jump.toFixed(1) });
    }
    // back to Across
    await page.evaluate(() => { VIEW.set(''); resizeCanvas(); });
    await wait(300);
    const back = await page.evaluate(() => ({ vert: VIEW.vert, tr: canvas.style.transform, w: canvas.getBoundingClientRect().width, W: innerWidth }));
    check(!back.vert && !back.tr && Math.abs(back.w - back.W) < 2, `${name}: Across puts the pitch back`, back);
    check(!errors.length, `${name}: no page errors`, errors);
    await ctx.close();
  }
  await done(browser);
})();

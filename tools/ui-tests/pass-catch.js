// Pass close-ups: the ball's flight ends exactly in the catcher's (or interceptor's) hands, and leaves the thrower's.
// Stages a pass, a pass that's intercepted and a kick-off catch in PASSFX, samples where the ball is drawn every frame, and checks
// it never jumps on screen when it changes hands. node tools/ui-tests/pass-catch.js [outDir]
const { chromium, check, done, openGame } = require('./lib');
(async () => {
  const browser = await chromium.launch();
  const { ctx, page, errors } = await openGame(browser);
  await page.evaluate(() => { AI.set(0, true); AI.set(1, true); window.launchMatch('human', 'orc', { replaceOk: true, exhibition: true }); });
  await page.waitForTimeout(2500); await page.click('#btn-lineup-confirm').catch(() => {});
  for (let i = 0; i < 60; i++) { await page.waitForTimeout(1000); if (await page.evaluate(() => state.players.filter(p => p.x >= 0).length >= 20)) break; }
  await page.evaluate(() => { AI.set(0, false); AI.set(1, false); });
  const run = (kind) => page.evaluate(kind => new Promise(res => {
    const on = state.players.filter(p => p.x >= 0 && !p.isDown), a = on.filter(p => p.team === 0), b = on.filter(p => p.team === 1);
    const T = a[0], Cc = a[1], I = b[0];
    // place them: thrower, catcher 7 squares on, an interceptor beside the line half-way
    const P = [{ id: T.id, x: 5, y: 7 }, { id: Cc.id, x: 12, y: 5 }, { id: I.id, x: 8, y: 7 }];
    const r = { kind: kind === 'kick' ? 'kick' : 'pass', team: 0, players: P, gb: { id: T.id }, thr: T.id, tgt: { x: 12, y: 5 }, land: { x: 12, y: 5 }, res: 'ok', catch: { id: Cc.id, ok: true } };
    if (kind === 'int') r.int = { id: I.id, ok: true };
    if (kind === 'kick') { r.gb = { x: 5, y: 7 }; r.thr = T.id; }
    const out = [], t0 = performance.now();
    const f = () => { const s = PASSFX.ball(); if (s) out.push(Object.assign({}, s)); if (PASSFX.busy() && performance.now() - t0 < 20000) requestAnimationFrame(f); else res(out); };
    PASSFX.play(r, 0, null); requestAnimationFrame(f);
  }), kind);
  for (const kind of ['pass', 'int', 'kick']) {
    const fr = await run(kind);
    let worst = 0, at = -1, flightMax = 0;
    for (let i = 1; i < fr.length; i++) {
      const d = Math.hypot(fr[i].x - fr[i - 1].x, fr[i].y - fr[i - 1].y);
      if (fr[i].held !== fr[i - 1].held) { if (d > worst) { worst = d; at = i; } }
      else if (!fr[i].held) flightMax = Math.max(flightMax, d);
    }
    const changes = fr.filter((x, i) => i && x.held !== fr[i - 1].held).length;
        check(changes >= (kind === 'kick' ? 1 : 2) && worst < 6, `${kind}: the ball changes hands without a jump`, { changes, worstPx: +worst.toFixed(1), frames: fr.length, biggestFlightStep: +flightMax.toFixed(1) });
    await page.waitForTimeout(600);
  }
  check(!errors.length, 'no page errors', errors);
  await ctx.close();
  await done(browser);
})();

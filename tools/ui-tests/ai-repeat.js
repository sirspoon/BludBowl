// Brain x asked the same question twice from the same position gives the same answer (v6.06). Its decisions used to depend on
// leftovers: stores worked out for a made-up board or a different set of players set aside (sw4Memo, supCtx), and - fixed by
// psFix - plans' allowances for the turn spent by asks that the turn planner then set aside. Plays brain x v brain x, stops at
// decision points and asks three times with AI.debugX.choosePure (the planner's state put back after each); all three must agree.
// On a mismatch it prints what in the AI's memory (AI.debugX.mem) differed before the asks - where to look for the leak.
// usage: node tools/ui-tests/ai-repeat.js [outDir]
const { chromium, check, done, openGame } = require('./lib');
(async () => {
  const browser = await chromium.launch({ channel: process.platform === 'win32' ? 'chrome' : undefined });
  const run = async (cfg, want) => {
    const { ctx, page, errors } = await openGame(browser, { viewport: { width: 1280, height: 800 }, query: '?simtest' });
    const wait = ms => page.waitForTimeout(ms);
    await page.evaluate(() => { try { localStorage.setItem('bb-replays', '0'); } catch (e) {}
      window.AIP = [{ brain: 'x' }, { brain: 'x' }]; AI.set(0, true); AI.set(1, true); window.launchMatch('classic:human', 'classic:human', { replaceOk: true, exhibition: true }); });
    const t0 = Date.now();
    while (Date.now() - t0 < 60000) {
      await wait(300);
      await page.evaluate(() => { const b = document.getElementById('btn-lineup-confirm'); if (b && b.offsetParent) b.click(); });
      if (await page.evaluate(() => state.turn && state.turn[0] + state.turn[1] >= 1 && !state.isResolvingKickoff && ![MODES.LOCKED, MODES.SETUP].includes(state.mode))) break;
    }
    let n = 0, bad = 0; const ex = [];
    for (let k = 0; k < 40 && n < want; k++) {
      await wait(250 + Math.random() * 700);
      if (!(await page.evaluate(() => state.turn && state.turn[0] + state.turn[1] >= 1 && !state.isResolvingKickoff))) continue;
      await page.evaluate(() => { AI.set(0, false); AI.set(1, false); });
      let ok = false;
      for (let j = 0; j < 30 && !ok; j++) {
        await wait(200);
        ok = await page.evaluate(() => state.mode === MODES.IDLE && !state.isResolvingKickoff);
        if (!ok) await page.evaluate(() => { const t = state.activeTeam; AI.set(t, true); setTimeout(() => AI.set(t, false), 120); });
      }
      if (!ok) { await page.evaluate(() => { AI.set(0, true); AI.set(1, true); }); continue; }
      const r = await page.evaluate(cfg => {
        const me = state.activeTeam;
        const desc = pl => { if (!pl) return 'none'; let sq = ''; try { const p = getPlayerById(pl.pid); const m = pl.pick && p ? pl.pick(getValidMoves(p), p) : null; sq = m ? m.x + ',' + m.y : ''; } catch (e) { sq = 'err'; } return [pl.pid, pl.kind, pl.target || '', sq].join('/'); };
        const mems = [];
        const ask = () => { window.AIP[me] = cfg; mems.push(AI.debugX.mem()); try { return desc(AI.debugX.choosePure()); } catch (e) { return 'ERR ' + e.message; } };
        const a = [ask(), ask(), ask()];
        window.AIP[me] = { brain: 'x' };
        // what in the AI's memory differed before the asks (the leak, when the answers differ)
        const changed = Object.keys(mems[0]).filter(k => mems[0][k] !== mems[1][k] || mems[1][k] !== mems[2][k]).map(k => k + ': ' + mems.map(m => String(m[k]).slice(0, 160)).join(' / '));
        a.changed = changed;
        return { a, changed };
      }, cfg);
      n++;
      const A = r.a;
      if (A[0] !== A[1] || A[1] !== A[2]) { bad++; if (ex.length < 4) ex.push(A.join(' | ') + ' || ' + r.changed.join(' ;; ')); }
      await page.evaluate(() => { AI.reset(); AI.start(); AI.set(0, true); AI.set(1, true); });
    }
    check(!errors.length, `${JSON.stringify(cfg)}: no page errors`, errors);
    await ctx.close();
    return { n, bad, ex };
  };
  const a = await run({ brain: 'x' }, 25);
  console.log('fixed:', JSON.stringify(a));
  check(a.n >= 10, 'enough decision points asked', a.n);
  check(a.bad === 0, 'brain x: three asks of each decision agree', a);
  await done(browser);
})();

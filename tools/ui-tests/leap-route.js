// Jumping in a route (getValidMoves: o.jump 'only', planRoute): a player two squares from a fallen opponent presses "Jump over
// fallen player", taps the square beyond and the route shown jumps over him (it used to walk round); the move then jumps. Also
// Fumblerooski in a Blitz (the ball stays in the square left), and the computer's target alone marked (aiMark: an opponent only).
// usage: node tools/ui-tests/leap-route.js [outDir]
const { chromium, OUT, check, done, openGame } = require('./lib');
(async () => {
  const browser = await chromium.launch({ channel: process.platform === 'win32' ? 'chrome' : undefined });
  for (const [name, opts] of [['desktop', { viewport: { width: 1280, height: 800 } }], ['phone', { device: 'Pixel 7' }]]) {
    const { ctx, page, errors } = await openGame(browser, opts);
    await page.evaluate(() => { try { localStorage.setItem('bb-replays', '0'); localStorage.setItem('bb-ex-ind', 'off'); localStorage.setItem('bb-two-tap', '1'); } catch (e) {} AI.set(0, false); AI.set(1, true); window.launchMatch('human', 'orc', { replaceOk: true, exhibition: true }); });
    let ok = false; const t0 = Date.now();
    while (Date.now() - t0 < 60000 && !ok) {
      await page.waitForTimeout(250);
      ok = await page.evaluate(() => { const b = document.getElementById('btn-lineup-confirm'); if (b && b.offsetParent) b.click(); const m = document.getElementById('modal-announce'); if (m && !m.classList.contains('hidden')) m.click(); const f = document.getElementById('form-slots'); return state.mode === MODES.SETUP && !!f && !f.classList.contains('hidden') && !(m && !m.classList.contains('hidden')); });
    }
    await page.waitForTimeout(800);
    // a mover at (7,7) next to a fallen orc at (8,7) (v6.80: the Jump button only jumps from where they stand): the square beyond him is (9,7); walking round is safe, so the plain route goes round
    const r = await page.evaluate(() => {
      AI.set(1, false);
      const m = document.getElementById('modal-announce'); if (m) m.classList.add('hidden');
      state.players.forEach(p => { if (!p.isReserve) { p.x = -50; p.y = -50; } });
      const mv = state.players.find(p => p.team === 0 && !p.isReserve), orc = state.players.find(p => p.team === 1 && !p.isReserve);
      mv.x = 7; mv.y = 7; mv.hasActed = false; mv.remainingMA = mv.ma; mv.rushes = 2; mv.actionTaken = 'move'; mv.isDown = false;
      orc.x = 8; orc.y = 7; orc.isDown = true;
      state.ball.carrierId = null; state.ball.x = 20; state.ball.y = 2;
      state.activeTeam = 0; state.selectedId = mv.id; state.mode = MODES.ACTION_MOVE; state.jumpArmed = false; state.movePlan = null;
      updateValidActions(mv); updateUI(mv); render();
      const plain = state.moves.find(q => q.x === 9 && q.y === 7);
      const jb = document.getElementById('btn-action-jump');
      const out = { plainJumps: !!(plain && plain.path.some(s => s.jump)), plainProb: plain && plain.prob, btn: !jb.classList.contains('hidden'), label: jb.textContent };
      jb.click();
      const jm = state.moves.find(q => q.x === 9 && q.y === 7);
      out.armed = state.jumpArmed; out.jumpMove = !!(jm && jm.path.some(s => s.jump)); out.allJump = state.moves.every(q => q.path.some(s => s.jump)); out.nMoves = state.moves.length;
      handleGridClick(9, 7); render();
      const P = state.movePlan; out.plan = P ? P.path.map(s => (s.jump ? 'J' : '') + s.x + ',' + s.y).join(' ') : null;
      out.notLanding = state.moves.filter(q => !q.path[q.path.length - 1].jump || q.path.filter(s => s.jump).length > 1).map(q => q.x + ',' + q.y); out.jStep = P && P.steps.some(s => s.j && !s.d);
      window.__mv = mv.id;
      return out;
    });
    await page.waitForTimeout(400);
    await page.screenshot({ path: `${OUT}/leap-route-${name}-plan.png` });
    check(!r.plainJumps && r.plainProb === 100, `${name}: the plain route to the square beyond walks round (safe)`, r);
    check(r.btn && /Jump over fallen player/.test(r.label), `${name}: the Jump button shows next to the fallen player`, r);
    check(r.armed && r.jumpMove && r.allJump && r.nMoves === 3, `${name}: armed, just the three squares beyond him, one jump from where they stand`, r);
    check(r.plan && r.plan.includes('J9,7'), `${name}: the route shown after the first tap jumps over him`, r);
    check(!r.notLanding.length && r.jStep, `${name}: armed, the squares offered are where one jump lands (v6.78); the route's jump step is a J, not a D`, r.notLanding);
    // the second tap: it goes (roll the jump if the dice ask)
    await page.evaluate(() => handleGridClick(9, 7));
    for (let i = 0; i < 80; i++) {
      await page.waitForTimeout(150);
      const fin = await page.evaluate(() => { const b = document.getElementById('btn-roll-confirm'); if (b && b.getClientRects().length) b.click(); const ty = document.getElementById('btn-trr-yes'); if (ty && ty.getClientRects().length) ty.click(); const p = getPlayerById(window.__mv); return ((p.x === 9 && p.y === 7) || p.isDown) && state.pathData && state.pathData.done && state.mode !== MODES.LOCKED; });
      if (fin) break;
    }
    const after = await page.evaluate(() => { const p = getPlayerById(window.__mv); return { x: p.x, y: p.y, down: p.isDown, ma: p.remainingMA, mode: state.mode, pend: !!state.pendingRoll, pd: state.pathData && { i: state.pathData.stepIndex, n: state.pathData.path.length, done: state.pathData.done }, vis: [...document.querySelectorAll('[id^=modal]')].filter(e => !e.classList.contains('hidden') && e.getClientRects().length).map(e => e.id) }; });
    check(after.x === 9 && after.y === 7, `${name}: the move jumps over to the square beyond (or falls trying)`, after);

    // Fumblerooski in a Blitz: armed, the ball stays where the player stood
    const f = await page.evaluate(() => {
      const fb = state.players.filter(p => p.team === 0 && p.id !== window.__mv)[0];
      state.players.forEach(p => { if (p.team === 1 && !p.isReserve) { p.x = -50; p.y = -50; } });
      fb.x = 4; fb.y = 3; fb.isDown = false; fb.hasActed = false; fb.remainingMA = fb.ma; fb.rushes = 2; fb.actionTaken = 'blitz'; fb.skills = [...fb.skills, 'Fumblerooski']; fb.hasBlocked = false;
      state.ball.carrierId = fb.id; state.ball.x = 4; state.ball.y = 3; state.selectedId = fb.id; state.mode = MODES.ACTION_BLITZ; state.jumpArmed = false; state.movePlan = null; state.fumbleArmed = null;
      updateValidActions(fb); updateUI(fb);
      const b = document.getElementById('btn-action-fumble'), shown = !b.classList.contains('hidden');
      b.click(); window.__fb = fb.id;
      handleGridClick(6, 3); handleGridClick(6, 3);
      return { shown, armed: state.fumbleArmed === fb.id };
    });
    for (let i = 0; i < 40; i++) { await page.waitForTimeout(150); if (await page.evaluate(() => getPlayerById(window.__fb).x === 6)) break; }
    const f2 = await page.evaluate(() => { const p = getPlayerById(window.__fb); return { at: [p.x, p.y], ball: [state.ball.x, state.ball.y], carrier: state.ball.carrierId, over: !!state.turnoverPending, mode: state.mode, ma: p.remainingMA, pd: state.pathData && { i: state.pathData.stepIndex, n: state.pathData.path.length, done: state.pathData.done, path: state.pathData.path.map(q => q.x + ',' + q.y).join(' ') }, vis: [...document.querySelectorAll('[id^=modal]')].filter(e => !e.classList.contains('hidden') && e.getClientRects().length).map(e => e.id) }; });
    check(f.shown, `${name}: Fumblerooski is offered during a Blitz with the ball`, f);
    check(f2.carrier == null && f2.ball[0] === 4 && f2.ball[1] === 3 && f2.at[0] === 6, `${name}: the ball stays in the square left, and the player carries on`, { ...f, ...f2 });
    check(!errors.length, `${name}: no page errors`, errors);
    await ctx.close();
  }

  // the computer's turn: whoever it marks as its target is an opponent, the one it is blocking when it blocks
  {
    const { ctx, page, errors } = await openGame(browser, { viewport: { width: 1280, height: 800 } });
    await page.evaluate(() => { try { localStorage.setItem('bb-replays', '0'); localStorage.setItem('bb-ex-ind', 'off'); } catch (e) {} AI.set(0, true); AI.set(1, true); window.launchMatch('human', 'orc', { replaceOk: true, exhibition: true }); });
    let seen = 0, bad = [], shot = false; const t0 = Date.now();
    while (Date.now() - t0 < 120000 && seen < 6) {
      await page.waitForTimeout(120);
      const s = await page.evaluate(() => { const m = document.getElementById('modal-announce'); if (m && !m.classList.contains('hidden')) m.click();
        const lb = document.getElementById('btn-lineup-confirm'); if (lb && lb.getClientRects().length) lb.click();
        const k = typeof aiMark === 'function' ? aiMark() : null; if (!k || !k.q) return null;
        return { pt: k.p.team, qt: k.q.team, combat: !!(state.combat && state.combat.atk === k.p), def: state.combat && state.combat.def ? state.combat.def.id : null, q: k.q.id }; });
      if (!s) continue;
      if (s.qt === s.pt || (s.combat && s.def !== s.q)) bad.push(s);
      if (s.combat) { seen++; if (!shot) { shot = true; await page.screenshot({ path: `${OUT}/leap-route-ai-target.png` }); } }
    }
    check(seen > 0, `the computer blocked while watched (${seen} looks)`);
    check(!bad.length, 'its marked target is always an opponent, and the one it is blocking', bad.slice(0, 3));
    check(!errors.length, 'no page errors (computer v computer)', errors);
    await ctx.close();
  }
  await done(browser);
})();

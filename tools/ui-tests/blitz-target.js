// Blitz target (v7.18): declaring a Blitz names its target first, as the rules (and FUMBBL) ask. The pick banner lists standing
// opponents (those in reach glow); Cancel declares nothing; once named, the Blitz's block can only go on that player, who glows red.
// Then a quick computer match: the computer names a target for each Blitz and blocks that player.
// usage: node tools/ui-tests/blitz-target.js [outDir]
const { chromium, check, done, openGame, OUT } = require('./lib');
(async () => {
  const browser = await chromium.launch({ channel: process.platform === 'win32' ? 'chrome' : undefined });
  for (const vp of [{ width: 412, height: 860, tag: 'phone' }, { width: 412, height: 860, tag: 'phone-vert', vert: true }, { width: 1280, height: 860, tag: 'desktop' }]) {
    const { ctx, page, errors } = await openGame(browser, { viewport: vp, query: '?simtest' });
    if (vp.vert) await page.evaluate(() => { VIEW.set('auto'); resizeCanvas(); });
    const wait = ms => page.waitForTimeout(ms);
    await page.evaluate(() => { try { localStorage.setItem('bb-replays', '0'); } catch (e) {}
      window.AIP = [{ brain: 'x' }, { brain: 'x' }]; AI.set(0, true); AI.set(1, true); window.launchMatch('classic:human', 'classic:orc', { replaceOk: true, exhibition: true }); });
    const t0 = Date.now();
    while (Date.now() - t0 < 60000) {
      await wait(300);
      await page.evaluate(() => { const b = document.getElementById('btn-lineup-confirm'); if (b && b.offsetParent) b.click(); });
      if (await page.evaluate(() => state.turn && state.turn[0] + state.turn[1] >= 1 && !state.isResolvingKickoff && ![MODES.LOCKED, MODES.SETUP].includes(state.mode))) break;
    }
    await page.evaluate(() => { AI.set(0, false); AI.set(1, false); });
    for (let k = 0; k < 40; k++) { await wait(300); if (await page.evaluate(() => state.mode === MODES.IDLE && !state.isResolvingKickoff)) break; }
    // our Lineman A at [10,7]; their T1 at [12,7] and T2 at [12,8] (both next to [11,7]); the rest far away
    const set = await page.evaluate(() => {
      const me = state.activeTeam, them = 1 - me;
      const mine = state.players.filter(p => p.team === me && p.x >= 0 && !p.isReserve), theirs = state.players.filter(p => p.team === them && p.x >= 0 && !p.isReserve);
      mine.forEach((p, i) => { p.isDown = false; p.isStunned = false; p.hasActed = false; p.remainingMA = p.ma; p.rushes = 2; p.actionTaken = null; p.hasBlocked = false; p.usedSkills = []; p.x = 2 + (i % 2); p.y = 1 + (i * 2) % 13; });
      theirs.forEach((p, i) => { p.isDown = false; p.isStunned = false; p.x = 22 + (i % 2); p.y = 1 + (i * 2) % 13; });
      const ok = p => !p.skills.some(k => /Bone Head|Really Stupid|Animal|Bloodlust|Take Root|Wild Animal|Unchannelled/.test(k));
      const A = mine.find(p => /Lineman/i.test(p.type) && ok(p)) || mine[0]; A.x = 10; A.y = 7;
      const T = theirs.filter(ok); T[0].x = 12; T[0].y = 7; T[1].x = 12; T[1].y = 8;
      state.ball.carrierId = null; state.ball.x = 0; state.ball.y = 0; state.blitzUsed = state.passUsed = state.handoffUsed = false;
      refreshSelection(A); render();
      return { id: A.id, t1: T[0].id, t2: T[1].id, standing: theirs.length };
    });
    const vis = q => page.evaluate(q => { const e = document.querySelector(q); return !!e && !e.classList.contains('hidden') && !e.hidden; }, q);
    // 1. Blitz: the pick banner, nothing declared yet; Cancel leaves the Blitz unused
    await page.evaluate(() => document.querySelector('#btn-action-blitz').click());
    let r = await page.evaluate(id => { const p = getPlayerById(id), pp = state.pitchPick; return { pick: !!pp, n: pp && pp.cells.length, hint: pp && pp.cells.filter(c => c.hint).length, act: p.actionTaken, used: state.blitzUsed }; }, set.id);
    check(r.pick && r.act == null && !r.used, 'Blitz opens the target pick before anything is declared', r);
    check(r.n === set.standing && r.hint >= 2 && r.hint < r.n, 'every standing opponent can be picked, those in reach glow', r);
    check(await vis('#pick-banner'), 'the pick banner shows');
    await page.screenshot({ path: `${OUT}/blitz-target-pick-${vp.tag}.png` });
    await page.evaluate(() => document.querySelector('#pick-banner .pb-cancel').click());
    r = await page.evaluate(id => { const p = getPlayerById(id); return { act: p.actionTaken, used: state.blitzUsed, idle: state.mode === MODES.IDLE, btn: !document.getElementById('btn-action-blitz').classList.contains('hidden') }; }, set.id);
    check(r.act == null && !r.used && r.idle && r.btn, 'Cancel: no Blitz declared, the button still there', r);
    // 2. Blitz again, tap T1 (select) then Blitz them: declared with T1 as target
    await page.evaluate(() => document.querySelector('#btn-action-blitz').click());
    // a real tap on the canvas (v7.20: the pick's taps were dropped by the canvas while the game was locked for it)
    await wait(900);   // (the view glides to the targets first)
    const at = await page.evaluate(t => { const q = getPlayerById(t), r = canvas.getBoundingClientRect(), z = CFG.tileSize * state.camera.zoom, o = VIEW.out(state.camera.x + (q.x + 0.5) * z, state.camera.y + (q.y + 0.5) * z); return [r.left + o.x, r.top + o.y, (e => e ? (e.id || e.tagName + '.' + e.className + ' < ' + (e.parentElement && (e.parentElement.id || e.parentElement.className))) : null)(document.elementFromPoint(r.left + o.x, r.top + o.y))]; }, set.t1);
    if (at[2] !== 'gameCanvas') console.log('tap lands on', at);
    await page.mouse.click(at[0], at[1]); await wait(300);
    check(!(await vis('#pick-banner')), 'v7.22: one tap picks the target, no confirm');
    r = await page.evaluate(([id, t1]) => { const p = getPlayerById(id); return { act: p.actionTaken, tgt: blitzTarget(p) === t1, used: state.blitzUsed, mode: state.mode === MODES.ACTION_BLITZ, log: [...document.querySelectorAll('#game-log div, #log div')].slice(-6).map(d => d.textContent).join(' | ').slice(-300) }; }, [set.id, set.t1]);
    check(r.act === 'blitz' && r.tgt && r.used && r.mode, 'Blitz declared with that target', r);
    // 2b. (v7.22) before moving, a tap on another opponent switches the target; a tap on the first one switches back
    const tapP = async id => { const c = await page.evaluate(t => { const q = getPlayerById(t), r = canvas.getBoundingClientRect(), z = CFG.tileSize * state.camera.zoom, o = VIEW.out(state.camera.x + (q.x + 0.5) * z, state.camera.y + (q.y + 0.5) * z); return [r.left + o.x, r.top + o.y]; }, id); await page.mouse.click(c[0], c[1]); await wait(300); };
    const tgtNow = () => page.evaluate(id => { const p = getPlayerById(id); return { tgt: blitzTarget(p), at: [p.x, p.y], act: p.actionTaken }; }, set.id);
    await tapP(set.t2); r = await tgtNow();
    check(r.tgt === set.t2 && r.act === 'blitz' && r.at[0] === 10, 'v7.22: a tap on another opponent before moving switches the target', r);
    await tapP(set.t1); r = await tgtNow();
    check(r.tgt === set.t1, 'v7.22: and back again', r);
    // 3. walk next to both: only T1 can be blocked, and T1 glows red as the target
    await page.evaluate(() => { const p = getPlayerById(state.selectedId), m = state.moves.find(m => m.x === 11 && m.y === 7); startPath(p, m.path); });
    for (let k = 0; k < 40; k++) { await wait(150); if (await page.evaluate(() => !isWalking() && !state.pendingRoll)) break; }
    r = await page.evaluate(([id, t1, t2]) => { const p = getPlayerById(id); updateValidActions(p); const m = markNow(); return { at: [p.x, p.y], targets: state.targets.slice(), t1, t2, glow: !!(m && m.q && m.q.id === t1) }; }, [set.id, set.t1, set.t2]);
    check(r.at[0] === 11 && r.targets.length === 1 && r.targets[0] === set.t1, 'next to two opponents, only the named target can be blocked', r);
    check(r.glow, 'the named target is marked (red glow)', r);
    await tapP(set.t2); r = await tgtNow();
    check(r.tgt === set.t1, 'v7.22: once moved, the target is locked in (a tap on another opponent changes nothing)', r);
    await page.evaluate(id => { const p = getPlayerById(id); camFocus && camFocus(p); render(); }, set.id).catch(() => {});
    await wait(300);
    await page.screenshot({ path: `${OUT}/blitz-target-move-${vp.tag}.png` });
    // 4. a plain Block by another player next to T2 isn't limited
    r = await page.evaluate(t2 => { const q = getPlayerById(t2), me = state.activeTeam; const B = state.players.find(p => p.team === me && p.x >= 0 && !p.isReserve && p.id !== state.selectedId && !p.hasActed); B.x = 13; B.y = 8; B.actionTaken = 'block'; const v = getValidBlocks(B); B.x = 2; B.y = 14; B.actionTaken = null; return v.includes(t2); }, set.t2);
    check(r, 'a plain Block is not limited by the Blitz target');
    check(!errors.length, 'no page errors', errors);
    await ctx.close();
  }
  // 5. the computer: each Blitz names a target, and every Blitz block goes on it
  {
    const { ctx, page, errors } = await openGame(browser, { viewport: { width: 1000, height: 700 }, query: '?simtest' });
    await page.evaluate(() => { try { localStorage.setItem('bb-replays', '0'); } catch (e) {}
      window.BTCHK = { blitz: 0, named: 0, blocks: 0, wrong: [] };
      const ib = window.initBlock; window.AIP = [{ brain: 'x' }, { brain: 'x' }]; AI.set(0, true); AI.set(1, true); window.launchMatch('classic:human', 'classic:orc', { replaceOk: true, exhibition: true });
      setInterval(() => { const b = document.getElementById('btn-lineup-confirm'); if (b && b.offsetParent) b.click(); }, 300);
    });
    // watch every Blitz: its target named, and the block made on it
    await page.evaluate(() => { let last = null; setInterval(() => { (state.players || []).forEach(p => { if (p.actionTaken === 'blitz' && p.blitzTgt && p.blitzTgt.at === actStamp()) { const k = p.id + ':' + p.blitzTgt.at; if (k !== last) { last = k; BTCHK.blitz++; BTCHK.named++; } } });
      const c = state.combat; if (c && c.atk && c.atk.actionTaken === 'blitz' && c.def && !c.__seen) { c.__seen = 1; BTCHK.blocks++; const bt = blitzTarget(c.atk); if (bt != null && bt !== c.def.id) BTCHK.wrong.push([c.atk.type, bt, c.def.id]); } }, 5); });
    const t0 = Date.now(); let r;
    while (Date.now() - t0 < 150000) { await page.waitForTimeout(2000); r = await page.evaluate(() => ({ over: !!state.isGameOver, turn: state.turn, score: state.score, c: BTCHK, logBlitz: [...document.querySelectorAll('div')].filter(d => / BLITZ!/.test(d.textContent) && d.children.length === 0).length })); if (r.over) break; }
    check(r.c.blitz > 3, 'the computer blitzed with a named target', r);
    check(r.c.wrong.length === 0, 'every computer Blitz block went on its named target', r.c);
    check(!errors.length, 'no page errors (computer match)', errors);
    await ctx.close();
  }
  await done(browser);
})();

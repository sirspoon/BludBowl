// The marks over players for what lasts on them (PLAYER_MARKS): Stunned, Distracted, Rooted (Take Root), Chomped, Eye Gouge,
// Baleful Hex, a frog, a Chaos Wastes gift, You Dope!. Each shows on the pitch and is named in the unit panel.
// usage: node tools/ui-tests/player-marks.js [outDir]
const { chromium, OUT, check, done, openGame } = require('./lib');
(async () => {
  const browser = await chromium.launch({ channel: process.platform === 'win32' ? 'chrome' : undefined });
  for (const [name, opts] of [['phone', { device: 'Pixel 7' }], ['desktop', { viewport: { width: 1280, height: 800 } }]]) {
    const { ctx, page, errors } = await openGame(browser, opts);
    await page.evaluate(() => { try { localStorage.setItem('bb-replays', '0'); localStorage.setItem('bb-ex-ind', 'off'); } catch (e) {}
      AI.set(0, true); AI.set(1, true); window.launchMatch('halfling', 'lizardmen', { replaceOk: true, exhibition: true }); });
    const t0 = Date.now();
    while (Date.now() - t0 < 40000) {
      await page.waitForTimeout(400);
      await page.evaluate(() => { const b = document.getElementById('btn-lineup-confirm'); if (b && b.offsetParent) b.click(); });
      if (await page.evaluate(() => state.players.filter(p => p.x >= 0 && p.x < CFG.cols && !p.isReserve).length >= 22 && state.turn && state.turn[0] + state.turn[1] >= 1)) break;
    }
    await page.evaluate(() => { AI.set(0, false); AI.set(1, false); });
    await page.waitForTimeout(800);
    // put each effect on someone standing on the pitch
    const r = await page.evaluate(() => {
      const on = t => state.players.filter(p => p.team === t && p.x >= 0 && p.x < CFG.cols && !p.isReserve && !p.isDown);
      const tree = on(0).find(p => /Treeman/.test(p.type)), a = on(0).filter(p => p !== tree), b = on(1);
      tree.rooted = true;
      a[1].eyeGouged = true; a[2].hexHold = true; a[3].doped = true; a[3].isDistracted = true;
      b[0].cwSkills = ['Claws']; b[1].frog = { type: b[1].type };
      // a Chomp: the defender next to the chomper
      const ch = b[2], vic = a.find(p => ![tree, a[1], a[2], a[3]].includes(p) && Math.max(Math.abs(p.x - ch.x), Math.abs(p.y - ch.y)) === 1) || a[4];
      if (Math.max(Math.abs(vic.x - ch.x), Math.abs(vic.y - ch.y)) !== 1) { vic.x = ch.x - 1; vic.y = ch.y; }
      vic.chompedBy = ch.id;
      const far = b[3]; const loose = a.find(p => ![tree, a[1], a[2], a[3], vic].includes(p) && Math.max(Math.abs(p.x - far.x), Math.abs(p.y - far.y)) > 1);
      if (loose) loose.chompedBy = far.id;   // (not next to its chomper: no mark)
      const marks = p => playerMarks(p).map(m => m[2]);
      render();
      return { tree: marks(tree), gouge: marks(a[1]), hex: marks(a[2]), doped: marks(a[3]), gift: marks(b[0]), frog: marks(b[1]), chomp: marks(vic), loose: loose ? marks(loose) : [],
        treeId: tree.id, plain: marks(a[a.length - 1]).length };
    });
    check(r.tree.join() === 'Rooted', `${name}: a rooted Treeman is marked Rooted`, r.tree);
    check(r.gouge.join() === 'Eye-gouged' && r.hex.join() === 'Hexed' && r.gift.join() === 'Chaos gift' && r.frog.join() === 'Frog', `${name}: Eye Gouge, Baleful Hex, a Chaos Wastes gift and a frog are marked`, r);
    check(r.doped.join() === 'Distracted,Doped', `${name}: two effects at once give two marks`, r.doped);
    check(r.chomp.join() === 'Chomped' && !r.loose.length, `${name}: Chomped only while the chomper is next to them`, [r.chomp, r.loose]);
    // a knocked-down Treeman isn't rooted any more
    check(await page.evaluate(id => { const t = getPlayerById(id); t.isDown = true; const n = playerMarks(t).length; t.isDown = false; return n === 0; }, r.treeId), `${name}: no Rooted mark on a Treeman lying down`);
    // the unit panel names it and says what it means
    const panel = await page.evaluate(id => { state.selectedId = id; refreshSelection(getPlayerById(id)); render(); const el = document.getElementById('unit-stats') || document.querySelector('#unit-panel'); return document.body.innerText; }, r.treeId);
    check(/ROOTED/.test(panel) && /Take Root: can't move/.test(panel), `${name}: the unit panel says Rooted and what it means`);
    // zoom in on the Treeman for the screenshot
    await page.evaluate(id => { const t = getPlayerById(id); if (typeof zoomTo === 'function') zoomTo(t.x, t.y); }, r.treeId);
    await page.waitForTimeout(500);
    await page.screenshot({ path: `${OUT}/player-marks-${name}.png` });
    check(!errors.length, `${name}: no page errors`, errors);
    await ctx.close();
  }
  await done(browser);
})();

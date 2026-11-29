// The saved-formations panel at set-up (FORMS in index.html): a small "Formations" tab just under the set-up box at the top, rolled
// up at first; a tap opens a row of Save and five slots, each a mini pitch of its formation; it rolls back up from its tab or once a
// slot has been used (saved into, or set up from). Phone portrait / landscape and desktop.
// usage: node tools/ui-tests/formation-slots.js [outDir]
const { chromium, OUT, check, done, openGame } = require('./lib');

(async () => {
  const browser = await chromium.launch({ channel: process.platform === 'win32' ? 'chrome' : undefined });
  for (const [name, opts] of [['phone', { device: 'Pixel 7' }], ['phone-land', { device: 'Pixel 7 landscape' }], ['desktop', { viewport: { width: 1280, height: 800 } }]]) {
    const { ctx, page, errors } = await openGame(browser, opts);
    await page.evaluate(() => { try { localStorage.setItem('bb-replays', '0'); localStorage.setItem('bb-ex-ind', 'off'); localStorage.removeItem('bb-formations'); } catch (e) {}
      AI.set(0, false); AI.set(1, true); window.launchMatch('human', 'orc', { replaceOk: true, exhibition: true }); });
    let up = false; const t0 = Date.now();
    while (Date.now() - t0 < 60000 && !up) {
      await page.waitForTimeout(250);
      up = await page.evaluate(() => { const b = document.getElementById('btn-lineup-confirm'); if (b && b.offsetParent) b.click();
        const f = document.getElementById('form-slots'); return !!f && !f.classList.contains('hidden'); });
    }
    if (!check(up, `${name}: the formations panel shows while we set up`)) { await ctx.close(); continue; }
    for (let i = 0; i < 20; i++) {   // the set-up banner out of the way first (a tap on it)
      const on = await page.evaluate(() => { const m = document.getElementById('modal-announce'); if (m && !m.classList.contains('hidden')) { m.click(); return true; } return false; });
      if (!on) break; await page.waitForTimeout(400);
    }
    await page.waitForTimeout(400);
    const st = () => page.evaluate(() => { const f = document.getElementById('form-slots'), r = f.getBoundingClientRect(), b = f.querySelector('.fs-in').getBoundingClientRect();
      return { rolled: f.classList.contains('rolled'), saving: f.classList.contains('saving'), w: Math.round(r.width), h: Math.round(r.height), body: Math.round(b.height),
        label: f.querySelector('.fs-tl').textContent, exp: f.querySelector('[data-ftoggle]').getAttribute('aria-expanded'), vw: innerWidth, vh: innerHeight }; });
    const tapQ = q => page.evaluate(q => document.querySelector(q).click(), q);
    let s = await st();
    await page.screenshot({ path: `${OUT}/form-slots-${name}-rolled.png` });
    check(s.rolled && s.body === 0 && s.exp === 'false' && /^Formations/.test(s.label), `${name}: starts rolled up as a "Formations" tab`, s);
    const pos = await page.evaluate(() => { const h = document.getElementById('setup-controls-container').getBoundingClientRect(), f = document.getElementById('form-slots').getBoundingClientRect(); return { hudBottom: Math.round(h.bottom), hudLeft: Math.round(h.left), top: Math.round(f.top), left: Math.round(f.left) }; });
    check(pos.top >= pos.hudBottom && pos.top <= pos.hudBottom + 12 && Math.abs(pos.left - Math.max(4, pos.hudLeft)) <= 1, `${name}: the tab sits just under the set-up box at the top`, pos);
    check(s.w <= 140 && s.h <= 50, `${name}: the rolled-up tab is small (${s.w} x ${s.h} px on a ${s.vw} x ${s.vh} screen)`, s);
    await tapQ('#form-slots [data-ftoggle]'); await page.waitForTimeout(450);
    s = await st();
    await page.screenshot({ path: `${OUT}/form-slots-${name}-open.png` });
    check(!s.rolled && s.body > 50 && s.exp === 'true' && /formations/.test(s.label), `${name}: a tap on the tab opens it (a row of Save and five slots)`, s);
    await tapQ('#form-slots [data-fsave]'); s = await st();
    check(s.saving, `${name}: Save asks for a slot`, s);
    await tapQ('#form-slots [data-fslot="0"]'); await page.waitForTimeout(450); s = await st();
    const saved = await page.evaluate(() => FORMS.slots(state.setup.currentSettingTeam)[0] != null);
    check(saved && s.rolled && !s.saving && s.label === 'Formations (1)', `${name}: saving into slot 1 keeps it and rolls the panel up`, s);
    await tapQ('#form-slots [data-ftoggle]'); await page.waitForTimeout(450);
    const mini = await page.evaluate(() => ({ dots: document.querySelectorAll('#form-slots [data-fslot="0"] circle').length, empty: document.querySelectorAll('#form-slots [data-fslot="1"] circle').length, w: Math.round(document.getElementById('form-slots').getBoundingClientRect().right), vw: innerWidth }));
    await page.screenshot({ path: `${OUT}/form-slots-${name}-saved.png` });
    check(mini.dots === 11 && mini.empty === 0 && mini.w <= mini.vw, `${name}: slot 1's mini pitch shows its 11 players, an empty slot none, and the row fits the screen`, mini);
    await page.evaluate(() => { const p = state.players.find(q => q.team === state.setup.currentSettingTeam && q.x >= 0 && q.x < CFG.cols); window.__moved = p.id; window.__was = [p.x, p.y];
      for (let x = 0; x < CFG.cols; x++) for (let y = 0; y < CFG.rows; y++) if ((p.x === window.__was[0] && p.y === window.__was[1]) && GEO.inHalf(p.team, x) && !getPlayer(x, y)) { p.x = x; p.y = y; } });
    await tapQ('#form-slots [data-fslot="0"]'); await page.waitForTimeout(450); s = await st();
    const back = await page.evaluate(() => { const p = getPlayerById(window.__moved); return p.x === window.__was[0] && p.y === window.__was[1]; });
    check(back && s.rolled, `${name}: setting up from slot 1 works and rolls the panel up`, { back, ...s });
    await tapQ('#form-slots [data-ftoggle]'); await page.waitForTimeout(450); await tapQ('#form-slots [data-ftoggle]'); await page.waitForTimeout(450); s = await st();
    check(s.rolled && s.body === 0, `${name}: the tab rolls it back up`, s);
    check(!errors.length, `${name}: no page errors`, errors);
    await ctx.close();
  }
  await done(browser);
})();

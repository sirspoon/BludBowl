// The main menu and page headers at many screen sizes (phones, tablets, laptops; portrait and landscape):
// all ten main-menu buttons on screen without scrolling (two columns on a wide, short screen), and the full-screen
// button kept in the top-right corner of the Leagues / Tournaments / Teams headers. Run: node tools/ui-tests/menu-fit.js
const { chromium, check, done, openGame, OUT } = require('./lib');
const SIZES = ['360x640', '360x740', '390x844', '412x915', '640x360', '740x360', '915x412', '768x1024', '820x1180', '1024x768', '1180x820',
  '1280x800', '1024x600', '1280x650', '1366x657', '1440x760', '1536x730', '1600x780', '1920x950'];
(async () => {
  const browser = await chromium.launch();
  for (const s of SIZES) {
    const [width, height] = s.split('x').map(Number);
    const { ctx, page } = await openGame(browser, { viewport: { width, height } });
    await page.evaluate(() => document.getElementById('btn-play').click()); await page.waitForTimeout(700);
    const r = await page.evaluate(() => {
      const m = document.getElementById('main-menu').getBoundingClientRect(), bs = [...document.querySelectorAll('.mm-btn')].filter(b => b.offsetParent);
      return { on: bs.filter(b => { const r = b.getBoundingClientRect(); return r.top >= m.top - 1 && r.bottom <= m.bottom + 1 && r.bottom <= innerHeight; }).length, of: bs.length };
    });
    check(r.on === r.of, `${s}: all main-menu buttons on screen`, `${r.on} of ${r.of}`);
    if (width <= 420 || s === '1366x657') {
      await page.screenshot({ path: `${OUT}/menu-${s}.png` });
      for (const [go, hub] of [['[data-go=league]', '#league-hub'], ['[data-go=tournament]', '#cup-hub'], ['[data-go=teams]', '#teams-hub']]) {
        await page.evaluate(q => document.querySelector(q).click(), go); await page.waitForTimeout(600);
        const f = await page.evaluate(h => { const head = document.querySelector(h + ' .pg-head'), b = head.querySelector('.fsc-btn').getBoundingClientRect(), hb = head.getBoundingClientRect(), back = head.querySelector('.pg-btn').getBoundingClientRect();
          return { top: Math.abs((b.top + b.bottom) / 2 - (back.top + back.bottom) / 2) < 8, right: hb.right - b.right < 24 }; }, hub);
        check(f.top && f.right, `${s}: ${hub} full-screen button in the header's top-right corner`, f);
        await page.evaluate(h => document.querySelector(h + ' .pg-head .pg-btn').click(), hub); await page.waitForTimeout(500);
      }
    }
    await ctx.close();
  }
  await done(browser);
})();

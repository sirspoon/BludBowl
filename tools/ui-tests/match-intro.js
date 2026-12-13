// The match intro (VSINTRO, v6.56): once the line-ups are picked, the stadium with both teams' players and cheerleaders blacked out;
// each team's banner sweeps in and its side lights up, VS between, the intro music on the beat, a slow fade to black (~7 s); a tap
// skips it and the match kicks off. Two-device play (?nettest, two tabs): the guest's screen plays it too.
// node tools/ui-tests/match-intro.js [outDir]
const { chromium, OUT, check, done, openGame } = require('./lib');
const shown = page => page.evaluate(() => { const e = document.getElementById('vs-intro'); return !!e && e.style.display === 'block' && VSINTRO.playing(); });
async function toIntro(page, a, b) {
  await page.evaluate(([a, b]) => { localStorage.setItem('bb-replays', '0'); AI.set(0, true); AI.set(1, true); window.launchMatch(a, b, { replaceOk: true }); }, [a, b]);
  for (let i = 0; i < 100 && !(await shown(page)); i++) {
    await page.waitForTimeout(150);
    await page.evaluate(() => { const b = document.getElementById('btn-lineup-confirm'); if (b && b.offsetParent) b.click(); });
  }
}
(async () => {
  const browser = await chromium.launch();
  for (const [vp, name] of [[{ width: 1280, height: 800 }, 'desktop'], [{ width: 412, height: 860 }, 'phone'], [{ width: 860, height: 412 }, 'phone-landscape']]) {
    const { page, errors } = await openGame(browser, { viewport: vp });
    await toIntro(page, 'orc', 'human');
    check(await shown(page), `${name}: the intro plays once the line-ups are picked`);
    const names = await page.evaluate(() => [[...document.querySelectorAll('#vs-intro .vs-n span')].map(s => s.textContent), [ROSTERS[0].name, ROSTERS[1].name]]);
    check(names[0].join() === names[1].join(), `${name}: a banner for each team`, names[0].join(' v '));
    await page.waitForTimeout(700); await page.screenshot({ path: `${OUT}/intro-${name}-dark.png` });
    await page.waitForTimeout(1000); await page.screenshot({ path: `${OUT}/intro-${name}-home.png` });
    await page.waitForTimeout(2600); await page.screenshot({ path: `${OUT}/intro-${name}-both.png` });
    const lit = await page.evaluate(() => [...document.querySelectorAll('#vs-intro .vs-n')].map(n => getComputedStyle(n).transform));
    check(lit.every(t => t === 'none' || /matrix\(1, 0, 0, 1, 0, 0\)/.test(t)), `${name}: both banners in place`, lit.join(' / '));
    await page.click('#vs-intro');
    await page.waitForTimeout(600);
    check(!(await shown(page)), `${name}: a tap skips it`);
    await page.waitForTimeout(2500);
    check(await page.evaluate(() => document.getElementById('start-screen').style.display === 'none'), `${name}: the match goes on to the kick-off`);
    check(!errors.length, `${name}: no page errors`, errors.join(' | '));
    await page.context().close();
  }
  { // left alone, it ends by itself and the match goes on
    const { page, errors } = await openGame(browser, { viewport: { width: 1280, height: 800 } });
    await toIntro(page, 'skaven', 'dwarf');
    await page.waitForTimeout(9000);
    check(!(await shown(page)) && await page.evaluate(() => document.getElementById('start-screen').style.display === 'none'), 'it ends by itself (~7 s) and the match kicks off');
    check(!errors.length, 'no page errors', errors.join(' | '));
    await page.context().close();
  }
  {
    const { page } = await openGame(browser, { viewport: { width: 1280, height: 800 }, query: '?simtest' });
    await page.evaluate(() => { window.__d = 0; VSINTRO.show(() => window.__d++); });
    check(!(await shown(page)) && await page.evaluate(() => window.__d === 1), '?simtest: never (straight on)');
    await page.context().close();
  }
  { // two-device play: the host's intro is sent to the guest's screen, which plays it silently (the host's sounds come along)
    const ctx = await browser.newContext({ viewport: { width: 900, height: 600 } });
    const host = await ctx.newPage(), guest = await ctx.newPage(), errors = [];
    [host, guest].forEach(p => p.on('pageerror', e => errors.push(String(e).slice(0, 200))));
    const url = 'file://' + require('path').join(require('./lib').ROOT, 'index.html') + '?nettest';
    await host.goto(url); await guest.goto(url); await host.waitForTimeout(1300);
    // (the network plumbing itself is tested elsewhere: here the guest is handed the host's message as NET would)
    await guest.evaluate(() => { VSINTRO.show(null, { quiet: true }); });
    check(await shown(guest), 'two devices: the guest plays the intro when told (quiet: the host sends the sounds)');
    await guest.waitForTimeout(3800); await guest.screenshot({ path: `${OUT}/intro-guest.png` });
    check(!errors.length, 'two devices: no page errors', errors.join(' | '));
    await ctx.close();
  }
  await done(browser);
})();

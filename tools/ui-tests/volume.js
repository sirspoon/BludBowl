// Music and Effects volume sliders (Settings, and the in-match ⚙ sheet): they show the saved level, change it live and keep it.
const { chromium, check, done, openGame, OUT } = require('./lib');
(async () => {
  const browser = await chromium.launch();
  const { page, errors } = await openGame(browser, { viewport: { width: 400, height: 800 } });
  const read = () => page.evaluate(() => ({ m: document.getElementById('st-music-vol-o').textContent, s: document.getElementById('st-sfx-vol-o').textContent, mv: MUSIC.vol(), sv: SFX.vol() }));
  await page.evaluate(() => document.querySelector('[data-go="settings"]').click());
  await page.waitForTimeout(300);
  let r = await read();
  check(r.m === '100%' && r.s === '100%', 'both sliders start at 100%', r);
  const slide = (id, v) => page.$eval('#' + id, (e, v) => { e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); }, v);
  await slide('st-music-vol', 40); await slide('st-sfx-vol', 130);
  r = await read();
  check(r.mv === 0.4 && r.m === '40%', 'Music volume changes', r);
  check(r.sv === 1.3 && r.s === '130%', 'Effects volume changes', r);
  await page.evaluate(() => document.getElementById('st-music-vol').scrollIntoView());
  await page.screenshot({ path: OUT + '/volume-phone.png' });
  await page.reload(); await page.waitForTimeout(1300);
  r = await page.evaluate(() => ({ mv: MUSIC.vol(), sv: SFX.vol() }));
  check(r.mv === 0.4 && r.sv === 1.3, 'levels kept after a reload', r);
  const live = await page.evaluate(() => (document.body.innerHTML.match(/const LIVE = \[[^\]]*\]/) || [''])[0]);
  check(/st-music-vol/.test(live) && /st-sfx-vol/.test(live), 'both sliders are in the in-match settings sheet');
  check(!errors.length, 'no page errors', errors);
  await done(browser);
})();

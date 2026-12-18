// Settings > FUMBBL (the login), Online > FUMBBL (test server) and Live now's login line, on a phone, against the local
// test FFB server (see README.md: it must be running on port 22227). node tools/ffb-test/hub-test.js [outDir]
const { chromium, openGame, check, done, OUT } = require('../ui-tests/lib');
const fs = require('fs');
(async () => {
  const b = await chromium.launch();
  const { ctx, page, errors } = await openGame(b, { viewport: { width: 400, height: 860 } });
  await ctx.route('https://cdnjs.cloudflare.com/ajax/libs/lz-string/**', r => r.fulfill({ contentType: 'application/javascript', body: fs.readFileSync(require.resolve('lz-string/libs/lz-string.min.js'), 'utf8') }));
  await page.waitForTimeout(1500);
  await page.evaluate(() => { localStorage.removeItem('bb-flive'); window.showMenuPanel('settings'); });
  // the three tabs
  const panes = () => page.evaluate(() => [...document.querySelectorAll('#settings-panel .st-pane')].filter(p => !p.classList.contains('hidden')).map(p => p.dataset.pane));
  check(JSON.stringify(await panes()) === '["look"]', 'Settings opens on Graphics');
  await page.click('#settings-panel [data-st=game]');
  check(JSON.stringify(await panes()) === '["game"]' && await page.isVisible('#st-sound') && await page.isVisible('#bk-make'), 'Sound & game has sound and back-up');
  await page.click('#settings-panel [data-st=ffb]');
  await page.screenshot({ path: OUT + '/ffb-settings-empty.png' });
  // log in: another address (the local server), coach, key, Check login
  await page.evaluate(() => { const sel = document.querySelector('#st-ffb select'); sel.value = ''; sel.dispatchEvent(new Event('change', { bubbles: true })); });
  const inputs = await page.$$('#st-ffb input[type=text], #st-ffb input[type=password]');
  await inputs[0].fill('ws://127.0.0.1:22227/command'); await inputs[0].dispatchEvent('change');
  await inputs[1].fill('Kalimar'); await inputs[1].dispatchEvent('change');
  await inputs[2].fill('wrong'); await inputs[2].dispatchEvent('change');
  await page.click('#st-ffb .sv-go');
  await page.waitForFunction(() => !/Checking/.test(document.getElementById('st-ffb-note').textContent), null, { timeout: 15000 });
  const bad = await page.textContent('#st-ffb-note');
  check(/Didn't work/.test(bad), 'a wrong key is turned down', bad);
  await inputs[2].fill('f14bcf4b9ce4dd76dcc324a034dcabb6'); await inputs[2].dispatchEvent('change');
  await page.click('#st-ffb .sv-go');
  await page.waitForFunction(() => !/Checking/.test(document.getElementById('st-ffb-note').textContent), null, { timeout: 15000 });
  const good = await page.textContent('#st-ffb-note');
  check(/Logged in as Kalimar: \d+ teams/.test(good), 'the right key logs in and counts the teams', good);
  await page.screenshot({ path: OUT + '/ffb-settings.png' });
  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('bb-flive') || '{}'));
  check(saved.server === 'ws://127.0.0.1:22227/command' && saved.coach === 'Kalimar' && saved.key, 'the login is kept');
  // Online > FUMBBL (test server)
  await page.evaluate(() => { window.showMenuPanel('menu'); ONLINE.open(); });
  await page.click('#online-hub [data-on=ffb]');
  await page.waitForFunction(() => document.querySelectorAll('#ffb-team option').length > 1, null, { timeout: 15000 });
  const opts = await page.$$eval('#ffb-team option', o => o.map(x => x.textContent));
  check(opts.some(t => /Kalimar's Humans/.test(t)), 'the hub lists the coach\'s teams from the server', opts.slice(0, 4));
  check(await page.$$eval('#ffb-hub .fl-trow', r => r.length) === opts.length, 'and shows them under Your FUMBBL teams');
  await page.screenshot({ path: OUT + '/ffb-hub.png', fullPage: true });
  const wide = await page.evaluate(() => document.getElementById('ffb-hub').scrollWidth <= window.innerWidth + 1);
  check(wide, 'nothing sticks out sideways at 400px');
  // Live now: just the match number, with the login from Settings
  await page.evaluate(() => { document.getElementById('ffb-hub').classList.add('hidden'); FREP.openLive(); });
  await page.waitForTimeout(400);
  const live = await page.evaluate(() => ({ who: (document.querySelector('#frep-list .fl-who') || {}).textContent, inputs: document.querySelectorAll('#frep-list .fl-form input').length }));
  check(/Watching as Kalimar/.test(live.who || '') && live.inputs === 1, 'Live now shows the login and only asks for the match number', live);
  await page.screenshot({ path: OUT + '/ffb-live-now.png' });
  // no login: the hub sends you to Settings
  await page.evaluate(() => { localStorage.removeItem('bb-flive'); document.getElementById('frep-ask').classList.add('hidden'); FLIVE.hubOpen(); });
  check(/Log in first/.test(await page.textContent('#ffb-body')), 'with no login the hub asks for one');
  await page.click('#ffb-body .pg-primary');
  check(await page.evaluate(() => !document.getElementById('settings-panel').classList.contains('hidden') && !document.querySelector('[data-pane=ffb]').classList.contains('hidden')), 'and its button opens Settings on the FUMBBL tab');
  check(!errors.length, 'no page errors', errors);
  await done(b);
})();

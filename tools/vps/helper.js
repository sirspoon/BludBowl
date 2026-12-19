// BludBowl's helper on the test FFB server (tools/vps/setup.sh runs it as bludbowl-helper; Caddy passes https://<DOMAIN>/bb/ to it).
// It does the two things FFB can't do from a client:
//   POST /bb/team  { coach, key, team }  copies a BludBowl team onto the server (a team file in FFB's teams folder, for that coach)
//   POST /bb/ai    { coach, key, race }  starts our AI coach with that race's team in a fresh match, and answers its name
//   GET  /bb/races                       the races the computer can coach
// Every POST is checked against the server's own logins first (the coach and key must get into FFB). Test servers only.
// Settings (environment): PORT (8790), FFB (ws://127.0.0.1:22227/command), TEAMS (FFB's teams folder), AI_KEY (coach BludBowlAI's key),
// MAX_AI (3 computer coaches at once). POST /stop {coach, key, game} ends a coach's own computer match ("Abandon"). Needs ws and lz-string (tools/ffb-test/node_modules).
const http = require('http'), fs = require('fs'), path = require('path'), crypto = require('crypto'), { spawn } = require('child_process');
const NM = path.join(__dirname, '..', 'ffb-test', 'node_modules');
const WebSocket = require(path.join(NM, 'ws')), LZ = require(path.join(NM, 'lz-string'));
const PORT = +process.env.PORT || 8790, FFB = process.env.FFB || 'ws://127.0.0.1:22227/command', TEAMS = process.env.TEAMS || '/home/bb/ffb/teams';
const AI_KEY = process.env.AI_KEY || '', MAX_AI = +process.env.MAX_AI || 3, AI_COACH = 'BludBowlAI';
const DATA = JSON.parse(fs.readFileSync(path.join(__dirname, 'ffb', 'skills.json'), 'utf8'));   // (made by make-rosters.js)
const log = (...a) => console.log(new Date().toISOString().slice(11, 19), ...a);

// ---- is this a real login? Ask FFB: a coach who asks to play with no team named gets their team list, a wrong key gets a "no" ----
function checkLogin(coach, key) {
  return new Promise(ok => {
    let done = false, ws; const fin = v => { if (done) return; done = true; clearTimeout(t); try { ws.close(); } catch (e) {} ok(v); };
    const t = setTimeout(() => fin(false), 10000);
    try { ws = new WebSocket(FFB); } catch (e) { fin(false); return; }
    const tx = m => ws.send(LZ.compressToUTF16(JSON.stringify(m)));
    ws.on('open', () => { tx({ netCommandId: 'clientRequestVersion' });
      tx({ netCommandId: 'clientJoin', clientMode: 'player', coach, password: key, gameId: 0, gameName: 'bludbowl-lobby', teamId: '', teamName: '', protocolVersion: '3.6.1', clientName: 'BludBowl helper', clientVersion: '1' }); });
    ws.on('message', d => { let j = null; const s = d.toString('utf8'); for (const x of [LZ.decompressFromUTF16(s), s]) { try { j = JSON.parse(x); break; } catch (e) {} }
      if (!j) return; if (j.netCommandId === 'serverTeamList') fin(true); else if (j.netCommandId === 'serverStatus') fin(false); });
    ws.on('error', () => fin(false)); ws.on('close', () => fin(false));
  });
}

// ---- a BludBowl team as an FFB team file ----
const esc = v => String(v == null ? '' : v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const safe = (v, n) => String(v || '').replace(/[^A-Za-z0-9]/g, '').slice(0, n || 24);
const clip = (v, n) => String(v == null ? '' : v).replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, n);
const int = (v, lo, hi) => Math.max(lo, Math.min(hi, Math.round(+v || 0)));
const INJ = { ma: 'Smashed Knee (-MA)', av: 'Head Injury (-AV)', pa: 'Broken Arm (-PA)', ag: 'Dislocated Hip (-AG)', st: 'Broken Shoulder (-ST)' };
function teamXml(coach, T) {
  const R = DATA.races[T.race]; if (!R) throw new Error('unknown race');
  const ps = Array.isArray(T.players) ? T.players.slice(0, 16) : []; if (ps.length < 11) throw new Error('a team needs at least 11 players');
  const id = 'bb' + safe(coach, 16) + '_' + (safe(T.id, 20) || crypto.randomBytes(4).toString('hex'));
  const count = {};
  const x = [`<?xml version="1.0" encoding="UTF-8"?>`, `<!-- copied from BludBowl by ${esc(clip(coach, 40))}, ${new Date().toISOString().slice(0, 10)} -->`, `<team id="${id}">`,
    `\t<coach>${esc(coach)}</coach>`, `\t<name>${esc(clip(T.name, 40) || 'BludBowl team')}</name>`, `\t<race>${esc(R.name)}</race>`, `\t<rosterId>bludbowl.${T.race}</rosterId>`,
    `\t<reRolls>${int(T.rerolls, 0, 8)}</reRolls>`, `\t<fanFactor>${int(T.fans, 1, 7)}</fanFactor>`, `\t<dedicatedFans>${int(T.fans, 1, 7)}</dedicatedFans>`,
    `\t<apothecaries>${R.apo && T.apothecary ? 1 : 0}</apothecaries>`, `\t<cheerleaders>${int(T.cheerleaders, 0, 12)}</cheerleaders>`, `\t<assistantCoaches>${int(T.coaches, 0, 12)}</assistantCoaches>`,
    `\t<currentTeamValue>${int(T.tv, 0, 9999) * 1000}</currentTeamValue>`, `\t<division>[X]</division>`, `\t<treasury>${int(T.treasury, 0, 9999) * 1000}</treasury>`,
    `\t<baseIconPath>http://localhost:2224/icons/</baseIconPath>`];
  ps.forEach((p, i) => {
    const pos = String(p.pos || ''); if (!R.pos[pos]) throw new Error('unknown position ' + clip(pos, 20));
    count[pos] = (count[pos] || 0) + 1; if (count[pos] > R.pos[pos].max) throw new Error('too many ' + clip(pos, 20));
    const sk = [];
    (Array.isArray(p.skills) ? p.skills : []).slice(0, 12).forEach(s => { const m = DATA.skills[s]; if (m && !sk.includes(m.name)) sk.push(m.name); });
    Object.entries(p.ups || {}).forEach(([k, n]) => { if (INJ[k]) for (let j = 0; j < int(n, 0, 3); j++) sk.push('+' + k.toUpperCase()); });
    const inj = [];
    Object.entries(p.inj || {}).forEach(([k, n]) => { if (INJ[k]) for (let j = 0; j < int(n, 0, 3); j++) inj.push(INJ[k]); });
    for (let j = 0; j < int(p.ni, 0, 3); j++) inj.push('Serious Injury (NI)');
    x.push(`\t<player nr="${int(p.nr, 1, 99) || i + 1}" id="${id}_${i + 1}">`, `\t\t<name>${esc(clip(p.name, 30) || 'Player ' + (i + 1))}</name>`, `\t\t<gender>male</gender>`,
      `\t\t<positionId>bb.${T.race}.${pos.toLowerCase()}</positionId>`,
      sk.length ? `\t\t<skillList>${sk.map(s => `\n\t\t\t<skill>${esc(s)}</skill>`).join('')}\n\t\t</skillList>` : `\t\t<skillList/>`,
      inj.length ? `\t\t<injuryList>${inj.map(s => `\n\t\t\t<injury>${esc(s)}</injury>`).join('')}\n\t\t</injuryList>` : `\t\t<injuryList/>`,
      `\t\t<playerStatistics currentSpps="${int(p.spp, 0, 999)}"/>`, `\t</player>`);
  });
  x.push(`</team>`, ``);
  return { id, xml: x.join('\n') };
}
function saveTeam(id, xml) {   // (written beside, then renamed in: FFB reads the folder again when it changes)
  const f = path.join(TEAMS, 'team_' + id + '.xml'), tmp = path.join(TEAMS, '.' + id + '.tmp');
  fs.writeFileSync(tmp, xml); fs.renameSync(tmp, f);
  try { const now = new Date(); fs.utimesSync(TEAMS, now, now); } catch (e) {}
}

// ---- the computer as a coach: one ai-coach.js per match, with that race's team ----
const running = new Map();   // game name -> { ch, coach }
// a coach's own computer matches end when they start another one, abandon one (POST /stop), or are away 30 minutes (ai-coach.js AWAY_MIN)
function stopAi(coach, game) {
  let n = 0;
  for (const [k, r] of running) if (r.coach === coach && (!game || k === game)) { try { r.ch.kill(); } catch (e) {} n++; log('AI', k, 'stopped for', coach); }
  return n;
}
function startAi(race, coach) {
  if (!AI_KEY) throw new Error('the computer coach has no login on this server');
  if (!DATA.races[race] || !fs.existsSync(path.join(TEAMS, `team_bludbowl_ai_${race}.xml`))) throw new Error('the computer has no team of that race');
  for (const [k, r] of running) if (r.coach === coach) { try { r.ch.kill(); } catch (e) {} running.delete(k); log('AI', k, 'replaced for', coach); }   // (the match they left behind)
  if (running.size >= MAX_AI) throw new Error('the computer is already coaching ' + running.size + ' matches: try again later');
  const game = 'ai-' + race + '-' + crypto.randomBytes(3).toString('hex');
  const ch = spawn('node', [path.join(__dirname, '..', 'ffb-test', 'ai-coach.js'), AI_COACH, AI_KEY, game, 'teamBludBowlAI_' + race],
    { cwd: path.join(__dirname, '..', 'ffb-test'), env: Object.assign({}, process.env, { FFB, AWAY_MIN: process.env.AWAY_MIN || '30' }), stdio: ['ignore', 'ignore', 'inherit'] });
  running.set(game, { ch, coach }); log('AI', game, 'started for', coach);
  const kill = setTimeout(() => { try { ch.kill(); } catch (e) {} }, 3 * 3600e3);   // (a match that hung)
  ch.on('exit', c => { clearTimeout(kill); if (running.get(game) && running.get(game).ch === ch) running.delete(game); log('AI', game, 'ended', c); });
  return game;
}

// ---- the web side ----
const send = (res, code, o) => { res.writeHead(code, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Allow-Methods': 'GET, POST, OPTIONS' }); res.end(JSON.stringify(o)); };
const body = req => new Promise((ok, bad) => { let b = ''; req.on('data', d => { b += d; if (b.length > 200000) { bad(new Error('too big')); req.destroy(); } }); req.on('end', () => { try { ok(JSON.parse(b || '{}')); } catch (e) { bad(new Error('not JSON')); } }); });
const tries = new Map();   // (a few wrong logins a minute from one address, at most)
http.createServer(async (req, res) => {
  const url = req.url.replace(/^\/bb/, '').split('?')[0];
  if (req.method === 'OPTIONS') return send(res, 204, {});
  try {
    if (req.method === 'GET' && url === '/races') return send(res, 200, { races: Object.entries(DATA.races).filter(([k]) => fs.existsSync(path.join(TEAMS, `team_bludbowl_ai_${k}.xml`))).map(([k, R]) => ({ key: k, name: R.name })), busy: running.size, max: MAX_AI });
    if (req.method !== 'POST' || !['/team', '/ai', '/stop'].includes(url)) return send(res, 404, { error: 'no such thing here' });
    const ip = String(req.headers['x-forwarded-for'] || req.socket.remoteAddress || '').split(',')[0].trim(), tr = tries.get(ip) || { n: 0, t: Date.now() };
    if (Date.now() - tr.t > 60e3) { tr.n = 0; tr.t = Date.now(); }
    if (tr.n >= 5) return send(res, 429, { error: 'too many wrong logins: wait a minute' });
    const b = await body(req), coach = clip(b.coach, 40), key = String(b.key || '').slice(0, 100);
    if (!coach || !key || !(await checkLogin(coach, key))) { tr.n++; tries.set(ip, tr); return send(res, 403, { error: 'wrong coach name or key' }); }
    if (url === '/team') { const t = teamXml(coach, b.team || {}); saveTeam(t.id, t.xml); log('team', t.id, 'for', coach); return send(res, 200, { teamId: t.id }); }
    if (url === '/stop') return send(res, 200, { stopped: stopAi(coach, b.game ? String(b.game).slice(0, 60) : '') });
    if (url === '/ai') { const game = startAi(String(b.race || ''), coach); await new Promise(r => setTimeout(r, 2500)); return send(res, 200, { game }); }   // (a moment for it to join first)
  } catch (e) { return send(res, 400, { error: String(e && e.message || e).slice(0, 200) }); }
}).listen(PORT, '127.0.0.1', () => log('BludBowl helper on', PORT, '->', FFB, 'teams in', TEAMS));

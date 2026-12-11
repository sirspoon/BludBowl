#!/usr/bin/env node
// Claude as a computer coach in BludBowl: a small local server the game asks for each of its decisions.
//
//   node tools/claude-coach/server.js [--brain cli|mcp|api|random] [--claude <path to claude>] [--commentary] [--model claude-opus-5-5] [--effort medium] [--port 8777]
//   --commentary: Claude says what it's doing and why with each decision; the game shows it in the match log (costs a little more).
//
// Then open http://127.0.0.1:8777/ (this server serves the game too), Settings -> Computer coach -> Claude, and play a match
// against the computer. The page (DR in index.html's AI module, the same hook drefsante uses) posts each decision here; this
// server describes the position to Claude, checks the answer against the legal options and sends it back as the page's plan.
// Questions Claude isn't asked (set-ups, kicks, pushes, follow-ups...) are left to the game's own AI.
//
// Brains: cli   - a fresh `claude -p` (Claude Code's command line, on your Claude plan) for each decision: the cheapest way to
//                 play on a plan. --claude <path> if claude isn't on PATH; --model opus|sonnet; --effort low|medium|high.
//         api   - the Claude API (ANTHROPIC_API_KEY, or `ant auth login`); costs per call.
//         mcp   - a Claude Code session plays through tools/claude-coach/mcp.js (no API bill; slower).
//         random - random legal moves, for testing the plumbing.
// Every decision is logged to tools/claude-coach/logs/<game>.jsonl (situation, question, answer, timing, tokens).
'use strict';
const http = require('http'), fs = require('fs'), path = require('path');
const R = require('./render');

const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i > 0 ? process.argv[i + 1] : d; };
const PORT = +arg('port', 8777), HOST = arg('host', '127.0.0.1'), BRAIN = arg('brain', 'mcp');
const MODEL = arg('model', 'claude-opus-5-5'), EFFORT = arg('effort', 'medium'), VERBOSE = process.argv.includes('--verbose');
const COMMENT = process.argv.includes('--commentary'); R.setCommentary(COMMENT);
const CLAUDE = arg('claude', 'claude'), CLI_MODEL = arg('model', 'opus');   // (--brain cli: the claude command, and its model alias)
const REPO = path.resolve(__dirname, '..', '..'), LOGS = path.join(__dirname, 'logs');
fs.mkdirSync(LOGS, { recursive: true });
const ASKED = new Set(['turn', 'blockReroll', 'reroll']);   // (block dice: the game's own pick, which knows the skills - Claude only decides re-rolls)
const MQ = { pending: null, waiters: [], n: 0 };   // (--brain mcp: the question waiting for Claude Code)

// ---- brains: (system, prompt) -> { text, usage } ----
const brains = {
  random: async (sys, prompt, ctx) => {
    const st = ctx.st, r = Math.random;
    if (+arg('delay', 0)) await new Promise(res => setTimeout(res, +arg('delay', 0) * 1000));   // (--delay s: a slow coach, for testing)
    if (ctx.q === 'dice') return { text: JSON.stringify({ die: Math.floor(r() * ctx.req.faces.length) }) };
    if (ctx.q === 'blockReroll' || ctx.q === 'reroll') return { text: JSON.stringify({ reroll: r() < 0.5 }) };
    const opts = (st.opts || []).filter(o => st.activePlayer == null || o.id === st.activePlayer);
    if (!opts.length || (st.activePlayer == null && r() < 0.08)) return { text: '{"action":"end_turn"}' };
    const o = opts[Math.floor(r() * opts.length)], p = st.players.find(q => q.id === o.id), L = ctx.L;
    if (st.activePlayer != null && st.action === 'blitz' && !p.hasBlocked && o.blocks && o.blocks.length) return { text: JSON.stringify({ action: 'blitz', target: L.of(st.players.find(q => q.id === o.blocks[0].t)) }) };
    if (st.activePlayer != null && r() < 0.5) return { text: '{"action":"end_player"}' };
    if (st.activePlayer == null && r() < 0.5) {   // (a whole-turn plan: several players' moves, a hand-off or pass when carrying)
      const acts = [];
      opts.filter(o2 => o2.reach.some(x => x[1] >= 100)).slice(0, 3).forEach(o2 => { const q2 = st.players.find(q => q.id === o2.id), s2 = o2.reach.filter(x => x[1] >= 100);
        const mate = st.players.find(q => q.team === st.me && q.id !== q2.id && q.x != null && q.state === 'up' && Math.max(Math.abs(q.x - q2.x), Math.abs(q.y - q2.y)) <= 5);
        if ((st.ball || {}).carrier === q2.id && mate) acts.push({ action: r() < 0.5 ? 'handoff' : 'pass', player: L.of(q2), target: L.of(mate) });
        else if (s2.length) acts.push({ action: 'move', player: L.of(q2), to: R.sqXY(s2[Math.floor(r() * s2.length)][0]), continue: r() < 0.2 }); });
      acts.push({ action: 'end_turn' });
      return { text: JSON.stringify({ notes: 'test plan', say: 'testing a plan', actions: acts }) };
    }
    const good = (o.blocks || []).filter(b => b.mine && b.n >= 2);
    if (good.length) return { text: JSON.stringify({ action: 'block', player: L.of(p), target: L.of(st.players.find(q => q.id === good[0].t)) }) };
    const safe = o.reach.filter(x => x[1] >= 100);
    if (!safe.length) return { text: JSON.stringify({ action: 'end_player' }) };
    const s = safe[Math.floor(r() * safe.length)][0];
    return { text: JSON.stringify({ action: 'move', player: L.of(p), to: R.sqXY(s) }) };
  },
  api: (() => {
    let client = null;
    return async (sys, prompt) => {
      if (!client) { const Anthropic = require('@anthropic-ai/sdk'); client = new (Anthropic.default || Anthropic)(); }
      const res = await client.beta.messages.create({
        model: MODEL, max_tokens: 16000,
        betas: ['server-side-fallback-2026-07-01'], fallbacks: 'default',   // (a refused request is re-run on a fallback model)
        output_config: { effort: EFFORT },
        system: [{ type: 'text', text: sys, cache_control: { type: 'ephemeral' } }],
        messages: [{ role: 'user', content: prompt }],
      });
      if (res.stop_reason === 'refusal') throw new Error('refused');
      return { text: res.content.filter(b => b.type === 'text').map(b => b.text).join('\n'), usage: res.usage };
    };
  })(),
  // a fresh `claude -p` for each decision, on the owner's Claude plan: nothing carried over from one decision to the next, so
  // usage doesn't grow through the match (the mcp mode re-reads the whole match so far at every call)
  cli: (() => {
    const os = require('os'), { spawn } = require('child_process');
    const sysFile = path.join(os.tmpdir(), 'bludbowl-coach-rules.txt');
    return (sys, prompt) => new Promise((res, rej) => {
      fs.writeFileSync(sysFile, sys);
      const args = ['-p', '--output-format', 'json', '--system-prompt-file', sysFile, '--tools', '', '--strict-mcp-config',
        '--no-session-persistence', '--disable-slash-commands', '--model', CLI_MODEL, '--effort', EFFORT];
      const win = process.platform === 'win32';
      const ch = spawn(CLAUDE, win ? args.map(a => (a === '' ? '""' : /[\s"]/.test(a) ? '"' + a.replace(/"/g, '\\"') + '"' : a)) : args, { shell: win });
      let out = '', err = '';
      ch.stdout.on('data', d => (out += d)); ch.stderr.on('data', d => (err += d));
      ch.on('error', rej);
      ch.on('close', code => {
        let j = null; try { j = JSON.parse(out); } catch (e) {}
        if (!j) return rej(new Error(`claude -p failed (${code}): ${(err || out).slice(0, 300)}`));
        if (j.is_error) return rej(new Error('claude -p: ' + String(j.result || j.subtype).slice(0, 300)));
        res({ text: String(j.result || ''), usage: Object.assign({}, j.usage, { cost: j.total_cost_usd }) });
      });
      ch.stdin.end(prompt);
    });
  })(),
  mcp: (sys, prompt) => new Promise(res => {   // a Claude Code session takes the questions through mcp.js (GET /mcp/next, POST /mcp/answer)
    MQ.pending = { id: (++MQ.n).toString(36), prompt, res };
    MQ.waiters.splice(0).forEach(w => w());
  }),
};

const mem = new Map();   // per game: { turnKey, notes, done[] } - what Claude did earlier this turn
const log = (game, o) => fs.appendFile(path.join(LOGS, game.replace(/[^\w-]/g, '') + '.jsonl'), JSON.stringify(o) + '\n', () => {});

// what happened since the last question, as far as this turn's plan goes: did the last action do what it meant to?
function offPlan(m, st, L) {
  const e = m.expect; if (!e) return null;
  const p = st.players.find(q => q.id === e.pid);
  if (!p || p.x == null) return `${e.who} is off the pitch`;
  if (p.state !== 'up') return `${e.who} went down`;
  if (e.to != null && R.sqId(p.x, p.y) !== e.to) return `${e.who} didn't reach (${R.sqXY(e.to)})`;
  if (e.ball && (st.ball || {}).carrier !== e.pid) return `${e.who} hasn't got the ball`;
  return null;
}

async function decide(req) {
  const st = req.state, q = req.q;
  if (!ASKED.has(q) || !st) return { error: 'pass', pass: true };   // (the game's own AI decides)
  const L = R.labels(st), game = req.game || 'game';
  const key = `${st.half}:${st.turnNo ? st.turnNo[st.me] : ''}`;
  let m = mem.get(game); if (!m || m.turnKey !== key) { m = { turnKey: key, notes: '', done: [], queue: [], expect: null }; mem.set(game, m); }
  let note = '';
  // a player still "in action" after his block or Blitz that Claude didn't keep open: finish him without asking
  if (q === 'turn' && st.activePlayer != null && m.closeNext === st.activePlayer) {
    m.closeNext = null; const p = st.players.find(x => x.id === st.activePlayer);
    log(game, { t: Date.now(), q, auto: 'end_player' }); return { plan: `END_PLAYER_TURN;${R.nm(p)}` };
  }
  // the same block-dice question twice (the page can ask again while its dice window closes): the same answer
  if ((q === 'dice' || q === 'blockReroll') && m.last && m.last.key === q + JSON.stringify([req.faces, req.atk, req.def]) && Date.now() - m.last.t < 15000) return m.last.reply;
  // block-dice re-roll: no question when the dice already give the best result there is (the target down, or no harm when they pick)
  if (q === 'blockReroll') {
    const b = R.blockRead(st, req);
    if (b.pick.v === 'good' || (!req.ours && b.pick.v === 'ok')) { log(game, { t: Date.now(), q, auto: 'no re-roll', why: b.pick.t }); return { reroll: false }; }
  }
  if (q === 'turn' && m.queue.length) {   // the rest of a plan Claude gave earlier this turn: carried on while it still fits
    const why = offPlan(m, st, L);
    if (!why) {
      const a = m.queue.shift(), r = R.toPlan(a, st, L);
      if (!r.retry) { m.done.push(r.said); m.expect = r.expect; m.closeNext = r.close; log(game, { t: Date.now(), q, queued: a, reply: { plan: r.plan } }); return { plan: r.plan }; }
      note = `Your planned "${JSON.stringify(a)}" couldn't go ahead: ${r.retry}`;
    } else note = `Your plan stopped: ${why}.`;
    m.queue = [];
  } else if (q === 'turn' && m.expect) { const why = offPlan(m, st, L); if (why) note = `Note: ${why}.`; }
  const small = q !== 'turn';   // (dice and re-rolls: the short question alone)
  const prompt0 = (small ? R.brief(st, L) : R.situation(st, L)) + '\n\n' + (note ? note + '\n' : '') + R.question(q, st, L, req, m);
  let prompt = prompt0, t0 = Date.now(), shown = 0;
  for (let tries = 0; tries < 3; tries++) {
    let out;
    try { out = await brains[BRAIN](R.RULES, prompt, { q, st, req, L }); }
    catch (e) { log(game, { t: Date.now(), q, error: String(e.message || e) }); return { error: String(e.message || e) }; }
    const a = R.parseJSON(out.text);
    let reply = null, why = null;
    if (!a) why = 'I could not read that as JSON.';
    else if (q === 'turn' && a.action === 'show' && shown++ < 4) { why = 'Here it is.'; prompt = prompt0 + '\n\n' + R.fullOptions(st, L, a.player) + '\n\nNow answer the question.'; log(game, { t: Date.now(), q, answer: out.text, show: a.player, usage: out.usage }); tries--; continue; }
    else if (q === 'turn') {
      const list = Array.isArray(a.actions) ? a.actions : [a];
      const r = list.length ? R.toPlan(list[0], st, L) : { retry: 'No action given.' };
      if (r.retry) why = r.retry;
      else { reply = { plan: r.plan }; m.done.push(r.said); m.expect = r.expect; m.closeNext = r.close; m.queue = list.slice(1); if (a.notes) m.notes = String(a.notes).slice(0, 300); }
    }
    else if (q === 'dice') { const i = +a.die; if (Number.isInteger(i) && i >= 0 && i < req.faces.length) reply = { index: i }; else why = 'Pick a die by its index.'; }
    else reply = { reroll: !!a.reroll };
    log(game, { t: Date.now(), q, me: st.me, half: st.half, turn: st.turnNo, prompt: tries ? prompt.slice(prompt0.length) : prompt, answer: out.text, reply, retry: why, ms: Date.now() - t0, usage: out.usage });
    if (VERBOSE) console.log(q, '->', out.text.replace(/\s+/g, ' ').slice(0, 200), why ? `  (retry: ${why})` : '');
    if (reply) {
      if (COMMENT && a.say) reply.say = String(a.say).slice(0, 400);
      if (q === 'dice' || q === 'blockReroll') m.last = { key: q + JSON.stringify([req.faces, req.atk, req.def]), t: Date.now(), reply: Object.assign({}, reply, { say: undefined }) };
      return reply;
    }
    prompt = prompt0 + `\n\nYour answer: ${String(out.text).slice(0, 500)}\nThat didn't work: ${why} Try again.`;
  }
  m.queue = [];
  return { error: 'no legal answer' };
}

const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.css': 'text/css', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.webp': 'image/webp', '.md': 'text/plain' };
const cors = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Allow-Private-Network': 'true' };
const body = r => new Promise(res => { let b = ''; r.on('data', c => (b += c)); r.on('end', () => res(b)); });
const send = (res, code, obj) => { res.writeHead(code, Object.assign({ 'Content-Type': 'application/json' }, cors)); res.end(JSON.stringify(obj)); };

http.createServer(async (req, res) => {
  if (req.method === 'OPTIONS') { res.writeHead(204, cors); return res.end(); }
  const url = new URL(req.url, 'http://x');
  // the Claude Code side (mcp.js): wait for the next question / answer it
  if (url.pathname === '/mcp/next') {
    const q = MQ; if (BRAIN !== 'mcp') return send(res, 400, { error: 'not running with --brain mcp' });
    const give = () => send(res, 200, q.pending ? { id: q.pending.id, prompt: q.pending.prompt, rules: R.RULES } : { waiting: true });
    if (q.pending) return give();
    const tm = setTimeout(() => { q.waiters = q.waiters.filter(w => w !== fire); give(); }, +(url.searchParams.get('wait') || 50) * 1000);
    const fire = () => { clearTimeout(tm); give(); };
    q.waiters.push(fire); return;
  }
  if (url.pathname === '/mcp/answer' && req.method === 'POST') {
    const q = MQ, b = JSON.parse(await body(req) || '{}');
    if ( !q.pending || q.pending.id !== b.id) return send(res, 409, { error: 'no such question (answered already?)' });
    const p = q.pending; q.pending = null; p.res({ text: String(b.answer || '') });
    return send(res, 200, { ok: true });
  }
  if (req.method === 'POST') {
    let r; try { r = JSON.parse(await body(req)); } catch (e) { return send(res, 400, { error: 'bad json' }); }
    if (r.q === 'hello') return send(res, 200, { ok: true, name: 'Claude', rich: true });
    return send(res, 200, await decide(r));
  }
  // GET: the game's own files
  let f = path.normalize(path.join(REPO, decodeURIComponent(url.pathname === '/' ? '/index.html' : url.pathname)));
  if (!f.startsWith(REPO) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404, cors); return res.end('not found'); }
  // ?vs=x (or ?vs=classic): Claude coaches Team 2 and the game's AI (brain x / Classic) Team 1 - set both teams to Computer
  // in an Exhibition and watch. (window.AIP is the per-team AI setting test runs use; it beats Settings -> Computer coach.)
  const vs = url.searchParams.get('vs');
  if (path.basename(f) === 'index.html' && (vs === 'x' || vs === 'classic')) {
    const aip = `<script>window.AIP=[{brain:'${vs}'},{brain:'dref'}];</script>`;
    res.writeHead(200, Object.assign({ 'Content-Type': 'text/html; charset=utf-8' }, cors));
    return res.end(fs.readFileSync(f, 'utf8').replace(/<head[^>]*>/i, m => m + aip));
  }
  res.writeHead(200, Object.assign({ 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' }, cors));
  fs.createReadStream(f).pipe(res);
}).listen(PORT, HOST, () => console.log(`Claude coach (${BRAIN}${BRAIN === 'api' ? ', ' + MODEL + ', effort ' + EFFORT : ''}) at http://${HOST}:${PORT}/ - open it, then Settings -> Computer coach -> Claude`));

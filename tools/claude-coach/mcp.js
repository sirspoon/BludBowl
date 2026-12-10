#!/usr/bin/env node
// The Claude Code side of the Claude coach: an MCP server (stdio) with two tools, so a Claude Code session can play BludBowl
// with no API bill. It talks to tools/claude-coach/server.js started with --brain mcp.
//
//   node tools/claude-coach/server.js --brain mcp          (in one terminal; open http://127.0.0.1:8777/ and start a match)
//   claude mcp add bludbowl -- node /path/to/BludBowl/tools/claude-coach/mcp.js     (once)
//   then in Claude Code: "Play BludBowl: follow tools/claude-coach/PLAY.md"
//
// Tools: next_decision (waits for the game's next question and returns it) and answer (answers it, then waits for and returns
// the next one, so a match is one tool call per decision). BLUDBOWL_COACH=http://127.0.0.1:8777 to point elsewhere.
'use strict';
const BASE = process.env.BLUDBOWL_COACH || 'http://127.0.0.1:8777';
let rulesShown = false;

async function next(wait = 50) {
  let r;
  try { r = await fetch(`${BASE}/mcp/next?wait=${wait}`).then(x => x.json()); }
  catch (e) { return `The coach server isn't answering at ${BASE}: start it with  node tools/claude-coach/server.js --brain mcp`; }
  if (r.error) return r.error;
  if (r.waiting) return 'No decision waiting yet (the other side may be playing, or a match not started). Call next_decision again.';
  const rules = rulesShown ? '' : r.rules + '\n\n----\n\n';
  rulesShown = true;
  return `${rules}Decision id: ${r.id}\n\n${r.prompt}\n\n(Answer with the answer tool: id "${r.id}" and your JSON.)`;
}

const TOOLS = [
  { name: 'next_decision', description: 'Wait for BludBowl\'s next decision for your team and return the situation, the legal options and the question.',
    inputSchema: { type: 'object', properties: { wait_seconds: { type: 'number', description: 'How long to wait (default 50).' } } } },
  { name: 'answer', description: 'Answer the current decision with the JSON the question asks for. Returns the next decision (or says none is waiting yet).',
    inputSchema: { type: 'object', properties: { id: { type: 'string' }, answer: { type: 'string', description: 'The JSON answer, e.g. {"action":"move","player":"A","to":[12,7]}' } }, required: ['id', 'answer'] } },
];

async function call(name, a) {
  if (name === 'next_decision') return next(a.wait_seconds || 50);
  if (name === 'answer') {
    const ans = typeof a.answer === 'string' ? a.answer : JSON.stringify(a.answer);
    let r;
    try { r = await fetch(`${BASE}/mcp/answer`, { method: 'POST', body: JSON.stringify({ id: a.id, answer: ans }) }).then(x => x.json()); }
    catch (e) { return `The coach server isn't answering at ${BASE}.`; }
    if (r.error) return r.error + ' Call next_decision.';
    return 'Answer taken.\n\n' + await next(50);
  }
  throw new Error('unknown tool ' + name);
}

// JSON-RPC over stdio, one message per line
const send = m => process.stdout.write(JSON.stringify(m) + '\n');
let buf = '';
process.stdin.on('data', async d => {
  buf += d;
  let i;
  while ((i = buf.indexOf('\n')) >= 0) {
    const line = buf.slice(0, i).trim(); buf = buf.slice(i + 1);
    if (!line) continue;
    let m; try { m = JSON.parse(line); } catch (e) { continue; }
    handle(m).catch(e => m.id != null && send({ jsonrpc: '2.0', id: m.id, error: { code: -32603, message: String(e.message || e) } }));
  }
});
async function handle(m) {
  if (m.method === 'initialize') return send({ jsonrpc: '2.0', id: m.id, result: { protocolVersion: (m.params && m.params.protocolVersion) || '2025-06-18', capabilities: { tools: {} }, serverInfo: { name: 'bludbowl-coach', version: '1.0.0' } } });
  if (m.method === 'tools/list') return send({ jsonrpc: '2.0', id: m.id, result: { tools: TOOLS } });
  if (m.method === 'tools/call') { const text = await call(m.params.name, m.params.arguments || {}); return send({ jsonrpc: '2.0', id: m.id, result: { content: [{ type: 'text', text }] } }); }
  if (m.method === 'ping') return send({ jsonrpc: '2.0', id: m.id, result: {} });
  if (m.id != null && !(m.method || '').startsWith('notifications/')) send({ jsonrpc: '2.0', id: m.id, error: { code: -32601, message: 'no such method' } });
}

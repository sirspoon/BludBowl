# Claude as a computer coach

Claude coaches one side of a BludBowl match: against you, or against the game's own AI. Like botbowlbench
(github.com/AndreasThinks/botbowlbench), but in BludBowl itself: the game's own rules, dice and screens; Claude only decides.

How it works: the game already asks a local server for every decision when the computer coach is an outside one (the hook
drefsante uses, `DR` in index.html). `server.js` answers it: it describes the position to Claude (a text board, both teams, the
legal options worked out by the game: each player's reachable squares with the odds, blocks with the dice, the best square to
Blitz each opponent from, fouls), checks the answer and hands it back as the page's plan. The game picks the safest route to
the square Claude names. Claude decides player actions and re-rolls (the game picks the block die itself, by the skills of both players: each block option tells Claude which faces knock that target down, and a block re-roll is only asked when the dice don't already give the best result); set-ups, kicks, pushes and follow-ups are left
to the game's AI for now. Every decision goes in `logs/<game>.jsonl` (prompt, answer, timing, tokens).

## Playing on your Claude plan, the cheap way (recommended)

    node tools/claude-coach/server.js --brain cli --commentary   (--claude "<path to claude.exe>" if claude isn't on PATH)

Each decision is a fresh `claude -p` call (Claude Code's command line, signed in with your plan): no tools, the coaching rules as
its system prompt, nothing carried over from earlier decisions. The first match in the mcp mode (below) used ~14.8M tokens in
44 minutes, 98.6% of it re-reading the conversation so far at every call; one fresh call per decision avoids that.
`--model opus|sonnet`, `--effort low|medium|high`. Start a match as below; no Claude Code session needed.

## Claude v the game's AI, to watch

Open the server's page with `?vs=x` (e.g. http://192.168.50.215:8777/index.html?vs=x on the phone), start an Exhibition with
**both teams set to Computer**: Team 1 is played by brain x (the game's default AI), Team 2 by Claude. `?vs=classic` pits it
against the Classic AI instead. (The server adds `window.AIP` to the page it serves; check: `node tools/ui-tests/claude-vs.js`.)

## Strategy

`STRATEGY.md`: what the coach is told about playing well (in `render.js`: RULES, plus a short "Coach's read" for each turn),
and ideas from it for the game's own AI.

## Playing through a Claude Code session (you can chat with it, but it's heavy on usage)

    node tools/claude-coach/server.js                       (add --commentary for Claude's reasons in the match log)
    claude mcp add bludbowl -- node <full path>/tools/claude-coach/mcp.js      (once)

Open http://127.0.0.1:8777/ (this server serves the game, with its own saved teams), Settings > Computer coach > Claude (it
shows once the server answers), and start a match against the computer. Then in Claude Code: "Play BludBowl: follow
tools/claude-coach/PLAY.md". The game waits while Claude thinks. You can talk to it in Claude Code between moves.

Usage: Claude plans a whole turn in one answer (it's asked again only when something goes wrong), and the prompts are
trimmed (risky squares under 50% are left out unless it asks), so a match is roughly 16 turn plans plus the block dice and
re-roll questions. See how much a match used before relying on it with a Pro plan.

## Other brains
- `--brain api`: the Claude API (ANTHROPIC_API_KEY or `ant auth login`; `npm i @anthropic-ai/sdk`). `--model claude-opus-5-5`
  (default) or e.g. `claude-sonnet-5-5`; `--effort low|medium|high`.
- `--brain random`: random legal moves, to test the plumbing (`--delay 6` makes it slow).

## The protocol
The page posts `{ q, game, state }`; `q` is turn, dice, blockReroll, reroll (and setup, kick, touchback, push, follow, which
this server passes back to the game's AI). `{"q":"hello"}` is answered `{ ok, name: "Claude", rich: true }`: rich makes the page
add races, names and the legal options (`rich()` in index.html). A turn answer is plan lines like drefsante's
(START_MOVE;p3_away, MOVETO;<square>;p3_away, BLOCK;<square>;..., END_PLAYER_TURN, END_TURN); squares y * 26 + x.
MOVETO (the game's own route to a square) is the one addition. A reply may carry `say`, which the page shows in its log.

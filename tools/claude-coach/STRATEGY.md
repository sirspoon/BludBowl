# The Claude coach's strategy guide

What the coach is told about playing well, and why. The coach doesn't read this file: every decision is a fresh
`claude -p` call with tools and slash commands off, so a Claude Code skill would never load. The advice lives in two places
in `render.js` instead, kept short because every decision pays for it:

- **RULES** (the fixed system prompt, ~950 words with the rules summary): turn order, odds, re-rolls, attack, defence,
  loose balls, the clock, direction.
- **The Coach's read** (`read()`, 3-6 lines added to each turn prompt): only the advice for this moment, worked out from the
  position: who has the ball, how far it is from scoring, turns left, the score, re-rolls, which opponents could reach your
  carrier next turn, and a line on each team's style.
  Re-roll questions get a one-line version (turns left, re-rolls lost at half-time, who has the ball).

Sources: standard coaching advice (Goonhammer's risk-management, cage and game-management articles, FUMBBL's newbie tips,
"1000 Losses", the Art of Blocking), our own `ai-training/` comparison with strong FUMBBL coaches, and the coach's two lost
matches (0-2: caged next to the end zone it defends and burned re-rolls early; 1-3: loose balls conceded near its own end
zone, too careful when behind).

## The main points

1. **Order of actions.** Decide the turn's goal first. Stand up prone players you don't need for anything else at the very
   start (Ivan's point after match 3), then other actions that can't fail (plain moves, marking), then
   2-dice blocks you pick (those that free team-mates or hit players near the ball first; a Blitz opens the turn when it
   clears the way to the ball or hits their carrier), then the ball, then risky actions last. If nothing useful is left, end
   the turn rather than gamble.
2. **Know the odds.** 2+ 83%, 3+ 67%, 4+ 50%; with a re-roll 97/89/75%. Chains multiply (three 2+ rolls: 58%). 1 die without
   Block: you fall 1 in 3.
3. **Re-rolls** are lost at half-time: spend freely in the last 2 turns of a half. Before that, keep them for the ball and
   the scoring move.
4. **Attack:** cage the carrier (4 diagonals) in the middle, 3+ squares from the sidelines, 2-4 squares a turn; check no
   opponent can reach the carrier (MA + 2 rushes, dodges needed). Score on the last turn of the half, earlier only if waiting
   risks the ball. Never hold the ball within 5 squares of your own end zone.
5. **Defence:** stay standing and out of reach of their big hitters; a screen 2 squares apart plus 1-2 deep players; make
   them roll dice; hit the carrier with 2 dice or when it's late; foul only when a turnover costs nothing.
6. **Loose ball:** near your own end zone it is the top priority: pick it up or surround it.
7. **Score and clock:** behind late, take risks and spend re-rolls; ahead late, protect the ball and run the clock.
8. **Races:** bashers grind and cage; agile teams score fast and avoid contact; stunties only block with 2 dice. Against
   bashers stay spread out; against agile teams mark receivers and keep a deep player; hit stunties every chance.

## Ideas for the game's own AI

Things in the guide that our AI (`AI` / brain x in index.html) could use or test, cheapest first:

- **Re-rolls lost at half-time:** spend more freely in turns 7-8 of each half (a tolerance that drops with turns left).
  Our AI is known to re-roll too little (ai-training: too cautious generally).
- **Score timing:** with the carrier in reach, score on the last turn unless the cage is threatened; when behind late, score
  as soon as possible to leave time for another drive.
- **Loose-ball danger by field position:** weight securing (or surrounding) a loose ball by how close it is to our own end
  zone, not just by who's nearer.
- **"Can they reach the carrier?" check** at the end of our turn: count each opponent's MA + 2 rushes and dodges into the
  cage; brain x's cage scoring could use it directly.
- **Trailing late:** allow 1-die blocks and Blitzes on the carrier and its cage when behind with 3 turns or fewer left
  (matches the "throws too few blocks" finding).
- **Sideline distance** for the cage (3+ squares) to avoid crowd pushes.
- **Brain x left a lone carrier alone** (match 3, second half turns 4-6): our carrier sat deep in their corner at (2,1) with only
  their Catcher (MA 8) in range, and brain x neither blitzed him nor sent players along the top to close him down. When their
  carrier is alone and near our end zone, pressure on him should outrank everything else.
- **Brain x drifted away from the play** (same turns): two linemen walked to the bottom of the pitch (around (8,10) and (9,11))
  while the ball and all the danger were in the top half. Defensive moves should be weighted by distance to the ball and to the
  lanes the carrier can use, not spread evenly across the pitch.
- **Hand off to a receiver who hasn't acted** (Claude, match 3, second half turn 3: it moved its Catcher next to the marked
  Thrower and handed off, so the Catcher couldn't run on). The thrower should go to the receiver where it can do so safely.
- **Every player ends with a job** (guard, mark, or stand in a lane), including a blitzer after his block: move him on if he has
  movement left.

# Full patch log

Every change to BludBowl in full, newest first. The game's "What's new" (tap the version number on the title screen) shows a shorter summary: CHANGELOG.md.

## v7.34 (22 Dec 2026)
FUMBBL matches and replays (the audit's last two log leftovers): the touchdown line reads "TOUCHDOWN by Lineman #9!" without
FUMBBL's name in brackets, and skills that just apply (Tackle, Block, Dodge, Guard, Mighty Blow, Claws) no longer get a "uses" line.

## v7.33 (22 Dec 2026)
FUMBBL matches and replays (audit items 75-77):
- "X pushed to [x, y].", "X follows up into [x, y]." and "X stays put." after blocks, as in the game.
- Re-rolls in the game's words: "TEAM RE-ROLL used!", "TEAM RE-ROLL used for Block dice!", "X uses Sure Hands to re-roll!", the Loner
  roll, and "Re-rolled 5 (Needed 4+)".
- No log line for a plain Block, and FUMBBL's player names no longer appear in brackets on action lines.

## v7.32 (22 Dec 2026)
FUMBBL matches and replays (audit items 71-74):
- Armour breaks and their injury lines are no longer logged twice.
- Claws reads "Claws! A natural 8 breaks ...'s armour whatever its value." with the Claws pop-up.
- More of the log in the game's words: "--- Humans Turn 2 ---", "Result: POW!" / "Defender Stumbles", "X BLITZ! Target: Y.",
  "BLITZ Block!", "X FOULS Y!", "X falls!", "Dodge: Rolled 5 (Needed 4+)", KO recovery with the team's name. No line for a plain
  move, and no skill list after the armour roll.
- The other side's apothecary decision shows the game's APOTHECARY window wording, with Use Apothecary / Not now.

## v7.31 (22 Dec 2026)
FUMBBL matches and replays (audit items 28 and 39, and the audit's banner note):
- Armour and injury lines in the match log now read as the game's: "Armor broken (9 >= AV9+).", "Injury Roll: 8. ... is KO'd! Sent to
  dugout.", "... suffers a CASUALTY!" and "... leaves the pitch (Badly Hurt)!", in the game's colours.
- The pre-match Intensive Training skill pick has the game's title and words (PRAYER: INTENSIVE TRAINING); Wisdom of the White Dwarf too.
- The action banner names the player you've just picked an action for straight away, not the previous one.

## v7.30 (22 Dec 2026)
FUMBBL test-server matches (audit item 23, the rest, and the audit's Undo note):
- Questions from the server that were still in FUMBBL's small panel now open in the game's own question window: petty cash,
  apothecary, Regeneration re-rolls, Pile Driver, Weather Mage, Prayers to Nuffle skill, picking players or skills, positions,
  journeymen, concede, end action, notices, block dice for two targets.
- Perfect Defence, Quick Snap, Solid Defence, Swarming, High Kick and "too many players" use the top bar's banner and the game's
  event panel (Done, and Back to reserves where it applies), as the game's own kick-off events do.
- Undoing a whole move puts the player back on their action buttons with the action free (Blitz can be picked again), as in the game.

## v7.29 (22 Dec 2026)
FUMBBL test-server matches (audit item 23, first part): the moments where you tap the pitch now ask the way the game does, not in
FUMBBL's small panel:
- Touchback: the TOUCHBACK! notice and the top bar's "TOUCHBACK: CLICK STANDING ..." banner.
- Kick-off: "... KICKOFF: CLICK OPPONENT HALF" in the top bar.
- Interception: the game's log line and banner; tap one of your players to try, or anywhere else (or Let it go) to let it pass.
- Kick-off Return and Pass Block: the game's event panel with Done. Dump-off, a caught bomb and Safe Pair of Hands use the banner too.

## v7.28 (22 Dec 2026)
FUMBBL test-server matches (audit items 8 and 37):
- **No Go button**: as in the game, tap the square again to move there (Space or Enter on a keyboard).
- **Camera** as in the game: it comes in from the whole pitch to follow the other side's players as they act, and goes back to the
  line of scrimmage for each set-up and once the kick-off is down. On your own turn the view is yours to move.

## v7.27 (22 Dec 2026)
- FUMBBL test-server matches: **drag the route's dots**, as in the game. A dot dragged onto another square makes the route go
  through it (the safest way to each such square in turn); the last dot moves where it ends. The odds, D and R marks follow it.
  The match log's first hint now says so too.

## v7.26 (22 Dec 2026)
- FUMBBL test-server matches: **↶ Undo move**, as in the game (Ivan's idea). A move with no dice in it (no dodge, rush or pick-up)
  is walked on your screen but not sent yet, so Undo takes it back. It goes to the server, the whole way in one go, as soon as
  anything can't be taken back: a move with dice, a block or other action, End Activation, End Turn, or 10 seconds left on the
  turn timer. The other coach sees the move then. If the connection drops first, the player simply hasn't moved.

## v7.25 (21 Dec 2026)
FUMBBL test-server matches, your own turn, from the second audit pass (items 61-63, 66-70):
- **Targets marked**: once Block, Blitz, Foul, Stab, Chainsaw Attack or Hypnotic Gaze is picked, the opponents you can hit are
  painted red, as in the game.
- **Target Handoff**: a Handoff has the game's Target Handoff step, with HAND-OFF on each team-mate you can reach.
- **Cancel** before moving goes back to that player's action buttons (still picked); after End Activation their card stays up.
- **Button names and order** as in the game: Move, Block, Blitz, Foul, Secure, Pass, Handoff, then Throw Teammate, Chainsaw
  Attack, Throw Bomb, Punt the ball!, Hail Mary Pass (after Target Pass), Leap / Pogo Stick / Jump over fallen player.
- **Hints** in the match log, as the game gives them ("Tap the square again to move there.", "Select Handoff Target."), with no
  extra line over the buttons; the empty card says "Select any player to inspect".
- **Player card**: "Humans Lineman #8" (or "Name (Position)"), as in the game.
- **Rosters** button back in the top bar; **keys** M/B/L/F/P/H/E, Esc and Space/Enter work as in the game.

## v7.24 (21 Dec 2026)
- The coloured movement squares (Painted tiles, Zones and Classic) and the planned route with its odds only show while you move your
  own player. They stay hidden while the computer moves, and in online matches while the other coach moves (with them the red box on
  the other coach's Blitz target). On the Ball, a move in the opposition's turn, still shows its squares to the coach making it. Two
  coaches sharing one device both see theirs. FUMBBL matches already worked this way.

## v7.23 (21 Dec 2026)
- FUMBBL test-server matches: a prone player given a Move can end their activation straight away and stay on their feet
  (End Activation uses FFB's Stand Up action). Before, the button said Cancel and called the Move off, so they went back down.

## v7.22 (20 Dec 2026)
- Blitz target, slicker (the owner's ask): one tap on an opponent picks the target straight away (no "Blitz them" confirm), and
  the movement squares show at once. Until the Blitzer takes a step, a tap on another standing opponent switches the target
  (logged); the first step locks it in. Cancel in the unit panel still calls the Blitz off.
- FUMBBL matches the same. FUMBBL's server can't change a target once named, so a switch calls the Blitz off (the player goes
  back unused) and declares it again with the new target, without showing the pick.
- Tests: `tools/ui-tests/blitz-target.js` (switching, and locked after a step, by real taps), `tools/ffb-test/play-test.js` (a switch on the server).

## v7.21 (20 Dec 2026)
- Movement squares, Zones style: the dark-outlined coloured border lines between the risk areas are gone. Each edge is now a
  soft fade in the riskier area's colour; the area fills are a touch stronger and the rush hatching a touch lighter, so the
  areas still read.
- A Blitz's named target gets a red box on its square (in place of the move zone's edge round the player), in every
  movement-square style.

## v7.20 (20 Dec 2026)
- Fixed: taps on the pitch were ignored while the game asked you to pick a player or square there (the pick banner: the Blitz
  target from v7.18, Hypnotic Gaze, Zoat, Swarming, Trickster, spells and the rest). The pick locks the game, and the pitch
  dropped every tap while it was locked. Only the pick's own buttons worked. `tools/ui-tests/blitz-target.js` now taps the
  pitch itself (phone across and up-and-down, desktop).

## v7.19 (20 Dec 2026)
- FUMBBL test-server matches pick the Blitz target the way normal games do (v7.18): the "Blitz: pick the target" banner over
  every standing opponent (those in reach glow), "Blitz them" or a second tap sends it to the server, and the target glows red
  while the Blitzer moves. Cancel now really calls the Blitz off (FFB wants the Blitzer himself sent as the target; the old
  Cancel button in the unit panel left FFB still waiting). The BLITZ banner waits while the pick is open, so it doesn't cover it.
  Test: `tools/ffb-test/play-test.js` (Blitz checks; `BLITZONLY=1` stops the match once they're done).

## v7.18 (20 Dec 2026)
- **Blitz target first** (the rules, and what FUMBBL matches already ask): tapping Blitz opens a pick banner ("Blitz: pick the
  target") over the pitch. Every standing opponent can be picked; the ones the player can reach this turn glow. Tap one, then
  "Blitz them" (or tap them again). Cancel declares nothing, so the Blitz is still there. Once named, the Blitz's block (or a
  Stab, Chainsaw, Projectile Vomit, Breathe Fire or Chomp in its place) can only go on that player, who glows red until the
  block is made. The match log names the target. Plain Blocks are not affected.
- The computer names its plan's target as it declares the Blitz and blocks that player (checked over a whole computer match:
  every Blitz block on its named target). The same in two-device play: the pick shows on the blitzing coach's own screen.
- The coaching notes on blitzing mention naming the target. Test: `tools/ui-tests/blitz-target.js`; `net-live.js` checks a guest's Blitz.

## v7.17 (20 Dec 2026)
- FUMBBL test-server matches: when the other coach's turn time runs out, a small grey "Their time's up · end their turn" link
  appears under the top bar. It asks first (End their turn / Let them carry on), then calls FFB's timeout, which ends their turn.

## v7.16 (20 Dec 2026)
FUMBBL test-server matches:
- **No cheerleaders' half-time show**: it's long, and the server and the other coach don't wait for it. The HALF TIME notice stays.
- **Chat**: double-tap the match log to send the other coach a message, as in two-device play. Both coaches' messages show
  in the log (yours amber, theirs blue).
- **Turn timer**: in your turn's last minute a red pill under the top bar counts down and flashes ("40s left this turn"),
  using the match's turn time (4 minutes unless set otherwise); at zero it says the other coach can end your turn.

## v7.15 (20 Dec 2026)
- FUMBBL test-server matches: when your player is blocked and has Dodge, it's used without a "Use Dodge?" question, as in
  the normal game (audit item 60).

## v7.14 (20 Dec 2026)
FUMBBL test-server matches, from round 5 of the audit:
- **Roll Failed!** shows 6+ where FFB's sum is higher ("Needed a 8+" before), with the right chance, as in the game.
- **Follow-ups** are always offered as the FOLLOW UP square on the pitch: when the square wasn't caught at the block, it's
  worked out from where the attacker and the pushed player stand (it fell back to a Follow up? window).
- **Player names** in the apothecary and other questions match the notices ("Goblin #12", not FFB's "Goblin6 #12").

## v7.13 (20 Dec 2026)
FUMBBL test-server matches, from round 4 of the audit:
- **Each removal notice and skill pop-up once** (KO / casualty notices and Mighty Blow came twice at the same moment).
- **Full time**: the celebrations play out before the FULL TIME board (a second end-of-match signal cut them short), and no
  "X SETUP" notice after the last touchdown.
- **After a reconnect** the match remembers what it has already shown (set-up notices, close-ups, the intro), so nothing repeats
  or goes missing.
- **Throw Team-mate's Roll Failed!** shows the roll that failed (it said "rolled ?").
- **Using an inducement mid-match** (e.g. Throw a Rock) is asked in the game's own window, with its proper name.
- **The top bar** stays on your turn while the other coach answers something during it (it said "Their turn…").

## v7.12 (20 Dec 2026)
FUMBBL test-server matches, from round 3 of the audit:
- **Set-up notices**: both teams' "X SETUP" every drive (not only at the start of a half), with the right Kicking / Receiving
  words, in their place among the other notices (they now come from the match itself, and one skipped while the pitch catches
  up is still shown).
- **Order of notices**: KO RECOVERY after the touchdown or half time, as in the game, and none at full time.
- **Injuries shown once**: FUMBBL sends each injury twice; the removal notice, the skill pop-up (e.g. Mighty Blow) and the log
  line came twice.
- **Sounds**: a footstep for each square moved, the foul's stomp (and a laugh when it hurts and the ref misses it), the throw
  sound for every pass but a fumble.
- **Roll Failed!**: the number needed and rolled are the failed roll's own ("THROW TEAM-MATE FAILED!", "BOMB FAILED!"), and a
  bomb's roll window says BOMB.
- **Close-ups** (Throw Team-mate too) wait until your re-roll or question window is answered.
- **Follow-ups** on the pitch (FOLLOW UP square) when the other coach picked the die or the push as well.
- **Half time**: your set-up stays hidden until the half-time show is over.

## v7.11 (20 Dec 2026)
FUMBBL test-server matches:
- **Questions in the game's own window**: skill use (titled with the skill, e.g. STAND FIRM), APOTHECARY (the game's text, Use
  Apothecary / Not now), CHAINSAW (Use Chainsaw / Just the boot), ARGUE THE CALL?, USE A BRIBE? (Use Bribe / Accept Send-off),
  Kick, Piling On, Bloodlust, pick-up, punt, kick-off result, Igor / Mortuary Assistant. They were FUMBBL-style lines in a panel
  at the bottom.
- **Block window**: the game's heading ("HUMANS CHOOSES", red with DANGER! when the defender picks), "Tap a die to select", and
  Use Team Reroll above the dice as in the game.
- **Leave** (in the panel) opens the game's exit window instead of the browser's confirm box.

## v7.10 (20 Dec 2026)
FUMBBL test-server matches, from round 2 of the audit (your own turn):
- **Pass close-up**: plays once, after your Roll Dice (it started under the roll window, then played again over your next action).
- **Re-rolls**: Use Reroll rolls the die straight away, as in the game (no second Roll Dice); the window says "DODGE FAILED!" etc.,
  and "BOMB FAILED!" for a bomb (it said PASS).
- **No question cards after the fact**: your own answers (Use Pass?, Argue the call?, block re-roll) aren't shown again as
  cards, and the computer's choices don't open windows, except its apothecary, as in the game.
- **Armour / injury dice strip**: on your own turn only, as in the game, so it no longer lags into the next turn.
- **Your turn waits for the pitch**: the kick-off event's notice and the last block finish before you pick a player.
- **Skill pop-ups** for the skills FUMBBL lists on the armour or injury roll: Mighty Blow, Claws, Dirty Player, Thick Skull
  (when it saves the KO), Iron Hard Skin.
- **Stalls fixed**: the second half's set-up could wait for ever (the pitch counted finished timers as still busy); a stale End
  Turn tap during the half-time show sent an empty set-up; the computer coach set up while your Argue the call was still open
  and then never again (tools/ffb-test/ai-coach.js, needs the server's helper restarted).

## v7.09 (20 Dec 2026)
FUMBBL test-server matches, from the audit of a whole FFB match against a normal one:
- **Match intro**: the VS intro plays before the weather, as in the game.
- **Set-up**: "KALIMAR'S HUMANS SETUP · Kicking Team deploys!" for each side, once a drive; the coin toss says who deploys first.
- **Touchdown**: the scoring team's cheerleaders on the notice, the game's sounds (crowd, applause, whistle) and the crowd's
  "There's only one…" song.
- **Half time**: gong, whistle and applause, the game's own text, then the cheerleaders' half-time show.
- **Full time**: gong and whistle, the full-time celebrations, then the FULL TIME board (with Leave) instead of the replay controls.
- **KO recovery** notice between drives, with each roll in the match log.
- **The other side's turn**: the unit panel with their acting player's card (not FUMBBL's own text panel), and End Turn reads
  "Computer…" (or "Their turn…"). The action banner only shows for your own Block, Blitz, Foul, Pass and Hand-off.
- **Sounds as in the game**: whistle before the kick, the turnover sound and boos, armour breaking or holding, a casualty's
  groan with "'ave it!", the big hit only for Mighty Blow.
- **Turnover wording** as in the game ("Attacker Down!", "Failed Pickup!", "Tripped while Rushing!", "Fumbled Pass!"), plus
  turnovers FFB didn't mark: a fouler sent off, a pass intercepted.
- Tests: tools/ffb-test/play-test.js checks the other side's turn, the set-up notices and the turnover sound.

## v7.08 (19 Dec 2026)
FUMBBL test-server matches (owner's evening of play):
- **Injuries and carry-offs** as in our matches: a KO'd, injured or sent-off player fades off the pitch with blood and the
  stretcher, and the skipped part of the match no longer jumps past armour and injury rolls.
- **Dodge, rush, jump**: your player waits on their square until the dice have rolled (Roll Dice), then steps.
- **Routes**: among equally good routes, the one with fewest turns and closest to a straight line (no zigzags).
- **Match log** no longer starts again when the pitch catches up after the other team's turn.
- **Touchdown**: its banner plays before the line-up screen for the next drive (it was skipped).
- **Bone Head / Really Stupid** failing: the game's DISTRACTED notice and "duh". Skill names still pop only on success.

## v7.07 (19 Dec 2026)
FUMBBL test-server matches, more of the owner's list ("make things identical to how they work/look on a normal game"):
- **Your own rolls** (dodge, rush, pick-up, catch, pass...) open the roll window and wait for **Roll Dice**, as in our matches;
  the dice then tumble and land (FFB has already rolled; the match waits for you, and rolls by itself after a minute).
- The **Roll Failed!** window shows the failed die, as in our matches.
- **Players who've had their go are greyed out** (FFB's "active" flag).
- **Moves, blocks and follow-ups play out step by step** on your turn: the page used to jump to the end when nothing was rolled.
- A re-roll question could vanish when the pitch caught up (the replay part closed its window); it stays now.

## v7.06 (19 Dec 2026)
FUMBBL test-server matches, after the owner's evening of play ("golden rule: things should behave similarly to the normal game"):
- **The next player's movement was cut short**: the page kept the last player's squares used (FFB's own client clears them when
  a new player is picked; the server doesn't send it), so a fresh player could show only their two rushes, and End Activation
  showed in place of Cancel. Cleared now, as FFB does.
- **Block window**: the panel underneath with the same choices is gone (tap a die, re-rolls in the window). One tap lands the
  dice and picks, even while they're still rolling; a tap while the connection is down says "Reconnecting…" instead of being lost.
- **Follow up** as in our matches: the empty square lights up FOLLOW UP (tap it), Stay Put on the unit card, or tap anywhere else.
  Push squares use the normal game's colours (PUSH yellow, CHAIN red, CROWD purple).
- **Failed rolls** ask in the game's own "Roll Failed!" window (Accept Failure, the re-roll, a second button for a Leader re-roll).
- **Exit button** (top bar, as in our matches): Leave for now / Abandon the match (against the computer) / Concede (when FFB
  allows it) / Keep playing. They're off the unit panel and the cog.
- **Unit card**: no Cancel row or hint line until an action is picked (tap the grass or the player again to put them down).
  In set-up, tapping a player shows their card, and the match log sits at the bottom from the start.
- Blitz: FUMBBL needs the target named first; the unit card now says so ("Who are you blitzing? Tap them, then move").
- Movement squares don't show behind a question.

## v7.05 (19 Dec 2026)
- **FUMBBL test-server matches: a lost pass** (owner: moved a player to pass and "their turn ends straight away"). The dice
  window's buttons let taps through to the action buttons behind it, so a tap on "Roll Dice" pressed End Activation. In FFB
  matches the dice, re-roll and question windows now catch taps, their buttons only show the result ("Rolling…" while the dice
  tumble), and the action buttons do nothing while one is up.
- **Abandon a match** (owner: "id like to be able to have abandoned a match"): "Abandon the match" in the in-match settings (cog)
  for matches against the computer, and "Abandon it" beside Rejoin on Online › FUMBBL. It ends the computer's side on the
  server (the helper's new `/stop`). Starting a new computer match also ends your earlier ones, and the computer now leaves a
  match after 30 minutes without you (it waited 3 hours, and only 3 can run at once).
- **Rejoining on your own turn** showed the replay controls and treated the match as a replay (no rolling dice, block dice hard
  to tap). Fixed.
- Before a player has done anything, their unit panel button reads **Cancel** (FFB puts them back unused); after that it's End
  Activation. FFB has no undo once a player has moved.
- **Turn banner** (all matches): a white or pale team colour is darkened as in the score bar, so the white lettering reads.

## v7.04 (19 Dec 2026)
- **FUMBBL test-server matches: set-up like our own matches** (owner: "adjust this set of options so they agree with how they
  appear for a normal match", and team selection "is done on a screen in our normal game"). Set-up now uses the game's own
  set-up bar (team, Receiving/Kicking, Pitch / LOS / wide-zone counts in green or red, and the Confirm button, which stays off
  with the reason until the set-up is legal) in place of FUMBBL's own panel. Auto set-up is gone, as in our matches. Before the
  first set-up, the game's "Pick Your Starting Eleven" screen opens with your team (stats, skills, who can't play and why); the
  ticked players go on in the usual opening formation. Between drives it opens again only when you have more than eleven fit
  players, starting from the last drive's team. A picked pitch player can be sent back with "To reserves" on the bar. Leaving
  the match moved to the in-match settings (cog), as "Leave the FUMBBL match".

## v7.03 (19 Dec 2026)
- **FUMBBL test-server matches: back into the same match after a lost connection** (owner: "when it loses connection, does it
  try to get it back?"). It rejoined by the match's name, which FFB forgets once a match kicks off, so it landed in a new, empty
  match. It now rejoins by the match's number, keeps trying for about two minutes (12 tries, waiting longer each time; each
  rejoin starts the count again), and if it gives up it says the match number. Online › FUMBBL shows **Rejoin match N** for
  your last match for 3 hours (until it ends).
- **Dice on your own turn** (owner: "it seemed to just jump straight to it being successful"): when your move comes up, the
  pitch used to jump to the latest position at once, skipping the pass, catch, dodge or pick-up dice still to show. It now lets
  them roll first (up to 12 seconds).
- **Throwing ranges as in our matches** (owner's picture of the whole pitch in framed squares during a pick-up re-roll):
  the ranges show only after Target Pass (was "Throw to a square"), as the game's soft shading with lines where one range
  meets the next, team-mates labelled with their range; never while the server is asking something. A loose ball under a
  player no longer counts as theirs.
- **Action buttons as in our matches** (owner: "the actions buttons seem to take up a lot of space"): Pass and Hand-off only
  with the ball loose or in the player's hands, Secure (one line, was "Secure the Ball") only with no standing opponent within
  two squares of the ball and not for Unsteady players.

## v7.02 (19 Dec 2026)
- **FUMBBL test-server matches: block dice roll once** (owner: "the dice seemed to roll twice in rapid succession within the
  window"). If the block window closes for a moment while the match catches up and comes back with the same dice (no die
  picked), they now stay where they landed instead of tumbling again. In a local test match each block window rolled once.

## v7.01 (19 Dec 2026)
- **FUMBBL test-server matches: your turn in the game's own Unit panel** (owner, on the play panel: "Yes please"). Tap a player
  and the Unit panel shows their card (name, characteristics, skills) with the action buttons in the game's colours and order
  (Move, Block, Blitz, Foul, Hand-off, Pass, Throw Team-mate and the rest, only those the player can take now), then Go, Jump,
  Throw to a square and End Activation while they act, with a short hint above. End Turn is the top bar's button again.
  Questions from the server (re-rolls, pushes, follow-ups and so on) still come up in the panel at the bottom.
- The pitch doesn't play your own block again if its block window already showed it.
- Checked: the dice make their sounds in FUMBBL matches (block window and other rolls).

## v7.00 (19 Dec 2026)
- **FUMBBL test-server matches: the game's own inducements screen and coin toss** (owner: "Could we adjust the inductions
  screen to be the same as the one we have in the normal games ... automate the coin toss so that's also the same as what we
  have in our games"). The shopping screen is now the exhibition one (`#ex-ind`): the team's gold, spent and left, Star Players
  with Hire / Release, their stats, skills and special rule, and each inducement with our name, note, − and + (FFB's prices and
  limits still come from the server). Play without inducements or Kick off →. With no gold and no Star Players it goes straight
  on. The coin toss is called at random and the winner always receives, as in our own matches; the COIN TOSS announcement
  says who won.
- Server side (no game change): the computer coach on the test server plays at about the normal game's pace (`AI_PACE` in
  `tools/ffb-test/ai-coach.js`), and the VPS keeps FFB's database connection over quiet nights (MariaDB `wait_timeout`, in
  `tools/vps/setup.sh`).

## v6.99 (18 Dec 2026)
- **Online › FUMBBL (test server): your own teams and the computer's team** (owner: "a mechanism to transfer a team from
  the main game to a fumbbl version"; "Would be nice to be able to choose the AI's team"; copying back from FUMBBL: "let's not
  worry just yet").
  - **Copy a BludBowl team here…** lists your 11-a-side teams; Copy sends one to the server under your coach name, with each
    player's position, gained skills and characteristics (tournament skills too), lasting injuries, niggles and SPP. It shows
    up in your FUMBBL teams straight away, picked. It's a copy: the team in BludBowl doesn't change (copying it again later
    replaces the server's copy). Star Players and inducements stay behind.
  - **Computer's team**: pick any race; Play the computer asks the server for a computer coach with that team in a match of
    its own, then joins it.
  - Both need the new pieces on the VPS (run `tools/vps/setup.sh` again): BludBowl's own BB2025 rosters for every race and a
    computer team of each (`tools/vps/make-rosters.js` makes them from index.html: FFB's sample rosters are the old LRB6 ones),
    the helper `tools/vps/helper.js` at `https://<server>/bb/` (checks the coach and key with FFB itself, writes team files,
    runs up to 3 computer coaches at once), and FFB built with `tools/vps/ffb/TeamCache.java` so a new team can be played
    without a restart. Without them the screen works as in v6.98 (the computer's Orcs in match "ai").
  - Checked on a local test server: `node tools/ffb-test/hub-test.js` (copy a team with a skill, +MA and a head injury, then
    play the computer's Dwarfs with it), and a full robot match with the copied team.

## v6.98 (18 Dec 2026)
- **FUMBBL play gets its own place, kept apart from the rest of the game** (owner: "keep fumbbl stuff completely separate from
  the main game ... It should have its own option in the online play menu ... shift any login information to the settings
  menu ... tabs at the top of the settings menu"; planned in a clickable demo first).
  - Settings has three tabs: **Graphics** (text size, colours, pitch, squares, animations, dice, cheerleaders, replays,
    stadium, weather), **Sound & game** (sound, music, computer coach, moving, keep my last matches, back up & restore) and
    **FUMBBL**: the server (our test server, or another address), coach name and login key, Remember on this device, a
    Check login button (it asks the server for your teams and says how many it found, or that the key is wrong), and the
    fumbbl.com OAuth key fetcher. The tab you were on is remembered.
  - **Online › FUMBBL (test server)**: your teams on the server (FFB's own team list), Play the computer (our AI coach in
    match "ai"), or play a friend by both typing the same match name. After the match it comes back here. Without a login
    it sends you to Settings first. These teams and matches never appear in Teams, leagues, tournaments or careers.
  - **I Like to Watch › Live now** uses the login from Settings: it just shows who you're watching as and asks for the
    match number. Its five login fields and "Play a match" are gone (playing is in Online now).
  - Next: your BludBowl teams copied onto the server, and picking the computer's team.

## v6.97 (18 Dec 2026)
- **Live now > Play: set-up now works like the game's own** (owner, after his first match v the AI coach: "strange boxes when
  setting up ... can't seem to remove players to below 11 ... the setup differs a lot from how it works in a normal game";
  "make the zone of scrimmage and other zones ... appear as per the normal game"). What changed:
  - Eleven go on by themselves in the game's usual opening formation (as a normal kick-off does); Auto set-up puts that back.
  - Tap a player, then a square to move them or a team-mate to swap. A tap on empty grass with nobody picked does nothing
    (it used to bring on the next reserve, which is how 13 got on). Reserves are picked in the dugout (Stadium & dugouts);
    with the dugouts off, an empty square still brings one on, up to 11. No twelfth player: a reserve can only swap in.
  - Back to reserves works every time: it sent everyone to the same reserves square, which FFB turns down once it's taken.
  - The game's checks before Done: Pitch x/11, line of scrimmage x/3, each wide zone x/2, with the reason when Done is off.
  - Saved formations: the same Formations box as the game's set-up, sharing its slots (per race, defence and offence).
  - Shading as the game draws it: your half in your colour, the line of scrimmage's middle squares amber, the wide zones grey
    (the old heavy boxes down the whole line are gone); the kick-off target shades their half.
  - In your turns, the movement squares are drawn the game's way (Painted tiles, Zones or Classic, Settings > Movement squares),
    each square by its safest route with the odds, and the route as an arrow with D / R on the dodges and rushes and the odds at
    the end (it used to be numbered boxes along the shortest way).
  - Test: `tools/ffb-test/setup-test.js` (18 checks, v a robot on the test server, phone size).

## v6.96 (18 Dec 2026)
- **Live now > Play: the match never started when you were the away side** (owner, first match v the AI coach on the new VPS:
  "it sits there saying waiting for the other coach"). FFB asks both coaches to start the game, but `forMe` decided the
  question (which names no team) by whose turn it is, so the coach who joined second never sent `clientStartGame`. The start
  question is now always ours to answer.

## v6.95 (17 Dec 2026)
- **Vertical pitch: a sweep for anything else going sideways** (owner: "have a quick check for anything else like that ... does snow
  and rain etc fall downwards"). Fixed: weather (rain, snow, warp motes and puddle ripples are drawn in a turned frame, so they fall
  down the screen), the numbers that float up from players, the pointer over the player the computer (or a replay) is moving,
  the success odds over a planned route's last square, rubbish thrown from the stands and the dust it kicks up. Checked the rest
  of the pitch drawing: squares, arrows, badges, players, cheerleaders, medics, the ball and replays were already right.

## v6.94 (17 Dec 2026)
- **Vertical pitch: hops and arcs go up the screen** (owner: the foul stomp "looks a bit off.. it's more sideways"). The fouler's
  jump on and stomps, a thrown team-mate's flight arc, a pass or kick's arc, the kick-off ball hovering over its landing square and
  fans hopping in crowd scenes all lifted along the pitch's y, which is sideways in the vertical view; they now lift up the
  screen either way round (`VIEW.up`).

## v6.93 (17 Dec 2026)
- Settings de-worded (owner: "most of them are fairly obvious what they do"): the notes under each setting cut to a few words, or
  dropped where the name says it (Team colours in a match, Movement squares, Animations, the dice rows, Kick-off replays,
  Stadium & dugouts, Weather effects). Same in the in-match settings sheet.

## v6.92 (17 Dec 2026)
- Settings > Pitch direction: the choices are now called Horizontal, Vertical and Auto (were Across, Up & down, Auto; owner's ask).

## v6.91 (17 Dec 2026)
- **Pitch up and down, polish** (owner: "adjust the few small things and also the cheerleaders - they're a bit offset"; "the
  squares look a bit odd"; "remove a bunch of the text ... make it so the options are more visible").
  - Painted squares with a label (PUSH, FOLLOW UP and the rest) are drawn turned with the view, so the label tab sits along the
    square's bottom edge, reading across, as it does on the across pitch (it was a tall tab down one side).
  - Cheerleaders beside the dugouts stay in their spots (they were turned about their feet, which moved them out of place);
    the medics and fans in the carry-off and crowd scenes, and the cheerleaders' crowd-surf attack, stand upright; the medics
    face the way they walk on screen.
  - The advertising boards along the ends of the stands read the right way up (they were upside down).
  - Settings > Pitch direction is now a button like the others (tap: Across, Up & down, Auto) with a one-line note; the
    drop-down was squashed and blank in the in-match settings.
  - Pass close-ups checked in the up-and-down view (they play on their own stage, unchanged); `tools/ui-tests/pitch-vert.js`
    now plays one through.

## v6.90 (17 Dec 2026)
- **Pitch direction setting** (owner: "an option to the settings screen to orientate the pitch vertically", and "ensure the
  players etc are all still the right way up"). Settings (and the in-match settings sheet) > Pitch direction: Across (as before),
  Up and down (Team 1's end zone at the bottom, Team 2's at the top), or Auto (up and down whenever the screen is taller than it
  is wide, so turning a phone switches it).
  - Up and down, the pitch canvas is turned a quarter with CSS and the whole pitch is fitted on screen; taps, drags, pinches,
    the mouse wheel, arrow-key panning and the camera's follow-the-action all work in the turned view (`VIEW` in index.html).
  - Players, their badges and marks, the ball they carry, the dugout players and the cheerleaders are drawn upright, and pitch
    text (end zone names, move-square numbers, floating numbers) reads the normal way. Players lower on the screen are drawn in
    front. The set-up box says Left / Right for the wide zones. The stands' small banners still run along the stands.
  - New check: `tools/ui-tests/pitch-vert.js` (phone portrait and Auto, landscape phone, desktop).
- Half time: the announcement no longer says "Teams swap sides!" (they don't, and shouldn't); it now says both teams stay at
  their ends. In replays the half-time notice says "Second half coming up!".

## v6.89 (17 Dec 2026)
- **FFB test-server play: dice as in our own matches, and the block animation** (owner: "match it with the ones shown in a normal
  game ... Also if we could get the block animation in there too").
  - Roll windows (with rolling dice) only for the rolls our own matches give one: dodge, rush, pick-up, catch, pass and bomb,
    interception, landing, Throw Team-mate, leap / jump, Jump Up, stand up, chainsaw, Always Hungry. Really Stupid, Bone Head,
    Dauntless, Bloodlust, Regeneration and the like go in the log only, as in our matches. Armour and injury dice show in the
    strip at the top when Settings > Animated dice > armour/injury is on (it's off by default, as in our matches).
  - Your block window now has the clash picture with both players' cards, and after you tap a die the block animation plays
    before the window closes; the pitch holds the block (push, knock-down, turnover notice) until it has. Only you see it: the
    other coach's client is unaffected, and it adds about a second and a half.
  - Checked in Goblin and Human matches against the robot (`play-test.js`: every pick is a real tap, the clash is checked).

## v6.88 (17 Dec 2026)
- **FFB test-server play: rolling dice for the other rolls, close-ups not skipped** (owner, 17 Dec). While you coach an FFB match,
  the viewer's roll window (dodge, rush, catch, pick-up, Really Stupid, chainsaw...) rolls the die in the rolling team's dice
  colours with the dice sounds (Animated dice > other rolls), held a little longer so it lands before the window goes; it sits
  above the play panel for those two seconds, and taps still go through to the panel. When it becomes your move, a pass /
  bomb / thrown team-mate close-up that's playing finishes before the pitch jumps to now. The viewer no longer clears your own
  block window while frames come in. Checked in Goblin matches against the robot (`play-test.js` counts the roll windows).

## v6.87 (17 Dec 2026)
- **FFB test-server play: the block window** (owner: "The dice rolls for blocking we have look great and more importantly sound
  great"). When the server asks you about block dice, the game's own block window (`#modal-dice`) opens: the dice tumble and land
  in your team's dice colours with the dice sounds (as set in Animated dice), a re-roll re-rolls only the dice that changed, and
  you pick by tapping a die (the panel's buttons still work too). When the other coach picks, it says so and offers your re-rolls.
  The dice sounds were muted in the replay viewer, which FFB matches use: they play now while you're coaching one. Checked in
  matches against the robot (`tools/ffb-test/play-test.js` picks every block die in the window with a real tap).

## v6.86 (17 Dec 2026)
- **FFB test-server play: the missing actions** (owner: "Could we add the missing actions first"). The play panel (`FLIVE`'s `P`)
  now covers:
  - **Inducements before the match:** a shop with FFB's BB2025 list and prices (from the match's game options, FFB's defaults
    otherwise; cheaper bribes / Biased Ref with Bribery and Corruption, Master Chef for its teams, Wandering Apothecaries only for
    teams with an apothecary) and the roster's Star Players; petty cash.
  - **Actions with FFB's own names:** Blitz, Foul, Hand-off and Pass now declared the way FFB's BB2025 client does (blitz moves
    go as `clientBlitzMove`). A skill-driven menu adds Stab, Chainsaw, Projectile Vomit, Breathe Fire (also offered when you tap
    an opponent during a Blitz), Throw / Kick Team-mate, Bombardier, Hypnotic Gaze, Punt, Secure the Ball and Recover (confused or
    hypnotised). Skills come from the player and their position.
  - **Jump** on a route (Leap, Pogo, or over a fallen player), **passing** to a team-mate or to any square, **Hail Mary**,
    **bombs** (and throwing on a caught bomb), **Throw Team-mate** in two taps, with the passing ranges drawn from the thrower.
  - **Turn modes:** Quick Snap, Perfect Defence, Solid Defence, Swarming, too many players, High Kick, Kick-off Return, Pass
    Block, blitz and gaze targets, Safe Pair of Hands, placing a carried player, dump-off.
  - **Server questions:** Kick, Piling On, chainsaw, Bloodlust, pick-up, punt to the crowd, kick-off result choice, apothecary
    choices (several hurt, keep the new result), Igor / Mortuary Assistant, Regeneration re-rolls, argue the call (and Bribery and
    Corruption's re-roll), bribes, using an inducement, Pile Driver, Weather Mage, skill / keyword / position choices (e.g. raise
    the dead), journeymen, interceptions, winnings re-roll, multi-target re-rolls, end-of-action confirmation; FFB's
    show-only moments show without an answer.
  - Found by testing: FFB needs `kicked` on every Throw Team-mate message (it dropped the connection without it), and it ignores
    "end move" for a player who caught a bomb: they have to throw it.
  - Tested in whole and part matches against the robot coach with Goblins (bombs, team-mates, chainsaw, jumps, inducements),
    Dark Elves and Humans (`TEAM=teamGoblinKalimar node tools/ffb-test/play-test.js`); the robot answers more questions too.

## v6.85 (16 Dec 2026)
- **Play a match on an FFB server (Live now > Play a match, test servers only)** (owner: "Stage 2"). BludBowl can now coach a
  team in a match run by an FFB server, not just watch: it joins as a coach with a team, the server runs the match and our pitch
  shows it (FREP.live), and a panel under the pitch offers what you can do now: the pre-match answers (inducements: none yet;
  coin toss; kick or receive), set-up (tap a player then a square, or Auto set-up), the kick-off, Charge!/Solid Defence picks,
  touchback, and in your turns: tap a player, pick Move / Block / Blitz / Hand-off / Pass / Foul, tap squares for a route (rushes
  and dodges marked) and again to go, tap an opponent to block. Block dice (the defender picks when they're stronger), push
  squares, follow-up, re-rolls (team, Pro, Brilliant Coaching...), skill and apothecary questions, interceptions, concede, a turn
  clock. Your team is always on the left. FUMBBL's own server is refused until its admins agree. Tested by playing whole matches
  against a robot coach on our own server: `tools/ffb-test/play-test.js` (phone size, real taps on the pitch). Not yet: buying
  inducements, leaps, special actions (Stab, bombs, Throw Team-mate...), and rarer server questions.

## v6.84 (16 Dec 2026)
- **Menus fit more screens** (a player reported "some issues on the menu"; checked every menu screen at 20+ sizes, phones,
  tablets and laptops, portrait and landscape). The main menu's last buttons (Help, Settings, sometimes I Like to Watch) were
  below the bottom edge on most laptops (e.g. 1366x768 or 1536x864 screens, once the browser's bars are taken off), on
  1024x768 tablets and on small phones (360x640), with nothing to show the menu scrolled. Now a landscape screen up to 820
  pixels tall shows the menu in two columns (as phones on their side already did), and a small phone gets slimmer buttons, so
  all ten are on screen. The full-screen button in the Leagues, Tournaments and Teams headers no longer drops onto a line of
  its own on a phone (it stays in the top-right corner) or sits between the title and the buttons on a computer. With the
  Classic menu colours the top of the BludBowl title was cut off on the menu; it's whole now. New check:
  `tools/ui-tests/menu-fit.js`.

## v6.83 (16 Dec 2026)
- **Watch a match live (I Like to Watch > Live now)** (owner: "is there any way to wire our app up such that we can log in and
  play fumbbl games with it?"; stage 1, watching only). BludBowl can now join a match on an FFB server, the open-source game
  server FUMBBL runs, as a spectator: it logs in with a coach name and login key, gets the match so far, then plays every update
  on our pitch as it arrives (from the start of the current turn, catching up at 4x when well behind; a LIVE button jumps to
  now; chat shows in the match log; it reconnects if the connection drops). Live now also lists FUMBBL's current matches (its
  public list) and has an untested "Get a key from FUMBBL" for the coach's own OAuth app. FUMBBL's own server waits for its
  admins' agreement, so this is built and tested on our own copy of the server with two robot coaches playing:
  `tools/ffb-test/` (setup, robots, `watch-test.js`). The FFB messages are unpacked with LZString, loaded from cdnjs on first use.

## v6.82 (13 Dec 2026)
- **Roll pop-ups fit a phone on its side** (owner). The failed-roll re-roll window (e.g. a fumbled Throw Team-mate, with the
  fumble explained and a Loner note) was taller than a landscape phone, so Use Reroll / Accept Failure were off the bottom. On
  short landscape screens (560px or less) it now goes into two columns (what happened on the left; the question, die and buttons
  on the right), the roll windows' text size is capped (125%, 110% under 380px) like the block window's, and in the Roll Dice,
  re-roll and Yes/No windows the buttons stay pinned to the bottom if the window still has to scroll. Questions with several
  options show them in two columns. Portrait and bigger screens unchanged. Check: `tools/ui-tests/roll-fit.js`.

## v6.81 (13 Dec 2026)
- **Continue match missing from the main menu on a phone on its side** (owner). In the two-column landscape menu (a grid), the
  carousel's `overflow: hidden` let its grid row shrink to nothing, so the card was squashed out of sight. It now uses
  `overflow: clip`, which clips the peeking cards the same way without that. Check: `tools/ui-tests/saves.js` (landscape).

## v6.80 (13 Dec 2026)
- **Jump button: one jump, nothing else (owner).** Armed, it offered every square a jump could land in by the safest way there, which
  could mean dodging round first and jumping back to a square next to the player. Now it offers only the squares one jump from where the
  player stands lands in (`getValidMoves` `jumpDirect`), the route is just that jump, and the button only shows when such a jump exists.
  To jump from somewhere else, move there first. (A plain move's own routes still use a jump when that's the safest way.)

## v6.79 (13 Dec 2026)
- **Jump landing squares (owner: "you can only jump to the opposing three squares").** `jumpSquares` allowed any empty square two away
  that touched the square jumped over, so a diagonal jump had five landings, two of them off to the side (level with the player), and
  routes used them (a step, then a sideways hop over a fallen team-mate). Now a jump lands only in the three squares on the far side:
  straight across and either side of that for a straight jump; the far corner and the two squares next to it for a diagonal one. Same
  for Leap and Pogo. Check: `tools/ui-tests/leap-route.js`.

## v6.78 (13 Dec 2026)
- **Jumping over a fallen player: no option to one side (owner).** A Thrower with a fallen team-mate above and another to the left
  could jump the one above but got no squares over the one to the left. v6.73's filter for the Jump button hid any square a plain walk
  reached more safely and in fewer squares, and a dodge round beat the 5+ jump there. With the button pressed the squares offered are
  now exactly where one jump lands (`getValidMoves` `jumpLast`: the route ends with the jump, walking to the take-off square first if
  that's safer; one jump only), whatever a walk would do; the planned route ends with the jump too. Check: `tools/ui-tests/leap-route.js`.

## v6.77 (13 Dec 2026)
- **Movement squares flashed up again at the end of a move (owner).** On the last step the move isn't marked done until the player's
  last stride finishes (~120 ms), and in that gap the squares from where the move started were drawn again before the new ones.
  `MSQ.walking` now covers the last step too. Also the Movement squares row's long description squeezed its drop-down to an empty box
  on phones: the text is now just "colour shows the odds" (and Square strength has none).

## v6.76 (13 Dec 2026)
- **Movement squares kept redrawing as a player walked (owner).** The moves are worked out again after every step, and each time the
  Painted tiles grew out from the player again (and Zones faded in). Now the squares just appear, with no pop-in or fade, and they're
  hidden while a player is part-way along a route (rolls on the way included, `MSQ.walking`), coming back once the move is over (or
  1.5 s after a move stops some other way). (Commit 16a4a3a was labelled v6.75 by mistake: another change took v6.75.)

## v6.75 (13 Dec 2026)
- **Saved-match cards the same height, and colour-coded** (owner: the menu below jumped as the carousel turned). Each card now shows
  two single lines, cut short with "…" if too long: the teams and score, then one line of detail (competition, half and turn, when
  saved; or "Full time: Resume to record the result" / "This fixture has a result now: discard only"). Exhibition (and career)
  cards stay dark, league cards are green and tournament cards gold (`data-kind` ex / lg / cup), the peeking ones too.
  Check: `tools/ui-tests/saves.js`.

## v6.74 (13 Dec 2026)
- **Livelier movement squares (owner: the old ones looked drab next to the Painted arrows; picked from the prototype).** Settings >
  Movement squares: **Painted tiles** (default: rounded tiles with a dark outline and coloured rim, like the push markers), **Zones**
  (no tiles: the squares grouped into areas by their odds, the sure walk one blue shape, then 67%+ yellow, 40%+ orange and red, one
  painted border where an area meets a riskier one) or **Classic** (the old flat squares, numbers and all). In both new looks the
  colour shows the odds (blue sure, light yellow 83%+ through to red under 34%), the numbers only show along a picked route (a chip on
  each square where the odds drop, plus the final odds), every square that needs a Rush is striped, the squares a jump lands in carry
  a J, a shimmer sweeps across every 4 s and the squares pop in round the player when one is picked. **Square strength** (40-100%)
  fades them; the dip while a route is shown tapers off with it (half at 100%, none at 40%). Both settings are in the in-match
  Settings sheet too. Code: `MSQ` (drawn on a layer of its own over the pitch).

## v6.73 (13 Dec 2026)
- **Jumping over a prone player didn't show properly when planning a move (owner).** The planned route drew the jump as a
  straight arrow under the fallen player's sprite, so it disappeared behind him, and marked the jump with a yellow D (as if it
  were a dodge). Now a jump in the route arcs up over the fallen player, the route is drawn over the players, and the hop
  carries a green J badge (the odds label on top too). With the Jump button pressed, the squares offered no longer include ones
  the jump doesn't help with (jumping over and walking back, or where a plain walk is both safer and shorter), which filled
  the pitch with 33% squares behind the player. Check: `tools/ui-tests/leap-route.js`.

## v6.72 (13 Dec 2026)
- **Matches still not saving (owner, after v6.71).** The other always-pending timer: with online friends, the friends' presence
  connection (PeerJS) keeps a 5-second heartbeat timer going all the time, and `CLOCK` counted it as the match still playing out,
  so the match never saved. `CLOCK.pending()` now only counts timers under 4 seconds (the match's own waits are all shorter;
  longer ones are housekeeping). Check: `tools/ui-tests/saves.js`.

## v6.71 (13 Dec 2026)
- **The real cause of "couldn't be saved" (v6.70's message said "something is still playing out (1)").** Every dice sound set a
  6-second tidy-up timer (`dGroup`'s `life`), and the save waits until no match timer is pending, so with sound on a match
  could only save after 6 quiet seconds without a roll: often never, playing at a normal pace. Sound tidy-ups now use `CLOCK.bg`,
  a timer `CLOCK.pending()` doesn't count. (Headless tests had no sound, so they never saw it.)

## v6.70 (13 Dec 2026)
- **Save & exit said "Nothing is saved yet" in a match well past its first turn** (owner, Humans v Orcs exhibition on his phone,
  turn 2, a league match also saved). Not reproduced here (matches save after every action in tests), so: if the browser's storage
  is full, a save now makes room by letting the oldest other exhibition saves go, then tries without the match log; Save & exit
  with nothing saved waits up to 3 seconds for a quiet moment to save; and if it still can't, the question says why (storage full,
  or what's still going on, from `SAVE.quiet`'s reasons) instead of "the match saves from the first turn". Check: `tools/ui-tests/saves.js`.

## v6.69 (13 Dec 2026)
- **Saved matches carousel.** With more than one saved match, the main menu's Continue match card is a carousel (`#sv-car`): the
  matches either side peek out at the edges, smaller and fading; swipe the card (it follows the finger and fades as it goes) or tap
  the ‹ › arrows to turn it, round and round (`SAVE.spin`). A swipe that ends on a button doesn't press it. Check: `tools/ui-tests/saves.js`.

## v6.68 (13 Dec 2026)
- **Three exhibition saves.** Exhibition (and career) matches each get their own save slot (`bb-match-save:ex:<id>`, the match's
  slot kept in `state.saveSlot`), up to three; when a fourth match saves for the first time the oldest of the three is replaced.
  Starting a new exhibition no longer asks "replace the match in progress?". A save from before v6.68 (the old single slot) still
  resumes and counts as one of the three. The main-menu card's ‹ 1 of 3 › arrows pick between them. League and tournament
  fixtures keep one save each, as before.
- **Save & exit menu.** The in-match Save & exit button opens a small menu: Save and exit, Exit without saving, or Keep playing.
  Exit without saving puts a resumed match back to how it was when it was picked up, and throws away a new one.
  Check: `tools/ui-tests/saves.js` (`lib.js` now takes `TW_CSS=` too).

## v6.67 (13 Dec 2026)
- **In-match look (menu colours).** Signed off from the demo (https://claude.ai/artifact/FudMpoAGJAQMBwaCwEBvAR): the owner found the
  match screen still dark blue. Now: each team's name, turn and re-rolls on a slanted slab in its colour (the side not playing fades),
  a white score box between; neutral charcoal panels and top-bar buttons; the unit panel header in the selected player's team colour
  (`--u`, set in `updateUI`); each match-log line has a stripe in the colour of the team whose turn it was (`log` tags lines with
  `data-tm`); action buttons and End Turn as slanted slabs (End Turn in the playing team's colour, `--tm` set in `updateTopBar`);
  the turn banner is a slanted two-tone slab that sweeps in and out.
- **Top-bar icons.** Rosters, Settings, Save & exit and Full screen show line icons (CSS masks) instead of emoji; Full screen
  switches to the "leave" icon in full screen (`#fullscreen-icon[data-on]`); ? in the condensed font.
- **Slimmer saved-match card.** The "Continue match" card on the main menu was a big white block (its heading was white on white):
  now a slim dark strip, match details on the left and small Resume / Export / Discard buttons on the right (below them on a
  narrow phone).

## v6.66 (13 Dec 2026)
- **Menu screens harmonised (menu colours).** The owner wanted every screen from the main menu to look like its own full screen,
  not some as windows over the menu. Settings and the Exhibition setup now hide the big title and show a page header (`.mp-head`:
  ← Menu + title) like Teams/Leagues/Online...; Help and I Like to Watch fill the screen instead of a card (Help's ✕ shows as
  "← Back", I Like to Watch gets a ← Menu button, `#frep-back`). Every page's header (`.pg-head`, `.mp-head`, Help's top bar) is
  sticky: it stays at the top while the page scrolls. `showPanel` marks `#start-screen` with `data-panel`.
- **Shorter main menu.** The descriptions under each button are gone; the title stays at the top and the version and fan notice at
  the bottom, only the buttons scroll. The title shrinks on wide, short screens, and a phone on its side shows the menu in two columns.
- Classic keeps its old layout.

## v6.65 (13 Dec 2026)
- **Two devices: the host's camera stays put for the guest's rolls.** A roll window glides the camera so the rolling player sits
  above it (`camFocus`), and on the host it did that for the guest's players too, so the host's view slid off (towards the stands
  near the edge of the pitch) while the guest was playing, and the guest's own view, which needed it, didn't move. Now the host
  sends `{ t: 'camf' }` (`NET.camf`) for the guest's players and the guest's screen glides instead.
- **Two devices: no Use Team Re-roll while the block dice tumble on the guest's screen.** The guest repaints the block window's
  "who chooses" heading (`paintDiceChooser`), which reset the card's classes and dropped `dfx-busy`, the class that hides the
  re-roll and skill buttons while the dice roll. It now keeps the `dfx-` classes.
- `tools/ui-tests/net-live.js` checks both.

## v6.64 (13 Dec 2026)
- **Tidier Settings (menu colours).** The owner liked the framed exhibition setup and asked for the same on other busy screens. The
  Settings rows were separate slabs with the red/blue background showing between them; they now join into one dark see-through
  frame (split-colour top edge, thin dividers, slight blur). The other pages (Teams, Leagues, Tournaments, Online, Rulesets, Help,
  Team Builder) already sit on a plain dark background and were left as they are. Classic is unchanged.

## v6.63 (13 Dec 2026)
- **Tidier exhibition setup (menu colours).** The owner found the Exhibition Match screen busy with the new colours. The options are now
  wrapped in `#ex-box` and, with menu colours on, sit in a dark see-through frame (split-colour top edge, slight blur): Game, Pitch,
  Weather and Inducements as rows with the label on the left and the choice on the right, thin dividers, quieter drop-downs (thin
  border, smaller text), the two race slabs in the team colours, dimmer roster lines, Training as a plain row, and smaller Team
  Builder / Tournament Rules buttons. The Classic look is unchanged.

## v6.62 (13 Dec 2026)
- **Skill pop-ups on the guest's screen.** In a two-device game the skill pop-ups (the Dodge / Catch / Pass / Sure Hands / Sure Feet
  re-roll ones from v6.47-6.48, and every other `skillPop`: Block, Leader, Sidestep...) only showed on the host's screen; the guest
  heard the sound but saw nothing. The host now sends `{ t: 'pop' }` (`NET.pop`) and the guest shows the same pop-up silently.
- **A real two-device match as a browser check:** `tools/ui-tests/net-live.js` joins two tabs through the lobby and the NET link
  (`?nettest`), the guest playing by real taps, and checks on both screens: the lobby closing (v6.46), the match intro and its
  music (v6.56), team colours (v6.59), Undo from the guest (v6.51), the block window and rolling dice (v6.47), skill pop-ups,
  a touchdown with the cheerleaders and no black box (v6.47), the ~14 s half-time show (v6.57-6.58) and the full-time celebrations.
  All passed apart from the guest's skill pop-ups (fixed above).

## v6.61 (13 Dec 2026)
- **Own menu colours: the game's own picker** (the owner found Android's colour dialog ugly). Settings > My colours shows two
  slanted swatches; each opens `#sk-pick` (`SKPICK`): 24 team colours, Shade and Brightness sliders (saturation fixed, brightness
  kept dark enough for white lettering), a split preview of the pair, Set / Cancel.
- **Pick Your Starting Eleven** (with menu colours on): a slanted tab per team in its colour, each player a slanted row with
  his team's stripe, the picked ones tinted in the team colour, a split-colour Confirm button. Team colours in a match now
  apply as soon as the line-ups open (SKIN also watches `#modal-lineup`).

## v6.60 (13 Dec 2026)
- **Menu colours on every screen** (the owner: "we don't want to leave anything behind"). With a colour pair chosen (not
  Classic): the full-screen pages (Team Builder, Teams, League, Tournaments, Online, online tournaments, shared leagues, Rulesets,
  match summary, post-match report) get the split colours fading to ink at the top, darker cards, slanted Barlow Condensed tabs
  and buttons (selected tab white), split-colour main buttons; the pop-up cards (Help, I Like to Watch, team pop-ups, colour
  picker, rename, inducements intro, online lobby and end, coach tour, skill tips, drop-down menus) and every in-match pop-up
  (`.modal-bg > div`: line-ups, dice, rosters, choices, team re-roll) get the dark card with the split top border; the coach
  card and the replay bar too. All CSS (`[data-skin=rivals]` rules after "menu colours (SKIN)"). The Team Builder's hire buttons
  keep their old shape (the slanted font pushed them out of their card: `tools/ui-tests/team-builder.js`).

## v6.59 (13 Dec 2026)
- **Menu colours (the "Red v Blue" theme, the owner's pick from the menu-theme prototypes).** The title screen, main menu,
  Settings, Exhibition set-up, save pop-ups, What's new and the in-match panels, End Turn button and roll dialog are restyled:
  a background split diagonally between two colours, slanted dark slabs with kit stripes for the menu items, italic Barlow
  Condensed lettering, Team 1's race picker in the first colour and Team 2's in the second. Settings > Menu colours: Random
  (the default: one of the five pairs picked when the game opens, kept until it's closed), Red v Blue, Green v Purple,
  Orange v Teal, Gold v Black, Maroon v Sky, My own colours (two colour pickers) or Classic (the old look). Settings > Team
  colours in a match (on by default): during a match the colours follow the two teams' kits (light kits are darkened so white
  lettering stays readable). Saved in `bb-menu-skin` (so it's in backups). Code: `SKIN` next to the Settings code, CSS under
  "menu colours (SKIN)"; the theme only overrides the game's own classes. Prototype: project files menu-themes/.

## v6.58 (13 Dec 2026)
- **The half-time show and the full-time celebrations in two-device games.** They were left out of online play; now the host's
  show sends a NET 'show' message and the guest's screen plays it too (silently: the host's sounds come along, as for the match
  intro), using the guest's own Cheerleader shows setting. The full-time one is sent with a seed so both screens get the same
  referee and stampers. Each player can skip their own. Check: `node tools/ui-tests/net-shows.js`.

## v6.57 (13 Dec 2026)
- **Half-time show down to ~14 s** (the owner's ask: snappier cuts, a longer pyramid that fades out). Walk-on 2 bars, then the
  wide, close-up, pan and tilt shots one bar each with shorter white flashes (110 ms), and the pyramid held for 3 bars: the
  camera closes in over the first two and the picture fades to black over the last. 9 bars in all (was 11 in v6.53, 16 before).
  Music parts: breakdown 2, drive 2, stab 2, chorus 3.

## v6.56 (13 Dec 2026)
- **Match intro reworked** (VSINTRO; prototyped in `tools/cheerleaders/intro.js` + `build-intro-demo.js`, demo
  https://claude.ai/artifact/GDkWuvDJwoNxHjCk2kTaiJ): ~7 s, a tap skips it. The pitch's stadium (the replay backdrop) with 7 of each
  team's players (positionals first) and their 3 cheerleaders blacked out; after a second, the home team's banner (kit colour, trim
  edges, Teko lettering) sweeps in and lands as their side lights up (white flash, floodlight beams, camera flashes, players hop,
  squad dances, crowd roar); VS badge slams in 1.2 s later, then the away team the same; a slow 1.4 s fade to black. Landscape: the
  banners stacked near the top (home name left, away right); portrait: one team above the other, a banner over each.
- **Intro music** (`SFX` 'introMusic', synthesised): 100 bpm; a snare roll into a chord hit as the home team lights, drums and bass,
  VS on the beat, a higher hit for the away team, a last chord into the fade. The old 'swoosh' is gone.
- **Two-device play:** the intro now plays there too (it uses `DICEFX.diceLive`, now exported, instead of `live()`); the host sends
  `{ t: 'vsi' }` and the guest plays it silently, the host's sounds coming along as usual.
- Browser check: `tools/ui-tests/match-intro.js`.

## v6.55 (12 Dec 2026)
- **Painted target squares**, finishing v6.52's pitch marks: block / Blitz / Foul (and Vomit, Stab, Chainsaw, Chomp) targets are red
  framed squares; pass and hand-off targets are framed in their range's colour with the range on a tab (QUICK, SHORT, LONG, BOMB,
  HAND-OFF); Hit and Run squares; a spell's 3x3 blast area is one big framed square (`paintSquare` takes `size`). Throw Team-mate
  and bomb target areas stay as shaded squares (they can cover much of the pitch).
- Browser checks: `player-marks.js` could put the Chomp on the Eye-gouged player (two marks on one) - fixed. `replays.js` was out
  of date (exhibition inducements screen, `MODES.SELECT` no longer exists): those fixed, but its staged throw still doesn't show
  up in the recording (needs reworking).

## v6.54 (12 Dec 2026)
- **Red Human second kit.** When a Human team has to change kit (Humans v Humans, or a clashing blue opponent), it now
  plays in red with white lettering (`AWAY_KIT.human`) instead of white with blue, which looked too close to the blue home kit.
  Humans (classic) uses the same kit.

## v6.53 (12 Dec 2026)
- **Shorter half-time show.** Two near-duplicate camera shots are gone (the top half of one cheerleader, and the second wide
  shot of all three) and the close-up is now one bar instead of two: walk-on 2 bars, wide 2, close-up 1, pan 2, tilt 2,
  pyramid 2 = 11 bars instead of 16, so about 18 s instead of 25 s at the same sped-up tempo (no extra load on phones).
  `SHOTS` in CHEER now gives each shot its length in bars; the music parts are breakdown 2, drive 3, stab 4, chorus 2.
- **Louder music.** Measured in Chromium, the music sat about 10 dB under the crowd and other effects (RMS -42 dB v -32 to -37);
  it's now ~8 dB louder (-34 dB), level with the effects.
- **Music volume and Effects volume sliders** in Settings (and the in-match ⚙ sheet), 0-150%, saved (`bb-music-vol`,
  `bb-sfx-vol`; `MUSIC.setVol`, `SFX.setVol`). The on/off switches stay as they were. Check: `node tools/ui-tests/volume.js`.
- `tools/cheerleaders/build-halftime-demo.js` refreshes the half-time demo page from index.html.

## v6.52 (12 Dec 2026)
- **Painted pitch marks** (the style the owner picked from the arrows prototype). The thin dashed direction lines are now fat
  arrows with a dark outline, a drop shadow and a highlight (`paintArrow`), and square markers are rounded framed squares with
  a label tab (`paintSquare`), plus outlined number badges (`paintBadge`):
  - scatter marks (passes, kicks, thrown team-mates): crosshair square on the target, an arrow per hop, badges 1, 2, 3 and B;
  - the planned route: one white arrow, D / R badges on the path, via rings outlined;
  - interception: a purple arrow along the ruler, INTERCEPT squares;
  - block pushes: a team-colour arrow into a framed square (was a dashed circle);
  - PUSH / CHAIN / CROWD and FOLLOW UP squares; Ball & Chain facings (painted arrows, not text arrows) and their 1-2 / 3-4 / 5-6
    squares; the kick-off landing square (pulsing, with a cross); the replay / computer's-turn target mark (a pulsing square,
    for players without a sprite: sprites keep their glowing base).
  - Square marks stay under the players, but their labels are drawn over them (`markQ`), so INTERCEPT, CHAIN and FOLLOW UP stay readable.

## v6.51 (12 Dec 2026)
- **Undo a move (the owner's ask).** Coaches at the table let a mis-picked action be taken back as long as no dice were
  rolled. Now, once a player has moved (or stood up) in a Move, Blitz, Foul, Secure the Ball, Pass, Hand-off, Throw/Kick
  Team-mate or Punt action, an "Undo move" button sits where Cancel was. It puts them back on the square they started on,
  with their MA, Rushes, Prone/Standing, used skills and the ball as they were, frees the team's Blitz/Pass/Hand-off/Foul
  for the turn again, and lets the coach pick another action. It goes as soon as any dice are rolled in the action
  (a Rush, Dodge, pick-up, Bone Head and the like, Shadowing, a trapdoor), or a Star's or Desperate Measure's once-only
  ability is spent, and never shows for the computer. `UNDO` in index.html (next to the Cancel button's handler); every
  d6 the rules roll is counted (`rollsMade`). Two devices: the button is a normal panel button, so the guest's tap goes to
  the host like the others. Check: `tools/ui-tests/undo-move.js`.

## v6.50 (12 Dec 2026)
- **The ball ends in the catcher's hands.** In the pass close-up the ball's flight ended about a player's height above and
  beside where the catcher holds it, then jumped into their hands (~100 pixels on the replay screen), and the same for an
  interceptor, a kick-off catch and a bomb. The flight now ends at hand height and, over its last stretch, slides on screen to
  exactly where the catcher (or interceptor) holds the ball; it also leaves the thrower's hands the same way, and a dropped
  catch pops up out of the hands. Check: `tools/ui-tests/pass-catch.js` (largest jump now ~2 pixels).

## v6.49 (12 Dec 2026)
- **Scatter marks end where the ball stops.** An inaccurate pass showed the target square and its three numbered scatter
  squares, but a ball that comes down on an empty square (or isn't caught) then bounces once more, and that bounce wasn't drawn,
  so the ball always ended up one square away from the last mark. `scatterBall` now adds a "B" mark for each bounce that
  carries on from the last marked square (passes, thrown team-mates, chained bounces off prone players).

## v6.48 (12 Dec 2026)
- **Sure Hands and Sure Feet pop-ups** when their re-roll turns a failed pick-up or rush into a success (as Dodge, Catch and
  Pass since v6.47). Dodge, Catch, Pass, Sure Hands and Sure Feet now have their own pop-up colours instead of the plain white one.

## v6.47 (12 Dec 2026)
- **Two devices: rolling dice on both screens.** The animated dice were switched off in two-device play (the joining device only
  got still pictures of the host's windows). Now the host rolls as usual and sends each step (dice appear, tumble, jump and land,
  skipped, gone) to the other device, which rolls the same dice in its own copy of the window, with the sounds. The panel pictures
  sent across leave those dice out (`data-own`), so they no longer go over as a stream of changes. Block dice and the other rolls
  (dodge, rush, pick-up, re-rolls) both; tapping the dice works from either device as before.
- **Two devices: the TOUCHDOWN! cheerleaders** showed in a black box on the joining device (the canvas went across as a JPEG,
  which has no see-through parts, and only every 110 ms). That device now draws the jumping squad itself.
- **Skill pop-ups for Dodge, Catch and Pass** when the skill's re-roll turns a failed roll into a success (interceptions use Catch).
- **Block window:** the skills under each player open their description when tapped, as elsewhere. Strength shows as the player's
  own plus assists, e.g. ST 3+1, with "(1 assist = 4)" beside it (and the base ST when Dauntless, Horns etc. change it).
  The dice to pick glow red when that result would knock the choosing side's own player down, counting Block, Dodge, Tackle,
  Juggernaut and Wrestle (a Both Down with Wrestle is placed prone, not knocked down, so it doesn't glow).
- **Cheerleaders by the bottom dugout** (Stadium & dugouts) are drawn in front of the pitch, so their heads no longer disappear
  behind it when they jump; the top squad stays behind it.

## v6.46 (12 Dec 2026)
- **Two devices: back to the Online screen on Ready.** A player who opened the lobby from the Online screen (Online → Host or
  join a match) had that screen left open underneath it. When the host started the match, the lobby closed, and the Online
  screen, which sits above the inducements screen and the pitch, covered them: the player seemed to be sent back to the choice
  of online games while the other device went on to the inducements. The Online screen now closes when the inducements or the
  match start, on both the host's and the joining device.

## v6.45 (11 Dec 2026)
- **Claude coach: moving on after a Blitz.** When Claude planned a Blitz with "continue" (block, then move on, e.g. back to guard
  its carrier), the page's question about what the player does next left that player out of the legal options, because the AI
  had already marked him as tried this turn. Claude was told he couldn't act and ended the turn, and the player stayed where he
  blocked (seen in match 3: the Blitzer was meant to drop back to cover the carrier in the corner). The player part-way through
  an action is now always in the options.

## v6.44 (10 Dec 2026)
- **Claude coach commentary in saved matches.** When an outside coach (tools/claude-coach with `--commentary`) explains a play, the
  line is also recorded in the match file "My matches" keeps (a `bludbowlNote` report, coach name and text, plain text up to 400
  characters), and the replay viewer shows it in its log at that moment, in the same light-blue italics as during the match.
  FUMBBL replays are unaffected. Check: `tools/ui-tests/coach-notes.js`.

## v6.43 (10 Dec 2026)
- **Claude coach, after its first match** (the owner played it: Claude lost 0-2 and the match used ~14.8M tokens in 44 minutes, nearly all
  of it a Claude Code session re-reading the match so far at every call). In the game: an outside coach's block-dice pick is asked once per
  roll (the dice window can linger a moment after the click, and the question was asked a second time). In `tools/claude-coach/`: `--brain cli`
  runs a fresh `claude -p` per decision on the owner's plan (no tools, the rules as system prompt, nothing carried over); a player whose block
  or Blitz Claude didn't keep open is finished without asking; a repeated dice question gets the same answer; and the rules Claude reads
  now carry lessons from the match: never hold the ball near the column the opponent scores in (its early cage stood two squares from it and
  the loose ball was a free touchdown), cage and advance when receiving, save re-rolls for the ball, the screen-then-Blitz defence that
  worked, no long passes without a re-roll, and the clock.

## v6.42 (10 Dec 2026)
- **Claude as a computer coach** (the owner: Claude playing against him or the game's AI, like botbowlbench). The outside-coach hook that
  drefsante uses now takes any local server: the server's hello answer names the coach (the setting and the badge show that name) and
  can ask for a "rich" snapshot, which adds races, player names and the legal options on its turn (each player's reachable squares with
  the odds, blocks with the dice, the best square to Blitz each opponent from, fouls; `rich()` in the AI module). New plan line MOVETO
  (the game's own safest route to a square). A reply's `say` text goes in the match log (commentary mode). The stall guard leaves the
  game alone while an answer is on its way, since Claude can take a minute. The server and Claude Code tools are in `tools/claude-coach/`
  (README there); nothing changes unless such a server is running on your computer.

## v6.41 (10 Dec 2026)
- **Unbothered Ogre cheerleaders** (the owner: "look like they're not at all bothered and the moves are not really moving very much").
  Your Mum's poses are redrawn: the V is a half-hearted wave with the pompoms at shoulder height, the shimmy lets them hang at her sides
  with no squat, her feet stay planted in every dance pose, and the kick is just one foot lifted a little off the ground while her head and
  body lean the other way. On top of the pyramid she waves only at chin height, and her walk-on knees barely lift. Her hair now hangs in two
  long curly pigtails tied with kit bands (behind her arms, so the pompoms show). Same face and lipstick. In gen.js: `lazy` on FIG.ogre and a
  new pose `lean: [head, body]` sideways shift. Reviewed in a demo first.

## v6.40 (10 Dec 2026)
- **Brain x's cage faces the threat** (cc1, `cc1` 1, `ccSkip` 1; the owner: "do we consider where the opposition can get to when forming
  cages ... if we're by the side of the pitch and noone can get to the far side do we still put guards there or do we concentrate them between
  the carrier and the opposition"). The guard moves (bp1) already went where they cut the opposition's ways to the carrier, but the cage
  corners after them were filled in a fixed order, the two forward ones first. Now the corners (and the escort's) are taken by how many of
  theirs could get to each next turn, most first, and a corner none of them can reach is left out, so that player goes up the pitch instead.
  Tested against drefsante, 750 games paired on the same seeds as six v6.18-v6.24 runs: won 289 drew 207 lost 254, touchdowns 872-829,
  score share .523, difference +0.023 +- 0.015 - not worse, the best full test yet (v6.24 .508). Applies to every team that cages (agile,
  quick teams use a looser escort and are unchanged); not yet checked in mirror matches.

## v6.39 (10 Dec 2026)
- **Full-time celebrations** (the owner's plan, stage 3 after the cheerleaders and the half-time show; reviewed in a demo first,
  tools/cheerleaders/fulltime-demo.html): after the FULL TIME whistle, before the final score board, about 14 seconds in front of the
  pitch's scenery, cut like the half-time show (white flashes, the pitch's music sped up, the crowd): the winners' players and cheerleaders
  run on and jump up and down side by side (the TOUCHDOWN! notice's jump) under confetti in their colours; a few of the losers lie flat at
  the edges; Goblins, Night Goblins, Orcs, Black Orcs, Underworld and Snotlings always have one or two players stamping on them (any other
  winner now and then); the referee joins the line about 1 match in 3; a close-up of the losers' squad crying, hands on hips, then stomping
  off; the winners' squad builds its pyramid with a confetti cannon. A draw: both teams meet in the middle with a polite hop and each squad
  builds its own pyramid, the two tops facing each other. Tap (or Skip, Esc) to skip. Only when the setting (now "Cheerleader shows") is on
  and the match is watched live: never in ?simtest, sped-up play, replays or two-device play. No new sprites (the referee is the Human
  Lineman redrawn); ~27 KB. Check: `node tools/ui-tests/full-time.js`.

## v6.38 (9 Dec 2026)
- **Crowd-surf** (the owner: a bit too quick): the fans' (or cheerleaders') attack takes 1.5 times as long: running in, laying in, the last
  jump on the player and running back. The medics' part after it is unchanged.

## v6.37 (9 Dec 2026)
- **Crowd-surf** (the owner): mostly the fans again, as before v6.35. The other side's cheerleaders do it 1 time in 6, or 1 in 2 when
  the player is pushed off within 5 squares of where they stand beside their dugout (and never while they're still busy with another).

## v6.36 (9 Dec 2026)
- **Half-time show music** (the owner: still breaking up halfway, as if trying to do too much): the tempo stays, but the music is made
  lighter to play. Each distortion curve is now made once and reused, instead of a new one for every distorted note (the same kind of fix
  as Brimstone's guitars earlier). During the show, distorted notes skip oversampling, and the jungle's horn stabs, which start halfway
  through, use 2 voices instead of 4.

## v6.35 (9 Dec 2026)
- **Cheerleaders beside the pitch** (the owner; Stadium & dugouts): each team's three cheerleaders stand on the grass strip beside their
  dugout (the home side to the left of theirs, the away side to the right) and go through a routine all match (V, kicks, jumps, marching on
  the spot). For three seconds after their team scores or hurts someone they jump up and down with their pompoms in the air.
- **Crowd-surf**: the other side's cheerleaders now rush over from beside their dugout (across the pitch if need be), kick at the player,
  and the last one jumps on them before they all run back, instead of a few fans running out of the stands. Rubbish still rains in. If
  that squad is already busy with another player, the fans do it as before.
- **TOUCHDOWN! notice**: the scoring team's three cheerleaders bounce above the title, pompoms up (the existing jump and V poses).
- **Half-time show**: the scenery behind the cheerleaders has a deep strip of pitch in front, its edge kept just behind their feet in
  every shot, so they stand on it instead of floating in front of the stands.
- **Half-time show music** (the owner, jungle pitch): the crowd's roar was a fresh burst of noise every bar, getting louder as the show
  went on. Each burst pushed the music down through the compressor, which garbled it from about halfway. Now it's one steady roar under
  the whole show, swelling slowly and louder part by part. This was the same on every pitch.

## v6.34 (9 Dec 2026)
- **Match intro: VS** (the owner): white instead of gold, a little smaller than the team names, and it bounces against the screen - from
  huge it slams down past its size, springs back and settles (0.5 s) while the screen shakes.

## v6.33 (9 Dec 2026)
- **Match intro fixes** (the owner: "it doesn't seem to be swooshing in"): putting the names' transitions back after jumping them off-screen
  cleared them, so they appeared at once; they're kept now, and the names fly in. The intro moved to after the team line-ups (the owner's
  wish), just before the coin toss (`beginMatch` -> `VSINTRO.show(kickOffMatch)`).

## v6.32 (9 Dec 2026)
- **Match intro** (the owner's design): when a match starts, before the line-ups, a black screen; the first team's name flies in from the
  left with a swoosh, VS flashes in below it with a bosh (and a white flash), and the second team's name flies in from the right; then on to
  the line-ups after 3 seconds. A tap (or Esc, Space, Enter) skips it. Each name is in its team's main kit colour, edged with its other
  colour; a kit too dark to read on black is lightened, and a black or dark grey kit uses its other colour instead (`VSINTRO`, next to
  `CHEER`; new sounds `swoosh` and `bosh`). Not in test runs, sped-up play or two-device play. The demo page has a Match intro button.

## v6.31 (9 Dec 2026)
- **The half-time show reworked** (the owner, reviewed in a demo page shot by shot). The pitch goes dark and each squad marches on in step, a
  spotlight on each cheerleader; a fade to black, then quick cuts with a white flash between, in front of the pitch's scenery (the replay
  close-ups' backdrop, darkened, with camera flashes in the crowd): all three side by side, a close-up of the middle one, a pan along the
  line, the top half of one, all three again, a tilt from one's feet up to her face, and the pyramid - the bases step in, the top one jumps
  up on to their shoulders and the camera slowly closes in. Every part is two bars of the pitch's own music, which plays sped up for the
  show (`MUSIC.show`, its sections fitted to the parts) with the crowd roaring over it, louder as it goes, and big cheers for the pyramid
  and the finish (about 25 seconds; still a tap, Skip or Esc to end it, and Settings > Half-time show to switch it off). On a phone held
  upright the two squads are one above the other.
- Your Mum, the Ogres' cheerleader, has curly pigtails tied with bands in the kit colour.
- `tools/cheerleaders/halftime-demo.html` plays the show outside the game (pick the teams, colours and scenery), built from index.html.

## v6.30 (9 Dec 2026)
- **Cheerleaders and a half-time show** (the owner's plan: cheerleaders first, then the half-time show, end-of-match celebrations and a
  trophy ceremony). Every team has its own cheerleaders, drawn like the players' sprites with the kit, skirt and pompoms in the team's
  colours, 8 poses each (V, high kick, jump, pyramid base, pyramid top, top shake and two walk-on steps). The owner signed off each race
  in eight batches: lipstick for everyone, Your Mum as the Ogres' cheerleader, a skeleton in a pink wig, a ghoul, a mummy queen who walks like
  an Egyptian, Night Goblins waving squigs, a punk Renegade, and mixed squads for Old World Alliance (Human, Dwarf, Halfling) and Underworld
  Denizens (Skaven, Goblin, Snotling) made from the others.
- At half-time, after the HALF TIME notice, both squads walk on from their own side, dance a routine and each forms a pyramid, the top one
  shaking her pompoms (about 11 seconds; a tap, Skip or Esc ends it). Side by side on a wide screen, one above the other on a phone held
  upright. Only in a match watched at normal speed: not in test runs, sped-up play, replays or two-device play. Settings > Half-time show
  switches it off.
- The sprites add about 105 KB to index.html (packed: each pose keeps only what differs from the first, runs of one letter are shortened).
  The generator and the preview page are in `tools/cheerleaders/`.

## v6.29 (9 Dec 2026)
- **Big guys guard the ball carrier and break the cage** (brain x, the owner: "big guys guard carrier"; `bgG` 0.05, `bgC` 1.5, for the bashy,
  agile and stunty styles - Human-like teams play as before). In a v6.24 study a big guy acted within 3 squares of the ball in 11% of his turns
  and aimed 5% of his hits at their carrier. Now when brain x makes its sure guard moves round our carrier (bp1), a big guy who can step next to
  him is always considered and that square is worth more (about 1.1 such moves a match); on defence a big guy's block or Blitz on a player next
  to their carrier is worth more. Brain x with both against brain x without, 720 mirror matches over 18 big-guy races: +0.06 +- 0.05 touchdowns
  a match (not worse; guarding alone -0.08 +- 0.07, cage hits alone +0.02 +- 0.06, both within luck).

## v6.28 (9 Dec 2026)
- Fouls: the v6.27 question about how many Offensive Assists to add is gone; every available assist is always added, for both
  coaches and the computer (the owner's call, although the FAQ makes them optional).

## v6.27 (9 Dec 2026)
- **The GW Designer's Commentary, November 2026** (the owner's errata PDF; audit in the Claude Doc "BludBowl v6.26 vs Blood Bowl
  errata (Nov 2026)"). Errata:
  - Fumbled Pass / modifying dice: a result can go below 1, and only a natural 1 or a result *below* 1 is a fumble (a modified 1 is now
    inaccurate). Passes, Throw/Kick Team-mate, bombs and Dump-off (`isFumbleRoll`); the computer's team-mate throw odds too.
  - A Prone player may declare Hypnotic Gaze, Throw Team-mate or Kick Team-mate (they stand up first); a Prone Bombardier can't (no move
    before the throw).
  - Bullseye: a Superb throw Scatters twice instead of three times, and one Scatter may be re-rolled (the game re-rolls the worst one when
    the landing is off the pitch, on a player or 2+ squares out). Bullseye and Strong Arm can only be learned with Throw or Kick Team-mate.
  - Steady Footing works only in the player's own team turn (the owner's reading), and a team re-roll may be used on it.
  - Team Captain (Humans and Orcs): pick a non-Big Guy in the Team Builder (Staff & costs); they get Pro for free, must be fielded each
    drive if able, and while they are on the pitch a 6 after each team re-roll keeps it. In a league a new captain is named once the old one
    leaves the roster.
  - Prayers to Nuffle 25k. Knight Catcher: Hit and Run, 90k. Grail Knight: ST 4, 100k (Bretonnian starting team 990k). Deathroller 120k.
    Imperial Nobility Ogre: no Mutation. Orc Big Un: General is now a secondary.
- FAQ answers:
  - A Distracted player can't use Block, Dodge or Wrestle against a block result.
  - Pick-me-up doesn't work while the Beer Boar is Distracted.
  - Brawler: once per activation (not again on a Frenzy second block).
  - Grab stops Sidestep in a Blitz too, and only on the block's target (not the rest of a chain push).
  - Multiple Block: both blocks count their assists at once, so the two targets can assist each other.
  - Foul: the coach chooses how many Offensive Assists to add before the roll (the computer adds all).
  - Fumblerooski: putting the ball down is still Stalling.
  - Ball & Chain into the crowd: a Stunned result goes to the Reserves (not KO), and it's a Turnover.
  - Trickster ends Chomped.
  - The Insignificant cap only applies when drafting: league hires aren't limited.
- Not changed: Distracted still wears off at the start of the team's own turn rather than when the player is activated (the computer
  coach skips Distracted players, so changing it needs AI work).
- Check: `tools/ui-tests/errata-2026.js`.

## v6.26 (6 Dec 2026)
- **Brain x plays to its team's style** (`AIX.STYLE`, `AIX.XS`, `AIX.style`; the owner: "assess which rules/parameters to tweak for the more
  bashy teams Vs the more agile possibly thrown teams"). Each race maps to a style - bashy (Dwarf, Chaos Dwarf, Black Orc, Khorne, Orc, Chaos
  Chosen, Nurgle), agile (Wood, High and Dark Elves, Elven Union, Skaven, Amazon), stunty (Snotling, Halfling, Gnome, Goblin, Night Goblin,
  Ogre) or Human-like (the rest) - and a style can change brain x's settings. Found with mirror matches of brain x with one setting changed
  against brain x as it was, 480 a group: agile teams take 1-die blocks on defence (`bkD` 1, +0.10 +- 0.08 touchdowns a match), bashy teams
  keep a deep safety (`dsN` 1, +0.06 +- 0.05). Of eight settings tried per group, none was clearly better or worse at 240 games.
- **Big guys go for positional players** (`bgPos` 1.5, the three styles; the owner: big guys are likelier to knock them over and many have
  Mighty Blow - x1.5 with it). Their hits on positional players 43% -> 48%; 360 mirror matches over 18 big-guy races: level (+0.00 +- 0.07).
  Measured: brain x's big guys block 41% of their turns (Classic's 52%), Blitz 19% (12%), act within 3 squares of the ball 11%; leaving the
  Blitz to the Blitzers (`bgBz`) hardly changed that and is off.
- **Throwing a team-mate to score counts his run after landing** (`ttRun` 1, `ttScore` 0.15, stunty style; the owner: be more open to throwing
  a team-mate who has the ball and hasn't moved, so he can run in). A thrown player who hasn't acted may act after landing; before, only a
  landing in the end zone counted. 480 mirror matches (Ogre, Halfling, Snotling, Goblin, Human, Black Orc): +0.08 +- 0.06. Lower bars for every
  throw (2.7x as many throws) were clearly worse (-0.25 +- 0.08); a low bar for throws into their carrier's cage was level (`ttCage`, off).
- Human-like teams (Humans among them) play as in v6.24: with the big-guy and throwing rules on for them, Humans v drefsante were too close to
  call (-0.011 +- 0.014 over 750 paired games).

## v6.25 (5 Dec 2026)
- **Graphics:** the ball is now pixel art matching the players (the owner picked the "brown tilted" draft): a 17x13 leather
  football on the sprites' pixel scale, tilted, lit from the upper left with the sprites' dark outline and white laces
  (`BALL_SPRITE`, painted once and cached, drawn with `drawBallSprite` and smoothing off). It replaces the vector ellipses in
  every place the ball was drawn: loose, carried (sprite and round tokens), carried by a thrown team-mate, in flight and the
  pick-up marker on the pitch; `clashBall` in block close-ups; the pass / kick / Throw Team-mate replays (`PASSFX` drawBall, still
  spinning); and the coach's diagrams and block mini-view. Sizes are about as before. The bomb is unchanged.
  `tools/ui-tests/hd-sprites.js` checks the sprite and that the old vector ball code is gone.

## v6.24 (5 Dec 2026)
- **Brain x fouls the owner's way** (`fo3On` 1, on top of v6.23's `foBar` 0.45). The owner: weigh "who's doing it (ideally a lineman), who it's to
  (ideally positional), and how many assists they will get - the more the more worth it". A fouler with no skills costs 0.05, anyone else 0.4
  (a positional player sent off costs far more); Blitzers count as positional victims (1.35, as Catchers and Throwers); at least one assist,
  and 0.05 more worth for each. Tested against drefsante, 750 games paired on the same seeds as five v6.18-v6.23 runs: won 286 drew 190 lost
  274, touchdowns 888-839, score share .508, difference +0.009 +- 0.016 - not worse, the best full test yet. On its own (v6.22's bar) it was
  level (.494); a bar of 0.5 alone was a little behind (.488, -0.011 +- 0.015).

## v6.23 (5 Dec 2026)
- **Brain x fouls only when it's clearly worth it** (`foBar` 0.45; foulPlan's bar was 0.25). In a 300-game study of v6.22 against drefsante
  brain x fouled 545 times (1.8 a game) to drefsante's 97, and had 97 players sent off (0.32 a game) to its 11. Tested against drefsante, 750
  games paired on the same seeds as four v6.18-v6.22 runs: won 280 drew 195 lost 275, touchdowns 882-869, score share .503, difference +0.005
  +- 0.015 - not worse. Never fouling (`foOff` 1) was worse (-0.061 +- 0.031 over 250 games): fouls help, the poor ones don't. The owner's
  version (`fo3On`: a skill-less fouler costs 0.05 and anyone else 0.4, Blitzers count as positional victims, at least one assist and 0.05 more
  per assist) was level too (.494, -0.004 +- 0.016 over 750); it's in the code, off.

## v6.22 (5 Dec 2026)
- **Brain x gets team-mates into range for the last turn** (gf2, `gfPre` 1, `gfPreT` 2, `gfPreM` 2). The owner: "if we don't have someone in
  range then that's an important consideration for the previous turn". With our carrier out of reach of the end zone, two turns before the
  end of a half up to 3 team-mates (any with Move 6+, not big guys) go within one more move of range, and on the turn before the last into
  range (within their Move of the end zone: 2 squares to spare for their turn's pushes), out of their tackle zones, with sure moves, before
  the turn plan, the guard moves and the cage use them up. Tested on v6.21 against drefsante, 750 games paired on the same seeds as three
  v6.18-v6.20 runs: won 282 drew 186 lost 282, touchdowns 865-852, score share .500 - level with drefsante; difference +0.003 +- 0.015, not
  worse. Tried with it and left off: `gfRR` (every team re-roll spent in our last two turns; it already was on the last turn) -0.021 +- 0.014
  alone over 750, +0.008 with gf2 over 375; `gfPreP` 67 (risky moves into range) -0.038 +- 0.020, worse.

## v6.21 (5 Dec 2026)
- **Brain x goes for it on its last turn of a half** (gf1, `gfNow`; `gfOn` 1). The owner: "we should be going for it no matter the odds as
  nothing to lose". On the last turn the scoring step's bars drop to 0.5% (`gfBar`; they were 8% for a hand-off or pass to a team-mate
  who runs in, 5% for a chain, 8% for lr1's run-and-throw) and every move it plans with may take any odds (`gfMove` 1%; they were 40-50%).
  Tested on v6.20 against drefsante, paired on the same seeds as three v6.18-v6.20 runs: 375 games, won 147 drew 93 lost 135,
  touchdowns 444-414, score share .516, difference +0.002 +- 0.019 - not worse (quick test). Counters: with the ball 14+ out on our
  last turn there was a chance in 30 of 74 (8 only below the old bars); in 39 of the other 44 no team-mate was within his Move + 2 of
  the end zone. `gfPre` (gf2: on the turn before the last, up to 3 team-mates into range first, any player with Move 6+, sure moves,
  2 squares to spare) is in the code but off: -0.013 +- 0.014 over 625 and it hardly changed that (nobody could reach range with a sure
  move in 184 of 320 such turns).

## v6.20 (4 Dec 2026)
- **Brain x's far-side runner is back on** (fs1, `fsOn` 1; off since v6.06). With our carrier 11+ squares out and off the middle row, a
  quick free player goes down the other side of the pitch, past their players near that row, within 10 squares of scoring and in reach
  of the carrier's hand-off or pass next turn (the owner's idea: drefsante doesn't switch sides). Tested on v6.19 against drefsante, 750
  games paired on the same seeds as both v6.18 runs: won 289 drew 169 lost 292, touchdowns 852-859, score share .498, difference
  +0.001 +- 0.014 - not worse, so in (coach-like). Tested alongside it and not changed: brain x's last-ditch defence (`ldxOn` 1,
  already on in the game; the tests run it off) stopped after 375 games at -0.023 +- 0.021, no gain.

## v6.19 (4 Dec 2026)
- **Brain x sends receivers forward before the pick-up on the turn before the last** (qs1, `qsPre`; `qsOn` 1). The owner asked for
  another look at kick-offs. Set-ups, kicks, the kick-off table and the first two turns of a drive are level with drefsante (who holds
  the ball at the start of the receivers' second turn: us 81%, drefsante 75%); drives split on turns 3-4. The one kick-off gap: receiving
  with exactly 2 turns left in the half we scored 1% of drives, drefsante 22% (it throws long on its last turn). We ended the first turn
  with 0.11 free players within Move + 2 of the end zone (drefsante 0.97): lr1's step that sends receivers up the turn before the last
  needs our carrier, and with the ball still on the ground lb1's plan moves used the catchers before the pick-up. Now, on that turn with
  the ball on the ground and one of ours to pick it up, up to two quick free players (MA 7+, Block players last; never the picker) first
  step with sure moves to squares out of every tackle zone within their Move + 2 of the end zone. Study (300 games): 0.11 -> 0.33 free in
  range at the first turn's end, but drefsante marks most of them (0.18 left at our last turn). 750 games paired v v6.18's two runs:
  won 274 drew 197 lost 279, touchdowns 892-883, score share .497, -0.000 +- 0.014 - not worse (rare: about once in five games).

## v6.18 (3 Dec 2026)
- **Brain x frees its marked carrier first** (un1, `unPlan`; `unOn` 1, `unTurn` 0.1, `unMin` 0.45). The owner: get the ball out of the
  crowd, something more tactical. Deep (13+ to go) with its carrier marked at the start of its turn, drefsante knocks the marker away
  before he acts 92% of the time with one marker (we 60%), takes 2+ markers from 2.4 to 1.1 (we 2.7 to 2.0), and its carrier then moves 3+
  squares 60% of those turns (we 30%); it hardly hands off from a crowd (7% v our 27%) and never Blitzes with the carrier (we 19%)
  (`nn/look/dbg/crowd.py`, `crowd2.py`, `crowd3.py`, `unpin.py`). Now, before the carrier does anything (and before cbz2's carrier
  Blitz), while he is marked and has no 90%+ way out: a block on one of his markers by a team-mate next to it, by the chance of knocking
  him over or pushing him off (pushes 0.6), at most 10% risk; if no block gets 50%, the Blitz on one (an 80%+ way there) - the best at
  45%+, up to 3 a turn. 150 games: freed before he acts 1 marker 60% -> 73%, 2+ markers 2.67 -> 1.94; forward deep 2.57 -> 2.92 a turn.
  v drefsante, 750 paired seeds: won 280 drew 185 lost 285, touchdowns 894-875 (.497); +0.021 +- 0.018 v the two v6.15 runs, +0.013 +-
  0.017 v v6.17 - not worse, slightly up. The bolder setting (`unTurn` 0.17, `unMin` 0.3: 1 marker freed 87%) +0.019 / +0.011.

## v6.17 (3 Dec 2026)
- **Brain x's carrier moves on, his guards a ring further out** (`bpProg` 0.1 -> 0.2 in `bpEnd`; `bpAdj` 0.03 in bp1, `bpMovePlan`: a
  guard's move next to the carrier costs 0.03 and the squares 2 away are tried first; `cageN` 2 in `formationPlan`: at most 2 cage
  corners). The owner's idea: make the free carrier go further and screen him further out, for more room. FUMBBL's stronger coaches
  (`ai-training/fumbbl-pace.py`), deep in their own half (14+ to go): carrier marked at their turn start 22%, forward 3.0 squares a turn,
  team-mates next to him / 2 away 1.3 / 1.2, nearest opponent 3+ away 89%. Brain x v drefsante (150 games each): before 66%, 1.9,
  2.4 / 1.4, 52%; now 62%, 2.6, 1.5 / 1.6, 58%. v drefsante, paired on 750 seeds against two v6.15 runs: +0.009 +- 0.019 (.484), and
  +0.005 +- 0.020 against v6.16 - not worse, kept as the coach-like way. bpProg 0.2 alone -0.007 / -0.011, bpProg 0.3 -0.017 / -0.020.

## v6.16 (3 Dec 2026)
- **Brain x picks up to score** (pk1 `pkRun` 0.55 in `carrierPick`; pk2 `pkPick` 1 in `lbPicker` and step 4's pick-up). A losses review v
  drefsante (`nn/look/dbg/losses.py` and friends, 300 games) found 103 of its 370 touchdowns came in a turn it started without the ball, ours
  34 of 305; with a loose ball within 8 squares of scoring it scored 43 times from 91 pick-ups, we 13 from 58, and a picker able to walk in
  scored 21 of 21 for it, 6 of 15 for us. Now, after a pick-up on the move the carrier runs in at the same odds as from the turn's start
  (55%, a team re-roll counted; before: 75%+, no dodge, no re-roll), and the picker is chosen by pick-up chance x (1 + chance to run it in).
  v drefsante, paired on 750 seeds against two v6.15 runs: pk1 -0.009 +- 0.014, pk1 + pk2 +0.003 +- 0.015 - level (it fires ~0.12 times a
  game, too rarely to show); kept as the way strong coaches play. Tried and dropped: cage corners favoured in bp1 (`bpCorner`), -0.041.

## v6.15 (2 Dec 2026)
- **Brain x follows up more** (`fuSlack` 3, followUp): a pushed-back block is followed up even when the square ahead is up to 3 tackle
  zones busier than where the blocker stands. drefsante follows up after 49% of its blocks, brain x did 38% (`nn/look/dbg/small_dec.py`).
  v drefsante, paired on 1,500 seeds: .462 v .434, +0.028 +- 0.015 (won 32.6% / drew 27.2% / lost 40.2%, was 30.7 / 25.3 / 43.9).
  fuSlack 2: +0.013 (1,500); fuSlack 9: -0.014 v fuSlack 3 (750).
- BotBowl bridge (`tools/botbowl/bludbowl_bot.py`, not the game): Season 3's dodge (`Season3Escape`) and pass (`Season3PassAttempt`) now ask
  BludBowl's AI about a team re-roll - before, a failed dodge was never re-rolled in BotBowl tests (0 in 300 games, drefsante 0.26 a game).
  That alone: +0.017 v drefsante (.434 over 1,500, the new baseline `k_x7base`). `BB_RRLOG` logs each re-roll question.

## v6.14 (2 Dec 2026)
- No change in play. `ro2ply` (off; the owner: play out drefsante's turn too): after our turn, theirs played by our AI for them (`rollTheirs`:
  fresh actions, the same outcomes, a carrier in our end zone a touchdown), scored at its end (they scored -1; our chance of scoring next,
  `ro2Ours`; their next threat at half weight; the players). With `roTarget`, 250 games v drefsante: -0.030 +- 0.034 v both v6.06 runs, -0.038
  v the one-turn version on the same seeds; it switched 49% of Blitz targets; games took ~160 s (5x). Their turn is our AI's guess at drefsante.

## v6.13 (2 Dec 2026)
- No change in play. Sharper play-outs (`ro2`, off): a block's target not knocked down is pushed (`rollPush`: straight back if free, else a free
  diagonal; off the pitch: out of the drive, `roCrowd`), the attacker follows up when no more marked or to stay on their carrier; every outcome
  of the first action (down / pushed / nothing / failure) played out and weighted (`roMinQ`). `roTarget` with it changed the Blitz target in
  ~36% of Blitzes and did worse v drefsante: -0.028 +- 0.018 over 750. Across five look-ahead versions, the more they overrule the AI's own
  Blitz choice, the worse - the play-outs stop at the end of our turn and don't play drefsante's reply.

## v6.12 (2 Dec 2026)
- No change in play. `teamV` values the players (`nn/look/dbg/mat_value.py`, 38,071 turn starts v drefsante: over the rest of the half each
  one more on the pitch +0.084 touchdowns, each one more standing +0.046 - `roOn`, `roUp`); in a play-out each knock-down adds its chance
  of taking the player off (`roRem`: armour broken x 42%). `roTarget` with it: -0.008 +- 0.018 over 750 v drefsante (level; still off).

## v6.11 (2 Dec 2026)
- No change in play. Brain x `roTarget` (off): about to Blitz, the rest of the turn played out for this Blitz and its 3 best alternatives
  (`roBlitzCands`: any player still to act on any of theirs he can reach, scored as the early Blitz scores them); the best is made. It
  changed the target in ~27% of Blitz decisions; v drefsante -0.005 +- 0.017 over 750 (level). teamV counts a player knocked out of the
  game at only 0.01 (roUp), so it may trade hits for small changes in next turn's chances.

## v6.10 (2 Dec 2026)
- No change in play. `teamV`'s curves re-fitted v drefsante (2,701 turn ends in 300 games, `nn/look/dbg/vcal_dref.py`): their 'scoring
  chance' 0.40 / 0.81 / 0.98 came true 0.15 / 0.47 / 0.91, ours 0.81 / 0.98 came 0.17 / 0.51, the ball 'kept' 0.07 / 0.79 was still ours
  0.75 / 0.96 (`roKeep0` 0.72 + `roKeepK` 0.28 x). The bridge can log these: BotBowl's bot now sends the score with each position,
  `BRIDGE_VLOG=file` writes `window.VLOG` per bridge. `roBlitz` with them: -0.009 +- 0.017 over 750 v drefsante (level; still off).

## v6.09 (1 Dec 2026)
- No change in play. Brain x look-ahead (the owner: plan ahead across the team), switched off:
  - `teamVParts` / `teamV`: the end-of-turn score - their chance of scoring next turn (dpThreat), our carrier keeping the ball (spRisk),
    our chance of scoring next turn (dpThreat from their side) - each through a calibration curve (737 turn ends, brain x v brain x:
    the raw numbers order positions well but are far off as chances, e.g. their 0.41 came true 0.17, ours 0.91 came 0.32).
    `window.VLOG` logs them at each turn start and end.
  - `ro1`: the rest of our turn played out on a copy (`boardSnap` / `boardRestore`, `rollAct`, `rollTurn`, `rollFrom`): the AI's own
    choices, each roll the likely way, its failure booked as a branch scored on the spot. `roBlitz`: about to Blitz, the turn played out
    with the Blitz now and with the best other action now; the better one first. v drefsante: -0.014 +- 0.016 over 750 (level); it moved
    the Blitz later in ~13% of Blitz decisions.

## v6.08 (1 Dec 2026)
- No change in play. The attack study (300 games of v6.06 v drefsante: with the ball we dodge 0.45 times a turn v 0.18, lose it in our
  own turn 14% v 7%, turn over in the receiving drive's first turn 27% v 16%; our Blitzes with the ball fail with 7.3 players still to
  act v 5.3) led to these brain x options, all tested worse or level v drefsante and kept off: `bpBaseFail` (the carrier's own move
  charged like a dodge for a fall; 0.85: +0.006 over 1,500, 1.2 worse), `cbzOn` 0 (no Blitz with the ball, worse), `obl` / `oblTurn`
  (holding the ball, Blitzes and riskier blocks wait for the dice-free moves: worse), `ehOn` (a marked carrier's escape hand-off),
  `ehHold` (the receiver of a lined-up hand-off waits for the carrier; switch-play steps exempt: worse), `bzOpen` (a Blitz valued by
  the team-mates it frees and the carrier lane it opens: worse - freeing a player is worth less than hitting a threat), `ch1` (a block
  that frees a team-mate to Blitz the player marking our carrier, and the marked Blitzer keeps the Blitz for that: level, rare).
  Also `dpLook` / `bpLook` 60 and `tplanTries` 8 (a deeper look): worse.
- Fixed: counters counted by the turn planner itself between its asks were wiped by the asks' put-backs (`AIX.outer`).
- Audit tools: 'pick null' counters (a plan whose square is gone when it's carried out - none found but players standing up), 'end
  unused' (our players left unused at a turn's end, and the block they had), `out.src` (which plan a move came from), the bridge's
  caught errors written beside its counters (<file>.err; none in the drefsante games), `AI.debugX.bePlan`. New set-up tests
  `escape-handoff.js`, `blitz-open.js`, `chain-block.js`.
- Two runs of the same v6.06 on the same 750 seeds scored .427 and .397: tests are now judged against both.

## v6.07 (1 Dec 2026)
- No change in play. Brain x experiments kept, switched off (both tested worse v drefsante on v6.06, see NOTES):
  `lbx` (a loose ball: once `lbEnough` of ours are within 2 of it, the rest go up the pitch; two outlet squares in the loose-ball
  formation), -0.037 +- 0.016 over 750; and `tmAssign` 2 (the same formation jobs as before, who does which chosen together; a
  player with nothing useful to do set aside), -0.048 / -0.073. Counter 'sp ball out'. Also the assist-plan thresholds were swept
  on v6.06 (caGain, dpGain, bpGain halved and doubled): the current values are best.

## v6.06 (1 Dec 2026)
- **Computer coach (brain x): the turn planner's tries start from the same state** (`psFix`, `planSnap` / `planRestore`). `choose()`
  asks `choose0()` several times per decision (tplan sets a risky plan aside and asks again; lane1 too), and every ask left marks
  even when its plan was never made: a plan's allowance for the turn used up (`caN`, `dpN`, `bpN`, `cbN`, `csN`, `seN`, `cdN`),
  formation squares claimed, players set aside, counters. Asked twice, a decision could come out differently (2-4 in 30). Now each
  ask starts from the state before the decision and only the returned plan keeps what it changed - except the plans' intents
  (`psKeep`): where the carrier will stop (cagefirst), a switch or long ball under way, a Blitz's follow-up target, a throw held
  back carry over from every ask, as the cage-first turn needs (putting them back too: .396; kept: .427, 750 games v drefsante).
- **Two more stale stores** (the v6.03 kind): `sw4Memo` (switch-play options) and `supCtx` (who can really get next to our carrier,
  reused for the same player whatever had changed) now carry where everyone stands (`boardSig`) and who is set aside.
- **The far-side runner off** (`fsOn` 0) for now; on v the planner fix it made no difference (+0.006 +- 0.011 over 1,500).
- New test `tools/ui-tests/ai-repeat.js`: brain x asked three times at each of ~25 decision points from the same position
  (`AI.debugX.choosePure`) must agree; on a mismatch it prints what in its memory differed (`AI.debugX.mem`). 'ret' counters
  count the plans actually played (as against every ask's).
- v drefsante, 750 games on the same seeds: .427, +0.010 +- 0.018 v v6.05 (+0.039 +- 0.016 v the planner fix without psKeep).
- Also in (off): `tmAssign` / `tmSpread`, a first team-level check (the formation's squares given out to all the free players at
  once; spare players spread out rather than at the ball) - v6.05 + it: -0.001 +- 0.020 over 750, to retest on the new planner.

## v6.05 (30 Nov 2026)
- **Computer coach (brain x): Block bars on defence** (`bd1`, first tried 28 Nov). While the other side has the ball, a Block is
  taken at worth `bdMin` 0.5 (was `blkMin` 1.5) and a Turnover chance up to `bdTurn` 0.2 (was `blkTurn` 0.17). Retested on v6.03
  (the move-store fix could have hidden it before): +0.010 +- 0.012 over 1,500 games on the same seeds v drefsante - not worse,
  in the direction the coach research points (the AI blocks far less than strong coaches). Kept for now.
- Also retested on v6.03 and still not kept: `bo2` (early Blitz at any target) -0.019 +- 0.018, `sm10` gated to a late lead
  -0.061 +- 0.019 (worse), the first last-ditch gate (60%+ chance of scoring) -0.009 +- 0.018.

## v6.04 (30 Nov 2026)
- **Sprite:** the White Lion reposed with the owner, after GW's 2026 miniature (the owner's photo), keeping his lion hood,
  hair and kit: crouched in a wide lunge, the left knee bent forward in a steel greave and the right leg stretched out behind;
  the left arm thrust up and out at head height, its paw's three claws pointing up (the middle one tallest), the lion pelt
  joined from the hood along the top of the arm, round the wrist into the paw and hanging below it in a ragged drape, the bare
  forearm outlined so it shows through the fur; the right arm angled smoothly out from the hip to a plain fist (no claws, no
  right-angle bend). The figure sits a pixel right of before to fit the reach. `?hd` 1.5x regenerated to match.

## v6.03 (30 Nov 2026)
- **Computer coach (brain x): stale moves fixed.** `movesFor` keeps each player's moves for the rest of a decision (`moveMemo`),
  looked up by that player alone (square, movement and Rushes left, down, acted, skills used). Some plans try a player on another
  square for a moment (`caPlan`'s assists for the Blitz on their carrier, `ldxAssist`) and ask for everyone else's moves while he's
  there; those answers were kept and used afterwards as if real (a route through a square that's in fact taken, dodge odds for
  tackle zones that aren't there) - or, the other way round, the trial got the real-board answers if another plan had asked first.
  So switching a plan on (the helper Blitz, the far-side runner) changed what the others saw, even in turns where it did nothing.
  The key now includes where everyone stands and where the ball is (`boardSig`; brain x, `memoFix`). Found tracking down why brain
  x had slipped against drefsante since v5.87 (v6.02 with ldx off: -0.028 +- 0.013 v v5.87's runs; v5.87 re-run today .409, v5.93
  .383, both helper Blitz and far-side runner off .422-.424). With the fix, both on: .400 v .371 without (+0.029 +- 0.017, 750
  games on the same seeds); both off unchanged (.425 v .422).
- **Helper Blitz off** (`hbOn` / `hbEarly` 0, v5.88-v5.89). 300 recorded games each way (before the fix): when it Blitzed a helper
  of their carrier 13+ out, he was marked after 91% of the time but drefsante kept the ball 87% and scored 45% of those drives;
  our players bunched round him deep in its half and its receivers ran free (its receiving drives scored 40% v 36% with it off).
  With the fix it no longer shows a cost (.400 on v .399 off), but it's off until it's shown to help. The far-side runner (v5.90)
  stays: a dry run (`fsDry`: worked out, never made) played like it switched off.
- **Last-ditch defence:** a player of ours already next to their carrier blocks him, even on one die (`ldxBlock`, after the Blitz
  on him), and when he's pushed but still up the blocker always follows up to keep him in a tackle zone (`ldxTurn`, followUp).
  v drefsante (with the helper Blitz and runner off): -0.003 +- 0.016 over 750, not worse. Test `last-ditch.js` has the case.
- Versus v6.02 as released (both on, no fix): the new set-up +0.027 +- 0.019 over 750 games on the same seeds.

## v6.02 (30 Nov 2026)
- **Computer coach (brain x): last-ditch defence** (the owner, from league play: about to score, and nobody even came next to
  him). Every defensive plan used only moves with no dice. Now, when their carrier can score next turn on his own with at most
  2 Rushes / dodges (`ldxRolls`) and no more than 2 of ours can get next to him this turn, dice allowed (`ldxReach`) - so
  there's nothing to lose - it (a) steps a team-mate in, dice allowed, when that assist makes the Blitz on him more likely
  to knock him down (`ldxAssist`), or (b) puts tackle zones on him, or on whoever would score, Rushing or dodging if need be
  (`ldxMarks`; the risky moves are left to the end of the turn). With more of ours in reach it isn't desperate and the usual
  careful defence plays. Decided once per turn (`ldxEmergency`, `ldxOn`). New test `tools/ui-tests/last-ditch.js`.
- Tested against drefsante (BotBowl), 750 games on the same seeds as the same build with it switched off: +0.010 +- 0.016
  score share, not worse (it acts in only a few games in a thousand there). A first version that switched on whenever their
  chance of scoring was 60%+ fired about once in 4 games and tested -0.012 +- 0.016 v v5.90, so it was narrowed.

## v6.01 (30 Nov 2026)
- **Sprite:** the White Lion again (the owner: both hands down "look like they're playing a piano"). His left arm (viewer's
  left) is now raised beside the lion hood, ready to strike: bare upper arm, steel bracer, the pelt paw at head height with
  three short claw tips over it, the middle one highest, bright at the tips. The claws on the lowered right hand are less curved:
  two pixels straight down, only the tip turning in. `?hd` 1.5x regenerated to match.

## v6.00 (30 Nov 2026)
- **Sprite:** the White Lion's claws again (the owner: show them slightly sideways on, curving inwards, not splayed out). Each
  pelt paw now has two pale claws seen a little from the side, hooking down and in under the paw toward the body (mirrored on
  the other hand), instead of three fanned out. The 1.5x HD version (`?hd`) is regenerated to match.
- "What's new" (CHANGELOG.md) rolled up for the major version: v5.01-v5.99 in one entry.

## v5.99 (30 Nov 2026)
- **Sprite:** the White Lion's hands (the owner: "they look a bit like forks"). Each was a grey steel block with three
  straight grey prongs under it; now a lion's paw in the pelt colour (its forelegs worn as gauntlets) with three pale claws
  that fan out and hook down, each outlined on its own. The 1.5x HD version (`?hd`) is regenerated from it to match.

## v5.98 (29 Nov 2026)
- New drive (the owner's report: after a touchdown the view stayed at the end zone, and the unit panel still showed the scorer
  with Jump over fallen player, Fumblerooski and End activation during the set-up): `resetPitch` and `startTeamSetup` now clear the
  selection, the route plan and the armed Jump / Fumblerooski, and redraw the unit panel (`updateValidActions(null)`); each set-up
  glides the view to the line of scrimmage at the coach's zoom (`cameraToLOS`: the whole pitch up and down if it fits, otherwise its
  middle).
- Kick-off: when the kick is taken the view pans (zooming out only if needed) to the target and where it's coming down
  (`followAction`), and once the kick is down and the receiving team's turn begins (`beginDriveActivePhase`, after the kick's
  close-up replay) it glides back to the line of scrimmage. The three camera glides share `camGlideTo`. New test:
  `tools/ui-tests/drive-camera.js`.

## v5.97 (29 Nov 2026)
- Player marks (the owner asked whether a rooted player shows it): only Stunned (💫) and Distracted (❓) had a mark. Now one list,
  `PLAYER_MARKS`, drives the marks over players and the unit panel: Stunned, Distracted, 🌱 Rooted (Take Root, standing only),
  🦷 Chomped (only while the chomper is still next to them), 🙈 Eye Gouge (no assists until they next act), 🔮 Baleful Hex (can't
  be activated in their next turn), 🐸 turned into a frog, ✨ a Chaos Wastes gift (skills or stats until the end of the drive) and
  💉 You Dope!. Several marks line up along the top of the player; each sits on a small dark disc so it shows on any pitch, by the
  head of a standing sprite (higher and further out on big players, `spriteSizeOf`). The unit panel shows a chip for each and a line
  saying what it means. New test: `tools/ui-tests/player-marks.js`.

## v5.96 (29 Nov 2026)
- Mootland Green, the Halflings' pitch (the owner's report: too bright and busy to make out the players): the grass is a softer,
  deeper green with a fainter mown check; the daisies, buttercups and clover are about a third as many and half as strong; the
  ring of wildflowers round the pie has 30 smaller, muted flowers instead of 40 bright ones; and the pie is drawn at half strength
  in softer colours, without the glaze shine (`mootDressing`, and the `moot` grass colour in the pitch texture).

## v5.95 (29 Nov 2026)
- Rosters (the owner's report: the Full / Stats & skills only switch from v4.81 was only on the Teams screen): the roster with its
  switch is now one block (`HUB.roster` / `rosterBlock`, the full table `fullRoster` out of `detail`), used by the Teams screen, a
  league's Teams tab (`rosterHtml`: before, SPP, games, TD, CAS and value only, no skills) and a tournament's teams (before, just the
  players' names). Both views are drawn and the switch shows one, on every roster on screen at once; the choice is still
  `bb-roster-compact`. The Teams screen's roster styles now apply on the league, tournament and online screens too.
- Post-game (the owner's report: easy to move on without spending SPP): the advancement window has "← Back to players" at the top
  (and the bottom, where "Done" was), and the footer's Finish & save is hidden while it's open, with a note to pick an advancement
  or go back. Finish & save with players who could still take an advancement (`canSpendNow`) first names them in the footer ("can
  still spend SPP ... Unspent SPP wait until after your next match") with "← Back to players", and the button becomes "Finish
  without advancing"; tapping it again finishes. New test: `tools/ui-tests/roster-views.js`.

## v5.94 (29 Nov 2026)
- Jumps in a person's routes (the owner's report: the route went all the way round a fallen player). The Jump / Leap / Pogo button
  only offered the squares one jump from where the player stood, and the route drawn after the first tap was worked out again leg
  by leg by `planRoute`, whose legs never jumped, so it walked round. Now `getValidMoves` plans jumps for people too (the computer
  already did), and `o.jump: 'only'` keeps just the routes with a jump in them (worked out apart from the walking ones, so a safe walk
  round doesn't hide them). Armed, the button offers every square a route with a jump reaches; the shown route (`setPlan` /
  `planRoute`, `movePlan.jump`) keeps its jump, dragged dots included. The button shows whenever such a route exists this action
  (`state.jumpCan`). Without the button, a route only jumps when that is the safest way there (as before for the computer).
  `jumpMoves` is gone. `processNextStep` ignores a step for anyone but the player whose route it is (a jump's landing finishing late).
- The computer's target (the owner's report: the red line wasn't always right, and several players flashed red): the dashed line from
  the acting player to its target is gone (`actorMark`, replays too); the target's ring / base glow flashes more strongly
  (`markGlow`). During the computer's turn the red squares on every player it could block or foul are no longer drawn (only its
  target, `aiMark`). `aiMark` marks only an opponent, only for a block, blitz, foul, stab, chainsaw, vomit, chomp or gaze, none once a
  blitz's block is made, and the one being blocked only while that block is going on (`state.combat` stays set after a block, so the
  previous target could stay marked until the next player was picked).
- Fumblerooski (BB2025: during a Move or Blitz with the ball, the ball may be left in any square the player moves out of, no bounce,
  no Turnover): the button is offered in a Blitz too, and a jump / leap leaves the ball in the take-off square (`fumbleDrop`). Skill
  text updated. New test: `tools/ui-tests/leap-route.js` (jump route, Fumblerooski in a Blitz, the computer's target).

## v5.93 (29 Nov 2026)
- Set-up, the saved formations (`FORMS`, the owner's ask): the tab moves from the middle of the left edge to the top, just under the
  set-up box (`#setup-controls-container`: lined up with its left edge, 6 px below it; placed again every 250 ms, so it follows the box
  in every layout). Opened, it is a row instead of a column: Save, then the five slots, each with a mini pitch of its formation
  (`mini`: our half as it lies on the pitch, line of scrimmage towards the middle, the wide zones dashed, a dot on each saved square;
  an empty slot plain). Phone portrait 345 x 116 px open (119 x 38 rolled up), landscape 290 x 100 (smaller pitches below 520 px
  high). `tools/ui-tests/formation-slots.js` also checks the place under the set-up box and the mini pitch's dots.

## v5.92 (29 Nov 2026)
- Passing (the owner's idea): while picking a pass target (`TARGET_PASS`), `render` shades every square in throwing range from the
  thrower faintly in its range's colour (`getPassRangeInfo`: Quick green, Short yellow, Long orange, Long Bomb red; in a Blizzard only
  Quick and Short), with a thin line in the nearer range's colour where one range meets the next and round the edge of Long Bomb
  range. The team-mates in range keep their stronger squares. Not for hand-offs. Check: `tools/ui-tests/pass-ranges.js`.

## v5.91 (29 Nov 2026)
- Set-up: the saved-formations panel (`FORMS`, `#form-slots`) starts rolled up each time it appears, as a small tab on the left
  ("Formations", with the number of saved slots, and a down arrow). A tap opens it: the heading (Defensive / Offensive formations,
  now on two lines so the panel is narrower), Save and the five slots, sliding open. It rolls back up from the arrow on its heading,
  and on its own once a slot has been used (a set-up saved into it, or the team set up from it); rolling it up mid-save cancels the
  save. On a phone in portrait it takes 109 x 44 px rolled up instead of about 135 x 290 (the owner: it took up a lot of the screen).
  Check: `tools/ui-tests/formation-slots.js` (phone portrait and landscape, desktop).

## v5.90 (29 Nov 2026)
- Brain x, attack: the far-side runner (`fs1` + `fs2`, the owner's idea: drefsante never switches its defence to the less well
  defended side).
  - Why: with our carrier off the middle rows drefsante keeps 1.8 players on the far half of the pitch width (1.1 goal-side of the
    ball); a free player of ours there within 10 squares of scoring is left free 59% of the time; with our carrier 13+ out such a
    player means we score that turn 13% (2% without) - but we had one 0.13 times a game.
  - `fsOn`: our carrier `fsFrom` (11)+ squares from scoring and off the centre row, nobody of ours already there: one player with
    Move `deepMa` (7)+ walks with sure moves across the centre row, `fsRows` (4)+ rows from the carrier, out of every tackle zone,
    nearer scoring than every standing one of theirs within `fsPast` (2) rows, within `fsGo` (10) squares of scoring, and where our
    carrier can get the ball to him next turn (`fsReachC`: a hand-off after a move, or a pass of up to `fsPass` 10 if he can throw).
  - v drefsante: 0.10 a game. Paired k_seq v v5.87 -0.007 +- 0.014 after 1,125 (not worse). Not kept: `fs1` (any runner past
    their players near his row, 0.46 a game: -0.046 +- 0.020, our drives scored 24% v 29% - a player out of the drive for little),
    `fs2` (Catchers only, past everyone within 4 rows: 0.03 a game).

## v5.89 (28 Nov 2026)
- Brain x, defence: the helper Blitz (`hb1`) first, and a little riskier (`hb2`: `hbEarly` 1, `hbTurn` 0.2).
  - Why: v5.88's `hb1` left our marking of drefsante's deep carrier (13+ out) at 45% (44% before). Counters over 125 games: in the
    deep defending turns the Blitz was already gone in 145 of 170 (mostly `ajb1`, a marked player Blitzing himself free, asked
    before it), and no helper was within the 12% Turnover limit in 103.
  - `hbPlan` is now also asked before `csPlan` / `sePlan` / `ajbPlan` (straight after the stand-ups); a 20% Turnover chance is
    allowed (a Blitzer with Block on one die; drefsante Blitzes at 65% safe).
  - v drefsante (300-game study, seeds 760000): its deep carrier marked at its next turn 67% (v5.88 45%, drefsante's of ours 73%);
    helper Blitzes 35% of our deep Blitzes (10%). Paired k_seq v v5.87 -0.002 +- 0.015 after 1,000 (not worse).
  - Found: marked or not, its deep carrier now scores that drive about as often (41% v 44%) and keeps the ball as often (32% v 31%
    lost) - the gap seen before (39% v 44%, 37% v 27%) was mostly which carriers got marked. Marking deep isn't what makes
    drefsante's defence better.

## v5.88 (28 Nov 2026)
- Brain x, defence: Blitz the carrier's helper to mark him (`hb1`, `hbOn` 1).
  - Why: a 300-game study v drefsante (v5.87): when the attacker's next turn starts, drefsante has its carrier marked 72% of the
    time, we 53%; with the carrier 13+ squares out 71% v 44%. Walks next to him are level; the gap is Blitzes and Blocks ending next
    to him (0.45 a turn v 0.16). With our carrier 13+ out drefsante Blitzes one of his helpers 43% of the time and ends next to him
    93% of those; we Blitzed a helper 9%, 54% elsewhere. Its carrier marked 13+ out: it scores that drive 39% (free 44%).
  - `hbPlan`: their carrier standing, `hbFrom` (13)+ squares from scoring, none of ours next to him (`hbMark` 1), no Blitz worth it
    on him (`carrierBlitz`): the best Blitz on a player of theirs next to him, scored as `blitzPlan` (route `hbProb` 75%+, Turnover
    `hbTurn` 0.12 or less) plus `hbW` (3) x the chance our blitzer ends next to the carrier (1 from a square next to him, else the
    chance the target is moved); at least `hbMin` (0.5). Tried with the early Blitz (before `bePlan`). The follow-up always steps
    into the square left when it is next to their carrier.
  - v drefsante: 0.67 a game. Paired k_seq v v5.87 -0.007 +- 0.015 after 750 (not worse).

## v5.87 (28 Nov 2026)
- Brain x, the owner's idea: pass or hand off only to somewhere safer, somewhere we can make safer this turn, or to a player who can score.
  - Why: 500 games v drefsante with every pass / hand-off logged by the plan that made it: the mid-drive switch (`switchPlay`) threw
    0.31 passes a game, 57% completed (its team re-roll credit rated a 55% pass 82%), and only 26% still ours at our next turn; its
    hand-offs (0.65 a game) were caught 89% but still ours 52%. Scoring hand-offs / passes, chains and the long ball were fine.
  - `sw5` 1: the hand-offs are chosen as before, then (`sw4Best`) the receiver's landing - his square, or a sure move after the catch -
    is picked by the chance it's still ours next turn (`spRisk`) and the squares gained (`sw2Sq` 0.06 each), with up to 2 free team-mates
    (`sw4Sup`) stepping with sure moves next to it where they cut that risk most. Played in order: they step in, the hand-off goes at once,
    he walks there. Passes only under the stricter rule: 3+ squares more than the carrier could reach himself (`sw4Gain`), the landing
    as safe as the carrier's own best or a scorer next turn (`sw4ScoreKeep` 0.5), the pass at its own odds (+0.03) at least 65%.
  - v drefsante per game: ~0.97 hand-offs, still ours next turn 63% (was 52%), team-mates stepped in 0.58; passes 0.02 (was 0.31).
    Paired k_seq -0.002 +- 0.018 after 625 (not worse). Not kept: judging every switch on safety alone (`sw2`, -0.040 +- 0.019: twice the
    hand-offs), and the strict rule for hand-offs too (`sw4`, -0.033 +- 0.014: the switches it made kept the ball 75%, but 0.14 a game).

## v5.86 (28 Nov 2026)
- Brain x, the owner's ideas after drefsante's pass then hand-off: the two-throw chain, and the long ball that sets up next turn.
  - `ho3` 1 (`ho3Boost`): a team re-roll still to use counts on the chain's throws and catches (one re-roll rescues the first link that
    fails), and on the single throw it's compared with; on the last turn the middle player may move as far as throwToScore allows.
    Chains before the last turn stay off (`chainBar` unset): tested on, -0.024 +- 0.010 over 1500 (a failed early chain loses the turn's blocks).
  - `lbOn` 1 (`longBall`): not to score this turn but next - a hand-off then pass, or pass then hand-off, leaving the ball with a player
    who walks (sure moves) to a square near enough to score from next turn (his move, or 0.8 with two Rushes) and out of their reach
    (`ho4Spot`: no opponent in reach 1, one 0.6, two 0.3). Opponents count half (`lbScr` 0.5) where a team-mate still to act can walk
    into their way, within 3 of the carrier (`lbScrR`). Played when worth at least 0.4 and 0.1 more than a single throw (`lbBar`, `lbGain`),
    never on the last turn or while stalling. The second link and the walk are then played straight away.
  - `ho4Clr` 1 (`ho4Clear`): before a chain (scoring or long ball), a block or Blitz by a player not in it on an opponent within 2 of
    its squares, when knocking him over raises the chain's value by more than the block risks (`clrGain` 0.05).
  - Deep receivers (thDeep, since v5.14 one, only with the carrier safe, never a Block player): `deepN` 2, `deepSafe` 99, `deepNoBlock` 0.
  - v drefsante per game: ~0.05 long balls, ~0.08 last-turn chains, ~0.02 clearing blocks. Paired k_seq -0.008 +- 0.014 after 1250 (not
    worse). The deep receivers alone: -0.021 +- 0.011 after 1500 (too close, not released on their own).

## v5.85 (28 Nov 2026)
- Brain x, two of the owner's ideas: a Blitz on a player already next to ours, to get ours free.
  - `cbz2` (`cbzOn` 1, `cbzPlan`): our marked carrier, with no 90% dodge to a free square, Blitzes a player next to him from where he
    stands - only on 2 dice of our choosing (`cbzDice` 2), the Turnover chance below his best escape's, the square he'd follow into
    less marked than his own. A 1-die block: a team-mate steps (no dice) next to the target first when that gives the assist for 2
    dice (`cbzAst`). Then he carries on (afterBlitz). v drefsante 0.5 a game, 0.18 assists; paired k_seq +0.013 +- 0.024 after 250
    (not worse). The v5.84 test of any-dice Blitzes (cbz1) was -0.096: a failed Blitz drops the ball among their players.
  - `ajb1` (`ajbOn` 1, `ajbPlan`): a marked player (not the carrier) who'd be needed somewhere - the loose ball (a better pick-up than
    any team-mate's), the gap in their carrier's run or marking him (dp1, plug), our carrier's protection or cage - Blitzes a player
    next to him on 2 dice (Turnover 12% at most), when he's at least 50% to end up out of tackle zones (knocked down: he stands where
    it's freer; pushed: he stays), and goes there with the move left (afterBlitz). Never when their carrier could be Blitzed instead.
    v drefsante ~4.5 a game; paired k_seq +0.001 +- 0.017 after 875 (not worse).
  - followUp: after either Blitz he steps or stays, whichever square is in fewer tackle zones.

## v5.84 (28 Nov 2026)
- Brain x, three fixes from an audit of its decisions (a debug copy logging every move, pass, follow-up and Blitz in mirror matches):
  - `ab1` + `ab2` on (`abOn` 1, `abMove` 1; `afterBlitz`, `abMovePick`): the Blitzer's action used to end at his block (in the game and in
    BotBowl) though 76% had movement left. Now holding the ball he carries it on (`carrierPick`); with it loose and in reach he picks it up if
    no team-mate still to act is likelier (then carries on); otherwise he goes where the team would send him - their ball: dp1, the gap in
    the carrier's run, the screen; ours: bp1, the cage, the formation; else towards the action - sure moves only. The BotBowl bot asks the
    bridge's `afterBlitz` after the block. v drefsante: ~6 such moves and 0.7 pick-ups a game; paired k_seq over 1,500 games +0.018 +- 0.013
    (too close to call a gain, not worse). `carrierBlitz` gives a little extra for movement left after the block (`abLeft`).
  - `pupLeg` 1 (+ `pupMove` 80, `passMove` 80): pick-up-and-pass carries on after the pick-up to the throwing square with the best odds
    (the pass's `leg2`), and a scoring pass may be lined up with one Rush; the last turn keeps its 40% bar. 5 of 14 audited passes had been
    thrown from a longer range band than a sure move allowed. Paired k_seq: not worse (-0.003 over 500).
  - `pkMin` 45: pick-ups (the dodges to the ball counted) only at 45% or better, as before none on the last turn (was 30%; the audit
    found 19-37% attempts). Paired k_seq: not worse (-0.004 over 875).

## v5.83 (27 Nov 2026)
- Brain x: `se1` on, pinned players only (`seOn` 1, `seMark` 0; the owner's idea) - off the sideline. drefsante put ours in the crowd
  0.44 times a game, 90% of them standing on the sideline row when its turn began; one pinned there (a player of theirs straight
  infield) went in 46% of the time (`nn/look/dbg/surfed.py`). `sePlan`, asked early in our turn so the pinned player isn't used for a
  block from there (the turn planner still makes the dodge after the blocks and sure moves): he moves or dodges to a square off the
  edge at `seProbPin` 34% or better (a fall leaves him lying down, safe from the crowd; a push into the crowd weighs 20x a fall). And
  a block's follow-up is taken when it leaves him less exposed than staying (no dice, no action). v drefsante: ours into the crowd
  0.40 a game (0.54 before, same seeds, 72 games); 0.61 dodges and 0.19 follow-ups a game; paired k_seq BETTER after 625 games, +0.043
  +- 0.018 v the v5.82 run (+0.023 +- 0.016 v the average of both v5.82-code runs). The version for every marked player (`seMark`
  0.15) cut crowd pushes as much but dodged 1.6 times a game: no gain.

## v5.82 (27 Nov 2026)
- Brain x: `cs1` on (`csOn` 1; the owner's idea) - into the crowd on purpose. Both engines push into a free square on the pitch if there is
  one (BotBowl then has to use the crowd, the game lets the blocker pick it), so `csPlan` looks for one of their players on an edge of the
  pitch and a square to hit him from, moves free players into the empty push squares first with sure moves (up to `csFill` 2, giving
  assists as they do), then blocks from there or Blitzes to that exact square (not when the Blitz is wanted on their carrier). The pin:
  after a push onto the edge the blocker follows up when that leaves him straight infield of the man (every push square off the pitch
  next turn), the push prefers that square, and a Blitz on a player one in from the edge prefers attacking from straight infield. The
  block value's crowd bonus now counts only when no push square on the pitch is free. v drefsante (BotBowl, Humans): drefsante puts ours
  in the crowd 0.44 times a game, we put its players there 0.07 (0.17 with this, 36 games); paired k_seq over 1,000 games +0.007 +- 0.015
  score share - no gain shown, not worse (NOTES, 27 Nov). Mirror matches: 7 crowd pushes to 1.

## v5.81 (27 Nov 2026)
- New match screen: under Humans, the second menu offers "Default (classic)" next to the default team (`CLASSIC`, key
  `classic:human`): BotBowl's competition Human team (its data/teams/11/human.json) - 2 Blitzers, a Thrower, 2 Catchers and 7 Linemen
  (11 on the pitch, a Lineman on the bench), no Ogre or Halfling, 3 re-rolls, no apothecary, 3 fans, a coach, 2 cheerleaders (TV
  925k). For games against drefsante, which was written for this team: with the BB2025 default (Ogre, Halfling) it played well
  below its BotBowl strength (NOTES, 27 Nov). Blood Bowl only (Sevens keeps its own squads); not in the two-device lobby.

## v5.80 (27 Nov 2026)
- drefsante (`DR` snap): agility is sent on the scale of the older rules its brain plays (AG = 6 - the BB2025 target: 3+ -> 3, 4+ -> 2,
  2+ -> 4). Before, the target number went as it was, so an Ogre (4+) read to it as AG 4, better than a Catcher. Humans' other players
  are 3+ either way, as BotBowl Season 3 sends them. In 24 computer matches v brain x with the BB2025 Human team (Ogre, Halfling):
  drefsante's touchdowns 26-23 (before 23-30; too few matches to call). Armour still goes as the target number (one point high on its
  scale), as BotBowl sends it.

## v5.79 (27 Nov 2026)
- drefsante (Settings -> Computer coach -> drefsante, `tools/drefsante-server.py`): the game now asks it again part-way through a
  player's action, as its own BotBowl bot does (`drMore`, `drOn2`): when its plan stops without ending the action (after a Blitz's
  block, or a pass or hand-off whose catcher it names once the thrower is there), it is asked what that player does next, naming him
  as the active player. A plan that ends the action is no longer followed by the Experimental coach's own carry-on move with the ball
  (`carryOn`), which had moved drefsante's carrier on after nearly every pick-up. Pass and hand-off plans that move first no longer
  hand the action to the Experimental coach. Checked in 12 computer matches v brain x (Humans): no stand-ins (before: 5 in 8), 0-8
  follow-on moves and 0-2 follow-on throws a match from drefsante.

## v5.78 (26 Nov 2026)
- Brain x: the owner's sideline gang-up is on (`gs1`, `gsOn` 1, see `gsPlan`). On our first turn after receiving the kick-off
  (none of theirs over halfway, the ball not theirs and in our half), one of their players standing in a wide zone on their line or
  up to `gsDepth` (4) squares behind it gets a Blitz with 2 dice that we choose from (`gsProb` 90+ to get there, `gsTurn` 0.12 risk at
  most); first, if it takes one, a free player of ours makes a sure move next to him to give the assist (checked with that square
  taken, as the Blitzer's route can't then pass through it). drefsante keeps its wide players in pairs two squares behind its line.
  v drefsante (BotBowl, Humans, k_seq): no gain after 500 games (.373), NOT WORSE after 875 (.381 v .386); blocks on their wide
  players on our receiving turns 0.00 -> 0.19.

## v5.77 (25 Nov 2026)
- Full time: a window over the match summary (`#ms-ask`, opened by `MATCH.open` for a person's match with a match to keep)
  asks "Save this match?" with a name box (the score line to start with) and Save / Not now; Save keeps it for good under that
  name (`REC.save(title)`), Not now leaves it as one of the last three recent matches (or not kept, with that setting off).
- The local AI server's coach: while an answer is on its way the AI loop looks again on the next tick instead of starting its
  pause again (`after`, `DR.busy`), so each of its decisions (pushes, follow-ups, moves, set-ups, kicks) waits one pause, not two.
  Measured at normal speed: its pushes 2.2 s -> 1.2 s, follow-ups 2.0 s -> 1.1 s.
- Brain x, the owner's sideline gang-up (`gs1`, `gsPlan`, switch `gsOn`, OFF - being tested): on our first turn after receiving the
  kick-off, a 2-dice Blitz on one of their players in a wide zone near the line, a free player first stepping next to him for the
  assist if it takes one.
- Tools: `tools/bridge-server.js` writes brain x's counters (`AIX.st`) to the file in `BRIDGE_COUNTS` when it closes.

## v5.76 (25 Nov 2026)
- My matches keeps every finished match automatically (`REC.autoKeep`, at full time, as `auto-<time>` records with `auto: true`,
  shown with a "recent" tag); only the newest three recent ones stay. "📌 Keep" makes one permanent, "✎ Rename" names any saved
  match (`REC.pin`), and "💾 Save this match" on the match summary now turns the match's recent copy permanent instead of saving
  a second copy. Settings > Keep my last matches (On by default, localStorage `bb-autokeep`). Tested in headless Chrome: four
  matches in a row kept the newest three; Save, Keep and Rename as described.

## v5.75 (25 Nov 2026)
- The local AI server's coach (`brain: dref`) only appears in Settings > Computer coach when the server answers (`AIX.drefProbe`,
  a 1.5 s "hello" at start-up and whenever Settings opens). It's only looked for when the game runs locally (the server's own
  page on port 8777, localhost, 127.x, 10.x, 192.168.x) or `bb-dref-url` is set - never from the public site. With the setting
  on drefsante and no server, the Experimental coach plays. Served by the server, the page asks the server it came from
  (`AIX.drefUrl`), so a phone on the same Wi-Fi can play: `tools/drefsante-server.py --host <this PC's address>`.
- In-game "What's new": v5.74's entry describes a local-server AI rather than naming the bot.
- A badge in the bottom-left corner during a match against it (`#dref-badge`, `drPaint`, every AI tick): green and slowly pulsing
  ("drefsante") while its last answer came from the server; amber with the reason when brain x is playing instead - no server
  found at the start, the server not answering, an error, or one of its moves BludBowl couldn't follow; grey "connecting" until
  the first answer. No pulse with reduced motion.

## v5.74 (25 Nov 2026)
- drefsante as a computer coach (`brain: dref`): Settings > Computer coach now cycles Experimental, Classic, drefsante
  (localStorage `bb-brain` 'dref'). drefsante's own Java brain (Frederic Bair's bot, 0.8) runs on the player's computer in
  `tools/drefsante-server.py` (a small local web server, port 8777; needs Java, pyjnius, botbowl for the skill numbers, and
  the drefsante folder with its jar and drefsante_bot.cfg). The page asks it, as drefsante's BotBowl bot does through its Java
  `FFAIProxy`, for each turn's next player action and route, set-ups, the kick, touchbacks, block dice and block re-rolls,
  pushes, follow-ups and other re-rolls (`drChoose`, `drSetup`, `drKick`, `drTouchback`, `drDice`, `drPush`, `drFollow`,
  `drReroll`; the AI's polling loop waits for each answer). BludBowl's rules, dice and screens play everything out; whatever
  drefsante isn't asked (interceptions, skills, apothecary...) and any answer that doesn't fit go to brain x. If the server
  isn't running, the match log says so and brain x plays. The server's address can be changed with localStorage
  `bb-dref-url`. drefsante was written for Humans and the older (LRB6) rules and skills.

## v5.73 (25 Nov 2026)
- Brain x (the experimental AI), the last turns of a half (`lr1`): on the turn before the last, holding the ball 9+ squares out,
  up to two quick receivers step (sure moves) to squares from which they can reach the end zone next turn, whatever threatens the
  carrier; on the last turn, when the carrier can't run or throw it in, a receiver runs into the end zone first and the carrier
  throws to him (`lastRunPlan`). v drefsante: in last turns with the ball too far to walk in it scored 18% (was 12%); over 750
  games score share .385 against v5.70's .386 (not worse).

## v5.72 (23 Nov 2026)
- The computer's block: its animated block dice land in 55% of the roll length (at least 0.45 s; 0.55 s at the default 1.0 s),
  and it picks its die sooner (a 0.45 s pause then 0.8 s with the die highlighted, was 0.9 s + 1.3 s; its block re-roll after
  0.7 s, was 1.1 s). The same quicker pick when the computer chooses the die on your block. About 1.8 s from roll to pick, was ~3.2 s.
- Armour and injury dice (the strip at the top) are now off by default: they could show after the player had already left the
  pitch. New Settings row "Armour and injury dice" (localStorage `bb-dice-anim-arm`) to switch them back on; "Animate other
  rolls" now covers only the roll-window dice.

## v5.71 (23 Nov 2026)
- New dice sounds: sound G ("Matched to your clip") from `tools/dice-prototype/sounds.html`, built from the owner's recording and
  ported with its numbers (bright clicks ringing at ~3.3 and ~4.5 kHz, a ~1 kHz body and a gritty "crunch" on table hits; the
  recorded landing pattern; the shake at ~15 contacts a second). It replaces the old clack and rattle and goes through the game's
  own sound chain (master volume, mute; the 13 kHz filter leaves it alone).
- In step with the animated dice, scheduled on the audio clock from the animation's start (so a slow phone doesn't drift):
  tumbling dice waiting for Roll rattle quietly (stopped at once on Roll, a tap, a closed window or a hidden tab); silence in the
  air; each die's first hit on the frame it touches down and the recording's strong second hit on its hop's landing, scaled with
  the roll length (0.5-2.0 s); the quiet tail of small tumbles runs on ~0.4 s after they settle. Dice landing together share the
  pattern out. A tap that skips the roll cuts the sound to one hit. Re-rolls sound for the re-rolled dice only. Dodge, Rush,
  armour and injury dice get a short rattle in their brief tumble, then the landing.
- Dice animation off: the recorded landing (one die, as recorded) when the result comes up, in place of the old rattle.
- No dice sound in `?simtest`, sped-up matches or replays. New check: `tools/ui-tests/dice-sound.js`.

## v5.70 (23 Nov 2026)
- Experimental computer coach (brain x), receiving a kick-off: its best ball handler (Pass, then Sure Hands) is set up 6 squares
  from its end line in the middle row - the square nearest, on average, to where the opponents' kicks come to rest (within 6 squares
  96% of the time) - swapping off the line of scrimmage, where the set-up had been putting him. And on that first turn it no longer
  picks up and throws in one action (38% of those turns had ended in a Turnover); it can still pass later. Against drefsante the
  Thrower now makes most pick-ups (140 of 164 in a 120-game study, Catchers before), the ball is still ours after the first turn 81% of
  the time (77%), and over 1,125 games it was level with v5.50 (.393 v .396), so it went in as not worse.

## v5.69 (23 Nov 2026)
- **Stadium & dugouts is now on by default** (no longer a test): every match shows its pitch's stadium, crowd and the two dugouts.
  Settings > "Stadium & dugouts" switches it off (remembered in this browser); `?stadium=<pitch>` still picks a pitch for a visit.
- The last four pitches, so every pitch has its own stadium:
  - **Fjord** (Norse): timber terraces under snow, carved knotwork boards, snowy pines and drifts among the crowd, braziers, hide
    awnings, a snowy strip, a red line; a ring of turf-roofed longhouses round the top and a longhouse with dragon gables behind
    each end.
  - **Moot** (Halflings): a flowering hedge, painted homely signs (SECOND BREAKFAST, ELEVENSES...), picnic tables of pies and ham,
    bunting, a great stew pot behind each end; grassy banks round the top dug with round doors and smoking chimneys, windmills.
  - **Khemri** (Tomb Kings): sandstone with blue-and-gold friezes, hieroglyph tablets, obelisks and toppled statues, sand drifts,
    tomb-green braziers, a pyramid behind each end; a colonnade with lotus capitals round the top.
  - **Chaos Wastes**: hardly a stadium - a thin scattering of fans on scorched, cracked ground among jagged rocks, twisted spires
    and warp-lit fissures, a broken ring of runed standing stones, the eight-pointed star on a crag behind each end, spiked iron
    boards, no terraces and no roof.

## v5.68 (23 Nov 2026)
- Stadium & dugouts (test, still off by default: Settings or `?stadium=<pitch>`), eleven more themed stadiums:
  - **Graveyard** (Undead etc.): crumbling stone, wrought-iron fence, epitaph boards, gravestones and dead trees among the crowd,
    crypts, green lanterns, crows and mist, tattered-shroud awnings, a gothic slate roof with spires.
  - **Brimstone** (Khorne etc.): basalt with lava in the cracks, black iron and brass boards in blood red, riveted brass awnings,
    basalt crags with skull pyramids and braziers, lava pools, embers.
  - **Woodland** (Wood Elves, Gnomes): a glade with a hedge, carved wooden boards, leafy awnings, oaks (a few turning) with
    treehouses, gnome toadstool houses, lanterns, sunbeams.
  - **Warpstone** (Skaven): a ramshackle under-city, glowing warpstone, a holed plank roof leaking warp light, crooked bell towers,
    the Horned Rat's sigil.
  - **Black Ark** (Dark Elves): now a ship - prow and stern at the ends with the sea round them, decks with bolt throwers, masts
    with furled sails and crow's nests, rigging over the crowd, blade-point silk awnings.
  - **Dwarfhold**: after its close-up - a great hall with carved gold-banded pillars, red banners with gold hammers, the rune gate
    at each end, ale stalls, stone kings resting on hammers, banner awnings.
  - **Wastes** (Ogres): an ogre camp - palisades of sharpened logs (double round the top, stockades through the stands), hide
    tents, cookfires, eastern banners, the Great Maw, hide awnings.
  - **Plague** (Nurgle): a rotting swamp - stagnant ponds (cleared out of the crowd) with scum, lily pads, reeds and drowned trees,
    sickly toadstools, flies and fog, a mossy rotten roof; rounded corners on the roof and the pitch strip.
  - **Bretonnia**: a castle on tourney day - heraldic boards, striped pavilions, tilt barriers, fleur-de-lis shields, bunting,
    blue-roofed turrets and the royal box.
  - **Ziggurat** (Chaos Dwarfs): blue glaze and gold, lava, furnace chimneys, winged bulls of Hashut, stepped tiers with fires.
  - **Altdorf** (Humans, Imperial): the city stadium - black-and-gold boards, food carts, Empire comet crests, a red-tiled roof
    with timber-framed houses, Temple of Sigmar spires, griffon banners.
- The crowd scene is about 3 seconds all in: five to seven fans and their rubbish, then one last fan runs in and jumps on the
  player (like a foul) as the rest leave, then the medics (who take ~2.5 s for an ordinary KO or casualty).
- The red injury notice (CASUALTY, KNOCKED OUT...) now waits until the armour/injury dice have been shown, instead of covering them.
- No armour/injury dice strip during the computer's turn (play had moved on before it landed).
- Reposition opposition: the picked computer player gets the yellow ring and a pulsing base glow until placed.

## v5.67 (22 Nov 2026)
- Stadium & dugouts (test, still off by default: Settings or `?stadium`), three more pitches with their own stadiums:
  - **Worn** (muddy grass, most teams' ground, `?stadium=worn`): a rustic home ground - weathered timber terraces, hand-painted
    plank boards, timber dugouts on packed earth with canvas awnings, a roof of mossy wooden shakes with timber lookouts, hay bales
    and ale barrels by the corners, a mud-patched strip.
  - **Flagstone** (goblins and snotlings, `?stadium=flagstone`): a run-down lair underground - rough black rock terraces lit by
    torches and glowing mushrooms, cracked flagstones with dark puddles, rotten lashed-plank boards with daubed letters and the odd
    skull, cracked stone dugouts with ragged awnings, a cave ceiling with stalactites and roots, giant spotted toadstools, squig
    cages, and a gloomy tint over the pitch.
  - **Jungle** (Lustria, `?stadium=jungle`): sandstone terraces and boards carved with glyph borders, mossy paving, dugouts of packed
    earth with fallen leaves and reed mats under palm-thatch awnings, the jungle canopy closing over the top rows with stepped
    temples and palms, Aztec-style glyph blocks (frets, spirals, sun discs, serpents, masks) around the ground and among the crowd,
    bushes, ferns, flowers and vines among the fans, and a little mist.
  - The medics take about 2.5 seconds to stretcher a player off (the player's fade is stretched to match; play still never waits).
  - Zoomed in, the view can go further left and right, to the towers and temples behind the end zones.
- New secret option, **Reposition opposition**: in your turn in an exhibition against the computer, a Reposition button lets you
  move one of the computer's players to any empty square, taking the ball with them if they have it (handy for trying out the
  crowd scene: put one on the touchline and push them off).

## v5.66 (22 Nov 2026)
- Stadium & dugouts (test, still off by default: Settings or `?stadium`), the owner's second round:
  - Each pitch's own stadium, after the block and pass close-ups' backdrops. **High Elf** (`?stadium=elven`): pale marble
    terraces, white-marble boards with gold trim and serif lettering, marble dugouts with silk awnings cut in pennant points,
    slender blue-roofed towers and reflecting pools, an emerald strip and a pale gold line. **Orc** (`?stadium=shanty`): plank
    terraces, rusty corrugated-iron boards with crude painted slogans (WAAAGH!, ZOG OFF, TEEF 4 SALE...), plank-and-iron dugouts
    on mud, scrap watchtowers, skull totems, smoke, and Gork and Mork's stone heads behind the end zones, on a trampled mud strip.
    Other pitches keep today's look.
  - A roof round the outside of the stands, over the top rows, with dark ground beyond it, so zoomed right out the stadium has an
    edge: slate shingles on timber with stone turrets and flags (grass), white silk with gold trim and towers (High Elf), patched
    corrugated iron of uneven sheets with gaps, watchtowers and skulls on spikes (Orc).
  - A player pushed into the crowd is set on by a few of the other side's fans, running out of the stands and laying into them
    in a cloud of dust while bottles, bones and tomatoes fly in. Then two medics - the team's own race, their lineman sprite in
    white with a red cross - run out of the dugout with a stretcher and carry the player to the right bay. The medics come for any
    player knocked out or hurt. About 2 seconds, the game's own fade time, so play never waits; on the game clock, so it keeps pace
    when play is sped up.
  - Zoomed in, the view can move as far left and right as up and down.

## v5.65 (22 Nov 2026)
- Stadium & dugouts (test, still off by default: Settings or `?stadium`), the owner's first round of changes:
  - The crowd: fans placed loosely, not in a grid, of varied sizes; mostly in the two teams' colours (lighter and darker shades,
    second colours, stripes, scarves, flags) with some in ordinary clothes. Each fan has their race's look - green orcs with tusks,
    goblins with big ears, hooded night goblins, elves, dark elves, bearded dwarfs, chaos dwarfs in tall hats, skull-faced undead,
    mummies, skaven, crested lizardmen, horned Norse, halflings, gnomes in pointy hats, ogres and more - mostly the two teams'
    races (each side's own at its end). Patches of the crowd bob up and down a pixel or two at their own pace, faster on a team's
    side when it scores or hurts an opponent.
  - No more empty corners, and zoomed right out the crowd carries on (fading into the dark) instead of stopping at a black edge.
  - Both dugouts are centred on the halfway line, one on each touchline. Their three bays (Reserves, Knocked Out, Casualties) are
    equal thirds, so a bloody match has room: seven players fit in one bay. The team-name banner and bay labels are bigger. Players
    lying down (knocked out, hurt) have wider spaces.
  - A wider strip of grass round the pitch before the boards and dugouts, with a white line round the pitch itself.
  - The weather covers the whole stadium: rain, snow, blood rain and the like fall over the stands, and snow drifts, puddles and wet
    grass reach the boards (one layer over the pitch and strip, so no line at the pitch's edge).
  - The view stays near the pitch: zoomed in, it can go as far as the dugouts and a little past the end zones; zoomed out, the
    pitch and dugouts always stay on screen.

## v5.64 (22 Nov 2026)
- Test (off by default): **Stadium & dugouts**. Settings > "Stadium & dugouts (test)", or `?stadium` in the address. The black
  space round the pitch becomes a stadium, drawn by the game itself like the pitch: an apron of grass with advertising boards, then
  stands with a crowd, fans mostly in the home side's colours at its end and the away side's at theirs, fading into the dark higher up.
  Each team has a dugout along the touchline beside its own half (Team 1 along the bottom, Team 2 along the top), with a striped
  awning in its colours and its name on a banner, a bench, and three bays: Reserves, Knocked Out and Casualties. The players there are
  their own small figures with their shirt numbers: the knocked out lie down with 💤, casualties with 🩹 Badly Hurt, ✚ Seriously
  Hurt / Serious or Lasting Injury, 💀 Dead, and 🟥 for a sending-off. They update as it happens (a player arrives once they've
  faded off the pitch), come back to Reserves when they recover from a KO, and tapping one shows them in the Unit Panel. The crowd
  on a team's side cheers (a light wave) when it scores or hurts an opponent.
  The pitch keeps its size: the stadium is part of the surroundings, so drag or zoom out to see the dugouts (phone portrait shows
  them above and below the pitch anyway). Classic grass pitch only for now: turning it on sets Pitch to Grass; leagues and
  tournaments play at the home team's ground, so it shows there only on grass. The other pitches will get their own stands later.
  The stands and dugouts are painted once and kept; nothing is drawn in fast test runs. The Rosters window is unchanged.

## v5.63 (22 Nov 2026)
- Fixed: animated block dice on your block when the computer gets to choose the die (it is stronger): tapping the tumbling dice
  did nothing, so you couldn't roll. The guard that stops you pressing the computer's controls counted the whole dice box as the
  chooser's. While the dice wait to be rolled or are in the air, the box now belongs to the side rolling them; once they land, picking
  a die is the chooser's again (the computer then picks as usual). Check added to `tools/ui-tests/dice.js` (fails on v5.62).

## v5.62 (22 Nov 2026)
- The acting-player marker (the computer's turns and the replays): the big pulsing ring around the player is gone. Instead the ground
  under their base lights up yellow, flaring brightly the moment they're picked and then pulsing for as long as they act, with the
  base's rim glowing too; the pointer above them stays. A block, Blitz, foul or hand-off target gets the same on its base in red, with
  the dashed line to it. (Teams drawn as plain discs instead of sprites keep the rings.)

## v5.61 (22 Nov 2026)
- The computer's turns are easier to follow: the player it is moving gets the same marker as in the replays (a pulsing yellow ring and
  a bobbing pointer above), and once it has a target - the player it is going to block, Blitz, foul or hand off to - that player gets a
  pulsing red ring with a dashed line to it. It shows from the moment the computer picks the player until their action is over (the
  usual yellow hoop stays too). Not drawn at MAX speed. The drawing is shared with the replay viewer (`actorMark`); the computer's
  current plan comes from `AI.focus()`.

## v5.60 (22 Nov 2026)
- Fixed: after the computer's turn with Speed up on, the "TEAM'S TURN" banner for your turn vanished after about half a second.
  The game's timers run at the speed in force when they are set, and the clock only dropped back from 4x to normal on the next
  frame, after the banner had set its 1.9 s timer - so it lasted a quarter of that. After a turnover the "Turnover" announcement
  came first, by which time the speed was back to normal, which is why those banners looked fine. The speed for the new turn is now
  set before the banner (`SIMSPEED.sync`). Check: `node tools/ui-tests/turn-banner.js` (477 ms before, 1,935 ms after).

## v5.59 (22 Nov 2026)
- Animated block dice: no shift as the landed dice turn into the dice to pick. The rolling dice were laid out across the dice box's
  full width including its padding, so they sat a few pixels off the picking dice, and were a little smaller (56 v 62 px). Now they
  use the box's inner width and the same size and spacing, and team-colour picking dice have the same light-to-dark shading as the
  rolling dice's faces. The browser check compares the two sets' centres and sizes (equal to the pixel).

## v5.58 (22 Nov 2026)
- Animated dice: the windows no longer change size as the dice roll.
  - Block window: the tumbling dice take exactly the room of the dice to pick; the "Tap the dice to roll" line is the window's own
    "Tap a die to select" line with other words (hidden, room kept, while the dice are in the air); the re-roll button's room is kept
    (unseen) while the dice wait and roll when a team re-roll is there to use.
  - Roll window: the line under the die has a fixed height, whether it holds the hint, nothing or the result.
  - Re-roll window: the failed die now lies in the window from the moment it opens, then jumps if you re-roll (before, the die
    area appeared only after "Use Reroll", making the window grow).
  Measured in the browser check: each window the same height through every step.

## v5.57 (22 Nov 2026)
- Animated dice: the dice are the button. The block window no longer has a Roll button: "Tap the dice to roll" sits under the
  tumbling dice. The roll window (Dodge, Rush, pick-up and the rest) hides its Roll Dice button the same way ("Tap the die to roll");
  Cancel stays where the roll can be called off. Enter or Space on the dice also rolls (keyboard). With the animation off both windows
  are as before. Checked the other dice windows: the team re-roll window's two buttons are choices (use the re-roll or accept the
  failure), so they stay; the armour / injury strip never had a button.

## v5.56 (22 Nov 2026)
- The match's top bar loses its sound, music and text-size buttons: all three are in the ⚙ Settings sheet (v5.55). The top bar keeps
  Rosters, ⚙, Help, Save & exit, Fullscreen, the speed buttons and End Turn. (The buttons stay in the page, unseen, as the sheet's
  switches work through them.)

## v5.55 (22 Nov 2026)
- In-match Settings: a ⚙ button in the top bar opens a Settings sheet over the match with the settings that can safely change during
  a match - Sound effects, Music, Text size, Moving, Animations, Animate block dice, Animate other rolls, Roll length, Dice in team
  colours, Replays, Kick-off replays and Weather effects. They are the title screen's own Settings rows, moved into the sheet while it is
  open and put back after, so both places always agree. Done, a tap outside or Escape closes it. The pitch, the computer coach, HD sprites
  and backups stay on the title screen (they only take effect at the start of a match, or aren't for mid-match). On very narrow phones
  (under 390 px) the top bar's music button makes way for the ⚙ (Music is in the sheet).
- Animated block dice now include the computer's blocks: with Animate block dice on, its dice are rolled straight away (no Roll button),
  jump and land with the same animation and Roll length as yours, and only then does it pick (its usual highlight). If it uses Brawler,
  Pro, Savage Blow or Veteran straight after rolling, the dice carry on in the air to the new result. Off, or in test runs, sped-up
  computer turns, replays and two-device play: instant, as before.

## v5.54 (22 Nov 2026)
- Animated dice: the result ("Rolled 4, needed 3+ ✓") now stays in the roll or re-roll window for 2.2 seconds after the die lands
  (it was under half a second), and the armour / injury strip at the top for 2.2 seconds too (was 1.3). A tap anywhere puts a result
  away at once. In a roll window that tap does nothing else (it can't land on the pitch underneath); the armour / injury strip
  holds nothing up, so a tap there still counts as well as closing it.

## v5.53 (22 Nov 2026)
- Animated dice, the roll window (Dodge, Rush, pick-up, catch, pass and the rest): with Animate other rolls on, the die tumbles in
  the window from the moment it opens; pressing Roll Dice (or tapping the die) rolls, and that same die jumps and lands on the result
  in place. Before, it only appeared after the press. Cancel clears it; off is unchanged.
- Fixed: the referee jump-scare after a foul send-off timed itself with the game clock but drew with real time. After any sped-up
  spell (Speed up on the computer's turns, or a fast computer-v-computer stretch) the game clock runs ahead, so the referee stayed
  invisible until the difference had passed and then appeared out of nowhere, e.g. in the middle of a later pass. It now uses real time
  throughout, so he shows at the send-off and is gone 2 seconds later.

## v5.52 (22 Nov 2026)
- Animated dice, the armour and injury strip at the top of the screen: while the dice are in the air it says just "Armour roll…" or
  "Injury roll…"; the result (e.g. "Armour 9 v AV 9+: broken") appears once they have landed, and stays a little longer (1.3 s) before
  the strip fades. It now sits just below the top bar instead of over its buttons on a phone.

## v5.51 (22 Nov 2026)
- Animated dice, as agreed in the prototype (`tools/dice-prototype/`). New settings: Animate block dice, Animate other rolls, Roll
  length (0.5-2.0 s, default 1.0 s) and Dice in team colours. The two animation settings start off on a device that asks for reduced
  motion. The game still makes every roll with its own code; the animation only shows the result.
- Block dice (animation on, your own block): the dice tumble in the block window with a Roll button under them (tapping the dice
  rolls too). On the press the roll is made, then the dice jump up still spinning, land with a little hop and become the usual dice to
  pick. A team re-roll, Brawler, Pro, Savage Blow or Veteran replays the jump for the dice that changed. Tapping during the roll skips
  to the end. Off: rolled as the window opens and shown face on, as before. The computer's blocks are always instant.
- Other rolls (animation on, your own roll): after you press Roll Dice in the roll window (Dodge, Rush, pick-up, catch, pass and the
  rest), the window stays open while the die settles, with "Rolled 4, needed 3+" under it. A skill re-roll shows the first die, then the
  re-roll jumping again. A team re-roll settles in the re-roll window. Armour and injury dice show for a moment at the top of the screen
  without holding the game up. No new button presses: the roll window already waited for one.
- Dice in team colours: the rolling team's dice use its main colour, with pips and block symbols in its second colour (the skulls'
  eyes and POW cut out in the die colour). If the two are too alike to read (contrast under 3:1), the symbol colour is made darker or
  lighter until it reads. Team Builder: two dice colour swatches (using the colour picker) with a preview die and a "Use team colours"
  button. Dice still on the team colours follow a change of team colours. Saved with the team (`dice`) and carried into matches,
  leagues, tournaments, export/import and two-device play.
- Landing clacks use the game's Sound effects setting. Nothing waits in `?simtest`, in AI-only matches above normal speed, in replays
  or in two-device play (there the dice show at once, as before; the host draws them in the roller's colours, so the other device
  sees those too).

## v5.50 (22 Nov 2026)
- Experimental computer coach (brain x), its ball carrier: where he stops, and the sure moves of team-mates guarding him, are now judged
  by the chance he's knocked over (or pushed off the pitch, or stripped) in the opponents' next turn - each opponent's best route to a
  square next to him (dodges and Rushes in the odds), the dice he'd get there (his helpers next to the carrier, and those who could step in
  first, against the carrier's own helpers next to that square), the skills on both sides, one Blitz and then plain blocks. Before, it
  only counted who could reach him, so a 2-dice Blitz and one on the dice against counted the same. Weighted twice as much as before
  against ground gained. Against drefsante (1,000 games) it was level with v5.49 (.390 v .396), so it went in as not worse; in a 120-game
  study our carrier kept the ball through their turn 70% of the time (v5.49 68%) and our receiving drives scored 32% (24%).

## v5.49 (22 Nov 2026)
- Experimental computer coach (brain x), kick-off: it works out, for every square of the opponents' half, the chance the kick goes out
  for a touchback (the ball deviates one to six squares in any of eight directions, then bounces once) and how near their players it
  comes to rest, and kicks to the best one - in practice the middle of their half. Against drefsante our kicks went out for a
  touchback 21% of the time (it then scored 46% of those drives); now 8%, and it scores on 40% of its receiving drives, not 45%.
- Receiving, after the kicking team has set up: it puts its best hitter on the line of scrimmage next to the weakest player on theirs
  (drefsante kicks with a Catcher there): with an assist, a Blitzer's Block and Tackle knock a Catcher with Dodge down on two dice 75%
  of the time, a Lineman's 31%, and it leaves our Blitz free for someone else.
- 1,000 games v drefsante: won 265, drew 266, lost 469, touchdowns 954-1330 (.398), against v5.48's .396 over 3,000 - level.

## v5.48 (21 Nov 2026)
- Experimental computer coach (brain x): defending, its screen, second line, deep player and safeties stand two squares nearer the
  opposing ball carrier (the screen still at least a square behind him). Against drefsante it kept more players three or more squares
  behind the ball than drefsante does (3.05 to its 2.40); now 2.49. 1,000 games v drefsante: won 274, drew 249, lost 477, touchdowns
  971-1336 (.399), against v5.47's .392 over 3,000 games - level. Also in, switched off: an influence map (which side can get to each
  square first), tried as a guide for where players stand - chasing open space lost.

## v5.47 (20 Nov 2026)
- Experimental computer coach (brain x): a ball carrier who starts the turn marked can now block one of his markers himself, when that is
  safer than dodging away or staying put (if he falls the ball is gone; if the marker goes down or is pushed off, one marker fewer).
  drefsante's carrier does this 13% of the time and keeps the ball 75%. In a 300-game study the marked carrier kept the ball (or scored) by
  our next turn 56% of the time, up from 49%. 1,000 games v drefsante: won 258, drew 250, lost 492, touchdowns 929-1321, against v5.46's
  270-244-486, 930-1306 - level. A check on fresh seeds found today's changes together level with v5.42's AI (v5.46 .412, v5.42 .405 over
  1,000 games), not the slow slide the same-seed runs had suggested.

## v5.46 (20 Nov 2026)
- Experimental computer coach (brain x): when its ball carrier starts the turn marked, it now weighs each dodge away (with a team re-roll
  counted) against the real risk of staying marked. Before, the rule that picks where the carrier finishes only looked at moves with no
  dice, and from a marked square every move is a dodge, so the carrier often stayed put: 23% of those turns (drefsante 11%), though a 4+
  dodge was nearly always there. Now 17%, with more hand-offs. 1,000 games v drefsante: won 270, drew 244, lost 486, touchdowns 930-1306,
  against v5.45's 261-268-471, 911-1308 - level.

## v5.45 (20 Nov 2026)
- Experimental computer coach (brain x): with the ball loose in its half, it only sends players to cover the ball when one of yours could
  actually get to it that turn without a dodge. After a kick-off it used to pull four or five players back from the line towards the ball
  with nobody near it, leaving room to run into. Receiving turns: players going back 3+ squares 2.1 -> 1.8 a turn (drefsante 1.9), ground
  given up 12.7 -> 11.0 squares, the ball still picked up as often. 1,000 games v drefsante: won 261, drew 268, lost 471, touchdowns 911-1308,
  against v5.44's 271-263-466, 907-1264 - level. Also tried and dropped: keeping the carrier from finishing a run alone where two or more
  opponents can reach him (he held back too much; 750 games: .374 against .409).

## v5.44 (20 Nov 2026)
- Experimental computer coach (brain x, the default since v5.43): the Blitz comes earlier in the turn, while team-mates can still give
  assists, and only at players worth it - the ball carrier, a player who could score or reach its own carrier, one in its carrier's way, or a
  positional player - and only on 2 dice it chooses (bt1 with be1). drefsante Blitzes in 85% of its turns, mostly as its 3rd-5th action; the
  computer coach used to Blitz in 61%, and in a quarter of its turns skipped the Blitz with no good dice left by then. 1,000 games v drefsante
  (Humans v Humans): won 271, drew 263, lost 466, touchdowns 907-1264, against v5.42's 275-268-457, 977-1318 - level, kept as the owner's
  idea of how to Blitz. Classic is unchanged.

## v5.43 (20 Nov 2026)
- The computer coach you play against is now brain x, the experimental AI worked on against drefsante (BotBowl's strongest scripted bot):
  it protects its ball carrier, covers loose balls, lines up finishers, marks your scorers and hits your carrier with assists first. A new
  setting, Settings → Computer coach, switches between Experimental (the default) and Classic (the AI as it was in v5.42). It has been tuned
  on Humans v Humans only so far. Test runs (the BotBowl bridge, tools/ai-match.js, headless runs) still get Classic unless they ask for
  brain x, so earlier comparisons still hold.

## v5.42 (20 Nov 2026)
- No change to the game's normal computer coach. Brain x now switches on cb1 (`cbN` 4): with the ball loose in our half, up to four of its
  sure moves (no dice) go first to where they most cut the other side's chances - fewer of theirs able to reach the ball without a dodge, more
  of ours next to it. It was tried before v5.41 and left off, but those tests had the BotBowl bridge bug. On the fixed bridge, 1,000 games v
  drefsante (Humans v Humans): won 275, drew 268, lost 457, touchdowns 977-1318, against 269-250-481, 951-1363 without it. A little better
  (within luck), kept because it is how strong coaches play. lb1 (the plan with the ball on the ground) alone: 284-244-472, 979-1300; both
  together: 279-238-483, 906-1269 - so lb1 stays off.
- Testing tools: the BotBowl bridge numbers each question, uses a clean UTF-8 pipe, and asks again on a fresh Node if an answer goes missing
  or can't be read (one unanswered question had hung a test run for hours).

## v5.41 (20 Nov 2026)
- No change to how the game plays. A fix to the bridge that plays the computer coach in BotBowl (`AI.bridge`, `tools/botbowl/bludbowl_bot.py`),
  where every test against drefsante runs: a player who picked the ball up on the move stopped on the ball's square, where in the game he carries
  on (`runPlan`). The bridge's new `carry()` gives the rest of his move (the game's `carryOn`, shared with `runPlan`), and a pick-up made on the
  way to a hand-off or pass now carries on to where the throw is made from (`leg2`), as in the game. Brain x v drefsante, 1,000 games: won 269,
  drew 250, lost 481, touchdowns 951-1363, where the old bridge gave 226-277-497, 817-1357 - the earlier drefsante results undersold the AI.

## v5.40 (19 Nov 2026)
- No change to the game's normal computer coach. Brain x's ball carrier now keeps off the sideline (`bpEdge` 0.15): the rule that picks where he
  stops for safety counted how many opponents could reach him and ignored the sideline, where fewer can, so it liked it - though there a push alone
  puts the ball in the crowd. Our carrier started drefsante's turn on the sideline 0.96 times a game (drefsante's 0.37). 1,000 games v drefsante,
  against v5.39: won 226, drew 277, lost 497, touchdowns 817-1357 (v5.39: 229-261-510, 807-1348); on fresh seeds 216-256-528, 790-1388 (229-241-530,
  798-1365). Level, kept because it is how strong coaches play.

## v5.39 (19 Nov 2026)
- Roster PDF easier to read in print (the owner: "quite small yet there's quite a bit of space on the page"). The player rows now use the
  largest type size that gets the roster page onto one page (11pt down to 7pt in half-points; it was always 8pt): a full 16-player league
  team with gained skills gets 9.5pt, a new or small team 11pt, and a small team's rows are spread out to fill the page. The header boxes,
  keywords, legend and ruleset check grow with it. Long skill lists wrap within their row; a long player name is set a little smaller
  before it wraps.
- Bold for scanning: shirt numbers, player names, all five characteristics, column headings, box titles and every value in the
  Sideline and Summary boxes (team value, treasury, re-rolls...). Skills stay regular weight: starting skills plain, gained or picked
  skills in blue italics (Elite Skills under a limit in orange bold italics). Changed characteristics are now underlined as well as
  coloured (green improved, red injured), so they still show when printed in black and white.
- Paper: Letter for coaches whose browser language is set for the US, Canada or Mexico, A4 for everyone else; the layout
  fits either.
- Fixed: the team colour swatch no longer overlaps a long race name (the name shrinks to fit), the team name box takes up to three
  lines, box titles shrink to fit narrow boxes, and the skills page leaves a gap after each skill's name.
- Check: `node tools/ui-tests/roster-pdf.js` now also builds a 16-player league team with long skill lists and a worst-case 16-row
  tournament team (Big Guys, a two-player Star, a failing ruleset check) on A4 and Letter and checks each roster fits one page.
  Before/after pictures: `tools/ui-tests/roster-pdf-images/`.

## v5.38 (19 Nov 2026)
- No change to the game's normal computer coach. Brain x's ball carrier now values ground gained more against safety (`bpProg` 0.1, was 0.025).
  A 300-game study against drefsante found our carrier, 13-18 squares from scoring, gaining nothing in 51% of our turns (drefsante's carrier: 28%),
  so he stayed in our half, where drefsante knocks him over. 1,000 games v drefsante, against v5.37: won 229, drew 261, lost 510, touchdowns 807-1348
  (v5.37: 210-269-521, 790-1362); on fresh seeds 229-241-530, 798-1365 (v5.37: 204-249-547, 748-1425).
- Tried and not kept: 0.06 and 0.15 instead of 0.1, and letting the carrier give up at most one square for safety instead of four. None did better.

## v5.37 (19 Nov 2026)
- No change to the game's normal computer coach. How drefsante scores against brain x, studied (300 games, every touchdown traced back to the kick-off:
  `nn/look/dbg/score_paths.py`, `carrier_half.py`, `carrier_dice.py`, `carrier_hits.py`): 63% of its touchdowns come right after it takes the ball off us,
  and 80% of the touchdown gap is spells starting within 12 squares of scoring (it gets 1.52 a game, we 0.58), got by knocking our carrier over in our half.
  Both sides leave their carrier about as exposed, but its hit on our carrier is better: it brings helpers in first and hits on 2 dice; we hit its carrier
  less often, after five other moves.
- `ca1` (`caPlan`; `caAt`, `caGain`, `caN`), ON in brain x: before the hit on their carrier, free players make sure moves into squares next to him where
  they count as assists, each when it raises the chance he goes down by `caGain` or more (up to `caN` a turn), and then the Blitz on him comes at once.
  1,000 games v drefsante, against brain x before (won 207, drew 245, lost 548, touchdowns 697-1337): won 210, drew 269, lost 521, touchdowns 790-1362
  (with the Blitz kept after the screen, `caAt` 2: 203-267-530, 706-1332; with stricter assists: 207-251-542, 777-1377). With a 1-die hit open on their
  carrier in their half we now hit him 55% of those turns (47% before), on 2+ dice 76% (55%), after 1.7 moves (5.3).
- Tried and dropped: handing the ball from a Catcher to a stronger team-mate in our own half. Human Catchers are ST3 in the BB2025 rules, so it fixed nothing.

## v5.36 (19 Nov 2026)
- The roster PDF lists players in roster order again (as arranged in the Team Builder), not by shirt number; each row still shows the
  player's shirt number. (The owner's call.)

## v5.35 (19 Nov 2026)
- **Shirt numbers.** In the Team Builder's roster, tap a player's number to choose his own, from 1 to 99 (for example to match the numbers
  on your miniatures). Gaps are fine. Two players can't share a number: the game says whose it is and offers to swap them. Once a team
  uses its own numbers, everyone's number is fixed where it is (so setting one doesn't move the others), numbers stay with the player when
  the roster is reordered, a new hire (or a Journeyman kept on) gets the lowest number free, and a released or dead player's number is
  free again. "Number all by order" in the number box forgets them all. Teams that never set numbers look exactly as before (1, 2, 3...
  by roster order).
- The numbers go everywhere a number is shown: the match (player panel, roster, match log, notices), the team and league roster tables,
  the roster PDF (now listed by shirt number, which is the same as roster order for a team that hasn't chosen numbers), the saved replay
  file (FUMBBL's `playerNr`) and so the replay viewer. They're saved with the team and survive export / import, leagues, tournaments and
  two-device play; older saved data without numbers still works (a repeated number in a file is fixed on loading).
- In a match, a player's number was the game's internal id, so the away team was numbered from 12 (or 8 in Sevens) upwards. Now each
  team is numbered from 1: its own numbers, else by roster order; Star Players, Mercenaries, Journeymen and players who join during the
  match take the lowest numbers free.
- New check: `node tools/ui-tests/shirt-numbers.js`.

## v5.34 (19 Nov 2026)
- No change to play. Brain x's block targets and order, studied again against drefsante (300 games, the whole board at every block: `drefstudy.py --blocks`,
  `nn/look/dbg/block_order.py`, `block_sources.py`, `blitz_look.py`). Knocking one over to free an assist for a later block we already do as often as drefsante
  (8.0 blocks a game on better dice thanks to an earlier block, to its 7.8), and our other blocks on 2 dice are level with its. The gap is the Blitz: drefsante
  Blitzes in 82% of its turns, 92% of them on 2 dice, mostly as its 2nd-5th action; we in 60%, 77% on 2 dice, 57% as the 6th action or later (13.0 Blitz blocks
  a game to 8.9). Its targets: whoever is on offer, mostly Linemen; ours lean to Blitzers and pass up Catchers (8% of picks, 28% of what's on offer).
- `be1` (`bePlan`, `bzExtra`; `beAt`, `beProb`, `beMin`, `beW`, `beLook`): the Blitz picked early, on 2+ dice, counting what it does to the blocks still to come
  (the helper who leaves, the block he gives up, the assists freed if the target goes down). Tried and left off: it Blitzed in 87% of turns, half of them as
  the 1st or 2nd action, but over 1,000 games against brain x as it stands (won 207, drew 245, lost 548, touchdowns 697-1337): straight after the safe blocks
  192-272-536, 676-1294; on defence after the plan's moves 189-256-555, 646-1310; that with 75%-safe routes 199-250-551, 683-1319. Blocks a game fell
  (39.7 -> 37.5-37.9) and knock-downs stayed at 25.3: the early Blitz took the place of blocks later in the turn.

## v5.33 (19 Nov 2026)
- No change to play. Brain x's blocks, tried again against drefsante and left as they were. From similar positions drefsante throws 3.2 blocks a
  turn when we have the ball; we throw 2.3 when it has the ball, and with the ball loose it Blitzes 0.89 times a turn to our 0.38. Over 1,000 games each,
  against brain x as it stands (won 207, drew 245, lost 548, touchdowns 697-1337, score share .330):
  - `bk1` (`bkD`, `bkTurn`, `bkDown`, `bkRisk`, in `lateWorth`): with the ball theirs, any player may throw a 1-die block at the end of the turn, unless his going down
    would open a way for them to score. 205-247-548, 679-1350, share .329. 1.3 more 1-die blocks a game but only 0.3 more knock-downs.
  - A lower bar for Blitzes (`bzMin` 1.5, `bzDef` 1): 181-234-585, 674-1415, share .298. Worse.
  - Both: 175-256-569, 668-1383, share .303. Worse.

## v5.32 (19 Nov 2026)
- Night Goblin sprite fix (the owner spotted it): the foam-hand Squig Herder's stick ran behind his face and was hidden by his
  teeth. The hand is now a little lower and the stick runs below his chin, across his chest, drawn in front of him.

## v5.31 (19 Nov 2026)
- No change to play. Brain x's plan for a loose ball in our own half, `cb1` (`cbFree`; `cbN`, `cbKeep`, `cbMin`, `cbGain`, `cbPick`, `cbFrom`), tried and left
  off. drefsante gets such a ball far less often when none of its players can reach it without a dodge (26% against 53-74%), and scores less the
  more of ours stand next to it. With `cb1` sure moves go first to whatever cuts that most, and whoever could reach the ball is worth more to
  knock down. drefsante got the ball in 40% of those turns (48% before). A 300-game run looked like a big gain (73-71-156, touchdowns 209-348,
  against 64-76-160 and 222-406), but over 1,000 games: won 202, drew 245, lost 553, touchdowns 643-1268, against 207-245-548 and 697-1337
  without it: 69 fewer conceded and 54 fewer scored.

## v5.30 (19 Nov 2026)
- Night Goblin sprites reworked with the owner, after GW's photos of the miniatures:
  - Lineman: one sprite now (the one with the ball is gone), slimmer, arms down with the claws at his hips, long ears.
  - Squig Herders (still one of each): the foam finger is back on a straight stick held on the slant, the hand tilted to match and
    closed off at the tip, no mushroom; the bugle Herder has both ears.
  - Squig Hopper: the rider has ears; the Squig's grin sits in the middle of its face with thick legs out of its sides (one planted,
    one kicking), no mushroom or tail.
  - Squig Wrangler: leans well back, feet planted towards his Squig.
  - The Squigs are round again rather than side on, keeping the miniatures' features: big fangs, purple lips and gums, angry eyes.
  - Cave Squig: a big checked dome helmet with an arched silver rim, small angry eyes under it.
  - Shoulder pads in the team's secondary colour, with a lighter edge so black pads still show on black robes.

## v5.29 (19 Nov 2026)
- Night Goblin sprites, after GW's photos of the miniatures (the owner's): the Squigs are now seen side on, with a huge grin of big
  triangular fangs, purple lips and bumpy gums. Squig Hopper: a hooded goblin with the ball under his arm riding the Squig, which
  bounces on one leg off a pale mushroom, tail up behind and a clawed foot flung back. Cave Squig: the same grin, a tail, two clawed
  legs, the yellow-and-black checked helmet. Squig Wrangler: the Squig out in front facing away from him, mouth gaping, a grey spiky
  crest, a leather strap and a pointed tail, on the rope he hauls. Linemen and Herders unchanged.

## v5.28 (19 Nov 2026)
- Night Goblins allowed in the example tournament rulesets: Glory on the Gridiron 2 Tier 5 (with Gnomes, Ogres and Snotlings; Goblins
  are Tier 6) and UKTC XI Tier 5 with a 1,130k budget (as the Goblins). Neither pack lists the team (both predate it), so these are
  BludBowl's placings, noted on each ruleset. The "Not allowed" list for rulesets stays, for packs that bar a team.
- Night Goblin sprites reworked: the Squig Herder now comes as two (a big blue foam hand on a stick, and a bronze bugle held at his
  belly, with a looped tube and a red squig-faced bulb, as the miniature), dealt one of each in order (`SPRITE_EACH`: the team's first
  Herder has the hand, the second the bugle) rather than
  at random. The Squigs (Hopper, Wrangler's Squig, Cave Squig) are now round, with big fangs, purple gums and a lolling tongue. The
  two Lineman sprites (claws up; running with the ball) are unchanged.

## v5.27 (19 Nov 2026)
- New team: **Night Goblins** (BB2025; from Reddit photos of the new book's roster page, so marked pre-release in the Team Builder).
  Lineman 0-16 45k (Dodge, Right Stuff, Shadowing, Stunty, Taunt), Squig Herder 0-2 55k (Dodge, Disturbing Presence, Fend, Squig
  Restraint, Stunty), Squig Hopper 0-2 80k (Dodge, Jump Up, Monstrous Mouth, Pogo, Squig Rage), Squig Wrangler 0-2 70k (MA 3 ST 7:
  Ball & Chain, No Ball, Squig Rage, Stunty), Cave Squig 0-2 85k (Frenzy, Jump Up, Monstrous Mouth, No Ball, Pogo, Squig Rage),
  Trained Troll 0-1 115k. Re-rolls 70k, apothecary allowed, Underworld Challenge, Bribery and Corruption. Starting team: 13 players
  and 2 re-rolls (990k). Yellow and black kit (navy and yellow away); new sprites after the 2025 miniatures (two Linemen, Herder with
  his pointing-hand prod, Hopper, Wrangler, Cave Squig in a checked helmet; the Troll is the Orcs').
- **Squig Rage** (new trait): a D6 when the player is activated, before the action counts as declared (a team re-roll may be used,
  as for Bone Head). 3+: as normal. 1-2: a Block on an opponent it marks (Jump Up's Agility test first if Prone; a Ball & Chain
  Wrangler blocks too); any Blitz, pass or the like it had declared is given back. With nobody to Block, the coach may Knock Down an
  adjacent team-mate (Armour roll; no Turnover unless that team-mate had the ball) and carry on, or the Squig becomes Distracted.
  **Squig Restraint** (new trait, the Herder): no Squig Rage roll within 3 squares of a Standing Herder.
- Computer coach: picks the best Block for a raging Squig; with nobody to Block it only flattens a team-mate when the activation
  matters (the Squig has the ball, or a Blitz, pass or hand-off was declared) or the team-mate is cheap and has already acted;
  Herders on a plain move step to a nearby square that is no riskier if it keeps more Squigs within 3 squares.
- Rulesets: GW Matched Play and Sevens Tier 4 (a guess until GW's tier list includes them). Tournament rulesets can now list teams
  that aren't allowed (a "Not allowed" box in the tiers editor); the GotG2 and UKTC XI examples don't list Night Goblins, so they
  aren't allowed there (a team built for one is told so; computer teams for those cups skip them).

## v5.26 (19 Nov 2026)
- No change to play. Brain x's loose-ball plan, `lb1` (`lbOn`, `lbMin`, `lbTurn`), tried and left off. When one of ours can get the ball, he
  becomes the carrier-to-be: the plan's sure moves go first, then only very safe blocks, then the pick-up. After drefsante's kick-offs we
  ended the turn with the ball 77% of the time (66% before) and still had it at our next turn 70% (60%), but the gain faded within two
  turns. Over 1,000 games against drefsante: won 194, drew 261, lost 545, touchdowns 627-1268, against 207-245-548 and 697-1337 without
  it: lower-scoring games with the same margin.

## v5.25 (18 Nov 2026)
- No change to the game's AI. Brain x's plan now protects the ball, `bp1` (`bpEnd`; `bpN`, `bpProg`, `bpGive`, `bpMargin`, `bpOk`, `bpGain`, `bpR`, `bpLook`).
  We lose the ball mostly in the opponent's turn, and how often depends on how many opponents can get at the carrier without a dodge:
  none 10%, one 21%, two or more 54-67%. The carrier now stops where few can reach him (giving up a few squares if that's worth it), up
  to 4 sure moves before any dice shut the ways to him, and whoever could reach him is worth more to knock down. Against drefsante
  (BotBowl, Humans) opponents able to reach him fell from 2.30 to 1.40 a turn, and the ball was lost less in our turn (9% to 6%) and in
  theirs (41% to 35%). Over 1,000 games: won 207, drew 245, lost 548, touchdowns 697-1337, against 188-241-571 and 646-1382 before it and
  185-247-568 and 655-1393 for the game's AI. On in brain x (`AIX.X`).

## v5.24 (18 Nov 2026)
- No change to the game's AI. Brain x's plan now defends, `dp1` (`dpThreat`; `dpN`, `dpW`, `dpRoll`, `dpGain`, `dpMin`, `dpBack`, `dpLook`): with
  the opponent holding the ball it estimates their chance of scoring next turn over every route (the carrier running in, or a hand-off
  or pass to a team-mate who runs in, each dodge and Rush a roll). Up to 3 sure moves a turn go to whatever cuts that most, and their
  finishers are worth more to knock down, by how much that would cut it. Against drefsante (BotBowl, Humans, on top of `tp1`) its turns
  starting with a score on through a team-mate fell from 30% to 10%, and from 48% to 8% with its carrier 11-15 squares out. Over 1,000
  games: won 188, drew 241, lost 571, touchdowns 646-1382, against 173-221-606 and 665-1454 for `tp1` alone and 185-247-568 and 655-1393
  for the game's AI: brain x is level with it again. On in brain x (`AIX.X`).

## v5.23 (18 Nov 2026)
- No change to the game's AI. Brain x gets its first turn plan, `tp1` (`turnPlan`; `tpN`, `tpRoute`, `tpNoBlock`, `tpSafe`, `tpW`): with
  the ball and no score on this turn, it works out where the carrier will finish, sends a finisher (sure moves, before any dice) to a
  square from which he could take a hand-off or pass next turn and run in, keeps one already there in place, and makes the opponents
  who could get at him worth more to knock down. Why: drefsante starts 29% of its turns with the ball with a score on through a
  team-mate, we 1%. Against drefsante (BotBowl, Humans) a score on from 11-15 squares out went from 1% of turns to 7%, touchdowns from
  11+ out from 2-10 to 39 in 300 games and those with a hand-off from 13-14 to 53, but fewer came from close in. Over 1,000 games: won
  173, drew 221, lost 606, touchdowns 665-1454, against 185-247-568 and 655-1393. Left on in brain x (`AIX.X`) as the base for more
  planning.

## v5.22 (18 Nov 2026)
- No change to play. Brain x's `ds1` (`dsN`) tried and left off: a deep safety on defence. A new study (`nn/look/dref_shadow.py`)
  asked drefsante's brain what it would do at each of our AI's 39,000 player choices; defending, it has 1.28 players 8+ squares
  goal-side of the ball carrier at our turn starts, ours 0.78. With `ds1` one player goes 5 squares out from our end zone, in line
  with their deepest player, ahead of the screen. Turns with a deep move doubled (213 to 427 in 300 games), but over 1,000 games
  against drefsante (BotBowl, Humans) we won 165, drew 242, lost 593, touchdowns 603-1361, against 185-247-568 and 655-1393
  without it: 32 fewer conceded, 52 fewer scored. Also tried, with no code change: looser limits for end-of-turn 1-die blocks
  (`lateTurn` 0.4, `lateDown` 0.3), which doubled them to drefsante's level and did worse (159-219-622, touchdowns 613-1449).

## v5.21 (18 Nov 2026)
- No change to play. Brain x's first attacking experiment, `qb1` (`qbN`), tried and left off: the Thrower as quarterback. From
  11+ squares out drefsante scored 298 touchdowns in 600 games against our AI (ours: 12), 171 of them its Thrower passing to a
  Catcher, and its Thrower carried the ball far more than ours (our Catchers carry). With `qb1` a carrier who can't throw,
  well short of the end zone, hands the ball to a free Thrower when the catch is likely enough, and the Thrower keeps it until
  a team-mate could run it in. Against drefsante (BotBowl, Humans, the same 300 games) our Thrower carried twice as often far
  out, but a receiver was ready in pass range in only 2-5% of those turns - even with two deep receivers sent whatever the
  danger, drefsante's defence left almost none free - and our touchdowns fell from 201-216 to 147-168 (lost 193-199 games, not
  167-177): the slower Thrower carried where Catchers had run the ball in.

## v5.20 (18 Nov 2026)
- No change to play. Two more brain x experiments against drefsante (BotBowl, Humans), tried and left off:
  - `cd1` (`cdN`): closing its free receivers down before our screen goes up - a free player of ours makes a sure move to a
    square whose tackle zone cuts off a receiver's free run to our end zone (not next to him). Its free receivers halved (0.55-0.60
    a turn to 0.26; their share of its touchdowns from 55-58% to 22-29%), but it scored as often in other ways, and we scored
    less: over 1,000 games (seeds 910000+), two such moves a turn won 159, drew 232, lost 609, touchdowns 582-1387, against
    today's AI's 185-247-568 and 655-1393.
  - `tg1` (`tgW`): its Catchers and other MA 8+ players worth more to knock down, in blocks and Blitzes (the owner's idea). It
    hardly hit them more (5.2 knock-downs a game against 4.9-5.1; casualties 0.37 against 0.38-0.41) - they keep away from our
    players - and over the same 1,000 games won 164, drew 251, lost 585, touchdowns 633-1385.
- A counter of how often each experiment acts (`AIX.st`), for tests.

## v5.19 (18 Nov 2026)
- No change to play. Brain x's first experiment (`fr1`, tuning value `frW`), tried and left off: Blitzing drefsante's free
  receivers - team-mates of its carrier out of our tackle zones who could walk into our end zone next turn, where 58% of its
  touchdowns against our AI start. A Blitz on one counted for more (`frW` times the chance of knocking him down). Against
  drefsante (BotBowl, Humans, the same 300 games) its free receivers stayed at 0.57-0.60 a turn (0.55-0.60 without), and with
  `frW` 3 the AI did worse: drefsante won 193, lost 39, touchdowns 466-168, against 167-47 (425-201) and 177-55 (447-216) in two
  runs without - the Blitzers left the screen, so its carrier had a free run more often. `frW` 1 played the same as without
  (181-55, 416-200). Knocked down, a deep receiver stands up still within reach of our end zone.

## v5.18 (18 Nov 2026)
- No change to play. An experimental computer coach, "brain x", for the work on beating drefsante (Bot Bowl V's winner) with
  Humans v Humans in BotBowl. It plays only when a test run asks for it (`'{"brain":"x"}'`: `nn/evaluate.py --aip`,
  `tools/ai-match.js --newp`), so it can be worse than the game's AI while it's being built; its changes go behind `AIX.x(team)`
  and its own tuning values (`AIX.X`). It starts as a copy of today's AI. It becomes the default only when it clearly beats the
  current AI against drefsante (~1,000 games) and isn't clearly worse in the all-races mirror matches.
- For comparisons with a fixed opponent, the test tools can play the AI from another copy of the game: `BLUDBOWL_HTML=path`
  (`tools/headless-match.js`, so also the BotBowl bridge; `nn/evaluate.py --html`), e.g. v5.17 frozen with
  `git show 9e05816:index.html > ../baseline-v5.17.html`.
- A garbled score in a code comment (v5.17's `def2` test) tidied.

## v5.17 (18 Nov 2026)
- No change to play. Tried and left off (`def2`, setting `defN` 1 or 2): covering the opponent's receivers ready to score next
  turn (standing, unmarked, within their move and two Rushes of our end zone, within a hand-off or pass of their carrier) -
  drefsante, Bot Bowl V's winner, scores a third of its touchdowns from 11+ squares out through such receivers. First as "cover"
  squares in the defensive formation (hardly ever filled: the movers were tied up), then as a first step of the defence: a free
  player steps next to such a receiver with a sure move. Against drefsante (the same 100 games) its ready receivers fell from
  0.86 to 0.54-0.57 a turn and its scores from 11+ squares from 12% to 10%, but the AI did worse: won 11-12, lost 65-67,
  touchdowns 51-54 to 147-151, against 17-26-57 and 60-134 without - the players marking receivers weren't screening.

## v5.16 (18 Nov 2026)
- No change to play. Tried and left off (`chainBar`, 0.45 or 0.6 to try it): three-player scoring chains, the owner's idea from
  playing agile teams against the AI (and drefsante's fourth and fifth plans) - the carrier hands off to a team-mate who moves
  and passes to one who runs in, or passes to a team-mate who moves and hands off to one who runs in, any players, dodges and
  Rushes counted. Played at once when found (the turn planner used to put blocks first and use up the other two players), and
  the middle player's moves planned as its throw will allow. When played it converts about as promised (Wood Elves: 10 chains in
  24 matches, 4 scored), but it's rare (Humans: about one every 12 matches) and no gain showed in 288 matches over 12 races
  (bar 0.45: won 92, drew 92, lost 104, touchdowns 246-246; 0.6: 84-99-105, 233-274) or 192 agile-team matches (0.45: 65-50-77;
  0.6: 76-45-71).

## v5.15 (18 Nov 2026)
- No change to play. Tried and left off, both from studying drefsante (Bot Bowl V's winner):
  - `ho2` (setting `ho2Bar`, 0.4 to try it): drefsante's blog says it weighs five scoring plans before each move - a run, a
    hand-off then a run, a pass then a run, a hand-off then a pass then a run, a pass then a hand-off then a run. The AI had
    the first three; this adds the fourth (the carrier hands off to a thrower, who passes to a team-mate who runs in). It
    lined up only 0.08 times a match.
  - `rcv2` (setting `rcvPick`, 12 to try it): drefsante's Catchers score (81 of its 136 touchdowns in 100 games against the
    AI) while its Thrower and Linemen carry; the AI's Catchers picked up and carried the ball (219 of its turn starts with the
    ball) and scored 26. With a handicap on pick-ups by players with Catch, Catcher pick-ups halved, but against drefsante over
    300 games it won 52, drew 64, lost 184 v v5.14's 52-79-169. Also stopping hand-offs to Catchers who can't score next turn
    (`rcvSwitch`) cut the AI's scoring badly.

## v5.14 (18 Nov 2026)
- **Improved (AI):** deep receivers (`deep1`), in a quieter form, now on. With the ball 9+ squares from the end zone and no
  opponent free to get at the carrier, the AI first sends one quick free player (not a Blitzer: players with Block stay for
  the blocks) deep, with no dice, to a square from which it could take a hand-off or short pass and run in next turn - as
  drefsante, Bot Bowl V's winner, does. Against drefsante (BotBowl, BB2025, 300 games): won 52, drew 79, lost 169 (touchdowns
  209-418) v 57-57-186 (192-426) without; against the AI without it, 288 matches over 12 races: won 109, drew 84, lost 95
  (touchdowns 269-239), fewer Turnovers. Both lean better; neither is beyond luck on its own. The settings `deepN`,
  `deepNoBlock`, `deepSafe`, `deepForm` give v5.13's fuller form back for testing.

## v5.13 (18 Nov 2026)
- Tried and left off (`deep1`, switched on with the tuning value `deepN` 2): deep receivers. A study of Bot Bowl V's winner,
  drefsante, playing the AI found it scores a third of its touchdowns from 11+ squares out, by keeping one or two quick players
  deep and unmarked and then handing off or passing to one who runs in; the AI almost never had such a player ready (2% of turns
  with the ball that far out, drefsante 39%). With `deep1` the AI sends a quick free player deep before its blocks (and adds
  "strike" squares to its formation): receivers ready in 21-30% of those turns, but they rarely scored (passes from a carrier
  who isn't a thrower are long shots). Against drefsante, 300 games: won 65, drew 65, lost 170 v 57-57-186 without; against
  the AI without it, 288 matches: won 96, drew 81, lost 111 (its defence marks receivers left deep). Not clearly better: off.
- No change to play. For testing: `AI.debugThrow()` shows the best hand-off / pass to a team-mate who runs in, whatever its odds.

## v5.12 (17 Nov 2026)
- **Improved (AI):** pick up and score (`pus1`) on the last turn of a half now goes for chances down to 2% (was 8%), as strong
  coaches do: in their last-turn pick-up-and-pass scores the receiver usually had to dodge or Rush in after the catch, a 2-20%
  shot, and the AI simply secured the ball. In 288 matches against v5.11: won 100, drew 88, lost 100 (level).
- Tried and left off (`pusClear`): blocking first to clear the way for the pick-up, the throw or the receiver's run (the owner's
  idea, as coaches often do). In the coaches' loose-ball scoring turns it scored less (29% v 33%; failed blocks ended turns that a
  plain pick-up and run would have scored), and in 288 matches it was level (won 98, drew 92, lost 98) with more Turnovers.

## v5.11 (17 Nov 2026)
- **Improved (AI):** pick up and score (`pus1`). With the ball loose, the computer looks for a player who can pick it up and hand it
  off or pass it (moving on after the pick-up if need be) to a team-mate who can then run in, and takes it when that beats the
  picker running in himself: on the last turn of a half at almost any odds, before that at 70%+. Found by replaying FUMBBL
  coaches' scoring turns that started with a loose ball (62): the AI only ever picked up and ran, and scored 11% of the turns
  the coach won with a hand-off. With `pus1`: 21%, and all those turns 29% -> 34%. In 288 matches against the AI without it:
  touchdowns 272-253, won 112, drew 66, lost 110; passes completed 80-58, hand-offs 154-135 (at the usual 45% hand-off / 40% pass
  bars it leaned behind: won 94, lost 111; last turn only: won 105, lost 99).

## v5.10 (17 Nov 2026)
- **Test (HD sprites):** a 1.5x version (48x48) of the High Elves' original sprites, after the owner found the redrawn 2x
  ones lose some of their character. Made from the 32x32 grids, not redrawn: Scale3x (keeps edges sharp, smooths diagonals)
  to 96x96, then each 2x2 block takes its most common colour, any small detail that lost the vote (eyes, fangs, gems) put back,
  a clean 1-pixel outline, a lit edge on the left and a shaded edge on the right of each colour, and blue eyes with brows
  (`tools/hd-test/x15.js`). `?hd` (or `?hd=48`) shows these; `?hd=64` the 2x redraw; Settings > HD sprites (test) cycles
  Off / 1.5x / 2x. The idle crouch scales with any grid size.

## v5.09 (16 Nov 2026)
- **Improved (AI):** scoring turns (`tdf1`). Found by replaying FUMBBL coaches' scoring turns: the computer, put in the same
  positions, scored only 44% of the turns where the coach scored with a run needing a dodge or Rush (route odds median 68%), and in
  over half of its misses its carrier never moved. Two reasons: since v5.04 a run in counting a team re-roll could look "sure"
  (90%+) and the AI held the ball back to score later (stalling now only on a run that's safe without a re-roll), and the turn
  planner put the risky run after the blocks, so a skull or both down ended the turn first (now only dice-free moves come before
  it). In those positions: scored 43% -> 46%, misses with the carrier never moving 123 -> 76 of about 210. Against v5.06's AI:
  288 matches, touchdowns 227-245, won 94, drew 96, lost 98; against BotBowl's bot (Humans, 96) won 65, drew 25, lost 6.

## v5.08 (16 Nov 2026)
- **Test (HD sprites, `?hd`):** White Lion redrawn after the owner's feedback, closer to GW's miniature: an open-faced silver
  helm with a raised ridge, cheek guards and the red gem (the lion no longer sits on top of the head); the lion's head worn on his
  left shoulder, facing out (shaggy mane, fierce brows, open jaw with fangs), its mane falling down his side; the raised arm is
  the lion's foreleg with a big paw and four long pale claws, and the low hand has three, each kept apart so the outline shows
  every claw.

## v5.07 (16 Nov 2026)
- **Test (HD sprites, `?hd`):** the four High Elf sprites redrawn from GW's 2026 High Elf team (the Caledor Dragons) so they
  tell apart without zooming: the first pass gave every position the same long fair hair, silver and kit, and only the Dragon
  Prince stood out. Now each has its own silhouette and colour mass, as on the miniatures: **Lineman** a tall narrow silver
  cone helm with the team-colour horsehair crest streaming back, a white sash across the breastplate, scale tassets, white socks
  and laced boots; **White Lion** a tawny lion's head (shaggy mane, fangs over the brow) on the helm and its pelt over one
  shoulder, a wide crouch in steel greaves, one clawed arm flung up; **Phoenix Warrior** a gold helm with two feathered
  wing-fans, a gold scale mantle and coat, the ball raised to throw; **Dragon Prince** as before plus a gold crest. Every helm
  has the miniatures' red brow gem, and faces are helmeted (no long hair). Four more palette letters (`< > ? {`, lion tawny).

## v5.06 (16 Nov 2026)
- **Improved (AI):** pick up and pass in one action (`pup1`). Where the computer would pick up a loose ball, a real thrower
  (passing 3+ or the Pass skill) can instead declare a Pass, pick up and throw to a team-mate with no opponent within 3 squares
  who is better placed, when that's worth more than picking up and running (odds at least 50% before a re-roll, 65% with one;
  a drop costs 4). In 44% of the positions where strong FUMBBL coaches passed, the computer picked the ball up and ran.
  Completed passes against v5.04: 56-17 over 288 matches on 12 teams (between passing teams 0.35 a team a match, coaches pass
  about 0.31). Results level: 12 teams 460-484 touchdowns, won 201, lost 218 over 576; passing teams 197-184, won 74, lost 63 over
  192; against BotBowl's bot (Humans, 96) won 59, drew 26, lost 11, completed passes 35-0. Every team throwing (any passer) cost
  turnovers on teams that can't pass, hence the thrower limit.

## v5.05 (16 Nov 2026)
- **Test:** HD sprites. The four High Elf positions (Lineman, White Lion, Dragon Prince, Phoenix Warrior) redrawn on a 64x64
  grid, drawn at the same size, so each pixel is a quarter the area: shaded steel, faces with eyes and brows, pointed ears, the
  lion pelt's muzzle and fangs, the Dragon Prince's scale pattern, flames on the Phoenix helm. Off unless the address has `?hd`
  or Settings > HD sprites (test) is on; every other team is unchanged. Used everywhere sprites are (pitch, dugouts, Team
  Builder, memorials, block close-ups, replays). The idle crouch scales with the grid. Drawings, screenshots and the
  feasibility notes are in `tools/hd-test/`; browser check `tools/ui-tests/hd-sprites.js`.

## v5.04 (16 Nov 2026)
- **Improved (AI):** re-rolls in planning (`rrp1`). Every route now also carries its odds if one team re-roll goes on its
  riskiest step (`probRR`), and the planner uses those odds for Blitz routes (general, lane and on their carrier), pick-ups and
  scoring moves and passes when a team re-roll is free this turn and the computer's re-roll rules (`rrWorth`) would spend it on
  that roll. Failed dodges with a re-roll available 31 -> 51, pick-ups 44 -> 66 over 48 matches. Against v5.03: 288 matches,
  touchdowns 237-221, won 98, drew 97, lost 93; against BotBowl's bot (Humans, 96) won 56, drew 30, lost 10.

## v5.03 (16 Nov 2026)
- **Improved (AI):** last-turn passes (`pas8`). When the computer plays the last turn of a half (the other side has had its turn
  8), a dropped pass costs nothing (the ball is set up again at half time, or the match is over), so its ball carrier is held back
  (moving him can't score) and throws once everyone else has acted, to the team-mate with the best odds (at least 30%). Half of
  strong FUMBBL coaches' passes come on that turn: short throws that rarely score, the completion worth Star Player Points in
  league play. Before, the computer threw almost no passes (2 in 12 matches between passing teams). Against v5.02: 288 matches on
  12 teams, touchdowns 226-241, won 95, drew 93, lost 100, completed passes 19-11; against BotBowl's bot (Humans, 96) won 56, drew
  27, lost 13, completed passes 8-0.
- Tried and left out (`ai-training/passing-2026-11.patch`): short passes to an open team-mate in turns 1-7 (`pas1`, a softer
  penalty for a drop when no opponent is within 3 squares of the receiver) and catchers moving into open squares ahead before the
  carrier acts (`rcv1`, October's `recvfirst`): together they only took completions from about 0.06 to 0.1 a team a match
  between passing teams, results level. Open receivers in safe passing range are rare.

## v5.02 (15 Nov 2026)
- **Improved (AI):** team re-rolls on Bone Head, Really Stupid, Animal Savagery, Unchannelled Fury, Take Root, Bloodlust and the
  like (`rr3`): the computer was never asked whether to re-roll these. Now it does when the player is about to Blitz, hand off
  or pass, or has the ball, and a re-roll can be spared (the same judgement as its other re-rolls), or when it has plenty.
  Strong FUMBBL coaches re-roll 19% of these failures (7% of their re-rolls); the computer now 17% (6%). Against v5.01: 288
  matches, touchdowns 237-220, won 102, drew 91, lost 95; against BotBowl's bot (Humans, 192 matches) won 133, drew 35, lost 24.
  A second part, re-rolling one-die blocks only with the ball at stake (coaches re-roll 52% of one-die blocks where the attacker
  goes down, the computer 79%), is in the code but off (AIP `rr3one`): level alone (98-98 over 288) and, with the first part,
  191-207 over 576.
- **Testing:** `tools/ai-match.js` (Playwright) runs on the installed Chrome when Playwright's own Chromium isn't downloaded, about
  three times as fast as `ai-match-jsdom.js` (288 matches in under 6 minutes with `--par 12`), and takes `--oldp` like the jsdom
  runner. `ai-training/bb-rerolls-jsdom.js`: the computer's re-roll use without a browser (for `fumbbl-rerolls.py --bb`).

## v5.01 (15 Nov 2026)
- Da Red Gobbo's Squigmobile sprite: the right-hand column no longer runs to the edge of the 32×32 grid unoutlined, which
  made it look clipped. The elf's sock is a pixel narrower with an outline, the bomb's fuse and spark moved in a column (the bomb
  top gets its outline), and the candy-cane runner ends with an outline.

## v5.00 (14 Nov 2026)
- **New Star Player: Da Red Gobbo's Squigmobile.** 200k; MA 5, ST 6, AG 5+, PA –, AV 10+ (Big Guy, Goblin, Special); Bombardier,
  Break Tackle, Dirty Player, Hail Mary Pass, Hatred (Dwarf), Juggernaut, Loner (4+), Mighty Blow, No Ball, Secret Weapon, Stand Firm.
  - **Exhibition Play only** (a new `exhib` flag on the Star; `starsFor(..., exhib)` only lists such Stars when asked): he's on the
    exhibition inducements list (yours and the computer's shopping) but never for league teams, tournament or Matched Play teams,
    the computer's tournament drafting or an online tournament's tie. He plays for any team except Dwarfs (`notFor`).
  - **Have a Present, Ya Git:** at the first kick-off of each half his team gets one extra Bribe (if he isn't a casualty). The
    Bribe indicator shows it as a red +1; a send-off uses it before any bought Bribe; an unused one is gone at the end of the half
    (it doesn't stack). His card shows whether this half's Bribe is ready or gone.
  - **Hail Mary bombs:** a Bombardier with Hail Mary Pass can now throw a bomb at any square on the pitch (out of normal range
    it's a Hail Mary: a Long Bomb, never accurate, so it scatters three times from the target, and can't be intercepted; not in a
    Blizzard). With PA – he needs a 6, as the game already treated a "–" Passing Ability for bombs, so a Hail Mary bomb fumbles on
    1-4. The computer weighs Hail Mary bombs too (rarely worth it) and now considers bombs by a player with no PA.
  - His other skills use the existing rules (as for the Deathroller and H'thark): Juggernaut turns Both Down into a Push on a
    Blitz, Secret Weapon sends him off at the end of the drive (that's where the extra Bribe comes in), No Ball, Hatred (Dwarf),
    Big Guy for Hatred (Big Guy).
  - **Sprite** after the 2026 festive miniature: Da Red Gobbo in a candy-striped helmet with a star on top, goggles and a red
    coat with white fur, on a tracked squig-bike whose front is a Squig's huge toothy mouth with glowing eyes and a green bauble,
    a sack with a bomb "present" in it behind him, and a black bomb sidecar with his elf's striped leg (in the team's colours)
    kicking up out of it. Big Guy size, with the idle bounce.
  - New check: `node tools/ui-tests/red-gobbo.js` (who can hire him, the shop list, the extra Bribe, and fast computer matches with
    him on both sides).
- "What's new" rolled up for the new major version: one entry for everything since 4.0.

## v4.99 (14 Nov 2026)
- **New: music for the Chaos Wastes pitch.** It used to borrow the Brimstone (Khorne) music; now it has a track of its own, warped
  and unsettling rather than straight metal. Around 84 beats a minute (60 when calm, 96 when tense), rooted on D with the tritone
  always close (D, G#, E flat, C#):
  - a low, grinding drone whose filter breathes open and shut, with the tritone creeping in;
  - a "warp synth": two detuned saws whose tuning drifts apart and back, bending into each note, holding long chords when it's quiet
    and playing a crooked melody over the chorus (an octave up the second time round);
  - war drums when it's quiet, a lurching half-time kit otherwise, double kicks in the drive;
  - distorted guitars and bass that bend up into the tritone, chugging in the drive, crushing hits in the stab, and an out-of-tune
    guitar wailing in the breakdown;
  - a whispering choir on a clashing chord (root, a semitone and the tritone), breathy whispers drifting about, and crackling
    strikes of warp lightning now and then (and leading into each new section).
  - Its own crowd taunt (after a sending-off): the warp synth on the tune over the choir, war drums, and a lightning strike at the end.
  Measured in the browser against the Brimstone and Plague Garden music: every section (main, chorus, drive, stab, breakdown, calm)
  and the taunt play at about the same loudness, with no errors.

## v4.98 (14 Nov 2026)
- **Changed: the Chaos Wastes weather and pitch belong to the Glory on the Gridiron 2 tournament.** The Weather row in the tournament
  forms (on this device and online) now only appears when the rules are Example: Glory on the Gridiron 2 (11 a side); it starts on
  Chaos Wastes and can be switched to Standard. Tournaments with any other rules always use the standard table (a v4.97 tournament
  that already picked Chaos Wastes keeps it).
- **New: the Gridiron tournament is played on the Chaos Wastes pitch.** Every match in a tournament with those rules, on this device
  or in an online tournament (computer ties, one device or two), is played on the Chaos Wastes pitch instead of the home team's
  ground; its page says "Chaos Wastes pitch". This also applies to Gridiron tournaments made before this version. The pitch stays a
  choice everywhere else (the exhibition screen, the Pitch setting and the two-device lobby).

## v4.97 (14 Nov 2026)
- **New: a Weather choice for tournaments.** Setting up a tournament (Tournaments, and Organise a tournament online) now has a Weather
  row under the Rules: Standard (BB2025) or Chaos Wastes (the v4.96 table). It starts on Chaos Wastes when the rules are
  Example: Glory on the Gridiron 2 (that pack's own table) and on Standard for other rules; changing the rules resets it to their
  default, and it can be switched either way. Sevens tournaments always use the standard table. The cup keeps the choice and its
  page says "Chaos Wastes weather"; every tie in it uses that table, whether played against the computer, on one device or on two
  devices in an online tournament (the host's device takes it from the tournament). Tournaments made before this keep the standard table.
- `tools/ui-tests/chaos-wastes.js` checks the tournament forms too (and has `--only 2,9` to force just some results).

## v4.96 (14 Nov 2026)
- **New: the Chaos Wastes weather table, as a match option.** Next to the Pitch on the exhibition screen there is now a Weather
  choice: Standard (BB2025, the default) or Chaos Wastes, the table from the "Glory on the Gridiron 2 - Getting Wasted" pack. The
  two-device lobby has it too (the host picks it, the other player sees it). League and tournament matches keep the standard table.
  The Chaos Wastes table is used for the pre-match roll, Changing Weather and a Weather Mage, and has its own weather window,
  Training note (the whole table) and log lines. Most results strike at the start of every drive while they last (after both teams
  have set up, before the kick), and anything they give lasts until the end of that drive; when Changing Weather brings one in, it
  strikes straight away.
  - 2 Chaos Warpfire: a random player on each team, 4+ and Breathe Fire is resolved against them (Placed Prone, or Knocked Down on a 6).
  - 3 Winds of Change: a D6 each; the higher roller (both on a tie) picks a player to gain a random Mutation.
  - 4 Blood Rain: Rushes fail on a 1 or 2, -1 to Passing Ability tests.
  - 5 Gravity Flux: a random player on each team gets MA -1 (not below 3) or +1 (not above 9).
  - 6 Freezing Gale: a ball carrier knocked down has the ball blown D3 squares instead of one bounce.
  - 7 Unholy Overcast: Perfect Conditions (Changing Weather to it scatters the kick, as Perfect does).
  - 8 Choking Spores: a D6 each; a random player of the lower roller (both on a tie) loses their Tackle Zone until the end of their next activation.
  - 9 Warp Lightning: after a touchdown, a random player on the scoring team is knocked Prone and an Armour roll made.
  - 10 Soporific Musk: the lower roller (both on a tie) picks one of their players to become Really Stupid.
  - 11 Gaze of the Gods: each coach nominates a player, a D6 each: 1 KO, 4-5 a random characteristic +1, 6 Mighty Blow, Dauntless and Frenzy.
  - 12 Slavering Maw: the kicking coach rolls a D6: a random receiving player goes Prone on a failed Agility test (3-4), takes an Armour
    roll with Claws or Mighty Blow (5), or is swallowed into the KO box (6), where Blitzer's Best Kegs don't help them come back.
  Picks are made on the pitch with the usual pick banner; the computer picks its best player for a gift and its least useful one for
  Soporific Musk. Each weather has its own look on the pitch (red rain, a gale, a pulsing violet gloom with drifting warp motes).
- **New pitch: Chaos Wastes.** Scorched, cracked ground that is itself rippled and twisted round warp vortices, stained violet and
  sickly green, split by glowing fissures and veins of corruption, with swirls of warp energy, scorch marks, skulls, iron spikes along
  the sidelines and the eight-pointed star of Chaos branded in the middle (the fissures and swirls pulse). The block close-up shows a
  warp vortex over twisted spires and a crag with the star of Chaos. It plays the brimstone music. Picking the Chaos Wastes weather
  offers this pitch (it doesn't force it).
- New browser check: `node tools/ui-tests/chaos-wastes.js` (the options, every result forced, Changing Weather, a person's pick, screenshots).

## v4.95 (14 Nov 2026)
- **Fixed (FUMBBL replays): the ball with a thrown team-mate.** FUMBBL marks a team-mate being thrown as "picked up" (state 16)
  and then "in the air" (21), moves them to where they land, and only then moves the ball to them. The replay viewer only counted
  standing, moving or blocked players as holding the ball, so it decided nobody had it: the close-up showed the thrown player
  without the ball, and on the pitch the player jumped across while the ball flew after them on its own.
  - Players picked up or in the air now count as holding the ball, so the close-up shows it in their hands.
  - When a thrown ball carrier is moved, the ball goes with them, and they fly to where they land in an arc carrying it.
  - A thrown team-mate without the ball also flies in an arc now, instead of sliding across the pitch.
  Checked against four recent FUMBBL matches with thrown ball carriers (accurate, inaccurate and fumbled throws) and other
  throws without the ball.

## v4.94 (14 Nov 2026)
- **Fixed (match replays): a thrown team-mate with the ball.** While a thrown player is in the air the game parks them off the
  board (so their old square is free to bounce into), and the match recorder saved that as them leaving the pitch, with the ball
  left loose on their old square. In the replay they vanished, then the ball flew off on its own and they reappeared where they
  landed.
  - The recorder now keeps an airborne player on their last square, ball in hand, until they come down.
  - The replay viewer, when a ball carrier goes two squares or more in one step still holding the ball (a thrown team-mate, or
    a leap), flies them there in an arc with the ball in their hands, as the live game does. Replays saved before this keep the
    old look for fumbled throws and crash landings.
  - A replay's close-up now always uses the game's own record of the throw when the file has one, instead of the one rebuilt
    from the match log, and crash landings in saved files point at the right player.

## v4.93 (14 Nov 2026)
- **Fixed (skill tags, touch screens):** after tapping a skill tag and closing its description, the tag stayed highlighted,
  because phones keep a tapped element's "hover" look until something else is tapped. The hover highlight now only applies with
  a mouse; on a touch screen a tag is highlighted only while its description is open.

## v4.92 (14 Nov 2026)
- **Fixed (skill tags, touch screens):**
  - A skill's description opened the moment a finger touched its tag, so a swipe to scroll that happened to start on a tag
    opened it instead. It now opens only on a tap (the finger lifts without moving); a swipe scrolls as normal.
  - Closing a description by tapping elsewhere blocked touches for the next 0.7 seconds, so it took a second tap before the
    page would scroll. Now the closing tap only stops a button underneath from being pressed by accident; a swipe right after
    scrolls at once (and scrolling with a description open closes it).
  - With a mouse nothing changes: hover shows a description, and clicking elsewhere closes it.

## v4.91 (14 Nov 2026)
- **Improved (Team Builder roster):** each row now has a top line with the order arrows and number, the player's token, their
  position in bold, the name box, cost and ✕; underneath, the characteristics, skills and extra-skill pick use the full width
  (skills sit beside the characteristics where there's room, and the "No skills" line is gone). Rows are about a third shorter
  on a phone (about 96 pixels instead of 145) and the characteristics no longer wrap. The "reserve" label is replaced by a note
  that players below the dashed line are reserves. On a wide screen the extra-skill menu is kept to a sensible width.
- **Star Players on the roster** are numbered after the players (e.g. 13 and 14), with the same layout. They have no move
  arrows: Star Players join the squad as extra players at kick-off, where you choose who starts, so the roster order doesn't
  apply to them.

## v4.90 (14 Nov 2026)
- **Improved (Team Builder, phone in landscape):** on a short, wide screen the summary box that stays at the top used the
  stacked phone layout and took about half the screen. It now packs into one slim row: team value, money spent with its bar,
  and players side by side, smaller figures, the team value caption dropped, warnings on the same line as the gold left, and
  slimmer tabs that scroll sideways. On a Pixel 7 held sideways it went from about half the screen to under a third (102 of
  360 pixels). Portrait phones and desktops are unchanged.

## v4.89 (14 Nov 2026)
- **Changed (Team Builder):**
  - The tabs are now part of the summary box at the top, which stays on screen, so they're always there however far down the
    page you are. On a phone they sit in one row that scrolls sideways (faded at the edge when there are more).
  - Star Players are hired on the **Hire players** tab, under the positions (tournament teams; Sevens has none).
  - **Inducements** are on a tab of their own (tournament teams, Sevens tournament teams included: their inducements tab had
    gone missing in v4.87).
  - Switching tabs further down the page goes back to the top of the new section.

## v4.88 (14 Nov 2026)
- **Fixed (Team Builder):** on a phone the Hire players list was laid out wider than the screen, pushing the price buttons off
  the right-hand edge. It now fits, in one column on a phone and several on a wide screen.
- **Improved:** a tournament team's hired Star Players are listed at the foot of its roster: in the Team Builder (name,
  characteristics, skills, their special rule, price and a ✕ to let them go), and on the Teams screen in both the full and the
  Stats & skills only views. The roster note says they count towards the 11 and the 16.
- **Fixed:** the last player's "move down" arrow on the Team Builder roster was active when the team had Star Players.

## v4.87 (14 Nov 2026)
- **Changed: the Team Builder is on tabs.** Under the summary bar (which still stays at the top), tabs show one section at a time:
  **Team** (name, race, format, tournament rules and budget, colours, sprites, league), **Staff & costs** (re-rolls, staff,
  fans and the cost breakdown), **Hire players**, **Roster** (with the player count on the tab, red when the team is short or
  over), **Stars & inducements** (tournament teams only) and **Honours** (only when the team has trophies or fallen players).
  An existing team opens on its Roster, a new one on Team. Switching tabs further down the page scrolls back to the tabs. On a
  wide screen the hiring list is laid out in columns, and the Team and Staff sections are kept to a readable width.

## v4.86 (14 Nov 2026)
- **Improved: all drop-down menus look the same.** The game's own menu (dark, gold edge) was only given to menus that existed
  when the page loaded; menus drawn later still opened the phone's system list. Now every menu gets it as soon as it appears:
  the Team Builder's extra-skill and stacked-skill pickers, the tournament forms (computer team races, rules), the Teams screen
  filters, the league screens, the online lobby and tournament team pickers, and the inducements gold setting.
  - Option groups show as gold headings (e.g. "Primary · 1 skill point", "Secondary · 2 skill points", "Stat increase").
  - A choice that can't be picked shows why underneath in smaller grey text (e.g. "Tier 2: 3 primary") instead of after a dash.
  - Places that styled the browser's menus directly (the online lobby, the inducements gold, rules and computer-team rows) give
    the game's menu the same look and width.

## v4.85 (14 Nov 2026)
- **Improved (roster PDF):** made so another coach can check the team is legal.
  - **Keywords:** a line under the player table with each position's BB2025 keywords (e.g. "Dragon Prince: Blitzer, Elf,
    Runner"). The game now has the keywords for every position on every team (taken from the team lists on bloodbowlbase.ru).
  - **Ruleset check:** a box under the table names the rules (and tier) and lists every limit they set, with what the team uses
    against what's allowed and OK or OVER: budget, skill points or skill gold, primary and secondary skills, stacked skills and
    stat increases, each Elite Skill, Star Players and Mega-stars, inducements on the pack's list, extra skills per player,
    players, team re-rolls, dedicated fans and position limits (Sevens: non-Linemen and the Veteran). The top says LEGAL in green
    or NOT LEGAL in red, with what's wrong listed underneath.
  - **Elite Skills:** where the rules limit them (GW Matched Play: four players each; Sevens: two in the team; any ruleset with
    an Elite limit), Elite Skills given as extra skills are in bold orange, and the key under the table says what the limit is.
  - **Skills value:** the summary's skills line is starred, with a note saying whether it counts: tournament extra skills are
    paid for with skill points or skill gold, or are free by tier, so they're not in the total spent; a league team's skills and
    advances are part of each player's cost and the team value.
- **New (internal):** a ruleset check for any team (used by the PDF), built from the same checks the Team Builder uses.

## v4.84 (14 Nov 2026)
- **New: roster PDF.** "Export PDF" on the Teams screen and "Roster PDF" in the Team Builder save the team as a printable A4
  landscape sheet, laid out like a tournament roster:
  - The race, coach name (your online name, from Settings) and team name, with what kind of team it is (and its tournament rules)
    and a swatch of its colours.
  - Boxes for the sideline (apothecary, assistant coaches, cheerleaders, dedicated fans, re-rolls, bribes), inducements and Star
    Players, the league it plays in and its special rules, and a summary: players cost, the value of extra skills (or skills and
    advances), Star Players, inducements, sideline cost, primary and secondary skills, then the total against the budget and the
    tier for a tournament team, or the team value and treasury for a league team.
  - Every player: number, position, name, MA ST AG PA AV (improved in green, injured in red), skills (the position's own in plain
    type, extra skills or advancements in blue italics), SPP for a team with a career, and cost. Star Players are listed after
    the players; a player missing the next game is greyed out and marked MNG.
  - A page with what every skill on the roster does, in BludBowl's own words, Elite Skills marked.
  - Page numbers, the team, the game version and the date at the foot of each page.
  The PDF is made in the browser with jsPDF, loaded from a CDN the first time (so the first one needs the internet).

## v4.83 (14 Nov 2026)
- **New (Teams screen): Filter teams.** A button above the team list opens filters, all off to start with (every team shown):
  - **Type:** All, League, Tournament, Sevens and Sevens tournament, each with how many teams it has (types you have none of
    aren't shown).
  - **Race:** the races you have teams of.
  - **Tournament rules:** with Tournament picked, the rulesets your tournament teams are built under (e.g. only your Glory on the
    Gridiron teams).
  - **Played:** any, has played, or not played yet.
  While a filter is on, the button turns gold and shows "3 of 9" with a Clear button; if the team on show is filtered out, the
  first team that matches is shown instead. Filters are off again each time the Teams screen opens.

## v4.82 (14 Nov 2026)
- **Improved (Teams screen, Stats & skills only):** each player now takes two lines: their position in bold with MA, ST, AG, PA
  and AV in columns (headed once at the top, lined up down the roster so players are easy to compare; improved characteristics
  green, injured ones red), then their name and their skills (learned ones gold), and any injury.

## v4.81 (14 Nov 2026)
- **New (Teams screen):** the Roster card has a Full / Stats & skills only switch. Stats & skills only shows each player's name,
  position, characteristics and skills (and any injury), without the SPP, games, touchdowns, casualties, completions,
  interceptions, MVPs, value or level, and leaves out the "No skills" line, so the list is much shorter. The choice is remembered
  on this device.

## v4.80 (14 Nov 2026)
- **Changed: Tournament Rules is now Rulesets** (main menu card, Teams screen button and the links on the tournament forms), with
  four sections along the top:
  - **Tournaments:** the tournament rulesets as before (GW Matched Play, the examples and your own, editable).
  - **Sevens tournaments:** GW Sevens Matched Play: the budgets an event can choose, the Sevens tiers and their skill points, one
    secondary skill per team, two Elite Skills in all, no Star Players.
  - **Leagues:** GW League Play: building the team (1,000k, 11 to 16 players, re-roll prices, staff and fans), the Star Player
    Points table, the advancement costs and value increases, winnings, Expensive Mistakes, injuries and re-drafting between seasons.
  - **Sevens leagues:** GW Sevens League Play: the 600k budget and squad limits, the Veteran, Sevens prices, no firing, and
    re-drafting.
  The league and Sevens rules are shown from the game's own data (so they always match what it does) and aren't editable yet:
  custom ones can be added the same way as tournament rulesets when there's a pack to copy.

## v4.79 (14 Nov 2026)
- **Changed (Tournament rules):** Glory on the Gridiron 2 and UKTC XI are renamed "Example: …" with an Example badge, and can be
  deleted like your own rulesets. Being built in, they're only hidden: "Bring back the examples" on the screen restores them, and
  one comes back by itself if you join an online tournament that uses it. GW Matched Play is marked official.
- **Changed:** the Tournament Rules screen opens on GW Matched Play (or, from the Team Builder or a tournament form, on the rules in use).
- **New: copy GW Matched Play.** "Copy & edit" on GW Matched Play makes an editable ruleset that works like it, using a new
  kind of extra-skill rule, "Skill points per tier": each tier's skill points (6, 8, 9, 10) and secondary limit (1 to 4),
  primary 1 point, secondary 2, a Star Player 2 points and a Mega-star 4 on top of their price, Elite Skills on four players each,
  every inducement. GW leaves the budget to each event, so the copy starts at 1,150k for every tier. Rules that buy skills from a
  pool (skill points or skill gold) can now also cap secondary skills per tier and charge Star Players from the pool. Computer
  teams in tournaments are drafted to these too.
- **Improved:** the dropdowns on the Tournament Rules screen and the Rules dropdown on the tournament setup forms use the game's own
  styled menu instead of the browser's. The styled menus also stop their background check once they're gone from the screen.

## v4.78 (14 Nov 2026)
- **New: tournaments use tournament rules.** Setting up a tournament on this device (Tournaments, + New tournament) or online
  (Online, Organise a tournament) now has a Rules dropdown listing every ruleset on the Tournament Rules screen, with a link to it.
  - GW Matched Play works as before: choose the budget every team spends up to.
  - Under any other ruleset there's no budget to choose: each team's budget comes from its tier (or its race, for UKTC), and the
    form shows the range. Only teams built under those rules can enter; any other tournament team says which rules it was built
    under. Teams are checked against the rules when entering and again before each tie.
  - Computer teams are drafted to the chosen rules: their tier's budget, Star Players and Mega-star limits, extra skills counted
    or bought with skill gold (taking their tier's stacked skills, and sometimes the stat increase, under UKTC-style rules), and
    only the inducements allowed.
  - Online, a ruleset you made yourself travels with the lobby, so players who join get it on their device and can build teams
    to it straight away.
  - The tournament's header and the online lobby show which rules it uses.
- **Improved (Tournament rules screen):** a Ruleset dropdown at the top picks which ruleset to show, instead of listing all of
  them one after another. It opens on the ruleset in use (from the Team Builder or a tournament form) or the last one used.

## v4.77 (14 Nov 2026)
- **Improved (Tournament rules editor):** the Team tiers section is now a box for each tier holding its teams, in place of a
  dropdown for every team. Drag a team into another tier with the mouse; on a touch screen drag it by its ⠿ handle (so the page
  still scrolls when you swipe over the teams), or tap a team and then tap the tier (or a team in that tier) to move it there.
  The boxes the picked team can go to are outlined, the page scrolls while you drag near the top or bottom, and keyboard users can
  move a focused team with the number keys or the arrow keys. Each box shows how many teams it has and its budget; with budgets
  set per team, each team's budget box sits on its tag.

## v4.76 (14 Nov 2026)
- **New: UKTC XI tournament rules** (UK Team Challenge, Manchester, 9-10 January 2027), built in alongside GW Matched Play and
  Glory on the Gridiron 2. Taken from the fork's v4.35 version and checked against the UKTC Rules Pack, Tables 1.1 and 1.2: each
  team's own budget (Team Gold, 1,090k to 1,200k) and tier; extra skills bought from Skill Gold by tier (120k to 200k), primary 20k,
  secondary 30k; from Tier 3 a player whose extra is a primary can stack a second primary (20k + 10k; Tier 3 one stack, Tiers 4
  and 5 two); Tier 5 can give one player a stat increase instead of a skill (AV 10k, MA or PA 20k, AG 40k, ST 50k), within the
  characteristic's limits; no Star Players; inducements: Biased Referee, Kegs (2: the pack's number, its web page says 1), Bribes,
  Master Chef, Mascot, Riotous Rookies and Wandering Apothecaries. The pack's Slann, Mortuary Assistant, Plague Doctor and
  Bretonnian Pastry aren't in the game. Stacked skills and stat increases show on the roster and Teams screen and reach the match,
  the quick cup simulator and cup team listings.
- **Tournament rules screen:** a ruleset can now buy extra skills with skill gold (setting each tier's skill gold, stacks and
  stat-ups, and the price of each kind of skill and stat increase) instead of counting them, and can give each team its own budget
  instead of one per tier. Copy UKTC XI to make a pack that works the same way.
- **Team Builder:** when a ruleset allows no Star Players, the Star Player list is replaced by a one-line note. Switching a team to
  rules without skill gold removes its stacked skills and stat increases.

## v4.75 (14 Nov 2026)
- **New: tournament rules.** A Tournament Rules screen (from the main menu, the Teams screen, or "Edit rules…" in the Team Builder)
  lists rulesets: how a tournament pack says teams are built. Each one gives every tier a budget, a number of extra primary and
  secondary skills (one per player, free) and Star Players, sets which team is in which tier, how many Mega-stars are allowed, an
  optional limit on Elite Skills, and which inducements may be bought, plus notes. Two are built in: GW Matched Play (BB2025),
  which works exactly as the old Tournament team format did (choose a budget, spend skill points), and Glory on the Gridiron 2
  (Getting Wasted, 21 Nov 2026: 1,250k to 1,360k by tier, 3 to 5 primary and 0 to 2 secondary skills, 1 or 2 Star Players, and
  only Kegs, Master Chef, Mascot, Prayers, Bribes, Sports-Wizard, Wandering Apothecaries and Riotous Rookies). The pack lists
  Nurgle in Tier 2 and Tier 3; it uses Tier 3. Mortuary Assistants, Plague Doctors and the Chaos Wastes weather aren't in the game.
  Coaches can copy a ruleset and edit it, or start a new one; their own are saved in the browser and can be deleted.
- **Team Builder:** a tournament team now has a "Tournament rules" choice. Under a pack's rules the budget is set by the team's
  tier, the skill lists show how many primary and secondary skills are left, Star Players and Mega-stars follow the tier's limits,
  inducements the pack doesn't allow can't be bought, and the team won't save until it fits. The last rules used are picked for the
  next new tournament team. Exported team files carry the rules they were built under, and importing one adds them.

## v4.74 (14 Nov 2026)
- **Improved (training):** the start-of-match messages (the coach cards, the Weather and Kick-off Event table windows and the screen
  tour) open with the whole sequence as a row of numbered steps (Weather, Coin toss, Kickers set up, Receivers set up, Aim the kick,
  Kick deviates, Kick-off event, Ball lands, First turn): the step being explained is highlighted in gold and the ones already done
  are ticked in green. Their card titles now wrap instead of being cut off.

## v4.73 (14 Nov 2026)
- **Changed (training):** the coach no longer puts a separate card over blocks and rolls (it got in the way of their own
  explanations). The block window's coach box now has a close-up of the squares round the two players, drawn with the real players:
  the blocker ringed yellow, the target red, each assist on either side marked +1 and a marked team-mate who can't assist marked
  ✕, with a key. When the computer is about to choose its block die (or decide on a re-roll), or make one of its rolls, the OK button
  is in that window ("OK: let the Orcs choose →", "OK: let the Orcs roll →") and play waits for it; your own blocks and rolls don't
  need one. The other coach notes (bounces, armour, injuries, turnovers, the start of the match) still use the card.

## v4.72 (14 Nov 2026)
- **New (training):** the first drive of a training match is explained step by step as it happens, "Step 1 of 9" to "Step 9 of 9":
  1 fans and weather, 2 the coin toss, 3 the kicking team sets up, 4 the receiving team sets up, 5 the kicking team aims, 6 the kick
  goes off target (D6 squares, D8 direction), 7 the Kick-off Event, 8 the ball comes down (catch, bounce or touchback), 9 your first
  turn (the screen tour). Steps 1 and 7 open a window with the full Weather table and Kick-off Event table (a line on what each
  result does) and the result rolled picked out; the others are coach notes, which wait for OK like the rest.

## v4.71 (14 Nov 2026)
- **Changed (training):** each coach note has an **OK** button and play waits for it: the computer doesn't carry on (move, roll,
  pick its block dice) and taps on the pitch are held (the card gives a shake) until the note is OK'd. Notes that arrive meanwhile
  queue up and are shown in order ("OK · 2 more"). While a note waits, the card sits above the dice windows so it can always be read
  and answered. Hiding the coach (✕) lets play run on without stopping; 🎓 Coach brings it back. The quick test mode never waits, and
  nothing changes outside training matches.

## v4.70 (14 Nov 2026)
- **New (training and help):** the first time one of your blocks pushes a player back and you get the choice to follow up, a
  "Following up" window: what it is (free, no movement and no Dodge), that it's your choice (tap FOLLOW UP or Stay put), when each is
  worth it, and the skills that change it: Frenzy (must follow up and block again), Fend (stops it, except Juggernaut on a Blitz),
  Taunt (must follow up), Stand Firm (no push, so nothing to follow into), and Grab and Sidestep (who picks the push square). It
  doesn't appear when there's no choice (Frenzy, Taunt, Fend). Help has the same as a new "Following up" topic.

## v4.69 (14 Nov 2026)
- **New (training):** at the start of your first turn, "The screen": the top bar, one of your players on the pitch, the unit panel and
  the match log are outlined and numbered, with a card explaining each (the turn counter and re-rolls, the buttons and End Turn;
  tapping players and squares, and the % chance on squares that need a roll; the player's stats, skills and action buttons; the
  log). The card keeps clear of the outlined player (beside them in landscape; a shorter, scrolling card above them on an upright
  phone).
- **New (training and help):** the first time you choose Blitz in a training match, a "Blitzing" window: the only way to move and
  block in one action, once a turn, chosen before the player moves, the block costs a square of movement (or a Rush), and if your
  player stays up they can carry on moving afterwards. Help has the same as a new "Blitzing" topic.

## v4.68 (13 Nov 2026)
- **Improved (help and training):** diagrams in Help and the training windows, drawn on a little pitch with the game's own sprites:
  the pitch at set-up (end zones, line of scrimmage, wide zones and an example line-up for each side) in The aim; a red player's
  tackle zone with one blue player who has to Dodge and one who moves freely in Tackle zones; an assisting team-mate (+1) and a
  marked one who can't help in Blocking; the four pass range bands spreading from the thrower in Passing; and the eight directions
  a loose ball can bounce in The ball. Each has a one-line caption.

## v4.67 (13 Nov 2026)
- **New (help and training):** a "Throwing team-mates" topic in Help: who can throw whom (Throw Team-mate and the Right Stuff), once a
  turn, Quick or Short range only, Superb and Subpar throws (three scatters, a harder landing for Subpar) and fumbles, the landing
  roll (a fall is only a turnover with the ball), landing on a player or in the crowd, carrying the ball in, and Kick Team-mate. In a
  training match the same explanation opens the first time you choose Throw or Kick Team-mate.

## v4.66 (13 Nov 2026)
- **New:** a Help window, opened from **Help** on the main menu or the **?** button in the match's top bar (in any match, not just
  training). It gathers the training explanations into ten topics picked from a row of tabs: The aim (and the steps before the
  first turn), Players & skills, Tackle zones (with Rushing), Your turn (the actions, standing up, team re-rolls), Blocking (with
  the dice faces), Passing (with the range bands), The ball (pick-ups, bounces, throw-ins), Armour & injuries, Turnovers and
  Training. It remembers the last topic read. The training windows (the opening overview, the first block, the first pass) now
  show the same text.

## v4.65 (13 Nov 2026)
- **New (training):** the first time you pick Pass or Hand-off in a training match, a "Passing" window explains it before you choose a
  target: one Pass and one Hand-off a turn, the hand-off (no throw, just the catch), the Passing Ability test and the four range
  bands with their colours and penalties (Quick up to 3 squares, Short up to 6, Long up to 10, Long Bomb up to 13), accurate,
  inaccurate (three scatters) and fumbled throws, interceptions, and the turnover if the ball isn't held by your team, with a tip.

## v4.64 (13 Nov 2026)
- **New (training):** the first time you block or blitz in a training match, a "Blocking" window comes up before the dice are rolled:
  what a Block and a Blitz are, how Strength and assists decide the number of dice and who picks, each block die face with its
  picture and what it does, and what happens after (follow-up, armour and injury rolls, a loose ball). "Got it: block!" carries on
  with the block.
- **Improved (training):** the "How a match works" window has a "Tackle zones" section: a standing player marks the 8 squares around
  them, so leaving needs a Dodge, being marked makes catching, passing and pick-ups harder and stops assists, and players lying
  down don't mark anyone.

## v4.63 (13 Nov 2026)
- **Improved (training):** the "How a match works" window has a short "Your players" section: tap a player to see them in the Unit
  Panel, what MA, ST, AG, PA and AV mean, and that tapping a skill shows what it does.

## v4.62 (13 Nov 2026)
- **New (training):** a "How a match works" window before a training match starts (once the line-ups are picked): the aim of the
  game (touchdowns, two halves of 8 turns a side, 6 in Sevens), then the steps before the first turn in order (fans and the
  weather roll, the coin toss, set-up with its rules, the kick-off with deviation, the Kick-off Event table and touchbacks), what
  happens after a touchdown and at half-time, and how the coach card works.
- **Changed (training):** against the computer, you always win the coin toss and receive, so your team takes the first turn (the
  coin toss banner says so). The secret "Kick off first" option still wins if it's on.

## v4.61 (13 Nov 2026)
- **Improved (graphics):** the design on Varag Ghoul-Chewer's armour bib looks like the miniature's: the top of the plate is black,
  with the zigzag of team-coloured "teeth" rising into it like an open mouth. The black band also keeps the bib apart from his red
  gums in a red kit ([#35](https://github.com/sirspoon/BludBowl/issues/35)).

## v4.60 (13 Nov 2026)
- **Improved (graphics):** the zigzag on Varag Ghoul-Chewer's armour bib was a few scattered dark dots; it's now one continuous bold
  black zigzag across the plate, in any team colour ([#35](https://github.com/sirspoon/BludBowl/issues/35)).

## v4.59 (13 Nov 2026)
- **Changed (graphics):** Varag Ghoul-Chewer now wears a black cap (the black plume still streams off it) with a smaller skull on its
  front, in place of the large skull cap and its iron cross. His eyes are bright red, and the bone in his left hand is replaced by
  a short iron spike ([#35](https://github.com/sirspoon/BludBowl/issues/35)).

## v4.58 (13 Nov 2026)
- **Fixed (graphics):** Varag Ghoul-Chewer's two big tusks grow from his jaw, not his forearms (the owner put it right): they now
  come out of black armour brackets at the corners of his jaw and curve down in front of him. The tusk on his right forearm is
  gone (his arm is the Black Orc's again), the long spike stays in his left hand, and the inside of his mouth is deep red between
  the rows of fangs ([#35](https://github.com/sirspoon/BludBowl/issues/35)).

## v4.57 (13 Nov 2026)
- **Improved (graphics):** Varag Ghoul-Chewer from a close-up photo of the owner's miniature: the rusty iron cross strapped over his
  skull cap, orange eyes, a jutting lower jaw with big fangs and red gums, the black armour collar rising either side of his jaw,
  and his left tusk angled out and down like the long spike on the model ([#35](https://github.com/sirspoon/BludBowl/issues/35)).

## v4.56 (13 Nov 2026)
- **Improved (graphics):** more of Varag Ghoul-Chewer from further photos of the owner's miniature: the darker Black Orc green for
  his face; a skull worn as a cap (with its nub on top and its teeth as the rim) instead of a bald head with a small skull on it; a
  plume of black hair streaming off the cap to one side (it has fallen off the model); and two big curved bone tusks bound with dark
  straps, sweeping down from his forearms on both sides, in place of the small spike in his hand
  ([#35](https://github.com/sirspoon/BludBowl/issues/35)).

## v4.55 (13 Nov 2026)
- **Improved (graphics):** Varag Ghoul-Chewer's open mouth read as a big pink nose (the owner spotted it). It now has a nose with
  two nostrils above it, a row of fangs along the top of a dark open mouth, and a small dark-red tongue at the bottom
  ([#35](https://github.com/sirspoon/BludBowl/issues/35)).

## v4.54 (13 Nov 2026)
- **Improved (graphics):** Varag Ghoul-Chewer is hunched like the owner's miniature: his shoulders rise up level with his eyes and his
  head sits two pixels lower between them, with the armour bib below. He also holds a bone spike, pointing down from his hand
  ([#35](https://github.com/sirspoon/BludBowl/issues/35)).

## v4.53 (13 Nov 2026)
- **Improved (graphics):** Varag Ghoul-Chewer redrawn from a photo of the owner's painted miniature: a bright green bald head with a
  skull sitting on top, a gaping mouth full of fangs with a pink tongue, the zigzag "toothy" armour plate under his chin (in the
  team's colours, with black zigzags), and a great curved bone spike rising from his shoulder. The bone in his teeth from v4.51 is
  gone, and there's no ghoul for now ([#35](https://github.com/sirspoon/BludBowl/issues/35)).

## v4.52 (13 Nov 2026)
- **Improved (graphics):** Eldril Sidewinder has the chequered leg wraps from his miniature, from his shorts down to his boots, in the
  hiring team's kit and trim colours ([#35](https://github.com/sirspoon/BludBowl/issues/35)).

## v4.51 (13 Nov 2026)
- **Improved (graphics):** the second pass at the Star Players that looked odd or hard to read
  ([#35](https://github.com/sirspoon/BludBowl/issues/35)), again each built on their team's matching position with features from the
  miniatures: Hakflem Skuttlespike (a Skaven with two heads and four arms), Glart Smashrip (a Skaven Blitzer with a huge clawed
  gauntlet), Skitter Stab-Stab (a Gutter Runner in a dark hooded cloak with a warpstone-poisoned blade), Kreek 'the Verminator'
  Rustgouger (a Rat Ogre swinging a glowing warpstone ball and chain), Scrappa Sorehead (the Goblin Pogoer with a bandaged head),
  Varag Ghoul-Chewer (a Black Orc chewing a bone), Borak the Despoiler (a Chaos Chosen with taller horns and a gold Chaos star),
  Zzharg Madeye (a Chaos Dwarf with one huge mad eye and a brass blunderbuss), Withergrasp Doubledrool (a two-headed Beastman with
  tentacles), Scyla Anfingrimm (the Bloodspawn with a brass collar and matching striped socks on both legs), Ivan 'the Animal'
  Deathshroud (a Wight with a horned helmet and red-glowing eyes) and the Mighty Zug (a bald, stubbly brute with taped fists).
  Borak and Scyla had been exact copies of their team's player.

## v4.50 (13 Nov 2026)
- **Improved (graphics):** Eldril Sidewinder's face and hair tidied up from pictures of the miniature (the owner sent them): a
  narrower bald head with a tall, narrow red-orange mohawk crest, long pointed elf ears, and blue war paint streaked across one
  eye and cheek. The red hair trailing down the side and the purple eyes are gone ([#35](https://github.com/sirspoon/BludBowl/issues/35)).

## v4.49 (13 Nov 2026)
- **Improved (graphics):** the Wood Elf Wardancer's green headband and the angular leafy spikes at its sides read as a hat. He
  now has his blond hair swept up into a top-knot tied with green. Eldril Sidewinder (built on the Wardancer) had the same band
  under his crest, so he looked like he wore a plumed hat: he now has red hair, shaved at the sides, with a tall mohawk crest
  ([#35](https://github.com/sirspoon/BludBowl/issues/35)).

## v4.48 (13 Nov 2026)
- **Improved (graphics):** a first pass at the Star Players that looked plain next to the upgraded team sprites
  ([#35](https://github.com/sirspoon/BludBowl/issues/35)). Each is now built on their team's matching position, plus their own
  look from the miniatures: Eldril Sidewinder (a Wardancer with a flame-red crest, hypnotic purple eyes and twin blades),
  Gloriel Summerbloom (a Wood Elf thrower with a flower garland), Kiroth Krakeneye (a Dark Elf blitzer in a tentacled kraken
  helmet), Jeremiah Kool (an Elf thrower in shades with the Flashing Blade), Lucien and Valen Swift (blond twins, a blitzer and a
  thrower with a gold circlet), Estelle la Veneaux (the Amazons' swamp witch, with a frog in her hand and a hex in the other),
  Helmut Wulf (a moustached lineman with a chainsaw), Ivar Eriksson (a red-bearded Norse raider with a painted shield), Thorsson
  Stoutmead (a blond-bearded Norseman with his mead keg), Rumbelow Sheepskin (a Halfling with ram's horns), Puggy Baconbreath (a
  Halfling in a leather cap with a rasher of bacon), Cindy Piewhistle (a red-haired Halfling in an apron with a pie), Rodney
  Roachbait (a Gnome angler with rod, line and fish), Rowana Forestfoot (a forest Gnome with antlers and leafy hair), Skrull
  Halfheight (a black-bearded Dwarf with a skull on his helmet and the ball), Josef Bugman (a Dwarf with a foaming tankard) and
  Grombrindal (the White Dwarf, with a winged helmet and gold crown band). They still wear the hiring team's colours.

## v4.47 (13 Nov 2026)
- **Changed:** the idle animation is back to v4.45's one-pixel crouch (the owner preferred it on a second look), and now covers every
  team, every alternative sprite set and the Star Players (Fancy Socks Morg and Your Mum included): crouched for 40% of a
  1.5-2.4 second breath, each player on their own timing. The Deathroller and the Pump Wagon stay still. Players lying down,
  moving or in the air don't move, and nothing changes in the quick test mode.

## v4.46 (13 Nov 2026)
- **Changed (trial, High Elves and Orcs):** the idle animation from v4.45 was working but too small to see on a phone (one pixel of
  a 32-pixel sprite is about one screen pixel). Each breath now sinks two pixels with an in-between pose on the way down and
  up (down, hold, up, then standing for half the breath), over 1.6-2.6 seconds, each player on their own timing.

## v4.45 (13 Nov 2026)
- **New (a trial, High Elves and Orcs only):** an idle animation. Each standing player alternates between their sprite and a slightly
  crouched copy of it (the body a pixel lower and the knees a pixel more bent), crouched for 40% of a 1.5-2.4 second "breath".
  Each player has their own timing, so they don't all move together. The crouched copy is made from each sprite automatically
  (no new drawings), so it works for every position and sprite set. Players lying down, moving or in the air don't do it, nor do
  Star Players; nothing changes for the other teams yet.

## v4.44 (13 Nov 2026)
- **Fixed:** players were drawn in team-list order, so one standing further up the pitch on screen (further back) could be drawn
  over the player in front of them, such as an Ogre's head disappearing under the feet of the player behind (the owner spotted
  it). They're now drawn back to front: the lower on the screen, the later they're drawn. A foul's stomp still goes on top.

## v4.43 (13 Nov 2026)
- **Changed (secret options):** Your Mum's special rule, Excellent Ball Handling, now starts "Her ball handling skills are
  legendary." on her unit panel and the shopping screen.

## v4.42 (13 Nov 2026)
- **Changed (secret options):** Your Mum's lipstick mouth is a little wider again (fitting an ogre), with a white tusk rising from
  each corner of her lower lip past the top lip, like Morg 'n' Thorg's.

## v4.41 (13 Nov 2026)
- **Changed back (secret options):** Fancy Socks Morg 'n' Thorg's glow is as it was in v4.39 again: the usual Star Player gold glow
  round him, with his socks lighting up blue and yellow in turn. (The "comet" in the v4.40 pictures was the pitch's centre-spot
  artwork behind him, not the glow.)

## v4.40 (13 Nov 2026)
- **Changed (secret options):** Fancy Socks Morg 'n' Thorg no longer has the Star Players' gold glow round his whole figure: only
  his socks glow, softly and in gold, pulsing slowly. Your Mum is more ogre-like: ogre skin, pointed ears poking out of her perm,
  a heavy brow, a big jaw and thick neck, broad shoulders, big arms and hands, sturdy legs, and drawn at full size instead of
  small (the lipstick mouth, pearls, outfit and handbag are unchanged). She also gains Throw Team-mate.

## v4.39 (13 Nov 2026)
- **New (secret options):** Your Mum's special rule, **Excellent Ball Handling**: once per game, a pass she throws, the catch of a
  hand-off she makes, or a catch she makes succeeds on a 2+, whatever the modifiers (a natural 1 still fails). It's a button in
  the roll dialog ("★ Use Excellent Ball Handling"), offered when the roll would need more than 2+, like Jordell's Swift as the
  Breeze. Once used, it isn't offered again that match.

## v4.38 (13 Nov 2026)
- **Changed (secret options):** Fancy Socks Morg 'n' Thorg's grin is now closed-lipped with a couple of tusks at each corner (as
  on the miniature), not a full row of teeth. Your Mum's mouth is a little smaller, a bright red lipstick shape with a cupid's
  bow and only a few teeth showing, and she now wears a sleeveless top in the team's colours, a short skirt, bare legs and red
  heels (still with her pearls, specs and handbag).

## v4.37 (13 Nov 2026)
- **New (secret options):** two more options in the secret menu. Like the others, they're only for your side in an exhibition
  match against the computer.
  - **Fancy Socks:** a Morg 'n' Thorg you hire gets a new look based on the owner's painted miniature: bald and grinning, a cream
    shoulder pad, a spiked gauntlet and sword, a horned skull on his chest, blue shorts and blue and yellow striped socks above
    iron-shod boots. The socks glow, pulsing blue and yellow. He also gains Hypnotic Gaze.
  - **Your Mum:** a Star Player any team can hire for 30k: MA 5, ST 2, AG 3+, PA 4+, AV 8+, with Dirty Player, Fend,
    Monstrous Mouth, Pro, Strip Ball, Sure Feet, Sure Hands and Tackle. She's drawn small: a grey-streaked perm, specs, pearls, a
    cardigan in the team's colours, a handbag and a very large mouth. She's only offered on the exhibition shopping screen (never
    in leagues, tournaments, Matched Play or the Team Builder), so she's never saved to a team. With the option on, your side
    always has at least 30k to spend, so she can be hired even when there's no other gold.
- **Fixed:** since v4.36 an empty coach card showed in the top-left corner during matches that weren't training matches.

## v4.36 (13 Nov 2026)
- **New: Training mode.** A "Training" button on the main menu opens the match set-up with Team 2 as the computer and a new
  "Training" option ticked (it can also be ticked for any exhibition match on this device). In a training match a coach explains
  the rules as you play:
  - **Rolls:** the roll dialog shows why that score is needed (e.g. "Agility 3+ · −1 for 1 opponent marking the square they
    step into → you need 4+"), the chance with and without a skill or team re-roll, what a fail would mean, and a warning
    when a fail would cost players who haven't acted yet.
  - **Blocks:** the block dialog shows each side's Strength with assists (who is assisting, and who can't because they're
    marked), why that many dice and who picks, what each rolled face would do for these two players (Block, Dodge, Tackle,
    Wrestle, Stand Firm, Juggernaut, Strip Ball, the ball carrier), and the coach's pick when it's your choice.
  - **The coach card** over the pitch: why the ball bounces (dropped, not caught, a failed pick-up, landed on a player lying
    down...), throw-ins, kick-offs and touchbacks, accurate and inaccurate passes, armour and injury rolls, turnovers,
    touchdowns, the computer's rolls and blocks, and a tip at the start of each of your turns. The first time each comes up it
    gives a longer lesson. Notes can be stepped back through, and the card can be hidden (tap "🎓 Coach" to bring it back).
  - The computer plays a little slower in training matches, to give time to read. A saved training match carries on in
    training when resumed. Nothing changes in other matches.

## v4.35 (11 Nov 2026)
- **New:** a line on the title screen, above the version number, saying BludBowl is an unofficial, free, non-commercial fan
  project and that Blood Bowl is a trademark of Games Workshop Limited, with no affiliation or endorsement. It's hidden on
  the Settings and Exhibition screens, like the version number.
- **Licence:** BludBowl's own code is now under the GNU GPL, version 3 or later (`LICENSE`). The README explains the licence,
  the fan-project disclaimer, and what it doesn't cover (Games Workshop's IP, FUMBBL replay data in `ai-training/data/`,
  fonts and other third-party material).
- The browser tab's title shows the current version again (it had stayed at 4.23).

## v4.34 (6 Nov 2026)
- **Improved (AI):** two safeties (`dep1`): with the other side's carrier still in his own half, two defenders go just beyond his
  run this turn (his move plus three squares towards our end zone), three rows either side of him, straight after the screen.
  Strong coaches keep a couple of players back there (2.2 standing 5+ squares in front of him, the AI 0.9) and chase back less
  once he's past (1.44 defenders a turn, the AI 1.87). The change in position is small (chasing back 1.74 -> 1.63 a turn). Against
  v4.33: 288 matches, touchdowns 252-235, won 97, drew 97, lost 94; against BotBowl's bot (Humans, 96) won 62, drew 22, lost 12,
  touchdowns 107-34.

## v4.33 (6 Nov 2026)
- **Improved (AI):** the defensive screen (`flk1`) only covers the rows the other side's carrier could reach this turn (his move
  and two Rushes from his row), not the whole width of the pitch: on a break down one flank the far-side screen squares sent two
  defenders running back towards the other corner, out of the play (the owner saw it in play). Defenders heading 2+ squares away
  to the far side on a flank, with the carrier in our half: 0.44 -> 0.39 a turn, turns with two or more of them 12% -> 9% (FUMBBL
  coaches 0.46, 11%). Against v4.32: 288 matches, touchdowns 242-230, won 105, drew 91, lost 92; against BotBowl's bot (Humans, 96)
  won 56, drew 25, lost 15, touchdowns 98-37.

## v4.32 (6 Nov 2026)
- **Improved (AI):** the carrier's way forward (`lane1`). While our carrier still has to move, a team-mate's move, Blitz, foul,
  hand-off or pass that would shorten how far he can get (the fewest squares to go over the squares he can reach at least 70%
  safe, AIP `lanePr`) waits until after him. The owner saw it in play: a route to the end zone shut by the support stepping in
  round the carrier first. Against v4.31: 288 matches, touchdowns 240-232, won 105, drew 94, lost 89; against BotBowl's bot
  (Humans, 96 matches) won 55, drew 30, lost 11, touchdowns 102-32 (v4.31 over 288: 58% won, +0.66 touchdowns a match).
  Tried with it and dropped: free players screening the carrier's stopping square before assists and Blitzes (`scr2`): free
  paths 0.80 v 0.87 at the end of the turn, and with `lane1` level against v4.31 (touchdowns 237-237, won 99, lost 106).

## v4.31 (6 Nov 2026)
- **Improved (AI):** three changes that make the AI play more like strong FUMBBL coaches, released together:
  - the carrier's screen (`scr1`): once the carrier has moved, a spare player steps (without dice) to wherever it cuts the most
    free paths to him (opponents who could reach him without a dodge), near or far, before the cage. Coaches leave 0.27 such
    paths at the end of their turn, the AI 1.49 (now about 1.05), and keep the ball a round later 85% of the time (AI 69%, now 75%).
  - whom to Blitz (`bz5`): a player in our carrier's path, one tying up a player of ours, or one escorting their carrier is worth
    more, by the chance of knocking him down (the coaches' choices against everyone they could have Blitzed).
  - more Blitzes (`bz2`, and the general Blitz's bar 2, was 3, its route allowed down to 75% safe, was 90%): on defence a player is
    kept out of the screen to Blitz after it. The coaches Blitz in 80% of their turns, the AI in about half.
  Each alone was level against the AI without it (`scr1` over 864 matches, `bz5` 288, the Blitz package 576). Together, against
  v4.30: 288 matches, touchdowns 233-199, won 108, drew 89, lost 91, Turnovers 1253-1329, blocks 43.3 v 40.4 a match. Against
  BotBowl's scripted bot (Humans, 96 matches each): v4.30 won 57, drew 25, lost 14, touchdowns 103-42; with all three 63-17-16,
  110-35. Notes: `ai-training/README.md`, "The ball carrier's screen", "Whom the coaches Blitz", "More Blitzes, in full matches".

## v4.30 (6 Nov 2026)
- **Improved (AI):** the order of the blocks (`seq1`). Knocking a player over takes away his assist for the defender in our other
  blocks and frees our players he marks to assist, so a block that makes the blocks still to come better is taken first (its own
  value, plus 0.6 x its chance of knocking the target down x how much better those blocks get). The nearly safe blocks still come
  first. Against the AI without it: 288 matches, touchdowns 225-195, won 109, drew 90, lost 89, casualties 458-413; with `fol1`
  as well, another 288: touchdowns 191-195, won 89, lost 95, casualties 490-405. Over the 576: casualties caused 948-818 (that
  split by luck: well under 1%), results leaning positive but within luck.
- **Improved (AI):** follow-ups (`fol1`): after a block the AI follows up or stays put, whichever leaves its blocks still to come
  clearly better (the square decides which of them the blocker assists, and whom it marks); otherwise as before. 288 matches:
  blocks 40.4 v 38.7 a match, 3-dice 5.0 v 4.5, 2-dice 32.5 v 31.4, results level (won 96, lost 95).
- Both judged with the what-if tests as well (`seq1`: -0.4 +- 0.6 points per changed choice, too small to see one at a time).
  Tried and dropped: a wider assist set-up before blocks (`prep1`, -1.0 +- 1.0) and a Blitz on defence held back for after the
  screen (`bz2`, -0.5 +- 0.7). Notes: `ai-training/README.md`, "Blocks and Blitzes against the coaches".
- **Testing:** `tools/ai-whatif.js play --turn` plays the rest of that turn with the option's settings too (for changes that are a
  plan over several actions); positions from different collections get different ids. `tools/ai-match-jsdom.js` prints blocks
  by dice (3, 2, 1, defender picks).

## v4.29 (6 Nov 2026)
- **Changed (AI):** bashier blocking. The AI takes ordinary blocks with up to a 17% chance of a Turnover (was 12%; agile teams
  12%, was 5%) and worth 1.5 or more (was 2.5). Against the AI before, over 288 matches on 12 teams: casualties caused 489-411
  (that split by luck: about 1%), blocks 40.6 v 36.2 a match, Turnovers 1315-1229, results level (won 105, drew 87, lost 96,
  touchdowns 209-213). Good for tournaments that score casualties. Found with the what-if tests (v4.28): judged in its own
  positions, each block the change adds came out +0.9 points of win chance (+-0.9), over 167 positions. The limits are dials
  (`AIP` `blkTurn`, `blkAgile`, `blkMin`) like the late block's and the general Blitz's (`bzTurn`, `bzMin`, unchanged).

## v4.28 (6 Nov 2026)
- **Testing:** `tools/ai-whatif.js` judges one AI decision in its own positions. It saves real match positions where two AI
  settings would choose differently, then plays each choice out from the same position many times, to the start of the
  deciding side's next turn, where the outcome predictor (the neural network's value head, on the owner's PC) judges it. For
  it the game has a test hook (`window.AI_WHATIF`: look at the AI's decision, ask what other switches would choose, play
  something else), `SAVE.snapshot` is available to tests, and `AI.bridge.nnNow(team)` gives the position as the network sees
  it. No change to play: the hook does nothing unless a test sets it.

## v4.27 (6 Nov 2026)
- **Improved (AI):** players lying next to an opponent are stood up first (`stand1`), before the turn's blocks, when standing
  (no dice) gives one of our standing players an assist on that opponent (worth half a point of block value, and the block
  then at most 12% risk); the AI used to leave them to the end of the turn. Strong FUMBBL coaches open 41% of their turns'
  moves with a stand-up in place, nearly always (95%) next to an opponent (`ai-training/README.md`, "Moving before
  blocking"). Against the AI without it, over 288 matches on 12 teams: touchdowns 207-165 (a split that uneven by luck: 3%),
  won 103, drew 102, lost 83, turnovers 1249-1275, casualties 427-433. Tried and dropped on the way: standing up everyone
  lying next to an opponent first (24-36 touchdowns over 48), and lining up assists before the safe blocks (won 10, lost 22).
- **Testing:** `tools/ai-match-jsdom.js` plays every match in a fresh process (one process playing match after match slowed
  down steadily, from 28s to over 300s a match).

## v4.26 (6 Nov 2026)
- **Improved (AI):** a bashier end to the computer's turn (`blk1`). Once everyone else has moved, a player still next to an
  opponent throws the block if it's a good trade: at most a 20% chance of a Turnover and at least 40% of knocking the target
  down (typically a blocker with Block on a target with neither Block nor Dodge; any 2-dice block not yet taken), the best
  first, and not by our own ball carrier (a gap in the cage). Before that, a player with nothing better to do steps (without
  dice) to where an assist most improves one of those blocks: a 1-die block made a 2-dice one, or a poor one a good trade.
  From strong FUMBBL coaches, who throw most of their 1-die blocks at the end of the turn and pick them well
  (`ai-training/README.md`, "The coaches' 1-die blocks"). Against the AI without it, over 144 matches on 12 teams: won 47,
  drew 47, lost 50, touchdowns 96-100, turnovers 608-616, casualties 203-205 (level); 1-die blocks 3.1 a match (2.0 before),
  blocks 37.3 (36.8). Released as it plays more like the coaches without doing worse. The end-of-turn blocks alone (without
  the assists) cost about 20 extra Turnovers per 48 matches.

## v4.25 (5 Nov 2026)
- **New (testing only):** `AI.bridge.nnLabel({ op, arg })` gives someone else's choice (a FUMBBL coach's, say) as an index of
  the neural network's layout, for the position last loaded: a turn plan (player, action, square, or ending the turn), a route,
  a set-up placement, a block die, a push or kick square, and the yes/no and player choices. With the replay viewer
  (`FREP.parse`) and `nnRecord`, this turns FUMBBL replays into training examples, each with what BludBowl's own AI would have
  done in that position: 288 replays (now in `ai-training/data/fumbbl-replays/`) gave 55,208 coach decisions. Nothing
  changes in play.

## v4.24 (5 Nov 2026)
- **New (testing only):** the AI's decision service (`AI.bridge`) can describe each of its decisions the way a neural network sees them, and let a network answer instead of the AI. `nnLayout()` gives the fixed layout (version `bludbowl-nn-v1`): the deciding team always attacks the same way, a 28x17 grid (the pitch and the crowd), a table of up to 16 players a side (state, characteristics, 110 skills), the match situation, and every choice as one number: a turn plan (player, action, square), the route before a Blitz, Foul, Hand-off or Pass, each set-up placement, re-rolls, block dice, pushes, follow-ups, kick, touchback, Apothecary and interception (115,696 in all), with the legal ones listed alongside the success chance and block dice for each. `nnRecord()` returns the AI's answer plus each decision in that form, labelled with what the AI chose; `nnObs()` and `nnDecode()` let a network choose and turn its choice back into the AI's own answer, so it plays through the same bridge. The bridge also takes the score. `tools/bridge-server.js` records when asked (`record: true`); the BotBowl bot (`tools/botbowl/bludbowl_bot.py`) sends every question through one `ask()`, which can record or be answered by a network. First network trained on 4,000 recorded BotBowl matches (all 30 teams), against BotBowl's scripted bot over 112 matches: won 55, drew 30, lost 27, touchdowns 91-50 (BludBowl's own AI on the same matches: 64-25-23, 108-53). Nothing changes in play.

## v4.23 (1 Nov 2026)
- **Fixed (testing only):** the Blitzes BotBowl refused from BludBowl's AI. A player who had taken root (Take Root) or lost their tackle zones (Bone Head, Really Stupid, Hypnotic Gaze) wasn't marked as such, so a rooted Treeman kept being planned to Blitz; the decision service now takes both. And some of BludBowl's Blitz plans pick their target at the end of the move, where Season 3 declares it first: the bridge now names the standing opponent nearest where the move ends. 24 matches afterwards (Orc, Dwarf, Skaven): every answer played as given. Nothing changes in play.

## v4.22 (31 Oct 2026)
- **Improved (testing only):** the AI's decision service (`AI.bridge`) now takes any team: it switches BludBowl to the teams' races, matches each player to BludBowl's position (by name, else the nearest characteristics) with BludBowl's own skill and trait names, and names the team-mate for a Throw Team-mate. The BotBowl bot (`tools/botbowl/`) plays Stab, Projectile Vomit, Chainsaw, Hypnotic Gaze, bombs and Throw Team-mate, and `play.py --team orc` (any Season 3 team; needs BotBowl's team-expansion version) plays a mirror match with BotBowl's squads. Fixed: a turn that ended early (a touchdown, a turnover) left its moves queued, and the next set-up tried to play them. First results, 10 matches each against BotBowl's scripted bot: Orc won 6 drew 3 lost 1, Skaven 7-1-2, Dwarf 3-6-1, Wood Elf (20) 9-8-3. Nothing changes in play.

## v4.21 (31 Oct 2026)
- **Improved (testing only):** the AI's decision service (`AI.bridge`) also answers the Apothecary (the game's own call: how valuable the player is, how much match is left) and which player tries an interception, so BludBowl's AI makes those choices itself when it plays inside BotBowl. The BotBowl match runner (`tools/botbowl/play.py`) now gives the chance each result split is just luck. Nothing changes in play.

## v4.20 (31 Oct 2026)
- **New (testing only):** a decision service for BludBowl's AI (`AI.bridge` in index.html): load a position described from outside, ask for the turn plan (player, action, target and route) or any smaller decision (re-roll, block die, push square, follow-up, set-up, kick, touchback), and get the answer as plain data, worked out by the AI's own code. With `tools/bridge-server.js` (no browser needed) and `tools/botbowl/bludbowl_bot.py`, BludBowl's AI plays as a bot inside BotBowl Season 3. First 30 matches there against BotBowl's scripted bot: won 14, drew 7, lost 9, touchdowns 25-15. Nothing changes in play.

## v4.19 (31 Oct 2026)
- **New (testing only):** a second computer coach to measure BludBowl's AI against: the scripted bot from BotBowl Season 3 (github.com/dhillier/botbowl-season3), ported decision for decision onto BludBowl's moves and odds, quirks included: its priority list each activation (stand up marked players, score at 70%+, hand-offs, safe blocks, pick-ups, receivers, Blitz, cage, assists, towards the ball, risky blocks), its re-roll and block-dice rules, first push square, always follow up, always the Apothecary, its Wedge/Zone set-ups and kick to the middle. It only plays when a test run asks for it (`--newp '{"brain":"botbowl"}'`); nothing changes in normal play. First result, 100 Human v Human matches: BludBowl's AI won 48, drew 31, lost 21, touchdowns 86-48 (not luck). The bot blocks far more (50 a match v 27) and causes more casualties, but scores far less.

## v4.18 (30 Oct 2026)
- **Fixed:** when a block pushed a player onto the loose ball, the ball bounced straight away and the follow-up was asked afterwards, so the ball could come to rest in the empty square the blocker then followed up into, and stay there under them with no catch or pick-up. The rules say the follow-up is decided before any other dice are rolled: now the blocker follows up (or not) first, then the ball bounces, and if it bounces onto them they try to catch it.

## v4.17 (30 Oct 2026)
- **Changed:** the kick-off close-up replays (v4.15) have their own setting, Settings > Kick-off replays, off to start with; it only applies with Replays on. They're still recorded in saved matches, so switching it on shows them there too.

## v4.16 (30 Oct 2026)
- **New:** Kick Team-mate gets its own close-up replay (it had none in a match, and FUMBBL replays showed it as a throw): the team-mate is lined up at the kicker's feet, the run-up and the boot ("BOOTED!"), a higher flight off the ground, then the landing, crash or crowd as for a throw. A fumbled kick shows the team-mate booted into the turf where they stand. In matches, in I Like to Watch (FUMBBL marks these throws as kicked) and in saved matches.
- **Fixed:** in FUMBBL replays, a thrown or kicked team-mate who was knocked out or hurt and carried off was shown going "into the crowd".

## v4.15 (30 Oct 2026)
- **New:** kick-offs get a close-up replay, like passes, thrown team-mates and bombs: the kicker's boot, the ball high in the air with the camera following it up, then the catch, drop, bounces or touchback. In a match it plays once the ball has come down, before the receiving team's first turn (with the Replays setting on). In I Like to Watch it's built from FUMBBL's kick-off (the kicker is the one who used Kick, or else the kicking team's player nearest the middle), and saved matches in My matches keep theirs too.
- **Fixed:** in FUMBBL replays, the close-up of an inaccurate pass (a Hail Mary is always one) went black. FUMBBL puts the ball on the target square before it scatters, and the viewer took that as the landing square, in a form the close-up couldn't draw. It now lands where the ball really came down, and a player catching it there is shown catching it.
- **Fixed:** in a match, a Hail Mary thrown well was replayed as an accurate pass (it always scatters), and the log said "Accurate pass targeting undefined!" for a Hail Mary to an empty square.

## v4.14 (29 Oct 2026)
- **Changed:** full screen not working turned out to be Chrome itself: it had stopped answering full-screen requests from any page, and fully closing and reopening Chrome fixed it. The detailed diagnostic note from v4.12-4.13 is replaced by a plain one: if the full-screen button gets no answer, it says Chrome isn't responding and suggests closing and reopening it. (The one-request-at-a-time change from v4.13 stays.) The test page fstest.html is removed.

## v4.13 (29 Oct 2026)
- **Fixed (we hope):** full screen getting no answer at all from Chrome on Android. After a match or replay the main menu asks for full screen on your first tap, so tapping the full-screen button there sent two requests in one tap, and the game asked again on every tap while one was still waiting. Now only one request is ever waiting at a time, and a tap on the full-screen button is left to that button.
- **Improved:** the note when full screen doesn't come on now also says how many requests were sent and answered, whether the page had focus, and whether you'd come back to the menu from a match or replay; if the browser answers late, the note adds that.

## v4.12 (29 Oct 2026)
- **Improved:** when the full-screen button doesn't end in full screen, a note at the top of the screen says what happened (whether the browser answered, said no, or thought the game was already full screen, and whether the screen-on lock was held), to track down why full screen stopped working on one phone. The full-screen messages now show over the menus and matches alike.

## v4.11 (29 Oct 2026)
- **Improved:** when the browser refuses full screen, the message now quotes the browser's own reason, to help track down why full screen stopped working on one phone.

## v4.10 (29 Oct 2026)
- **Fixed:** a league or career match's save was deleted at full time, but its result is only recorded later, from the match summary (Main Menu) or the post-match report (Finish & save). If the game closed in between, the match was lost and had to be played again. Now it stays saved, marked as finished, until the result is recorded. The main menu's saved-match card says "full time: the result isn't recorded yet", and Resume goes straight back to the match summary to finish it. Exhibitions and tournament matches (whose results are recorded at the final whistle) work as before.
- **Improved:** the full-screen button now says why when the browser won't go full screen (some browsers, such as an app's built-in browser that opens a link, or an iPhone, don't allow it), instead of seeming to do nothing.

## v4.09 (29 Oct 2026)
- **Fixed:** the top bar cut off whatever didn't fit across the screen, so a bigger text size (the Aa button) pushed its buttons off the side, Aa itself included, leaving no way to make it smaller again. On a landscape phone the End Turn and fullscreen buttons were already cut off at the normal size. The top bar is now only ever as big as fits the screen's width (the other panels and pop-ups still take the size you pick), so every button stays in reach.
- **Improved:** tapping Aa shows the size it has switched to for a moment (Auto, 100%, 125%... 200%, then back to Auto).

## v4.08 (29 Oct 2026)
- **Improved:** Settings > Back up & restore now includes your saved replays (My matches) in the backup file. Restoring a backup adds its replays to My matches and keeps any already there ("Undo the last restore" leaves them too). Older backups, without replays, still restore as before.

## v4.07 (29 Oct 2026)
- **Changed:** I Like to Watch's line on the main menu now reads "Replay your saved matches, or any match from fumbbl.com", and its window explains both: your own matches in My matches (saved at full time, or a match file someone sent you), or a FUMBBL match by its number. The list heading is now "Pick a match", as it holds My matches as well as the featured FUMBBL ones.

## v4.06 (29 Oct 2026)
- **Removed:** the BludBowl epics list in I Like to Watch > Our picks (and the epic/ folder behind it). Saved matches, and match files someone sends you (added with "＋ Add a match file…"), are all kept in My matches instead.

## v4.05 (29 Oct 2026)
- **New:** recorded matches (My matches) now keep the coaches' decisions, shown in the game's own windows with the answer picked, as for FUMBBL replays: re-rolling a failed roll or accepting it (team re-roll or Pro), re-rolling the block dice, every question the game asks a coach (Apothecary, Wrestle, Diving Tackle, Stand Firm, bribes, Desperate Measures, picks from several options...), and who won the coin toss and whether they chose to kick or receive.
- **New:** recorded matches keep the close-up action replays of passes, thrown team-mates and bombs, and play them in I Like to Watch (with the Replays setting on, at ½× to 2×). They're recorded even in a match where the computer plays both sides, where they aren't shown live.
- **New:** a saved match says what kind of match it was: Exhibition, Career match, "League: <league name> · Round 3" (or Semi-final, Third-place match, Final, Friendly), "Tournament: <cup name> · Quarter-finals" (or Final, or a Swiss round), plus Sevens, Online, and "after extra time" or who won on penalties. It's shown in the My matches list and kept in the exported file.
- **New:** I Like to Watch > Our picks starts with **BludBowl epics**: matches played in BludBowl that are picked out as worth watching, kept with the game (the epic/ folder). Send one in by exporting it from My matches. (The list is empty until the first is added.)

## v4.04 (29 Oct 2026)
- **New: My matches.** Every match you play (or watch the computer play) is now recorded quietly as it goes, in the same form as a FUMBBL replay. Nothing is kept unless you ask: at full time the match summary has a "💾 Save this match" button, so you can decide afterwards whether it was one worth keeping. Saved matches go in a new **My matches** tab in I Like to Watch, where each one can be:
  - **watched** on the pitch like a FUMBBL replay (same team colours, pitch and format, Sevens included), with the moves, falls and injuries, the ball, score and turns, each player's action, the rolls and re-rolls, block dice, armour and injury rolls, kick-off events, skills and touchdowns;
  - **shared or exported** as a small file (about 15-20 KB): the phone's share sheet where it has one, otherwise a download. Anyone with BludBowl can watch it with "Open a file…", or keep it with "＋ Add a match file…" in My matches (FUMBBL replay files can be kept there too);
  - **deleted** (tap twice).
  
  Saved matches stay on this device only; nothing is shared unless you export it. A match resumed from a save is recorded from the point it was resumed. On a two-device match, the host's device keeps the recording. Still to come: the coaches' decisions (re-roll or not, follow up...) and the close-up pass replays in recorded matches, and a list of epic matches to watch.

## v4.03 (29 Oct 2026)
- **Fixed:** in I Like to Watch, a skill that needs a roll to work (Steady Footing, Regeneration, Dauntless, Foul Appearance, Jump Up, Leap, Shadowing, Hypnotic Gaze and the like) only gets its pop-up when the roll succeeds, as in the game. FUMBBL marks the skill as used before rolling for it, so a failed Steady Footing (it needs a 6) still popped up. The log no longer says "uses" for these either: the roll's ✓ or ✗ line says how it went.

## v4.02 (29 Oct 2026)
- **New:** I Like to Watch now has the game's close-up action replays: after a pass, a thrown (or kicked) team-mate or a bomb, the slow-motion 16-bit replay plays it from behind the thrower, just as in a normal match. Passes show the throw, any interception, the catch or drop, the bounces and throw-ins; thrown team-mates their flight and a safe or crash landing; bombs each throw (a caught bomb thrown on) and the blast. They follow the Replays setting, play at ½× to 2×, and can be tapped to skip.

## v4.01 (29 Oct 2026)
- **Improved:** in I Like to Watch, it's much clearer who is acting. As soon as a player's action starts, the game's action banner shows what they're doing and who they are ("⚡ Blitz · Mighty Zug #17", "👊 Block", "🏃 Move", "🤝 Hand-off", "💣 Bomb"…), a bobbing pointer and a pulsing gold ring mark them on the pitch, and for a block, blitz, foul or hand-off their target gets a red ring with a dashed line to it, before any dice are rolled. The camera keeps the action clear of the banner.

## v4.00 (29 Oct 2026)
- **Changed:** the version is now 4.00. Everything from v3.01 to v3.83 below is rolled into one short summary in the game's "What's new" (CHANGELOG.md); this file keeps every change in full.

## v3.83 (29 Oct 2026)
- **Improved:** the screen stays on while you watch a FUMBBL replay or a match where the computer plays both sides, so the phone doesn't dim or lock when nothing's been tapped for a while. It goes back to normal as soon as you leave. (Works in Chrome on Android and Safari on iPhone from iOS 16.4; the phone can still dim it in battery-saving mode.)

## v3.82 (29 Oct 2026)
- **Changed:** the "right between the legs!" voice is now about a tenth as common: it plays for 1 in 25 players Stunned (was 2 in 5), and as rarely among the crowd's reactions.

## v3.81 (29 Oct 2026)
- **Improved:** FUMBBL replays show the kick-off event the way the game does: a big announcement in the event's colour with its name, the roll and what it means (Blitz, High Kick, Cheering Fans, Pitch Invasion…).
- **Improved:** moves in FUMBBL replays are smooth: a player's run plays as one continuous walk (easing in and out at the ends) instead of hopping a square at a time.
- **Improved:** FUMBBL replays give more time to follow what's happening: a pause at the start of each player's action (to read who's acting and how) and a little more time between steps. The speed button now has a ½× setting as well (½× → 1× → 2× → 4× → 8×).

## v3.80 (29 Oct 2026)
- **Changed:** "Watch a FUMBBL Match" on the main menu is now called "I Like to Watch".
- **Fixed:** leaving a FUMBBL replay goes back to the main menu, not the title screen.
- **Fixed:** the match music now plays during a FUMBBL replay (when music is on), its mood following the game, in the home team's style.

## v3.79 (29 Oct 2026)
- **Improved:** FUMBBL replays now show the game's own notifications, as when you watch the computer play itself: the turn banner; the roll window ("DODGE REQUIRED!", the target and the chance) with the result on its button; the team re-roll window with the coach's answer lit up; the block window with both players squaring up, the dice, the one chosen and the clash; the choice window for skills, the apothecary and arguing the call; the big announcements for the coin toss, weather, TOUCHDOWN!, TURNOVER! (with why), half time, secret weapons and full time; the "player removed" notice for KOs, casualties and sendings-off; and skill pop-ups. Each stays up about as long as it does for the computer, and the replay waits for it. Above 2x speed the roll windows are left out and blocks use the small dice tray, so fast play stays fast. (These replace the replay's own decision cards.)
- **New:** tap a player in a FUMBBL replay to see their card: name, number, position and team, MA/ST/AG/PA/AV, skills (tap one for what it does), and whether they're prone, stunned, KO'd or holding the ball. Tap the grass to close it.

## v3.78 (29 Oct 2026)
- **Improved:** FUMBBL replays show the coaches' decisions the way the game asks you them: a card with the question and both answers comes up, then the one the coach chose lights up and the replay carries on. Re-roll a failed roll (with what was needed and rolled, and which re-roll was used) or accept the failure; re-roll the block dice; use a skill (Sidestep, Stand Firm, Dodge…); follow up after a block (shown briefly, as it comes up so often); use the apothecary; the coin toss; kick or receive; argue the call.
- **Fixed:** a FUMBBL replay is now played on the home team's own ground (as a league match is), instead of whichever pitch the team screen last showed.

## v3.77 (29 Oct 2026)
- **New:** Featured matches in Watch a FUMBBL Match, below the match-number box (which stays). "Recent top games" looks through FUMBBL's latest 150 or so matches and lists the best: close results, lots of touchdowns, bloody games and strong coaches first (with their ratings), Competitive division first. The list is kept for 20 minutes; ↻ looks again. "Our picks" is a hand-picked ten from the matches studied for the computer's play (five-touchdown thrillers, a bloodbath with Gnoblars flying, a seven-bomb Goblin game and more). A team filter shows only matches with that team. Tap a match to watch it.

## v3.76 (29 Oct 2026)
- **Improved:** FUMBBL replays show the block dice. Each block pops up a tray under the top bar with who's blocking whom, the dice rolled (the game's own die faces) and the one chosen ringed in gold, the others faded, plus "defender picks" when it was their choice; the same dice appear as little pictures in the match log. Blocks pause a moment longer so there's time to see them.
- **Improved:** the replay's camera now keeps the action in view when you're zoomed in: whoever is moving, both players in a block, the whole of a pass or kick, a hurt player or a bomb blast stay in the part of the screen the top bar, the log, the controls and the dice leave clear. It keeps the zoom you chose (widening for a long kick, then coming back), and leaves the view alone for a moment after you pan or pinch.

## v3.75 (29 Oct 2026)
- **Improved:** FUMBBL replays now look and sound like a match. Kick-offs sail through the air, passes, hand-offs and throw-ins fly in an arc, bounces hop, and thrown team-mates fly to where they land. Blocks show the attacker lunging in and the defender rocking back, with the result (POW!, Push, Both Down…) floating over them; armour breaks, KOs and casualties have their sounds, blood and a "KO", "CAS" or "DEAD" label, bombs explode, fouls stomp, and touchdowns get the crowd going. Re-rolls, pick-ups, catches, failed rolls and the referee's whistle have sounds too, and the replay waits for each flight or hit before moving on. (The sound follows the game's sound setting.) A scattering bomb is now called a bomb in the log, not the ball.

## v3.74 (29 Oct 2026)
- **Improved:** Watching a FUMBBL match now has a running commentary in the match log: each player's action and target, the block dice and which was picked, armour and injury rolls with the result (Stunned, KO'd, Badly Hurt, Seriously Injured with the injury, Dead), dodges, Rushes, pick-ups, catches, passes, bombs and other rolls with the number needed and rolled, re-rolls and the skills used, bounces, kick-off events, weather, send-offs and touchdowns. The label above the controls is now a turn picker: choose any turn of the match to jump straight to it, and the log shows that turn from its start.
- **Fixed:** team and player names from a FUMBBL replay are now shown as plain text everywhere, so a name containing web code can't do anything.

## v3.73 (29 Oct 2026)
- **New:** Watch a FUMBBL Match (main menu). Type a match number from fumbbl.com, or paste the match page's address, and the game downloads that match's replay and plays it on the pitch: players walk, fall over and leave injured, the ball moves, and the score, turns, re-rolls and weather tick over, with each player's action in the match log. Play/pause, step forward and back, jump a turn either way, speed (1x to 8x), a slider to go anywhere in the match, and ✕ to leave. Teams and positions are matched to BludBowl's own sprites; a team BludBowl doesn't have shows as plain tokens. You can also open a replay file saved from FUMBBL. (Stage 1: commentary on dice and blocks comes next.)

## v3.72 (29 Oct 2026)
- **Improved (computer):** Goblin Bommas and Snotling Fungus Flingas now throw their bombs. The bomber stays out of the blocks, cage and screens; when there's a bunch of opponents in range it throws as the last action of the turn, accepting the risk of a fumble the way strong human coaches do (the bomber is sent off at the end of the drive anyway). With nothing to throw at, it steps to 2-4 squares from the opposition, ready for next turn (a bomber can't move before throwing). About 1.5 bombs a match (before: about one every six or seven matches; strong coaches: 1.7). Results against the previous computer were level.

## v3.71 (29 Oct 2026)
- **Improved (computer):** teams built round Throw Team-mate (Ogres, Gnomes, Halflings, Goblins, Snotlings and others with a thrower) now actually throw their small players. When a good throw is on, the computer walks a Right Stuff player over to its thrower without risking any dice, keeps the pair back, and throws at the end of the turn: mostly up the pitch, sometimes onto an opponent or next to their ball carrier. It throws more readily on the last turn of a half, when a failure costs nothing. It throws about 1.4 times a match with these teams (before: almost never; strong human coaches: about 2). Results against the previous computer were level.

## v3.70 (29 Oct 2026)
- **Improved:** league and tournament matches now each keep their own save, alongside one exhibition match. You can leave a league fixture half played, play an exhibition or a tournament tie, and come back to it later: playing that fixture again offers to resume it, and the main menu's Continue Match card shows every saved match (use the arrows to pick one). Starting a new exhibition only asks about the saved exhibition. A saved league or tournament match whose fixture has since got a result (or gone) is marked so you can discard it. A league or tournament match saved before this update moves to its own slot by itself.

## v3.69 (29 Oct 2026)
- **Fixed:** the secret found in v3.68 played its sound but stayed hidden behind the title screen.

## v3.68 (29 Oct 2026)
- **Changed:** saved formations now belong to the race, not the team: any team of that race on this device shares them. There's one set for defence (when you kick) and one for offence (when you receive), picked automatically, and the label above the buttons says which. When a formation is loaded, players are matched by name and position first, then by position, then to whoever is the nearest kind of player (Move, Strength, Agility, Armour and skills), so a formation saved with one team fits another of the same race. Formations saved before this still show until you save over them.
- **New:** a secret. Tap "By SirSpoon" on the title screen eight times.

## v3.67 (29 Oct 2026)
- **Improved (AI):** on the last turn of a half the computer works harder to get the ball over the line. If its carrier's way in needs dodges or Rushes, it first blocks whoever is in the way, when that makes scoring likelier overall, before making the run (as strong coaches do). And if the carrier can't get there alone, it will now dodge or Rush to reach a team-mate who can take a hand-off or pass and run it in (before, it only looked for team-mates it could reach without any dice). Over 240 test matches against v3.66: 178-153 touchdowns.

## v3.66 (28 Oct 2026)
- **Improved (AI):** the computer now orders its turn like strong human coaches, safest first. When the thing it most wants to do is risky (a dodge, a Rush, picking up or handing off the ball, a foul), it first makes its blocks and its moves that need no dice, so if the risky part fails, fewer players lose their go. Before its ball carrier moves, it works out where the carrier will stop and moves team-mates into the cage squares round that spot first; the carrier steps in last. Its team re-rolls changed too: it now re-rolls a block or blitz on the other side's ball carrier that wouldn't knock them over, and treats a failed Rush as worth a re-roll (both things strong coaches do). Over 144 test matches against v3.65: 134-99 touchdowns, 57-39 wins.

## v3.65 (28 Oct 2026)
- **Improved (AI):** when the computer's ball carrier chooses where to stop, it now works out where each opponent could really get to next turn: their actual route round the players on the pitch, with the dodges they'd need to get out of tackle zones and their Rushes, using the game's own movement rules. Before, it simply counted every opponent within running distance as the crow flies, even ones walled off by its team. So it now stops where its team-mates are really between it and the opposition, as strong human coaches' carriers do. Over 144 test matches against v3.64: 150-120 touchdowns, 56-45 wins, and fewer turnovers.

## v3.64 (28 Oct 2026)
- **Improved (AI):** the computer now makes use of its line when it receives, as strong human coaches do. On a turn when the loose ball is in no danger it throws its good blocks first and picks the ball up afterwards, so knocking the markers over frees its players to move without dodging (before, it grabbed the ball first and then dodged players out of contact to build the cage). Agile teams (elves, Amazons) now block with a player who is already marked, instead of dodging away. With that in place it puts seven on the line when receiving (five for teams without many sturdy players). In testing, players starting next to an opponent blocked 59% of the time (strong coaches 58%, before 45%) and dodged away 8% (coaches 3%, before 16%), and the computer threw about 33 blocks a match instead of 30. Over 144 test matches against v3.63: 136-122 touchdowns, 43-40 wins, 204-172 casualties. Part of [#26](https://github.com/sirspoon/BludBowl/issues/26).

## v3.63 (28 Oct 2026)
- **Improved (AI):** the computer sets up for kick-offs more like strong human coaches (from 71 FUMBBL replays). Kicking, it puts three cheap linemen in the middle of the line and a screen two or three squares back across the whole width, instead of six players far back; it still drops deep when the other side has only one turn left in the half. Receiving, it puts five on the line instead of three, placed so each of the kickers' line players has two or three of ours next to it (two-dice blocks on the first turn), with its strongest players opposite the kickers' weakest, plus a player in each wide zone, two ball handlers just behind and a returner. It now also uses these set-ups when it's short of players. Over 48 test matches the results were level with the old set-ups (37-34 touchdowns, 16-14 wins). Part of [#26](https://github.com/sirspoon/BludBowl/issues/26).

## v3.62 (28 Oct 2026)
- **Fixed:** the close-up replay of a pass or Throw Team-mate now shows the ball bouncing where it really went. Before, after an off-target pass, a dropped catch, a fumble or a crash landing, the replay always bounced the ball off to one side, so when it zoomed back out the ball was somewhere else. The game now records each bounce and throw-in as it happens and the replay plays them back, including a throw-in from the crowd or a player catching the bouncing ball, and the replay ends over the ball's real square.

## v3.61 (28 Oct 2026)
- **Improved (AI):** the computer blocks more, as strong coaches do. Its strong players (ST 4+ or AV 10+) who aren't carrying the ball now nearly always follow up after a block, so they're in place to hit again next turn (before, they held back about half the time). Spare players also step in, without dice, to give an assist or to stand next to one of the defender's helpers and cancel theirs, so more blocks get two dice. In testing it threw about 30 blocks a match instead of 21. Over 144 test matches the results were level with the old AI (128-134 touchdowns, 41-43 wins).

## v3.60 (28 Oct 2026)
- **Improved (AI):** the computer's ball carrier now weighs up how well the rest of the team can protect it before choosing where to stop. It still makes breaks through gaps, but it counts only team-mates who can really get next to it this turn without dice (not anyone within range, as before). That support counts for more the more opponents could reach it. It now sometimes stops a square or two short so the team can surround it. In testing it left the carrier on its own less often after a run (33% of the time, down from 43%) and lost the ball the next turn a little less. Over 144 test matches it scored 136 touchdowns to 110 against the old AI and won 59 to 41.

## v3.59 (28 Oct 2026)
- **Improved:** online tournaments need the organiser online much less.
  - **Computer ties:** ties between two computer teams are now simmed as soon as their round comes up, so nobody waits for the organiser to do it.
  - **Results passed on:** at full time, the home player's device hands the result to the other player's too. Whenever two players in a tournament connect (any Play a friend match), they swap the results they're carrying. A result then reaches the organiser through whichever of them connects to the lobby first.

## v3.58 (28 Oct 2026)
- **New:** online tournaments can now be played. This is stage two.
  - **The draw:** the organiser taps Make the draw. Entries close and empty places go to computer teams drafted to the same budget.
  - **Two players meeting:** the home player gets **Host the match** and the away player **Join the match**. Both land in the Play a friend room with the code already set and their team picked, can chat, and the guest taps Ready. When the match ends, the home player's device sends the result to the lobby.
  - **A player against a computer team:** the player taps **Play** and plays it on their own device, and the result goes to the lobby.
  - **The organiser's controls:** quick sim computer-against-computer ties, and sim a tie between players that's stuck (tap twice).
  - **Rules:** a drawn knockout tie goes to extra time, then penalties, as in a normal cup.
  - **In the lobby:** everyone sees each round, the results, the Swiss table and the winner. A result made while the lobby was closed is sent when the player next connects.

## v3.57 (28 Oct 2026)
- **New:** online tournament lobbies (Online → Online tournaments). This is the first stage.
  - **Organising:** pick the game, a knockout cup or Swiss, the number of places and the budget. The lobby opens under a code like CUP-4821, with Copy code and Share link buttons.
  - **Joining:** players type the code or open the link on their own device, then enter one of their tournament teams. A team that spends more than the budget or breaks its tier's skill-point rules can't enter. Both the player's device and the organiser's check this.
  - **In the lobby:** everyone sees the players, their teams and who's online, with a group chat. The organiser can remove a player.
  - **Saved on each device:** the organiser can close the lobby and reopen it under the same code, and players reconnect on their own.
  - **Coming next:** making the draw and playing the ties from each player's device.

## v3.56 (28 Oct 2026)
- **Improved:** the Play a friend room (two-device matches) before kick-off:
  - **Both players side by side:** each one's name and chosen team, which updates as they pick.
  - **Ready:** the guest taps I'm ready, and the host's Start match unlocks once they have. Changing team takes the tick off again.
  - **Chat while you set up:** messages carry on into the match log once the game starts.
  - **Copy code** and **Share link** buttons by the room code. The link opens the game and joins the room straight away, so there's no code to type.

## v3.55 (28 Oct 2026)
- **New:** an **Online** button on the main menu brings together everything played with friends on their own devices: Play a friend (the old Two Devices), shared leagues, and a place for online tournaments (coming next). The League and Tournaments buttons are now for leagues and tournaments on this device. Shared leagues are listed on the Online screen, and New shared league starts one there.
- **Tournaments:** the budget is now one limit for every team, with new 1,300k, 1,400k and 1,500k options. Your own teams must fit it: if a team spends more, or breaks its tier's skill-point rules, it can't enter, and the reason is shown. If a team is changed after entering so it no longer fits, its ties can't be played until it's fixed.
- **Teams:** the Matched Play format is now called a Tournament team, and its budget can go up to 1,500k.

## v3.54 (28 Oct 2026)
- **Improved:** Chaos Chosen and Chaos Renegades now use the new detailed figures where another team already has them ([#13](https://github.com/sirspoon/BludBowl/issues/13)): the Troll, Ogre and Minotaur on both teams, and the Renegades' Rat Ogre, Orc, Skaven, Dark Elf and Thrower. The Beastman, Chaos Chosen, Renegade Human and Renegade Goblin keep their own looks.

## v3.53 (28 Oct 2026)
- **Improved:** the Nurgle team has new player figures in the detailed style, keeping their old look and colours ([#13](https://github.com/sirspoon/BludBowl/issues/13)). They're sickly pink, with weeping sores, buzzing flies, rusty olive armour and stained team shorts.
  - **Rotter:** a spiked, slitted olive helm and a drooling grin.
  - **Pestigor:** a goat head with curling horns, slotted eyes and a straggly beard.
  - **Bloater:** a vast pockmarked belly and a domed olive helm with a spike, steel visor and slit, sitting in a thick collar ring.
  - **Rotspawn:** a hunched pale brute with a boar-like face, great mossy antlers hung with bells, long dangling arms and yellow boils.

## v3.52 (28 Oct 2026)
- **Improved:** the Vampires have new player figures in the detailed style, keeping their old look and colours ([#13](https://github.com/sirspoon/BludBowl/issues/13)).
  - **Thrall:** fair-haired and tired, in a white shirt with a red neckerchief, with bite marks on his neck.
  - **Vampires:** pale, with red eyes, fangs, slicked black hair in a widow's peak, and tall-collared cloaks in the team colour falling open at the front. The Runner has a purple tunic and silver circlet, and the Thrower a dark waistcoat and cravat.
  - **Blitzer:** a horned cowl in the team colour and grey plate armour.
  - **Vargheist:** a hunched bat-beast with dark wings, big ears, red eyes and fangs.

## v3.51 (28 Oct 2026)
- **Improved:** the Lizardmen have new player figures in the detailed style ([#13](https://github.com/sirspoon/BludBowl/issues/13)). Their scales now have their own colours, and the team colours go on their loincloths and crests.
  - **Skink:** blue, with bulging yellow eyes, a wide grin, a frilled crest and a curling tail.
  - **Chameleon Skink:** mottled camouflage green, with turret eyes and a flicking tongue.
  - **Saurus:** blue with a pale belly, jaws wide open, and heavy gold Aztec armour: pronged shoulder plates, collar, bracers, thigh plates and a gem medallion.
  - **Kroxigor:** bigger and more armoured, with a crocodile's long blunt snout and raised eyes, a gold brow crown with a feather crest, huge gold shoulder plates and a jewelled chest plate.

## v3.50 (23 Oct 2026)
- **Improved:** the Snotlings have new, clearer player figures in the detailed style ([#13](https://github.com/sirspoon/BludBowl/issues/13)), drawn bigger so they're easier to make out: oversized heads, huge ears, toothy grins, iron pot helmets and team rags. The Underworld team's Snotling matches.
  - **Fun-hoppa:** bouncing on a big red-spotted mushroom.
  - **Stilty Runna:** perched on tall roped stilts.
  - **Fungus Flinga:** holding up a glowing mushroom to throw.
  - **Pump Wagon:** a rickety cart with Snotlings heaving the pump, a spiked roller and a team banner.

## v3.49 (23 Oct 2026)
- **Improved:** the Tomb Kings have new player figures in the detailed style ([#13](https://github.com/sirspoon/BludBowl/issues/13)), all with broad gold collars and white linen kilts.
  - **Skeleton:** a striped team headdress over a glowing-eyed skull.
  - **Thrower:** a tall white crown with a golden cobra, the ball held up.
  - **Blitzer:** a tall gold war-helm with a crest and cheek plates, and a gold breastplate banded in the team colours.
  - **Tomb Guardian:** a towering cracked sandstone statue with glowing eyes, a striped headdress and a braided beard.

## v3.48 (23 Oct 2026)
- **Improved:** the Chaos Dwarfs have new player figures in the detailed style ([#13](https://github.com/sirspoon/BludBowl/issues/13)).
  - **Hobgoblin:** lanky and grey-green, with big ears, a long nose, a floppy pointed hat and a ragged tunic.
  - **Sneaky Stabba:** crouched and hooded, sly eyes and a grin under the hood, a curved knife held low.
  - **Blocker:** a tall flared iron hat with gold bands, a curled black beard with gold rings and dark iron armour.
  - **Flamesmith:** fire roaring from his hands and the top of his hat, embers smouldering in his beard.
  - **Bull Centaur:** an armoured Chaos Dwarf rising from a bull's body, with bull horns on his hat.
  - **Minotaur:** a huge muscled bull-man with great horns, red eyes and a gold nose ring.

## v3.47 (23 Oct 2026)
- **Improved:** the Necromantic Horror team has new player figures in the detailed style ([#13](https://github.com/sirspoon/BludBowl/issues/13)).
  - **Zombie** and **Ghoul Runner:** the same looks as the Undead team's.
  - **Wraith:** a pale, glowing spectre with a wailing face and green eyes, its body thinning into a curling wisp, and a tattered team scarf.
  - **Flesh Golem:** a huge patchwork giant of mismatched stitched skin, with neck bolts, odd eyes, a team-coloured harness and a bolted iron plate.
  - **Werewolf:** a crouching grey wolf with yellow eyes, bared fangs, big claws and a shredded team shirt.

## v3.46 (23 Oct 2026)
- **Changed:** the Undead Ghoul Runner is back to his previous look ([#13](https://github.com/sirspoon/BludBowl/issues/13)).

## v3.45 (23 Oct 2026)
- **Improved:** the Undead have new player figures in the detailed style ([#13](https://github.com/sirspoon/BludBowl/issues/13)).
  - **Skeleton:** a grinning skull with a green glow in its sockets, a visible ribcage, tattered team pads and a ragged sash.
  - **Zombie:** grey-green and shambling with arms out, one staring eye, a stitched wound and a torn shirt showing ribs.
  - **Wight Blitzer:** a crowned black helm over a skull with glowing eyes, spiked pauldrons and a tattered tabard with a bone cross.
  - **Mummy:** huge and wrapped in bandages, with glowing eyes, a gold collar and scarab, and trailing bandage ends.

## v3.44 (23 Oct 2026)
- **Improved:** the Amazons have new player figures in the detailed style ([#13](https://github.com/sirspoon/BludBowl/issues/13)). They have sun-tanned skin, long dark hair and war paint, and wear gold torcs and armbands, team-coloured wrap tops and loincloths, and sandals.
  - **Eagle Warrior:** a crown of upright eagle feathers and a long braid.
  - **Python Warrior:** a green snake coiled round her head and another round her arm, the ball held up.
  - **Piranha Warrior:** a toothed blue fin crest and blue war paint across her eyes.
  - **Jaguar Warrior:** a spotted jaguar pelt worn as a hood and over her shoulders.

## v3.43 (23 Oct 2026)
- **Improved:** the Elven Union have new player figures in the slim, detailed style of the other elves ([#13](https://github.com/sirspoon/BludBowl/issues/13)). They wear sleek team-coloured jerseys with a trim V, small pads, white boots, white face masks and a white sash at the hip.
  - **Lineman:** long swept-back blond hair.
  - **Thrower:** a high ponytail, the ball raised.
  - **Catcher:** extra-long hair, arms up for the catch.
  - **Blitzer:** dark hair swept up like a flame, a full face mask, spiked pads and steel gloves.

## v3.42 (23 Oct 2026)
- **Improved:** the Skaven have all-new player figures in the detailed style ([#13](https://github.com/sirspoon/BludBowl/issues/13)), and the Underworld team shares them. They're hunched rat-men with long snouts, beady red eyes, small swept-back ears, grey-brown fur, crouched legs and long pink tails.
  - **Clanrat:** a ragged team-coloured tunic, a rope belt and iron shoulder pads.
  - **Thrower:** a leather cap and a sash, the ball held high.
  - **Gutter Runner:** dark rag wrappings and goggles, a team-coloured cloak over his shoulder and a dagger.
  - **Blitzer:** dark iron armour: a spiked helm, spiked shoulder plates with team-coloured rims, a layered breastplate and spiked rings on his tail.
  - **Rat Ogre:** a hulking, muscled beast with scarred pink chest muscles, an iron collar and warpstone growths.

## v3.41 (23 Oct 2026)
- **Improved:** the Dwarfs have all-new player figures in the detailed style ([#13](https://github.com/sirspoon/BludBowl/issues/13)): squat and broad with big braided beards. The Old World Alliance shares them.
  - **Lineman:** a banded steel helm with a nose guard and a brown beard with a gold ring.
  - **Runner:** a padded cap, a leather jerkin and a ginger beard in two braids.
  - **Blitzer:** a horned, gold-rimmed helm and a great grey-white beard over a dark iron breastplate.
  - **Troll Slayer:** bare-chested and tattooed, with a towering orange crest and a huge orange beard.
  - **Deathroller:** a spiked iron roller under a riveted team-coloured boiler with a glowing furnace, a smoking chimney and a goggled driver.

## v3.40 (23 Oct 2026)
- **Improved:** the Humans have all-new player figures in the detailed style ([#13](https://github.com/sirspoon/BludBowl/issues/13)), and the Old World Alliance shares them.
  - **Lineman:** a round steel helm with a team-coloured crest and nose guard, round shoulder pads and a breastplate.
  - **Blitzer:** a caged helm with a tall plume, spiked pads, a breastplate with a cross and heavy gauntlets.
  - **Catcher:** a leather cap and a numbered jersey, mid-stride with his arms out for the ball.
  - **Thrower:** an open helm, pointing downfield with the ball cocked back.
  - **Ogre:** a round bald head between huge spiked shoulder pads, a dark iron body with a team-coloured chest plate.
- **Improved:** new Halfling figures: curly hair, rosy cheeks and big hairy bare feet. The Hefty wears an American football helmet with his belly out, and the Catcher a headband and white gloves.

## v3.39 (23 Oct 2026)
- **Improved:** the Bretonnians have all-new player figures in the detailed style ([#13](https://github.com/sirspoon/BludBowl/issues/13)), in heraldic quartered tabards of the team's two colours.
  - **Squire:** a peasant lad in a broad iron kettle hat, with parti-coloured hose.
  - **Knight Catcher:** an open bascinet with a long streaming plume, a mail coif, a golden fleur-de-lis and gauntlets reaching for the ball.
  - **Knight Thrower:** visor raised, a short plume, the ball cocked back over his shoulder.
  - **Grail Knight:** a flat-topped great helm with a golden grail crest, huge plate pauldrons, a team-coloured cape and a grail on his tabard.

## v3.38 (23 Oct 2026)
- **Improved:** the Black Orc has a new figure in the detailed style ([#13](https://github.com/sirspoon/BludBowl/issues/13)): darker, murkier green skin than ordinary orcs, a black iron helm with great curved horns and a spike, spiked team-coloured shoulder plates, the jaw glyph down his front and a gold belt buckle. The Goblin Bruiser and Trained Troll already use the new Goblin and light blue Troll.

## v3.37 (23 Oct 2026)
- **Improved:** the Orcs have all-new player figures in the detailed style of the elves ([#13](https://github.com/sirspoon/BludBowl/issues/13)): hunched, shaded green brutes with heavy brows, red eyes and tusks, in riveted iron and the team's colours.
  - **Lineman:** a riveted iron helm, team-coloured shoulder plates and tabard.
  - **Blitzer:** a horned skull helm, spiked plates and bracers, and the orc jaw glyph on his tabard.
  - **Big Un:** the bulkiest, darker-skinned, in black iron with massive shoulder plates.
  - **Thrower:** a topknot, a leather vest, a big grin and a spiked ball held high.
  - **Goblin:** a floppy cap, big ears, a long nose, a sneaky grin and a ragged tunic.
  - **Troll:** the classic Blood Bowl Troll with light blue skin: huge floppy ears, a spiked helm, a fist raised in a spiked bracer, an iron gauntlet, a chain across his chest and a pot belly. The Underworld Denizens' Troll is the same figure.

## v3.36 (23 Oct 2026)
- **Improved:** the Wood Elves have all-new player figures, modelled on the official team and as detailed as the High and Dark Elves ([#13](https://github.com/sirspoon/BludBowl/issues/13)). The elves wear bodysuits in the team colour swirled with green vines, laced green boots, a belt with a blue gem and a red tabard.
  - **Lineman:** a carved green wooden mask, a red crest and a bark shoulder guard.
  - **Thrower:** long auburn hair with a leaf in it, the ball raised high.
  - **Catcher:** a shaved head with two long orange braids, leaping for the ball.
  - **Wardancer:** long hair, green antlers, a bare chest with vine tattoos and a green kilt.
  - **Treeman:** a tall, gnarled trunk with shaded bark, moss, a crown of leaves, glowing eyes and root legs.

## v3.35 (23 Oct 2026)
- **Improved:** the Dark Elves have all-new player figures, as detailed as the High Elves' ([#13](https://github.com/sirspoon/BludBowl/issues/13)). They're slim and pale with pointed ears, in black armour trimmed in the team's colours, and each position has its own look.
  - **Lineman:** a team-coloured helm with a tall silver blade crest and spiky shoulder plates.
  - **Blitzer:** a golden crescent crown and golden spines fanning up from his shoulders, with spikier armour and a green gem.
  - **Runner:** a shaved head with a tall topknot and light armour, caught mid-stride.
  - **Assassin:** a deep hood and cloak, a mask hiding all but glowing red eyes, and two daggers.
  - **Witch Elf:** a huge mane of pink hair, a bladed crest, black mail with a bronze skull, bare arms and legs, and a knife in each hand.

## v3.34 (23 Oct 2026)
- **Added:** a new pitch, **Khemri**, the Tomb Kings' home ground, with its own music ([#7](https://github.com/sirspoon/BludBowl/issues/7)).
  - **The pitch:** golden desert sand rippled by the wind, with half-buried sandstone blocks, bleached bones, skulls and scarab beetles. Lapis-blue lines and bands of painted hieroglyphs run along the sides, and a winged sun disc with two cobras sits in the middle.
  - **Behind the block clashes:** a blazing sun over the pyramids, with vultures circling. Sandstone terraces under a painted cornice are packed with skeletons in striped headdresses and mummies, with painted papyrus columns, two great temple pylons framing the gate, an obelisk and braziers.
  - **The music:** Egyptian, in the Hijaz scale. A reedy mizmar playing a snake-charmer riff, a breathy ney, an oud, darbuka drums in the maqsum rhythm, a riq, finger cymbals, a sistrum and a drone, with the priests of the dead humming and bones rattling. Its referee taunt is the mizmar with the oud, ending on finger cymbals and a rattle of bones.
  - **Pitch menus:** Khemri can also be picked from the Pitch menus. The Tomb Kings were on the Graveyard before.
- **Changed:** the Snotlings now play at home on Mossy Flagstones, the Goblins' caves, instead of Muddy Grass.

## v3.33 (23 Oct 2026)
- **Added:** a new pitch, **Mootland Green**, the Halflings' home ground, with its own music ([#7](https://github.com/sirspoon/BludBowl/issues/7)).
  - **The pitch:** a bright village green mown in a check, dotted with daisies, buttercups and clover, with a great painted pie in a ring of wildflowers in the middle.
  - **Behind the block clashes:** gently rolling hills with hedgerows, trees and a windmill, and a stadium dug into grassy banks like hobbit holes, with round coloured doors, round windows with flower boxes, and chimneys smoking out of the turf. Rosy-cheeked halflings fill the terraces with ale and drumsticks, under bunting, behind a picket fence and a table of food. Off to one side, a huge stew pot bubbles over a fire while a halfling cook stirs it.
  - **The music:** a jolly folk polka. An oom-pah tuba and squeezebox, a fiddle and tin whistle, spoons, a bodhran and clapping, pots and pans clanging, the stew pot bubbling and the halflings shouting HEY! Its referee taunt is the whistle and squeezebox with spoons, ending on a pot clang and a HEY!
  - **Pitch menus:** Mootland Green can also be picked from the Pitch menus. The Halflings were on Muddy Grass before.

## v3.32 (23 Oct 2026)
- **Added:** a new pitch, **Frozen Fjord**, the Norse home ground, with its own music ([#7](https://github.com/sirspoon/BludBowl/issues/7)).
  - **The pitch:** snow, trampled to slush in places with frozen grass showing through, with glassy ice sheets, footprints and glittering frost. The lines are painted red, with a red valknut in a ring of runes in the middle.
  - **Behind the block clashes:** a frozen fjord at dusk, with a green and violet aurora that slowly shimmers and drifts, snowy peaks and falling snow. Longships are moored either side. A snow-roofed longhouse grandstand carved with dragon heads is packed with horned, bearded Norse waving axes and drinking horns, behind a row of painted round shields, with raven banners and braziers.
  - **The music:** death metal. Blast beats and double kick, tremolo-picked guitars, guttural growls and raspy shrieks, war horns, the gang roaring HEY! and the wind howling. Its referee taunt is power-chord stabs with HEYs, ending on a growl and a war horn, at the music's own pace.
  - **Pitch menus:** Frozen Fjord can also be picked from the Pitch menus. The Norse were on Muddy Grass before.

## v3.31 (23 Oct 2026)
- **Fixed:** on Orc Shantytown, the music's taunt at the referee after a sending-off dropped to half speed, because the music is so fast. It now plays at the music's own pace, and the band keeps driving underneath it instead of dropping back.

## v3.30 (23 Oct 2026)
- **Added:** a new pitch, **Altdorf**, the home ground of the Humans, Imperial Nobility and the Old World Alliance ([#7](https://github.com/sirspoon/BludBowl/issues/7)).
  - **The pitch:** Muddy Grass, with Sigmar's twin-tailed comet painted in the middle in white and gold.
  - **Behind the block clashes:** the city stadium in Altdorf. A covered timber grandstand is packed with fans in feathered caps and bobble hats, some singing and holding up scarves, with Imperial griffon and comet banners hanging from the roof and coloured boards along the front. Behind it rise the timber-framed houses of the city with smoking chimneys, the spire of the Temple of Sigmar topped by a golden comet, and the palace tower flying the Imperial flag.
  - **The music:** the same as Muddy Grass: the supporters' band, the terraces chanting, and their taunt at the referee.
  - **Pitch menus:** Altdorf can also be picked from the Pitch menus. These teams were on Muddy Grass before.

## v3.29 (23 Oct 2026)
- **Added:** a new pitch, **Ziggurat**, the Chaos Dwarfs' home ground, with its own music ([#7](https://github.com/sirspoon/BludBowl/issues/7)).
  - **The pitch:** a temple court of fired-clay tiles, one a square, blackened with soot and dusted with ash, a few cracked and glowing. Blue glazed brick bands with gold rosettes run along the sides, and Hashut's bronze bull head sits in the middle in a ring of rosettes.
  - **Behind the block clashes:** Hashut's great ziggurat with furnaces glowing on every tier, fire bowls on its corners and a blaze in the temple on top, between smoking volcanoes and furnace chimneys. In front are blue glazed walls in the Ishtar Gate style, with stepped battlements, fire bowls and gold bulls striding towards the gate. Brick stands are packed with Chaos Dwarfs, many in great flared hats with curling horns, and hobgoblins. Winged-bull lamassu guard the gate, and tall braziers blaze along the front.
  - **The music:** heavy, oppressive industrial doom. Crushing low guitars grinding from E to F, enormous slave drums, forge hammers, roaring furnaces, steam, chains and the whip, bull horns, and the priests of Hashut chanting in an ancient eastern scale. Its referee taunt is the priests chanting over hammer blows, ending on a bull horn and a doom chord.
  - **Pitch menus:** Ziggurat can also be picked from the Pitch menus. The Chaos Dwarfs were on Mossy Flagstones before.

## v3.28 (23 Oct 2026)
- **Added:** a new pitch, **Bretonnian Castle**, the Bretonnians' home ground, with its own music ([#7](https://github.com/sirspoon/BludBowl/issues/7)).
  - **The pitch:** a lord's tourney lawn, mown in stripes a square wide, with daisies and clover. The arms of Bretonnia are painted in the middle: a blue and red shield with a golden fleur-de-lis.
  - **Behind the block clashes:** a castle stadium on a summer's day. Tiered grandstands painted in heraldic colours are packed with peasants, knights and ladies in tall pointed hats, behind a barrier hung with knights' shields. Behind them is a crenellated wall with more spectators, fleur-de-lis banners and bunting, and round turrets with pointed blue roofs and fluttering flags. The players come out through the gatehouse, under the royal box where the king sits. Green hills rise beyond, with a far-off castle on one.
  - **The music:** a courtly dance for tourney day. A fingerpicked lute leads, with a recorder and a reedy shawm on the tune, a tabor and tambourine, a hurdy-gurdy drone, and herald trumpets sounding fanfares. Its referee taunt is played on the trumpets with the lute and tabor.
  - **Pitch menus:** Bretonnian Castle can also be picked from the Pitch menus. The Bretonnians were on Muddy Grass before.

## v3.27 (23 Oct 2026)
- **Added:** a new pitch, **Plague Garden**, Nurgle's home ground, with its own music ([#7](https://github.com/sirspoon/BludBowl/issues/7)).
  - **The pitch:** rotten, sickly green turf with dark mire, a few pools of bubbling slime, green spotted toadstools, patches of rot crawling with maggots and the odd fly. The Mark of Nurgle (three rings around a fourth, grinning) is daubed in dripping slime across the middle.
  - **Behind the block clashes:** a foggy yellow-green garden of dead trees and giant toadstools. A sagging, mossy timber stand is packed with bloated cultists and one-horned plaguebearers, with nurglings clambering along the rail. There are tattered banners, a plague bell on a crooked gallows, a cauldron bubbling over with green fumes, and swarms of flies.
  - **The music:** slow, gloomy doom. Sludgy guitar chords over a heavy half-time beat, a wheezing out-of-tune harmonium, a cracked plague bell and plague monks droning a dirge. Slime bubbles and squelches, and flies buzz everywhere: swarms drifting from side to side, a buzzing drone on the chords, and flies swooping past at the big moments. Its referee taunt is the harmonium and monks, ending on the bell and a doom chord.
  - **Pitch menus:** Plague Garden can also be picked from the Pitch menus. Nurgle was on Brimstone before.

## v3.26 (23 Oct 2026)
- **Added:** a new pitch, **Ogre Wastes**, the Ogres' home ground, with its own music ([#7](https://github.com/sirspoon/BludBowl/issues/7)).
  - **The pitch:** sun-baked sand and grit, scattered with rocks and pebbles, cracked dry earth, dead scrub and bleached bones. The Great Maw is painted in red ochre across the middle: a gaping round mouth ringed with fangs.
  - **Behind the block clashes:** a two-tier wooden palisade stadium under a hazy sun and snowy mountains, packed with ogres (some with long droopy moustaches) and gnoblars squeezed in between or riding on shoulders. Tall red, gold and black banners in the eastern style hang from crossbars, with horsetail standards, yurts at each end, heaps of roast haunches and beer barrels, and a whole beast turning on a spit, with gnoblars raiding the food.
  - **The music:** loud eastern folk-metal from the steppes. Great war drums and gongs, a horsehead fiddle, a throat singer droning with a whistling melody in his overtones, distorted guitars and a kit at a gallop, and the ogres grunting HUR! and bellowing the chorus. Its referee taunt is played on the fiddle over war drums, with HURs and a gong to finish.
  - **Pitch menus:** Ogre Wastes can also be picked from the Pitch menus. The Ogres were on Muddy Grass before.

## v3.25 (23 Oct 2026)
- **Added:** a new pitch, **Dwarf Hold**, the Dwarfs' home ground, with its own music ([#7](https://github.com/sirspoon/BludBowl/issues/7)).
  - **The pitch:** the polished stone floor of a great hall deep underground. Each square is its own slab, dark granite and veined marble in turn, edged with bronze. Bands of gold runes run along each end, and in the middle is a gold rune circle with an ancestor's face in a winged helm.
  - **Behind the block clashes:** a vast hall with carved pillars, burning braziers and red banners with gold hammers. Two dwarf king statues stand either side of a rune-lit great gate. Stone stands of dwarf fans (helmets, horns, beards of every colour, a few tankards raised) fill each side, and an ale stall with kegs, a barkeep and a foaming-tankard sign stands at the end of one.
  - **The music:** a deep dwarf choir, anvils ringing out a smith's rhythm, war drums, horns and the forge's bellows, all echoing round the hall. The choir hums when it's calm, chants HUM… HA! on the march and sings a hymn in the chorus. Its referee taunt is sung by the choir, with anvil strikes and a horn to finish.
  - **Pitch menus:** Dwarf Hold can also be picked from the Pitch menus. The Dwarfs were on Mossy Flagstones before. Chaos Dwarfs stay there.

## v3.24 (23 Oct 2026)
- **Added:** a new pitch, **Orc Shantytown**, the home ground of the Orcs and Black Orcs, with its own music ([#7](https://github.com/sirspoon/BludBowl/issues/7)).
  - **The pitch:** trampled almost bare and thick with mud, strewn with bones, skulls, broken planks, scraps of rusty iron and dried blood. A great cream-painted orc glyph covers the middle: a lopsided skull with a zig-zag jaw.
  - **Behind the block clashes:** a two-tier stadium of rusty corrugated iron packed with green orcs, some waving choppas. Fat stone idols of Gork (red-eyed and glaring) and Mork (green-eyed and squinting) stand at either side, with a scrap watchtower flying a war banner, skull totems, a bonfire and smoke rising.
  - **The music:** loud, fast, shouty orc punk. Distorted power chords hammered out in eighths, a pumping bass, a thrashing drum kit, and a gang of orcs shouting OI! OI! OI!, roaring WAAAGH! and chanting the chorus. Its referee taunt is power-chord stabs with OI!s and a WAAAGH! to finish.
  - **Pitch menus:** Orc Shantytown can also be picked from the Pitch menus. The Orcs and Black Orcs were on Muddy Grass before.

## v3.23 (23 Oct 2026)
- **Added:** a new pitch, **Black Ark**, the Dark Elves' home ground, with its own music ([#7](https://github.com/sirspoon/BludBowl/issues/7)).
  - **The pitch:** the deck of a floating fortress at night. Blackened planks run the length of the pitch, with iron nails, gratings over the hold, coiled ropes, mooring rings, chains along the sidelines, salt streaks and wet patches, and faint violet runes in the end zones.
  - **Behind the block clashes:** a moonlit sea, and the Ark's black spires with violet-lit windows and purple pennants.
  - **The music:** a dark sea shanty in D minor. A wheezing concertina, the crew chanting "heave… ho" and singing the tune, a booming oar-drum, rattling chains and low strings, with the hull creaking, waves, gulls and a distant ship's bell. Its referee taunt is played on the concertina with the crew singing along.
  - **Pitch menus:** Black Ark can also be picked from the Pitch menus. The Dark Elves were on Grass before.

## v3.22 (23 Oct 2026)
- **Added:** keyboard shortcuts ([#34](https://github.com/sirspoon/BludBowl/issues/34)). **Space** or **Enter** confirms: a roll, an announcement, the inducements panel, a kick-off event, the set-up, or the planned move. **Esc** cancels the planned route, a roll that can be cancelled, or the action. **M** Move, **B** Block, **L** Blitz, **F** Foul, **P** Pass, **H** Hand-off and **E** End activation pick from the action buttons. W A S D still scroll the view.
- **Changed:** a saved team's players are now numbered in their Team Builder order ([#2](https://github.com/sirspoon/BludBowl/issues/2)). The in-match Rosters list and the line-up screen already followed that order. Only the formation decides where the starters stand.
- **Clearer:** when a Rat Ogre (or anyone with Animal Savagery) fails its roll and lashes out at a team-mate, the log now says it carries on with its action afterwards, as the 2025 rules allow. It wasn't a bug, but it looked like the player acting twice. ([#31](https://github.com/sirspoon/BludBowl/issues/31))

## v3.21 (23 Oct 2026)
- **Changed:** moving now takes two taps, so you can see the route first and change it.
  - **First tap:** shows the route, with a dot for each step (D for a dodge, R for a rush) and the chance of getting there. Tap the same square again to go, or tap another square to plan a route there instead.
  - **A square next to the player:** always the direct step, even if it means a dodge. The game used to go round the long way to avoid a dodge, which costs movement.
  - **Changing the route:** drag any dot onto another square to make the route go through it, for example to take a riskier dodge and keep more movement for later. Drag the last dot to change where the move ends.
  - **Activation rolls:** rolls like Bone Head now wait until you actually move.
  - **Tap once:** Settings → Moving brings back moving on the first tap. In two-device play each player's own setting is used for their taps.

## v3.20 (23 Oct 2026)
- **Added:** recent opponents in two-device play ([#18](https://github.com/sirspoon/BludBowl/issues/18)). The Two Devices screen now remembers who you've played.
  - **Online:** each recent opponent shows a green dot when they have the game open.
  - **Invite:** tap Invite to ask them for a game without a room code. They get a pop-up and tap Join.
  - **Looking for a game:** a switch that pops up on your recent opponents' screens (with a chime) when they have the game open, so they can invite you. On a computer it can also show a desktop notification if the game is in a background tab.
  - **Privacy:** only people you've played can see you or invite you, and only while your game is open. A Forget button takes someone off the list, and a switch stops anyone seeing you at all.
  - **Phones:** a phone pauses the game when it isn't on screen, so the other player needs the game open to get a pop-up.

## v3.19 (23 Oct 2026)
- **Added:** voice chat in two-device play ([#18](https://github.com/sirspoon/BludBowl/issues/18)). Tap **🎤 Mic** next to the connection chip at the top. The browser asks for the microphone the first time, and then it's an open mic: tap again to mute (🔇) or unmute (🎙️).
  - A 🔊 on the button shows when the other player's microphone is on, and the match log says when they switch it on or off.
  - The sound goes straight between the two devices, with the browser's echo cancellation and noise suppression.
  - After a dropped connection the voice link comes back by itself.

## v3.18 (23 Oct 2026)
- **Fixed:** dragging the pitch with the mouse to look around also counted as a click where you let go, so it could move a player. A press that moves more than a few pixels now just moves the view. The same goes for dragging or pinching on a touch screen, and for the joining player in two-device play.
- **Added:** W A S D or the arrow keys move the view around the pitch while held. They do nothing while you're typing in a box, such as the chat.

## v3.17 (21 Oct 2026)
- **Changed:** on a phone held upright, the main action buttons are two to a row, as in landscape, instead of one per row, so the bigger buttons take up about half the space.

## v3.16 (21 Oct 2026)
- **Changed:** the action buttons (Move, Block, Blitz, Pass and the rest) are bigger and further apart, so they're harder to mis-tap: about half as tall again, with larger text.

## v3.15 (21 Oct 2026)
- **Fixed:** league and tournament matches followed the Pitch setting from Exhibition and Settings, so once it had been set to a particular pitch (the Jungle Temple, say), every league match was played there. They're now always at the home team's ground, whatever the setting. Exhibition matches still use the setting.

## v3.14 (17 Oct 2026)
- **Fixed:** before kick-off, the panel showing the computer's inducements couldn't be closed: its OK button counted as the computer's to press, and the computer never pressed it, so the match was stuck. You can now close it. In two-device play, each team's panel is closed by the other player, who's the one reading it.

## v3.13 (16 Oct 2026)
- **Improved:** dropped connections in two-device play ([#18](https://github.com/sirspoon/BludBowl/issues/18)).
  - **Host:** when the other player drops, the banner says the game is waiting for them to reconnect. If it's been their move for 20 seconds, a panel gives the code to rejoin with and offers Keep waiting or Computer takes over. It asks again every couple of minutes, and goes away when they're back. It no longer uses the game's question panel, so a question the other player still has to answer isn't lost.
  - **Joining player:** after 10 minutes of trying to reach the host, the game stops and offers Try again or Leave the match, instead of trying forever.
  - **Host's page closed during the inducements:** Two Devices now offers to reopen the same room. The other player's device rejoins it, and both go back to the lobby to start again.

## v3.12 (16 Oct 2026)
- **Added:** the two-device lobby has the same match settings as an exhibition. The host picks the **game** (11 a side or Sevens), the **pitch** and the **inducements**, and the other player sees what's been chosen. For Sevens, both players pick from their saved Sevens teams (or a standard Sevens squad). ([#18](https://github.com/sirspoon/BludBowl/issues/18))

## v3.11 (16 Oct 2026)
- **Fixed:** in two-device play the ball could vanish after an interception or a pass. A thrown ball only landed when the screen was redrawn, which stops while the host's phone is asleep or switched to another app. Thrown balls and players now always land on time. ([#18](https://github.com/sirspoon/BludBowl/issues/18))
- **Changed:** the "Interception possible!" message now says which team chooses. Only the defending player's taps count, on either device.

## v3.1 (16 Oct 2026)
Everything since v3.00 (the updates numbered v3.01 to v3.38), rolled into one update.

**New pitches**
- **Brimstone** (Khorne and Chaos), **Woodland** (Wood Elves and Gnomes) and **Warped Flagstones** (Skaven, with a pulsing warpstone glow), each with its own scenery behind the block clashes.
- More teams get a home pitch that suits them. Any pitch can be picked from the Pitch menu.

**Music** ([#7](https://github.com/sirspoon/BludBowl/issues/7))
- **Every pitch has its own music:** organ in the Graveyard, echoing drums in the caves, the supporters' band on Muddy Grass, epic rock on Brimstone, a folk jig in the Woodland, and squealing rats on the Warped Flagstones.
- **Referee taunt:** a sending-off gets the terraces' two-note taunt, in each pitch's own style.
- **Fixes:** the music was too quiet at the start of a match, could fail to start on phones, and cut out on Brimstone.

**Fouls** ([#11](https://github.com/sirspoon/BludBowl/issues/11))
- **Sent off:** a big pixel-art referee jumps out as the whistle blows, red card held high. He's a halfling, goblin, dwarf, elf or troll, picked at random.

**The computer coach** ([#19](https://github.com/sirspoon/BludBowl/issues/19))
- **Plays much better:** smarter re-rolls, attacks and defence, use of its players' skills, and fewer careless moves. It also thinks about twice as fast.
- **Level-ups:** its league teams pick skills that suit each position.

**Fixes and smaller changes**
- **Block banner:** declaring a Block shows a banner, like Blitz and Pass do.
- **Freezes:** several ways a match could freeze are fixed, with a safety net for any others.
- **Move odds:** they count Diving Tackle and Sure Feet.
- **Version number:** it no longer covers the menu on phones.

## v3.00 (15 Oct 2026)
Everything since version numbering began (v2.00), rolled into one update.

**Teams and Star Players**
- **All 30 teams from the 2025 rules,** each with a default team, a Sevens squad, kits and sprites. Every team works in exhibitions, the Team Builder, leagues, two-device play and Sevens.
- **Star Players:** every 2025 Star Player is in ([#16](https://github.com/sirspoon/BludBowl/issues/16)).
- **Rules:** new skills and rules for the new teams, Chaos gods, Big Guy limits, and a new league, the Chaos Clash.
- **Team Builder:** players can be reordered ([#2](https://github.com/sirspoon/BludBowl/issues/2)) and team lists are alphabetical.

**Two-device play** ([#18](https://github.com/sirspoon/BludBowl/issues/18))
- **Play a friend** on another phone, tablet or computer with a room code, with chat and reconnecting.
- **Leagues:** career teams and shared leagues work across devices.

**On the pitch**
- **Blocks and replays:** blocks play out on the pitch, and passes, throws and bombs get slow-motion 16-bit replays.
- **Camera and weather:** the camera follows the action and the weather shows on the pitch.
- **High Elven pitch:** new.
- **Kick-offs:** you can save formations, and the computer's turns can be sped up.

**Rules and fixes**
- **Team re-rolls:** they work on more rolls ([#20](https://github.com/sirspoon/BludBowl/issues/20), [#29](https://github.com/sirspoon/BludBowl/issues/29)).
- **Activation rolls:** these, like Bone Head, wait until the player acts ([#6](https://github.com/sirspoon/BludBowl/issues/6)).
- **Post-game:** spending and advancements follow the rules, and Journeymen get names ([#10](https://github.com/sirspoon/BludBowl/issues/10)).
- **Fixes:** a last-turn touchdown no longer starts a new drive ([#28](https://github.com/sirspoon/BludBowl/issues/28)), and MVPs follow the rules ([#8](https://github.com/sirspoon/BludBowl/issues/8)).

**Look and sound**
- **Inducements:** each team's get their own panel.
- **Interface:** tidier panels, a tidier top bar and a resizable match log.
- **Music:** the Jungle Temple and High Elf pitches have their own.
- **Team calls:** picking a team can play its own call.
- **This list:** tap the version number to see it.

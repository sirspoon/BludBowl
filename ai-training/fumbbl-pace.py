#!/usr/bin/env python3
"""Pace in the downloaded FUMBBL replays (the stronger coach of each match only): for the side holding the ball,
  - at the start of its turn (= the end of the other side's turn), is its carrier marked (1+ / 2+ standing opponents next to him)?
  - from the end of one of its turns to the end of the next (still holding), squares gained forward and sideways;
  - at the end of its turn, its team-mates round the carrier: next to him (1), 2 away, 3 away - the cage v a screen further out -
    and the nearest opponent.
Split by squares to go (14+ = own half) and, for Human teams, on their own.   python3 ai-training/fumbbl-pace.py
Compare: nn/look/dbg/fumbbl_cmp.py (the same numbers from the BotBowl studies v drefsante)."""
import collections, gzip, json, os

HERE = os.path.dirname(os.path.abspath(__file__))
REP = os.path.join(HERE, 'data', 'fumbbl-replays')
def changes(c): return (c.get('modelChangeList') or {}).get('modelChangeArray', []) or []
def reports(c): return (c.get('reportList') or {}).get('reports', []) or []


def scan(fn, strong):
    d = json.load(gzip.open(fn)); g = d['game']
    team = {}
    for side in ('teamHome', 'teamAway'):
        for p in g[side]['playerArray']: team[str(p['playerId'])] = side
    st, at, ball, homeLeft, actSide = {}, {}, None, True, None
    up = lambda q: (st.get(q, 1) & 0xFF) in (1, 2)
    onp = lambda q: at.get(q) and 0 <= at[q][0] <= 25 and 0 <= at[q][1] <= 14
    out = []; last = {}   # side -> (carrier, x, y) at the end of its previous turn
    for cmd in d['gameLog']['commandArray']:
        for m in changes(cmd):
            k, v = m['modelChangeId'], m.get('modelChangeValue')
            if k == 'fieldModelSetPlayerCoordinate': at[str(m['modelChangeKey'])] = v
            elif k == 'fieldModelSetPlayerState' and isinstance(v, int): st[str(m['modelChangeKey'])] = v
            elif k == 'fieldModelSetBallCoordinate': ball = v if isinstance(v, list) else None
        for r in reports(cmd):
            if r['reportId'] == 'playerAction' and str(r.get('actingPlayerId')) in team: actSide = team[str(r['actingPlayerId'])]
            if r['reportId'] == 'kickoffResult':
                hx = [at[q][0] for q in at if q in team and team[q] == 'teamHome' and onp(q)]
                if hx: homeLeft = sum(hx) / len(hx) < 12.5
                last = {}
            if r['reportId'] != 'turnEnd': continue
            side = actSide; actSide = None
            if side is None: continue
            other = 'teamAway' if side == 'teamHome' else 'teamHome'
            carrier = None
            if ball:
                for q in at:
                    if q in team and onp(q) and up(q) and at[q] == ball: carrier = q
            if not carrier: last = {}; continue
            cs = team[carrier]
            attacks_right = homeLeft if cs == 'teamHome' else not homeLeft
            x, y = at[carrier]; togo = (25 - x) if attacks_right else x
            mates = [at[q] for q in at if q in team and team[q] == cs and q != carrier and onp(q) and up(q)]
            opps = [at[q] for q in at if q in team and team[q] != cs and onp(q) and up(q)]
            dist = lambda p: max(abs(p[0] - x), abs(p[1] - y))
            if cs != side:
                # the other side's turn just ended: the start of the carrier side's turn
                if cs == strong:
                    out.append({'k': 'start', 'togo': togo, 'marked': sum(1 for p in opps if dist(p) == 1)})
            else:
                if cs == strong:
                    rec = {'k': 'end', 'togo': togo, 'm1': sum(1 for p in mates if dist(p) == 1), 'm2': sum(1 for p in mates if dist(p) == 2),
                           'm3': sum(1 for p in mates if dist(p) == 3), 'near': min([dist(p) for p in opps] or [99]), 'marked': sum(1 for p in opps if dist(p) == 1)}
                    pv = last.get(cs)
                    if pv and pv[0] == carrier:
                        fwd = 1 if attacks_right else -1
                        rec['fwd'] = (x - pv[1]) * fwd; rec['side'] = abs(y - pv[2]); rec['togo0'] = (25 - pv[1]) if attacks_right else pv[1]
                    out.append(rec)
                last[cs] = (carrier, x, y)
    return out


def report(lab, R):
    S = [r for r in R if r['k'] == 'start']; E = [r for r in R if r['k'] == 'end']; M = [r for r in E if 'fwd' in r]
    pct = lambda a, b: f'{100 * a / b:5.1f}%' if b else '    -'
    avg = lambda rs, k: sum(r[k] for r in rs) / max(1, len(rs))
    print(f'\n== {lab}')
    for zl, f in (('all', lambda r: True), ('deep (14+ to go)', lambda r: r['togo'] >= 14), ('7-13 to go', lambda r: 7 <= r['togo'] <= 13), ('1-6 to go', lambda r: r['togo'] <= 6)):
        s = [r for r in S if f(r)]; e = [r for r in E if f(r)]; m = [r for r in M if f({'togo': r['togo0']})]
        free = [r for r in m if True]
        print(f"  {zl:18s} own turn starts {len(s):5d}: carrier marked {pct(sum(1 for r in s if r['marked']), len(s))}, 2+ {pct(sum(1 for r in s if r['marked'] >= 2), len(s))} | "
              f"moves {len(m):4d}: fwd {avg(m, 'fwd'):5.2f} side {avg(m, 'side'):4.2f} | turn ends {len(e):5d}: mates next to him {avg(e, 'm1'):4.2f}, 2 away {avg(e, 'm2'):4.2f}, "
              f"3 away {avg(e, 'm3'):4.2f}; nearest opp 1: {pct(sum(1 for r in e if r['near'] == 1), len(e))}, 2: {pct(sum(1 for r in e if r['near'] == 2), len(e))}, 3+: {pct(sum(1 for r in e if r['near'] >= 3), len(e))}")


def main():
    index = json.load(open(os.path.join(REP, 'index.json'))); A, H = [], []
    for e in index:
        fn = os.path.join(REP, f"{e['replay']}.json.gz")
        if not os.path.exists(fn): continue
        strong = 'teamHome' if e['home'].get('rating', 0) >= e['away'].get('rating', 0) else 'teamAway'
        try: R = scan(fn, strong)
        except Exception as ex: print('skip', fn, ex); continue
        A += R
        if e['home' if strong == 'teamHome' else 'away']['race'] == 'Human': H += R
    report(f'FUMBBL stronger coaches, all races ({len(index)} matches)', A)
    report('FUMBBL stronger coaches, Human teams', H)


if __name__ == '__main__':
    main()

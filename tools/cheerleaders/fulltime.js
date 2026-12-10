        // ---------- End-of-match celebrations: after the FULL TIME whistle, before the final score (about 14 s; a tap skips it) ----------
        // In front of the pitch's scenery (as in the half-time show), the winners' players and cheerleaders run on and jump up and down
        // side by side, like the squad on the TOUCHDOWN! notice, under confetti in their colours; beaten opponents lie flat at the edges,
        // and one or two of the dirtier teams' players stamp on them (now and then one of any other team's). The camera cuts to the losers' squad crying and stomping
        // off past the fallen, then back to the winners: the cheerleaders build their pyramid in the middle, the players bouncing either
        // side. Now and then the referee joins in. A draw: both teams meet in the middle with a polite hop, each squad jumps on its own
        // half and builds its own pyramid, the two tops shaking their pompoms at each other. Each part is two bars of the pitch's music
        // sped up (MUSIC.show), white flashes on the cuts. Off with the half-time show (bb-cheer-show); only in a match watched live.
        const FULLTIME = (function () {
            const W = 300, FOOT = 90, BACK = 76, RES = 4;   // the world: 300 wide; the line's feet at 90, the losers' squad (further back) at 76
            const PARTS = { win: [['drive', 2], ['stab', 2], ['breakdown', 2], ['chorus', 4]], draw: [['stab', 2], ['drive', 2], ['chorus', 4]] };
            const DIRTY = /^(goblin|nightgoblin|orc|blackorc|underworld|snotling)$/;   // teams whose players stamp on a fallen opponent
            let el = null, run = null, VW = 256, VH = 100, tall = false, BAR = 1600, SEC = 3200, refArt = null;
            const cl = k => k < 0 ? 0 : k > 1 ? 1 : k, ease = k => 1 - Math.pow(1 - cl(k), 2), sm = k => { k = cl(k); return k * k * (3 - 2 * k); };
            function build() {
                el = document.createElement('div');
                el.id = 'fulltime-show'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'Full-time celebrations');
                el.style.cssText = 'position:fixed;inset:0;z-index:330;display:none;flex-direction:column;align-items:center;justify-content:center;gap:8px;background:rgba(4,12,6,.97);opacity:0;transition:opacity .35s;cursor:pointer;padding:12px;text-align:center';
                el.innerHTML = '<div style="font:800 clamp(13px,3.2vw,18px)/1 system-ui,sans-serif;letter-spacing:.3em;color:#cbd5e1">FULL TIME</div>'
                    + '<div class="ft-h fantasy-font" style="font-weight:900;font-size:clamp(26px,7vw,52px);line-height:1.05;letter-spacing:.04em;text-transform:uppercase"></div>'
                    + '<div class="ft-s" style="font:800 clamp(16px,4vw,24px)/1.2 system-ui,sans-serif;color:#f1f5f9"></div>'
                    + '<canvas style="max-width:100%;border-radius:10px;box-shadow:0 8px 30px rgba(0,0,0,.6)"></canvas>'
                    + '<button type="button" style="margin-top:4px;padding:8px 18px;border-radius:999px;border:2px solid #fde68a;background:transparent;color:#fde68a;font:700 15px system-ui,sans-serif">Skip ▸</button>';
                document.body.appendChild(el);
                el.addEventListener('click', () => finish());
                addEventListener('keydown', e => { if (run && (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ')) finish(); });
            }
            function size() {
                const cv = el.querySelector('canvas');
                tall = innerWidth < innerHeight * 0.9; VW = tall ? 160 : 256; VH = tall ? 112 : 100;
                if (cv.width !== VW * RES || cv.height !== VH * RES) { cv.width = VW * RES; cv.height = VH * RES; }
                const s = Math.max(1, Math.min((innerWidth - 24) / VW, (innerHeight * 0.6) / VH));
                cv.style.width = Math.floor(VW * s) + 'px'; cv.style.height = Math.floor(VH * s) + 'px';
            }
            // a team's name in its own colours, edged with the other (a dark kit's name in its trim, so it shows on the dark screen)
            function colours(team) {
                const k = CHEER.kitOf(team), lum = h => { const c = hexRgb(h); return (0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]) / 255; };
                let main = k[0], edge = k[1]; if (lum(main) < 0.15) { main = k[1]; edge = k[0]; }
                if (lum(main) < 0.15) main = '#f1f5f9';
                if (Math.abs(lum(main) - lum(edge)) < 0.25) edge = lum(main) > 0.5 ? '#111111' : '#ffffff';
                return { main, edge };
            }
            // the referee: the Human Lineman redrawn in a black cap, a striped shirt, black shorts and white socks, with a whistle
            function refSprite() {
                if (refArt) return refArt;
                const g = SPRITES.human.Lineman.map((r, y) => [...r].map((ch, x) => {
                    if (ch === '.' || ch === 'o') return ch;
                    if (y <= 6) return 'e';                                   // the cap
                    if (y <= 13) return y === 12 && x === 17 ? 'Y' : ({ c: 'c', e: 'e', s: 's', S: 'S' })[ch] || (ch === 'M' ? 'S' : 's');   // the face, a whistle
                    if (y <= 20) return /[kKdmME]/.test(ch) ? (x % 2 ? 'e' : 'w') : ch;   // the stripes
                    if (y === 21) return 'e';
                    if (y <= 24) return /[bB]/.test(ch) ? 's' : 'e';         // black shorts, bare hands
                    if (y === 25) return 's';
                    if (y <= 27) return 'w';
                    return ch === 'c' ? 'c' : 'e';
                }).join(''));
                return (refArt = paintSprite(g, '#111111', '#ffffff', false, false));
            }
            // who celebrates: a team's players still in the match, the ones who did most first
            function cast(team, n) {
                let ps = []; try { ps = state.players.filter(p => p.team === team && !p.isCasualty && !p.sentOff && !p.ejected); } catch (e) {}
                const did = p => { const g = p.gStats || {}; return 3 * (g.td || 0) + 2 * (g.cas || 0) + (g.cp || 0) + (g.int || 0) * 2; };
                ps.sort((a, b) => did(b) - did(a) || a.id - b.id);
                return ps.filter(p => { try { return !!spriteCanvas(p, false); } catch (e) { return false; } }).slice(0, n);
            }
            // a player sprite (drawn 32 x 32 whatever its grid size): f 1 = crouched, 2 = slumped
            function pc(p, dim, f) { try { return spriteCanvas(p, dim, f); } catch (e) { return null; } }
            // a line of n spread around cx
            const spread = (n, cx, gap) => Array.from({ length: n }, (_, i) => Math.round(cx - 16 + (i - (n - 1) / 2) * gap));
            function setup(win, opts) {
                const R = { win, said: [], conf: [], flash: [] }, mid = W / 2;
                if (win >= 0) {
                    const lose = 1 - win, race = CHEER.raceOf(win);
                    R.dirW = win ? -1 : 1; R.dirL = lose ? 1 : -1;   // the winners come on from their own side; the losers' side is the other
                    const ref = opts.ref != null ? opts.ref : Math.random() < 0.3;
                    // stampers: one or two of a dirty team's players, positionals first; for any other team, one now and then
                    let P = cast(win, 8);
                    const nF = DIRTY.test(race) ? (Math.random() < 0.5 ? 1 : 2) : opts.foul || Math.random() < 0.15 ? 1 : 0;
                    const F = P.filter(p => !/line|snotling$/i.test(p.type) && !p.star).concat(P.filter(p => /line|snotling$/i.test(p.type))).slice(0, Math.min(nF, Math.max(0, P.length - 2)));
                    P = P.filter(p => !F.includes(p));
                    P = P.slice(0, ref ? 4 : 5);
                    // the line: players and cheerleaders side by side (P C P C P C P), the referee in among them
                    const sq = CHEER.squad(race), kit = CHEER.kitOf(win), line = [];
                    const C = [sq[0], sq[2], sq[1]].map((r, i) => ({ c: r, i: [0, 2, 1][i] }));
                    for (let i = 0; i < Math.max(P.length, 3); i++) { if (P[i]) line.push({ p: P[i] }); if (C[i]) line.push(C[i]); }
                    if (ref) line.splice(Math.min(line.length, 3 + Math.floor(Math.random() * 3)), 0, { ref: true });
                    const gap = Math.min(21, 150 / Math.max(1, line.length - 1)), xs = spread(line.length, mid, gap);
                    // the pyramid in the middle; the others make room either side of it
                    const PY = CHEER_PYR[sq[0]] || [9, 13], Pt = CHEER_PYR[sq[2]] || PY, w = PY[0], by = FOOT - 31;
                    const lift = Math.max(0, Math.min(11, (Pt[1] - PY[1]) * 2)), x0 = mid - 16 - w;
                    const pyr = [[x0, by], [x0 + 2 * w, by], [x0 + w, by - (32 - PY[1]) - lift]];
                    const rest = line.filter(o => !o.c), half = Math.ceil(rest.length / 2), g2 = Math.min(22, 80 / Math.max(1, half));
                    rest.forEach((o, k) => { const left = k < half, j = left ? half - 1 - k : k - half; o.x2 = Math.round(left ? x0 - 22 - j * g2 : x0 + 2 * w + 22 + j * g2); });
                    line.forEach((o, k) => {
                        o.x1 = xs[k]; o.ph = ((k * 0.37) % 1) * 2; o.x0 = R.dirW > 0 ? -40 - k * 15 : W + 8 + k * 15;
                        if (o.c) o.x2 = pyr[o.i][0];
                    });
                    R.line = line; R.kit = kit; R.pyr = pyr; R.race = race;
                    // the fallen: a few of the losers flat out at the edges, most of them on the losers' own side
                    const L = cast(lose, 3), edge = R.dirL > 0 ? [W - 33, W - 64, 1] : [1, 32, W - 33];
                    R.down = L.map((p, i) => ({ p, x: edge[i], rot: (edge[i] < mid ? -1 : 1) * Math.PI / 2 }));
                    R.foulers = F.map((p, i) => R.down[i] && { p, on: R.down[i], ph: i * 0.45 }).filter(Boolean);
                    // the losers' squad, further back on their side, crying, then stomping off home
                    const sl = CHEER.squad(CHEER.raceOf(lose)), lx = R.dirL > 0 ? W - 56 : 24;
                    R.sqL = { mem: sl, kit: CHEER.kitOf(lose), xs: [lx - 22, lx + 22, lx] };
                    R.cols = [kit[0], kit[1], hexMix(kit[0], 0.5, 255), '#facc15', hexMix(kit[1], 0.5, 255)];
                } else {   // a draw: four of each meet in the middle, mixed, and each squad stays on its own half
                    const A = cast(0, 4), B = cast(1, 4), both = [];
                    for (let i = 0; i < Math.max(A.length, B.length); i++) { if (A[i]) both.push([A[i], 0]); if (B[i]) both.push([B[i], 1]); }
                    const xs = spread(both.length, mid, Math.min(24, 160 / Math.max(1, both.length - 1)));
                    R.mix = both.map(([p, t], i) => ({ p, x1: xs[i], x0: t ? W + 8 + i * 10 : -40 - i * 10, ph: (i * 0.29) % 1 }));
                    R.sqs = [0, 1].map(team => {
                        const sq = CHEER.squad(CHEER.raceOf(team)), PY = CHEER_PYR[sq[0]] || [9, 13], Pt = CHEER_PYR[sq[2]] || PY, w = PY[0];
                        const cx = team ? W - 54 : 54, lift = Math.max(0, Math.min(11, (Pt[1] - PY[1]) * 2)), x0 = cx - 16 - w, by = FOOT - 31;
                        return { team, mem: sq, kit: CHEER.kitOf(team), line: [cx - 16 - 30, cx - 16 + 30, cx - 16].map(x => [x, by]), pyr: [[x0, by], [x0 + 2 * w, by], [x0 + w, by - (32 - PY[1]) - lift]] };
                    });
                    const a = CHEER.kitOf(0), b = CHEER.kitOf(1); R.cols = [a[0], a[1], b[0], b[1]];
                }
                return R;
            }
            // the parts: win = wide, the line close up, the losers' side close up, the pyramid (two parts); draw = wide, the middle, pyramids
            const T = () => run.win >= 0 ? { cut: [SEC, 2 * SEC, 3 * SEC], pyr: 3 * SEC, end: 5 * SEC } : { cut: [SEC, 2 * SEC], pyr: 2 * SEC, end: 4 * SEC };
            function camera(t) {
                const Z = tall ? 0.8 : 1, wideZ = tall ? 0.6 : VW / W, tm = T();
                const wide = z => ({ z, cx: W / 2, cy: FOOT + 5 - VH / 2 / z });
                if (t < SEC) return wide(wideZ * (1 + 0.04 * t / SEC));
                if (run.win >= 0) {
                    if (t < 2 * SEC) { const k = (t - SEC) / SEC; return { z: (1.5 + 0.15 * k) * Z, cx: W / 2 + run.dirW * -10 * k, cy: FOOT - 25 }; }   // along the line
                    if (t < 3 * SEC) { const k = (t - 2 * SEC) / SEC; return { z: (1.9 + 0.15 * k) * Z, cx: run.dirL > 0 ? W - 50 : 50, cy: FOOT - 26 }; }   // the losers' side
                } else if (t < 2 * SEC) { const k = (t - SEC) / SEC; return { z: (1.8 + 0.2 * k) * Z, cx: W / 2, cy: BACK - 15 }; }   // the middle
                const k = sm((t - tm.pyr) / (tm.end - tm.pyr - BAR));
                if (run.win < 0) return wide(wideZ * (1.02 + 0.06 * k));
                const hgt = FOOT - run.pyr[2][1] + 8, z1 = Math.min(1.55, (VH - 6) / hgt) * Z, z = wideZ + (z1 - wideZ) * k, w = wide(wideZ);
                return { z, cx: W / 2, cy: w.cy + (FOOT - hgt / 2 + 2 - w.cy) * k };   // from wide, closing in on the pyramid
            }
            // the TOUCHDOWN! notice's jump: up for one beat, down for the next; [height, up]
            function jump(t, ph, h = 17, beat = BAR / 4) {
                const k = ((t / beat + ph) % 2 + 2) % 2;
                return k < 1 ? [Math.sin(k * Math.PI) * h, true] : [0, false];
            }
            function shadow(c, x, y, s = 1) { c.fillStyle = 'rgba(0,0,0,.3)'; c.beginPath(); c.ellipse(x + 16, y, 9 * Math.max(0.4, s), 2.5 * Math.max(0.4, s), 0, 0, Math.PI * 2); c.fill(); }
            function confetti(c, t, dt, cam) {
                const C = run.conf, tm = T(), top = cam.cy - VH / 2 / cam.z - 6;
                const rate = run.win >= 0 ? (t > SEC * 0.3 ? 70 : 0) : (t > tm.pyr + 800 ? 25 : 0);   // pieces a second
                for (let n = rate * dt + Math.random(); n >= 1 && C.length < 420; n--) C.push({ x: Math.random() * W, y: top - Math.random() * 10, vx: 0, vy: 14 + Math.random() * 12, c: run.cols[Math.floor(Math.random() * run.cols.length)], ph: Math.random() * 6, s: 0.7 + Math.random() * 0.6 });
                if (run.win >= 0 && !run.burst && t >= tm.pyr + 800) {   // a cannon of confetti as the top one lands
                    run.burst = true;
                    for (let i = 0; i < 140; i++) { const a = -Math.PI / 2 + (Math.random() - 0.5) * 2.2, v = 40 + Math.random() * 70; C.push({ x: W / 2, y: run.pyr[2][1] + 4, vx: Math.cos(a) * v, vy: Math.sin(a) * v, c: run.cols[i % run.cols.length], ph: Math.random() * 6, s: 0.7 + Math.random() * 0.6 }); }
                }
                for (let i = C.length - 1; i >= 0; i--) {
                    const p = C[i]; p.vy = Math.min(26, p.vy + 60 * dt); p.vx *= 1 - 2 * dt; p.ph += dt * 7;
                    p.x += (p.vx + Math.sin(p.ph * 0.6) * 7) * dt; p.y += p.vy * dt;
                    if (p.y > FOOT + 14) { C.splice(i, 1); continue; }
                    const w = Math.abs(Math.cos(p.ph)) * 1.8 * p.s + 0.4; c.fillStyle = p.c; c.fillRect(p.x - w / 2, p.y, w, 1.5 * p.s);
                }
            }
            function tears(c, race, x, y, flip, t) {   // two drops falling from her eyes, over and over
                const f = (CHEER.FACE_AT || {})[race] || [16, 7], fx = flip ? 31 - f[0] : f[0];
                [-3, 3].forEach((dx, j) => {
                    const k = ((t / 650 + j * 0.5) % 1); c.fillStyle = `rgba(125,211,252,${(1 - k).toFixed(2)})`;
                    c.fillRect(x + fx + dx - 0.5, y + f[1] + 1 + k * 7, 1, 1.5);
                });
            }
            // a squad's three in the pyramid: the bases step in and brace, the top jumps up onto them and shakes her pompoms
            function pyramid(c, S, i, x, y, t, at, drawFn) {
                const [px, py] = S.pyr[i], climb = at + 800;
                if (i < 2) { const k = ease((t - at) / 300); return drawFn(Math.round(x + (px - x) * k), Math.round(y + (py - y) * k), 3, i === 1, false); }
                const k = cl((t - at - 300) / 500), crouch = t < at + 300, air = k > 0 && k < 1;
                return drawFn(Math.round(x + (px - x) * k), Math.round(y + (py - y) * k - Math.sin(Math.PI * k) * 16), crouch || air ? 2 : 4 + (t >= climb ? Math.floor((t - climb) / 300) % 2 : 0), false, !air && !crouch);
            }
            function draw(t, dt) {
                const cv = el.querySelector('canvas'), c = cv.getContext('2d'), cam = camera(t), tm = T(), half = VW / 2 / cam.z;
                if (half < W / 2) cam.cx = Math.max(half, Math.min(W - half, cam.cx));   // (never past the ends of the world)
                c.setTransform(RES, 0, 0, RES, 0, 0); c.imageSmoothingEnabled = false;
                // the scenery behind, moving a little with the camera (as in the half-time show), the crowd's cameras flashing
                let bd = null; try { bd = clashBackdrop(VW * 4.5, VW * 3.6, VW * 2.7); } catch (e) {}
                const pz = 1 + (cam.z - 1) * 0.25, hz = (64 - cam.cy) * cam.z + VH / 2, px = (cam.cx - W / 2) * 0.25 * cam.z;
                if (bd) { c.imageSmoothingEnabled = true; const s = pz / 3; c.drawImage(bd, VW / 2 - VW * pz * 0.75 - px, hz - (VW * 2.7 - 22) * s, VW * pz * 1.5, VW * 3.6 * s); c.imageSmoothingEnabled = false; }
                else { c.fillStyle = '#16301a'; c.fillRect(0, 0, VW, VH); }
                c.fillStyle = 'rgba(0,0,0,.3)'; c.fillRect(0, 0, VW, VH);
                if (Math.random() < 0.3) run.flash.push({ x: Math.random() * VW, y: 2 + Math.random() * Math.max(4, hz - 14), t });
                for (let i = run.flash.length - 1; i >= 0; i--) {
                    const f = run.flash[i], a = 1 - (t - f.t) / 150; if (a <= 0) { run.flash.splice(i, 1); continue; }
                    c.fillStyle = 'rgba(255,255,255,' + a.toFixed(2) + ')'; c.fillRect(f.x - 1.5, f.y - 0.25, 3, 0.5); c.fillRect(f.x - 0.25, f.y - 1.5, 0.5, 3);
                }
                c.setTransform(RES * cam.z, 0, 0, RES * cam.z, RES * (VW / 2 - cam.cx * cam.z), RES * (VH / 2 - cam.cy * cam.z));
                const items = [];   // drawn back to front by y
                if (run.win >= 0) {
                    // the fallen, flat out and faded (the one being stamped on squashed a little with each stamp)
                    run.down.forEach(o => items.push({ y: FOOT - 2, d: () => {
                        const s = pc(o.p, true, 0); if (!s) return;
                        const sq = run.foulers.some(F => F.on === o && F.stamp) ? 1 : 0;
                        c.fillStyle = 'rgba(0,0,0,.3)'; c.beginPath(); c.ellipse(o.x + 16, FOOT - 1, 15, 2.5, 0, 0, Math.PI * 2); c.fill();
                        c.save(); c.translate(o.x + 16, FOOT - 9 + sq); c.rotate(o.rot); c.scale(1, 1 - sq * 0.06); c.drawImage(s, -16, -16, 32, 32); c.restore();
                    } }));
                    // the dirty one: stamping on a fallen opponent, the way a foul looks on the pitch
                    run.foulers.forEach(F => {
                        const k = ((t / 340 + F.ph) % 1), h = Math.sin(k * Math.PI) * 9, on = F.on.x;
                        F.stamp = k < 0.12 || k > 0.92;
                        items.push({ y: FOOT - 1, d: () => { shadow(c, on, FOOT - 1, 1 - h / 25); const s = pc(F.p, false, F.stamp ? 1 : 0); if (s) c.drawImage(s, on, FOOT - 31 - 7 - Math.round(h), 32, 32); } });
                    });
                    // the losers' squad: hands on hips and crying, then stomping off home past the fallen
                    const L = run.sqL, offAt = 2 * SEC + 500;
                    L.mem.forEach((race, i) => {
                        let x = L.xs[i], pose = 6, flip = run.dirL < 0;
                        if (t >= offAt) { x += run.dirL * (t - offAt) / 1000 * 40; pose = 6 + Math.floor(t / (BAR / 4)) % 2; }
                        else if (i === 1) flip = !flip;
                        if (x < -40 || x > W + 8) return;
                        items.push({ y: BACK, d: () => { shadow(c, x, BACK); const y = BACK - 31; c.drawImage(CHEER.sprite(race, pose, L.kit, flip), x, y); tears(c, race, x, y, flip, t + i * 200); } });
                    });
                    // the winners: running on, then all jumping up and down side by side; at the pyramid the others make room for it
                    const inAt = 0.8 * SEC;
                    run.line.forEach((o, k) => {
                        let x, h = 0, up = false, pose;
                        if (t < inAt) { const q = t / inAt; x = Math.round(o.x0 + (o.x1 - o.x0) * ease(q)); h = Math.abs(Math.sin(t / 110 + k)) * 3; }
                        else {
                            const q = cl((t - tm.pyr) / 500); x = Math.round(o.x1 + ((o.x2 != null ? o.x2 : o.x1) - o.x1) * ease(q));
                            [h, up] = jump(t, o.ph);
                        }
                        if (o.c) {
                            if (t >= tm.pyr) { items.push({ y: FOOT + (o.i === 2 ? 0.5 : 0), d: () => pyramid(c, run, o.i, x, FOOT - 31 - Math.round(h * (1 - cl((t - tm.pyr) / 200))), t, tm.pyr, (X, Y, P, fl, top) => { if (!top) shadow(c, X, FOOT); c.drawImage(CHEER.sprite(o.c, P, run.kit, fl), X, Y); }) }); return; }
                            pose = t < inAt ? 6 + Math.floor(t / (BAR / 8)) % 2 : up ? 2 : 0;
                            items.push({ y: FOOT, d: () => { shadow(c, x, FOOT, 1 - h / 40); c.drawImage(CHEER.sprite(o.c, pose, run.kit, t < inAt ? run.dirW < 0 : k % 4 === 3), x, FOOT - 31 - Math.round(h)); } });
                        } else {
                            items.push({ y: FOOT, d: () => { shadow(c, x, FOOT, 1 - h / 40); const s = o.ref ? refSprite() : pc(o.p, false, h === 0 && t >= inAt ? 1 : 0); if (s) c.drawImage(s, x, FOOT - 31 - Math.round(h), 32, 32); } });
                        }
                    });
                } else {
                    run.mix.forEach(o => {   // walking into the middle, then a polite hop now and then
                        const k = cl(t / (0.8 * SEC)), x = Math.round(o.x0 + (o.x1 - o.x0) * sm(k)), j = k < 1 ? [Math.floor(t / 200) % 2, false] : jump(t, o.ph * 4, 6, BAR / 2);
                        items.push({ y: BACK, d: () => { shadow(c, x, BACK); const s = pc(o.p, false, k >= 1 && !j[1] ? 1 : 0); if (s) c.drawImage(s, x, BACK - 31 - Math.round(j[0]), 32, 32); } });
                    });
                    run.sqs.forEach(S => S.mem.forEach((race, i) => {
                        const [x, y] = S.line[i], fl = S.team === 1;
                        if (t >= tm.pyr) { items.push({ y: FOOT + (i === 2 ? 0.5 : 0), d: () => pyramid(c, S, i, x, y, t, tm.pyr, (X, Y, P, f, top) => { if (!top) shadow(c, X, FOOT); c.drawImage(CHEER.sprite(race, P, S.kit, i === 2 ? fl : f), X, Y); }) }); return; }
                        const [h, up] = jump(t, i * 0.67 + S.team, 12);
                        items.push({ y: FOOT, d: () => { shadow(c, x, FOOT, 1 - h / 40); c.drawImage(CHEER.sprite(race, up ? 2 : 0, S.kit, fl), x, y - Math.round(h)); } });
                    }));
                }
                items.sort((a, b) => a.y - b.y).forEach(o => o.d());
                confetti(c, t, dt, cam);
                c.setTransform(RES, 0, 0, RES, 0, 0);
                const black = t < 300 ? 1 - t / 300 : 0;
                if (black > 0) { c.fillStyle = 'rgba(0,0,0,' + black.toFixed(3) + ')'; c.fillRect(0, 0, VW, VH); }
                const white = Math.max(0, ...tm.cut.map(tc => t >= tc && t < tc + 160 ? 0.85 * (1 - (t - tc) / 160) : 0));   // a white flash on each cut
                if (white > 0) { c.fillStyle = 'rgba(255,255,255,' + white.toFixed(3) + ')'; c.fillRect(0, 0, VW, VH); }
            }
            function frame() {
                if (!run) return;
                const now = performance.now(), t = Math.max(0, now - run.t0), dt = Math.min(0.05, (now - (run.prev || now)) / 1000); run.prev = now;
                const tm = T(), cues = run.win >= 0
                    ? [[SEC, 'crowdSing'], [2 * SEC, 'crowdBoo'], [tm.pyr + 800, 'crowdHuge'], [tm.end - BAR, 'applause'], [tm.end - BAR, 'crowdYeah']]
                    : [[300, 'applause'], [SEC, 'crowdClap'], [tm.pyr + 800, 'crowdYeah'], [tm.end - BAR, 'applause']];
                cues.forEach(([at, k], j) => { if (t >= at && !run.said[j]) { run.said[j] = true; try { sfx(k); } catch (e) {} } });
                if (t >= tm.end) return finish();
                draw(t, dt);
                run.raf = requestAnimationFrame(frame);
            }
            function finish() {
                if (!run) return;
                const r = run; run = null;
                cancelAnimationFrame(r.raf);
                try { MUSIC.showEnd(); } catch (e) {}
                el.style.opacity = '0';
                setTimeout(() => { if (!run) el.style.display = 'none'; }, 350);
                if (r.done) r.done();
            }
            // winner: 0 or 1, or -1 for a draw (from the score, or the penalty shoot-out)
            function winner() {
                const s = state.score; if (s[0] !== s[1]) return s[0] > s[1] ? 0 : 1;
                return state.penalties && state.penalties.w != null ? state.penalties.w : -1;
            }
            // opts (for the demo page): ref true/false to have the referee or not, foul true for a stamper whatever the team
            function show(done, opts = {}) {
                let ok = false; try { ok = CHEER.canShow(); } catch (e) {}
                if (!ok) { if (done) done(); return; }
                if (!el) build();
                size();
                const win = winner();
                const h = el.querySelector('.ft-h'), s = el.querySelector('.ft-s');
                if (win >= 0) { const c = colours(win); h.textContent = `${ROSTERS[win].name} win!`; h.style.color = c.main; h.style.textShadow = `0 0 3px ${c.edge}, 2px 2px 0 ${c.edge}, -2px -2px 0 ${c.edge}, 2px -2px 0 ${c.edge}, -2px 2px 0 ${c.edge}, 0 5px 14px rgba(0,0,0,.8)`; }
                else { h.textContent = "It's a draw!"; h.style.color = '#fde68a'; h.style.textShadow = '0 3px 0 #7c2d12'; }
                s.textContent = `${ROSTERS[0].name} ${state.score[0]} – ${state.score[1]} ${ROSTERS[1].name}` + (state.penalties ? ` (${state.penalties.s[0]}–${state.penalties.s[1]} on penalties)` : '');
                let m = null; try { m = MUSIC.show(PARTS[win >= 0 ? 'win' : 'draw']); } catch (e) {}
                BAR = 240000 / (m ? m.bpm : 150); SEC = 2 * BAR;
                run = Object.assign(setup(win, opts), { t0: performance.now() + (m ? m.delay : 0), done });
                el.style.display = 'flex'; void el.offsetWidth; el.style.opacity = '1';
                draw(0, 0);
                run.raf = requestAnimationFrame(frame);
            }
            addEventListener('resize', () => { if (el && run) size(); });
            return { show, finish, playing: () => !!run, _at: t => { if (run) { run.t0 = performance.now() - t; } } };
        })();

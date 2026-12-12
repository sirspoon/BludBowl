        // ---------- The match intro (about 7 seconds, the last 1.4 a slow fade; a tap skips it) ----------
        // The stadium in the dark, each team's players standing on the pitch in shadow with their cheerleaders beside them. The home
        // team's name flies in and their half lights up, the crowd roaring, the players hopping and the squad dancing; VS slams down;
        // then the same for the away team. Landscape: the teams side by side; portrait: one above the other. Also in two-device play.
        const VSINTRO = (function () {
            const GAP = 1200, SLIDE = 300, T_L0 = 1300, T_VS = T_L0 + GAP, T_L1 = T_L0 + 2 * GAP, T_FADE = T_L1 + 2000, T_END = T_FADE + 1400;   // a moment in the dark; each banner lands as its team lights up, VS between, evenly spaced; a slow fade out
            let el = null, cv = null, run = null, WW = 320, WH = 180, tall = false;
            const cl = k => k < 0 ? 0 : k > 1 ? 1 : k, ease = k => 1 - Math.pow(1 - cl(k), 2);
            const lum = h => { const c = hexRgb(h); return (0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]) / 255; };
            const lighten = (h, k) => '#' + hexRgb(h).map(v => Math.round(v + (255 - v) * k).toString(16).padStart(2, '0')).join('');
            // the banner in the team's kit colour, the name on it in their trim (or white / black if the two are too alike)
            function colours(team) {
                const st = teamStyle(team), kit = (st.fill || '#ffffff').slice(0, 7), trim = (st.text || '#000000').slice(0, 7);
                const ink = Math.abs(lum(kit) - lum(trim)) >= 0.3 ? trim : lum(kit) > 0.5 ? '#111111' : '#ffffff';
                return { kit, trim, ink, dark: '#' + hexRgb(kit).map(v => Math.round(v * 0.62).toString(16).padStart(2, '0')).join('') };
            }
            function build() {
                el = document.createElement('div');
                el.id = 'vs-intro'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'Match intro');
                el.style.cssText = 'position:fixed;inset:0;z-index:335;display:none;background:#000;overflow:hidden;cursor:pointer;opacity:1;transition:opacity .3s';
                const name = "position:absolute;left:0;right:0;display:flex;align-items:center;font-family:Teko,'Arial Narrow',sans-serif;font-weight:600;text-transform:uppercase;letter-spacing:.05em;line-height:1;white-space:nowrap;overflow:hidden;box-shadow:0 6px 18px rgba(0,0,0,.55);will-change:transform";
                el.innerHTML = '<canvas style="position:absolute;inset:0;width:100%;height:100%;image-rendering:pixelated"></canvas>'
                    + `<div class="vs-n" style="${name}"><span></span></div><div class="vs-n" style="${name}"><span></span></div>`
                    + '<div class="vs-v" style="position:absolute;display:flex;align-items:center;justify-content:center;border-radius:50%;background:#0b0b0f;border:.07em solid #fff;box-shadow:0 0 0 .05em #0b0b0f,0 6px 20px rgba(0,0,0,.7);font-family:Teko,\'Arial Narrow\',sans-serif;font-weight:700;color:#fff;line-height:1;padding-top:.12em;box-sizing:border-box;opacity:0;transform:translate(-50%,-50%)">VS</div>'
                    + '<div class="vs-k" style="position:absolute;inset:0;background:#000;opacity:0;pointer-events:none"></div>'
                    + '<div class="vs-f" style="position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none;transition:opacity .25s"></div>';
                document.body.appendChild(el);
                cv = el.querySelector('canvas');
                el.addEventListener('click', () => finish());
                addEventListener('keydown', e => { if (run && (e.key === 'Escape' || e.key === ' ' || e.key === 'Enter')) finish(); });
                addEventListener('resize', () => { if (run) size(); });
            }
            // the world is 320 x 180 (portrait 180 wide), stretched to the screen's shape; each team stands in a 160-wide group
            function size() {
                const W = innerWidth, H = innerHeight, dpr = Math.min(2, window.devicePixelRatio || 1);
                tall = W < H * 0.9;
                if (tall) { WW = 180; WH = Math.max(320, 180 * H / W); } else { WH = 180; WW = Math.max(320, 180 * W / H); }
                cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
                // the bands: landscape one across the screen, portrait one per team; where each team's group stands in it
                run.bands = tall ? [{ x: 0, y: 0, w: WW, h: WH / 2 }, { x: 0, y: WH / 2, w: WW, h: WH / 2 }] : [{ x: 0, y: 0, w: WW, h: WH }];
                run.G = [0, 1].map(team => {
                    const b = run.bands[tall ? team : 0], foot = b.y + b.h - (tall ? 14 : 22), cx = tall ? WW / 2 : WW / 2 + (team ? 80 : -80);
                    return { team, b, foot, cx, horizon: foot - (tall ? 44 : 56) };
                });
                // the banners right across the screen: landscape one above the other near the top, home's name at the left, away's at
                // the right, VS on the seam; portrait one at the top of each team's band, VS where the bands meet
                const ns = el.querySelectorAll('.vs-n'), v = el.querySelector('.vs-v');
                const bh = Math.round(tall ? Math.min(W * 0.15, H * 0.075) : Math.min(H * 0.13, W * 0.075)), gap = Math.round(bh * 0.35);
                const tops = tall ? [Math.round(H * 0.025), Math.round(H / 2 + bh * 0.55)] : [Math.round(H * 0.05), Math.round(H * 0.05) + bh + gap];
                const vd = Math.round(bh * (tall ? 1.25 : 1.35));
                ns.forEach((n, team) => {
                    const sp = n.firstChild, len = Math.max(6, (sp.textContent || '').length);
                    n.style.top = tops[team] + 'px'; n.style.height = bh + 'px';
                    n.style.justifyContent = tall ? 'center' : team ? 'flex-end' : 'flex-start';
                    n.style.padding = `${Math.round(bh * 0.1)}px ${Math.round(W * 0.05)}px 0`;
                    n.style.fontSize = Math.round(Math.min(bh * 0.92, (tall ? W * 0.88 : W * 0.45 - vd * 0.6) / (len * 0.5))) + 'px';   // (landscape: clear of VS in the middle)
                });
                v.style.width = v.style.height = vd + 'px'; v.style.fontSize = Math.round(vd * 0.62) + 'px'; v.style.left = '50%';
                v.style.top = (tall ? Math.round(H / 2) : tops[0] + bh + gap / 2) + 'px';
            }
            // a team's players for the line-up: still in the match, positionals first, five of them
            function cast(team) {
                let ps = []; try { ps = state.players.filter(p => p.team === team && !p.isCasualty && !p.sentOff && !p.ejected); } catch (e) {}
                const rank = p => (p.star ? 0 : /line|snotling$/i.test(p.type) ? 2 : 1);
                const seen = new Set(), pos = [], line = [];
                ps.slice().sort((a, b) => rank(a) - rank(b) || a.id - b.id).forEach(p => {
                    try { if (!spriteCanvas(p, false)) return; } catch (e) { return; }
                    if (rank(p) < 2 && !seen.has(p.type)) { seen.add(p.type); pos.push(p); } else line.push(p);
                });
                const pick = pos.slice(0, 3).concat(line, pos.slice(3)).slice(0, 5);
                return [pick[1], pick[3], pick[0], pick[4], pick[2]].filter(Boolean);   // the best in the middle of the front row
            }
            // where each one stands in a group: three players behind, two in front; the squad on the outside, in front
            function place(team) {
                const g = run.G[team], out = team ? 1 : -1, ps = cast(team), sq = CHEER.squad(CHEER.raceOf(team));
                const pc = g.cx - out * (tall ? 26 : 20);   // the players' middle, the squad further out
                const spots = [[-24, -11], [0, -12], [24, -11], [-12, 0], [12, 0]];
                const players = ps.map((p, i) => ({ p, x: pc + spots[i][0] - 16, y: g.foot + spots[i][1], ph: i * 0.17 }));
                const cheer = sq.map((race, i) => ({ race, x: g.cx + out * ((tall ? 36 : 32) + i * (tall ? 17 : 16)) - 16, y: g.foot + 2 - (i === 1 ? 6 : 0), i }));
                return { players: players.sort((a, b) => a.y - b.y), cheer, kit: CHEER.kitOf(team) };
            }
            const sil = new WeakMap();   // each sprite's shadow: the same shape, almost black
            function shadowOf(img) {
                if (!img) return null; let s = sil.get(img); if (s) return s;
                s = document.createElement('canvas'); s.width = img.width; s.height = img.height;
                const c = s.getContext('2d'); c.drawImage(img, 0, 0); c.globalCompositeOperation = 'source-atop'; c.fillStyle = '#06080d'; c.fillRect(0, 0, s.width, s.height);
                sil.set(img, s); return s;
            }
            // a figure: its shadow until its team is lit, its colours fading in as the lights come up
            function figure(c, img, x, y, lit) {
                if (!img) return;
                if (lit < 1) { c.globalAlpha = 0.35 * (1 - lit); c.drawImage(shadowOf(img), x - 1, y, 32, 32); c.drawImage(shadowOf(img), x + 1, y, 32, 32); }   // (a faint rim)
                c.globalAlpha = 1; c.drawImage(lit < 1 ? shadowOf(img) : img, x, y, 32, 32);
                if (lit > 0 && lit < 1) { c.globalAlpha = lit; c.drawImage(img, x, y, 32, 32); c.globalAlpha = 1; }
            }
            let shade = null;
            function draw(t) {
                const c = cv.getContext('2d'), s = cv.width / WW, lit = [cl((t - T_L0) / 260), cl((t - T_L1) / 260)];
                c.setTransform(s, 0, 0, s, 0, 0); c.imageSmoothingEnabled = true;
                // the stadium, as behind the replay close-ups, with the pitch in front
                run.bands.forEach(b => {
                    const g = run.G[tall ? run.bands.indexOf(b) : 0];
                    let bd = null; try { bd = clashBackdrop(b.w * 2, b.h * 2, (g.horizon - b.y) * 2); } catch (e) {}
                    if (bd) c.drawImage(bd, b.x, b.y, b.w, b.h); else { c.fillStyle = '#16301a'; c.fillRect(b.x, b.y, b.w, b.h); }
                });
                // lights out, a pool of floodlight opening over each team as it's announced
                if (!shade || shade.width !== cv.width || shade.height !== cv.height) { shade = document.createElement('canvas'); shade.width = cv.width; shade.height = cv.height; }
                const h = shade.getContext('2d'); h.setTransform(s, 0, 0, s, 0, 0);
                h.globalCompositeOperation = 'source-over'; h.clearRect(0, 0, WW, WH); h.fillStyle = 'rgba(2,4,10,.8)'; h.fillRect(0, 0, WW, WH);
                h.globalCompositeOperation = 'destination-out';
                run.G.forEach((g, team) => {
                    const k = ease(lit[team]); if (k <= 0) return;
                    h.save(); h.translate(g.cx, g.foot - 26); h.scale(1, 0.62);
                    const r = (tall ? 120 : 112) * (0.55 + 0.45 * k), gr = h.createRadialGradient(0, 0, r * 0.25, 0, 0, r);
                    gr.addColorStop(0, `rgba(0,0,0,${(0.92 * k).toFixed(3)})`); gr.addColorStop(0.7, `rgba(0,0,0,${(0.6 * k).toFixed(3)})`); gr.addColorStop(1, 'rgba(0,0,0,0)');
                    h.fillStyle = gr; h.beginPath(); h.arc(0, 0, r, 0, Math.PI * 2); h.fill(); h.restore();
                });
                c.setTransform(1, 0, 0, 1, 0, 0); c.drawImage(shade, 0, 0); c.setTransform(s, 0, 0, s, 0, 0);
                // the floodlight beams from above, and the crowd's cameras flashing on the lit side
                c.save(); c.globalCompositeOperation = 'lighter';
                run.G.forEach((g, team) => {
                    const k = ease(lit[team]); if (k <= 0) return;
                    [-1, 1].forEach(sd => {
                        const top = g.b.y - 4, x0 = g.cx + sd * 60, gr = c.createLinearGradient(0, top, 0, g.foot);
                        gr.addColorStop(0, `rgba(255,244,214,${(0.16 * k).toFixed(3)})`); gr.addColorStop(1, 'rgba(255,244,214,0)');
                        c.fillStyle = gr; c.beginPath(); c.moveTo(x0 - 5, top); c.lineTo(x0 + 5, top); c.lineTo(g.cx + sd * 10 + 40, g.foot); c.lineTo(g.cx + sd * 10 - 40, g.foot); c.fill();
                    });
                    const fl = run.flash[team];
                    if (Math.random() < 0.35 * k) fl.push({ x: g.cx + (Math.random() - 0.5) * (tall ? WW : 150), y: g.b.y + 4 + Math.random() * (g.horizon - g.b.y - 10), t });
                    for (let i = fl.length - 1; i >= 0; i--) {
                        const f = fl[i], a = 1 - (t - f.t) / 150; if (a <= 0) { fl.splice(i, 1); continue; }
                        c.fillStyle = `rgba(255,255,255,${a.toFixed(2)})`; c.fillRect(f.x - 2, f.y - 0.3, 4, 0.6); c.fillRect(f.x - 0.3, f.y - 2, 0.6, 4);
                    }
                });
                c.restore();
                // the players and their squads
                c.imageSmoothingEnabled = false;
                run.P.forEach((P, team) => {
                    const k = lit[team], on = t - (team ? T_L1 : T_L0);
                    const items = P.players.map(o => {
                        const hop = on > 0 ? Math.max(0, Math.sin(cl((on - o.ph * 600) / 380) * Math.PI)) * 7 : 0;   // a hop as the lights come on
                        return { y: o.y, draw: () => { shadowAt(c, o.x, o.y, k); let img = null; try { img = spriteCanvas(o.p, false, 0); } catch (e) {} figure(c, img, o.x, o.y - 31 - Math.round(hop), k); } };
                    }).concat(P.cheer.map(o => {
                        const pose = on > 0 ? [0, 1, 0, 2][(Math.floor(on / 300) + o.i) % 4] : 6, flip = (team === 1) !== (o.i === 1);
                        return { y: o.y, draw: () => { shadowAt(c, o.x, o.y, k); figure(c, CHEER.sprite(o.race, pose, P.kit, flip), o.x, o.y - 31, k); } };
                    }));
                    items.sort((a, b) => a.y - b.y).forEach(d => d.draw());
                });
            }
            function shadowAt(c, x, y, k) { c.fillStyle = `rgba(0,0,0,${(0.2 + 0.15 * k).toFixed(2)})`; c.beginPath(); c.ellipse(x + 16, y, 9, 2.5, 0, 0, Math.PI * 2); c.fill(); }
            function flash(a) { const f = el.querySelector('.vs-f'); f.style.transition = 'none'; f.style.opacity = a; void f.offsetWidth; f.style.transition = 'opacity .28s'; f.style.opacity = '0'; }
            function frame() {
                if (!run) return;
                const t = performance.now() - run.t0;
                if (t >= T_END) return finish();
                draw(t);
                run.raf = requestAnimationFrame(frame);
            }
            function finish() {
                if (!run) return;
                const r = run; run = null; r.timers.forEach(clearTimeout); cancelAnimationFrame(r.raf);
                el.style.transition = 'opacity .3s'; el.style.opacity = '0';
                setTimeout(() => { if (!run) el.style.display = 'none'; }, 320);
                if (r.done) r.done();
            }
            function show(done) {
                let ok = true; try { ok = DICEFX.diceLive ? DICEFX.diceLive() : DICEFX.live(); } catch (e) {}   // (two-device play too)
                if (!ok) { if (done) done(); return; }
                if (!el) build();
                if (run) finish();
                run = { done, timers: [], flash: [[], []], t0: performance.now() };
                size(); run.P = [place(0), place(1)];
                const ns = el.querySelectorAll('.vs-n'), v = el.querySelector('.vs-v');
                ns.forEach((n, team) => {
                    const c = colours(team), side = team ? 1 : -1;
                    n.firstChild.textContent = ROSTERS[team].name;
                    n.style.color = c.ink; n.style.background = `linear-gradient(180deg, ${c.kit} 0%, ${c.kit} 55%, ${c.dark} 100%)`;
                    n.style.borderTop = n.style.borderBottom = `max(3px, .6vh) solid ${c.trim}`;
                    n.style.transition = 'none'; n.style.transform = `translateX(${side * 110}%)`;
                });
                size();
                v.style.opacity = '0'; const blk = el.querySelector('.vs-k'); blk.style.transition = 'none'; blk.style.opacity = '0';
                el.style.transition = 'none'; el.style.opacity = '1'; el.style.display = 'block'; void el.offsetWidth;
                ns.forEach(n => { n.style.transition = `transform ${SLIDE}ms cubic-bezier(.25,.9,.3,1.06)`; });
                const at = (ms, f) => run.timers.push(setTimeout(f, ms));
                [[T_L0, 0], [T_L1, 1]].forEach(([tl, team]) => {
                    at(tl - SLIDE, () => { ns[team].style.transform = 'translateX(0)'; });   // the banner sweeps in ...
                    at(tl, () => { try { sfx('crowdBig'); if (team) sfx('ching'); } catch (e) {} flash(0.35); });   // ... and lands as the lights come up: the crowd roars (the away team: a metallic ching too)
                });
                at(T_VS, () => {   // VS slams down, the screen shaking
                    try { sfx('bosh'); } catch (e) {}
                    v.style.opacity = '1';
                    try {
                        v.animate([{ transform: 'translate(-50%,-50%) scale(4)', opacity: 0 }, { transform: 'translate(-50%,-50%) scale(.78)', opacity: 1, offset: 0.35 }, { transform: 'translate(-50%,-50%) scale(1.18)', offset: 0.6 }, { transform: 'translate(-50%,-50%) scale(.94)', offset: 0.8 }, { transform: 'translate(-50%,-50%) scale(1)' }], { duration: 520, easing: 'ease-out' });
                        el.animate([{ transform: 'translate(0,0)' }, { transform: 'translate(-6px,4px)', offset: 0.2 }, { transform: 'translate(5px,-3px)', offset: 0.4 }, { transform: 'translate(-3px,2px)', offset: 0.6 }, { transform: 'translate(0,0)' }], { duration: 300, delay: 160 });
                    } catch (e) {}
                });
                at(T_FADE - 900, () => { try { sfx('applause'); } catch (e) {} });
                at(T_FADE, () => { const k = el.querySelector('.vs-k'); k.style.transition = `opacity ${T_END - T_FADE - 100}ms ease-in`; k.style.opacity = '1'; });   // the lights go down slowly, to black
                draw(0);
                run.raf = requestAnimationFrame(frame);
            }
            return { show, finish, playing: () => !!run };
        })();

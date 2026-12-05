// Ball drafts (scoping only, not in the game): pixel-art footballs on the 32x32 sprites' pixel scale. node tools/hd-test/ball-drafts.js prints them.
// bigger pixel balls: a pointed football profile, tilted, lit from the upper left, laces down the seam; on the sprite pixel scale
const N = 24;
function ball(ramp, o = {}) {
  const g = Array.from({ length: N }, () => Array(N).fill('.')), cx = 11.5, cy = 11.5, rx = o.rx || 8.2, ry = o.ry || 5.2, a = (o.tilt != null ? o.tilt : -30) * Math.PI / 180;
  const ca = Math.cos(a), sa = Math.sin(a), L = [-0.5, -0.65, 0.58];
  const local = (x, y) => { const dx = x + 0.5 - cx, dy = y + 0.5 - cy; return [dx * ca + dy * sa, -dx * sa + dy * ca]; };
  const inside = (u, v) => { const t = u / rx; if (Math.abs(t) >= 1) return false; return Math.abs(v) <= ry * Math.pow(1 - t * t, 0.75); };
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const [u, v] = local(x, y); if (!inside(u, v)) continue;
    const t = u / rx, h = ry * Math.pow(1 - t * t, 0.75), nv = v / h, nu = t * 0.7;   // a rough normal
    const nx0 = nu, ny0 = nv * 0.9, nz = Math.sqrt(Math.max(0, 1 - nx0 * nx0 - ny0 * ny0));
    // back to screen space for the light
    const sx = nx0 * ca - ny0 * sa, sy = nx0 * sa + ny0 * ca, b = sx * L[0] + sy * L[1] + nz * L[2];
    const idx = b > 0.93 ? 0 : b > 0.45 ? 1 : b > 0.05 ? 2 : 3; g[y][x] = ramp[idx]; }
  // seam with laces: along the long axis, a little above the middle
  const seam = [], put = (u, v, ch) => { const x = Math.floor(cx + u * ca - v * sa), y = Math.floor(cy + u * sa + v * ca); if (g[y] && g[y][x] !== '.' && g[y][x] !== undefined) g[y][x] = ch; };
  if (o.laces !== false) { for (let u = -2.6; u <= 2.6; u += 0.5) put(u, -1.2, 'w'); [-2, 0, 2].forEach(u => { put(u, -2.2, 'w'); put(u, -0.2, 'W'); }); }
  if (o.stripes) [-5.2, 5.2].forEach(u => { for (let v = -4; v <= 4; v += 0.5) put(u, v, 'w'); });
  // outline
  const out = g.map(r => r.slice());
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (g[y][x] === '.' && [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => (g[y + dy] || [])[x + dx] && g[y + dy][x + dx] !== '.')) out[y][x] = 'o';
  if (o.spikes) {   // steel studs poking out round the rim
    [[-4, -1], [0, -1], [4, -1], [-4, 1], [0, 1], [4, 1]].forEach(([u, s]) => { const t = u / rx, h = ry * Math.pow(1 - t * t, 0.75) + 1.4; const x = Math.floor(cx + u * ca - s * h * sa), y = Math.floor(cy + u * sa + s * h * ca); out[y][x] = 'E';
      const x2 = Math.floor(cx + u * ca - s * (h + 1) * sa), y2 = Math.floor(cy + u * sa + s * (h + 1) * ca); if (out[y2][x2] === '.') out[y2][x2] = 'o'; });
  }
  const rows = out.map(r => r.join('')); const ys = rows.map((r, i) => /[^.]/.test(r) ? i : -1).filter(i => i >= 0);
  let x0 = 99, x1 = -1; rows.forEach(r => { const p = r.search(/[^.]/); if (p >= 0) { x0 = Math.min(x0, p); x1 = Math.max(x1, r.length - 1 - [...r].reverse().join('').search(/[^.]/)); } });
  return rows.slice(ys[0], ys[ys.length - 1] + 1).map(r => r.slice(x0, x1 + 1));
}
const ORANGE = ['%', '!', '#', '*'], BROWN = ['p', 'b', 'B', 'c'];
const V = { 'orange level': ball(ORANGE, { tilt: 0, rx: 8.5, ry: 5.5 }), 'orange tilted': ball(ORANGE), 'brown level': ball(BROWN, { tilt: 0, rx: 8.5, ry: 5.5 }), 'brown tilted': ball(BROWN), 'brown spiked': ball(BROWN, { tilt: 0, rx: 8.5, ry: 5.5, spikes: true }) };
const EXTRA = { '%': '#fdba74', '!': '#ea580c', '#': '#b4410a', '*': '#7c2d12' };
module.exports = { V, EXTRA };
if (require.main === module) for (const [k, g] of Object.entries(V)) console.log(k + ' ' + g[0].length + 'x' + g.length + '\n' + g.join('\n') + '\n');

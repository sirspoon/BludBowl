// Cheerleader sprite generator: builds 32x32 grids in the game's letter format from layered parts.
// Each layer is drawn fill-only, then given its own dark outline ('o'), then laid over the layers beneath,
// so limbs in front of the body keep a line between them, like the hand-drawn sprites.
const W = 32, H = 32;
const blank = () => Array.from({ length: H }, () => Array(W).fill('.'));
function outline(g, diag) {
  const o = g.map(r => r.slice());
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    if (g[y][x] !== '.') continue;
    let hit = false;
    for (const [dx, dy] of diag ? [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]] : [[1,0],[-1,0],[0,1],[0,-1]]) {
      const v = (g[y + dy] || [])[x + dx]; if (v && v !== '.' && v !== 'o') hit = true;
    }
    if (hit) o[y][x] = 'o';
  }
  return o;
}
function over(base, top) { for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (top[y][x] !== '.') base[y][x] = top[y][x]; return base; }
function set(g, x, y, ch) { x = Math.round(x); y = Math.round(y); if (x >= 0 && x < W && y >= 0 && y < H) g[y][x] = ch; }
function stamp(g, rows, x0, y0) { rows.forEach((r, j) => [...r].forEach((ch, i) => { if (ch !== '.' && ch !== ' ') set(g, x0 + i, y0 + j, ch); })); }
// a limb: a thick line from (x0,y0) to (x1,y1); ch for the fill, sh for the shaded edge
function limb(g, pts, w, ch, sh) {
  for (let k = 0; k + 1 < pts.length; k++) {
    const [x0, y0] = pts[k], [x1, y1] = pts[k + 1], n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) * 2 + 1;
    for (let i = 0; i <= n; i++) {
      const x = x0 + (x1 - x0) * i / n, y = y0 + (y1 - y0) * i / n;
      for (let a = 0; a < w; a++) for (let b = 0; b < w; b++) set(g, x - (w - 1) / 2 + a, y - (w - 1) / 2 + b, (sh && w > 1 && a === w - 1) ? sh : ch);
    }
  }
}
// a pompom: a fluffy disc of kit with trim streamers and a light top-left
let SQUIG = false;
function pompom(g, cx, cy, r) {
  if (SQUIG) return squig(g, cx, cy, r + 1);
  for (let y = Math.floor(cy - r - 1); y <= cy + r + 1; y++) for (let x = Math.floor(cx - r - 1); x <= cx + r + 1; x++) {
    const dx = x - cx, dy = y - cy, d = Math.hypot(dx, dy);
    const ang = Math.atan2(dy, dx), fluff = r + 0.55 * Math.cos(ang * 7);
    if (d > fluff) continue;
    const spoke = Math.abs(Math.sin(ang * 2.5 + 0.4)) < 0.3 && d > 0.8;
    let ch = spoke ? 't' : 'k';
    if (!spoke && dx + dy < -r * 0.5) ch = 'K';
    if (spoke && dx + dy > r * 0.6) ch = 'T';
    if (!spoke && dx + dy > r * 0.9) ch = 'd';
    set(g, x, y, ch);
  }
}
// a Night Goblin's squig in place of a pompom: a round bright orange ball, two yellow eyes on top and a huge toothy grin
function squig(g, cx, cy, r) {
  cx = Math.round(cx); cy = Math.round(cy);
  for (let y = Math.floor(cy - r - 1); y <= cy + r + 1; y++) for (let x = Math.floor(cx - r - 1); x <= cx + r + 1; x++) {
    const dx = x - cx, dy = y - cy, d = Math.hypot(dx, dy * 1.1);
    if (d > r) continue;
    set(g, x, y, dx + dy < -r * 0.6 ? 'y' : dx + dy > r * 0.8 ? 'r' : '!');
  }
  set(g, cx - 1, cy - r - 0.6, 't'); set(g, cx + 1, cy - r - 0.6, 't');          // little horns
  set(g, cx - 1, cy - 2, 'e'); set(g, cx + 1, cy - 2, 'e'); set(g, cx - 1, cy - 1, 'Y'); set(g, cx + 1, cy - 1, 'Y');   // beady eyes
  for (let x = cx - Math.floor(r) + 1; x <= cx + Math.floor(r) - 1; x++) set(g, x, cy + 1, (x - cx) % 2 ? 'w' : 'e');   // the grin
  set(g, cx - Math.floor(r) + 1, cy, 'e'); set(g, cx + Math.floor(r) - 1, cy, 'e');
}
function layer(fn, diag) { const g = blank(); fn(g); return outline(g, diag); }
function compose(layers) { const g = blank(); layers.forEach(l => over(g, l)); return g.map(r => r.join('')); }

// ---------- figures ----------
// Each race: head (stamp rows, fill only), torso (stamp), skin letters, and anchor points.
// dy shifts the whole upper body (a jump is -2, a squat +2).
const FIG = {};

FIG.human = {
  skin: ['s', 'S'], leg: ['s', 'S'], armW: 2, legW: 2, pomR: 3.3,
  head: [                    // x 10, y 1
    '...bbbbbb...',
    '..bbbbbbbbB.',
    '.bbbbbbbbbbBbb',
    '.bbbbbbbbbbBbbB',
    '.bbsssssbbbB.bB',
    '.bssessessbB.bB',
    '.bsssssssssB..bB',
    '.bsjsssssjsB..bB',
    '..sssrrrsss....b',
    '...sssssss......',
    '.....SS.........'],
  headAt: [10, 1],
  bow: [[24, 3, 'k'], [25, 3, 'k'], [23, 2, 'k'], [24, 2, 'K'], [26, 2, 'd']],
  torso: [                   // x 11, y 12
    '..kkkkkkkk..',
    '.kKkktkkkkd.',
    '.kkkkttkkkd.',
    '..kkkkkkkd..',
    '..ssssssSS..',
    '..sssssSSS..',
    '..tttttttT..',
    '.kkkkkkkkkd.',
    'kktkktkktkkd',
    'tttttttttttT'],
  torsoAt: [10, 12],
  shoulder: [[11, 13], [20, 13]], hip: [[13, 21], [18, 21]], foot: 30,
  sock: 'k', shoe: 'w',
};

FIG.highelf = {
  skin: ['s', 'S'], leg: ['s', 'S'], armW: 2, legW: 2, pomR: 3.3,
  head: [                    // long golden hair down past the shoulders, pointed ears, a gold circlet
    '....hhhhhh....',
    '...hhhhhhhhH..',
    '..hgggGgggghH.',
    's.hhsssssshhH.s',
    'ss.hsessesshHss',
    '.sShssssssshHS.',
    '..hhsssrssshhH.',
    '..hhhssssshhhH.',
    '..hhh.sSs.hhhH.',
    '..hhH.....hhHH.',
    '..hhH......hHH.'],
  headAt: [8, 1],
  torso: [
    '..kkkkkkkk..',
    '.kKkkgkkkkd.',
    '.kkkkgkkkkd.',
    '..kkkgkkkd..',
    '..ssssssSS..',
    '...ssssSS...',
    '..gggGgggG..',
    '.kkkkkkkkkd.',
    'kktkkkkkktkd',
    'kkkkkkkkkkkd',
    'tttttttttttT'],
  torsoAt: [10, 12],
  shoulder: [[11, 13], [20, 13]], hip: [[13, 22], [18, 22]], foot: 30,
  sock: 's', shoe: 'g', slim: true,
};

FIG.orc = {
  skin: ['u', 'U'], leg: ['u', 'U'], armW: 3, legW: 3, pomR: 3.4,
  head: [                    // black hair in two bunches tied with kit-coloured bands, tusks, a cheeky grin
    'cc..cccccccc..cc',
    'ccckccccccccckcc',
    '.ckcuuuuuuuuckc.',
    '.ccuuuuuuuuuUcc.',
    '.ccurRuuuuRruUcc',
    '..cuuuuUUuuuUc..',
    '..uuuuuuuuuuUU..',
    '..uuwurrrruwuU..',
    '..uuwRXXXXRwuU..',
    '...uuurrrruuU...',
    '.....uUUUUU.....'],
  headAt: [8, 2],
  torso: [
    '.kkkkkkkkkkkk.',
    'kKkkkttkkkkkkd',
    'kkkkkttkkkkkkd',
    '.kkkkkkkkkkkd.',
    '.uuuuuuuuuuUU.',
    '.uuuuuuuuuUUU.',
    '.ttttttttttttT',
    '.kkkkkkkkkkkkd',
    'kkktkkktkkktkd',
    'tttttttttttttT'],
  torsoAt: [9, 13],
  shoulder: [[10, 14], [21, 14]], hip: [[12, 23], [19, 23]], foot: 30,
  sock: 'k', shoe: 'c',
};

// Your Mum, as an Ogre cheerleader: her big curly hair with a ribbon, the huge red lips, a bare belly
FIG.ogre = {
  skin: ['L', 'C'], leg: ['L', 'C'], armW: 3, legW: 4, pomR: 3.6, big: true,
  head: [
    '.....bbbbbb.....',
    '...bbBbWbbBbbb..',
    '..bWbbBbbWbbBbb.',
    '.bbBbWbbBbbBbbB.',
    '.bbBBLLLLLLBBbB.',
    'LbLLBBLLLLBBLCbC',
    'LLLLeELCCLEeLLCC',
    '..LLLLLLLLLLLC..',
    '..LLLLrLLrLLLC..',
    '..LLLrrrrrrLLC..',
    '..LLLLRRRRLLLC..',
    '...LLLrrrrLCC...',
    '.....LLLCCC.....'],
  headAt: [8, 0],
  // long curly pigtails hanging either side, tied at the top and the ends with bands in the kit colour
  wig: [
    '.bbb..............bbb.',
    '.kKk..............kKk.',
    'bbWbb............bbWbb',
    'bWbBb............bBbWb',
    'bbBbb............bbBbb',
    '.bbWb............bWbb.',
    '.bBbb............bbBb.',
    '.bbWb............bWbb.',
    '.bBbb............bbBb.',
    '.kKk..............kKk.',
    'bbWbb............bbWbb',
    '.b.b..............b.b.'],
  wigAt: [5, 2], wigFront: false,
  torso: [
    '...kkkkkkkkkkkk...',
    '.kKkkkkkttkkkkkkd.',
    'kkKkkkkkttkkkkkkkd',
    'kkkkkkkkkkkkkkkkkd',
    '.kkkkkkkkkkkkkkkd.',
    '.LLLLLLLLLLLLLCCC.',
    'LLLLLLLLCLLLLLLCCC',
    'LLLLLLLLLLLLLLLCCC',
    '.tttttttttttttttT.',
    'kkkkkkkkkkkkkkkkkd',
    'kktkktkktkktkktkkd',
    'tttttttttttttttttT'],
  torsoAt: [7, 13],
  shoulder: [[8, 15], [23, 15]], hip: [[11, 25], [20, 25]], foot: 30,
  sock: 'k', shoe: 'w', lazy: true,
};


// ---------- batch 2 ----------
// Dwarf: short and stocky, ginger braids with gold beads, and (of course) a braided beard
FIG.dwarf = {
  skin: ['s', 'S'], leg: ['s', 'S'], armW: 3, legW: 4, pomR: 3.3,
  head: [
    '....yyyyyy....',
    '..yyyyyyyyyyb.',
    '.yyyyyyyyyyyyb',
    '.yysssssssssyb',
    '.ysseEssEesssyb',
    '.ysssssSsssssy',
    'yy.sjsrRrsjs.yy',
    'yy.yyyRRRyyy.yy',
    'yy.yyyyyyyyy.yy',
    'gg..yyyyyyy..gg',
    'yy...yyggy...yy',
    'yy....yyy....yy',
    'g......g......g'],
  headAt: [9, 5],
  torso: [
    '..kkkkkkkkkkkk..',
    '.kKkkkkttkkkkkkd',
    'kkkkkkkttkkkkkkkd',
    'kkkkkkkkkkkkkkkkd',
    '.sssssssssssSSSS.',
    '.ttttttttttttttT.',
    'kkkkkkkkkkkkkkkkd',
    'kktkkktkkktkkktkd',
    'ttttttttttttttttT'],
  torsoAt: [7, 15],
  shoulder: [[8, 16], [23, 16]], hip: [[11, 24], [20, 24]], foot: 30,
  sock: 'k', shoe: 'B',
};

// Wood Elf: long red hair under a crown of leaves, pointed ears, leaf belt and leafy boots
FIG.woodelf = {
  skin: ['s', 'S'], leg: ['s', 'S'], armW: 2, legW: 2, pomR: 3.3,
  head: [
    '....rrrrrr....',
    '...rrrryrrrR..',
    '..rqqQqqQqqrR.',
    's.rrsssssrrrR.s',
    'ss.rsessesrRRss',
    '.sSrssssssrRRS.',
    '..rrssjrjsrrR.',
    '..rrrsssssrrrR.',
    '..rrr.sSs.rrrR.',
    '..rrR.....rrRR.',
    '...rR......rR..'],
  headAt: [8, 1],
  torso: [
    '..kkkkkkkk..',
    '.kKkkqkkkkd.',
    '.kkkkqkkkkd.',
    '..kkkqkkkd..',
    '..ssssssSS..',
    '...ssssSS...',
    '..qqqQqqqQ..',
    '.kkkkkkkkkd.',
    'kktkkkkkktkd',
    'kkkkkkkkkkkd',
    'qQqQqQqQqQqQ'],
  torsoAt: [10, 12],
  shoulder: [[11, 13], [20, 13]], hip: [[13, 22], [18, 22]], foot: 30,
  sock: 'q', shoe: 'Q',
};

// Skaven: a rat with pink ears, a kit bow between them, red eyes, pink nose and buck teeth, and a long pink tail
FIG.skaven = {
  skin: ['7', '9'], leg: ['7', '9'], armW: 2, legW: 2, pomR: 3.3,
  head: [
    '.777......777.',
    '7JJJ7.kk.7JJJ9',
    '7JJJ77kK77JJJ9',
    '.7J77777777J9.',
    '..7RE7887ER79.',
    '..77788887799.',
    '...778888779.',
    '....7888879.',
    '.....8jj89',
    '......ww'],
  headAt: [9, 2],
  torso: [
    '..kkkkkkkk..',
    '.kKkktkkkkd.',
    '.kkkkttkkkd.',
    '..kkkkkkkd..',
    '..88888888..',
    '..8888888999',
    '..tttttttT..',
    '.kkkkkkkkkd.',
    'kktkktkktkkd',
    'tttttttttttT'],
  torsoAt: [10, 12],
  shoulder: [[11, 13], [20, 13]], hip: [[13, 21], [18, 21]], foot: 30,
  sock: '7', shoe: 'C',
  tail: [[17, 21], [24, 26], [28, 24], [29, 19]], tailC: ['C', 'D'], tailW: 1,
};

// Skink: blue scales, a crest in the team's trim, bulging yellow eyes, a pale belly and a long tail
FIG.lizardmen = {
  skin: ['2', '3'], leg: ['2', '3'], armW: 2, legW: 2, pomR: 3.3,
  head: [
    '......T.....',
    '.....tTt....',
    '....ttTtt...',
    '..11222222..',
    '.1122222223',
    'YeY2222222YeY',
    'YYY2222222YYY',
    '.22222222223',
    '.2fefefefef3',
    '..2aaaaaaa3',
    '...222223'],
  headAt: [10, 1],
  torso: [
    '..kkkkkkkk..',
    '.kKkktkkkkd.',
    '.kkkkttkkkd.',
    '..kkkkkkkd..',
    '..aaaaaaAA..',
    '..aaaaaAAA..',
    '..tttttttT..',
    '.kkkkkkkkkd.',
    'kktkktkktkkd',
    'tttttttttttT'],
  torsoAt: [10, 12],
  shoulder: [[11, 13], [20, 13]], hip: [[13, 21], [18, 21]], foot: 30,
  sock: '2', shoe: '3',
  tail: [[17, 21], [23, 27], [29, 28]], tailC: ['2', '3'], tailW: 2,
};

// ---------- batch 3 ----------
// Dark Elf: pale blue-grey skin, long black hair with a purple sheen, a silver circlet, red eyes, purple lipstick, black boots
FIG.darkelf = {
  skin: ['W', 'M'], leg: ['W', 'M'], armW: 2, legW: 2, pomR: 3.3,
  head: [
    '....eeeeee....',
    '...eezeeeeee..',
    '..eiiIiiiiIie.',
    'W.eeWWWWWWeee.W',
    'WW.eWRWWWRWeeWW',
    '.WMeWWWWWWWeeM.',
    '..eeWWWWWWee..',
    '..eeeWzzzWeee.',
    '..eee.WMW.eee.',
    '..eee.....eee.',
    '...ee......ee.'],
  headAt: [8, 1],
  torso: [
    '..kkkkkkkk..',
    '.kKkktkkkkd.',
    '.kkkkttkkkd.',
    '..kkkkkkkd..',
    '..WWWWWWMM..',
    '...WWWWMM...',
    '..iiiIiiiI..',
    '.kkkkkkkkkd.',
    'kktkkkkkktkd',
    'kkkkkkkkkkkd',
    'tttttttttttT'],
  torsoAt: [10, 12],
  shoulder: [[11, 13], [20, 13]], hip: [[13, 22], [18, 22]], foot: 30,
  sock: 'e', shoe: 'e',
};

// Goblin: short and green, huge pointed ears, a big hairsprayed blonde cheerleader wig with bunches, red eyes, a long nose and red kiss lips
FIG.goblin = {
  skin: ['u', 'U'], leg: ['u', 'U'], armW: 2, legW: 2, pomR: 2.9,
  head: [
    '....uuuuuu....',
    'u..uuuuuuuu..u',
    'uUuuuuuuuuuuUu',
    '.uuuReuueRuuU.',
    '...uuuQQuuU...',
    '...uuruuruU...',
    '...uurRRruU...',
    '....uurruU....',
    '.....uUUu.....'],
  headAt: [9, 7],
  // the wig sits on top as its own piece (so it gets its own outline), with a straight fringe and a bunch each side
  wig: [
    '.........hhhh.........',
    '......hhhhYhhhh.......',
    '...hhkhhhhYhhhhhkhh...',
    '.hhhhkkhhhhhhhhkkhhhH.',
    'hhhH..............hhhH',
    'hhhH..............hhhH',
    'hhH................hhH',
    'hhH................hH.',
    '.hH.................H.'],
  wigAt: [5, 4], wigFront: true,
  torso: [
    '..kkkkkk..',
    '.kKkktkkd.',
    '..kkkkkd..',
    '..uuuuUU..',
    '.kkkkkkkd.',
    'kktkktkktd',
    'ttttttttTT'],
  torsoAt: [11, 16],
  shoulder: [[12, 17], [19, 17]], hip: [[14, 23], [17, 23]], foot: 30, handY: 3,
  sock: 'k', shoe: 'c',
};

// Undead: a skeleton in a pink wig with pigtails and a kit bow, wearing lipstick, ribs showing between top and skirt
FIG.undead = {
  skin: ['w', 'W'], leg: ['w', 'W'], armW: 2, legW: 2, pomR: 3.3,
  head: [
    '..jj.kk.jj..',
    '.jjjjkKjjjj.',
    'jjwwwwwwwwjj',
    'jwwwwwwwwwWj',
    'jweewwwweeWj',
    'jweewwwweeWj',
    'jjwwwwewwWjj',
    'jj.wrRrRrW.jj',
    'jj.wwewewW.jj',
    'j...wwwW...j',
    '.....wW.....'],
  headAt: [10, 1],
  torso: [
    '..kkkkkkkk..',
    '.kKkktkkkkd.',
    '.kkkkttkkkd.',
    '..kkkkkkkd..',
    '..wewWWewW..',
    '...wewWew...',
    '..tttttttT..',
    '.kkkkkkkkkd.',
    'kktkktkktkkd',
    'tttttttttttT'],
  torsoAt: [10, 12],
  shoulder: [[11, 13], [20, 13]], hip: [[13, 21], [18, 21]], foot: 30,
  sock: 'k', shoe: 'c',
};

// Norse: blonde braids under a horned helmet, freckles and red lipstick, fur boots
FIG.norse = {
  skin: ['s', 'S'], leg: ['s', 'S'], armW: 2, legW: 2, pomR: 3.3,
  head: [
    'F............F',
    'fF..mmmmmm..Ff',
    '.ffmmmmmmmmMf.',
    '..mmmmmmmmmmM.',
    '.hMMMMMMMMMMMh',
    '.hssssssssssh',
    '.hsseEssEessh',
    '.hsjssssssjsh',
    '.hhsssrRrsshh',
    '.hh.sssssss.hh',
    '.hh...sSs...hh',
    '.gg.........gg',
    '.hh.........hh',
    '..h.........h.'],
  headAt: [9, 0],
  torso: [
    '..kkkkkkkkkk..',
    '.kKkkkttkkkkd.',
    '.kkkkkttkkkkd.',
    '..kkkkkkkkkd..',
    '..ssssssssSS..',
    '..sssssssSSS..',
    '..ttttttttttT.',
    '.kkkkkkkkkkkd.',
    'kktkktkktkktkd',
    'ttttttttttttTT'],
  torsoAt: [9, 13],
  shoulder: [[10, 14], [21, 14]], hip: [[13, 22], [18, 22]], foot: 30,
  sock: 'a', shoe: 'A',
};

// ---------- batch 4 ----------
// Amazon: tanned, long dark hair under a gold headband with a white feather, red lipstick, sandals
FIG.amazon = {
  skin: ['p', 'P'], leg: ['p', 'P'], armW: 2, legW: 2, pomR: 3.3,
  head: [
    '......w.......',
    '.....cwcc.....',
    '...cccccccC...',
    '..cgggGgggGc..',
    '..cppppppppc..',
    '..cpeppppepcC.',
    '..cpJppppJpcC.',
    '..ccppRRppcC..',
    '..ccc.pPp.ccC.',
    '..ccc.....ccC.',
    '...cc......c..'],
  headAt: [9, 1],
  torso: [
    '..kkkkkkkk..',
    '.kKkktkkkkd.',
    '.kkkkttkkkd.',
    '..kkkkkkkd..',
    '..ppppppPP..',
    '..pppppPPP..',
    '..gggGgggG..',
    '.kkkkkkkkkd.',
    'kktkktkktkkd',
    'tttttttttttT'],
  torsoAt: [10, 12],
  shoulder: [[11, 13], [20, 13]], hip: [[13, 21], [18, 21]], foot: 30,
  sock: 'p', shoe: 'b',
};

// Halfling: very small, curly brown hair, rosy cheeks, red lipstick and big hairy bare feet
FIG.halfling = {
  skin: ['s', 'S'], leg: ['s', 'S'], armW: 3, legW: 3, pomR: 2.9,
  head: [
    '...bbbbbbbb...',
    '..bBbbBbbBbb..',
    '.bbbBbbBbbBbb.',
    '.bbsssssssbbb.',
    '.bsseEssEessb.',
    '..sjssssssjs..',
    '...ssrRRrss...',
    '....sssssS....',
    '......sS......'],
  headAt: [9, 7],
  torso: [
    '..kkkkkkkkkk..',
    '.kKkkkttkkkkd.',
    'kkkkkkttkkkkkd',
    'kkkkkkkkkkkkkd',
    '.ssssssssssSS.',
    '.kkkkkkkkkkkd.',
    'kktkktkktkktkd',
    'ttttttttttttTT'],
  torsoAt: [9, 16],
  shoulder: [[10, 17], [21, 17]], hip: [[12, 24], [19, 24]], foot: 30, handY: 6,
  sock: 's', shoe: 'b',
};

// Nurgle: grey-green rotting skin, one horn, yellow eyes, a boil, big lipstick with the tongue out, and a pot belly
FIG.nurgle = {
  skin: ['v', 'V'], leg: ['v', 'V'], armW: 3, legW: 3, pomR: 3.4,
  head: [
    '.......f........',
    '......fF........',
    '....vvfxvvvv....',
    '...vXxvvvqYvV...',
    '..vXXvvvvvqqvV..',
    '..vYevvvvvvYeV..',
    '..vvvvvvvvfFxV..',
    '..xvvRRRRRRvvV..',
    '...vvvvjjvvxV...',
    '....vxvjjvvV....',
    '.....vVVjVV.....'],
  headAt: [8, 2],
  torso: [
    '.kkkkkkkkkkkk.',
    'kKkkkttkkk.kkd',
    'kkkkkttkk..kkd',
    '.vvXxvvvvvvvVV',
    'vvqYvvvvfFfvVV',
    'vXxvvvRevvqYVV',
    '.vvvvvvvvxvVV.',
    '.ttttt.tttttTT',
    'kkktkkktk.ktkd',
    'tttttttt.ttttT'],
  torsoAt: [9, 13],
  shoulder: [[10, 14], [21, 14]], hip: [[12, 23], [19, 23]], foot: 30,
  sock: 'x', shoe: 'c', flies: [[13, 0], [21, 2], [7, 13], [25, 11]],
};

// Vampire: deathly pale, slicked black hair with a widow's peak, red eyes, red lips over little fangs
FIG.vampire = {
  skin: ['W', 'M'], leg: ['W', 'M'], armW: 2, legW: 2, pomR: 3.3,
  head: [
    '....eeeeee....',
    '...eeeeeeeee..',
    '..eeeeWWeeeee.',
    '..eeWWWWWWeee.',
    '..eWRWWWWRWee.',
    '..eWWWWWWWWee.',
    '..eeWWRRWWee..',
    '..eeWwWWwWee..',
    '..eee.WMW.eee.',
    '..ee.......ee.'],
  headAt: [9, 1],
  torso: [
    '..kkkkkkkk..',
    '.kKkktkkkkd.',
    '.kkkkttkkkd.',
    '..kkkkkkkd..',
    '..WWWWWWMM..',
    '...WWWWMM...',
    '..RRRrRRRr..',
    '.kkkkkkkkkd.',
    'kktkkkkkktkd',
    'kkkkkkkkkkkd',
    'tttttttttttT'],
  torsoAt: [10, 12],
  shoulder: [[11, 13], [20, 13]], hip: [[13, 22], [18, 22]], foot: 30,
  sock: 'e', shoe: 'e',
};

// ---------- batch 5 ----------
// Black Orc: bigger and darker than an Orc, flat-top hair, heavy brows, tusks, iron earrings and red lipstick
FIG.blackorc = {
  skin: ['4', '5'], leg: ['4', '5'], armW: 3, legW: 3, pomR: 3.5,
  head: [
    '....cccccccc....',
    '...cccccccccc...',
    '..4444444444455.',
    'i44666444466645i',
    '.44Re444444eR45.',
    '..444445544445..',
    '..44w444444w45..',
    '..44wRRRRRRw45..',
    '...4444RR44445..',
    '....44444445....',
    '.....455555.....'],
  headAt: [8, 1],
  torso: [
    '..kkkkkkkkkkkk..',
    '.kKkkkkttkkkkkd.',
    'kkkkkkkttkkkkkkd',
    'kkkkkkkkkkkkkkkd',
    '.44444444444455.',
    '.44444444444555.',
    '.ttttttttttttttT',
    'kkkkkkkkkkkkkkkd',
    'kktkkktkkktkkktd',
    'ttttttttttttttTT'],
  torsoAt: [8, 12],
  shoulder: [[9, 13], [22, 13]], hip: [[12, 22], [19, 22]], foot: 30,
  sock: 'k', shoe: 'c',
};

// Bretonnian: a fair lady in a tall cone hat (a hennin) in the team colours with a white veil trailing behind
FIG.bretonnian = {
  skin: ['s', 'S'], leg: ['s', 'S'], armW: 2, legW: 2, pomR: 3.3,
  head: [
    '......kd......',
    '.....kKkd.....',
    '.....kkkd.w...',
    '....kKkkdww...',
    '....kkkkkdww..',
    '...ttttttttTww',
    '...hsssssssh.w',
    '..hsseEsEessh.w',
    '..hsjssssjsh..w',
    '..hhsrRRrshh...',
    '..hh.sssss.hh..',
    '..hh..sSs..hh..'],
  headAt: [9, 0],
  torso: [
    '..kkkkkkkk..',
    '.kKkktkkkkd.',
    '.kkkkttkkkd.',
    '..kkkkkkkd..',
    '..ssssssSS..',
    '...ssssSS...',
    '..gggGgggG..',
    '.kkkkkkkkkd.',
    'kktkkkkkktkd',
    'kkkkkkkkkkkd',
    'tttttttttttT'],
  torsoAt: [10, 12],
  shoulder: [[11, 13], [20, 13]], hip: [[13, 22], [18, 22]], foot: 30,
  sock: 'w', shoe: 'k',
};

// Khorne: wild red hair under a horned brass helmet, red warpaint, a belt of little skulls and iron boots
FIG.khorne = {
  skin: ['r', 'R'], leg: ['r', 'R'], armW: 2, legW: 2, pomR: 3.3,
  head: [
    'F..............F',
    'fF............Ff',
    '.fF.cccccccc.Ff.',
    '..fFccccccccFf..',
    '.ccrrrrrrrrrrcc.',
    'rcrYerrrrrrYerRr',
    '.crrrrrrrrrrrrc.',
    '.ccrRrrrrrrRrcc.',
    '.cc.rrweewrr.cc.',
    '.c...rreerR...c.',
    '......rRRr......'],
  headAt: [8, 0],
  torso: [
    '..kkkkkkkk..',
    '.kKkktkkkkd.',
    '.kkkkttkkkd.',
    '..kkkkkkkd..',
    '..rrrrrrRR..',
    '..rrrrrRRR..',
    '..wewewewe..',
    '.kkkkkkkkkd.',
    'kktkktkktkkd',
    'tttttttttttT'],
  torsoAt: [10, 12],
  shoulder: [[11, 13], [20, 13]], hip: [[13, 21], [18, 21]], foot: 30,
  sock: 'R', shoe: 'e',
  tail: [[17, 21], [24, 26], [28, 23], [29, 19]], tailC: ['R', 'R'], tailW: 1,
};

// Snotling: tiny and green, big eyes and ears, scruffy black hair with a kit bow, a cheeky lipstick grin
FIG.snotling = {
  skin: ['u', 'U'], leg: ['u', 'U'], armW: 2, legW: 2, pomR: 2.5,
  head: [
    'uu..uuuu..uu',
    'uUuuuuuuuuUu',
    '.uuEeuueEuu.',
    '..uuuQQuuU..',
    '..uurRRruU..',
    '...uuuuuU...'],
  headAt: [10, 13],
  wig: [
    '..c..c..c...',
    '...ccccccc..',
    '..ckkcccccc.',
    '...cccccc...'],
  wigAt: [10, 10],
  torso: [
    '.kkkkkk.',
    'kKkktkkd',
    '.uuuuUU.',
    'kkkkkkkd',
    'tttttttT'],
  torsoAt: [12, 19],
  shoulder: [[12, 20], [19, 20]], hip: [[14, 24], [17, 24]], foot: 30, handY: 10,
  sock: 'u', shoe: 'U',
};

// ---------- batch 6 ----------
// Chaos Dwarf: the Dwarf's build with a tall iron hat, a curly black beard with gold beads, little tusks and red lipstick
FIG.chaosdwarf = {
  skin: ['s', 'S'], leg: ['s', 'S'], armW: 3, legW: 4, pomR: 3.3,
  head: [
    '....cccccc....',
    '..cccccccccce.',
    '.cccccccccccce',
    '.ccsssssssssce',
    '.csseEssEesssce',
    '.csssssSsssssc',
    'cc.sjsssssjs.cc',
    'cc.wccRRRccw.cc',
    'cc.ccccccccc.cc',
    'gg..ccccccc..gg',
    'cc...ccggc...cc',
    'cc....ccc....cc',
    'g......g......g'],
  headAt: [9, 7],
  wig: [
    '...iiiiiiii...',
    '...iIiiiiiI...',
    '...iiiiiiiI...',
    '.IIIIIIIIIIII.'],
  wigAt: [9, 4],
  torso: [
    '..kkkkkkkkkkkk..',
    '.kKkkkkttkkkkkkd',
    'kkkkkkkttkkkkkkkd',
    'kkkkkkkkkkkkkkkkd',
    '.sssssssssssSSSS.',
    '.ttttttttttttttT.',
    'kkkkkkkkkkkkkkkkd',
    'kktkkktkkktkkktkd',
    'ttttttttttttttttT'],
  torsoAt: [7, 17],
  shoulder: [[8, 18], [23, 18]], hip: [[11, 26], [20, 26]], foot: 30, handY: 6,
  sock: 'k', shoe: 'I',
};

// Tomb Kings: a mummy queen, bandaged from head to toe under a striped blue-and-gold headdress, glowing green eyes, red lips
FIG.tombkings = {
  skin: ['f', 'F'], leg: ['f', 'F'], armW: 2, legW: 2, pomR: 3.3,
  head: [
    '....gngngn....',
    '...gngngngn...',
    '..gnfFffFfgn..',
    '..gnffffffgn..',
    '.ngnqeffeqngn.',
    '.ngnFffffFngn.',
    '.ngnfRRRRfngn.',
    '.ngn.fffF.ngn.',
    '.ngn..fF..ngn.',
    '.ngn......ngn.'],
  headAt: [9, 1],
  torso: [
    '..kkkkkkkk..',
    '.kKkktkkkkd.',
    '.kkkkttkkkd.',
    '..kkkkkkkd..',
    '..ffFffFff..',
    '..FffFffFF..',
    '..gggGgggG..',
    '.kkkkkkkkkd.',
    'kktkktkktkkd',
    'tttttttttttT'],
  torsoAt: [10, 12],
  shoulder: [[11, 13], [20, 13]], hip: [[13, 21], [18, 21]], foot: 30,
  sock: 'F', shoe: 'g', egypt: true,
};

// Gnome: small, white hair under a tall pointed hat in the team colours, a big round nose, rosy cheeks, red lipstick
FIG.gnome = {
  skin: ['s', 'S'], leg: ['s', 'S'], armW: 2, legW: 2, pomR: 2.9,
  head: [
    '.wwssssssssww.',
    '.wsseEssEessw.',
    '.wsjssCCssjsw.',
    '.ww.srRRrs.ww.',
    '.ww..ssss..ww.',
    '.w....sS....w.'],
  headAt: [9, 9],
  wig: [
    '........k.....',
    '.......kk.....',
    '......kKk.....',
    '.....kkKkk....',
    '....kkkkkkd...',
    '...kkkkkkkkd..',
    '.ttttttttttttT'],
  wigAt: [9, 3],
  torso: [
    '..kkkkkk..',
    '.kKkktkkd.',
    '..kkkkkd..',
    '..ssssSS..',
    '.kkkkkkkd.',
    'kktkktkktd',
    'ttttttttTT'],
  torsoAt: [11, 16],
  shoulder: [[12, 17], [19, 17]], hip: [[14, 23], [17, 23]], foot: 30, handY: 6,
  sock: 'k', shoe: 'b',
};

// Necromantic: a ghoul, emaciated and pale, a few straggly strands of hair on a bald head, pointed ears, sunken red eyes and
// hollow cheeks, red lipstick over a mouthful of sharp teeth, ribs and skinny limbs
FIG.necromantic = {
  skin: ['W', 'v'], leg: ['W', 'v'], armW: 1, legW: 1, pomR: 3.2,
  head: [
    '....WWWWWW....',
    '...WWWWWWWW...',
    '..WcWWWWcWWc..',
    'W.cWWWWWWcWcVW',
    'WvcvRWWWWRvcvW',
    '.Wc.vWWWWv.cW.',
    '..cWvWvvWvWc..',
    '..c.WRRRRW.c..',
    '...cWwewewWc..',
    '...c.vRRv..c..',
    '.....WvvW.....'],
  headAt: [9, 1],
  torso: [
    '...kkkkkk...',
    '..kKkktkkd..',
    '..kkkkkkkd..',
    '...WvWvWv...',
    '...vWvWvW...',
    '...WWWWvv...',
    '..ttttttT...',
    '.kkkkkkkkd..',
    'kktkktkktkd.',
    'tttttttttTT.'],
  torsoAt: [10, 12],
  shoulder: [[12, 13], [19, 13]], hip: [[14, 21], [17, 21]], foot: 30,
  sock: 'W', shoe: 'v',
};

// ---------- poses ----------
// hands: [left hand, right hand] (pompom centres, or 'hip'); legs: [left, right] as lists of points from the hip; dy for the upper body
// Imperial Nobility: a young court lady with a tall blonde wig tied with a kit bow, a beauty spot and red lips
FIG.imperial = {
  skin: ['s', 'S'], leg: ['s', 'S'], armW: 2, legW: 2, pomR: 3.3,
  head: [
    '....YYgYYY....',
    '..YYgYYYYgYY..',
    '.YYYYYgYYYkYk.',
    '.YgYYYYYYgkKg.',
    'YYYYgYYgYYkYkg',
    'YgYYYYYYYgYYgg',
    '.YYYsssssssgY.',
    '.YYssessessYg.',
    '.YYsjssssjsYg.',
    '.YYYssrRrsSYY.',
    '..YY.sssss.Yg.',
    '..Yg..sSs..g..'],
  headAt: [9, 0],
  torso: [
    '..kkkkkkkk..',
    '.kKkktkkkkd.',
    '.kkkkttkkkd.',
    '..kkkkkkkd..',
    '..ssssssSS..',
    '...wswswS...',
    '..gggGgggG..',
    '.kkkkkkkkkd.',
    'kktkkkkkktkd',
    'kkkkkkkkkkkd',
    'tttttttttttT'],
  torsoAt: [10, 12],
  shoulder: [[11, 13], [20, 13]], hip: [[13, 22], [18, 22]], foot: 30,
  sock: 'w', shoe: 'k',
};

// Elven Union: a sporty elf with a high auburn ponytail in a kit scrunchie, a sweatband in the trim colour and red lips
FIG.elvenunion = {
  skin: ['s', 'S'], leg: ['s', 'S'], armW: 2, legW: 2, pomR: 3.3,
  head: [
    '....bbbbbb...kk..',
    '...bbbbbbbbBkkbb.',
    '..bttttttttTb.bbB',
    's.bbssssssbbs..bB',
    'ss.bsessessbSs.bB',
    '.sSbssssssbBS..bB',
    '...bsssssssB...bB',
    '....ssrRrsS....bB',
    '.....ssssS......b',
    '......sSs........'],
  headAt: [8, 1],
  torso: [
    '..kkkkkkkk..',
    '.kKkktkkkkd.',
    '.kkkkttkkkd.',
    '..kkkkkkkd..',
    '..ssssssSS..',
    '...ssssSS...',
    '..tttttttT..',
    '.kkkkkkkkkd.',
    'kktkkkkkktkd',
    'kkkkkkkkkkkd',
    'tttttttttttT'],
  torsoAt: [10, 12],
  shoulder: [[11, 13], [20, 13]], hip: [[13, 22], [18, 22]], foot: 30,
  sock: 't', shoe: 'w', slim: true,
};

// Night Goblins: the Goblin's small build in a black hood with a long floppy point, ears poking out, red eyes and kiss lips
FIG.nightgoblin = Object.assign({}, FIG.goblin, {
  wig: [
    '.............ee.',
    '...........eeeI.',
    '.........eeeeI..',
    '.......eeeeeI...',
    '.....eeeeeeeI...',
    '....eeeeeeeeeI..',
    '...eeeeeeeeeeI..',
    '..eeIttttttteeI.'],
  wigAt: [8, 0], wigFront: false, squig: true,
  sock: 'e', shoe: 'c',
});

// Chaos Chosen: a beastwoman with goat horns, a shaggy dark mane, floppy goat ears, yellow eyes, brown fur, red lips and hooves
FIG.chaoschosen = {
  skin: ['p', 'P'], leg: ['p', 'P'], armW: 2, legW: 2, pomR: 3.3,
  head: [
    '.Ff..........fF.',
    '..Ff.cccccc.fF..',
    '...Ffccccccfc...',
    '..ccFcccccFccc..',
    'ppPcpppppppcPpP.',
    '.pPcpYeppeYpcP..',
    '...cpppppppPc...',
    '...cpppPPppPc...',
    '....pprRRrpP....',
    '.....ppcpppP....',
    '......pPPP......'],
  headAt: [8, 1],
  torso: [
    '..kkkkkkkk..',
    '.kKkktkkkkd.',
    '.kkkkttkkkd.',
    '..kkkkkkkd..',
    '..ppppppPP..',
    '...ppppPP...',
    '..tttttttT..',
    '.kkkkkkkkkd.',
    'kktkkkkkktkd',
    'kkkkkkkkkkkd',
    'tttttttttttT'],
  torsoAt: [10, 12],
  shoulder: [[11, 13], [20, 13]], hip: [[13, 22], [18, 22]], foot: 30,
  sock: 'P', shoe: 'e',
};

// Renegades: a punk rebel with a tall mohawk in the trim colour, shaved sides, a scowl, red lips, hoop earrings,
// a ripped top with a safety pin, a studded belt, dark tights and big boots
FIG.renegades = {
  skin: ['s', 'S'], leg: ['e', 'I'], armW: 2, legW: 2, pomR: 3.3,
  head: [
    '...t.tT.T...',
    '...ttttTT...',
    '..tttttTTT..',
    '..StttTTTS..',
    '.SssssssssS.',
    '.sesssssseS.',
    'gssessssesSg',
    '.sssessessS.',
    '.sjssSssjSS.',
    '..ssrRRrsS..',
    '...ssssSS...',
    '....sSSs....'],
  headAt: [10, 0],
  torso: [
    '..kkkkkkkk..',
    '.kKkkWkkkkd.',
    '.kkkkkksskd.',
    '..kkkkkkkd..',
    '..ssssssSS..',
    '..sssssSSS..',
    '..eWeWeWeI..',
    '.kkkkkkkkkd.',
    'kktkktkktkkd',
    'tttttttttttT'],
  torsoAt: [10, 12],
  shoulder: [[11, 13], [20, 13]], hip: [[13, 21], [18, 21]], foot: 30,
  sock: 'c', shoe: 'c',
};

function poses(f) {
  const [sl, sr] = f.shoulder, [hl, hr] = f.hip, F = f.foot, big = !!f.big, hy = f.handY || (big ? 5 : 4);
  const P = [];
  // 1. "V": both pompoms high and wide, feet together
  P.push({ dy: 0, hands: [[sl[0] - (big ? 4 : 5), hy], [sr[0] + (big ? 4 : 5), hy]],
    elbows: [[sl[0] - 3, sl[1] - 3], [sr[0] + 3, sr[1] - 3]],
    legs: [[[hl[0], hl[1]], [hl[0], F]], [[hr[0], hr[1]], [hr[0], F]]] });
  // 2. high kick: left pompom up, right hand on the hip, right leg kicked out to the side
  P.push({ dy: 0, hands: [[sl[0] - 4, hy - 1], 'hip'],
    elbows: [[sl[0] - 3, sl[1] - 4], [sr[0] + 3, sr[1] + 3]],
    legs: [[[hl[0], hl[1]], [hl[0] + 1, F]], big ? [[hr[0], hr[1]], [hr[0] + 3, hr[1] + 2], [hr[0] + 6, hr[1] + 3]] : [[hr[0], hr[1]], [hr[0] + 6, hr[1] - 3], [hr[0] + 10, hr[1] - 6]]] });
  // 3. jump (squat for the Ogre): pompoms low and out, knees bent
  if (big) P.push({ dy: 1, hands: [[sl[0] - 4, 23], [sr[0] + 4, 23]],
    elbows: [[sl[0] - 3, sl[1] + 3], [sr[0] + 3, sr[1] + 3]],
    legs: [[[hl[0], hl[1] + 1], [hl[0] - 2, F]], [[hr[0], hr[1] + 1], [hr[0] + 2, F]]] });
  else P.push({ dy: -1, hands: [[sl[0] - 6, sl[1] + 1], [sr[0] + 6, sr[1] + 1]],
    elbows: [[sl[0] - 3, sl[1] - 1], [sr[0] + 3, sr[1] - 1]],
    legs: [[[hl[0], hl[1] - 1], [hl[0] - 3, hl[1] + 3], [hl[0] - 1, F - 2]], [[hr[0], hr[1] - 1], [hr[0] + 3, hr[1] + 3], [hr[0] + 1, F - 2]]] });
  // 4. pyramid base (left one; the right one is this mirrored): legs braced wide, the inner hand up holding the top one's
  //    shin, the outer pompom shaken low
  P.push({ dy: 0, hands: [[sl[0] - 4, sl[1] + 7], { hold: [sr[0] + 1, sr[1] - 5] }],
    elbows: [[sl[0] - 3, sl[1] + 3], [sr[0] + 3, sr[1] - 1]],
    legs: [[[hl[0], hl[1]], [hl[0] - 2, F]], [[hr[0], hr[1]], [hr[0] + 2, F]]] });
  // 5 and 6. pyramid top: feet apart, one on each base's shoulder (feet under her own shoulders), pompoms high, then shaken
  const topLegs = [[[hl[0], hl[1]], [sl[0], F]], [[hr[0], hr[1]], [sr[0], F]]];
  P.push({ dy: 0, hands: [[sl[0] - 4, hy], [sr[0] + 4, hy]], elbows: [[sl[0] - 3, sl[1] - 3], [sr[0] + 3, sr[1] - 3]], legs: topLegs });
  P.push({ dy: 0, hands: [[sl[0] - 6, sl[1] - 3], [sr[0] + 3, hy - 2]], elbows: [[sl[0] - 3, sl[1] - 1], [sr[0] + 2, sr[1] - 4]], legs: topLegs });
  // 7. walking on, hands (and pompoms) on hips, one knee up; the other step is this mirrored
  P.push({ dy: 0, hands: ['hip', 'hip'], walk: true,
    elbows: [[sl[0] - 4, sl[1] + 3], [sr[0] + 4, sr[1] + 3]],
    legs: [[[hl[0], hl[1]], [hl[0], F]], [[hr[0], hr[1]], [hr[0] + 1, hr[1] + (big ? 2 : 4)], [hr[0], F - 2]]] });
  // 8. the other step: left knee up, left hand on the hip, right arm swinging down with its pompom
  P.push({ dy: 0, hands: ['hip', [sr[0] + 3, sl[1] + (big ? 11 : 10)]], walk: true,
    elbows: [[sl[0] - 4, sl[1] + 3], [sr[0] + 2, sr[1] + 5]],
    legs: [[[hl[0], hl[1]], [hl[0] - 1, hl[1] + (big ? 2 : 4)], [hl[0], F - 2]], [[hr[0], hr[1]], [hr[0], F]]] });
  // Your Mum can't be bothered: pompoms no higher than her chin, feet planted, a kick that's just a foot off the ground
  // while she leans the other way (lean: [head, body] moved sideways)
  if (f.lazy) {
    const low = (dl, dr) => [[sl[0] - 3, dl], [sr[0] + 3, dr]], bent = [[sl[0] - 2, sl[1] + 4], [sr[0] + 2, sr[1] + 4]];
    const stand = [[[hl[0], hl[1]], [hl[0], F]], [[hr[0], hr[1]], [hr[0], F]]];
    P[0] = { dy: 0, hands: low(12, 12), elbows: bent, legs: stand };
    P[1] = { dy: 0, lean: [-2, -1], hands: [[sl[0] - 4, 14], 'hip'], elbows: [[sl[0] - 3, sl[1] + 4], [sr[0] + 3, sr[1] + 3]],
      legs: [[[hl[0], hl[1]], [hl[0] - 1, F]], [[hr[0], hr[1]], [hr[0] + 2, hr[1] + 2], [hr[0] + 4, F - 2]]] };
    P[2] = { dy: 0, hands: low(24, 24), elbows: [[sl[0] - 2, sl[1] + 5], [sr[0] + 2, sr[1] + 5]], legs: stand };
    P[4] = Object.assign({}, P[4], { hands: low(12, 12), elbows: bent });
    P[5] = Object.assign({}, P[5], { hands: [[sl[0] - 3, 15], [sr[0] + 3, 10]], elbows: bent });
    [6, 7].forEach(i => { P[i] = Object.assign({}, P[i], { legs: P[i].legs.map(l => l.length === 3 ? [l[0], [l[1][0], l[0][1] + 1], [l[2][0], F - 1]] : l) }); });
  }
  // Tomb Kings walk like an Egyptian: arms bent at right angles at the elbow and wrist, one up and one down, swapping each step
  if (f.egypt) {
    const up = (sx, d) => ({ pom: true, path: [[sx + 4 * d, sl[1] - 1], [sx + 4 * d, sl[1] - 5], [sx + 6 * d, sl[1] - 6]] });
    const down = (sx, d) => ({ pom: true, path: [[sx + 1 * d, sl[1] + 4], [sx + 4 * d, sl[1] + 5], [sx + 5 * d, sl[1] + 7]] });
    P[6] = Object.assign({}, P[6], { hands: [up(sl[0], -1), down(sr[0], 1)], elbows: [[0, 0], [0, 0]] });
    P[7] = Object.assign({}, P[7], { hands: [down(sl[0], -1), up(sr[0], 1)], elbows: [[0, 0], [0, 0]] });
  }
  return P;
}

function build(race) {
  const f = FIG[race];
  SQUIG = !!f.squig;
  return poses(f).map((p, pi) => {
    const dy = p.dy, L = [], [hdx, bdx] = p.lean || [0, 0];
    const shift = ([x, y]) => [x + bdx, y + dy];
    // a tail, behind everything
    if (f.tail) L.push(layer(g => limb(g, f.tail.map(([x, y]) => [x, y + Math.min(0, dy)]), f.tailW, f.tailC[0], f.tailW > 1 ? f.tailC[1] : null), false));
    // legs (behind the skirt): skin, then a sock and shoe at the end
    L.push(layer(g => p.legs.forEach(pts => {
      limb(g, pts, f.legW, f.leg[0], f.leg[1]);
      const [ex, ey] = pts[pts.length - 1], [px, py] = pts[pts.length - 2];
      const len = Math.hypot(ex - px, ey - py), ux = (ex - px) / len, uy = (ey - py) / len;
      limb(g, [[ex - ux * 2, ey - uy * 2], [ex - ux * 0.5, ey - uy * 0.5]], f.legW, f.sock);
      limb(g, [[ex - ux * 0.5, ey - uy * 0.5], [ex + ux * 0.5, ey + uy * 0.5]], f.legW + (uy > 0.7 ? 0 : 0), f.shoe);
      if (uy > 0.7) set(g, ex + (ex < 16 ? -1 : 1) * Math.ceil(f.legW / 2), ey, f.shoe);   // a toe
    }), false));
    // torso and skirt
    L.push(layer(g => stamp(g, f.torso, f.torsoAt[0] + bdx, f.torsoAt[1] + dy), false));
    // head
    L.push(layer(g => { stamp(g, f.head, f.headAt[0] + hdx, f.headAt[1] + dy); (f.bow || []).forEach(([x, y, c]) => set(g, x + hdx, y + dy, c)); }, false));
    if (f.wig && !f.wigFront) L.push(layer(g => stamp(g, f.wig, f.wigAt[0] + hdx, f.wigAt[1] + dy), false));
    // arms and pompoms, each its own layer so they sit in front with an outline
    [0, 1].forEach(i => {
      const s = shift(f.shoulder[i]), e = shift(p.elbows[i]), h = p.hands[i];
      if (h && h.path) {   // an arm drawn along its own joints, no pompom
        L.push(layer(g => limb(g, [s].concat(h.path.map(([x, y]) => [x, y + dy])), f.armW, f.skin[0], f.skin[1]), false));
        if (h.pom) { const [px, py] = h.path[h.path.length - 1]; L.push(layer(g => pompom(g, px, py + dy, f.pomR * 0.85), false)); }
      } else if (h && h.hold) {   // holding the top one's shin, pompom and all
        L.push(layer(g => pompom(g, h.hold[0] + (i ? 2 : -2), h.hold[1] - 1, f.pomR * 0.8), false));
        L.push(layer(g => limb(g, [s, e, h.hold], f.armW, f.skin[0], f.skin[1]), false));
      } else if (h === 'hip') {
        const hip = p.hipPom === undefined && p.walk ? [f.shoulder[i][0] + bdx - (i ? 1 : -1), f.torsoAt[1] + 5 + dy] : [f.shoulder[i][0] + bdx - (i ? 2 : -2), f.torsoAt[1] + 6 + dy];
        L.push(layer(g => pompom(g, hip[0] + (i ? 4 : -4), hip[1] + 2, f.pomR * 0.8), false));   // the pompom rests against the hip
        L.push(layer(g => limb(g, [s, e, hip], f.armW, f.skin[0], f.skin[1]), false));
        if (p.hipPom) L.push(layer(g => pompom(g, hip[0] + (i ? 1 : -1), hip[1] + 1, f.pomR * 0.75), false));
      } else {
        const hh = p.dy && !f.big ? [h[0], h[1] + 0] : h;
        L.push(layer(g => limb(g, [s, e, hh], f.armW, f.skin[0], f.skin[1]), false));
        L.push(layer(g => pompom(g, hh[0], hh[1], f.pomR), false));
      }
    });
    if (f.wig && f.wigFront) L.push(layer(g => stamp(g, f.wig, f.wigAt[0] + hdx, f.wigAt[1] + dy), false));   // pigtails in front of the arms
    if (f.flies) { const g = blank(); f.flies.forEach(([x, y], j) => { const fx = x + ((pi + j) % 3) - 1, fy = y + ((pi * 2 + j) % 3) - 1 + 1; set(g, fx, fy, 'e'); set(g, fx + ((pi + j) % 2 ? 1 : -1), fy - 1, 'W'); }); L.push(g); }
    return compose(L);
  });
}

const OUT = {};
for (const r of Object.keys(FIG)) OUT[r] = build(r);
if (typeof module !== 'undefined') module.exports = OUT;
module.exports.PYR = Object.fromEntries(Object.entries(FIG).map(([k, f]) => [k, { w: f.shoulder[1][0] - f.shoulder[0][0], sy: f.shoulder[0][1], foot: f.foot }]));
if (require.main === module) require('fs').writeFileSync(__dirname + '/cheer.json', JSON.stringify(Object.assign({}, OUT)));
module.exports.FIG = FIG;

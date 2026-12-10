# Cheerleaders (in the game since v6.30: the half-time show)

Cheerleader sprites for the half-time show, celebrations and trophy ceremony. All races are signed off and in `index.html`
(`CHEER_SPR`, `CHEER_PYR`, `CHEER`). To change one: edit its FIG in `gen.js`, run `node gen.js` (writes cheer.json), look at it in
`preview.html` (its DATA block is cheer.json + reference player sprites), then `node pack.js` writes `cheer-data.js`: paste it over
the `CHEER_SPR` / `CHEER_PYR` lines in index.html. The mixed squads (oldworld, underworld) are `MIX` in `CHEER`.

- `gen.js` builds the 32x32 grids (same letter palette as `SPRITES` in index.html) from layered parts, each
  layer outlined on its own. `node gen.js` writes `cheer.json`: per race, 8 poses:
  0 V, 1 high kick (hand on hip), 2 jump (Ogre: shimmy), 3 pyramid base (mirror it for the right base),
  4 pyramid top, 5 top shake, 6 walk on (hands on hips), 7 walk, other step.
- Pyramid layout (`PYR` in gen.js, w = shoulder gap): bases 2w apart, the top at x w, y shoulderY - 32.
- `preview.html` is the review page (data inline), as shown to the owner.
- Done and signed off: human, highelf, orc, ogre (Your Mum: grumpy brows, small lipstick pout; since v6.41 `lazy`: unbothered low moves, a kick that's a foot off the ground with a `lean`, long pigtails).
- Batch 2, signed off: dwarf (extra short and stocky, bearded, lipstick), woodelf, skaven (tail), lizardmen = Skink (tail). Tails: `tail` in FIG.
- Batch 3, signed off: darkelf, goblin (small, blonde wig drawn as its own layer `wig`, big pigtails in front of the arms `wigFront`, `handY` raises the V pompoms), undead (skeleton in a pink wig), norse.
- Batch 4, signed off: amazon, halfling (small, stout), nurgle (rotten, `flies`), vampire.
- Batch 5, signed off: blackorc, bretonnian (hennin hat and veil), khorne (red daemon with tail), snotling (tiny, scruffy hair).
- Batch 6, signed off: chaosdwarf (dwarf build, iron hat as `wig`), tombkings (mummy queen), gnome (small, pointed hat), necromantic (a ghoul).
- Batch 7, signed off: imperial (yellow wig), elvenunion (ponytail, sweatband), nightgoblin (goblin build, black hood as `wig`, squigs for pompoms: `squig: true`), chaoschosen (a beastwoman).
- Batch 8, waiting for review: oldworld and underworld are mixed squads made of existing grids (`mix` in the preview: human/dwarf/halfling and skaven/goblin/snotling, the last one on top of the pyramid), no new grids; renegades (a punk with a mohawk).
- preview.html: #batch-N switches which batch it shows (default: the newest).

# Cheerleaders (work in progress, not in the game yet)

Cheerleader sprites for the half-time show, celebrations and trophy ceremony. They're kept here, off `main`,
until every race is done, then added to `index.html` in one go.

- `gen.js` builds the 32x32 grids (same letter palette as `SPRITES` in index.html) from layered parts, each
  layer outlined on its own. `node gen.js` writes `cheer.json`: per race, 8 poses:
  0 V, 1 high kick (hand on hip), 2 jump (Ogre: shimmy), 3 pyramid base (mirror it for the right base),
  4 pyramid top, 5 top shake, 6 walk on (hands on hips), 7 walk, other step.
- Pyramid layout (`PYR` in gen.js, w = shoulder gap): bases 2w apart, the top at x w, y shoulderY - 32.
- `preview.html` is the review page (data inline), as shown to the owner.
- Done and signed off: human, highelf, orc, ogre (Your Mum: grumpy brows, small lipstick pout, feeble kick).
- Batch 2, signed off: dwarf (extra short and stocky, bearded, lipstick), woodelf, skaven (tail), lizardmen = Skink (tail). Tails: `tail` in FIG.
- Batch 3, waiting for review: darkelf, goblin, undead (skeleton in a pink wig), norse.
- preview.html: #batch-1, #batch-2, #batch-3 switch which batch it shows (default: the newest).

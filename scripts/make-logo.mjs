// Turns the wordmark into outlines so the logo never waits for a font.
// Run after changing the logo typeface or spacing:  node scripts/make-logo.mjs
// Output: src/data/logo.json, in units where 1000 = one em, y axis pointing down, baseline at y = 0.
import { readFileSync, writeFileSync } from 'node:fs';
import opentype from 'opentype.js';

const load = (file) => {
  const buffer = readFileSync(new URL(`../node_modules/@fontsource/${file}`, import.meta.url));
  return opentype.parse(buffer.buffer.slice(buffer.byteOffset, buffer.byteOffset + buffer.byteLength));
};

// `fonts` is one font file or several: a letter is taken from the first file that has it
// (the typeface comes in parts: Latin, Cyrillic, extended Cyrillic with the Kazakh letters).
function outline(fonts, text, tracking) {
  const list = [fonts].flat();
  const scale = 1000 / list[0].unitsPerEm;
  const chars = [...text];
  const picked = chars.map((char) => list.find((font) => font.charToGlyphIndex(char) > 0) ?? list[0]);
  const glyphs = chars.map((char, i) => picked[i].charToGlyph(char));
  let x = 0;
  const letters = glyphs.map((glyph, i) => {
    if (i > 0) x += (picked[i] === picked[i - 1] ? picked[i].getKerningValue(glyphs[i - 1], glyph) * scale : 0) + tracking;
    const box = glyph.getBoundingBox();
    const letter = {
      char: chars[i],
      d: glyph.getPath(x, 0, 1000).toPathData(1),
      x1: +(x + box.x1 * scale).toFixed(1),
      x2: +(x + box.x2 * scale).toFixed(1),
      top: +(box.y2 * scale).toFixed(1),
      empty: box.x1 === box.x2,
    };
    x += glyph.advanceWidth * scale;
    return letter;
  });
  const drawn = letters.filter((l) => !l.empty);
  const left = Math.min(...drawn.map((l) => l.x1));
  const right = Math.max(...drawn.map((l) => l.x2));
  return { letters, left: +left.toFixed(1), right: +right.toFixed(1), top: Math.max(...drawn.map((l) => l.top)) };
}

// "twinlux" in Unbounded Light, with a dotless i: the flame stands where the dot would be.
const word = outline(load('unbounded/files/unbounded-latin-300-normal.woff'), 'twınlux', 10);
const i = word.letters.find((l) => l.char === 'ı');
// The descriptor under the name, in Golos Text, one drawing per language of the site.
// The words are the `descriptor` texts in src/data/site.ts, in capitals.
const golos = ['cyrillic', 'cyrillic-ext', 'latin'].map((part) => load(`golos-text/files/golos-text-${part}-400-normal.woff`));
const descriptors = { ru: 'СВЕТОТЕХНИКА', kk: 'ЖАРЫҚ ТЕХНИКАСЫ', en: 'LIGHTING' };
const desc = Object.fromEntries(
  Object.entries(descriptors).map(([lang, text]) => {
    const drawn = outline(golos, text, 320);
    return [lang, { d: drawn.letters.map((l) => l.d).join(''), left: drawn.left, width: +(drawn.right - drawn.left).toFixed(1), top: drawn.top }];
  })
);

const data = {
  word: {
    letters: word.letters.map(({ char, d }) => ({ char, d })),
    left: word.left,
    width: +(word.right - word.left).toFixed(1),
    top: word.top,
    iCenter: +((i.x1 + i.x2) / 2).toFixed(1),
    xHeight: i.top,
  },
  desc,
};
writeFileSync(new URL('../src/data/logo.json', import.meta.url), JSON.stringify(data));
console.log('word', data.word.width, 'x', data.word.top, '| i centre', data.word.iCenter, '| x-height', data.word.xHeight, '| desc', Object.entries(desc).map(([lang, d]) => `${lang} ${d.width} x ${d.top}`).join(', '));

// Turns the wordmark into outlines so the logo never waits for a font.
// Run after changing the logo typeface or spacing:  node scripts/make-logo.mjs
// Output: src/data/logo.json, in units where 1000 = one em, y axis pointing down, baseline at y = 0.
import { readFileSync, writeFileSync } from 'node:fs';
import opentype from 'opentype.js';

const load = (file) => {
  const buffer = readFileSync(new URL(`../node_modules/@fontsource/${file}`, import.meta.url));
  return opentype.parse(buffer.buffer.slice(buffer.byteOffset, buffer.byteOffset + buffer.byteLength));
};

function outline(font, text, tracking) {
  const scale = 1000 / font.unitsPerEm;
  const glyphs = [...text].map((char) => font.charToGlyph(char));
  let x = 0;
  const letters = glyphs.map((glyph, i) => {
    if (i > 0) x += font.getKerningValue(glyphs[i - 1], glyph) * scale + tracking;
    const box = glyph.getBoundingBox();
    const letter = {
      char: [...text][i],
      d: glyph.getPath(x, 0, 1000).toPathData(1),
      x1: +(x + box.x1 * scale).toFixed(1),
      x2: +(x + box.x2 * scale).toFixed(1),
      top: +(box.y2 * scale).toFixed(1),
    };
    x += glyph.advanceWidth * scale;
    return letter;
  });
  const left = Math.min(...letters.map((l) => l.x1));
  const right = Math.max(...letters.map((l) => l.x2));
  return { letters, left: +left.toFixed(1), right: +right.toFixed(1), top: Math.max(...letters.map((l) => l.top)) };
}

// "twinlux" in Unbounded Light, with a dotless i: the flame stands where the dot would be.
const word = outline(load('unbounded/files/unbounded-latin-300-normal.woff'), 'twınlux', 10);
const i = word.letters.find((l) => l.char === 'ı');
// The descriptor under the name, in Golos Text.
const desc = outline(load('golos-text/files/golos-text-cyrillic-400-normal.woff'), 'СВЕТОТЕХНИКА', 320);

const data = {
  word: {
    letters: word.letters.map(({ char, d }) => ({ char, d })),
    left: word.left,
    width: +(word.right - word.left).toFixed(1),
    top: word.top,
    iCenter: +((i.x1 + i.x2) / 2).toFixed(1),
    xHeight: i.top,
  },
  desc: {
    d: desc.letters.map((l) => l.d).join(''),
    left: desc.left,
    width: +(desc.right - desc.left).toFixed(1),
    top: desc.top,
  },
};
writeFileSync(new URL('../src/data/logo.json', import.meta.url), JSON.stringify(data));
console.log('word', data.word.width, 'x', data.word.top, '| i centre', data.word.iCenter, '| x-height', data.word.xHeight, '| desc', data.desc.width, 'x', data.desc.top);

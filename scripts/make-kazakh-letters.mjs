// Kazakh letters for the headings.
//
// The heading typeface (Unbounded) has no Ә Ғ Қ Ң Ө Ұ Ү Һ, so a browser would take just those letters
// from another font and they would stand out inside a word. This script builds them from Unbounded's own
// shapes and writes a small font per weight with nothing but these 16 letters:
//
//   Қ қ Ң ң   К к Н н with the tail of Ц ц
//   Ғ ғ       Г г with a bar across the stem
//   Ө ө       О о with a bar inside
//   Ү ү       Latin Y; Latin v with a stem below the line
//   Ұ ұ       Ү ү with a bar across the stem
//   Ә ә       Latin e turned upside down; the capital is a lighter e enlarged to the height of О
//   Һ һ       Latin h; the capital has the height of the capitals and a wider arch
//
// Run after updating @fontsource/unbounded or changing the weights:  node scripts/make-kazakh-letters.mjs
// Output: src/assets/fonts/twinlux-display-kk-<weight>.otf, used by @font-face rules in src/styles/global.css.
// Unbounded is licensed under the SIL Open Font License 1.1; these derived letters are under the same licence
// (see src/assets/fonts/LICENSE.txt) and carry their own family name.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import opentype from 'opentype.js';

/** Heading weights used on the site: the Unbounded weights imported in src/layouts/Base.astro. */
const WEIGHTS = [300, 400, 500];
const FAMILY = 'Twinlux Display KK';

const load = (part, weight) => {
  const buffer = readFileSync(new URL(`../node_modules/@fontsource/unbounded/files/unbounded-${part}-${weight}-normal.woff`, import.meta.url));
  return opentype.parse(buffer.buffer.slice(buffer.byteOffset, buffer.byteOffset + buffer.byteLength));
};

// ── Small outline tools. Outlines are lists of commands with y pointing up; outer shapes run clockwise.
const clone = (glyph) => glyph.path.commands.map((command) => ({ ...command }));
const map = (commands, fn) =>
  commands.map((command) => {
    const next = { ...command };
    for (const [x, y] of [['x', 'y'], ['x1', 'y1'], ['x2', 'y2']]) {
      if (next[x] !== undefined) [next[x], next[y]] = fn(next[x], next[y]);
    }
    return next;
  });
/** A closed shape from corner points, turned clockwise so it adds to the letter instead of cutting a hole. */
function shape(points) {
  let area = 0;
  points.forEach(([x, y], i) => {
    const [nx, ny] = points[(i + 1) % points.length];
    area += x * ny - nx * y;
  });
  const ordered = area > 0 ? [...points].reverse() : points;
  return [...ordered.map(([x, y], i) => ({ type: i ? 'L' : 'M', x: Math.round(x), y: Math.round(y) })), { type: 'Z' }];
}
const rect = (x1, y1, x2, y2) => shape([[x1, y1], [x1, y2], [x2, y2], [x2, y1]]);
const box = (commands) => {
  const xs = commands.flatMap((c) => [c.x, c.x1, c.x2].filter((v) => v !== undefined));
  const ys = commands.flatMap((c) => [c.y, c.y1, c.y2].filter((v) => v !== undefined));
  return { x1: Math.min(...xs), x2: Math.max(...xs), y1: Math.min(...ys), y2: Math.max(...ys) };
};
/** Splits an outline into its closed shapes. */
const contours = (commands) => commands.reduce((list, c) => (c.type === 'M' ? list.push([c]) : list.at(-1).push(c), list), []);

function build(weight) {
  const cyr = load('cyrillic', weight);
  const lat = load('latin', weight);
  const glyph = (font, char) => font.charToGlyph(char);
  const made = [];
  const add = (char, commands, advance) =>
    made.push({ char, commands: map(commands, (x, y) => [Math.round(x), Math.round(y)]), advance: Math.round(advance) });
  const stemOf = (font, char) => {
    const b = box(clone(glyph(font, char)));
    return b.x2 - b.x1;
  };
  // The two lightest weights: the capital Ә is made from the "e" on the line between them (see below).
  const thin = load('latin', 200);
  const light = load('latin', 300);

  for (const upper of [true, false]) {
    const pick = (cap, small) => (upper ? cap : small);
    const stem = box(clone(glyph(lat, pick('I', 'l'))));
    const stemWidth = stem.x2 - stem.x1;

    // The tail of Ц: a foot to the right of the stem and a tick below the line.
    const tse = glyph(cyr, pick('Ц', 'ц'));
    const [, c1, c2, c3, c4, c5] = tse.path.commands;
    const tail = { foot: c3.x - c1.x, bar: c2.y, depth: c4.y, inner: c5.x - c1.x, side: tse.advanceWidth - c3.x };

    // Ң: Н with that tail on its right stem.
    const en = glyph(cyr, pick('Н', 'н'));
    const enBox = box(clone(en));
    const enRight = enBox.x2;
    add(
      pick('Ң', 'ң'),
      [...clone(en), ...shape([[enRight - 10, tail.bar], [enRight + tail.foot, tail.bar], [enRight + tail.foot, tail.depth], [enRight + tail.inner, tail.depth], [enRight + tail.inner, 0], [enRight - 10, 0]])],
      enRight + tail.foot + tail.side
    );

    // Қ: К with a shorter tail at the end of its leg.
    const ka = glyph(cyr, pick('К', 'к'));
    const kaCommands = clone(ka);
    const kaBox = box(kaCommands);
    const tipIndex = kaCommands.findIndex((c) => c.x === kaBox.x2 && c.y === 0);
    const tip = kaCommands[tipIndex];
    const above = kaCommands[tipIndex - 1]; // where the outer edge of the leg comes from
    const legAt = (y) => tip.x + ((above.x - tip.x) * y) / above.y;
    const kaOuter = tip.x + tail.foot * 0.5;
    const kaInner = kaOuter - (tail.foot - tail.inner);
    add(
      pick('Қ', 'қ'),
      [...kaCommands, ...shape([[legAt(tail.bar) - 12, tail.bar], [kaOuter, tail.bar], [kaOuter, tail.depth], [kaInner, tail.depth], [kaInner, 6]])],
      kaOuter + tail.side
    );

    // Ғ: Г with a bar across the stem. The letter moves to the right to make room for the left end of the bar,
    // so the bar keeps half of the space the letter has before it instead of eating that space.
    const ge = glyph(cyr, pick('Г', 'г'));
    const geCommands = clone(ge);
    const geBox = box(geCommands);
    const geStemRight = geCommands[3].x;
    const stroke = geBox.y2 - geCommands[2].y; // thickness of a horizontal stroke
    const bar = stroke * 0.86;
    const geMiddle = geBox.y2 * 0.46;
    const reach = { left: stemWidth * 0.45, right: stemWidth * 0.6 };
    const geShift = Math.max(0, geBox.x1 * 0.5 - (geBox.x1 - reach.left));
    add(
      pick('Ғ', 'ғ'),
      [
        ...map(geCommands, (x, y) => [x + geShift, y]),
        ...rect(geBox.x1 - reach.left + geShift, geMiddle - bar / 2, geStemRight + reach.right + geShift, geMiddle + bar / 2),
      ],
      ge.advanceWidth + geShift
    );

    // Ө: О with a bar from side to side inside it.
    const o = glyph(cyr, pick('О', 'о'));
    const oCommands = clone(o);
    const [outer, inner] = contours(oCommands).map(box);
    const oMiddle = (outer.y1 + outer.y2) / 2;
    add(pick('Ө', 'ө'), [...oCommands, ...rect(inner.x1 - 24, oMiddle - bar / 2, inner.x2 + 24, oMiddle + bar / 2)], o.advanceWidth);

    // Ү: the capital is Latin Y; the small letter is Latin v with a stem going below the line.
    let ue;
    let ueStem;
    if (upper) {
      const y = glyph(lat, 'Y');
      ue = { commands: clone(y), advance: y.advanceWidth };
      const [c0, cStemLeft, cFork] = ue.commands; // bottom right, bottom left, where the stem ends
      ueStem = { x1: cStemLeft.x, x2: c0.x, y1: 0, y2: cFork.y };
    } else {
      const v = glyph(lat, 'v');
      const vCommands = clone(v);
      const feet = vCommands.filter((c) => c.y === 0).map((c) => c.x);
      const centre = (Math.min(...feet) + Math.max(...feet)) / 2;
      const depth = box(clone(glyph(cyr, 'у'))).y1;
      ueStem = { x1: centre - stemWidth / 2, x2: centre + stemWidth / 2, y1: depth, y2: 0 };
      ue = { commands: [...vCommands, ...rect(ueStem.x1, depth, ueStem.x2, 40)], advance: v.advanceWidth };
    }
    add(pick('Ү', 'ү'), ue.commands, ue.advance);

    // Ұ: Ү with a bar across its stem.
    const ueMiddle = upper ? ueStem.y2 * 0.45 : ueStem.y1 * 0.52;
    add(
      pick('Ұ', 'ұ'),
      [...ue.commands, ...rect(ueStem.x1 - stemWidth * 0.72, ueMiddle - bar / 2, ueStem.x2 + stemWidth * 0.72, ueMiddle + bar / 2)],
      ue.advance
    );

    // Ә: Latin e turned upside down.
    // For the capital the e is enlarged to the height of О. Enlarging makes strokes thicker, so a lighter e is
    // taken first: the weights of this typeface lie on one line, and the e with the stroke that is needed is
    // found on the line through its 200 and 300 weights (followed past 300 for the heavier headings).
    let e = { commands: clone(glyph(lat, 'e')), advance: glyph(lat, 'e').advanceWidth };
    let scale = 1;
    if (upper) {
      const from = glyph(thin, 'e');
      const to = glyph(light, 'e');
      const same = from.path.commands.length === to.path.commands.length && from.path.commands.every((c, i) => c.type === to.path.commands[i].type);
      if (!same) throw new Error('The outlines of "e" at weights 200 and 300 no longer match: the capital Ә cannot be built.');
      const height = box(e.commands);
      scale = (outer.y2 - outer.y1) / (height.y2 - height.y1);
      const [stemThin, stemLight] = [stemOf(thin, 'l'), stemOf(light, 'l')];
      // The e has thinner horizontal strokes than the capitals do, so its stems are left a little heavier:
      // the difference is split between the two.
      const t = ((stemWidth * 1.045) / scale - stemThin) / (stemLight - stemThin);
      const mix = (a, b) => a + (b - a) * t;
      e = {
        commands: from.path.commands.map((c, i) => {
          const d = to.path.commands[i];
          const next = { type: c.type };
          for (const key of ['x', 'y', 'x1', 'y1', 'x2', 'y2']) if (c[key] !== undefined) next[key] = mix(c[key], d[key]);
          return next;
        }),
        advance: mix(from.advanceWidth, to.advanceWidth),
      };
    }
    const eBox = box(e.commands);
    add(pick('Ә', 'ә'), map(e.commands, (x, y) => [(eBox.x1 + eBox.x2 - x) * scale, (eBox.y2 - y) * scale + outer.y1]), e.advance * scale);

    // Һ: Latin h. The capital keeps the stems of h, but it is as tall as the capitals and its arch is
    // stretched to the width of a capital, so it does not read as the small letter.
    const h = glyph(lat, 'h');
    if (!upper) add('һ', clone(h), h.advanceWidth);
    else {
      const hCommands = clone(h);
      const hBox = box(hCommands);
      const feet = [...new Set(hCommands.filter((c) => c.y === 0).map((c) => c.x))].sort((a, b) => a - b);
      if (feet.length !== 4) throw new Error('Unexpected outline of "h": the capital Һ cannot be built.');
      const [, inLeft, inRight] = feet; // inner edges of the two stems
      const archTop = Math.max(...hCommands.filter((c) => c.x > inLeft + 1).flatMap((c) => [c.y, c.y1 ?? c.y]));
      const widen = (enBox.x2 - enBox.x1) * 0.95 - (hBox.x2 - hBox.x1);
      const stretch = 1 + widen / (inRight - inLeft);
      const move = enBox.x1 - hBox.x1;
      const capHeight = enBox.y2;
      add(
        'Һ',
        map(hCommands, (x, y) => [
          (x <= inLeft ? x : x < inRight ? inLeft + (x - inLeft) * stretch : x + widen) + move,
          y <= archTop ? y : archTop + ((y - archTop) * (capHeight - archTop)) / (hBox.y2 - archTop),
        ]),
        hBox.x2 + widen + move + (en.advanceWidth - enBox.x2)
      );
    }
  }

  const toPath = (commands) => {
    const path = new opentype.Path();
    path.commands = commands;
    return path;
  };
  const glyphs = [
    new opentype.Glyph({ name: '.notdef', unicode: 0, advanceWidth: 600, path: new opentype.Path() }),
    ...made
      .sort((a, b) => a.char.codePointAt(0) - b.char.codePointAt(0))
      .map(({ char, commands, advance }) => {
        const code = char.codePointAt(0);
        return new opentype.Glyph({ name: 'uni' + code.toString(16).toUpperCase().padStart(4, '0'), unicode: code, advanceWidth: advance, path: toPath(commands) });
      }),
  ];
  const font = new opentype.Font({
    familyName: FAMILY,
    styleName: `W${weight}`,
    unitsPerEm: cyr.unitsPerEm,
    ascender: cyr.ascender,
    descender: cyr.descender,
    copyright: 'Kazakh letters derived from Unbounded, Copyright 2022 The Unbounded Project Authors (https://github.com/googlefonts/unbounded)',
    license: 'This Font Software is licensed under the SIL Open Font License, Version 1.1.',
    licenseURL: 'https://openfontlicense.org',
    glyphs,
  });
  return { font, letters: made.map((m) => m.char).join('') };
}

const out = new URL('../src/assets/fonts/', import.meta.url);
mkdirSync(out, { recursive: true });
for (const weight of WEIGHTS) {
  const { font, letters } = build(weight);
  const bytes = Buffer.from(font.toArrayBuffer());
  writeFileSync(new URL(`twinlux-display-kk-${weight}.otf`, out), bytes);
  console.log(weight, [...letters].sort().join(''), bytes.length, 'bytes');
}

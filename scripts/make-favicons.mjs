// Makes the site icon in the formats that do not read SVG: Safari on the iPhone, Yandex, old browsers.
// Run after changing public/favicon.svg:  node scripts/make-favicons.mjs
// Output: public/favicon.ico (16, 32 and 48 px) and public/apple-touch-icon.png (180 px).
import { readFileSync, writeFileSync } from 'node:fs';
import sharp from 'sharp';

const dir = new URL('../public/', import.meta.url);
const svg = readFileSync(new URL('favicon.svg', dir));
const png = (size) => sharp(svg, { density: (72 * size) / 64 * 4 }).resize(size, size).png({ compressionLevel: 9 });

// An .ico file is a small table of contents followed by the pictures themselves, here as PNG.
const sizes = [16, 32, 48];
const pictures = await Promise.all(sizes.map((size) => png(size).toBuffer()));
const header = Buffer.alloc(6 + 16 * sizes.length);
header.writeUInt16LE(1, 2); // type: icon
header.writeUInt16LE(sizes.length, 4);
let offset = header.length;
sizes.forEach((size, i) => {
  const entry = 6 + 16 * i;
  header.writeUInt8(size, entry); // width
  header.writeUInt8(size, entry + 1); // height
  header.writeUInt16LE(1, entry + 4); // colour planes
  header.writeUInt16LE(32, entry + 6); // bits per pixel
  header.writeUInt32LE(pictures[i].length, entry + 8);
  header.writeUInt32LE(offset, entry + 12);
  offset += pictures[i].length;
});
writeFileSync(new URL('favicon.ico', dir), Buffer.concat([header, ...pictures]));

// The iPhone rounds the corners itself, so its picture is a full square in the background colour of the icon.
await png(180).flatten({ background: '#0b0e14' }).toFile(new URL('apple-touch-icon.png', dir).pathname);

console.log('favicon.ico and apple-touch-icon.png are written to public/');

/* Builds the site icons from the prepared logo (public/logo-mpos.png), centred on
   a square transparent canvas — the mark is trimmed to its bounding box, so
   writing it straight into a 32x32 box would squash it.

   Also writes public/favicon.ico (16/32/48/64, PNG-compressed entries). Both
   browsers and Google's favicon crawler fall back to /favicon.ico when no
   usable <link rel="icon"> is declared, and a 404 there is what leaves the
   generic globe in search results.

   Usage: node scripts/make-favicons.js [sourceLogo] */
const path = require('path');
const fs = require('fs');
const sharp = require('sharp');

const PUBLIC = path.join(__dirname, '..', 'public');
const SRC = process.argv[2] || path.join(PUBLIC, 'logo-mpos.png');
const TARGETS = [
  ['favicon-32.png', 32, 'transparent'],
  ['icon-64.png', 64, 'transparent'],
  ['apple-touch-icon.png', 180, 'transparent'],
  // Square, opaque: Schema.org asks for a >=112px square logo, and Google
  // centre-crops non-square images — which would clip the mark.
  ['logo-mpos-square.png', 512, '#ffffff'],
];
const FILL = 0.8; // share of the icon box the mark should span (width)

const bg = (mode) =>
  mode === 'transparent'
    ? { r: 0, g: 0, b: 0, alpha: 0 }
    : { r: parseInt(mode.slice(1, 3), 16), g: parseInt(mode.slice(3, 5), 16), b: parseInt(mode.slice(5, 7), 16), alpha: 1 };

(async () => {
  if (!fs.existsSync(SRC)) {
    console.error('missing source:', SRC);
    process.exit(1);
  }

  const meta = await sharp(SRC).metadata();

  const render = async (size, mode) => {
    const w = Math.round(size * FILL);
    const h = Math.max(1, Math.round((w * meta.height) / meta.width));
    const mark = await sharp(SRC).resize({ width: w, height: h }).png().toBuffer();

    return sharp({
      create: { width: size, height: size, channels: 4, background: bg(mode) },
    })
      .composite([{ input: mark, gravity: 'center' }])
      .png({ compressionLevel: 9 })
      .toBuffer();
  };

  for (const [name, size, mode] of TARGETS) {
    const out = await render(size, mode);
    fs.writeFileSync(path.join(PUBLIC, name), out);
    console.log(`${name}: ${size}x${size}  ${mode}  ${(out.length / 1024).toFixed(1)} KB`);
  }

  // /favicon.ico: PNG-compressed entries inside an ICO container (valid since
  // Vista). Google accepts png/gif/jpeg/svg/webp — it reads the PNG payload,
  // not the container — and the sizes cover the 48px minimum it asks for.
  const ICO_SIZES = [16, 32, 48, 64];
  const images = [];
  for (const size of ICO_SIZES) images.push({ size, data: await render(size, 'transparent') });

  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type: icon
  header.writeUInt16LE(images.length, 4);

  let offset = 6 + images.length * 16;
  const entries = [];
  for (const { size, data } of images) {
    const e = Buffer.alloc(16);
    e.writeUInt8(size >= 256 ? 0 : size, 0); // width (0 = 256)
    e.writeUInt8(size >= 256 ? 0 : size, 1); // height
    e.writeUInt8(0, 2); // palette colours
    e.writeUInt8(0, 3); // reserved
    e.writeUInt16LE(1, 4); // colour planes
    e.writeUInt16LE(32, 6); // bits per pixel
    e.writeUInt32LE(data.length, 8);
    e.writeUInt32LE(offset, 12);
    entries.push(e);
    offset += data.length;
  }

  const ico = Buffer.concat([header, ...entries, ...images.map((i) => i.data)]);
  fs.writeFileSync(path.join(PUBLIC, 'favicon.ico'), ico);
  console.log(`favicon.ico: ${ICO_SIZES.join('/')}  ${(ico.length / 1024).toFixed(1)} KB`);
})();

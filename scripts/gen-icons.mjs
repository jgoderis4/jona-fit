// Genereert de PWA-iconen zonder externe dependencies.
// Volt-limoen afgeronde vierkant (#CCFF80) met een donkere bliksem (#213600).
import zlib from 'node:zlib';
import fs from 'node:fs';
import path from 'node:path';

const OUT = path.resolve(process.cwd(), 'public/icons');
fs.mkdirSync(OUT, { recursive: true });

const SURFACE = [0x10, 0x14, 0x18];
const PRIMARY = [0xcc, 0xff, 0x80];
const ON_PRIMARY = [0x21, 0x36, 0x00];

// CRC32 voor PNG-chunks
const crcTable = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[n] = c >>> 0;
  }
  return t;
})();
function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = crcTable[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}
function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, 'ascii');
  const body = Buffer.concat([typeBuf, data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(body), 0);
  return Buffer.concat([len, body, crc]);
}

// Afgeronde-vierkant test
function inRoundedRect(x, y, size, radius, inset) {
  const min = inset;
  const max = size - inset;
  if (x < min || x >= max || y < min || y >= max) return false;
  const r = radius;
  const corners = [
    [min + r, min + r],
    [max - r, min + r],
    [min + r, max - r],
    [max - r, max - r],
  ];
  const inCornerBox =
    (x < min + r || x > max - r) && (y < min + r || y > max - r);
  if (!inCornerBox) return true;
  // dichtstbijzijnde hoek
  let cx = x < min + r ? corners[0][0] : corners[1][0];
  let cy = y < min + r ? corners[0][1] : corners[2][1];
  return (x - cx) ** 2 + (y - cy) ** 2 <= r * r;
}

// Bliksem-polygoon (genormaliseerd op 0..1), geschaald naar canvas
function pointInPolygon(px, py, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i][0], yi = poly[i][1];
    const xj = poly[j][0], yj = poly[j][1];
    const intersect = yi > py !== yj > py && px < ((xj - xi) * (py - yi)) / (yj - yi) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

function makePng(size, { maskable }) {
  const radius = maskable ? size * 0.5 : size * 0.22; // maskable = bijna rond safe-zone
  const inset = maskable ? 0 : Math.round(size * 0.06);
  const bolt = [
    [0.56, 0.08], [0.34, 0.54], [0.48, 0.54], [0.42, 0.92],
    [0.68, 0.42], [0.53, 0.42], [0.62, 0.08],
  ].map(([x, y]) => [x * size, y * size]);

  const raw = Buffer.alloc((size * 4 + 1) * size);
  let p = 0;
  for (let y = 0; y < size; y++) {
    raw[p++] = 0; // filter: none
    for (let x = 0; x < size; x++) {
      let col;
      let a = 255;
      const inTile = inRoundedRect(x + 0.5, y + 0.5, size, radius, inset);
      if (!inTile) {
        col = SURFACE;
        a = maskable ? 255 : 0; // transparant buiten tegel (behalve maskable)
        if (maskable) col = SURFACE;
      } else if (pointInPolygon(x + 0.5, y + 0.5, bolt)) {
        col = ON_PRIMARY;
      } else {
        col = PRIMARY;
      }
      raw[p++] = col[0];
      raw[p++] = col[1];
      raw[p++] = col[2];
      raw[p++] = a;
    }
  }

  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  const idat = zlib.deflateSync(raw, { level: 9 });
  return Buffer.concat([
    sig,
    chunk('IHDR', ihdr),
    chunk('IDAT', idat),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

const targets = [
  ['icon-192.png', 192, { maskable: false }],
  ['icon-512.png', 512, { maskable: false }],
  ['icon-512-maskable.png', 512, { maskable: true }],
  ['apple-touch-icon.png', 180, { maskable: true }],
];
for (const [name, size, opts] of targets) {
  fs.writeFileSync(path.join(OUT, name), makePng(size, opts));
  console.log('geschreven:', name, size + 'x' + size);
}

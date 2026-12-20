// Genereert het Jona Fit-logo (kettlebell + bliksem) als PWA-iconen + favicon.
// Geen externe dependencies — pure PNG-encoder via ingebouwde zlib.
import zlib from 'node:zlib';
import fs from 'node:fs';
import path from 'node:path';

const OUT = path.resolve(process.cwd(), 'public/icons');
fs.mkdirSync(OUT, { recursive: true });

const PRIMARY = [0xcc, 0xff, 0x80]; // volt-limoen (achtergrond)
const DARK = [0x1f, 0x33, 0x00];    // donker (kettlebell)

// --- PNG-encoder ----------------------------------------------------------
const crcTable = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[n] = c >>> 0;
  }
  return t;
})();
const crc32 = (buf) => {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = crcTable[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
};
function chunk(type, data) {
  const len = Buffer.alloc(4); len.writeUInt32BE(data.length, 0);
  const body = Buffer.concat([Buffer.from(type, 'ascii'), data]);
  const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(body), 0);
  return Buffer.concat([len, body, crc]);
}

// --- Vorm-helpers (genormaliseerde coördinaten 0..1) ----------------------
function inRoundedRect(x, y, radius, inset) {
  const min = inset, max = 1 - inset, r = radius;
  if (x < min || x >= max || y < min || y >= max) return false;
  const nearX = x < min + r || x > max - r;
  const nearY = y < min + r || y > max - r;
  if (!(nearX && nearY)) return true;
  const cx = x < min + r ? min + r : max - r;
  const cy = y < min + r ? min + r : max - r;
  return (x - cx) ** 2 + (y - cy) ** 2 <= r * r;
}
const dist = (x, y, cx, cy) => Math.hypot(x - cx, y - cy);

function pointInPolygon(px, py, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i][0], yi = poly[i][1], xj = poly[j][0], yj = poly[j][1];
    if ((yi > py) !== (yj > py) && px < ((xj - xi) * (py - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

// Kettlebell-onderdelen
const BALL = { cx: 0.5, cy: 0.62, r: 0.255 };
const HANDLE = { cx: 0.5, cy: 0.40, outer: 0.19, inner: 0.112 };
// Bliksem (lokale coörd 0..1), gemapt in de bal
const BOLT_LOCAL = [
  [0.60, 0.00], [0.18, 0.56], [0.46, 0.56], [0.34, 1.00],
  [0.86, 0.40], [0.56, 0.40], [0.74, 0.00],
];
const BOLT = BOLT_LOCAL.map(([lx, ly]) => [0.40 + lx * 0.20, 0.44 + ly * 0.36]);

function inKettlebell(x, y) {
  if (dist(x, y, BALL.cx, BALL.cy) <= BALL.r) return true;
  // Handvat: bovenste helft van een ring
  const d = dist(x, y, HANDLE.cx, HANDLE.cy);
  if (d <= HANDLE.outer && d >= HANDLE.inner && y <= HANDLE.cy + 0.03) return true;
  return false;
}

// --- Pixelrender ----------------------------------------------------------
function makePng(size, { maskable }) {
  const radius = maskable ? 0.5 : 0.22;
  const inset = maskable ? 0 : 0.06;
  const raw = Buffer.alloc((size * 4 + 1) * size);
  let p = 0;
  for (let yy = 0; yy < size; yy++) {
    raw[p++] = 0; // filter: none
    for (let xx = 0; xx < size; xx++) {
      const x = (xx + 0.5) / size, y = (yy + 0.5) / size;
      let col, a = 255;
      const inTile = inRoundedRect(x, y, radius, inset);
      if (!inTile) { col = PRIMARY; a = 0; }
      else if (inKettlebell(x, y) && !(dist(x, y, BALL.cx, BALL.cy) <= BALL.r && pointInPolygon(x, y, BOLT))) {
        col = DARK;
      } else {
        col = PRIMARY;
      }
      raw[p++] = col[0]; raw[p++] = col[1]; raw[p++] = col[2]; raw[p++] = a;
    }
  }
  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0); ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8; ihdr[9] = 6; // 8-bit RGBA
  return Buffer.concat([sig, chunk('IHDR', ihdr), chunk('IDAT', zlib.deflateSync(raw, { level: 9 })), chunk('IEND', Buffer.alloc(0))]);
}

const targets = [
  ['icon-192.png', 192, { maskable: false }],
  ['icon-512.png', 512, { maskable: false }],
  ['icon-512-maskable.png', 512, { maskable: true }],
  ['apple-touch-icon.png', 180, { maskable: true }],
  ['favicon-32.png', 32, { maskable: false }],
];
for (const [name, size, opts] of targets) {
  fs.writeFileSync(path.join(OUT, name), makePng(size, opts));
  console.log('geschreven:', name, size + 'x' + size);
}

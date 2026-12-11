// node tools/materi.mjs <folder>
// <folder>/sNN/ berisi p-01.webp, p-02.webp, … dan deck.pdf untuk tiap sesi.
// Menulis materi/sNN.bin (semua halaman), materi/sNN.pdf.bin, dan materi/kunci.json. Semua terenkripsi AES-GCM.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
const src = process.argv[2];
if (!src) { console.error('pakai: node tools/materi.mjs FOLDER'); process.exit(1); }
const out = new URL('../materi/', import.meta.url);
fs.mkdirSync(out, { recursive: true });
const enc = (key, buf) => { const iv = crypto.randomBytes(12), c = crypto.createCipheriv('aes-256-gcm', key, iv);
  return Buffer.concat([iv, c.update(buf), c.final(), c.getAuthTag()]); };
const idx = {};
for (const id of fs.readdirSync(src).filter(d => /^s\d\d$/.test(d)).sort()) {
  const dir = path.join(src, id), pages = fs.readdirSync(dir).filter(f => f.endsWith('.webp')).sort().map(f => fs.readFileSync(path.join(dir, f)));
  const head = Buffer.alloc(4 + 4 * pages.length); head.writeUInt32LE(pages.length, 0);
  pages.forEach((p, i) => head.writeUInt32LE(p.length, 4 + 4 * i));
  const key = crypto.randomBytes(32);
  fs.writeFileSync(new URL(id + '.bin', out), enc(key, Buffer.concat([head, ...pages])));
  fs.writeFileSync(new URL(id + '.pdf.bin', out), enc(key, fs.readFileSync(path.join(dir, 'deck.pdf'))));
  idx[id] = { k: key.toString('base64'), n: pages.length };
  console.log(id, pages.length, 'halaman');
}
fs.writeFileSync(new URL('kunci.json', out), JSON.stringify(idx));

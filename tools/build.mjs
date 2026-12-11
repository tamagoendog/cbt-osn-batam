// node tools/build.mjs <src.json> <password>
// Menulis site/bank/<id>.json (soal tanpa kunci) dan site/bank/<id>.kunci.json (kunci terenkripsi AES-GCM).
import fs from 'node:fs';
import crypto from 'node:crypto';
const [src, pass] = process.argv.slice(2);
if (!src || !pass) { console.error('pakai: node tools/build.mjs src/pretest.src.json PASSWORD_GURU'); process.exit(1); }
const { exam, kunci } = JSON.parse(fs.readFileSync(src, 'utf8'));
const out = new URL('../bank/', import.meta.url);
fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(new URL(exam.id + '.json', out), JSON.stringify(exam));
const salt = crypto.randomBytes(16), iv = crypto.randomBytes(12);
const key = crypto.pbkdf2Sync(pass, salt, 200000, 32, 'sha256');
const c = crypto.createCipheriv('aes-256-gcm', key, iv);
const ct = Buffer.concat([c.update(JSON.stringify({ exam: exam.id, kunci }), 'utf8'), c.final(), c.getAuthTag()]);
const b64 = b => b.toString('base64');
fs.writeFileSync(new URL(exam.id + '.kunci.json', out), JSON.stringify({ v: 1, iter: 200000, salt: b64(salt), iv: b64(iv), ct: b64(ct) }));
console.log('ok', exam.id, exam.soal.length, 'soal');

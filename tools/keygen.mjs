// node tools/keygen.mjs PASSWORD_GURU
// Membuat pasangan kunci tanda tangan untuk tiket ujian:
// bank/pub.json (publik, dipakai halaman siswa) dan bank/guru.key.json (privat, terenkripsi password guru).
import fs from 'node:fs';
import crypto from 'node:crypto';
const pass = process.argv[2];
if (!pass) { console.error('pakai: node tools/keygen.mjs PASSWORD_GURU'); process.exit(1); }
const out = new URL('../bank/', import.meta.url);
const kp = await crypto.webcrypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign', 'verify']);
const pub = await crypto.webcrypto.subtle.exportKey('jwk', kp.publicKey);
const prv = await crypto.webcrypto.subtle.exportKey('jwk', kp.privateKey);
fs.writeFileSync(new URL('pub.json', out), JSON.stringify(pub));
const salt = crypto.randomBytes(16), iv = crypto.randomBytes(12);
const key = crypto.pbkdf2Sync(pass, salt, 200000, 32, 'sha256');
const c = crypto.createCipheriv('aes-256-gcm', key, iv);
const ct = Buffer.concat([c.update(JSON.stringify(prv), 'utf8'), c.final(), c.getAuthTag()]);
const b64 = b => b.toString('base64');
fs.writeFileSync(new URL('guru.key.json', out), JSON.stringify({ v: 1, iter: 200000, salt: b64(salt), iv: b64(iv), ct: b64(ct) }));
console.log('ok kunci tiket dibuat');

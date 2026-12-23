// Membuat public/sw.js: daftar berkas untuk main tanpa internet. Nama simpanan ikut isi berkas, jadi versi baru selalu terunduh.
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';
const akar = 'public', semua = d => readdirSync(d).flatMap(f => { const p = join(d, f); return statSync(p).isDirectory() ? semua(p) : [p]; });
const berkas = semua(akar).map(p => relative(akar, p).replaceAll('\\', '/')).filter(p => p !== 'sw.js' && p !== 'og.jpg').sort(), h = createHash('sha256'); berkas.forEach(p => { h.update(p); h.update(readFileSync(join(akar, p))); });
const V = 'monok-' + h.digest('hex').slice(0, 10);
writeFileSync(join(akar, 'sw.js'), `const V = ${JSON.stringify(V)}, F = ${JSON.stringify(['./', ...berkas])};
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(F.map(u => new Request(u, { cache: 'no-cache' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('monok-') && n !== V).map(n => caches.delete(n)))).then(() => self.clients.claim())));
// halaman: utamakan versi terbaru, simpanan dipakai saat tidak ada internet. Berkas lain: dari simpanan dulu.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  const simpanan = () => caches.match(e.request, { ignoreSearch: true });
  e.respondWith(e.request.mode === 'navigate' ? fetch(e.request).catch(() => simpanan().then(r => r || caches.match('./'))) : simpanan().then(r => r || fetch(e.request)));
});
`); console.log(V, berkas.length, 'berkas');

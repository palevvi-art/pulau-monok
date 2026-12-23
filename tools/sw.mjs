// Menyusun folder dist/ yang ditayangkan: js dan css masuk folder bernama versinya, jadi HP yang pernah membuka versi lama
// langsung memakai yang baru. Sekalian membuat sw.js, daftar berkas untuk main tanpa internet.
import { createHash } from 'node:crypto';
import { cpSync, readdirSync, readFileSync, renameSync, mkdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';
const semua = d => readdirSync(d).flatMap(f => { const p = join(d, f); return statSync(p).isDirectory() ? semua(p) : [p]; }), daftar = d => semua(d).map(p => relative(d, p).replaceAll('\\', '/')).filter(p => p !== 'sw.js').sort();
const h = createHash('sha256'); daftar('public').forEach(p => { h.update(p); h.update(readFileSync(join('public', p))); }); const id = h.digest('hex').slice(0, 10), V = 'monok-' + id, vd = 'v/' + id;
rmSync('dist', { recursive: true, force: true }); cpSync('public', 'dist', { recursive: true }); mkdirSync(join('dist', vd), { recursive: true });
for (const d of ['js', 'css']) renameSync(join('dist', d), join('dist', vd, d));
for (const f of ['index.html', 'privasi.html', 'kredit.html']) { const p = join('dist', f); writeFileSync(p, readFileSync(p, 'utf8').replace(/(src|href)="(js|css)\//g, `$1="/${vd}/$2/`)); }
for (const f of readdirSync(join('dist', vd, 'css'))) { const p = join('dist', vd, 'css', f); writeFileSync(p, readFileSync(p, 'utf8').replaceAll('url(../fonts/', 'url(/fonts/')); }
const berkas = daftar('dist').filter(p => p !== 'og.jpg');
writeFileSync('dist/sw.js', `const V = ${JSON.stringify(V)}, F = ${JSON.stringify(['/', ...berkas.map(p => '/' + p)])};
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(F.map(u => new Request(u, { cache: 'no-cache' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('monok-') && n !== V).map(n => caches.delete(n)))).then(() => self.clients.claim())));
// halaman: utamakan versi terbaru, simpanan dipakai saat tidak ada internet. Berkas lain: dari simpanan dulu.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  const simpanan = () => caches.match(e.request, { ignoreSearch: true });
  e.respondWith(e.request.mode === 'navigate' ? fetch(e.request).catch(() => simpanan().then(r => r || caches.match('/'))) : simpanan().then(r => r || fetch(e.request)));
});
`); console.log(V, berkas.length, 'berkas');

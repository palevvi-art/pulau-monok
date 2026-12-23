"""Meniru aplikasi Android: berkas dari folder public lewat alamat isi aplikasi, tanpa internet, dengan jembatan MonokApp."""
import asyncio, base64, mimetypes, os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from main import *
HOST = 'https://appassets.androidplatform.net'; mimetypes.add_type('font/woff2', '.woff2')
JAVA = open(os.path.join(AKAR, 'android/app/src/main/java/id/pulaumonok/app/MainActivity.java')).read(); KEBIJAKAN = re.search(r'CSP = "([^"]+)"', JAVA).group(1)
async def utama():
    gagal = []; luar = []; galat = []
    def ok(n, v): print('OK   ' if v else 'GAGAL', n); v or gagal.append(n)
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'])
        c = await b.new_context(viewport={'width': 393, 'height': 780}, has_touch=True, is_mobile=True); g = await c.new_page(); g.on('pageerror', lambda e: galat.append(str(e)[:300])); g.on('console', lambda m: galat.append(m.text[:300]) if m.type == 'error' else None)
        async def layani(r):
            u = r.request.url
            if not u.startswith(HOST): luar.append(u); return await r.fulfill(status=404, body='')
            f = u[len(HOST) + 1:].split('?')[0].split('#')[0] or 'index.html'; j = os.path.join(AKAR, 'public', f)
            if not os.path.isfile(j): luar.append(u); return await r.fulfill(status=404, body='')
            await r.fulfill(status=200, body=open(j, 'rb').read(), headers={'Content-Type': mimetypes.guess_type(j)[0] or 'application/octet-stream', 'Content-Security-Policy': KEBIJAKAN})
        await c.route('**/*', layani); await c.add_init_script("window.__bagi=null;window.MonokApp={bagikan(a,n){window.__bagi=[a,n]}}")
        await g.goto(HOST + '/index.html'); await tunggu(g, '()=>!!document.querySelector("#play")&&!document.querySelector("#play").disabled')
        ok('tombol Pasang tidak muncul', await g.evaluate("document.querySelector('#pasang').hidden")); ok('kembali di layar judul = keluar', not await g.evaluate('kembali()'))
        await g.evaluate("PROFIL={aktif:0,list:[{id:0,nama:'Tes',umur:6,jk:'l',tema:'kebun'}]};simpanProfil()"); await g.click('#play'); await g.wait_for_timeout(1800)
        ok('mikrofon boleh dipakai di alamat ini', await g.evaluate('isSecureContext&&Mik.rekamAda')); r = await g.evaluate('Mik.dengar(null,null,1500).then(r=>[r.gagal||null,!!r.blob])'); ok('rekaman jalan ' + str(r), r[0] is None and r[1])
        ok('semua suara termuat', await g.evaluate('Promise.all(A.siap||[]).then(()=>A.buf.filter(Boolean).length)') >= 4)
        await g.evaluate('bagikanLaporan()'); await g.wait_for_timeout(600); d = await g.evaluate('window.__bagi'); ok('laporan terkirim ke tombol bagikan', bool(d) and base64.b64decode(d[0])[:4] == b'\x89PNG' and d[1] == 'laporan-pulau-monok.png')
        await g.evaluate('UI.buku()'); ok('kembali menutup kartu', await g.evaluate("kembali()&&document.querySelector('#modal').hidden")); await ke(g, 'baca', 1); ok('kembali membuka jeda', await g.evaluate("kembali()&&!!document.querySelector('#jL')")); await g.evaluate('kembali()'); await ke(g, 'peta'); ok('di peta, keluar butuh dua kali tekan', await g.evaluate('[kembali(),kembali()].join()') == 'true,false')
        await g.evaluate('S.bintang=77;save()'); await g.wait_for_timeout(1500); await g.reload(); await g.wait_for_timeout(1500); ok('progres tetap ada', await g.evaluate('S.bintang') == 77); ok('tidak ada service worker', not await g.evaluate('navigator.serviceWorker.getRegistrations().then(r=>r.length)'))
        await g.goto(HOST + '/kredit.html'); ok('Kredit tanpa link keluar', await g.evaluate("[...document.querySelectorAll('a')].every(a=>a.href.startsWith(location.origin))")); ok('tidak ada permintaan ke luar ' + str(luar[:3]), not luar); ok('tanpa galat ' + str(galat[:3]), not galat); await b.close()
    sys.exit(bool(gagal))
asyncio.run(utama())

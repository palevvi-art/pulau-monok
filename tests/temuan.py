"""Temuan user testing: ulangi dari awal, pindah jalur, nama terlarang, dan pindah alamat."""
import asyncio, os, sys, mimetypes
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from main import *
LAMA, BARU = 'https://pulau-monok.vercel.app', 'https://main-monoland.vercel.app'; mimetypes.add_type('font/woff2', '.woff2'); HASIL = os.path.join(AKAR, 'tests/hasil'); os.makedirs(HASIL, exist_ok=True)
async def utama():
    nyalakan(); gagal = []; galat = []
    def ok(n, v, k=''): print('OK   ' if v else 'GAGAL', n, k, flush=True); v or gagal.append(n)
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'])
        async def baru(url, profil='[]', simpan='{}'):
            c = await b.new_context(viewport={'width': 393, 'height': 740}, has_touch=True, is_mobile=True, service_workers='block'); g = await c.new_page(); g.on('pageerror', lambda e: galat.append(str(e)[:300]))
            async def layani(r):
                f = r.request.url.split('/', 3)[3].split('?')[0].split('#')[0] or 'index.html'; j = os.path.join(AKAR, 'public', f)
                await r.fulfill(status=200, body=open(j, 'rb').read(), content_type=mimetypes.guess_type(j)[0] or 'application/octet-stream') if os.path.isfile(j) else await r.fulfill(status=404, body='')
            for h in (LAMA, BARU): await c.route(h + '/**', layani)
            await c.add_init_script("if(!location.host.startsWith('main-')&&!localStorage.getItem('monok-profil')&&" + ('true' if profil != '[]' else 'false') + "){const l=" + profil + ",s=" + simpan + ";localStorage.setItem('monok-profil',JSON.stringify({aktif:l[0].id,list:l}));for(const k in s)localStorage.setItem(k==='0'?'monok-v1':'monok-v1-'+k,JSON.stringify(s[k]))}")
            await g.goto(url); return c, g
        siap = lambda g: tunggu(g, '()=>!!document.querySelector("#play")&&!document.querySelector("#play").disabled'); U = f'http://127.0.0.1:{PORT}/index.html'
        # 1. Ulangi dari awal di semua mode
        c, g = await baru(U, "[{id:0,nama:'Tes',umur:6,jk:'l',tema:'kebun'}]", "{0:{maju:14,bintang:50,monok:[0,1,2],teman:0,mic:'tidak'}}"); await siap(g); await g.evaluate('game.manual(true);A.say=async()=>{}'); await g.click('#play'); await g.wait_for_timeout(1200)
        for n, a in (('studio', 'undefined'), ('baca', '1'), ('ngaji', '2'), ('nulis', '3'), ('ucap', '4'), ('hitung', '5'), ('tanding', '8'), ('tanding', "'bebas'"), ('ucap', "'ulang'"), ('hitung', 'undefined'), ('hafal', "'s112'")):
            await g.evaluate(f'game.go("{n}",{a})'); await g.wait_for_timeout(1000); await g.evaluate("window.__g=game.g;document.querySelector('.pulang').click()"); t = await g.inner_text('#modal .sub'); await g.evaluate("document.querySelector('#jU').click()"); await g.wait_for_timeout(1100)
            ok(f'ulangi {n} {a}', await g.evaluate(f"game.g&&game.g!==window.__g&&game.g.name==='{n}'&&document.querySelector('#modal').hidden&&!document.querySelector('#wipe').className") and 'Level 0' not in t, '| ' + t)
        for n in ('taman', 'telur'):
            await g.evaluate(f'game.go("{n}")'); await g.wait_for_timeout(1000); await g.evaluate("document.querySelector('.pulang').click()"); ok(f'{n}: judul benar, tanpa tombol ulangi', await g.evaluate("!document.querySelector('#jU')&&!/Level 0/.test(document.querySelector('#modal .sub').textContent)")); await g.evaluate("document.querySelector('#jP').click()"); await g.wait_for_timeout(1000)
        await g.evaluate("game.go('studio')"); await g.wait_for_timeout(1000); r = await g.evaluate("(()=>{const r=document.querySelector('#gb').getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]})()"); await g.mouse.move(*r); await g.mouse.down(); await g.mouse.move(r[0] + 60, r[1] + 40, steps=5); await g.mouse.up()
        isi = "(()=>{const d=document.querySelector('#gb').getContext('2d').getImageData(0,0,320,320).data;let n=0;for(let i=0;i<d.length;i+=4)n+=d[i+1]<200;return n})()"; ada = await g.evaluate(isi); await g.click('.pulang'); await g.click('#jU'); await g.wait_for_timeout(1200); ok('kanvas kosong sesudah ulangi', ada > 100 and await g.evaluate(isi) == 0)
        await g.evaluate("game.go('tidakada')"); await g.wait_for_timeout(1000); ok('adegan tak dikenal kembali ke peta', await g.evaluate("game.g.name==='peta'"))
        # 2. jalur lari
        await g.evaluate("game.go('baca',1)"); await g.wait_for_timeout(1000); L = lambda: g.evaluate('game.g.dbg().lane')
        await g.mouse.click(40, 500); await g.mouse.click(40, 500); a = await L(); await g.mouse.click(360, 500); b1 = await L(); await g.mouse.click(360, 500); c1 = await L(); await g.mouse.click(40, 500); d1 = await L(); ok('kiri, tengah, kanan, tengah', [a, b1, c1, d1] == [-1, 0, 1, 0], str([a, b1, c1, d1]))
        await g.evaluate('game.g.setLane(-1);game.g.setLane(1)'); ok('tidak bisa loncat dua jalur', await L() == 0)
        # suku kata yang berjejer di jalur dan di soal susun tidak boleh terbaca kasar
        n = await g.evaluate('''async()=>{let n=0,b=0;const S=[...new Set(Object.values(KATA).flatMap(k=>k.s))];for(let i=0;i<4000;i++){const a=shuffle(S).slice(0,3),o=acakAman(a).join('');n++;if(KataLarang.cek(o)&&!a.some(x=>KataLarang.cek(x)))b++}
          for(const t of [['bo','ke','pu'],['me','su','mah'],['to','ke','ting'],['pe','le','rus'],['ta','i']])for(let i=0;i<50;i++){n++;if(KataLarang.cek(acakAman(t).join('')))b++}return [n,b]}'''); ok('deretan suku kata aman', n[1] == 0, str(n))
        for lv in (1, 25, 33, 41):
            await g.evaluate(f"game.go('baca',{lv})"); await g.wait_for_timeout(900); r2 = await g.evaluate('''async()=>{let jelek=0,ger=0,tukar=0,id=-1,awal='';for(let i=0;i<2600;i++){game.step(1/30);if(i%5===0)await new Promise(r=>setTimeout(r));if(game.g.name!=='baca'||!game.g.dbg())break;const t=game.g.dbg().things.filter(q=>q.type==='syl'&&q.o.position.z<-2).sort((a,b)=>a.l-b.l);if(t.length<2)continue;const s=t.map(q=>q.t).join('');if(t[0].id!==id){id=t[0].id;ger++;awal=s}else if(s!==awal){tukar++;awal=s}if(new Set(t.map(q=>q.l)).size!==t.length||t.filter(q=>q.ok).length!==1)jelek+=100;if(KataLarang.cek(s)&&!t.some(q=>KataLarang.cek(q.t)))jelek++}return [ger,tukar,jelek]}'''); ok(f'gerbang level {lv} [gerbang, tukar, jelek]', r2[0] > 3 and r2[2] == 0, str(r2))
        # 3. nama Monok
        await g.evaluate("game.go('studio')"); await g.wait_for_timeout(1000); await g.mouse.move(*r); await g.mouse.down(); await g.mouse.move(r[0] + 60, r[1] + 60, steps=6); await g.mouse.move(r[0] - 60, r[1] + 60, steps=6); await g.mouse.up(); await g.click('#sJ'); await g.wait_for_timeout(300)
        ok('nama acak selalu bersih', await g.evaluate("(()=>{for(let i=0;i<400;i++){document.querySelector('#acak').click();if(KataLarang.cek(document.querySelector('#nm').value,true))return false}return true})()"))
        for n, boleh in (('p3l3r', False), ('biji', False), ('Nabi', False), ('Zuzu', True)):
            await g.fill('#nm', n); await g.click('#sv'); await g.wait_for_timeout(150); ok('nama Monok ' + ('diterima' if boleh else 'ditolak'), (await g.evaluate('S.gambar.length') == 1) == boleh)
        await c.close()
        # 4. pemain baru dan nama lama
        c, g = await baru(U); await siap(g); await g.click('#play'); await g.wait_for_timeout(900); await g.click('[data-u="6"]'); await g.click('[data-j="l"]')
        for n in ('kontol', 'K 0 n t o l', 'b4bi', 'Allah'): await g.fill('#pN', n); await g.click('#kL'); await g.wait_for_timeout(120); ok('nama anak ditolak', await g.evaluate("!!document.querySelector('#pN')&&!PROFIL.list.length")); t = await g.inner_text('#toast')
        ok('pesannya sopan dan tidak mengulang katanya', 'nama lain' in t and 'Allah' not in t, t); await g.screenshot(path=os.path.join(HASIL, 'tolak.png')); await g.fill('#pN', 'Muhammad'); await g.click('#kL'); await g.wait_for_timeout(200); ok('Muhammad diterima', await g.evaluate("!document.querySelector('#pN')")); await c.close()
        c, g = await baru(U, "[{id:0,nama:'peler',umur:6,jk:'l',tema:'kebun'},{id:1,nama:'Rara',umur:7,jk:'p',tema:'laut'}]", "{0:{maju:9,bintang:33,monok:[1],teman:1,gambar:[{id:'ga',rev:'1',nama:'memek',el:'api',w:2,h:2,px:'f00f00f00f00'}]},1:{maju:3,bintang:5,monok:[2],teman:2}}"); await siap(g); await g.click('#play'); await g.wait_for_timeout(1000)
        ok('nama lama tidak ditampilkan di mana pun', 'peler' not in await g.evaluate('document.body.textContent')); await g.screenshot(path=os.path.join(HASIL, 'siapa.png')); await g.click('.pemain [data-id="0"]'); await g.wait_for_timeout(400); ok('wajib isi nama baru, tidak bisa ditutup', await g.evaluate("!!document.querySelector('#pN')&&!document.querySelector('#modal .tutup')&&document.querySelector('#pN').value===''")); await g.screenshot(path=os.path.join(HASIL, 'wajib.png'))
        await g.fill('#pN', 'Bima'); await g.click('#kL'); await g.wait_for_timeout(1500); ok('nama baru tersimpan, progres utuh', await g.evaluate("AKU().nama==='Bima'&&S.maju===9&&S.bintang===33&&game.g.name==='peta'&&document.querySelector('#modal').hidden")); ok('nama gambar lama dibersihkan', await g.evaluate("S.gambar[0].nama==='Monok'")); await c.close()
        # 5. pindah alamat
        c, g = await baru(LAMA + '/', "[{id:0,nama:'Aisyah',umur:6,jk:'p',tema:'kebun'},{id:1,nama:'Rara',umur:7,jk:'p',tema:'laut'}]", "{0:{maju:12,bintang:210,monok:[1,2],teman:1,hafal:{s112:2},stiker:['bola'],gambar:Array.from({length:24},(_,i)=>({id:'g'+i,rev:'1',nama:'Zuzu',el:'api',w:24,h:24,px:Array.from({length:576},()=>Math.floor(Math.random()*4096).toString(16).padStart(3,'0')).join('')}))},1:{maju:3,bintang:5,monok:[2],teman:2}}")
        await tunggu(g, "()=>!!document.querySelector('#pB')"); await siap(g); await g.wait_for_timeout(400); await g.screenshot(path=os.path.join(HASIL, 'pindah1.png')); await g.click('#pB'); await g.wait_for_url(BARU + '/**', timeout=20000); await tunggu(g, "()=>!!document.querySelector('#pY')"); ok('sampai di alamat baru, alamatnya bersih', '#' not in g.url, g.url); await siap(g); await g.wait_for_timeout(300); await g.screenshot(path=os.path.join(HASIL, 'pindah2.png'))
        ok('belum disimpan sebelum disetujui', await g.evaluate('PROFIL.list.length') == 0); await g.click('#pY'); await g.wait_for_timeout(1500); await siap(g); ok('dua pemain dan progresnya ikut', await g.evaluate("PROFIL.list.map(p=>p.nama).join()+S.maju+S.bintang+S.gambar.length+S.hafal.s112+JSON.parse(localStorage.getItem('monok-v1-1')).maju") == 'Aisyah,Rara122102423')
        await g.goto(LAMA + '/'); await tunggu(g, "()=>!!document.querySelector('#pB')"); ok('progres di alamat lama masih ada', await g.evaluate('S.maju') == 12); await c.close()
        c, g = await baru(LAMA + '/'); await g.wait_for_url(BARU + '/', timeout=20000); ok('pengunjung baru langsung ke alamat baru', True); await c.close()
        c, g = await baru(BARU + '/#pindah=rusak'); await siap(g); await g.wait_for_timeout(800); ok('kode rusak tidak bikin macet', await g.evaluate("PROFIL.list.length===0&&document.querySelector('#modal').hidden")); await c.close()
        ok('tanpa galat', not galat, str(galat[:3])); await b.close()
    sys.exit(bool(gagal))
asyncio.run(utama())

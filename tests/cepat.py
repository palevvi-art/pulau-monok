"""Anak yang tidak sabar: jawaban salah dipencet, lalu langsung semua tombol lain. Jawaban yang benar harus tetap diterima dan permainan tetap lanjut."""
import asyncio, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from main import *
async def utama():
    nyalakan(); gagal = []; galat = []
    def ok(n, v, k=''): print('OK   ' if v else 'GAGAL', n, k, flush=True); v or gagal.append(n)
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'])
        for lebar, tinggi in ((375, 700), (1180, 700)):
            c = await b.new_context(viewport={'width': lebar, 'height': tinggi}, has_touch=True, is_mobile=True, service_workers='block'); g = await c.new_page(); g.on('pageerror', lambda e: galat.append(str(e)[:300])); J = g.evaluate
            await c.add_init_script("localStorage.setItem('monok-profil',JSON.stringify({aktif:0,list:[{id:0,nama:'Tes',umur:7,jk:'l',tema:'kebun'}]}));localStorage.setItem('monok-v1',JSON.stringify({maju:44,v11:1,v131:1,bintang:900,punya:['none'],monok:[0,1,2],teman:2,mic:'ya'}))")
            await g.goto(f'http://127.0.0.1:{PORT}/index.html'); await tunggu(g, '()=>!!document.querySelector("#play")&&!document.querySelector("#play").disabled'); await g.click('#play'); await g.wait_for_timeout(1500); await J("A.say=async()=>{};0")
            async def ke(a):  # pindah layar, menunggu perpindahan sebelumnya selesai
                await tunggu(g, '()=>!busy'); await J(f'go({a});0'); await g.wait_for_timeout(600); await tunggu(g, '()=>!busy&&!!G')
            async def pencet(sel):
                r = await J("s=>{const e=[...document.querySelectorAll('#lat .opsi button')].find(b=>b.textContent===s);if(!e)return null;const r=e.getBoundingClientRect();return[r.x+r.width/2,r.y+r.height/2]}", sel); r and await g.touchscreen.tap(*r)
            async def borong(benar):  # semua yang salah dulu, tanpa jeda, lalu yang benar
                l = await J("[...document.querySelectorAll('#lat .opsi button')].map(b=>b.textContent)")
                for t in [t for t in l if t != benar] * 2 + [benar]: await pencet(t); await g.wait_for_timeout(60)
            await J("go('hitung');0"); n = 0; ragam = set()
            for _ in range(160):
                await g.wait_for_timeout(250); q = await J("G&&G.name==='hitung'&&!busy&&G.dbg().q&&G.dbg().siap?{i:G.dbg().i,n:G.dbg().q.n,j:G.dbg().q.j,t:G.dbg().total}:null")
                if await J("!document.querySelector('#modal').hidden||!!document.querySelector('#hasil')||G.name!=='hitung'") and n: break
                if not q: continue
                if q['j'] == 'suap': await J("(()=>{const G_=G,d=G.dbg();d.buah.slice(0,d.q.n-d.makan).forEach(o=>{const s=d.pos2(o.g.position);G.down(...s)});0})()"); await g.wait_for_timeout(1500); await J("document.querySelector('#cukup')&&document.querySelector('#cukup').click();0"); await g.wait_for_timeout(2300); n += 1; continue
                await borong(str(q['n'])); y = await J("[...document.querySelectorAll('#lat .opsi .ya')].map(b=>b.textContent)"); ragam.add(q['j']); n += 1; ok(f"{lebar}: hitung {q['j']} soal {q['i'] + 1}", y == [str(q['n'])], y); m = q['i']
                for _ in range(40):
                    await g.wait_for_timeout(200); m = await J("G&&G.name==='hitung'?G.dbg().i:99")
                    if m > q['i']: break
                ok(f'{lebar}: lanjut ke soal berikutnya', m > q['i'], m)
                if m <= q['i'] or m >= q['t']: break
            ok(f'{lebar}: soal hitung selesai dimainkan', n > 2 and ragam, [n, sorted(ragam)])
            await ke("'peta'")
            nj, nm = 29, 28
            await ke(f"'jungkat',{nj}"); selesai = False
            for _ in range(240):
                await g.wait_for_timeout(200); d = await J("G&&G.name==='jungkat'&&!busy?{s:G.dbg().state,l:G.dbg().kanan,k:G.dbg().kiri,q:G.dbg().q&&G.dbg().q.jwb}:null")
                if d and d['s'] == 'main' and d['l'] != d['k']: await J(f"document.querySelector('{'#jT' if d['l'] < d['k'] else '#jA'}').click();0")
                if d and d['s'] == 'tanya': await borong(str(d['q'])); selesai = await J("!!document.querySelector('#lat .opsi .ya')"); break
            ok(f'{lebar}: jungkat-jungkit menerima jawaban benar', selesai); await ke("'peta'")
            await ke(f"'menara',{nm}"); r = None
            for _ in range(100):
                await g.wait_for_timeout(200); l = await J("G&&G.name==='menara'&&!busy?[...document.querySelectorAll('#lat .suku button')].map(b=>b.textContent):[]")
                if l:
                    for t in l * 2: await pencet(t); await g.wait_for_timeout(60)
                    for _ in range(30):
                        r = await J("!!document.querySelector('#jatuh')")
                        if r: break
                        await g.wait_for_timeout(200)
                    if not r: print(await J("[G.dbg().state,document.querySelector('#lat').innerText,!!document.querySelector('#modal:not([hidden])')]"), l)
                    break
            ok(f'{lebar}: menara menerima suku kata benar', r); await c.close()
        ok('tidak ada galat', not galat, galat[:3]); await b.close()
    print('\nGAGAL' if gagal else '\nSEMUA OK', gagal); sys.exit(bool(gagal))
asyncio.run(utama())

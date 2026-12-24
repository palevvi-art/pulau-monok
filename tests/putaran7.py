"""Putaran ketujuh: pembuka 3D dan layar pindah. Dijalankan dengan waktu sungguhan, bukan waktu buatan."""
import asyncio, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from main import *
async def utama():
    nyalakan(); gagal = []; galat = []
    def ok(n, v, k=''): print('OK   ' if v else 'GAGAL', n, k, flush=True); v or gagal.append(n)
    P1 = "{aktif:0,list:[{id:0,nama:'Tes',umur:6,jk:'l',tema:'kebun'}]}"; S1 = "{maju:20,v11:1,bintang:50,punya:['none'],monok:[0,1,2,5],teman:2,mic:'ya'%s}"
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'])
        async def baru(profil=P1, simpan=S1 % '', W=300, H=560, **k):
            c = await b.new_context(viewport={'width': W, 'height': H}, has_touch=True, is_mobile=True, service_workers='block', **k); g = await c.new_page(); g.on('pageerror', lambda e: galat.append(str(e)[:300]))
            await c.add_init_script("if(!localStorage.getItem('monok-v1')){" + (f"localStorage.setItem('monok-profil',JSON.stringify({profil}));localStorage.setItem('monok-v1',JSON.stringify({simpan}));" if profil else '') + '}')
            await g.goto(f'http://127.0.0.1:{PORT}/index.html'); await tunggu(g, '()=>!!document.querySelector("#play")&&!document.querySelector("#play").disabled'); return c, g
        BERSIH = "TRS===null&&!document.body.classList.contains('pindah')&&!busy"
        c, g = await baru(); J = g.evaluate
        ok('pembuka 3D hidup', await J("TRS&&TRS.jenis==='pembuka'&&document.querySelector('#title').classList.contains('hidup')")); r = await J("(async()=>{const a=TRS.umur;await new Promise(r=>setTimeout(r,500));return TRS.umur-a})()"); ok('pulaunya bergerak', r > .05, r)
        await J("dispatchEvent(new KeyboardEvent('keydown',{key:'Enter'}))"); ok('tombol papan ketik tidak menembus pembuka', await J("G.name") == 'peta')
        await J("document.querySelector('#play').click();document.querySelector('#play').click();0"); await g.wait_for_timeout(2600); ok('ketuk Main dua kali: masuk peta, bersih', await J("G.name==='peta'&&" + BERSIH) and await J("!document.querySelector('#title')&&document.querySelector('#wipe').className===''"))
        async def ke(js, nama): await J("window.t0=performance.now();window.jl=" + js + ".then(()=>performance.now()-t0);0"); await g.wait_for_timeout(350); a = await J("[!!TRS,busy,getComputedStyle(document.querySelector('#hud')).visibility,innerHeight-canvas.clientHeight,kembali()]"); t = await J("jl"); await g.wait_for_timeout(650); z = await J(f"G.name==='{nama}'&&" + BERSIH + "&&document.querySelector('#wipe').className===''&&document.querySelector('#nmD').innerHTML===''"); return a, t, z
        for js, nm in (("go('baca',17)", 'baca'), ("go('peta')", 'peta'), ("go('peta',0)", 'peta'), ("go('peta',1)", 'peta'), ("go('taman')", 'taman'), ("go('coba','musik')", 'coba'), ("go('taman',7)", 'taman'), ("go('peta')", 'peta'), ("go('hitung',5)", 'hitung')):
            a, t, z = await ke(js, nm); ok(js, a == [True, True, 'hidden', 0, True] and z, [a, round(t), z])
        ok('kanvas kembali ke ukuran adegannya', await J("Math.abs(canvas.clientHeight-Math.round(tinggiL()*G.area()))<=1") if await J("!!G.area") else True)
        # semua kendaraan dunia, dan memori tidak menumpuk
        await J("S.maju=48;0"); await ke("go('peta',5)", 'peta'); m = []
        for u in range(2):
            for w in (4, 3, 2, 1, 0, 5): await ke(f"go('peta',{w})", 'peta')
            m.append(await J("[R.info.memory.geometries,R.info.memory.textures,R.info.programs.length]"))
        ok('memori tidak menumpuk', m[1][0] - m[0][0] < 4 and m[1][1] - m[0][1] < 4 and m[1][2] - m[0][2] < 6, m)
        # layar diputar atau diubah ukurannya di tengah jalan
        await J("window.jl=go('peta',2);0"); await g.wait_for_timeout(300); await g.set_viewport_size({'width': 420, 'height': 700}); await J("jl.then(()=>0)"); await g.wait_for_timeout(700); ok('ukuran layar berubah di tengah', await J("canvas.clientHeight===tinggiL()&&W===lebarL()&&" + BERSIH))
        # HP dikunci di tengah: bingkai berhenti, tetapi tetap sampai
        await J("window.raf_=requestAnimationFrame;window.requestAnimationFrame=()=>0;window.jl=go('baca',1);0"); r = await J("Promise.race([jl.then(()=>'sampai'),new Promise(r=>setTimeout(()=>r('macet'),8000))])"); ok('tidak macet saat layar mati', r == 'sampai', r); await c.close()
        c, g = await baru(simpan=S1 % ',tenang:true'); J = g.evaluate; await g.click('#play'); await g.wait_for_timeout(1200); ok('mode tenang: masuk peta', await J("G.name==='peta'&&" + BERSIH)); await J("window.jl=go('baca',1);0"); await g.wait_for_timeout(200); ok('mode tenang: tanpa kamera terbang', await J("TRS===null")); await J("jl.then(()=>0)"); await c.close()
        c, g = await baru(simpan=S1 % ',lanjut:3'); J = g.evaluate; await g.click('#play'); await g.wait_for_timeout(3800); ok('lanjut ke level terakhir', await J("G.name!=='peta'&&" + BERSIH), await J("G.name")); await c.close()
        c, g = await baru(profil=None); J = g.evaluate; await g.click('#play'); await g.wait_for_timeout(1800); ok('pemain baru: kartu kenalan tampil', await J("!document.querySelector('#modal').hidden&&getComputedStyle(document.querySelector('#modal')).visibility==='visible'")); await c.close()
        c, g = await baru(device_scale_factor=3); J = g.evaluate; r = await J("(()=>{const a=[mutu,DPR];for(let i=0;i<6;i++)ringankan(.3);const b=[mutu,DPR];for(let i=0;i<10;i++)ringankan(.3);return[a,b,LAMBAT,TRS.diam]})()"); ok('HP lambat: ketajaman turun, lalu pembuka diam', r[1][1] < r[0][1] and r[2] and r[3], r)
        await g.click('#play'); await g.wait_for_timeout(1500); ok('HP lambat: tetap masuk peta', await J("G.name==='peta'&&" + BERSIH)); await J("window.jl=go('baca',1);0"); await g.wait_for_timeout(200); ok('HP lambat: pindah tanpa adegan 3D', await J("TRS===null")); await J("jl.then(()=>0)"); await c.close()
        for W, H in ((320, 568), (412, 915), (768, 1024), (900, 420)):
            c, g = await baru(W=W, H=H); await g.wait_for_timeout(1500); await g.screenshot(path=f'/tmp/r5/buka-{W}.png'); r = await g.evaluate("[...document.querySelectorAll('#title h1 i:nth-child(4),#play,#title .kaki')].map(e=>{const r=e.getBoundingClientRect();return[r.top,r.bottom,r.left,r.right]})"); ok(f'pembuka muat di {W}x{H}', all(q[0] >= 0 and q[1] <= H and q[2] >= -1 and q[3] <= W + 1 for q in r) and r[0][1] < r[1][0] and r[1][1] <= r[2][0] + 2, [[round(v) for v in q] for q in r]); await c.close()
        ok('tidak ada galat', not galat, galat[:3]); await b.close()
    print('\nGAGAL' if gagal else '\nSEMUA OK', gagal); sys.exit(bool(gagal))
asyncio.run(utama())

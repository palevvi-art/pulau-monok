"""Mutu mengikuti kemampuan HP, dan suara dimuat bertahap: hanya ucapan yang dipakai yang dibongkar."""
import asyncio, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from main import *
GPU = {'Mali-T830': 2, 'Mali-G71': 0, 'Mali-G51': 2, 'Mali-G52 MC2': 1, 'ANGLE (Qualcomm, Adreno (TM) 610, OpenGL ES 3.2)': 1, 'Adreno (TM) 506': 2, 'Adreno (TM) 740': 0, 'PowerVR Rogue GE8320': 2, 'Apple GPU': 0}
async def utama():
    nyalakan(); gagal = []; galat = []
    def ok(n, v, k=''): print('OK   ' if v else 'GAGAL', n, k, flush=True); v or gagal.append(n)
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'])
        for nama, w, h, dpr, gpu, harap in (('Tab Samsung lama', 1280, 800, 1.5, 'Mali-T830', 1.55), ('Oppo A96', 360, 804, 3, 'Adreno (TM) 610', 2.25), ('HP kencang', 390, 844, 3, 'Adreno (TM) 740', 3.7)):
            c = await b.new_context(viewport={'width': w, 'height': h}, device_scale_factor=dpr, has_touch=True, is_mobile=True, service_workers='block'); g = await c.new_page(); g.on('pageerror', lambda e: galat.append(str(e)[:300])); J = g.evaluate
            await c.add_init_script("for(const q of[WebGLRenderingContext,WebGL2RenderingContext]){const f=q.prototype.getParameter;q.prototype.getParameter=function(k){return k===37446?'%s':f.call(this,k)}}localStorage.setItem('monok-profil',JSON.stringify({aktif:0,list:[{id:0,nama:'T',umur:6,jk:'l',tema:'kebun'}]}));localStorage.setItem('monok-v1',JSON.stringify({maju:5,v11:1,v131:1,monok:[0],teman:0,mic:'ya'}))" % gpu)
            await g.goto(f'http://127.0.0.1:{PORT}/index.html'); await tunggu(g, '()=>!!document.querySelector("#play")&&!document.querySelector("#play").disabled')
            r = await J("[KELAS,mutu,+(canvas.width*canvas.height/1e6).toFixed(2),HALUS]"); ok(f'{nama}: titik yang digambar dibatasi', r[2] <= harap, r)
            if nama == 'Oppo A96':
                x = await J("l=>l.map(n=>kelasGPU(n))", list(GPU)); ok('kelas kartu grafis dikenali', x == list(GPU.values()), x)
                await g.click('#play'); await tunggu(g, '()=>!!(A.buf&&A.buf[0]&&A.buf[2])'); await g.wait_for_timeout(1500)
                r = await J("[A.buf[0] instanceof ArrayBuffer,A.klips.size]"); ok('ucapan disimpan padat, dibongkar seperlunya', r[0] and r[1] < 20, r)
                r = await J("(async()=>{const t=performance.now();await A.say('w_bola','c_a5');return[performance.now()-t,!!A.buf[1],!!A.buf[3]]})()"); ok('ucapan dari berkas yang belum datang tetap terdengar', r[0] > 600 and r[1] and r[2], r)
                r = await J("(async()=>{const l=[...Object.keys(SUARA_A),...Object.keys(SUARA_B),...Object.keys(SUARA_C)];let n=0;for(const k of l){const q=await A.klip(k);if(q&&q.b.duration>=q.t0+q.d-.01)n++}return[n,l.length,A.klips.size]})()"); ok('semua ucapan bisa dibongkar utuh', r[0] == r[1] and r[2] <= 91, r)
            await c.close()
        ok('tidak ada galat', not galat, galat[:3]); await b.close()
    print('\nGAGAL' if gagal else '\nSEMUA OK', gagal); sys.exit(bool(gagal))
asyncio.run(utama())

"""Putaran kedelapan: efek waktu dipencet harus tenang. Semua tombol di semua papan dipencet, lalu dilihat apa yang ikut bergerak dan bergetar."""
import asyncio, os, sys, re
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from main import *
async def utama():
    nyalakan(); gagal = []; galat = []
    def ok(n, v, k=''): print('OK   ' if v else 'GAGAL', n, k, flush=True); v or gagal.append(n)
    css = open(os.path.join(AKAR, 'public/css/gaya.css')).read(); nama = re.findall(r'@keyframes ([\w-]+)', css); ok('nama animasi tidak bentrok', len([n for n in nama if nama.count(n) > 1 and n != 'jatuh']) == 0, [n for n in nama if nama.count(n) > 1])
    besar = [(n, s) for n, isi in re.findall(r'@keyframes ([\w-]+)\{((?:[^{}]*\{[^}]*\})*)', css) for s in re.findall(r'scale\((1\.\d+)', isi) if float(s) > 1.06]; ok('tidak ada animasi yang membesar lebih dari 6 persen', not besar, besar)
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'])
        c = await b.new_context(viewport={'width': 375, 'height': 700}, has_touch=True, is_mobile=True, service_workers='block'); g = await c.new_page(); g.on('pageerror', lambda e: galat.append(str(e)[:300]))
        await c.add_init_script("window.__v=[];try{Object.defineProperty(navigator,'vibrate',{value:x=>{__v.push(x);return true}})}catch(e){};if(!localStorage.getItem('monok-v1')){localStorage.setItem('monok-profil',JSON.stringify({aktif:0,list:[{id:0,nama:'Tes',umur:6,jk:'l',tema:'kebun'}]}));localStorage.setItem('monok-v1',JSON.stringify({maju:40,v11:1,bintang:900,punya:['none'],monok:[0,1,2,5,7],teman:2,mic:'ya',stiker:['bola','ikan'],minat:[{h:'2026-01-01',k:'musik',d:30,u:0}]}))}")
        await g.goto(f'http://127.0.0.1:{PORT}/index.html'); await tunggu(g, '()=>!!document.querySelector("#play")&&!document.querySelector("#play").disabled'); await g.click('#play'); await g.wait_for_timeout(1500); J = g.evaluate; await J("A.say=async()=>{};A.bagi=1;window.open=()=>null;navigator.share=async()=>{};game.manual(true);0")
        ok('E.back hampir tidak melewati ukuran asli', await J("Math.max(...Array.from({length:101},(_,i)=>E.back(i/100)))") < 1.05)
        # catat semua papan atau panel besar yang muncul ulang karena dipencet
        await J("""window.PAPAN={ortu:()=>UI.ortu(),minat:()=>UI.minat(),toko:()=>document.querySelector('#bHat').onclick(),mono:()=>UI.buku(),huruf:()=>document.querySelector('#bHuruf').onclick(),latihan:()=>document.querySelector('#bUlang').onclick(),album:()=>UI.album(),siapa:()=>UI.siapa(true)};
        window.pencet=async nm=>{const LEWAT=/reset|hapus|bagikan|unduh|keluar|privasi|kredit|tutup|pasang|ganti pemain|mulai lagi/i,o={n:0,ulang:[],getar:0};const buka=()=>{UI.close();document.querySelector('#modal').innerHTML='';PAPAN[nm]()};buka();await new Promise(r=>setTimeout(r,350));const N=Math.min(24,document.querySelectorAll('#modal button').length);
        for(let i=0;i<N;i++){if(document.querySelector('#modal').hidden||busy||G.name!=='peta'){if(G.name!=='peta')return o;buka();await new Promise(r=>setTimeout(r,350))}const b=document.querySelectorAll('#modal button')[i];if(!b||b.disabled||LEWAT.test(b.textContent+b.id+(b.getAttribute('aria-label')||'')))continue;const t=b.textContent.trim().slice(0,18);__v.length=0;b.click();o.n++;await new Promise(r=>setTimeout(r,40));if(busy)return o;
        for(const a of document.getAnimations()){const e=a.effect&&a.effect.target;if(!e||a instanceof CSSTransition||!e.closest('#modal'))continue;const r=e.getBoundingClientRect();if(r.width*r.height>innerWidth*innerHeight*.2)o.ulang.push([t,e.className,a.animationName])}if(__v.length&&!document.querySelector('.geleng'))o.getar++;await new Promise(r=>setTimeout(r,60))}return o};0""")
        for nm in ('ortu', 'minat', 'toko', 'mono', 'huruf', 'latihan', 'album', 'siapa'):
            r = await J(f"pencet('{nm}')"); ok(f'{nm}: papan diam waktu dipencet', r['n'] > 0 and not r['ulang'], [r['n'], r['ulang'][:3]]); ok(f'{nm}: ketukan biasa tidak bergetar', r['getar'] <= 1, r['getar'])
            if await J("G.name!=='peta'||busy"): await g.wait_for_timeout(1500); await J("game.go('peta');0"); await g.wait_for_timeout(1500)
        await J("UI.close();0")
        # karakter: ketukan tetap terasa, tetapi halus
        r = await J("(()=>{const K=Oyen();G.scene.add(K.g);K.squash(.6);let m=1;for(let i=0;i<20;i++){stepTweens(1/60);m=Math.min(m,K.g.children[0].scale.y)}const t=Monok(0);t.hop();let h=0,p=0;for(let i=0;i<30;i++){stepTweens(1/60);h=Math.max(h,t.b.position.y);p=Math.max(p,Math.abs(t.b.rotation.y))}K.g.removeFromParent();return[m,h,p]})()"); ok('Oyen dan Mono: gerak ketukan kecil', .8 < r[0] < .95 and .1 < r[1] < .4 and r[2] < .1, r)
        r = await J("(()=>{FX.list=[];FX.burst(V(0,0,0),8);const a=FX.list.length;FX.list=[];FX.burst(V(0,0,0),34);return[a,FX.list.length]})()"); ok('serpihan: sedikit untuk sentuhan, ramai untuk perayaan', r[0] <= 4 and r[1] >= 20, r)
        await J("__v.length=0;A.tap();A.coin(1);A.hop();A.land();0"); ok('koin dan ketukan tidak bergetar', await J("__v.length") == 0); await J("A.ok();0"); ok('jawaban benar tetap terasa', await J("__v.length") == 1)
        # sentuhan asli: browser tidak boleh ikut membesarkan halaman, tombol tetap kepencet tepat sekali
        await J("""window.SK=[];window.KL=0;addEventListener('touchend',e=>SK.push(e.defaultPrevented?1:0));document.addEventListener('click',e=>{KL++;SAS=e.target},true);window.SAS=null;0""")
        async def ketuk(sel):
            r = await J("s=>{const e=document.querySelector(s);if(!e)return null;const r=e.getBoundingClientRect();return[r.x+r.width/2,r.y+r.height/2]}", sel)
            if not r: return None
            await J("SK.length=0;KL=0;SAS=null;0"); await g.touchscreen.tap(*r); await g.wait_for_timeout(250); return await J("s=>[SK.join(''),KL]", sel)
        for sel in ('#bOrtu', '#bHat', '#bMonok', '#bHuruf'):
            await J("UI.close();0"); await g.wait_for_timeout(200); r = await ketuk(sel); ok(f'{sel}: sekali ketuk, tidak ada zoom browser', r == ['1', 1] and not await J("document.querySelector('#modal').hidden"), r)
            t = await J("(()=>{const l=[...document.querySelectorAll('#modal *')].find(e=>e.scrollHeight>e.clientHeight+20&&/auto|scroll/.test(getComputedStyle(e).overflowY));if(!l)return null;window.LS=l;l.scrollTop=0;const r=l.getBoundingClientRect();return[r.x+r.width/2,Math.min(r.bottom,innerHeight)-60]})()")
            if t:
                cdp = await c.new_cdp_session(g); await J("KL=0;0"); await cdp.send('Input.dispatchTouchEvent', {'type': 'touchStart', 'touchPoints': [{'x': t[0], 'y': t[1]}]})
                for i in range(12): await cdp.send('Input.dispatchTouchEvent', {'type': 'touchMove', 'touchPoints': [{'x': t[0], 'y': t[1] - 14 * (i + 1)}]}); await g.wait_for_timeout(16)
                await cdp.send('Input.dispatchTouchEvent', {'type': 'touchEnd', 'touchPoints': []}); await g.wait_for_timeout(300); r = await J("[LS.scrollTop,KL]"); ok(f'{sel}: daftarnya tetap bisa digulir dan tidak salah pencet', r[0] > 60 and r[1] == 0, r)
        await J("UI.close();go('studio');0"); await g.wait_for_timeout(2500)
        async with g.expect_file_chooser(timeout=5000) as fc: await J("0"); r = await ketuk('#foto') or await ketuk('label') or await ketuk('.baris button')
        ok('studio: pemilih foto terbuka', bool(await fc.value), r); ok('halaman tidak pernah membesar', await J("visualViewport.scale") == 1)
        ok('tidak ada galat', not galat, galat[:3]); await b.close()
    print('\nGAGAL' if gagal else '\nSEMUA OK', gagal); sys.exit(bool(gagal))
asyncio.run(utama())

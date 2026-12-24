"""Masukan tester putaran dua: zoom, dua jari, tulisan lari, huruf di tengah, pesan, suara e, sisa nama lama."""
import asyncio, io, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from main import *
from PIL import Image
HASIL = os.path.join(AKAR, 'tests/hasil'); os.makedirs(HASIL, exist_ok=True)
async def utama():
    nyalakan(); gagal = []; galat = []
    def ok(n, v, k=''): print('OK   ' if v else 'GAGAL', n, k, flush=True); v or gagal.append(n)
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'])
        async def baru(w=393, h=652, profil="[{id:0,nama:'Tes',umur:6,jk:'l',tema:'kebun'}]", maju=30):
            c = await b.new_context(viewport={'width': w, 'height': h}, has_touch=True, is_mobile=True, service_workers='block'); g = await c.new_page(); g.on('pageerror', lambda e: galat.append(str(e)[:300]))
            await c.add_init_script("if(!localStorage.getItem('monok-profil')&&" + ('true' if profil != '[]' else 'false') + "){localStorage.setItem('monok-profil',JSON.stringify({aktif:0,list:" + profil + "}));localStorage.setItem('monok-v1',JSON.stringify({maju:" + str(maju) + ",bintang:50,monok:[0,1,2],teman:0,mic:'ya',gambar:[{id:'g1',rev:'1',nama:'Monok',el:'api',w:2,h:2,px:'f00f00f00f00'}]}))}")
            await g.goto(f'http://127.0.0.1:{PORT}/index.html'); await tunggu(g, '()=>!!document.querySelector("#play")&&!document.querySelector("#play").disabled'); await g.click('#play'); await g.wait_for_timeout(1000); return c, g, await c.new_cdp_session(g)
        c, g, s = await baru(); await g.evaluate('A.say=async()=>{}')
        T = lambda jenis, *t: s.send('Input.dispatchTouchEvent', {'type': 'touch' + jenis, 'touchPoints': [{'x': x, 'y': y, 'id': i} for i, x, y in t]})
        # ketukan cepat ditahan browser, tapi game dan tombol tetap menerimanya
        await g.evaluate("window.__t=[];for(const n of ['touchstart','touchend'])window.addEventListener(n,e=>__t.push(n[5]+(e.defaultPrevented?1:0)))"); await g.evaluate("game.go('baca',1)"); await g.wait_for_timeout(1100)
        await T('Start', (0, 30, 400)); await T('End'); await g.wait_for_timeout(60); await T('Start', (0, 370, 400)); await T('End'); await g.wait_for_timeout(60)
        ok('ketukan di dunia 3D ditahan dari zoom', await g.evaluate("__t.filter(x=>x[0]==='s').join()") == 's1,s1', str(await g.evaluate('__t'))); ok('dua ketukan cepat = dua gerakan jalur', await g.evaluate('game.g.dbg().lane') == 0)
        # jempol menempel di pinggir, jari lain tetap bisa main
        await T('Start', (0, 20, 600)); await g.wait_for_timeout(350); await T('Start', (0, 20, 600), (1, 370, 300)); await T('End'); await g.wait_for_timeout(80); ok('jempol menempel tidak mengunci permainan', await g.evaluate('game.g.dbg().lane') == 1)
        await T('Start', (0, 20, 600)); await g.wait_for_timeout(80); r = await g.evaluate("(()=>{const r=document.querySelector('.pulang').getBoundingClientRect();return [r.x+25,r.y+25]})()"); await T('Start', (0, 20, 600), (1, *r)); await T('End'); await g.wait_for_timeout(600); ok('tombol tetap bisa ditekan saat jempol menempel', await g.evaluate("!!document.querySelector('#jT')"))
        # tombol yang ditekan cepat dua kali berjalan dua kali, tidak lebih
        await g.evaluate("document.querySelector('#jT').closest('label').scrollIntoView();window.__n=0;window.__c=[];for(const n of ['touchend','click'])document.addEventListener(n,e=>__c.push([n,e.target.tagName,e.isTrusted,e.defaultPrevented,Math.round(performance.now())]),true);document.querySelector('#jT').addEventListener('change',()=>__n++)"); r = await g.evaluate("(()=>{const r=document.querySelector('#jT').closest('label').getBoundingClientRect();return [r.x+r.width-20,r.y+r.height/2]})()")
        for _ in range(3): await T('Start', (0, *r)); await T('End'); await g.wait_for_timeout(90)
        await g.wait_for_timeout(400); n = await g.evaluate('[__n,S.tenang,document.body.classList.contains("tenang")]'); ok('saklar gerakan tenang, tiga ketukan cepat = tiga kali', n == [3, True, True], str(n)); await g.evaluate("guncang(.5)"); await g.evaluate("document.querySelector('#jL').click()"); ok('mode tenang tanpa guncangan', await g.evaluate('gempa') == 0); await g.evaluate('S.tenang=false;pakaiTenang()')
        # tulisan di stage lari harus terlihat sampai diambil
        await g.evaluate("game.manual(true);window.__cat=[]")
        for lv, topi in ((1, 'none'), (17, 'raja'), (25, 'penyihir')):
            await g.evaluate(f"S.topi='{topi}';game.go('baca',{lv})"); await g.wait_for_timeout(1100)
            h = await g.evaluate('''async()=>{const D=game.g.dbg(),v=new THREE.Vector3(),o=[];for(let i=0;i<4000&&o.length<12;i++){game.step(1/60);if(i%4===0)await new Promise(r=>setTimeout(r));const t=D.things.concat(game.g.dbg().things).find(q=>q.type==='syl'&&q.l===game.g.dbg().lane);if(!t||busyJump())continue;const z=t.o.position.z,k=[-12,-9,-7,-5,-4,-3,-2.2,-1.4][o.length];if(k===undefined)break;if(z<k||z>k+.6)continue;const cam=game.g.cam;cam.updateMatrixWorld();const B=.0022,P=(x,y,zz)=>{v.set(x,y,zz).applyMatrix4(cam.matrixWorldInverse);v.y-=B*v.z*v.z;v.x+=B*.35*v.z*v.z;v.applyMatrix4(cam.projectionMatrix);return (1-v.y)/2*H};o.push([z.toFixed(1),Math.round(P(t.o.position.x,t.o.position.y-.32,z+.63)),Math.round(P(t.o.position.x,new THREE.Box3().setFromObject(game.g.k.g).max.y,.2))])}return o.length?o:[paused,busy,game.g.dbg().state,game.g.dbg().lane,game.g.dbg().things.map(t=>t.type+t.l+':'+t.o.position.z.toFixed(1)).join(' ')];function busyJump(){return game.g.dbg().y>.05}}''')
            ok(f'level {lv}, topi {topi}: bawah tulisan di atas kepala Oyen', len(h) >= 6 and type(h[0]) is list and all(a <= k + 3 for _, a, k in h), str(h))
        # taman: cubit, tombol, roda
        await g.evaluate("game.manual(false);game.go('taman')"); await g.wait_for_timeout(1200); Z = lambda: g.evaluate('game.g.dbg().zum')
        await T('Start', (0, 150, 420), (1, 250, 420)); await T('Move', (0, 175, 420), (1, 225, 420)); await T('End'); z = await Z(); ok('cubit keluar menjauhkan kamera', z > 1.3, str(z)); await T('Start', (0, 180, 420), (1, 220, 420)); await T('Move', (0, 100, 420), (1, 300, 420)); await T('End'); z = await Z(); ok('cubit masuk mendekatkan kamera', z < .7, str(z))
        await g.click('.kaca button:nth-child(2)'); ok('tombol lebih jauh', await Z() > z); await g.evaluate('game.g.gulir(1)')
        ok('cubit tidak meninggalkan benda terangkat', await g.evaluate('!game.g.dbg().peg&&!PT.on&&!PT.cubit'))
        ok('ubin huruf bebas dari bunga dan trampolin', await g.evaluate("game.g.dbg().ubin.every(u=>Math.hypot(u.position.x+2.9,u.position.z-2.9)>1.7)"))
        # huruf hijaiyah di tengah kotaknya, diukur dari piksel
        jelek = await g.evaluate("(()=>{const o=[];for(const k of HL){const c=textTex(HIJ[k],ARAB,'#000').image,d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let a=1e9,b=-1,l=1e9,r=-1;for(let y=0;y<c.height;y++)for(let x=0;x<c.width;x++)if(d[(y*c.width+x)*4+3]>90){a=Math.min(a,y);b=Math.max(b,y);l=Math.min(l,x);r=Math.max(r,x)}const dx=((l+r)/2-c.width/2)/c.width,dy=((a+b)/2-c.height/2)/c.height;if(Math.abs(dx)>.02||Math.abs(dy)>.02)o.push([k,dx.toFixed(3),dy.toFixed(3)])}return [HL.length,o]})()"); ok(f'{jelek[0]} huruf di balok 3D tepat di tengah', not jelek[1], str(jelek[1]))
        await g.evaluate("game.go('ucap',4)"); await g.wait_for_timeout(1100); await g.evaluate('game.manual(true)'); buruk = []; gulir = 0
        for i in range(await g.evaluate('HL.length')):
            await g.evaluate(f"UI.ucapan({{q:hij(HL[{i}])}},{{isi:document.querySelector('#isi'),hidup:()=>true,el:document.querySelector('.soal'),api:{{L:{{n:4}}}},gb:()=>''}})"); await g.wait_for_timeout(20)
            k = await g.evaluate("(()=>{const r=document.querySelector('.kartuucap').getBoundingClientRect(),h=document.querySelector('.hj').getBoundingClientRect(),e=document.querySelector('.kartuucap em').getBoundingClientRect(),q=document.querySelector('.soal');return [r.x,r.y,e.x-r.x,r.height,h.x+h.width/2-r.x,q.scrollHeight-q.clientHeight]})()"); gulir = max(gulir, k[5])
            m = Image.open(io.BytesIO(await g.screenshot(clip={'x': k[0] + 4, 'y': k[1] + 8, 'width': k[2] - 6, 'height': k[3] - 16}))).convert('L').point(lambda v: 255 if v < 110 else 0).getbbox()
            if not m: buruk.append((i, 'kosong')); continue
            dy = (m[1] + m[3]) / 2 + 8 - (k[3] - 6) / 2
            if abs(dy) > k[3] * .07 or m[1] < 1: buruk.append((i, round(dy, 1)))
        ok('semua huruf di kartu ucapan di tengah', not buruk, str(buruk)); ok('kartu ucapan tidak perlu digulir', gulir <= 0, str(gulir))
        # suku kata e lemah
        ok('keju dibaca seperti kemeja', await g.evaluate("KATA.keju.a.join()") == 'ke0,ju', '')
        ok('semua bunyi ada rekamannya', await g.evaluate("Object.values(KATA).every(k=>['w_'+k.w,'cari_'+k.w,...k.a.map(a=>'s_'+a)].every(q=>SUARA_A[q]||SUARA_B[q]||SUARA_C[q]))"))
        ok('gambar lama bernama Monok ikut berganti', await g.evaluate("S.gambar[0].nama==='Mono'")); await c.close()
        # sisa nama lama di semua layar, dan pesan di depan kartu
        c, g, s = await baru(); await g.evaluate('A.say=async()=>{}'); sisa = []; lihat = lambda: g.evaluate("(document.body.innerText+[...document.querySelectorAll('[aria-label],[placeholder],[alt]')].map(e=>(e.getAttribute('aria-label')||'')+(e.placeholder||'')+(e.alt||'')).join()).match(/.{0,20}monok.{0,20}/i)")
        for kode in ("game.go('peta')", "UI.buku()", "UI.kartuMonok(1)", "UI.kartuMonok('g1')", "UI.close();UI.siapa(true)", "UI.kenalan(AKU())", "UI.ortu()", "UI.close();game.go('studio')", "game.go('taman')", "game.go('ucap',4)", "game.go('hitung',5)", "game.go('tanding',8)", "game.go('tumbuh',{id:0,dari:0})", "game.go('telur')", "UI.jeda({n:0,judul:'x'})"):
            try: await g.evaluate(kode)
            except Exception as e: print('   lewat', kode, str(e)[:80])
            await g.wait_for_timeout(1100); q = await lihat(); q and sisa.append((kode, q[0]))
        ok('tidak ada tulisan Monok di layar', not sisa, str(sisa)); await c.close()
        for u in ('privasi.html', 'kredit.html', 'index.html', 'manifest.webmanifest'):
            t = open(os.path.join(AKAR, 'public', u)).read(); import re; ok(u + ' bersih dari nama lama', not re.search(r'\bMonok\b', re.sub(r'<script.*?</script>|(src|href|content)="[^"]*"', '', t, flags=re.S)))
        for h in (520, 740):
            c, g, s = await baru(393, h, '[]'); await g.fill('#pN', 'biji'); await g.click('[data-u="6"]'); await g.click('[data-j="l"]'); await g.click('#kL'); await g.wait_for_timeout(500)
            v = await g.evaluate("(()=>{const t=document.querySelector('#toast'),r=t.getBoundingClientRect();t.style.pointerEvents='auto';const o=[.2,.5,.8].every(f=>document.elementFromPoint(r.x+r.width*f,r.y+r.height/2)===t);t.style.pointerEvents='';return [o,r.top>=0,t.textContent]})()"); ok(f'pesan tampil di depan kartu, tinggi {h}', v[0] and v[1], v[2]); await g.screenshot(path=os.path.join(HASIL, f'pesan{h}.png')); await c.close()
        ok('tanpa galat', not galat, str(galat[:3])); await b.close()
    sys.exit(bool(gagal))
asyncio.run(utama())

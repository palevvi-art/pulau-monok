"""Putaran keempat: taman jadi satu dunia, penyeberangan, Desa Mono."""
import asyncio, os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from main import *
async def utama():
    nyalakan(); gagal = []; galat = []
    def ok(n, v, k=''): print('OK   ' if v else 'GAGAL', n, k, flush=True); v or gagal.append(n)
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'])
        async def baru(simpan):
            c = await b.new_context(viewport={'width': 375, 'height': 640}, has_touch=True, is_mobile=True, service_workers='block'); g = await c.new_page(); g.on('pageerror', lambda e: galat.append(str(e)[:300]))
            await c.add_init_script("if(!localStorage.getItem('monok-v1')){localStorage.setItem('monok-profil',JSON.stringify({aktif:0,list:[{id:0,nama:'Tes',umur:6,jk:'l',tema:'kebun'}]}));localStorage.setItem('monok-v1',JSON.stringify(" + simpan + "))}")
            await g.goto(f'http://127.0.0.1:{PORT}/index.html'); await tunggu(g, '()=>!!document.querySelector("#play")&&!document.querySelector("#play").disabled'); await g.click('#play'); await g.wait_for_timeout(1200)
            await g.evaluate("""window.__s=[];A.say=async(...k)=>{__s.push(k[0])};game.manual(true);window.jln=async(d,f,s)=>{for(let i=0;i<d*30;i++){game.step(1/30);f&&f();if(s&&s())return i/30;if(i%6===0)await new Promise(r=>setTimeout(r,0))}return -1};window.D=()=>game.g.dbg();0""")
            return c, g
        async def buka(g, i): await g.evaluate(f"game.go('taman',{i})"); await g.wait_for_timeout(1300); await g.evaluate("jln(.6)")
        SV = "{maju:48,bintang:900,punya:['none'],monok:[0,1,2,5,7,9,11,14],teman:2,mic:'tidak',lihatDunia:1}"
        c, g = await baru(SV); J = g.evaluate
        await buka(g, 0); ok('delapan pulau dalam satu dunia, tanpa tombol geser pulau', await J("D().pulau.length===8&&D().pulau.every(u=>u.buka)&&!document.querySelector('#nN')"))
        # tiap jalur dua arah
        for a, t in ((0, 1), (1, 4), (4, 1), (1, 0), (0, 2), (2, 0), (0, 6), (6, 3), (3, 5), (5, 3), (3, 6), (6, 0)):
            r = await J(f"""(async()=>{{const q=D().kq,z=q.pl&&q.pl.no;let lompat=0,pr=null,bawah=0;const f=()=>{{const p=q.o.position.clone().add(q.pl?q.pl.pos:new THREE.Vector3());if(pr)lompat=Math.max(lompat,p.distanceTo(pr));pr=p}};game.g.pergi({t});const s=await jln(30,f,()=>q.pl&&q.pl.no==={t}&&!D().sedang);await jln(.5);const m=D().temanO;return [z,q.pl&&q.pl.no,+s.toFixed(1),+lompat.toFixed(2),m.pl&&m.pl.no,D().pulau.indexOf(D().pulau.find(u=>u.no===D().no)),D().pelancong.filter(k=>k===q||k===m).length]}})()""")
            ok(f'nyeberang {a} ke {t}', r[0] == a and r[1] == t and r[2] > 0 and r[3] < 1.3 and r[4] == t and r[5] == t and r[6] == 0, r)
        r = await J("(async()=>{game.g.pergi(4);const s=await jln(60,0,()=>D().kq.pl&&D().kq.pl.no===4&&!D().sedang);return s})()"); ok('jalan jauh lewat beberapa pulau', r > 5, r)
        r = await J("(async()=>{game.g.pergi(0);await jln(1.5);game.g.pergi(1);const s=await jln(40,0,()=>D().kq.pl&&!D().sedang);await jln(1);return D().kq.pl.no})()"); ok('ganti tujuan di tengah jalan', r == 1, r)
        # ketuk tanah: Oyen jalan ke sana
        await buka(g, 6); r = await J("""(async()=>{const U=D().pulau[6],v=new THREE.Vector3(1.2,0,3.4).add(U.pos).project(game.g.cam),x=(v.x+1)/2*innerWidth,y=(1-v.y)/2*innerHeight;D().kq.pikir=99;game.g.down(x,y);game.g.up(x,y,0,0);await jln(3);const p=D().kq.o.position;return [p.x,p.z,D().peg]})()"""); ok('ketuk tanah: Oyen ke sana', abs(r[0] - 1.2) < .9 and abs(r[1] - 3.4) < .9, r)
        # seret untuk menggeser, tidak menggerakkan Oyen
        r = await J("(async()=>{const a=D().pusatT.clone();game.g.down(180,470);for(let i=0;i<10;i++)game.g.move(180-i*12,470);game.g.up(72,470,-108,0);await jln(1);return D().pusat.x-a.x})()"); ok('seret menggeser dunia', r > 2, r)
        # bawa Mono ke pulau lain
        r = await J("""(async()=>{game.go('taman',0);await new Promise(r=>setTimeout(r,1300));await jln(.5);const m=D().pulau[0].benda_.find(q=>q.k&&q!==D().kq&&!q.ikut);const s=()=>{const v=m.o.position.clone().add(m.pl.pos);v.y+=.5;v.project(game.g.cam);return[(v.x+1)/2*innerWidth,(1-v.y)/2*innerHeight]};let[x,y]=s();game.g.down(x,y);if(D().peg!==m)return['salah pegang',D().peg&&D().peg.jenis];game.g.move(180,H-20);await jln(1.6);const n=m.pl.no;game.g.up(180,H-20,0,200);await jln(2);return[n,m.pl.no,Math.hypot(m.o.position.x,m.o.position.z)<7.6]})()"""); ok('bawa Mono ke pulau sebelah', r[0] == 6 and r[1] == 6 and r[2], r)
        # Desa: bangun
        await buka(g, 6); await J("D().petak.rumah[4]&&UI.bangun('rumah',4)"); await g.wait_for_timeout(500); await g.click('[data-m="jamur"]'); await g.click('[data-b="1"]'); await g.click('[data-w="1"]'); ok('harga dan nama', await J("[document.querySelector('#tN').textContent,document.querySelector('#tB').textContent.trim()].join()") == 'Rumah jamur,Bangun 130')
        await g.click('#tB'); await J('jln(2.5)'); ok('rumah jadi, bintang berkurang', await J("S.bintang===770&&S.rumah[4].m==='jamur'&&S.rumah[4].a===1&&S.punya.includes('rumah:jamur')&&__s.includes('u_rumahjadi')")); ok('tetap ada setelah dibuka lagi', await J("(async()=>{await new Promise(r=>setTimeout(r,900));return JSON.parse(localStorage.getItem('monok-v1')).rumah[4].m})()") == 'jamur')
        await J("UI.bangun('rumah',2)"); await g.click('[data-m="jamur"]'); ok('model yang sudah dibeli gratis di kavling lain', await J("document.querySelector('#tB').textContent.trim()") == 'Bangun'); await g.click('#tB'); await J('jln(2)'); ok('tidak dipotong lagi', await J("S.bintang===770&&S.rumah[2].m==='jamur'"))
        await J("S.bintang=10;UI.bangun('rumah',0)"); await g.click('[data-m="kastil"]'); await g.click('#tB'); ok('bintang kurang: tidak jadi', await J("S.bintang===10&&!S.rumah[0]&&!!document.querySelector('#tB')")); await g.click('.tutup'); await J("S.bintang=300;UI.bangun('hias',0)"); await g.click('[data-m="mancur"]'); await g.click('#tB'); await J('jln(2)'); ok('hiasan', await J("S.hias[0]==='mancur'&&S.bintang===210"))
        r = await J("(async()=>{const U=D().pulau[6],m=U.benda_.find(q=>q.k&&!q.ikut),t=U.tempat.filter(t=>t.v.x<-3&&t.v.z>5)[0];m.o.position.copy(t.v);t.aksi(m);await jln(2);const h=!m.o.visible;await jln(6);return[h,m.o.visible,m.ikut]})()"); ok('Mono masuk lalu keluar rumah', r[0] and r[1] and not r[2], r)
        # bintang cuma dari yang dimainkan anak
        await buka(g, 0); r = await J("(async()=>{S.bt={};const a=S.bintang;await jln(60);return S.bintang-a})()"); ok('ditinggal semenit: bintang tidak bertambah', r == 0, r)
        r = await J("(async()=>{await jln(120);const n=D().pulau.map(u=>u.benda_.filter(q=>q.k).length);return[n,D().pelancong.length,D().pulau.flatMap(u=>u.benda_).filter(q=>!isFinite(q.o.position.x)||Math.hypot(q.o.position.x,q.o.position.z)>9.5).length]})()"); ok('dua menit berjalan sendiri: tidak ada yang hilang', sum(r[0]) + r[1] == 9 and r[2] == 0, r)
        # berat
        for i in range(7):
            await buka(g, i); r = await J("(()=>{R.info.autoReset=true;game.step(1/60);game.draw();return [R.info.render.calls,R.info.render.triangles]})()"); ok(f'ringan di pulau {i}', r[0] < 260 and r[1] < 190000, r)
        r = await J("(async()=>{for(let i=0;i<12;i++)game.g.gulir(1);await jln(2);game.draw();return [R.info.render.calls,R.info.render.triangles,D().zum]})()"); ok('ringan saat seluruh dunia terlihat', r[0] < 320 and r[1] < 320000, r)
        await g.screenshot(path='/tmp/r3/semua.png'); r = await J("(()=>{const l=[];for(let i=0;i<5;i++){const t=performance.now();SC.taman(0);l.push(performance.now()-t)}return l.map(Math.round)})()"); print('   ms bikin dunia', r)
        await J("S.monok=MONOK.map((_,i)=>i);S.rumah={0:{m:'kastil',a:4,d:1},1:{m:'joglo',a:0,d:0},2:{m:'pohon',a:2,d:5},3:{m:'kapal',a:1,d:0},4:{m:'kapsul',a:1,d:1},5:{m:'kue',a:5,d:0}};S.hias={0:'mancur',1:'ayunan',2:'tenda',3:'patung'}"); await buka(g, 6); await J("game.draw()"); await g.screenshot(path='/tmp/r3/desa.png'); r = await J("(async()=>{for(let i=0;i<12;i++)game.g.gulir(1);await jln(2);game.draw();const a=performance.now();const o=[R.info.render.calls,R.info.render.triangles,D().pulau.map(u=>u.benda_.filter(q=>q.k).length).join()];SC.taman(6);return[...o,Math.round(performance.now()-a)]})()"); ok('koleksi penuh dan desa penuh tetap ringan', r[0] < 420 and r[1] < 420000, r); await g.screenshot(path='/tmp/r3/semua.png')
        await c.close()
        # pemain baru: hanya Taman dan Desa
        c, g = await baru("{maju:3,bintang:12,punya:['none'],monok:[0],teman:0,mic:'tidak'}"); J = g.evaluate; await buka(g, 0); ok('sapaan dunia baru sekali', await J("__s.includes('u_duniabaru')&&S.lihatDunia===1"))
        ok('level 3: hanya Taman, Desa, dan Pulau Coba-Coba', await J("D().pulau.filter(u=>u.buka).map(u=>u.no).join()") == '0,6,7'); await J("game.g.pergi(2)"); await g.wait_for_timeout(200); ok('pulau terkunci kasih tahu level', 'level 17' in await J("document.body.innerText.toLowerCase()") and await J("D().kq.pl.no") == 0)
        await J("(async()=>{D().pusatT.set(-22,0,4);await jln(1.5);game.draw()})()"); await g.screenshot(path='/tmp/r3/kunci1.png'); await J("(async()=>{for(let i=0;i<12;i++)game.g.gulir(1);await jln(2);game.draw()})()"); await g.screenshot(path='/tmp/r3/kunci2.png')
        r = await J("(async()=>{game.g.pergi(6);await jln(12,0,()=>D().kq.pl&&D().kq.pl.no===6);return[D().kq.pl.no,S.desa]})()"); ok('ke Desa tetap bisa', r == [6, 1], r)
        await J("UI.ortu();0"); await g.wait_for_timeout(300); vr = re.search(r"versionName '([^']+)'", open(os.path.join(AKAR, 'android/app/build.gradle')).read())[1]; ok('nomor versi sama di web, Ortu, dan Android', await J("VERSI") == vr and f'Monoland versi {vr}' in await J("document.querySelector('#modal').innerText"), vr)
        ok('tidak ada galat', not galat, galat[:3]); await b.close()
    print('\nGAGAL' if gagal else '\nSEMUA OK', gagal); sys.exit(bool(gagal))
asyncio.run(utama())

"""Putaran keenam: Pulau Coba-Coba, Lapangan Gerak, dan laporan minat dan gerak untuk orang tua."""
import asyncio, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from main import *
async def utama():
    nyalakan(); gagal = []; galat = []
    def ok(n, v, k=''): print('OK   ' if v else 'GAGAL', n, k, flush=True); v or gagal.append(n)
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'])
        async def baru(simpan):
            c = await b.new_context(viewport={'width': 375, 'height': 667}, has_touch=True, is_mobile=True, service_workers='block'); g = await c.new_page(); g.on('pageerror', lambda e: galat.append(str(e)[:300]))
            await c.add_init_script("if(!localStorage.getItem('monok-v1')){localStorage.setItem('monok-profil',JSON.stringify({aktif:0,list:[{id:0,nama:'Tes',umur:6,jk:'l',tema:'kebun'}]}));localStorage.setItem('monok-v1',JSON.stringify(" + simpan + "))}")
            await g.goto(f'http://127.0.0.1:{PORT}/index.html'); await tunggu(g, '()=>!!document.querySelector("#play")&&!document.querySelector("#play").disabled'); await g.click('#play'); await g.wait_for_timeout(1200)
            await g.evaluate("window.__s=[];A.say=async(...k)=>{__s.push(...k)};Mik.dengar=async(s)=>{s&&s();return{bunyi:true,blob:null}};Mik.putar=async()=>{};game.manual(true);window.st=async(s,f)=>{for(let i=0;i<s*30;i++){game.step(1/30);if(f&&f())return true;if(i%5==0)await new Promise(r=>setTimeout(r,0))}return false};window.D=()=>game.g.dbg();0")
            return c, g
        LAMA = "{maju:20,bintang:321,punya:['none','baju:dino'],monok:[0,1,2,5],teman:2,mic:'ya',nilai:{1:3,2:3},rumah:{0:{m:'jamur',a:0,d:0}},desa:1,lihatDunia:1,di:0,v11:1}"
        c, g = await baru(LAMA); J = g.evaluate; SEMUA = ['musik', 'gambar', 'gerak', 'bangun', 'masak', 'rawat', 'cerita', 'mesin']
        ok('progres lama utuh', await J("S.maju===20&&S.bintang===321&&S.rumah[0].m==='jamur'&&S.minat.length===0&&S.motorik.length===0"))
        async def ke(x, a='null'): await J(f"game.go('{x}',{a});0"); await g.wait_for_timeout(1300)
        async def berat(nm): r = await J("(()=>{game.step(1/60);game.draw();return[R.info.render.calls,R.info.render.triangles]})()"); ok('ringan: ' + nm, r[0] < 260 and r[1] < 190000, r)
        await ke('taman', 7); await J("st(1)"); await berat('pulau'); u = [await J("D().isi?D().isi[7]?.coba?.join():null")]
        # tiap kegiatan: tombol dan alat semuanya bisa dipakai, tidak ada bintang, dan jari di mana pun aman
        for k in SEMUA:
            await ke('coba', f"'{k}'"); await J("st(1)"); await berat(k); a = await J("S.bintang")
            await J("(async()=>{const n=document.querySelectorAll('#lat button').length;for(let i=0;i<n;i++){document.querySelectorAll('#lat button')[i].click();await st(.4);for(const[x,y]of[[180,300],[90,360],[280,200],[187,420]]){game.g.down(x,y);game.g.move(x+20,y-60);game.g.move(x-40,y-120);game.g.up(x-40,y-120,-40,-120);await st(.3)}}await st(5)})()")
            ok('dipakai semua: ' + k, not galat and await J("S.bintang") == a and await J("game.g.name") == 'coba', galat[:2]); await g.click('.pulang'); await g.wait_for_timeout(1200); ok('pulang ke pulaunya: ' + k, await J("game.g.name") == 'taman')
        ok('tiap kunjungan dicatat', await J("S.minat.map(q=>q.k).join()") == ','.join(SEMUA) and await J("S.minat.every(q=>q.d>0)"), await J("S.minat.map(q=>q.d)")); ok('kunjungan pertama tidak dihitung', await J("ringkasMinat().n") == 0)
        await ke('coba', "'gambar'"); await J("st(40)"); ok('ditinggal diam tidak dihitung main', await J("S.minat.at(-1).d") <= 26, await J("S.minat.at(-1).d"))
        # gambar dan bangunan tetap ada
        await J("(async()=>{game.g.down(187,250);game.g.move(200,300);game.g.up(200,300,0,0);await st(.2)})()"); a = await J("S.karya.gambar"); await ke('coba', "'gambar'"); ok('gambar terakhir masih ada', a and a == await J("D().px.join('')"))
        await ke('coba', "'bangun'"); await J("st(1)"); r = await J("[S.karya.bangun,document.querySelectorAll('#lat button').length]"); ok('bangunan tersimpan', isinstance(r[0], str), r[0][:60]); await J("(async()=>{S.karya.bangun='zz:9,-4:1,99999:2,5:44';S.karya.gambar='rusak'})()"); await ke('coba', "'bangun'"); await ke('coba', "'gambar'"); await J("st(1)"); ok('simpanan rusak tidak bikin macet', not galat, galat[:2])
        # laporan
        async def lapor(): await J("UI.minat();0"); return await J("document.querySelector('.papan').innerText")
        t = await lapor(); ok('belum cukup data', t.count('Belum cukup data') == 2)
        await J("(()=>{const h=n=>{const d=new Date();d.setDate(d.getDate()-n);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};window.h_=h;S.minat=[];for(let i=0;i<14;i++)S.minat.push({h:h(15),k:i%2?'musik':'mesin',d:90,u:1})})()"); ok('12 kali main tapi belum 3 minggu', 'Belum cukup data' in (await lapor()).split('GERAK TANGAN')[0].split('Gerak tangan')[0])
        await J("S.minat=[['musik',30],['mesin',30],['gambar',29],['mesin',28],['mesin',21],['mesin',14],['mesin',2],['musik',20],['musik',10],['musik',1],['gambar',9],['gambar',3],['mesin',0],['musik',0],['mesin',1],['gambar',2],['mesin',4]].map(q=>({h:h_(q[1]),k:q[0],d:95,u:2}));0"); t = await lapor(); r = await J("ringkasMinat().urut.map(q=>q.k+q.n)"); ok('urutan minat', r == ['mesin7', 'musik4', 'gambar3'] and 'Bongkar mesin' in t, r); await g.wait_for_timeout(700); await g.screenshot(path='/tmp/r5/lapor1.png')
        await J("S.minat.push({h:h_(0),k:'masak',d:300,u:0});for(let i=0;i<9;i++)S.minat.push({h:h_(0),k:'musik',d:5,u:0});0"); ok('kunjungan sekejap tidak dihitung', await J("ringkasMinat().urut.map(q=>q.k+q.n).join()") == 'mesin7,musik4,gambar3')
        await g.click('[data-j="antusias"]'); await g.click('[data-t="makan"][data-v="ki"]'); r = await J("[S.ideLog.length,S.ideLog[0].j,S.tangan.makan]"); await g.click('[data-j="biasa"]'); ok('jawaban ide dan kartu tangan tersimpan', r == [1, 'antusias', 'ki'] and await J("S.ideLog.length===1&&S.ideLog[0].j==='biasa'"), r)
        await J("S.motorik=[[.09,1500,.6,.13,1900,.8,1,.3,1600,2],[.08,1300,.5,.12,1700,.7,1,.2,1400,1],[.05,900,.3,.1,1500,.6,1,.1,1000,0]].map((q,i)=>({h:h_(21-i*7),ka:{j:q[0],w:q[1],s:q[2],k:0,luput:0,ws:9e3},ki:{j:q[3],w:q[4],s:q[5],k:0,luput:0,ws:9e3},d:{b:q[6],v:q[7],w:500},r:{w:q[8],p:q[9]}}));for(const k of['makan','gambar','lempar','sikat'])S.tangan[k]='ki';0"); t = await lapor(); r = await J("ringkasGerak()"); ok('ringkasan gerak', r['lancar'] == 'kanan' and r['tepat'] == 'naik' and r['stabil'] == 'naik' and 'makin lancar' in t and 'Lebih sering memakai tangan kiri' in t, r)
        l = t.lower(); ok('tidak ada kata yang dilarang', not [w for w in ('berbakat', 'bakat', 'otak', 'skor', 'anak lain', 'rata-rata anak', 'iq') if w in l.split() or (len(w) > 3 and w in l)]); ok('catatan medis ada', 'bukan pemeriksaan medis' in l and 'dokter anak' in l); await J("document.querySelector('.papan').scrollTop=700"); await g.wait_for_timeout(700); await g.screenshot(path='/tmp/r5/lapor2.png')
        await g.click('.tutup'); ok('tutup laporan kembali ke menu Ortu', await J("!!document.querySelector('#oMinat')")); await J("document.querySelector('#oMinat').scrollIntoView({block:'center'})"); await g.wait_for_timeout(700); await g.screenshot(path='/tmp/r5/ortu.png'); await J("UI.tutup&&UI.tutup();document.querySelector('#modal').hidden=true")
        # Lapangan Gerak dimainkan sampai habis
        await J("S.motorik=[];0"); await ke('taman', 7); ok('Lapangan Gerak terbuka', await J("jedaGerak()") == 0); await ke('lapangan'); a = await J("S.bintang"); await berat('lapangan')
        MAIN = """async()=>{for(let i=0;i<900&&!D().selesai;i++){const e=D(),p=e.m&&e.m.tuju&&e.m.tuju();if(!p){document.querySelector('#gM')?.click();await st(.3);continue}
          const[x,y]=keLayar(p,game.g.cam);if(e.lg[0]==='semut'){if(!window.sm_){game.g.down(x,y);window.sm_=1}for(let k=0;k<16;k++){const a=k/16*6.28;game.g.move(x+Math.cos(a)*14,y+Math.sin(a)*14)}if(!D().m)window.sm_=0}
          else if(e.lg[0]==='sungai'){const s=x<W/2?1:-1;game.g.down(x,y);for(let k=1;k<=12;k++)game.g.move(x+s*k*W*.07,y);game.g.up(0,0,0,0)}else game.g.down(x,y);await st(.12)}return D().H_}"""
        r = await J("(" + MAIN + ")()"); ok('Lapangan Gerak selesai dan dicatat', await J("S.motorik.length") == 1 and all(r['ka'].get(k) is not None and r['ki'].get(k) is not None for k in 'jws') and r['d']['b'] == 1 and r['r']['p'] == 0, r)
        await J("st(4)"); ok('tanpa bintang', await J("S.bintang") == a); await g.wait_for_timeout(700); await g.screenshot(path='/tmp/r5/selesai.png'); await g.click('#gS'); await g.wait_for_timeout(1200); ok('kembali ke pulau, buka lagi minggu depan', await J("game.g.name") == 'taman' and await J("jedaGerak()") == 7)
        await J("S.motorik[0].h=h_(7);0"); ok('seminggu kemudian terbuka, mulai dari tangan kiri', await J("jedaGerak()") == 0); await ke('lapangan'); ok('tangan pertama bergantian', await J("(async()=>{document.querySelector('#gM').click();await st(.3);return D().lg[1]})()") == 'ki')
        # salah dan berhenti di tengah: tidak ada yang tercatat
        await J("(async()=>{document.querySelector('#gM').click();await st(25);game.g.down(5,5);game.g.up(5,5,0,0)})()"); await g.click('.pulang'); await g.wait_for_timeout(1200); ok('berhenti di tengah tidak dicatat', await J("S.motorik.length") == 1)
        # batas waktu main tetap berlaku
        for x, a in (('coba', "'musik'"), ('lapangan', 'null')): await J("S.batas=0;0"); await ke(x, a); await J("S.batas=15;S.main={h:hariIni(),dtk:15*60};catatWaktu(6)"); await g.wait_for_timeout(1300); ok('waktu habis, keluar dari ' + x, await J("game.g.name") == 'peta')
        await J("S.batas=0;0")
        # bola bisa masuk ring dari sapuan yang wajar, dan mesin bisa dibuat berputar
        await ke('coba', "'gerak'"); r = await J("""(async()=>{let o=[];for(const e of[-60,-100,-140,-180,-220,-260]){const a=D().masuk;game.g.down(187,430);await new Promise(r=>setTimeout(r,160));game.g.up(187,430+e,0,e);await st(4);o.push(D().masuk-a)}return o})()"""); ok('bola bisa masuk, tapi tidak selalu', 1 <= sum(r) <= 5, r)
        await ke('coba', "'mesin'"); r = await J("(async()=>{const d=D();for(const p of d.ps)if(p.benar!==undefined)d.pasang(p,p.benar);await st(3);return Object.keys(D())})()"); ok('mesin', not galat, r)
        # jalan kaki dari Taman ke Pulau Coba-Coba naik balon udara
        await ke('taman'); await J("st(1)"); await J("document.querySelector('[data-p=\"7\"]').dispatchEvent(new MouseEvent('click',{bubbles:true}));0"); foto = 0
        for i in range(40):
            await J("st(1)"); r = await J("[D().fokus,D().kq&&D().kq.j,D().di]"); 
            if i in (6, 9, 12, 15, 18): await J("game.draw()"); await g.screenshot(path=f'/tmp/r5/jalan{i}.png')
        ok('sampai di Pulau Coba-Coba', not galat, [r, await J("document.querySelector('#nP').textContent")]); await g.screenshot(path='/tmp/r5/jalan40.png')
        ok('tidak ada galat', not galat, galat[:3]); await b.close()
    print('\nGAGAL' if gagal else '\nSEMUA OK', gagal); sys.exit(bool(gagal))
asyncio.run(utama())

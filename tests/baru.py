"""Mengecek kebun hitung, tamu harian, stiker, hafalan, rekaman orang tua, dan laporan mingguan."""
from main import *
HASIL = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'hasil'); os.makedirs(HASIL, exist_ok=True); gagal = []
def cek(nama, ok, info=''): print('OK   ' if ok else 'GAGAL', nama, info if not ok else ''); ok or gagal.append(nama)
async def sampai_modal(pg, langkah, maks=400):
    for _ in range(maks):
        if await pg.evaluate('!document.querySelector("#modal").hidden'): return True
        await langkah()
    return False
async def jalan():
    async with async_playwright() as p:
        b, pg = await buka(p); await pg.evaluate(SIAP % 6); await pg.evaluate('document.querySelector("#play").click()'); await pg.wait_for_timeout(1500)
        # soal hitung: jawabannya benar, pilihannya unik, dan angkanya sesuai umur
        r = await pg.evaluate("()=>{const o=[];for(const cw of [0,1,3,5,8])for(let k=0;k<200;k++)for(const q of soalHitung({cw})){const m=cw<1?5:cw<3?10:20,h={suap:q.n,berapa:q.n,tambah:q.a+q.b,kurang:q.a-q.b,kali:q.a*q.b}[q.j];if(h!==q.n||q.n<0||q.n>m||new Set(q.op).size!==3||!q.op.includes(q.n)||q.op.some(v=>v<0)||(q.j==='suap'&&q.n>8))o.push([cw,q])}return o.slice(0,3)}"); cek('1000 set soal hitung benar', not r, r)
        r = await pg.evaluate("()=>{const o=[];for(let n=0;n<=59;n++)for(const k of ucapAngka(n))if(!SUARA_C[k])o.push(n);for(const k of ['u_mau','u_pas','u_lebih','u_kurangbuah','u_berapa','u_jumlah','u_sisa','u_tamu','u_bantu','u_pulang','u_stiker','u_hafal','u_ikuti','u_susunayat','u_latihan','n_26','n_27','n_28','n_29','c_tambah','c_kurangi','c_kali','c_buah'])if(!SUARA_C[k])o.push(k);return o}"); cek('semua suara baru ada', not r, r)
        # kebanyakan memberi buah ditolak, kurang diminta tambah
        await ke(pg, 'hitung', 5)
        for _ in range(80):
            await maju(pg, .3)
            if await pg.evaluate('game.g.dbg().siap'): break
        await pg.click('#cukup'); cek('belum cukup ditolak', await pg.evaluate('game.g.dbg().siap&&game.g.dbg().i===0'))
        for _ in range(12): await pg.evaluate("()=>{const d=game.g.dbg(),o=d.buah.find(o=>o.ada);if(o){const [x,y]=d.pos2(o.g.position);game.g.down(x,y)}}"); await maju(pg, .6)
        cek('kelebihan ditolak', await pg.evaluate('game.g.dbg().makan===game.g.dbg().q.n')); await pg.screenshot(path=f'{HASIL}/hitung.png')
        # tamu dua jenis
        for h, j in ((2, 'ucap'), (3, 'hitung')):
            await pg.evaluate("j=>{const d=Date.prototype.getTime;window.__asli=window.__asli||d;let k=0;while(k<2){Date.prototype.getTime=function(){return window.__asli.call(this)+k*864e5};if(tamuHariIni().jenis===j)break;k++}S.tamu='';S.maju=9}", j); await pg.evaluate('UI.close()'); await ke(pg, 'peta'); await pg.evaluate('UI.kartuTamu()'); await pg.click('#kT'); await tunggu(pg, 'j=>game.g&&game.g.name==j', j); await pg.wait_for_timeout(500); n0 = await pg.evaluate('S.stiker.length')
            async def lk():
                await maju(pg, .3); await pg.evaluate(HITUNG if j == 'hitung' else JAWAB); await pg.wait_for_timeout(15)
            ok = await sampai_modal(pg, lk); cek(f'tamu {j} selesai dan dapat stiker', ok and await pg.evaluate('n=>S.stiker.length===n+1&&tamuHariIni().sudah', n0)); await pg.wait_for_timeout(300); await pg.screenshot(path=f'{HASIL}/tamu-{j}.png')
        await pg.evaluate('Date.prototype.getTime=window.__asli;0'); await pg.click('#eA'); await tunggu(pg, '()=>!!document.querySelector(".grid.empat")'); cek('album terbuka', True)
        # orang tua merekam, tersimpan setelah halaman dimuat ulang, lalu diputar saat hafalan
        await pg.evaluate("()=>{const n=8000,b=new ArrayBuffer(44+n*2),v=new DataView(b),w=(o,s)=>[...s].forEach((c,i)=>v.setUint8(o+i,c.charCodeAt(0)));w(0,'RIFF');v.setUint32(4,36+n*2,true);w(8,'WAVEfmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,16000,true);v.setUint32(28,32000,true);v.setUint16(32,2,true);v.setUint16(34,16,true);w(36,'data');v.setUint32(40,n*2,true);for(let i=0;i<n;i++)v.setInt16(44+i*2,Math.sin(i*.1)*9000,true);window.__wav=new Blob([b],{type:'audio/wav'});Mik.dengar=async(s)=>{s&&s();return{bunyi:true,blob:window.__wav}}}")
        await pg.evaluate("UI.rekamAyat('s112',0)"); await pg.click('#mic'); await pg.wait_for_timeout(500); cek('rekaman tersimpan', await pg.evaluate("SuaraOrtu.ada.has('s112-0')")); await pg.screenshot(path=f'{HASIL}/rekam.png')
        await pg.evaluate("async()=>{SuaraOrtu.ada=new Set();SuaraOrtu.db=null;await SuaraOrtu.muat()}"); cek('rekaman terbaca lagi', await pg.evaluate("SuaraOrtu.ada.has('s112-0')")); await pg.evaluate("Mik.putar=async b=>{window.__putar=(window.__putar||0)+(b&&b.size>1000?1:0)}"); cek('rekaman bisa diputar', await pg.evaluate("SuaraOrtu.putar('s112-0')") and await pg.evaluate('window.__putar===1'))
        # semua surah dan doa bisa ditamatkan
        for k in await pg.evaluate('HAFALAN.map(q=>q.id)'):
            await pg.evaluate("UI.close();S.mic='ya'"); await ke(pg, 'hafal', k)
            async def lh():
                await maju(pg, .4); await pg.evaluate("()=>{const m=document.querySelector('.soal.hafal #mic');if(m&&!m.classList.contains('dengarkan'))return m.click();const b=[...document.querySelectorAll('[data-u]:not(.ya)')].sort((a,b)=>a.dataset.u-b.dataset.u)[0];if(b)b.click()}"); await pg.wait_for_timeout(25)
            ok = await sampai_modal(pg, lh); cek('hafalan ' + k, ok and await pg.evaluate('k=>S.hafal[k]===1', k))
        # laporan
        n = await pg.evaluate("async()=>{S.stat={'baca bola':[3,0],'baca da':[1,3],'ngaji dal':[4,1],'ngaji ro':[1,2],'tulis b':[2,0],'hitung 3 + 2':[1,2],'hitung sampai 5':[3,0]};S.hari[hariIni()]=4;const b=await gambarLaporan();const f=new Uint8Array(await b.arrayBuffer());let s='';for(let i=0;i<f.length;i+=8192)s+=String.fromCharCode(...f.subarray(i,i+8192));return btoa(s)}"); import base64; open(f'{HASIL}/laporan.png', 'wb').write(base64.b64decode(n)); cek('laporan jadi gambar', len(n) > 50000)
        await pg.evaluate('UI.close();UI.ortu()'); await pg.wait_for_timeout(200); async_dl = pg.expect_download(timeout=8000)
        async with async_dl as d: await pg.click('#oLapor')
        cek('laporan bisa diunduh', (await d.value).suggested_filename == 'laporan-pulau-monok.png')
        d = await pg.evaluate('bacaKode(simpanKode())'); cek('kode pindah HP membawa stiker dan hafalan', len(d['stiker']) == 2 and len(d['hafal']) == 12)
        await b.close()
nyalakan(); asyncio.run(jalan()); print('error:', [e for e in ERR if '404' not in e][:5]); raise SystemExit(1 if gagal or [e for e in ERR if '404' not in e] else 0)

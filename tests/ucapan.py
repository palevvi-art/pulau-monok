"""Mengecek penilaian ucapan huruf: apa yang ditulis pengenal suara -> nilai yang keluar."""
from main import *
# (huruf sasaran, pengenal, tulisan yang keluar berurutan dari yang paling yakin, nilai yang diharapkan)
KASUS = [
 ('ro','id',['ro'],2),('ro','id',['Roh'],2),('ro','id',['row','rok'],2),('ro','id',['ra'],2),('ro','ar',['رو'],2),('ro','ar',['روح'],2),('ro','ar',['أرو'],2),('ro','ar',['هرو'],2),('ro','ar',['راء'],2),('ro','id',['lo'],0),('ro','ar',['لو'],1),('ro','ar',['بابا'],0),
 ('dal','id',['da'],2),('dal','id',['Dah'],2),('dal','id',['dal'],2),('dal','ar',['دا'],2),('dal','ar',['دال'],2),('dal','id',['zal'],1),('dal','ar',['ذال'],1),('dal','id',['ba'],0),
 ('dza','ar',['ذال'],2),('dza','ar',['دا','ذا'],1),('dza','ar',['ده'],1),('dza','id',['da'],1),('dza','id',['dal'],1),('dza','id',['dzal'],2),('dza','ar',['زال'],1),('dza','ar',['مم'],0),
 ('jim','id',['jim'],2),('jim','id',['Jin'],2),('shod','ar',['صاد'],2),('shod','ar',['ساد','صاد'],1),('ta','id',['tah'],2),('tho','ar',['تا'],1),('ya','id',['iya'],2),('ha','ar',['حاء'],2),('hah','ar',['حاء'],1),('qof','ar',['قاف'],2),('qof','id',['kaf'],1),('nun','id',['nun'],2),('alif','id',['Alif'],2),('ghoin','ar',['غين'],2),
]
async def jalan():
    gagal = 0
    async with async_playwright() as p:
        b, pg = await buka(p)
        for k, l, t, n in KASUS:
            r = await pg.evaluate('([k,a,t])=>Mik.putuskan(t,hij(k),a)', [k, l == 'ar', t]); ok = r['nilai'] == n; gagal += not ok
            if not ok: print('GAGAL', k, l, t, 'harusnya', n, 'dapat', r)
        for k, l, t, n in [('da','id',['dah'],2),('di','ar',['دي'],2),('du','ar',['دا'],1),('ba','id',['ma'],0),('baa','id',['ba'],2),('kataba','ar',['كتب'],2)]:
            r = await pg.evaluate('([k,a,t])=>Mik.putuskan(t,[...harakat,...mad,...sambung].find(q=>q.s=="ngaji "+k),a)', [k, l == 'ar', t]); ok = r['nilai'] == n; gagal += not ok
            if not ok: print('GAGAL', k, l, t, 'harusnya', n, 'dapat', r)
        # tiap nama huruf di daftar harus dinilai tepat untuk hurufnya sendiri, dan tidak tepat untuk huruf lain
        x = await pg.evaluate("()=>{const o=[];for(const a of HL)for(const n of Mik.NAMA[a].split(' ').filter(Boolean))for(const b of HL){const v=Mik.putuskan([n],hij(b),false).nilai;if((v===2)!==(a===b))o.push([n,a,b,v])}return o}"); print('tabrakan nama:', x); gagal += len(x)
        await b.close()
    print('kasus', len(KASUS), 'gagal', gagal); return gagal
if __name__ == '__main__': nyalakan(); sys.exit(1 if asyncio.run(jalan()) else 0)

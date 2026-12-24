"""Mengecek reset, pemulihan, gerbang orang tua, jeda, batas waktu, dan simpanan rusak."""
import re
import asyncio, json, os
from main import *
HASIL = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'hasil'); os.makedirs(HASIL, exist_ok=True)
gagal = []
def cek(nama, ok, info=''):
    print('OK   ' if ok else 'GAGAL', nama, info if not ok else ''); ok or gagal.append(nama)
MULAI = 'A.say=async()=>{};document.querySelector("#play").click()'
async def muat(pg, simpan=None):
    if simpan is not None: await pg.evaluate('o=>{clearTimeout(kotor);kotor=0;localStorage.clear();for(const k in o)localStorage.setItem(k,o[k])}', simpan)
    await pg.reload(); await tunggu(pg, '()=>!!document.querySelector("#play")&&!document.querySelector("#play").disabled'); await pg.evaluate('game.manual(true)')
async def gerbang(pg):
    t = await pg.inner_text('.sub'); a, b = [int(x) for x in __import__('re').findall(r'\d+', t)]; await pg.fill('#gJ', str(a * b)); await pg.click('#gK'); await pg.wait_for_timeout(250)
async def jalan():
    async with async_playwright() as p:
        b, pg = await buka(p); foto = lambda n: pg.screenshot(path=f'{HASIL}/{n}.png'); await foto('judul')
        lama = json.dumps({'v': 2, 'bintang': 272, 'maju': 12, 'kubi': [0, 1, 2, 3], 'teman': 1, 'nilai': {'1': 3}, 'xp': {'1': 30}, 'punya': ['none', 'peci'], 'topi': 'peci', 'gambar': []}); prof = json.dumps({'aktif': 0, 'list': [{'id': 0, 'nama': 'Tes', 'umur': 6, 'jk': 'l', 'gaya': 'peci', 'tema': 'rimba'}]})
        await muat(pg, {'kiko-v1': lama, 'kiko-profil': prof}); await pg.evaluate(MULAI); await pg.wait_for_timeout(1300)
        cek('simpanan nama lama ikut pindah', await pg.evaluate('S.bintang==272&&S.maju==12&&S.monok.length==4&&AKU().nama=="Tes"'))
        await pg.click('#bOrtu'); await pg.wait_for_timeout(250); await foto('gerbang'); await pg.fill('#gJ', '1'); await pg.click('#gK'); cek('jawaban salah ditolak', await pg.evaluate('!document.querySelector(".ortu")')); await gerbang(pg); cek('gerbang terbuka', await pg.evaluate('!!document.querySelector(".ortu")')); await foto('ortu1'); await pg.evaluate('document.querySelector("#oReset").scrollIntoView({block:"end"})'); await foto('ortu2')
        await pg.click('.tutup'); await pg.click('#bHuruf'); await pg.wait_for_timeout(250); await foto('huruf'); await pg.click('.tutup'); await pg.evaluate('UI.ortu()')
        await pg.click('#oReset'); await pg.wait_for_timeout(250); await foto('reset'); await pg.click('#rY'); await pg.wait_for_timeout(400); await foto('reset2'); cek('progres kosong', await pg.evaluate('S.bintang==0&&S.maju==1&&S.monok.length==0'))
        await pg.click('[data-k="21"]'); await pg.click('#kL'); await pg.wait_for_timeout(200); await pg.click('#kL'); await pg.wait_for_timeout(1500); cek('pilih Monok lagi setelah reset', await pg.evaluate('S.teman==21&&G.name=="peta"'))
        await pg.evaluate('UI.ortu()'); await pg.click('#oBatal'); await pg.wait_for_timeout(1500); cek('reset bisa dibatalkan', await pg.evaluate('S.bintang==272&&S.maju==12&&S.monok.length==4'))
        await pg.wait_for_timeout(700); await ke(pg, 'baca', 5); await maju(pg, 3); await pg.click('.pulang'); await pg.wait_for_timeout(200); await foto('jeda'); z = 'game.g.dbg().things.length+"-"+JSON.stringify(game.g.cam.position)'; q = await pg.evaluate(z); await maju(pg, 1); cek('jeda menghentikan dunia', q == await pg.evaluate(z)); await pg.click('#jL'); cek('lanjut dari jeda', await pg.evaluate('G.name=="baca"&&!paused')); await pg.click('.pulang'); await pg.click('#jP'); await pg.wait_for_timeout(1300); cek('jeda ke peta', await pg.evaluate('G.name=="peta"'))
        await pg.evaluate('S.batas=15;S.main={h:hariIni(),dtk:901};UI.lolos=0'); await ke(pg, 'peta'); await pg.wait_for_timeout(300); await foto('istirahat'); cek('batas waktu muncul', await pg.evaluate('!!document.querySelector("#iT")')); await pg.click('#iT'); await pg.wait_for_timeout(150); r = await pg.evaluate("document.querySelector('.rumus').textContent"); x, y, o, z_ = re.match(r'(\d+) × (\d+) (.) (\d+)', r).groups(); await pg.fill('#gJ', str(int(x) * int(y) + (1 if o == '+' else -1) * int(z_))); await pg.click('#gK'); await pg.wait_for_timeout(150); await pg.click('[data-m="15"]'); cek('tambah 15 menit', await pg.evaluate('!waktuHabis()&&document.querySelector("#modal").hidden'))
        await pg.evaluate('save();tulis()'); d = await pg.evaluate('({...localStorage})'); await muat(pg, {**d, 'monok-v1': '{rusak'}); cek('simpanan rusak dipulihkan dari cadangan', await pg.evaluate('S.bintang==272'))
        await pg.evaluate(MULAI); await pg.wait_for_timeout(1200); await pg.evaluate('UI.mauHapus()'); await pg.click('#hY'); cek('hapus butuh ketik HAPUS', await pg.evaluate('localStorage.length>0')); await pg.fill('#hK', 'hapus'); await pg.click('#hY'); await pg.wait_for_timeout(1500); await tunggu(pg, '()=>!!document.querySelector("#play")&&!document.querySelector("#play").disabled'); cek('semua data terhapus', await pg.evaluate('S.bintang==0&&!PROFIL.list.length'))
        await pg.evaluate('galat("Tes")'); await foto('galat')
        for h in ('privasi', 'kredit'): await pg.goto(f'http://127.0.0.1:{PORT}/{h}.html'); await pg.screenshot(path=f'{HASIL}/{h}.png', full_page=True)
        await b.close()
nyalakan(); asyncio.run(jalan()); print('error:', [e for e in ERR if '404' not in e][:5]); raise SystemExit(1 if gagal else 0)

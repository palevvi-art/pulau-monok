"""Memainkan level otomatis dengan header keamanan yang sama seperti di Vercel.
Pakai: pip install playwright && playwright install chromium, lalu python3 tests/main.py [dari] [sampai]"""
import asyncio, http.server, json, os, sys, threading
from playwright.async_api import async_playwright
AKAR = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
KEPALA = json.load(open(os.path.join(AKAR, 'vercel.json')))['headers'][0]['headers']
PORT = int(os.environ.get('PORT', 8123))

class Server(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **k): super().__init__(*a, directory=os.path.join(AKAR, os.environ.get('SITUS', 'public')), **k)
    def log_message(self, *a): pass
    def end_headers(self):
        for h in KEPALA: self.send_header(h['key'], h['value'])
        self.send_header('Cache-Control', 'public, max-age=0, must-revalidate')  # sama seperti bawaan Vercel
        super().end_headers()

def nyalakan():
    s = http.server.ThreadingHTTPServer(('127.0.0.1', PORT), Server); threading.Thread(target=s.serve_forever, daemon=True).start(); return s

ERR = []
async def buka(p, w=390, h=844, **k):
    b = await p.chromium.launch(args=['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'])
    pg = await b.new_page(viewport={'width': w, 'height': h}, has_touch=True, **k)
    pg.on('console', lambda m: ERR.append(m.text[:300]) if m.type == 'error' else None); pg.on('pageerror', lambda e: ERR.append(str(e)[:400]))
    await pg.goto(f'http://127.0.0.1:{PORT}/index.html?low'); await tunggu(pg, '()=>!!document.querySelector("#play")&&!document.querySelector("#play").disabled'); await pg.evaluate('game.manual(true)'); return b, pg

async def tunggu(pg, js, arg=None, detik=90):  # memakai evaluate, karena CSP melarang eval di halaman
    for _ in range(detik * 5):
        if await pg.evaluate(js, arg): return
        await pg.wait_for_timeout(200)
    raise TimeoutError(js)

async def maju(pg, s, d=1 / 30):
    await pg.evaluate('([s,d])=>{for(let i=0;i<s/d;i++)game.step(d)}', [s, d]); await pg.wait_for_timeout(15)

async def ke(pg, g, a=None):
    await pg.evaluate('([g,a])=>{game.go(g,a===null?undefined:a)}', [g, a]); await tunggu(pg, 'g=>!!game.g&&game.g.name==g', g); await pg.wait_for_timeout(550)

SIAP = '''S.mic='ya';Mik.dengar=async(s)=>{s&&s();return{bunyi:true,blob:null}};Mik.putar=async()=>{};A.say=async()=>{};PROFIL={aktif:0,list:[{id:0,nama:'Tes',umur:%d,jk:'l',tema:'laut'}]};simpanProfil();pakaiTema()'''
LARI = '''()=>{for(let i=0;i<8;i++){game.step(1/30);const d=game.g.dbg&&game.g.dbg();if(!d)return;const o=d.things.find(q=>q.type=="syl"&&q.ok&&q.o.position.z<0);if(o&&o.o.position.z>-20)game.g.setLane(o.l)}}'''
NGAJI = '''()=>{const d=game.g.dbg();if(d.siap){const a=d.aktif.find(a=>a.userData.q.s==d.jwb.s);if(a&&a.userData.on)d.lempar(a)}else if(d.berucap){(document.querySelector("#bY")||document.querySelector("#mic:not(.dengarkan)")||document.querySelector("#bS"))?.click()}}'''
TULIS = '''()=>{const d=game.g.dbg();if(!d.ready)return;const s=d.st[d.cur],f=p=>{const v=p.clone();if(!d.Z0)v.y=game.g.Y0;v.project(game.g.cam);return[(v.x+1)/2*innerWidth,(1-v.y)/2*innerHeight]};game.g.cam.updateMatrixWorld();const o=s.pts.filter((_,i)=>i%2==0||i==s.pts.length-1).map(f),ev=(t,p)=>document.querySelector("#c").dispatchEvent(new PointerEvent(t,{clientX:p[0],clientY:p[1],pointerId:1,isPrimary:true,bubbles:true}));ev("pointerdown",o[0]);o.slice(1).forEach(p=>ev("pointermove",p));ev("pointerup",o[o.length-1])}'''
JURUS = '''()=>{const j=[...document.querySelectorAll(".jurus button")].filter(b=>!b.disabled);if(j.length)return j[Math.floor(Math.random()*j.length)].click();const t=document.querySelector(".tk");if(t&&!t.disabled)UI.jalanTangkis(Math.random()<.6)}'''
JAWAB = '''()=>{const Q=s=>[...document.querySelectorAll(s)],u=document.querySelector("#umpan .besar");if(u)return u.click();const d=game.g.dbg&&game.g.dbg(),it=d&&d.item;if(!it||!document.querySelector("#isi"))return;
 if(it.j=="gambar"||it.j=="dengar")Q(".opsi button")[it.op.findIndex(o=>o.w==it.k.w)]?.click();
 else if(it.j=="hdengar")Q(".opsi button")[it.op.findIndex(o=>o.s==it.q.s)]?.click();
 else if(it.j=="cerita")Q(".opsi button")[it.op.indexOf(it.c.op[0])]?.click();
 else if(it.j=="urut")for(const s of it.s)Q(".kata2 button").find(b=>b.textContent==s&&!b.disabled)?.click();
 else if(it.j=="susun")for(const s of it.k.s)Q(".suku button").find(b=>b.textContent==s&&!b.disabled)?.click();
 else if(it.j=="pasang"||it.j=="hpasang"){const h=it.j=="hpasang",[a,c]=Q(".pasang>div");it.kk.forEach((q,i)=>{const x=a.children[i];if(x.disabled)return;x.click();[...c.children].find(b=>!b.disabled&&b.textContent==(h?q.t:q.w))?.click()})}
 else if(it.j=="ucap"||it.j=="hucap"){const o=Q(".opsi button").find(b=>b.querySelector("img")?.alt==it.k.w);o?o.click():document.querySelector("#mic")?.click()}}'''

HITUNG = '''()=>{const d=game.g.dbg();if(!d.q||!d.siap||d.sibuk)return;if(d.q.j=="suap"){if(d.makan>=d.q.n)return document.querySelector("#cukup")?.click();const o=d.buah.find(o=>o.ada),[x,y]=d.pos2(o.g.position);return game.g.down(x,y)}document.querySelector('[data-v="'+d.q.n+'"]')?.click()}'''

# permainan tambahan: tiap penggerak dipanggil berulang sampai kartu akhir muncul
MIK = '''()=>{const b=document.querySelector("#bY")||document.querySelector("#mic:not(.dengarkan)")||document.querySelector("#bS");if(b&&document.querySelector("#bk"))b.click()}'''
LAIN = {
 'pancing': '''()=>{const d=game.g.dbg();if(d.state=="tarik")return game.g.down(10,300);if(d.state=="renang"){const o=d.ikan.find(o=>o.ok&&o.on);o&&d.lempar(o)}}''',
 'warung': '''()=>{const d=game.g.dbg();if(!d.siap)return;const o=d.brg.find(o=>o.on&&d.q.includes(o.k)&&!d.sudah.includes(o.k));o&&d.kasih(o)}''',
 'menara': '''()=>{const d=game.g.dbg();if(d.state=="pilih")[...document.querySelectorAll("#lat .suku button")].find(b=>b.textContent==d.ok)?.click();else if(d.state=="ayun")for(let i=0;i<200;i++){const e=game.g.dbg();if(e.state!="ayun")break;if(Math.abs(e.bk.g.position.x-e.xT)<.4)e.jatuh();game.step(1/60)}}''',
 'ketapel': '''()=>{const d=game.g.dbg();if(!d.siap||d.terbang)return;const o=d.bl.find(o=>o.on&&o.q.s==d.jwb.s);o&&d.tembak(o)}''',
 'jungkat': '''()=>{const d=game.g.dbg();if(d.state=="main"){if(d.kanan<d.q.n)document.querySelector("#jT").click();else if(d.kanan>d.q.n)document.querySelector("#jA").click()}else if(d.state=="tanya")document.querySelector('[data-v="'+d.q.jwb+'"]:not(.ya)')?.click()}''',
 'kartu': '''()=>{const d=game.g.dbg();if(!d.siap)return;if(d.buka.length){const o=d.kt.find(o=>o.on&&!o.buka&&o.d.q.s==d.buka[0].d.q.s);if(o)d.ketuk(o);return}const o=d.kt.find(o=>o.on&&!o.buka);o&&d.ketuk(o)}''',
 'perahu': '''()=>{const d=game.g.dbg(),o=d.gr.find(o=>o.ok&&!o.lewat);o&&d.setir(o.x)}''',
 'bayangan': '''()=>{const d=game.g.dbg(),it=d.item;if(document.querySelector("#umpan .besar"))return;if(it&&it.j=="bayang")document.querySelectorAll(".tebak button")[it.op.findIndex(o=>o.ok)]?.click()}''',
 'kejar': '''()=>{const d=game.g.dbg();d.ngebut>0&&d.percik()}''' }

async def mainkan(dari, sampai, umur):
    gagal = 0
    async with async_playwright() as p:
        b, pg = await buka(p); await pg.evaluate(SIAP % umur); await pg.evaluate('document.querySelector("#play").click()'); await pg.wait_for_timeout(900)
        for n in range(dari, sampai + 1):
            await pg.evaluate('n=>{S.maju=Math.max(S.maju,n)}', n); L = await pg.evaluate('n=>game.level(n)', n); await ke(pg, L['adegan'], n)
            for it in range(2500 if n % 8 in (1, 3, 7) or n % 8 == 0 else 900):
                if await pg.evaluate('!document.querySelector("#modal").hidden'): break
                g = L['adegan']
                if g == 'baca':
                    await pg.evaluate(LARI)
                    if it % 40 == 0: await pg.wait_for_timeout(5)
                elif g == 'ngaji': await maju(pg, .3); await pg.evaluate(NGAJI)
                elif g in ('nulis', 'kembang'): await maju(pg, .3); await pg.evaluate(TULIS)
                elif g == 'hitung': await maju(pg, .3); await pg.evaluate(HITUNG)
                elif g in ('pancing', 'warung', 'menara', 'ketapel', 'jungkat', 'kartu', 'perahu'): await maju(pg, .3); await pg.evaluate(LAIN[g]); await pg.evaluate(MIK)
                else:
                    await maju(pg, .2); await maju(pg, .2)
                    if g in LAIN: await pg.evaluate(LAIN[g])
                    if g == 'tanding': await pg.evaluate(JURUS)
                    await pg.evaluate(JAWAB); await pg.wait_for_timeout(25)
            ok = await pg.evaluate('n=>!!document.querySelector(".akhir")&&S.nilai[n]>0', n); gagal += not ok
            print('OK   ' if ok else 'GAGAL', n, L['tipe'], L['adegan'], await pg.evaluate('n=>S.nilai[n]', n), '' if ok else await pg.evaluate('(()=>{const d=game.g.dbg&&game.g.dbg();return d&&JSON.stringify({s:d.state,i:d.i,wi:d.wi,siap:d.siap})})()'), flush=True)
        await b.close()
    return gagal

if __name__ == '__main__':
    nyalakan(); a = [int(x) for x in sys.argv[1:]] + [1, 8][len(sys.argv) - 1:]; g = asyncio.run(mainkan(a[0], a[1], int(os.environ.get('UMUR', 6))))
    print('error:', [e for e in ERR if '404' not in e][:5]); sys.exit(1 if g or [e for e in ERR if '404' not in e] else 0)

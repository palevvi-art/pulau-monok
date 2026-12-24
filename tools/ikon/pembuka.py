"""Membuat gambar diam pembuka dari adegan 3D yang sama (gambar/pulau.webp), plus awan dan dinding awan untuk layar pindah.
Jalankan lagi kalau layarPembuka() di public/js/lintas.js berubah: python3 tools/ikon/pembuka.py"""
import asyncio, base64, io, os, sys
AKAR = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')); os.environ['SITUS'] = 'public'; os.environ.setdefault('PORT', '9431'); sys.path.insert(0, AKAR + '/tests')
from main import *
from PIL import Image, ImageFilter
def tempel(dasar, a, x, y): t = Image.new('RGBA', dasar.size, (0, 0, 0, 0)); t.paste(a, (x, y)); dasar.alpha_composite(t)
JS = r"""
window.jep=(sc,cam,w,h)=>{const r=new THREE.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true});r.setPixelRatio(1);r.setSize(w,h,false);r.setClearColor(0,0);r.outputColorSpace=R.outputColorSpace;r.toneMapping=R.toneMapping;r.toneMappingExposure=R.toneMappingExposure;r.shadowMap.enabled=true;r.shadowMap.type=R.shadowMap.type;r.render(sc,cam);const u=r.domElement.toDataURL('image/png');r.dispose();return u};
window.pulauP=()=>{const t=layarPembuka();t.update(0,0);const c=new THREE.PerspectiveCamera(36,1,.1,300);c.position.copy(t.cam.position);c.quaternion.copy(t.cam.quaternion);const sc=t.scene;sc.fog=null;sc.children.forEach(o=>{if(!o.isLight&&!(o.children||[]).some(q=>q.geometry&&q.geometry===0)&&o!==sc.children.find(q=>q.type==='Group'&&q.children.length>8))if(!(o.target||o.isLight))o.visible=false});return jep(sc,c,1200,1200)};
window.lampuP=sc=>{sc.add(new THREE.HemisphereLight(0xffffff,0xbfdcf5,2.1));const d=new THREE.DirectionalLight(0xfff4e0,1.9);d.position.set(-4,9,8);sc.add(d)};
window.awanP=()=>{const sc=new THREE.Scene();lampuP(sc);sc.add(at(awan(),0,-.9,0));const c=new THREE.PerspectiveCamera(20,2,.1,100);c.position.set(0,1,15);c.lookAt(0,0,0);return jep(sc,c,800,400)};0
"""
def biru(i): # bayangan abu-abu jadi biru muda, supaya terlihat seperti awan siang
    a = i.split()[3]; l = i.convert('L').point(lambda v: max(0, min(255, int((v - 170) * 255 / 75)))); o = Image.composite(Image.new('RGB', i.size, (255, 255, 255)), Image.new('RGB', i.size, (158, 206, 243)), l).convert('RGBA'); o.putalpha(a); return o
async def m():
    nyalakan(); P = AKAR + '/public/gambar/'
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader']); g = await (await b.new_context(viewport={'width': 600, 'height': 900}, service_workers='block')).new_page(); g.on('pageerror', lambda e: print('GALAT', e))
        await g.goto(f'http://127.0.0.1:{PORT}/index.html'); await tunggu(g, '()=>!!document.querySelector("#play")&&!document.querySelector("#play").disabled'); await g.evaluate(JS)
        async def ambil(js): return Image.open(io.BytesIO(base64.b64decode((await g.evaluate(js)).split(',')[1]))).convert('RGBA')
        i = await ambil('pulauP()'); i = i.resize((720, 720), Image.LANCZOS); i.crop(i.getbbox()).save(P + 'pulau.webp', quality=86, method=6); print('pulau', i.getbbox())
        i = biru(await ambil('awanP()')); i = i.crop(i.getbbox()); i.resize((360, round(i.height * 360 / i.width)), Image.LANCZOS).save(P + 'awan.webp', quality=84, method=6); await b.close()
        k = Image.new('RGBA', (22, 22), (0, 0, 0, 0)); import math # pusaran portal: pola balok yang sama dengan portal 3D, putih tembus pandang supaya ikut warna dunianya
        for x in range(22):
            for y in range(22):
                X, Y = x - 10.5, y - 10.5; r = math.hypot(X, Y); a = math.atan2(-Y, X); n = sum(math.sin(a * 3 + r * .75 + q * 2) > .15 and r > 1 + q for q in (1, 2)); k.putpixel((x, y), (255, 255, 255, 0 if r > 11.2 else [0, 95, 150][n]))
        k.resize((440, 440), Image.NEAREST).save(P + 'pusaran.webp', lossless=True)
        # dinding awan: awan 3D yang sama ditumpuk bersisik, bisa disambung ke segala arah
        L, T = 480, 480; ubin = Image.new('RGBA', (L, T), (214, 236, 252, 255)); tepi = Image.new('RGBA', (300, T), (0, 0, 0, 0)); BR = 8
        def awan_(w): q = i.resize((w, round(i.height * w / i.width)), Image.LANCZOS); d = q.split()[3].filter(ImageFilter.GaussianBlur(9)).point(lambda v: v * .42); b_ = Image.new('RGBA', (w, q.height + 40), (0, 0, 0, 0)); k = Image.new('RGBA', q.size, (70, 140, 205, 0)); k.putalpha(d); b_.alpha_composite(k, (0, 0)); b_.alpha_composite(q, (0, 14)); return b_
        for putar in range(2):
            for r in range(BR):
                y = r * T // BR - 10
                for k in range(3):
                    w = [230, 200, 250][(r + k) % 3]; a = awan_(w); x = k * 160 + (r % 2) * 80 - 40 + (r * 37 % 30)
                    for dx in (-L, 0, L):
                        for dy in (0, -T): tempel(ubin, a, x + dx, y + dy)
        for r in range(BR + 1):
            for dy in (0, -T):
                y = (r % BR) * T // BR - 10 + (T if r == BR else 0); r_ = r % BR; w = [230, 260, 210, 250][r_ % 4]; ujung = [150, 215, 130, 250, 180, 285, 140, 225][r_]; a = awan_(w)
                for x in (ujung - w, ujung - w - 120, ujung - w - 240): tempel(tepi, a, x, y + dy)
        ubin.convert('RGB').save(P + 'dinding.webp', quality=78, method=6); tepi.save(P + 'dinding-tepi.webp', quality=80, method=6)
    print({f: os.path.getsize(P + f) for f in os.listdir(P)})
asyncio.run(m())

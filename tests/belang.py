"""Mencari permukaan yang berebut tampil (belang) di semua layar: gambar yang sama dilukis dengan pembagian kedalaman berbeda; piksel yang berubah berarti dua permukaan menempel.
Sekaligus mencatat berat tiap layar. Pakai: python3 tests/belang.py [berkas hasil]"""
import asyncio, json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from main import *
JS = r"""window.belang=()=>{const c=G.cam,gl=R.getContext(),w=gl.drawingBufferWidth,h=gl.drawingBufferHeight,n0=c.near,am=n=>{c.near=n0*n;c.updateProjectionMatrix();R.render(G.scene,c);const b=new Uint8Array(w*h*4);gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,b);return b},k=[1,1.13,1.31,1.57].map(am);c.near=n0;c.updateProjectionMatrix();
let n=0;const kis={};for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4;let d=0;for(let q=1;q<4;q++)d=Math.max(d,Math.abs(k[0][i]-k[q][i]),Math.abs(k[0][i+1]-k[q][i+1]),Math.abs(k[0][i+2]-k[q][i+2]));if(d>24){n++;const g=(x>>4)+','+(y>>4);(kis[g]=kis[g]||[0,x,y])[0]++}}
const t=Object.values(kis).filter(q=>q[0]>5).sort((a,b)=>b[0]-a[0]).slice(0,3).map(q=>{const r=new THREE.Raycaster();r.setFromCamera(new THREE.Vector2((q[1]+.5)/w*2-1,(q[2]+.5)/h*2-1),c);const l=r.intersectObjects(G.scene.children,true).filter(o=>o.object.visible).slice(0,3);return[q[0],...l.map(o=>[+o.distance.toFixed(3),[o.point.x,o.point.y,o.point.z].map(v=>+v.toFixed(2)).join('/'),(o.object.geometry.userData.nm||o.object.geometry.uuid.slice(0,4))])]});R.render(G.scene,c);return{n,t,calls:R.info.render.calls,tris:R.info.render.triangles}};0"""
async def utama():
    nyalakan(); semua = {}
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'])
        c = await b.new_context(viewport={'width': 360, 'height': 740}, has_touch=True, is_mobile=True, service_workers='block'); g = await c.new_page(); g.on('pageerror', lambda e: print('GALAT', e))
        await c.add_init_script("localStorage.setItem('monok-profil',JSON.stringify({aktif:0,list:[{id:0,nama:'Tes',umur:6,jk:'l',tema:'kebun'}]}));localStorage.setItem('monok-v1',JSON.stringify({maju:48,v11:1,v131:1,bintang:900,punya:['none'],monok:[0,1,2,5,7,9],teman:2,mic:'ya',desa:1,lihatDunia:1,rumah:{0:{m:'jamur',a:0,d:0}}}))")
        await g.goto(f'http://127.0.0.1:{PORT}/index.html'); await tunggu(g, '()=>!!document.querySelector("#play")&&!document.querySelector("#play").disabled'); await g.click('#play'); await g.wait_for_timeout(1500)
        await g.evaluate("A.say=async()=>{};game.manual(true);const _g=THREE.BufferGeometry;window.st=async s=>{for(let i=0;i<s*30;i++){if(G)game.step(1/30);if(i%6==0)await new Promise(r=>setTimeout(r,0))}if(G)game.draw()};0"); await g.evaluate(JS)
        async def lihat(nm):
            if not await g.evaluate('!!G'): await g.wait_for_timeout(2500)
            r = await g.evaluate('belang()'); semua[nm] = r
            if r['n'] > 25: print(f"BELANG {nm}: {r['n']} piksel {json.dumps(r['t'][:2])[:330]}", flush=True)
        async def ke_(js, nm, s=4): await g.evaluate(js + ';0'); await g.wait_for_timeout(700); await g.evaluate(f'st({s})'); await lihat(nm)
        for w in range(6): await ke_(f"game.go('peta',{w})", f'peta {w + 1}', 2)
        for i in range(8):
            await ke_(f"game.go('taman',{i})", f'taman {i}', 1)
            for k in range(2): await g.evaluate("(async()=>{for(let i=0;i<8;i++)G.gulir&&G.gulir(1);await st(1)})()"); await lihat(f'taman {i} jauh {k}')
        for k in ('musik', 'gambar', 'gerak', 'bangun', 'masak', 'rawat', 'cerita', 'mesin'): await ke_(f"game.go('coba','{k}')", 'coba ' + k, 1)
        for nm in ("'lapangan'", "'studio'"):
            try: await ke_(f"game.go({nm})", nm, 2)
            except Exception as e: print('lewat', nm, str(e)[:100])
        for n in range(1, 49): await ke_(f"game.go(game.level({n}).adegan,{n})", f'level {n}', 7)
        await b.close()
    json.dump(semua, open(sys.argv[1] if len(sys.argv) > 1 else '/tmp/belang.json', 'w')); bl = [k for k, v in semua.items() if v['n'] > 25]
    print('terberat:', sorted(((v['calls'], v['tris'], k) for k, v in semua.items()), reverse=True)[:8]); print('BELANG' if bl else 'SEMUA OK', len(bl), 'dari', len(semua)); sys.exit(bool(bl))
if __name__ == '__main__': asyncio.run(utama())

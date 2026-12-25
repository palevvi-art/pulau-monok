"""Mencari permukaan dari dua benda yang persis menempel dan menghadap arah yang sama (penyebab belang), langsung dari bentuknya, jadi tidak tergantung sudut kamera. Termasuk layar pembuka dan semua layar pindah.
Pakai: python3 tests/nempel.py"""
import asyncio, json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from main import *
JS = r"""window.nempel=(sc,cam)=>{sc.updateMatrixWorld(true);cam.updateMatrixWorld();const M=new Map(),pa=new THREE.Vector3(),pb=new THREE.Vector3(),pc=new THREE.Vector3(),e1=new THREE.Vector3(),e2=new THREE.Vector3(),n=new THREE.Vector3(),out={},E=[],cp=new THREE.Vector3().setFromMatrixPosition(cam.matrixWorld);
const KN=new Map();for(const k in _v)for(const q of[].concat(_v[k]))q&&KN.set(q.uuid,k);const nm=o=>{if(KN.has(o.geometry.uuid))return KN.get(o.geometry.uuid);let q=o,s=[];while(q&&s.length<4){s.push(q.name||q.geometry&&(q.geometry.userData.nm||(q.name||'')+q.geometry.type.replace('Geometry','')+((q.geometry.index||{}).count||''))||'g');q=q.parent}return s.slice(0,3).join('<')};
let id=0;sc.traverse(o=>{if(!o.isMesh||!o.geometry.attributes.position)return;for(let q=o;q;q=q.parent)if(!q.visible)return;const m=Array.isArray(o.material)?o.material[0]:o.material;if(m.transparent||m.side===THREE.BackSide||m.depthTest===false)return;const P=o.geometry.attributes.position,C=o.geometry.attributes.color,I=o.geometry.index,k=I?I.count:P.count,N=o.isInstancedMesh?0:1;if(!N||k>400000)return;const mi=id++,vol=o.matrixWorld;
for(let i=0;i<k;i+=6){const A=I?I.getX(i):i,B=I?I.getX(i+1):i+1,D=I?I.getX(i+2):i+2;pa.fromBufferAttribute(P,A).applyMatrix4(vol);pb.fromBufferAttribute(P,B).applyMatrix4(vol);pc.fromBufferAttribute(P,D).applyMatrix4(vol);n.crossVectors(e1.subVectors(pb,pa),e2.subVectors(pc,pa));const L=n.length();if(L<1e-6)continue;n.divideScalar(L);const x=(pa.x+pc.x)/2,y=(pa.y+pc.y)/2,z=(pa.z+pc.z)/2;if(n.x*(cp.x-x)+n.y*(cp.y-y)+n.z*(cp.z-z)<0)continue;const col=C?[C.getX(A)*m.color.r,C.getY(A)*m.color.g,C.getZ(A)*m.color.b]:[m.color.r,m.color.g,m.color.b],r=Math.sqrt(L)*.5;E.push([mi,o,n.x,n.y,n.z,x,y,z,r,col])}});
const K=.4,key=(a,b,c)=>a*73856093^b*19349663^c*83492791;for(const f of E){const k=key(Math.floor(f[5]/K),Math.floor(f[6]/K),Math.floor(f[7]/K));let l=M.get(k);if(!l)M.set(k,l=[]);l.push(f)}
for(const f of E){const a=Math.floor(f[5]/K),b=Math.floor(f[6]/K),c=Math.floor(f[7]/K);for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)for(let h=-1;h<2;h++)for(const g of M.get(key(a+i,b+j,c+h))||[]){if(g[0]<=f[0]||g[1].geometry===f[1].geometry)continue;if(f[2]*g[2]+f[3]*g[3]+f[4]*g[4]<.9998)continue;const dx=g[5]-f[5],dy=g[6]-f[6],dz=g[7]-f[7],d=dx*f[2]+dy*f[3]+dz*f[4];if(Math.abs(d)>BATAS)continue;const t=Math.hypot(dx-d*f[2],dy-d*f[3],dz-d*f[4]);if(t>(f[8]+g[8])*.85)continue;if(Math.abs(f[9][0]-g[9][0])+Math.abs(f[9][1]-g[9][1])+Math.abs(f[9][2]-g[9][2])<.09)continue;
// tertutup benda lain?
const w=nm(f[1])+' | '+nm(g[1]);const q=out[w]=out[w]||{n:0,d:0,p:[],o:[f[1],g[1]],l:[]};q.n++;q.d=Math.max(q.d,Math.abs(d));if(q.l.length<24)q.l.push([(f[5]+g[5])/2,(f[6]+g[6])/2,(f[7]+g[7])/2])}}
const rc=new THREE.Raycaster();const hasil=[];for(const w in out){const q=out[w];let lihat=0,s=null;for(const p of q.l){const v=new THREE.Vector3(...p),j=v.distanceTo(cp),pj=v.clone().project(cam);if(Math.abs(pj.x)>1||Math.abs(pj.y)>1)continue;rc.set(cp,v.clone().sub(cp).normalize());rc.camera=cam;const h=rc.intersectObjects(sc.children,true).filter(o=>o.object.visible&&o.object.isMesh&&!o.object.material.transparent)[0];if(!h||h.distance>j-.03){lihat++;s=s||p}}if(lihat)hasil.push([q.n,lihat,+q.d.toFixed(4),w,s&&s.map(v=>+v.toFixed(2))])}return hasil.sort((a,b)=>b[0]-a[0]).slice(0,6)};0"""
async def utama():
    nyalakan(); semua = {}; bt = os.environ.get('BATAS', '.006')
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'])
        c = await b.new_context(viewport={'width': 360, 'height': 740}, has_touch=True, is_mobile=True, service_workers='block'); g = await c.new_page(); g.on('pageerror', lambda e: print('GALAT', e))
        await c.add_init_script("localStorage.setItem('monok-profil',JSON.stringify({aktif:0,list:[{id:0,nama:'Tes',umur:6,jk:'l',tema:'kebun'}]}));localStorage.setItem('monok-v1',JSON.stringify({maju:48,v11:1,v131:1,bintang:900,punya:['none'],monok:[0,1,2,5,7,9],teman:2,mic:'ya',desa:1,lihatDunia:1,rumah:{0:{m:'jamur',a:0,d:0},1:{m:'kastil',a:1,d:1}}}))")
        await g.goto(f'http://127.0.0.1:{PORT}/index.html'); await tunggu(g, '()=>!!document.querySelector("#play")&&!document.querySelector("#play").disabled')
        await g.evaluate(JS.replace('BATAS', bt))
        def catat(nm, r):
            for q in r: k = q[3]; (semua.setdefault(k, [0, 0, q[2], [], q[4]])); s = semua[k]; s[0] = max(s[0], q[0]); s[1] = max(s[1], q[1]); s[3].append(nm)
        catat('pembuka', await g.evaluate("TRS?nempel(TRS.scene,TRS.cam):[]"))
        await g.click('#play'); await g.wait_for_timeout(1500)
        await g.evaluate("A.say=async()=>{};game.manual(true);window.st=async s=>{for(let i=0;i<s*30;i++){if(G)game.step(1/30);if(i%6==0)await new Promise(r=>setTimeout(r,0))}if(G)game.draw()};0")
        for nm, js in [(f'portal {i + 1}', f'LINTAS.portal(BIO[{i}],{i})') for i in range(6)] + [(f'lompat {i + 1}', f'LINTAS.lompat(BIO[{i}])') for i in range(6)] + [('balon', 'LINTAS.balon(BIO[0])')] + [(f'kendaraan dunia {i + 1}', f'LINTAS.dunia(BIO[{i}],{i},BIO[{(i + 5) % 6}])') for i in range(6)]:
            for t in (.15, .5, .8): catat(nm, await g.evaluate(f"(()=>{{const o={js};for(let q=0;q<={t};q+=.05)o.update(.05,q);o.update(.02,{t});o.cam.aspect=360/740;o.cam.updateProjectionMatrix();return nempel(o.scene,o.cam)}})()"))
        async def ke_(js, nm, s=4):
            await g.evaluate(js + ';0'); await g.wait_for_timeout(700)
            if not await g.evaluate('!!G'): await g.wait_for_timeout(2500)
            await g.evaluate(f'st({s})'); catat(nm, await g.evaluate('G?nempel(G.scene,G.cam):[]'))
        for w in range(6): await ke_(f"game.go('peta',{w})", f'peta {w + 1}', 2)
        for i in range(8): await ke_(f"game.go('taman',{i})", f'taman {i}', 1)
        for k in ('musik', 'gambar', 'gerak', 'bangun', 'masak', 'rawat', 'cerita', 'mesin'): await ke_(f"game.go('coba','{k}')", 'coba ' + k, 1)
        for nm in ("'lapangan'", "'studio'"): await ke_(f"game.go({nm})", nm, 2)
        for n in range(1, 49): await ke_(f"game.go(game.level({n}).adegan,{n})", f'level {n}', 5)
        await b.close()
    for k, v in sorted(semua.items(), key=lambda q: -q[1][0]): print(v[0], v[1], v[2], k, v[4], sorted(set(v[3]))[:6], len(set(v[3])))
    banyak = [k for k, v in semua.items() if v[0] > 9]; print('NEMPEL' if banyak else 'SEMUA OK', len(banyak), 'besar,', len(semua), 'termasuk yang mungil'); sys.exit(bool(banyak))
if __name__ == '__main__': asyncio.run(utama())

"""Menggambar ulang semua ikon, gambar layar awal, dan ikon menu dari model 3D di dalam game."""
import asyncio, base64, io, os, sys
AKAR = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); sys.path.insert(0, AKAR + '/tests')
os.environ.setdefault('PORT', '8790'); os.environ.setdefault('SITUS', 'public')
from main import *
from PIL import Image, ImageDraw, ImageFilter
import numpy as np
LAB = r'''()=>{
  bend.value=0; window.jepret=(isi,{w=1024,h=1024,fov=26,z=9,y=0,ly=0,x=0,lx=0,lampu=[2,4.5,7],ortho=0}={})=>{const s=new THREE.Scene(),c=new THREE.PerspectiveCamera(fov,w/h,1,60);s.add(isi,new THREE.HemisphereLight(0xffffff,0xd8e6ff,2.1));const l=new THREE.DirectionalLight(0xfff4de,2.5);l.position.set(...lampu);l.castShadow=true;l.shadow.mapSize.set(2048,2048);Object.assign(l.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:.5,far:20});l.shadow.radius=5;l.shadow.normalBias=.03;s.add(l);const t=new THREE.DirectionalLight(0x9fdcff,1.6);t.position.set(-5,3,-4);s.add(t);c.position.set(x,y,z);c.lookAt(lx,ly,0);R.setPixelRatio(1);R.setSize(w,h,false);R.setClearColor(0,0);R.shadowMap.needsUpdate=true;R.render(s,c);return R.domElement.toDataURL()};
  window.kepalaIkon=(o={})=>{const O=0xff9d2c,O2=0xffb14a,D=0xe87817,C=0xfff7e8,P=0xff9db0,K=0x1f2740;const g=grp(),v=new Vox();v.sym=true;const S=(x,y,z,a,b,c,p)=>Math.abs(x/a)**p+Math.abs(y/b)**p+Math.abs(z/c)**p<=1;
    for(let x=0;x<15;x++)for(let y=-12;y<12;y++)for(let z=-11;z<11;z++)if(S(x+.5,y+.5,z+.5,15,12,11,4.2)){let c=y>4?O2:O;if(y>7&&(x<2||(x>4&&x<7&&z<6)))c=D;if(x>12&&(y===0||y===1||y===-3||y===-4)&&z<6)c=D;v.set(x,y,z,c)}
    for(let i=0;i<8;i++)for(let x=5+Math.floor(i*.8);x<14-(i>5?1:0);x++)for(let z=-5;z<2;z++)v.set(x,10+i-(x>12?1:0),z,z===1&&x>6+i*.9&&x<12&&i<6?(x<8+i*.9?0xe98aa0:P):i>5?D:O);
    for(let x=0;x<7;x++)for(let y=-10;y<-1;y++)if(((x+.5)/7.6)**2+((y+5.5)/4.6)**2<=1){v.set(x,y,10,C);v.set(x,y,11,C)}
    v.box(0,-4,12,1,1,1,0xf0567a).box(0,-3,12,2,1,1,0xff6f8f);
    if(!o.diam){v.box(0,-7,11,5,1,1,0x7a2638).box(0,-8,11,4,1,1,0x7a2638).box(0,-9,11,3,1,1,0xff7d92).box(5,-6,11,1,1,1,0x7a2638)}
    v.box(5,-1,10,5,7,2,K).box(6,-2,10,3,1,2,K).box(6,6,10,3,1,2,K);v.box(10,-5,10,3,2,1,P);v.sym=false;
    for(const x of[-7,8]){v.box(x-1,3,12,2,3,1,0xffffff+NYALA);v.box(x+(x<0?-3:-3)+1,0,12,1,1,1,0x9fc4ff)} for(const x of[-8,7]){}
    g.add(voxOwn(v,.1));return g};
  // badan kecil untuk layar awal
  window.oyenIkon=()=>{const O=0xff9d2c,D=0xe87817,C=0xfff7e8,T=0x17b3a3,T2=0x0f8f82,g=grp(),k=kepalaIkon();k.scale.setScalar(.8);k.position.y=2.02;k.rotation.set(.02,-.1,.05);const v=new Vox();v.sym=true;v.rb(0,2,-5,8,11,10,O);v.box(0,3,5,4,7,1,C);v.rb(0,11,-6,8,3,12,T);v.rb(1,-2,-3,6,5,8,O);v.box(1,-3,-3,6,2,9,C);v.sym=false;v.box(2,5,6,4,8,1,T).box(2,5,7,4,2,1,T2);for(const d of[-1,1])for(let i=0;i<8;i++){const x=d>0?7+i:-11-i;v.rb(x,7+i,-2,4,4,5,i>5?C:O)}for(let i=0;i<9;i++)v.box(9+(i>>1),3+i,-8,3,2,3,i>6?C:i%3===2?D:O);g.add(k,voxOwn(v,.1));return g};
  window.bintangIkon=()=>{const v=new Vox(),p=[];for(let i=0;i<10;i++){const a=i*Math.PI/5+Math.PI/2,r=i&1?4.1:8;p.push([Math.cos(a)*r,Math.sin(a)*r])}for(let x=-9;x<9;x++)for(let y=-9;y<9;y++){let c=false;for(let i=0,j=9;i<10;j=i++){const[a,b]=p[i],[d,e]=p[j];if((b>y+.5)!==(e>y+.5)&&x+.5<(d-a)*(y+.5-b)/(e-b)+a)c=!c}if(c)v.box(x,y,-1,1,1,3,x+y>1?0xffe27a:0xffc928)}return voxOwn(v,.1)};
  window.bukit=()=>{const g=grp(),v=new Vox();for(let x=-46;x<46;x++)for(let z=0;z<9;z++){const h=Math.round(-10.6-(x/13)**2*(Math.abs(x)<30?1.1:.95)-(z>6?z-6:0));for(let y=h;y>-52;y--)v.set(x,y,z+8,y>h-3-((x*7+z*3)&1)?((x>>1)+(z>>1)&1?0x7ddc5a:0x6fcf4c):((x>>1)+(y>>1)&1?0xb9743f:0xa86536))}for(const x of[-11,8]){v.rb(x-2,-12,14,7,5,5,0xff9d2c);v.box(x-2,-12,18,7,3,2,0xfff7e8);v.box(x,-12,20,1,2,1,0xf0dcc4).box(x+2,-12,20,1,2,1,0xf0dcc4)}{const x=-17,h=Math.round(-10.6-(x/13)**2*1.1);v.box(x,h+1,14,1,2,1,0x3da35d).box(x-1,h+3,14,3,3,1,0xff7aa8).box(x,h+4,15,1,1,1,0xffd23f)}g.add(voxOwn(v,.1));return g};
  // pulau terbang kecil dengan rumah jamur dan pohon
  window.pulauIkon=()=>{const v=new Vox();for(let x=-22;x<22;x++)for(let z=-15;z<15;z++){const d=Math.hypot((x+.5)/22,(z+.5)/15)+Math.sin(x*.7+z*.5)*.035;if(d<1){for(let y=0;y>-3;y--)v.set(x,y,z,(x>>1)+(z>>1)&1?0x7ddc5a:0x6fcf4c);for(let y=-3;y>-16;y--)if(d<1-(-y-3)*.075-((x*5+z*3)&1)*.05)v.set(x,y,z,(x>>1)+(y>>1)&1?0xb9743f:0xa86536)}}
    v.box(-16,1,-7,3,9,3,0x8a5a33);v.ell(-14.5,14,-5.5,7,6,6,(x,y,z)=>(x+y+z)%5?0x4fbf62:0x63d174);v.box(-18,13,0,2,2,1,0xff5d5d).box(-12,15,0,2,2,1,0xff5d5d);for(const[x,z,c]of[[-6,11,0xff7aa8],[9,11,0xffffff],[17,3,0xffd23f],[-18,6,0x9775fa]])v.box(x,1,z,1,2,1,0x3da35d).box(x-1,3,z,3,2,1,c);const g=grp(voxOwn(v,.1)),r=grp(rumahV({m:'jamur',a:0,d:0}));r.scale.setScalar(.62);r.position.set(1.18,.08,-.55);r.rotation.y=-.25;g.add(r);return g};
  // ikon menu di peta
  window.MENU={
    mono:()=>{const k=Monok(0,1);k.update(.01);k.g.rotation.y=-.35;return k.g},
    taman:()=>{const g=grp(pulauIkon());g.rotation.x=.12;g.scale.setScalar(.8);return g},
    tanding:()=>grp(V_(v=>{v.sym=true;const A=0xffc928,B=0xffe27a,D=0xe39d14;v.rb(0,-10,-4,6,3,8,0x7a4a26);v.box(0,-7,-2,3,4,4,D);for(let y=0;y<13;y++){const r=y<2?4+y*2:8;for(let x=0;x<r;x++)for(let z=-6;z<6;z++)if(Math.hypot(x+.5,(z+.5)*1.2)<r)v.set(x,y-3,z,x<3?B:A)}for(let y=1;y<8;y++)v.box(y<2||y>6?8:10,y+1,-1,y<2||y>6?3:2,1,2,D);v.sym=false;v.box(-2,2,6,4,4,1,0xffffff).box(-1,1,6,2,6,1,0xffffff)},.11)),
    gambar:()=>{const g=grp(V_(v=>{for(let i=0;i<20;i++){const c=i<3?0xffd9a8:i<16?(i%2?0xff6b6b:0xff5252):i<18?0xdfe7f2:0xff9ec9,r=i<3?i:3;v.box(-r,i-10,-r,r*2||1,1,r*2||1,i<1?0x35425e:c)}},.12));g.rotation.z=-.7;const p=grp(V_(v=>{const c=[0xff6b6b,0xffd23f,0x58c46a,0x3fb9f2];for(let i=0;i<4;i++)v.rb(-9+i*5,-11,-1,4,4,3,c[i])},.11));p.position.set(0,-.15,.5);return grp(g,p)},
    latihan:()=>{const g=grp(V_(v=>{v.sym=true;v.rb(0,-9,-2,14,18,2,0x2f6fd0);for(let x=0;x<12;x++)v.box(x,-6,-1,1,12,x<2?1:3-(x>9?1:0),0xffffff);v.sym=false;for(let i=0;i<4;i++){v.box(3,3-i*3,1,i===3?4:6,1,1,0x7f9cc0);v.box(-9,3-i*3,1,i===3?4:6,1,1,0x7f9cc0)}v.box(8,0,2,3,9,1,0xff5d5d)},.12));g.rotation.x=-.25;return g},
    toko:()=>{const g=grp(V_(v=>{v.sym=true;v.box(0,-9,-7,11,12,13,0xfff0cf);v.box(0,-9,6,4,8,1,0x9a5b2e);v.box(6,-6,6,4,5,1,0x8fe3ff);v.sym=false;for(let i=0;i<5;i++)for(let x=-12;x<12;x++)v.box(x,7-i,-8,1,1,14+i*1,((x+12)/4|0)&1?0xffffff:0xff5d5d);for(let x=-12;x<12;x++)v.box(x,2-(((x+12)%4===0||(x+12)%4===3)?0:1),10,1,2,1,((x+12)/4|0)&1?0xffffff:0xff5d5d);v.rb(-3,8,-1,6,4,3,0xffc928)},.105));return g},
    huruf:()=>{const g=grp(V_(v=>{v.rb(-10,-10,-10,20,20,20,0x2fb5a5);v.rb(-8,-8,9,16,16,2,0xffffff);const K=0x1f2740;v.box(-6,-1,11,12,2,1,K).box(-7,0,11,2,4,1,K).box(5,0,11,2,4,1,K).box(-1,-5,11,2,2,1,0xff5d5d)},.1));g.rotation.y=-.35;return g},
    ortu:()=>{const g=grp(V_(v=>{v.rb(-8,-10,-2,16,20,4,0xc98344);v.box(-7,-9,2,14,17,1,0xffffff);v.rb(-4,8,1,8,4,3,0x7f8fa6);const c=[0x58c46a,0x3fb9f2,0xffc928];for(let i=0;i<3;i++)v.box(-5+i*4,-7,3,3,4+i*3,1,c[i])},.115));g.rotation.y=-.2;return g}
  };
  window.V_=(f,s=.1)=>{const v=new Vox();f(v);return voxOwn(v,s)};
}'''
async def potret(pg, js): u = await pg.evaluate(js); return Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGBA')
def latar(n=1536):
    yy, xx = np.mgrid[0:n, 0:n].astype('f4') / n; d = np.hypot(xx - .5, yy - .46); a = np.arctan2(yy - .46, xx - .5); t = yy[..., None]
    g = np.array([64, 176, 255.]) * (1 - t) + np.array([22, 112, 226.]) * t + ((np.sin(a * 12) > 0) * np.clip(1 - d * 1.35, 0, 1) * 26)[..., None] + (np.exp(-(d / .34) ** 2) * 70)[..., None]
    return Image.fromarray(np.clip(g, 0, 255).astype('uint8')).convert('RGBA')
def tepi(f, w=25): # garis putih di sekeliling, plus bayangan lembut
    al = f.split()[3]; o = Image.new('RGBA', f.size, (10, 50, 130, 0)); s = al.filter(ImageFilter.GaussianBlur(26)).point(lambda v: v * .45); o.putalpha(s); I = Image.new('RGBA', f.size, (10, 50, 130, 0)); I.paste(o, (0, 22)); W = Image.new('RGBA', f.size, (255, 255, 255, 0)); W.putalpha(al.filter(ImageFilter.MaxFilter(w)).filter(ImageFilter.GaussianBlur(3))); I.alpha_composite(W); I.alpha_composite(f); return I
def rapat(f, n, pad=.03): # potong ruang kosong lalu jadikan persegi
    f = f.crop(f.getbbox()); m = int(max(f.size) * (1 + pad * 2)); o = Image.new('RGBA', (m, m), (0, 0, 0, 0)); o.alpha_composite(f, ((m - f.width) // 2, (m - f.height) // 2)); return o.resize((n, n), Image.LANCZOS)
async def m():
    nyalakan(); P = AKAR + '/public/'; A = AKAR + '/android/app/src/main/res/drawable-nodpi/'; os.makedirs(P + 'gambar', exist_ok=True)
    async with async_playwright() as p:
        b, pg = await buka(p, 800, 800); await pg.evaluate(LAB)
        depan = lambda z, ly=.1, isi="bukit(),s": "()=>{const k=kepalaIkon();k.rotation.set(.03,-.32,.08);k.position.y=.12;const s=bintangIkon();s.position.set(1.62,1.78,-.9);s.rotation.set(0,-.2,-.25);s.scale.setScalar(.78);return jepret(grp(k" + (',' + isi if isi else '') + "),{w:1536,h:1536,z:%s,y:.75,ly:%s})}" % (z, ly)
        S = lambda f, n: f.resize((n, n), Image.LANCZOS)
        L = latar(); gab = lambda f: (lambda i: (i.alpha_composite(tepi(f)), i.convert('RGB'))[1])(L.copy()); penuh = gab(await potret(pg, depan(9.7))); aman = gab(await potret(pg, depan(12.2, -.02))); kecil = gab(await potret(pg, depan(8.2, .2, 'bukit()')))
        for s in (192, 512): S(penuh, s).save(P + f'ikon/monok-{s}.png'); S(aman, s).save(P + f'ikon/monok-maskable-{s}.png')
        S(penuh, 180).save(P + 'apple-touch-icon.png'); S(kecil, 256).save(P + 'favicon.ico', sizes=[(16, 16), (32, 32), (48, 48)])
        S(tepi(await potret(pg, depan(14.4, -.02)), 19), 432).save(A + 'ikon_depan.png'); S(L, 432).convert('RGB').save(A + 'ikon_belakang.png')
        k = await potret(pg, depan(17, .1, '')); S(tepi(k, 17), 432).save(A + 'splash_ikon.png')
        # satu warna untuk ikon bertema: siluet dengan mata dan mulut berlubang
        k = await potret(pg, depan(13.6, .1, '')); q = np.array(k).astype(int); gelap = (q[..., :3].max(-1) < 135); al = np.where(gelap, 0, q[..., 3]).astype('uint8'); M_ = Image.new('RGBA', k.size, (255, 255, 255, 0)); M_.putalpha(Image.fromarray(al)); S(M_, 432).save(A + 'ikon_satuwarna.png')
        o = await potret(pg, "()=>jepret(oyenIkon(),{w:900,h:1100,z:12,y:1.9,ly:1.55})"); o = o.crop(o.getbbox()); o.resize((round(o.width * 300 / o.height), 300), Image.LANCZOS).save(P + 'gambar/oyen.webp', quality=88, method=6)
        o = await potret(pg, "()=>jepret(pulauIkon(),{w:1400,h:1100,z:14,y:3.4,ly:.2,fov:26})"); o = o.crop(o.getbbox()); o.resize((560, round(o.height * 560 / o.width)), Image.LANCZOS).save(P + 'gambar/pulau.webp', quality=86, method=6); print('pulau', o.size)
        lb = Image.new('RGB', (1500, 900), (90, 180, 245)); lb.paste(S(penuh, 440), (10, 10)); lb.paste(S(aman, 220), (460, 10)); lb.paste(S(kecil, 48), (460, 240)); x = 0
        for n in await pg.evaluate('Object.keys(MENU)'):
            f = rapat(await potret(pg, f"()=>jepret(grp(MENU.{n}()),{{w:900,h:900,z:9,y:2.1,ly:.1,fov:40}})"), 132); f.save(P + f'gambar/m-{n}.webp', quality=88, method=6); lb.paste((255, 255, 255), (10 + x * 150, 470, 150 + x * 150, 610)); lb.paste(f, (14 + x * 150, 474), f); g = f.resize((38, 38), Image.LANCZOS); lb.paste(g, (60 + x * 150, 625), g); x += 1
        for i, n in enumerate(('oyen', 'pulau')): q = Image.open(P + f'gambar/{n}.webp').convert('RGBA'); lb.paste(q, (720 + i * 240, 10), q)
        for i, n in enumerate(('ikon_depan', 'splash_ikon', 'ikon_satuwarna')): q = S(Image.open(A + n + '.png').convert('RGBA'), 220); lb.paste(q, (10 + i * 230, 670), q)
        lb.save('/tmp/ikon-lembar.jpg', quality=90); await b.close()
if __name__ == '__main__': asyncio.run(m())

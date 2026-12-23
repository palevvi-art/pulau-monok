"""Mencoba aplikasi yang sedang berjalan lewat DevTools WebView (hanya terbuka di APK tes)."""
import json, re, subprocess, sys, time, urllib.request
import websocket
adb = lambda *a: subprocess.run(['adb', *a], capture_output=True, text=True).stdout
def foto(n): open(f'hasil/{n}.png', 'wb').write(subprocess.run(['adb', 'exec-out', 'screencap', '-p'], capture_output=True).stdout)
def js(kode, tunggu=60):
    t = [q for q in json.load(urllib.request.urlopen('http://127.0.0.1:9222/json')) if q['type'] == 'page'][0]
    w = websocket.create_connection(t['webSocketDebuggerUrl'], timeout=tunggu, suppress_origin=True); w.send(json.dumps({'id': 1, 'method': 'Runtime.evaluate', 'params': {'expression': kode, 'awaitPromise': True, 'returnByValue': True, 'userGesture': True}}))
    while True:
        r = json.loads(w.recv())
        if r.get('id') == 1: w.close(); r = r['result']; return ('GALAT ' + r['exceptionDetails'].get('exception', {}).get('description', '?')) if 'exceptionDetails' in r else r['result'].get('value')
atas = lambda: (re.findall(r'(?:topResumed|mResumed|Resumed)Activity.*', adb('shell', 'dumpsys', 'activity', 'activities')) or [''])[0].lower()
gagal = 0
def ok(n, v, ket=''):
    global gagal; print('OK   ' if v else 'GAGAL', n, ket, flush=True); gagal += not v
for _ in range(60):
    if js('!!document.querySelector("#play")&&!document.querySelector("#play").disabled') is True: break
    time.sleep(2)
print('versi WebView:', js('navigator.userAgent')); print('ukuran, tepi atas:', js('[innerWidth,innerHeight,devicePixelRatio,getComputedStyle(document.documentElement).getPropertyValue("--atas")].join(" ")'))
ok('game termuat tanpa izin internet', js('location.host+"|"+isSecureContext') == 'appassets.androidplatform.net|true')
js("PROFIL={aktif:0,list:[{id:0,nama:'Tes',umur:6,jk:'l',tema:'kebun'}]};simpanProfil();document.querySelector('#play').click()"); time.sleep(12); foto('2-peta')
ok('suara termuat', (js('Promise.all(A.siap).then(()=>A.buf.filter(Boolean).length+"/"+A.ctx.state)') or '') in ('4/running', '5/running'), str(js('A.buf.filter(Boolean).length+"/"+A.ctx.state')))
ok('internet memang tertutup', js("fetch('https://example.com').then(()=>'tembus',()=>'tertutup')") == 'tertutup')
js("window.__r=0;Mik.dengar(null,null,2500).then(r=>{window.__r=JSON.stringify([r.gagal||null,!!r.blob])});1"); time.sleep(5); foto('3-izin-mikrofon')
ok('muncul pertanyaan izin mikrofon', 'permissioncontroller' in atas(), atas()[:120])
adb('shell', 'uiautomator', 'dump', '/sdcard/u.xml'); k = re.search(r'permission_allow_foreground_only_button"[^>]*bounds="\[(\d+),(\d+)\]\[(\d+),(\d+)\]', adb('shell', 'cat', '/sdcard/u.xml')); x, y, X, Y = map(int, k.groups()); adb('shell', 'input', 'tap', str((x + X) // 2), str((y + Y) // 2)); time.sleep(9); r = js('window.__r'); ok('mikrofon merekam', r == '[null,true]', str(r))
js("game.go('hitung',5)"); time.sleep(12); foto('4-hitung'); adb('shell', 'input', 'keyevent', 'BACK'); time.sleep(3); foto('5-kembali'); ok('tombol kembali membuka jeda', js("!!document.querySelector('#jL')") is True)
js("document.querySelector('#jL').click();game.go('baca',1)"); time.sleep(8); foto('6-lari'); js("window.__n=0;(function f(){window.__n++;requestAnimationFrame(f)})()"); a = js('window.__n'); time.sleep(5); print('gambar per detik di emulator tanpa GPU:', (js('window.__n') - a) / 5)
# zoom halaman: tiru HP yang memaksa zoom, lalu ketuk dua kali dan cubit di tempat kosong lewat jalur gestur browser
def cdp(m, p):
    t = [q for q in json.load(urllib.request.urlopen('http://127.0.0.1:9222/json')) if q['type'] == 'page'][0]
    w = websocket.create_connection(t['webSocketDebuggerUrl'], timeout=40, suppress_origin=True); w.send(json.dumps({'id': 1, 'method': m, 'params': p}))
    try:
        while True:
            r = json.loads(w.recv())
            if r.get('id') == 1: return r.get('error')
    except Exception as e: return str(e)
    finally: w.close()
SKALA = lambda: float(js('visualViewport.scale'))
js("game.go('taman')"); time.sleep(9); js("game.manual(true);document.head.insertAdjacentHTML('beforeend','<style>*{touch-action:auto!important}</style>')")
def ukur(vp):
    js(f"document.querySelector('meta[name=viewport]').content='{vp},minimum-scale=.25,maximum-scale=5'"); time.sleep(2); a = SKALA(); W, H = js('[innerWidth,innerHeight]'); r = []
    for _ in range(2): e = cdp('Input.synthesizeTapGesture', {'x': W * .4, 'y': H * .8, 'duration': 40, 'tapCount': 2, 'gestureSourceType': 'touch'}); time.sleep(1.5); r.append(round(SKALA() / a, 2))
    e2 = cdp('Input.synthesizePinchGesture', {'x': W * .5, 'y': H * .5, 'scaleFactor': 2, 'gestureSourceType': 'touch'}); time.sleep(1.5); r.append(round(SKALA() / a, 2)); print('  ', vp, 'ketuk, ketuk, cubit:', r, e, e2, flush=True); return r
VP = ('width=device-width,initial-scale=1', 'width=600'); jaga = [x for v in VP for x in ukur(v)]; foto('9-zoom-dijaga')
js("window.__m=e=>e.stopImmediatePropagation();for(const n of ['touchstart','touchmove','touchend'])window.addEventListener(n,window.__m,true)"); lepas = [x for v in VP for x in ukur(v)]; foto('9b-zoom-tanpa-pengaman')
ok('tanpa pengaman layar memang membesar (pembanding)', max(lepas) > 1.05, str(lepas)); ok('dengan pengaman layar tidak membesar', max(jaga) < 1.01 and min(jaga) > .99, str(jaga))
js('location.reload()'); time.sleep(25); js("document.querySelector('#play').click()"); time.sleep(6)
js("game.go('peta')"); time.sleep(6); js('bagikanLaporan()'); time.sleep(7); foto('7-bagikan'); ok('panel bagikan muncul', 'resolver' in atas() or 'chooser' in atas(), atas()[:120])
adb('shell', 'input', 'keyevent', 'BACK'); time.sleep(3); js('S.bintang=77;save();tulis&&tulis()'); time.sleep(3); adb('shell', 'am', 'force-stop', 'id.monoland.app'); adb('shell', 'am', 'start', '-W', '-n', 'id.monoland.app/.MainActivity'); time.sleep(30)
pid = adb('shell', 'pidof', 'id.monoland.app').strip(); adb('forward', 'tcp:9222', 'localabstract:webview_devtools_remote_' + pid); ok('progres tersimpan setelah aplikasi ditutup', js('S.bintang') == 77); foto('8-buka-lagi')
adb('shell', 'input', 'keyevent', 'BACK'); time.sleep(3); ok('kembali di layar judul keluar ke layar utama', 'id.monoland' not in atas(), atas()[:120])
sys.exit(bool(gagal))

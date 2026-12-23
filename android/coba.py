"""Mencoba aplikasi yang sedang berjalan lewat DevTools WebView (hanya terbuka di APK tes)."""
import json, subprocess, sys, time, urllib.request
import websocket
adb = lambda *a: subprocess.run(['adb', *a], capture_output=True, text=True).stdout
def foto(n): open(f'hasil/{n}.png', 'wb').write(subprocess.run(['adb', 'exec-out', 'screencap', '-p'], capture_output=True).stdout)
def js(kode, tunggu=60):
    t = [q for q in json.load(urllib.request.urlopen('http://127.0.0.1:9222/json')) if q['type'] == 'page'][0]
    w = websocket.create_connection(t['webSocketDebuggerUrl'], timeout=tunggu, suppress_origin=True); w.send(json.dumps({'id': 1, 'method': 'Runtime.evaluate', 'params': {'expression': kode, 'awaitPromise': True, 'returnByValue': True, 'userGesture': True}}))
    while True:
        r = json.loads(w.recv())
        if r.get('id') == 1: w.close(); r = r['result']; return ('GALAT ' + r['exceptionDetails'].get('exception', {}).get('description', '?')) if 'exceptionDetails' in r else r['result'].get('value')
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
ok('muncul pertanyaan izin mikrofon', 'permissioncontroller' in adb('shell', 'dumpsys', 'activity', 'activities').split('topResumedActivity')[-1][:300].lower())
adb('shell', 'pm', 'grant', 'id.pulaumonok.app', 'android.permission.RECORD_AUDIO'); adb('shell', 'input', 'keyevent', 'BACK'); time.sleep(5)
js("window.__r=0;Mik.dengar(null,null,2500).then(r=>{window.__r=JSON.stringify([r.gagal||null,!!r.blob])});1"); time.sleep(9); r = js('window.__r'); ok('mikrofon merekam', r == '[null,true]', str(r))
js("game.go('hitung',5)"); time.sleep(12); foto('4-hitung'); adb('shell', 'input', 'keyevent', 'BACK'); time.sleep(3); foto('5-kembali'); ok('tombol kembali membuka jeda', js("!!document.querySelector('#jL')") is True)
js("document.querySelector('#jL').click();game.go('baca',1)"); time.sleep(8); foto('6-lari'); js("window.__n=0;(function f(){window.__n++;requestAnimationFrame(f)})()"); a = js('window.__n'); time.sleep(5); print('gambar per detik di emulator tanpa GPU:', (js('window.__n') - a) / 5)
js("game.go('peta')"); time.sleep(6); js('bagikanLaporan()'); time.sleep(7); foto('7-bagikan'); ok('panel bagikan muncul', 'resolver' in (x := adb('shell', 'dumpsys', 'activity', 'activities').split('topResumedActivity')[-1][:300].lower()) or 'chooser' in x)
adb('shell', 'input', 'keyevent', 'BACK'); time.sleep(3); js('S.bintang=77;save();tulis&&tulis()'); time.sleep(3); adb('shell', 'am', 'force-stop', 'id.pulaumonok.app'); adb('shell', 'am', 'start', '-W', '-n', 'id.pulaumonok.app/.MainActivity'); time.sleep(30)
pid = adb('shell', 'pidof', 'id.pulaumonok.app').strip(); adb('forward', 'tcp:9222', 'localabstract:webview_devtools_remote_' + pid); ok('progres tersimpan setelah aplikasi ditutup', js('S.bintang') == 77); foto('8-buka-lagi')
adb('shell', 'input', 'keyevent', 'BACK'); time.sleep(3); ok('kembali di layar judul keluar ke layar utama', 'id.pulaumonok' not in adb('shell', 'dumpsys', 'activity', 'activities').split('topResumedActivity')[-1][:200])
sys.exit(bool(gagal))

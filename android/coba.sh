#!/usr/bin/env bash
# Pasang APK tes di emulator atau HP yang tersambung, jalankan, lalu simpan foto layar dan catatan galatnya ke folder hasil.
set -u
P=id.monoland.app; mkdir -p hasil; foto() { adb exec-out screencap -p > "hasil/$1.png"; }
adb install -r android/app/build/outputs/apk/debug/app-debug.apk || exit 1
adb shell settings put secure immersive_mode_confirmations confirmed # pesan sekali pakai dari Android, menutupi layar saat dites
adb shell settings put global hide_error_dialogs 1 # pesan "Pixel Launcher tidak merespons" dari emulator yang lambat, bukan dari game
adb shell input keyevent HOME; sleep 5
adb logcat -c; adb shell am start -W -n $P/.MainActivity | tee hasil/mulai.txt; sleep 40; foto 1-judul
python3 -m pip install -q websocket-client || true
PID=$(adb shell pidof $P | tr -d '\r'); adb forward tcp:9222 localabstract:webview_devtools_remote_$PID
python3 android/coba.py; KODE=$?
adb logcat -d > hasil/logcat.txt; grep -E "FATAL|AndroidRuntime|chromium.*(ERROR|Uncaught)" hasil/logcat.txt | grep -v "D AndroidRuntime" | head -30 > hasil/galat.txt; cat hasil/galat.txt
adb shell dumpsys package $P | grep -E "permission\.[A-Z_]+" | sort -u > hasil/izin.txt; cat hasil/izin.txt
# ringkasan foto kecil di catatan, supaya hasilnya bisa dilihat tanpa mengunduh
python3 -m pip install -q pillow && python3 - <<'PY'
import base64, glob, io
from PIL import Image
f = sorted(glob.glob('hasil/*.png')); g = [Image.open(x).convert('RGB') for x in f]; g = [i.resize((300, round(i.height * 300 / i.width))) for i in g]
s = Image.new('RGB', (1200, -(-len(g) // 4) * g[0].height)); [s.paste(i, (k % 4 * 300, k // 4 * g[0].height)) for k, i in enumerate(g)]
b = io.BytesIO(); s.save(b, 'JPEG', quality=60); t = base64.b64encode(b.getvalue()).decode(); [print('FOTO:' + t[i:i + 2000]) for i in range(0, len(t), 2000)]
PY
exit $KODE

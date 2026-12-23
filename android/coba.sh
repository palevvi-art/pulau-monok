#!/usr/bin/env bash
# Pasang APK tes di emulator atau HP yang tersambung, jalankan, lalu simpan foto layar dan catatan galatnya ke folder hasil.
set -u
P=id.pulaumonok.app; mkdir -p hasil; foto() { adb exec-out screencap -p > "hasil/$1.png"; }
adb install -r android/app/build/outputs/apk/debug/app-debug.apk || exit 1
adb logcat -c; adb shell am start -W -n $P/.MainActivity | tee hasil/mulai.txt; sleep 40; foto 1-judul
python3 -m pip install -q websocket-client || true
PID=$(adb shell pidof $P | tr -d '\r'); adb forward tcp:9222 localabstract:webview_devtools_remote_$PID
python3 android/coba.py; KODE=$?
adb logcat -d > hasil/logcat.txt; grep -E "FATAL|AndroidRuntime|chromium.*(ERROR|Uncaught)" hasil/logcat.txt | grep -v "D AndroidRuntime" | head -30 > hasil/galat.txt; cat hasil/galat.txt
adb shell dumpsys package $P | grep -E "permission\.[A-Z_]+" | sort -u > hasil/izin.txt; cat hasil/izin.txt
exit $KODE

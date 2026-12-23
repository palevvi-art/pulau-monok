// Pasang sebagai aplikasi, main tanpa internet, dan layar tetap menyala.
const Pasang = { ajakan: null, ios: /iPhone|iPad/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1), sudah: matchMedia('(display-mode: standalone), (display-mode: fullscreen)').matches || navigator.standalone === true };
addEventListener('beforeinstallprompt', e => { e.preventDefault(); Pasang.ajakan = e; tombolPasang(); }); addEventListener('appinstalled', () => { Pasang.sudah = true; Pasang.ajakan = null; tombolPasang(); });
// simpanan offline baru diunduh setelah anak tidak sedang lari, supaya unduhannya tidak mengganggu main pertama
addEventListener('load', () => { if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => { }); if (!('serviceWorker' in navigator)) return; const lama = navigator.serviceWorker.controller; const t = setInterval(() => { if (!lama && performance.now() < 20000) return; if (busy || (G && G.name === 'baca')) return; clearInterval(t); navigator.serviceWorker.register('/sw.js').then(r => lama && r.update()).catch(() => { }); /* mendaftar ulang saja tidak memeriksa versi baru */ }, 3000); });
const nyalakanLayar = () => { try { if (navigator.wakeLock && !document.hidden) navigator.wakeLock.request('screen').catch(() => { }); } catch (e) { } }; document.addEventListener('visibilitychange', () => { if (document.body.classList.contains('main')) nyalakanLayar(); });
// tombol pasang di layar judul: Android memakai ajakan browser, iPhone diberi petunjuk
async function pasangHP() { const q = Pasang.ajakan; if (q) { Pasang.ajakan = null; q.prompt(); await q.userChoice.catch(() => { }); return tombolPasang(); }
  UI.modal(`<button class="tutup" aria-label="Tutup">${IC.x}</button><h2>Pasang di iPhone</h2><ol class="langkah"><li>Buka halaman ini di <b>Safari</b></li><li>Ketuk tombol <b>Bagikan</b></li><li>Pilih <b>Tambah ke Layar Utama</b></li></ol>`, 'kartu'); }
function tombolPasang() { const b = document.querySelector('#pasang'); if (b) { b.hidden = Pasang.sudah || !(Pasang.ajakan || Pasang.ios); b.onclick = pasangHP; } }
addEventListener('load', tombolPasang); SuaraOrtu.muat();

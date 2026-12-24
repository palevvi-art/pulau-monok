// Dijalankan paling awal: cek kemampuan HP dan tangkap error supaya layar tidak berhenti tanpa penjelasan.
let _galat = 0, _muat = 0;
// palang di layar pembuka: berkas yang sudah sampai menggerakkan 80% pertama, sisanya ditandai ui.js
function muat(p, t) { const b = document.getElementById('mB'); if (!b) return; if (p > _muat) { _muat = p; b.style.transform = `translateX(${Math.round(p * 12) / 12 * 100 - 100}%)`; b.parentNode.parentNode.setAttribute('aria-valuenow', Math.round(p * 100)); } if (t) document.getElementById('mT').textContent = t; }
muat(.08); try { let n = 0; new PerformanceObserver(l => { n += l.getEntries().length; muat(Math.min(.8, .08 + n / (document.querySelector('script[src*="semua.js"],link[href*="semua.js"]') ? 9 : 36) * .72)); }).observe({ type: 'resource', buffered: true }); } catch (e) { }
function galat(t) { if (_galat) return; _galat = 1; const d = document.createElement('div'); d.id = 'galat'; const p = document.createElement('p'), b = document.createElement('button'); p.textContent = t; b.textContent = 'Muat ulang'; b.onclick = () => location.reload(); d.append(p, b); document.body.append(d); }
(() => {
  let ok = false; try { const c = document.createElement('canvas'); ok = !!(c.getContext('webgl2') || c.getContext('webgl')); } catch (e) { }
  if (!ok) galat('HP atau browser ini belum bisa menampilkan gambar 3D. Coba perbarui Chrome atau Safari, ya.');
  let n = 0, t0 = 0; const catat = () => { const t = Date.now(); if (t - t0 > 4000) { n = 0; t0 = t; } if (++n >= 4 || !document.body.classList.contains('siap')) galat('Ada yang macet. Muat ulang, ya! Progresnya aman.'); };
  addEventListener('error', e => { if (e.message) catat(); }); addEventListener('unhandledrejection', catat);
})();

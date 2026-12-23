// Dijalankan paling awal: cek kemampuan HP dan tangkap error supaya layar tidak berhenti tanpa penjelasan.
let _galat = 0;
function galat(t) { if (_galat) return; _galat = 1; const d = document.createElement('div'); d.id = 'galat'; const p = document.createElement('p'), b = document.createElement('button'); p.textContent = t; b.textContent = 'Muat ulang'; b.onclick = () => location.reload(); d.append(p, b); document.body.append(d); }
(() => {
  let ok = false; try { const c = document.createElement('canvas'); ok = !!(c.getContext('webgl2') || c.getContext('webgl')); } catch (e) { }
  if (!ok) galat('HP atau browser ini belum bisa menampilkan gambar 3D. Coba perbarui Chrome atau Safari, ya.');
  let n = 0, t0 = 0; const catat = () => { const t = Date.now(); if (t - t0 > 4000) { n = 0; t0 = t; } if (++n >= 4 || !document.body.classList.contains('siap')) galat('Ada yang macet. Muat ulang, ya! Progresnya aman.'); };
  addEventListener('error', e => { if (e.message) catat(); }); addEventListener('unhandledrejection', catat);
})();

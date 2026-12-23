// Tamu harian, album stiker, dan laporan mingguan.
// Tamu: satu Monok mampir tiap hari dengan tantangan pendek. Tidak ada hukuman atau hitungan beruntun kalau absen.
const nomorHari = () => { const d = new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 6e4) / 864e5); };
const tamuHariIni = () => { const h = nomorHari(), semua = [...Array(20).keys(), 26, 27, 28, 29].filter(i => i !== S.teman); return { id: semua[(h * 7 + 3) % semua.length], jenis: h % 2 ? 'hitung' : 'ucap', sudah: S.tamu === hariIni() }; };
const mulaiTamu = () => { const t = tamuHariIni(), L = { n: 'tamu', tipe: 'tamu', tamu: t.id, ronde: 3, soal: 4 }; go(t.jenis, t.jenis === 'ucap' ? 'tamu' : L); };
const STIKER = () => Object.keys(BD);
function stikerBaru() { const sisa = STIKER().filter(k => !S.stiker.includes(k)); if (!sisa.length) return null; const k = pick(sisa); S.stiker.push(k); save(); return k; }
/* ---------- laporan: satu gambar yang bisa dikirim ke mana saja ---------- */
function bahanLaporan() {
  const jn = k => k.startsWith('tulis ') ? 'Nulis' : k.startsWith('ngaji ') ? 'Ngaji' : k.startsWith('hitung ') ? 'Hitung' : 'Baca', e = Object.entries(S.stat), o = {}; for (const j of ['Baca', 'Nulis', 'Ngaji', 'Hitung']) { const m = e.filter(([k]) => jn(k) === j); o[j] = { lancar: m.filter(([, v]) => v[0] > v[1]).length, ulang: m.filter(([, v]) => v[1] > 0 && v[1] >= v[0] * .5).sort((a, b) => b[1][1] - a[1][1]).slice(0, 5).map(([k]) => UI.namaStat(k)).filter(Boolean) }; }
  const mg = Array.from({ length: 7 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() - 6 + i); const k = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); return [['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'][d.getDay()], S.hari[k] || 0, d]; }); return { o, mg };
}
async function gambarLaporan() {
  const { o, mg } = bahanLaporan(), c = document.createElement('canvas'); c.width = 1080; c.height = 1440; const x = c.getContext('2d'), I = '#1c2b45', B = 'Bungee, sans-serif', D = 'Andika, "Scheherazade New", sans-serif', kotakR = (a, b, w, h, col) => { x.fillStyle = col; x.fillRect(a + 14, b, w - 28, h); x.fillRect(a, b + 14, w, h - 28); }, tx = (t, a, b, f, col = I, al = 'left', mw) => { x.font = f; x.fillStyle = col; x.textAlign = al; x.fillText(t, a, b, mw); };
  x.fillStyle = '#7fd0ff'; x.fillRect(0, 0, 1080, 1440); x.fillStyle = '#8bd45c'; for (let i = 0; i < 18; i++) x.fillRect(i * 60, 1380 - (i * 37 % 3) * 14, 60, 100); kotakR(50, 50, 980, 1310, '#ffffff');
  const im = await new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = fotoAku(); }); kotakR(90, 90, 190, 190, '#dceefc'); if (im) x.drawImage(im, 95, 95, 180, 180);
  const tg = d => d.getDate() + ' ' + ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'][d.getMonth()], nm = AKU() ? AKU().nama : 'Anak hebat'; tx('Laporan minggu ini', 315, 145, `38px ${B}`, '#0d8a7d'); tx(nm, 315, 215, `64px ${B}`, I, 'left', 660); tx(`${tg(mg[0][2])} sampai ${tg(mg[6][2])}, level ${S.maju}, ${S.bintang} bintang`, 315, 265, `700 30px ${D}`, '#46607d', 'left', 670);
  const mx = Math.max(3, ...mg.map(m => m[1])); tx('Level yang dimainkan', 90, 350, `32px ${B}`); mg.forEach(([h, n], i) => { const w = 110, a = 90 + i * 132, t = n / mx * 170; x.fillStyle = '#e6eef6'; x.fillRect(a, 380, w, 190); x.fillStyle = n >= 3 ? '#0d8a7d' : '#ffc928'; x.fillRect(a, 570 - t, w, t); if (n) tx(String(n), a + w / 2, 560, `34px ${B}`, n >= 3 ? '#ffffff' : I, 'center'); tx(h, a + w / 2, 610, `700 28px ${D}`, '#46607d', 'center'); });
  let y = 660; for (const j in o) { kotakR(90, y, 900, 132, '#f1f6fb'); tx(j, 120, y + 58, `36px ${B}`); tx(o[j].lancar ? o[j].lancar + ' sudah lancar' : 'Belum ada catatan', 120, y + 104, `700 30px ${D}`, o[j].lancar ? '#0d8a7d' : '#7a8ca0'); if (o[j].ulang.length) { tx('Perlu diulang', 960, y + 50, `700 26px ${D}`, '#8f2a0c', 'right'); tx(o[j].ulang.join('   '), 960, y + 104, `700 38px ${D}`, '#8f2a0c', 'right', 480); } y += 148; }
  const hf = HAFALAN.filter(q => S.hafal[q.id]).map(q => q.nama); tx('Hafalan', 90, y + 42, `32px ${B}`); tx(hf.length > 3 ? `${hf.length} dari ${HAFALAN.length} surah dan doa selesai` : hf.length ? hf.join(', ') : 'Belum mulai', 270, y + 42, `700 30px ${D}`, '#46607d', 'left', 720); tx('Pulau Monok', 990, 1335, `26px ${B}`, '#9db3c8', 'right');
  return new Promise(r => c.toBlob(r, 'image/png'));
}
async function bagikanLaporan() {
  const b = await gambarLaporan(); if (!b) return UI.toast('Laporannya belum bisa dibuat'); const f = new File([b], 'laporan-pulau-monok.png', { type: 'image/png' });
  if (window.MonokApp && MonokApp.bagikan) { const u = await new Promise(r => { const f = new FileReader(); f.onload = () => r(f.result); f.readAsDataURL(b); }); MonokApp.bagikan(u.split(',')[1], f.name); return; }
  if (navigator.canShare && navigator.canShare({ files: [f] })) { try { await navigator.share({ files: [f] }); return; } catch (e) { if (e.name === 'AbortError') return; } }
  const a = document.createElement('a'), u = URL.createObjectURL(b); a.href = u; a.download = f.name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 5000); UI.toast('Gambar laporan tersimpan');
}

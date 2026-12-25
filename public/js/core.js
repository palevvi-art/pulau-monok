// Mesin inti: render, tween, suara, simpanan, partikel. Semua skrip lain memakai fungsi di sini.
const $ = s => document.querySelector(s);
const rnd = (a = 1, b) => b === undefined ? Math.random() * a : a + Math.random() * (b - a);
const pick = a => a[Math.floor(Math.random() * a.length)];
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), lerp = (a, b, t) => a + (b - a) * t;
const damp = (a, b, k, dt) => lerp(a, b, 1 - Math.exp(-k * dt));

/* ---------- simpanan ---------- */
const KEY = 'monok-v1';
// nama lama game ini dipakai sebagai kunci simpanan; pindahkan sekali supaya progres tidak hilang
try { if (!Object.keys(localStorage).some(k => k.startsWith('monok-'))) for (const k of Object.keys(localStorage)) if (/^kiko-(v1|profil)/.test(k)) localStorage.setItem(k.replace('kiko-', 'monok-'), localStorage.getItem(k)); } catch (e) { }
// data lama (versi 1) tetap terbaca: bintang, topi, dan catatan huruf ikut terbawa
// tiap pemain punya simpanan sendiri di HP ini; pemain pertama memakai simpanan lama
let PROFIL = { aktif: 0, list: [] }; try { const q = JSON.parse(localStorage.getItem('monok-profil') || 'null'); if (q && Array.isArray(q.list)) PROFIL = q; } catch (e) { }
// nama lama yang ternyata terlarang tidak pernah ditampilkan: disebut Teman dan ditandai wajib diganti
const sopankan = p => { if (p && KataLarang.cek(p.nama)) { let n = 'Teman', i = 1; while (PROFIL.list.some(q => q !== p && q.nama === n)) n = 'Teman ' + ++i; p.nama = n; p.ganti = true; } return p; }; PROFIL.list.forEach(sopankan);
const AKU = () => PROFIL.list.find(p => p.id === PROFIL.aktif) || null, kunciS = (id = PROFIL.aktif) => id ? KEY + '-' + id : KEY, simpanProfil = () => { try { localStorage.setItem('monok-profil', JSON.stringify(PROFIL)); } catch (e) { } };
const TEMA = [{ id: 'kebun', nama: 'Kebun', bio: 0, sun: '#c5ea6b', baju: 0x57b947 }, { id: 'laut', nama: 'Laut', bio: 1, sun: '#7fe3ee', baju: 0x1a8fd1 }, { id: 'angkasa', nama: 'Angkasa', bio: 2, sun: '#cdbcff', baju: 0x7a5bd6 }, { id: 'rimba', nama: 'Rimba dino', bio: 3, sun: '#ffc05c', baju: 0xe8742c }, { id: 'awan', nama: 'Negeri awan', bio: 4, sun: '#ffbfd9', baju: 0xe85a8c }, { id: 'robot', nama: 'Kota robot', bio: 5, sun: '#86efb9', baju: 0x2a9d8f }];
const tema = () => { const p = AKU(); return p ? TEMA.find(t => t.id === p.tema) || null : null; }, bioKe = w => (w + (tema() ? tema().bio : 0)) % 6, pakaiTema = () => { const t = tema(); document.documentElement.style.setProperty('--sun', t ? t.sun : '#ffc928'); const g = t && t.id === 'angkasa'; Object.assign(BIO[2], g ? { nama: 'Planet Kristal', air: 0x1c1550 } : { nama: 'Gua Kristal', air: 0x2fd6d6 }); };
const AWAL = () => ({ v: 2, bintang: 0, topi: 'none', punya: ['none'], pakai: {}, coba: {}, minat: [], motorik: [], karya: {}, tangan: {}, ideLog: [], rumah: {}, hias: {}, di: 0, kebun: [], bt: {}, pulau: 0, stat: {}, kotak: {}, musik: true, suara: true, tenang: false, maju: 1, nilai: {}, monok: [], teman: null, hari: {}, mic: null, lanjut: 0, xp: {}, kilau: [], telur: 0, telurKe: 0, gambar: [], tumbuh: null, menang: 0, makan: {}, batas: 0, bonus: 0, main: { h: '', dtk: 0 }, stiker: [], hafal: {}, tamu: '' }), S = AWAL();
// simpanan rusak? pakai cadangan terakhir yang masih terbaca
function muatS() {
  const k = kunciS(), baca = q => { try { const d = JSON.parse(localStorage.getItem(q) || 'null'); return d && typeof d === 'object' && !Array.isArray(d) ? d : null; } catch (e) { return null; } }, d = baca(k) || baca(k + '-cad');
  for (const q in S) delete S[q]; Object.assign(S, AWAL(), d || {}); if (d && d.kubi && !d.monok) S.monok = d.kubi; delete S.kubi; delete S.mutu; delete S.kual; if (!Array.isArray(S.monok)) S.monok = []; if (!Array.isArray(S.gambar)) S.gambar = []; if (!S.v131) { S.v131 = 1; if (S.mic === 'tidak') S.mic = null; } /* dulu anak bisa memencet Tanpa mikrofon sendiri; tanyakan sekali lagi */ for (const q of ['minat', 'motorik', 'ideLog']) if (!Array.isArray(S[q])) S[q] = []; for (const q of ['karya', 'tangan']) if (!S[q] || typeof S[q] !== 'object') S[q] = {}; S.gambar.forEach(g => { if (g && KataLarang.cek(g.nama, true)) g.nama = 'Mono'; if (g && g.nama === 'Monok') g.nama = 'Mono'; }); if (!Number.isFinite(S.maju) || S.maju < 1) S.maju = 1; if (!Number.isFinite(S.bintang)) S.bintang = 0; if (!Array.isArray(S.stiker)) S.stiker = []; if (!S.hafal || typeof S.hafal !== 'object') S.hafal = {}; if (!S.main || typeof S.main !== 'object') S.main = { h: '', dtk: 0 };
  if (d) try { localStorage.setItem(k + '-cad', JSON.stringify(S)); } catch (e) { }
}
muatS();
// ditulis paling sering dua kali sedetik, dan langsung saat halaman ditutup, supaya permainan tidak tersendat
let kotor = 0; const tulis = () => { if (!kotor) return; clearTimeout(kotor); kotor = 0; try { localStorage.setItem(kunciS(), JSON.stringify(S)); } catch (e) { } };
function gantiPemain(id) { // simpan yang lama, lalu muat simpanan pemain ini
  tulis(); const lm = AKU(); if (lm) lm.foto = fotoAku(); PROFIL.aktif = id; simpanProfil(); muatS(); bersihkan();
}
function bersihkan() { // buang gambar kecil milik pemain lain
  for (const k in _th) if (/^(monok|hat)/.test(k)) delete _th[k]; for (const k in _v) if (/^gg/.test(k)) delete _v[k]; const b = $('#stars b'); if (b) b.textContent = S.bintang; pakaiTema();
}
// mulai dari awal: simpanan lama disimpan dulu supaya masih bisa dikembalikan
function resetPemain(simpanGambar) {
  const g = S.gambar, set = { musik: S.musik, suara: S.suara, tenang: S.tenang, batas: S.batas, mic: S.mic }; tulis(); try { localStorage.setItem('monok-sebelum', JSON.stringify({ id: PROFIL.aktif, t: Date.now(), d: S })); } catch (e) { }
  for (const k in S) delete S[k]; Object.assign(S, AWAL(), set); if (simpanGambar) S.gambar = g; const p = AKU(); if (p) delete p.foto; simpanProfil(); kotor = kotor || 1; tulis(); bersihkan();
}
const sebelumReset = () => { try { const q = JSON.parse(localStorage.getItem('monok-sebelum') || 'null'); return q && q.id === PROFIL.aktif && q.d ? q : null; } catch (e) { return null; } };
function batalReset() { const q = sebelumReset(); if (!q) return; for (const k in S) delete S[k]; Object.assign(S, AWAL(), q.d); kotor = kotor || 1; tulis(); try { localStorage.removeItem('monok-sebelum'); } catch (e) { } bersihkan(); }
const hapusSemua = () => { clearTimeout(kotor); kotor = 0; try { indexedDB.deleteDatabase('monok-suara'); } catch (e) { } try { for (const k of Object.keys(localStorage)) if (/^(monok|kiko)-/.test(k)) localStorage.removeItem(k); } catch (e) { } };
// selama main ditulis lebih jarang dan menunggu saat HP senggang, supaya gerak tidak tersendat
const save = () => { if (kotor) return; const main = document.body.classList.contains('main') && G && !paused; kotor = setTimeout(() => main && window.requestIdleCallback ? requestIdleCallback(tulis, { timeout: 1500 }) : tulis(), main ? 3000 : 500); };
addEventListener('pagehide', tulis); document.addEventListener('visibilitychange', () => { if (document.hidden) tulis(); });
// kode pindah HP: seluruh simpanan sebagai teks, diperiksa sebelum dipakai
const buatKode = (s, p) => 'MONO1.' + btoa(unescape(encodeURIComponent(JSON.stringify({ ...s, mic: null, _p: p ? { ...p, foto: undefined } : undefined }))));
const simpanKode = () => buatKode(S, AKU());
function bacaKode(t) { try { const d = JSON.parse(decodeURIComponent(escape(atob(t.trim().replace(/^(KIKO1|MONOK1|MONO1)\./, '').replace(/\s/g, '')))), (k, v) => typeof v === 'string' ? v.replace(/[<>"'&`]/g, '') : v); if (d && d._p && !(typeof d._p.nama === 'string' && TEMA.some(t => t.id === d._p.tema) && Number.isFinite(d._p.umur))) delete d._p; if (d && d._p) sopankan(d._p); if (d && Array.isArray(d.gambar)) d.gambar.forEach(g => { if (g && KataLarang.cek(g.nama, true)) g.nama = 'Mono'; if (g && g.nama === 'Monok') g.nama = 'Mono'; }); if (d && d.kubi && !d.monok) { d.monok = d.kubi; delete d.kubi; } return d && typeof d === 'object' && Number.isFinite(d.maju) && Number.isFinite(d.bintang) && Array.isArray(d.monok) && d.monok.every(k => Number.isInteger(k) || typeof k === 'string') ? { ...AWAL(), ...d } : null; } catch (e) { return null; } }
// catat jawaban pertama tiap soal, untuk Catatan Orang Tua
// kotak = jadwal ulang (Leitner): benar naik kotak dan jaraknya makin lama, salah kembali ke kotak 0
const JARAK = [0, 1, 2, 4, 8, 16];
function catat(k, ok) { const s = S.stat[k] || (S.stat[k] = [0, 0]); s[ok ? 0 : 1]++; const b = S.kotak[k] ? S.kotak[k][0] : 0, n = ok ? Math.min(5, b + 1) : 0; S.kotak[k] = [n, Date.now() + JARAK[n] * 864e5]; if (ok) tambahXP(1); save(); }
const hariIni = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
// urutkan pilihan: yang pernah salah dan sudah waktunya diulang didahulukan
const perluUlang = k => { const s = S.stat[k], b = S.kotak[k]; if (!s) return .5; return (s[1] > s[0] ? 2 : 0) + (b && b[1] < Date.now() ? 1 : 0) + (b ? (5 - b[0]) * .1 : .4); };
const pilihBelajar = (a, key, n) => shuffle(a).sort((x, y) => perluUlang(key(y)) - perluUlang(key(x))).slice(0, n);
function addStar(n) { S.bintang += n; save(); const e = $('#stars b'); e.textContent = S.bintang; const p = $('#stars'); if (p.animate && performance.now() - popT > 180) { popT = performance.now(); p.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.04)' }, { transform: 'scale(1)' }], 300); } } let popT = 0;

/* ---------- render ---------- */
const LOW = new URLSearchParams(location.search).has('low');
const canvas = $('#c');
// bayangan bawaan mengambil 17 contoh per titik; 4 contoh yang dihaluskan hampir sama rupanya dan jauh lebih ringan, jadi HP sanggup menggambar setajam layarnya
THREE.ShaderChunk.shadowmap_pars_fragment = THREE.ShaderChunk.shadowmap_pars_fragment.replace(/(#if defined\( SHADOWMAP_TYPE_PCF \))[\s\S]*?(#elif defined\( SHADOWMAP_TYPE_PCF_SOFT \))/, `$1
  vec2 ts = vec2( 1.0 ) / shadowMapSize, uv = shadowCoord.xy * shadowMapSize - 0.5, f = fract( uv ); uv = ( floor( uv ) + 0.5 ) * ts;
  shadow = mix( mix( texture2DCompare( shadowMap, uv, shadowCoord.z ), texture2DCompare( shadowMap, uv + vec2( ts.x, 0.0 ), shadowCoord.z ), f.x ), mix( texture2DCompare( shadowMap, uv + vec2( 0.0, ts.y ), shadowCoord.z ), texture2DCompare( shadowMap, uv + ts, shadowCoord.z ), f.x ), f.y );
$2`);
// bayangan hanya jatuh ke permukaan yang menghadap ke atas. Di dinding balok yang hampir searah cahaya, peta bayangan jadi gerigi yang merayap saat bendanya bergerak
THREE.ShaderChunk.lights_fragment_begin = THREE.ShaderChunk.lights_fragment_begin.replace(/directLight\.visible && receiveShadow \) \? getShadow\( directionalShadowMap/, 'directLight.visible && receiveShadow && dot( normal, viewMatrix[ 1 ].xyz ) > 0.5 ) ? getShadow( directionalShadowMap');
const R = new THREE.WebGLRenderer({ canvas, antialias: !LOW, alpha: true, powerPreference: 'high-performance' });
R.debug.checkShaderErrors = false; /* pemeriksaan ini memaksa HP menunggu kartu grafis tiap ada bahan baru */ R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFShadowMap; R.shadowMap.autoUpdate = false;
/* tingkat kualitas: [ketajaman paling tinggi, bayangan tiap berapa frame, batas juta titik]. Lancar didahulukan: HP dengan kartu grafis lemah mulai dari tingkat yang sanggup,
   yang lain mulai tajam lalu turun kalau terbukti menolong. Tulisan dan tombol tidak ikut turun, selalu setajam layarnya. Diingat per HP, lalu dicoba naik lagi besoknya. */
const SENTUH = matchMedia('(pointer: coarse)').matches, MUTU = SENTUH ? [[3, 1, 3.6], [2.5, 2, 2.2], [2, 3, 1.5], [1.6, 4, .95]] : [[2, 1, 6], [1.5, 2, 2.6], [1, 3, 1.4]]; let DPR = 1;
const ingatHD = v => { try { if (v === undefined) return JSON.parse(localStorage.getItem('monok-hd') || 'null'); localStorage.setItem('monok-hd', JSON.stringify([v, hariIni()])); } catch (e) { } return null; };
const GPU = (() => { try { const g = R.getContext(), x = g.getExtension('WEBGL_debug_renderer_info'); return String(g.getParameter(x ? x.UNMASKED_RENDERER_WEBGL : g.RENDERER)); } catch (e) { return ''; } })();
const kelasGPU = (n, ram = 8) => /Mali-[T4]|Mali-G(31|51)\b|Adreno \(TM\) [1-5]\d\d\b|PowerVR|Vivante|Tegra/i.test(n) || ram <= 2 ? 2 : /Mali-G(52|57)\b|Adreno \(TM\) 6[01]\d\b/i.test(n) || ram <= 3 ? 1 : 0;
const KELAS = SENTUH ? kelasGPU(GPU, navigator.deviceMemory || 8) : 0;
let mutu = LOW ? 2 : Math.max(KELAS, (q => Array.isArray(q) && Number.isInteger(q[0]) ? clamp(q[0] - (q[1] === hariIni() ? 0 : 1), 0, MUTU.length - 1) : 0)(ingatHD()));
const resolusi = m => { const asli = devicePixelRatio || 1, d = Math.min(SENTUH ? asli : Math.max(asli, 1.5), MUTU[m][0]); return Math.min(d, Math.sqrt(MUTU[m][2] * 1e6 / (innerWidth * innerHeight))); };
const pasangMutu = () => { DPR = LOW ? 1 : resolusi(mutu); }; pasangMutu();
let W = 1, H = 1, G = null; // G = game/adegan yang sedang jalan
// ukuran layar tempat game digambar. innerWidth ikut berubah kalau halamannya sedang dizoom, badan halaman tidak
const lebarL = () => document.body.clientWidth || innerWidth, tinggiL = () => document.body.clientHeight || innerHeight;
let TRS = null, LAMBAT = false;
// HP lambat: ketajaman turun sejak layar pertama. HP yang sangat lambat: pulau pembukanya diam, dan layar pindah cukup awan tanpa adegan 3D
function ringankan(raw) {
  pantau(raw); if (busy || document.hidden || raw > 3 || !document.body.classList.contains('siap')) return; const n = TRS.berat = raw > .085 ? (TRS.berat || 0) + 1 : Math.max(0, (TRS.berat || 0) - 2);
  if ((n === 5 || n === 10) && mutu < MUTU.length - 1) { mutu = n === 5 ? Math.max(mutu, MUTU.length - 2) : MUTU.length - 1; pasangMutu(); size(); } if (n >= 14) { LAMBAT = true; TRS.diam = !TRS.turun; }
}
const bagianL = () => TRS ? 1 : G && G.area ? G.area() : 1; // TRS = pembuka atau layar pindah yang sedang tampil (lintas.js)
function size() {
  jeda = false;
  // adegan latihan hanya memakai bagian atas layar; bawahnya untuk soal
  W = lebarL(); H = Math.round(tinggiL() * bagianL()); canvas.style.height = H + 'px'; pasangMutu(); R.setPixelRatio(DPR); R.setSize(W, H, false);
  if (G) fit(G.cam); if (TRS) fit(TRS.cam);
}
// kamera: jaga agar lebar minimum tetap kelihatan di HP tegak
function fit(cam) {
  const a = W / H, u = cam.userData; cam.aspect = a;
  const hv = 2 * Math.atan(Math.tan((u.h || 50) * Math.PI / 360) / a) * 180 / Math.PI;
  cam.fov = Math.max(u.v || 45, Math.min(hv, 82)); cam.updateProjectionMatrix();
}
let ukT = 0; addEventListener('resize', () => { clearTimeout(ukT); ukT = setTimeout(() => { if (lebarL() !== W || Math.round(tinggiL() * bagianL()) !== H) size(); }, 80); });
const mkCam = (h, v) => { const c = new THREE.PerspectiveCamera(50, 1, .5, 300); /* jarak dekat .5, bukan .1: ketelitian kedalamannya lima kali lebih baik, penting di HP murah */ c.userData = { h, v }; return c; };

/* ---------- bahan & bentuk ---------- */
const bend = { value: 0 }; // lengkung dunia di Jalan Pelangi
function bendy(m) {
  m.onBeforeCompile = s => {
    s.uniforms.bend = bend;
    s.vertexShader = 'uniform float bend;\n' + s.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\nmvPosition.y-=bend*mvPosition.z*mvPosition.z;mvPosition.x+=bend*.35*mvPosition.z*mvPosition.z;gl_Position=projectionMatrix*mvPosition;');
  };
  return m;
}
const _m = {};
function M(c, { roughness, metalness, ...o } = {}) {
  const k = c + JSON.stringify(o); if (_m[k]) return _m[k];
  return _m[k] = bendy(new THREE.MeshLambertMaterial({ color: c, ...o }));
}
const glow = (c, i = 1) => M(c, { emissive: c, emissiveIntensity: i });
const V = (x, y, z) => new THREE.Vector3(x, y, z);
function mesh(g, m, x = 0, y = 0, z = 0, sh = true) { const o = new THREE.Mesh(g, typeof m === 'object' ? m : M(m)); o.position.set(x, y, z); o.castShadow = sh; o.receiveShadow = sh; return o; }
const _g = {}; const geo = (k, f) => _g[k] || (_g[k] = f());
const ball = (r, m, x, y, z, q = 20) => mesh(geo('s' + r + '_' + q, () => new THREE.SphereGeometry(r, q, Math.ceil(q * .7))), m, x, y, z);
const cyl = (a, b, h, m, x, y, z, q = 20) => mesh(geo(['c', a, b, h, q] + '', () => new THREE.CylinderGeometry(a, b, h, q)), m, x, y, z);
const cone = (r, h, m, x, y, z, q = 20) => mesh(geo(['k', r, h, q] + '', () => new THREE.ConeGeometry(r, h, q)), m, x, y, z);
const tor = (r, t, m, x, y, z, arc = Math.PI * 2) => mesh(geo(['t', r, t, arc] + '', () => new THREE.TorusGeometry(r, t, 10, 32, arc)), m, x, y, z);
const kotak = (w, h, d, m, x, y, z) => mesh(geo(['kt', w, h, d] + '', () => new THREE.BoxGeometry(w, h, d)), m, x, y, z);

/* ---------- mesin balok ----------
   Gambar model di kisi, lalu hanya sisi luar yang jadi mesh, dengan bayangan sudut lembut.
   sym=true mencerminkan ke kiri-kanan. Warna + NYALA = balok yang bersinar. */
const NYALA = 0x1000000, _c = new THREE.Color();
class Vox {
  constructor() { this.m = new Map(); this.sym = false; }
  static k(x, y, z) { return (x + 256) + (y + 256) * 512 + (z + 256) * 262144; }
  set(x, y, z, c) { if (typeof c === 'function') c = c(x, y, z); const f = q => c === null ? this.m.delete(Vox.k(q, y, z)) : c !== undefined && this.m.set(Vox.k(q, y, z), c); f(x); if (this.sym) f(-1 - x); return this; }
  has(x, y, z) { return this.m.has(Vox.k(x, y, z)); }
  box(x, y, z, w, h, d, c) { for (let i = 0; i < w; i++) for (let j = 0; j < h; j++) for (let k = 0; k < d; k++) this.set(x + i, y + j, z + k, c); return this; }
  // kotak dengan rusuk dipotong; dalam mode sym sisi x=0 tidak dipotong karena menyambung ke cerminannya
  rb(x, y, z, w, h, d, c) { for (let i = 0; i < w; i++) for (let j = 0; j < h; j++) for (let k = 0; k < d; k++) { const e = ((i === 0 && !(this.sym && x === 0)) || i === w - 1) + (j === 0 || j === h - 1) + (k === 0 || k === d - 1); if (e < 2) this.set(x + i, y + j, z + k, c); } return this; }
  ell(cx, cy, cz, rx, ry, rz, c, f) { for (let x = Math.floor(cx - rx); x <= cx + rx; x++) for (let y = Math.floor(cy - ry); y <= cy + ry; y++) for (let z = Math.floor(cz - rz); z <= cz + rz; z++) if (((x + .5 - cx) / rx) ** 2 + ((y + .5 - cy) / ry) ** 2 + ((z + .5 - cz) / rz) ** 2 <= 1 && (!f || f(x, y, z))) this.set(x, y, z, c); return this; }
  // halus = tiap balok dipecah 8, lalu rusuk dan sudut luarnya ditumpulkan. Bagian yang cuma setebal satu balok dibiarkan utuh
  geos(s, tanah, halus) { // tanah: sisi bawah tidak pernah terlihat, jadi tidak dibuat
    let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9, z0 = 1e9, z1 = -1e9, i = 0; const n = this.m.size; if (!n) return [null, null]; const A = new Int16Array(n * 3), K = new Int32Array(n);
    for (const [k, c] of this.m) { const x = k % 512, y = Math.floor(k / 512) % 512, z = Math.floor(k / 262144); A[i * 3] = x; A[i * 3 + 1] = y; A[i * 3 + 2] = z; K[i++] = c; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; if (z < z0) z0 = z; if (z > z1) z1 = z; }
    // isi kisi di larik rapat (bertepi kosong) supaya mencari tetangga cukup sekali baca memori
    let sx = x1 - x0 + 3, sy = y1 - y0 + 3, O = new Uint8Array(sx * sy * (z1 - z0 + 3)), D = [1, sx, sx * sy], C = new Int32Array(n), G_ = K; for (i = 0; i < n; i++) O[C[i] = A[i * 3] - x0 + 1 + (A[i * 3 + 1] - y0 + 1) * D[1] + (A[i * 3 + 2] - z0 + 1) * D[2]] = 1;
    let asal = null; if (halus) {
      const P = O, d = D, mx = (x1 - x0 + 1) * 2 + 2, my = (y1 - y0 + 1) * 2 + 2; O = new Uint8Array(mx * my * ((z1 - z0 + 1) * 2 + 2)); D = [1, mx, mx * my]; const L = new Int32Array(n * 8), F = new Int32Array(n * 8); let m = 0;
      for (i = 0; i < n; i++) { const o = C[i], bx = (A[i * 3] - x0) * 2 + 1, by = (A[i * 3 + 1] - y0) * 2 + 1, bz = (A[i * 3 + 2] - z0) * 2 + 1, px = P[o + d[0]], nx = P[o - d[0]], py = P[o + d[1]], ny = P[o - d[1]], pz = P[o + d[2]], nz = P[o - d[2]];
        for (let q = 0; q < 8; q++) { const a = q & 1, b = q >> 1 & 1, c = q >> 2; if ((a ? !px && nx : !nx && px) + (b ? !py && ny : !ny && py) + (c ? !pz && nz : !nz && pz) > 1) continue; const j = bx + a + (by + b) * mx + (bz + c) * D[2]; O[j] = 1; L[m] = j; F[m++] = i; } }
      C = L.subarray(0, m); asal = F; s /= 2;
    }
    const N_ = C.length, nf = [0, 0], X0 = halus ? (x0 - 256) * 2 - 1 : x0 - 257, Y0 = halus ? (y0 - 256) * 2 - 1 : y0 - 257, Z0 = halus ? (z0 - 256) * 2 - 1 : z0 - 257; for (i = 0; i < N_; i++) { const o = C[i]; nf[K[asal ? asal[i] : i] >= NYALA ? 1 : 0] += 6 - O[o + 1] - O[o - 1] - O[o + D[1]] - (tanah ? 1 : O[o - D[1]]) - O[o + D[2]] - O[o - D[2]]; }
    const out = nf.map(n => n ? { P: new Float32Array(n * 12), N: new Int8Array(n * 16), C: new Uint16Array(n * 16), I: n * 4 > 65535 ? new Uint32Array(n * 6) : new Uint16Array(n * 6), f: 0 } : null), W = new Map(), DU = [0, 1, 1, 0], DV = [0, 0, 1, 1], ao = [0, 0, 0, 0], p = [0, 0, 0], ac = halus ? .018 * .4 : .011;
    for (i = 0; i < N_; i++) {
      const o0 = C[i], v0 = asal ? asal[i] : i, c0 = K[v0], x = o0 % D[1] + X0, y = Math.floor(o0 / D[1]) % (D[2] / D[1]) + Y0, z = Math.floor(o0 / D[2]) + Z0, g = c0 >= NYALA ? 1 : 0, T = out[g]; let w = W.get(c0); if (!w) { _c.set(c0 & 0xffffff); W.set(c0, w = [_c.r, _c.g, _c.b]); } const n = g ? 1 : 1 + ((((A[v0 * 3] - 256) * 73 ^ (A[v0 * 3 + 1] - 256) * 151 ^ (A[v0 * 3 + 2] - 256) * 283) & 7) - 3.5) * ac;
      for (let f = 0; f < 6; f++) {
        const a = f >> 1, sg = f & 1 ? -1 : 1, of = o0 + sg * D[a]; if (O[of] || (tanah && f === 3)) continue; const u = (a + 1) % 3, v = (a + 2) % 3, b = T.f * 4; let q = T.f * 12, h = T.f * 16;
        for (let e = 0; e < 4; e++, q += 3, h += 4) {
          const du = DU[e], dv = DV[e], A1 = du ? D[u] : -D[u], B1 = dv ? D[v] : -D[v]; p[0] = x; p[1] = y; p[2] = z; p[a] += sg > 0 ? 1 : 0; p[u] += du; p[v] += dv; T.P[q] = p[0] * s; T.P[q + 1] = p[1] * s; T.P[q + 2] = p[2] * s; T.N[h + a] = sg * 127;
          const s1 = O[of + A1], s2 = O[of + B1], o = s1 && s2 ? 3 : s1 + s2 + O[of + A1 + B1], l = (g ? 1 : 1 - o * .15) * n * 60000; ao[e] = o; T.C[h] = Math.min(65535, w[0] * l); T.C[h + 1] = Math.min(65535, w[1] * l); T.C[h + 2] = Math.min(65535, w[2] * l); T.C[h + 3] = 65535;
        }
        const t = ao[0] + ao[2] > ao[1] + ao[3] ? [1, 2, 3, 1, 3, 0] : [0, 1, 2, 0, 2, 3], r = T.f * 6; for (let e = 0; e < 6; e++) T.I[r + e] = b + t[sg < 0 ? 5 - e : e]; T.f++;
      }
    }
    return out.map(T => { if (!T) return null; const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(T.P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(T.N, 4, true)); g.setAttribute('color', new THREE.BufferAttribute(T.C, 4, true)); g.setIndex(new THREE.BufferAttribute(T.I, 1)); return g; });
  }
}
const TERANG = new THREE.Color().setScalar(65535 / 60000); // warna balok disimpan 16 bit dengan ruang untuk selisih terang antar balok
const VM = bendy(new THREE.MeshLambertMaterial({ vertexColors: true, color: TERANG })), VG = bendy(new THREE.MeshBasicMaterial({ vertexColors: true, color: TERANG }));
const _v = {};
// balok halus untuk tokoh, tanaman, dan benda; HP lemah memakai bentuk biasa supaya tetap lancar
let HALUS = KELAS < 2 && mutu < 2; /* ditetapkan sekali di awal supaya gayanya tidak campur */ const bolehHalus = k => HALUS && !LAMBAT && !/^(pulau|kavling|petak|alascoba|ubin|gunduk)/.test(k) && (terakhir[0] !== 'taman' || /^(kk|monok|gg|topi|pg|tg)/.test(k)); /* Taman isinya paling banyak: di sana hanya tokohnya yang halus */ // tanah pulau tetap balok besar, kalau dipecah jadi ramai garis
// vm(nama, ukuran balok, penggambar): model tersimpan supaya tidak dibuat ulang
function vm(key, s, fn, sh = true) {
  const hl = bolehHalus(key), kv = hl ? key : key + '~', g = _v[kv] || (_v[kv] = (() => { const v = new Vox(); fn(v); return v.geos(s, false, hl && v.m.size < 9000); })()), o = new THREE.Group();
  g.forEach((q, i) => { if (q) { const m = new THREE.Mesh(q, i ? VG : VM); m.castShadow = sh && !i; m.receiveShadow = sh && !i; o.add(m); } }); return o;
}
function voxOwn(v, s, sh = false) { const o = new THREE.Group(); o.userData.lantai = true; v.geos(s, true).forEach((q, i) => { if (q) { q.userData.own = true; const m = new THREE.Mesh(q, i ? VG : VM); m.castShadow = sh && !i; m.receiveShadow = !i; o.add(m); } }); return o; }

const grp = (...c) => { const g = new THREE.Group(); if (c.length) g.add(...c); return g; };
const at = (o, x, y, z, s) => { o.position.set(x, y, z); if (s) o.scale.setScalar(s); return o; };
const rot = (o, x, y = 0, z = 0) => { o.rotation.set(x, y, z); return o; };
function inst(m, list, sh = true) { // list: [x,y,z,scale,rotY]
  const o = new THREE.InstancedMesh(m.geometry, m.material, list.length), d = new THREE.Object3D();
  list.forEach((p, i) => { d.position.set(p[0], p[1], p[2]); d.scale.setScalar(p[3] || 1); d.rotation.set(0, p[4] || 0, 0); d.updateMatrix(); o.setMatrixAt(i, d.matrix); });
  o.castShadow = sh; o.receiveShadow = sh; o.frustumCulled = false; return o;
}
const scatter = (model, list, sh) => { const g = new THREE.Group(); model.children.forEach(m => g.add(inst(m, list, sh))); return g; };

/* ---------- tulisan 3D ---------- */
const LATIN = '700 170px Andika, sans-serif', ARAB = '700 190px "Scheherazade New", serif', JUDUL = '400 120px Bungee, sans-serif';
const _t = {};
function textTex(t, font = LATIN, col = '#17324d', wide = 1, bg) {
  const k = t + font + col + wide + bg; if (_t[k]) return _t[k];
  const c = document.createElement('canvas'); const HD = 1.6, lb = 256 * wide; c.width = Math.round(lb * HD); c.height = Math.round(256 * HD); const x = c.getContext('2d'); x.scale(HD, HD);
  if (bg) { x.fillStyle = bg; x.beginPath(); x.roundRect(8, 48, lb - 16, 160, 80); x.fill(); }
  x.font = font; x.fillStyle = col; x.textAlign = 'center'; x.textBaseline = 'alphabetic';
  const m = x.measureText(t), w = Math.max(m.width, m.actualBoundingBoxLeft + m.actualBoundingBoxRight), h = m.actualBoundingBoxAscent + m.actualBoundingBoxDescent, s = Math.min(1.25, (lb - (bg && wide > 1 ? 70 : 40)) / w, (bg && wide > 1 ? 112 : 214) / h);
  x.translate(lb / 2, 128); x.scale(s, s); x.fillText(t, (m.actualBoundingBoxLeft - m.actualBoundingBoxRight) / 2, (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2);
  const q = new THREE.CanvasTexture(c); q.colorSpace = THREE.SRGBColorSpace; q.anisotropy = 8; return _t[k] = q;
}
const _tm = {};
function textMesh(t, s = 1, font, col, wide = 1, bg) {
  const x = textTex(t, font, col, wide, bg);
  const m = _tm[x.uuid] || (_tm[x.uuid] = bendy(new THREE.MeshBasicMaterial({ map: x, transparent: true, depthWrite: false, fog: false })));
  const o = new THREE.Mesh(geo('p' + wide, () => new THREE.PlaneGeometry(wide, 1)), m); o.scale.setScalar(s); return o;
}

/* ---------- langit & cahaya ---------- */
function sky(top, mid, bot) {
  const m = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { a: { value: new THREE.Color(top) }, b: { value: new THREE.Color(mid) }, c: { value: new THREE.Color(bot) } },
    vertexShader: 'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: 'uniform vec3 a,b,c;varying vec3 p;void main(){float y=normalize(p).y;vec3 k=y>0.?mix(b,a,pow(min(1.,y*1.7),.75)):mix(b,c,min(1.,-y*3.));gl_FragColor=vec4(k,1.);\n#include <colorspace_fragment>\n}'
  });
  const o = new THREE.Mesh(new THREE.SphereGeometry(180, 24, 16), m); o.renderOrder = 9; o.frustumCulled = false; return o;
}
function sun(sc, col, i, x, y, z, span, hs, hg, hi) {
  const l = new THREE.DirectionalLight(col, i); l.position.set(x, y, z); l.castShadow = true;
  const up = LOW || KELAS > 1 ? 512 : 1024; l.shadow.mapSize.set(up, up); const c = l.shadow.camera; c.left = c.bottom = -span; c.right = c.top = span; c.near = 1; c.far = 80; l.shadow.bias = -.0008; l.shadow.normalBias = .04;
  sc.add(l, l.target, new THREE.HemisphereLight(hs, hg, hi)); return l;
}

// kartu grafis bisa direbut aplikasi lain; muat ulang saat kembali, progres sudah tersimpan
canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); tulis(); galat('Gambarnya berhenti sebentar. Muat ulang, ya!'); });
canvas.addEventListener('webglcontextrestored', () => location.reload());

/* ---------- tween & jam ---------- */
const E = { lin: t => t, out: t => 1 - (1 - t) ** 3, io: t => t < .5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2, back: t => 1 + 1.45 * (t - 1) ** 3 + .45 * (t - 1) ** 2, /* hampir tanpa mantul, supaya tidak terlihat berkedut */ bounce: t => { const n = 7.56, d = 2.75; return t < 1 / d ? n * t * t : t < 2 / d ? n * (t -= 1.5 / d) * t + .75 : t < 2.5 / d ? n * (t -= 2.25 / d) * t + .9375 : n * (t -= 2.625 / d) * t + .984; } };
let tw = [];
const tween = (d, fn, e = E.out, delay = 0) => new Promise(r => tw.push({ t: -delay, d, fn, e, r, g: G }));
const wait = d => tween(d, () => { });
const popIn = (o, s = 1, delay = 0, d = .45) => { o.scale.setScalar(.001); return tween(d, k => o.scale.setScalar(Math.max(.001, s * k)), E.back, delay); };
function stepTweens(dt) {
  for (let i = tw.length - 1; i >= 0; i--) { const a = tw[i]; if (a.g && a.g !== G) { tw.splice(i, 1); continue; } a.t += dt; if (a.t < 0) continue; const k = Math.min(1, a.t / a.d); a.fn(a.e(k)); if (k >= 1) { tw.splice(i, 1); a.r(); } }
}

/* ---------- partikel bintang ---------- */
const FX = { list: [], m: null, burst(p, n = 14, col = 0xffd23f, pow = 4, s = .16) { // semua serpihan digambar sekaligus
  if (!G) return; n = Math.ceil(n * (n < 15 ? .45 : .7)); pow *= .85; // sentuhan biasa cukup beberapa serpihan, yang ramai hanya untuk perayaan
  for (let i = 0; i < n; i++) { const a = rnd(6.28), u = rnd(-.2, 1), k = s * rnd(.6, 1.3); this.list.push({ p: V(p.x, p.y, p.z), v: V(Math.cos(a) * pow * rnd(.4, 1), (u + .5) * pow, Math.sin(a) * pow * rnd(.4, 1)), l: rnd(.6, 1.1), s: k, r: rnd(6), c: Array.isArray(col) ? pick(col) : col }); }
  if (this.list.length > 160) this.list.splice(0, this.list.length - 160);
}, siap() { const m = this.m = new THREE.InstancedMesh(geo('fx', () => new THREE.BoxGeometry(1, 1, 1)), FXM, 160); m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); m.setColorAt(0, _c.set(0xffffff)); m.frustumCulled = false; m.count = 0; m.raycast = () => { }; G.scene.add(m); return m; },
step(dt) {
  const L = this.list, m = this.m || this.siap(), d = this.d || (this.d = new THREE.Object3D()); let n = 0;
  for (const o of L) { o.l -= dt; if (o.l <= 0) continue; o.v.y -= 9 * dt; o.p.addScaledVector(o.v, dt); o.r += 6 * dt; d.position.copy(o.p); d.rotation.set(o.r, o.r * 1.3, 0); d.scale.setScalar(o.s * Math.min(1, o.l * 2.2)); d.updateMatrix(); m.setMatrixAt(n, d.matrix); m.setColorAt(n, _c.set(o.c)); L[n++] = o; }
  L.length = n; if (m.count || n) { m.count = n; m.instanceMatrix.needsUpdate = true; m.instanceColor.needsUpdate = true; } m.visible = n > 0;
} };
const FXM = bendy(new THREE.MeshBasicMaterial());
const WARNA = [0xffd23f, 0xff6f59, 0x2ec4b6, 0x5aa9ff, 0xff9ac1];

/* ---------- suara ---------- */
const getar = p => { if (S.suara && navigator.vibrate) try { navigator.vibrate(p); } catch (e) { } };
const PENTA = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24];
const A = {
  ctx: null, buf: null, cur: null, id: 0, lagu: {},
  async init() {
    if (this.ctx) { this.ctx.resume(); return; }
    this.mode('playback');
    try {
      const c = this.ctx = new (window.AudioContext || webkitAudioContext)(); c.resume(); const k = c.createDynamicsCompressor(); k.threshold.value = -14; k.ratio.value = 3; k.attack.value = .004; k.release.value = .18; k.connect(c.destination);
      const bus = v => { const g = c.createGain(); g.gain.value = v; g.connect(k); return g; }; this.sfx = bus(.75); this.vo = bus(1.25); this.mus = bus(S.musik ? .3 : 0);
      this.data = this.data || muatSuara(); this.buf = []; const OC = window.OfflineAudioContext || window.webkitOfflineAudioContext; let hemat = c; try { hemat = new OC(1, 1, 24000); } catch (e) { } // rekaman suara cukup 24 kHz: memori separuhnya
      const buka = (b, x) => new Promise((ya, tidak) => { const q = x.decodeAudioData(b, ya, tidak); if (q && q.catch) q.catch(() => { }); });
      // efek suara dibongkar utuh; rekaman ucapan disimpan padat, lalu dibongkar per ucapan saat dipakai (klip). Membongkar 13 menit rekaman sekaligus membuat tablet lama macet di awal
      this.bongkar = b => buka(b, hemat); const isi = (i, p) => p.then(b => b && i === 2 ? buka(b, c) : b).then(b => { this.buf[i] = b; }).catch(() => { }), sela = ms => new Promise(r => setTimeout(r, ms)); this.siap = []; this.siap[0] = isi(0, this.data[0]()); this.siap[2] = isi(2, this.data[2]()); this.ready = Promise.all([this.siap[0], this.siap[2]]);
      this.siap[1] = isi(1, this.ready.then(() => sela(2500)).then(this.data[1])); this.siap[3] = isi(3, this.siap[1].then(() => sela(2500)).then(this.data[3])); this.ready.then(() => { if (this.song) this.music(this.song); });
    } catch (e) { this.ctx = null; }
  },
  // satu ucapan -> {b, t0}: potongan mp3 (satu bingkai = 576 contoh, panjang bitanya ikut mutu rekaman) dibongkar sendiri. t0 = letak awal ucapannya di potongan itu
  klips: new Map(), klip(n) {
    const i = SUARA_A[n] ? 0 : SUARA_B[n] ? 1 : SUARA_C[n] ? 3 : -1; if (i < 0 || !this.siap) return Promise.resolve(null); const m = this.klips; if (m.has(n)) { const q = m.get(n); m.delete(n); m.set(n, q); return q; }
    const s = [SUARA_A, SUARA_B, null, SUARA_C][i][n], p = (async () => {
      if (!this.buf[i]) { if (!this.cepat) this.cepat = {}; await (this.cepat[i] = this.cepat[i] || this.data[i]().then(b => { if (b && !this.buf[i]) this.buf[i] = b; })); } const B = this.buf[i]; if (!B) return null;
      const u = new Uint8Array(B); let o = B.awalMp3; if (o === undefined) { o = u[0] === 73 && u[1] === 68 ? 10 + (u[6] << 21 | u[7] << 14 | u[8] << 7 | u[9]) : 0; while (o < u.length - 4 && !(u[o] === 255 && (u[o + 1] & 224) === 224)) o++; const t = String.fromCharCode(...u.subarray(o, o + 60)); B.bk = 3 * [0, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144, 160][u[o + 2] >> 4]; if (/Xing|Info/.test(t)) o += B.bk; B.awalMp3 = o; }
      const a = Math.max(0, Math.floor((s[0] * 24000 + 1105) / 576) - 4), z = Math.ceil(((s[0] + s[1] + .08) * 24000 + 1105) / 576) + 3, b = await this.bongkar(B.slice(o + a * B.bk, Math.min(B.byteLength, o + z * B.bk))); return { b, t0: s[0] - (a * 576 - 1105) / 24000, d: s[1] };
    })().catch(() => null); m.set(n, p); p.then(q => { if (!q) m.delete(n); }); if (m.size > 90) m.delete(m.keys().next().value); return p;
  },
  // iPhone: suara tetap keluar walau tombol senyap aktif; saat merekam, mikrofon perlu mode lain
  mode(m) { try { if (navigator.audioSession) navigator.audioSession.type = m; } catch (e) { } },
  bangun() { if (this.ctx && this.ctx.state !== 'running' && !document.hidden) this.ctx.resume().catch(() => { }); },
  // efek suara: r = tinggi nada, v = keras, d = tunda. Nada sedikit diacak supaya tidak terdengar seperti mesin
  s(n, { r = 1, v = 1, d = 0, acak = .04 } = {}) {
    if (!this.buf || !this.buf[2] || !S.suara || !SFX[n]) return; const c = this.ctx, b = c.createBufferSource(), g = c.createGain(), t = c.currentTime + d; b.buffer = this.buf[2]; b.playbackRate.value = r * (1 + (Math.random() - .5) * 2 * acak); g.gain.value = v; b.connect(g); g.connect(this.sfx); b.start(t, SFX[n][0], SFX[n][1]);
  },
  nada(n, st, v = 1, d = 0) { this.s(n, { r: 2 ** (st / 12), v, d, acak: 0 }); },
  // ucapkan beberapa potongan berurutan; panggilan baru memotong yang lama
  async say(...k) {
    const me = ++this.id; if (this.cur) { try { this.cur.stop(); } catch (e) { } this.cur = null; }
    if (this.ready) await this.ready; if (!this.buf || !S.suara) { await wait(.5 * k.length); return; }
    for (const n of k) {
      if (me !== this.id) return; if (typeof n === 'number') { await new Promise(r => setTimeout(r, n * 1000)); continue; }
      const q = await this.klip(n); if (me !== this.id) return; if (!q) continue; const b = this.ctx.createBufferSource(); b.buffer = q.b; b.connect(this.vo); this.cur = b; const lagi = k[k.indexOf(n) + 1]; if (typeof lagi === 'string') this.klip(lagi);
      this.redup(.1, .08); b.start(0, Math.max(0, q.t0 - .01), q.d + .06); await new Promise(r => setTimeout(r, q.d * 1000 + 50)); this.redup(.3, .5);
    } if (me === this.id) this.cur = null;
  },
  bisu: false, redup(v, t) { if (S.musik && !this.bisu) this.mus.gain.setTargetAtTime(v, this.ctx.currentTime, t); },
  // suara Mono: ocehan pendek dengan nada khas tiap Mono, tidak memotong suara Oyen
  latar(n, v, r = 1) { if (!this.buf || !S.suara) return; this.klip(n).then(q => { if (!q || !S.suara) return; const b = this.ctx.createBufferSource(), g = this.ctx.createGain(); b.buffer = q.b; b.playbackRate.value = r; g.gain.value = v; b.connect(g); g.connect(this.vo); b.start(0, Math.max(0, q.t0), q.d); }); },
  oceh(id, m) { const h = typeof id === 'number' ? id : [...String(id)].reduce((a, c) => a * 31 + c.charCodeAt(0) & 255, 7); this.latar('k_' + (m === undefined ? Math.floor(rnd(10)) : m), .8, .86 + (h * 7 % 11) / 11 * .5 + rnd(-.03, .03)); },
  coin(n = 0) { this.nada('koin', PENTA[n % 11] - 5, .6); }, ok() { this.s('benar', { acak: 0 }); getar(12); }, no() { this.s('salah', { acak: 0, v: .8 }); getar(18); },
  hop() { this.s('lompat', { v: .7 }); }, land() { this.s('mendarat', { v: .8 }); }, tap() { this.s('ketuk'); }, whoosh() { this.s('desir'); }, tut() { this.s('tut', { acak: 0 }); }, chug() { this.s('chug', { acak: .12 }); }, win() { this.s('menang', { acak: 0 }); this.sorak(.5); getar([15, 40, 25]); },
  sorak(d = 0) { setTimeout(() => this.latar('k_sorak', .5), d * 1000); },
  langkah() { this.s('langkah' + Math.floor(rnd(4)), { acak: .12 }); },
  // lagu berputar mulus; berganti dengan pudar silang
  song: null,
  async music(kind) {
    this.song = kind; const T = () => this.ctx.currentTime; if (this.main) { const m = this.main; this.main = null; m.g.gain.setTargetAtTime(0, T(), .25); setTimeout(() => { try { m.b.stop(); } catch (e) { } }, 1500); } if (!this.ctx || !kind || !MUSIK[kind]) return;
    try { const buf = await (this.lagu[kind] = this.lagu[kind] || fetch('audio/m_' + kind + '.mp3').then(r => r.arrayBuffer()).then(b => new Promise((ya, tidak) => { const q = this.ctx.decodeAudioData(b, ya, tidak); if (q && q.catch) q.catch(() => { }); }))); if (this.song !== kind || this.main) return; const b = this.ctx.createBufferSource(), g = this.ctx.createGain(); b.buffer = buf; b.loop = true; b.loopStart = .1; b.loopEnd = .1 + MUSIK[kind]; g.gain.value = 0; g.gain.setTargetAtTime(1, T(), .3); b.connect(g); g.connect(this.mus); b.start(0, .1); this.main = { b, g }; for (const k in this.lagu) if (k !== kind && k !== 'peta') delete this.lagu[k]; } catch (e) { delete this.lagu[kind]; }
  },
  tick() { if (this.ctx) { const m = document.hidden || !S.musik; if (m !== this.sepi) { this.sepi = m; this.mus.gain.setTargetAtTime(m ? 0 : .3, this.ctx.currentTime, .1); } } }
};
// dimuat bertahap: ucapan dasar dan efek dulu, kata dan cerita menyusul saat anak sudah main
const muatSuara = () => ['suara-a', 'suara-b', 'sfx', 'suara-c'].map(f => { let p; return () => p || (p = fetch('audio/' + f + '.mp3').then(r => r.ok ? r.arrayBuffer() : null).catch(() => null).then(b => { if (!b) p = null; return b; })); });
try { A.data = muatSuara(); A.data[0](); A.data[2](); } catch (e) { }
/* ---------- guncangan kamera ---------- */
const pakaiTenang = () => document.body.classList.toggle('tenang', !!S.tenang);
let gempa = 0; const tenang = () => !!S.tenang || KURANGI.matches, KURANGI = matchMedia('(prefers-reduced-motion:reduce)'), guncang = (v = .25) => { if (!tenang()) gempa = Math.max(gempa, v * .25); getar(Math.round(v * 40)); };
const puji = () => 'u_p' + Math.floor(rnd(5)), ups = () => 'u_o' + Math.floor(rnd(3));

/* ---------- pindah adegan ---------- */
let busy = false, paused = false;
let teksLama = null; const contohTeks = () => { const o = mesh(geo('p1', () => new THREE.PlaneGeometry(1, 1)), bendy(new THREE.MeshBasicMaterial({ map: textTex('a'), transparent: true, depthWrite: false, fog: false })), 0, -50, 0, false), l = teksLama; teksLama = o.material; if (l) setTimeout(() => l.dispose(), 3000); return o; }; // bahan baru tiap adegan, karena jumlah lampunya berbeda
// contoh tiap jenis bahan: tembus pandang, menyala, dan tulisan. Merakitnya bisa membekukan layar sampai satu detik di Windows, jadi dilakukan di balik tirai
const bahanUmum = () => [kotak(.1, .1, .1, M(0xffffff, { transparent: true, opacity: .5 }), 0, -50, 0), kotak(.1, .1, .1, M(0xffffff), 0, -50, 0), kotak(.1, .1, .1, KACA, 0, -50, 0), vm('contohnyala', .1, v => v.box(0, 0, 0, 1, 1, 1, 0xffffff + NYALA)), contohTeks()], KACA = new THREE.MeshBasicMaterial({ color: 0x9fe8ff, transparent: true, opacity: .55 });
const VERSI = '1.5'; // nomor yang terlihat pemain; samakan dengan versionName di android/app/build.gradle
const SC = {}; // diisi peta, baca, nulis, ngaji, ucap, tanding, telur, taman, studio
// acak urutan suku kata sampai deretannya tidak terbaca sebagai kata kasar
const acakAman = (a, t = s => s) => { let o = a; for (let i = 0; i < 40; i++) { o = shuffle(a); if (!KataLarang.cek(o.map(t).join(''))) break; } return o; };
let terakhir = ['peta']; // adegan yang sedang dimainkan, dipakai tombol Ulangi dari awal
const buangAdegan = sc => sc.traverse(o => { if (o.isDirectionalLight) o.dispose(); /* peta bayangan 1024x1024: dulu menumpuk tiap pindah layar */ if (o.geometry && o.geometry.type === 'SphereGeometry') o.geometry.dispose(); if (o.geometry && o.geometry.userData.own) o.geometry.dispose(); if (o.isInstancedMesh) o.dispose(); }), buangTR = () => { const t = TRS; TRS = null; if (t) buangAdegan(t.scene); }, jedaL = d => new Promise(r => setTimeout(r, d));
// menjalankan satu layar pindah sampai layarnya tertutup penuh, lalu adegan baru dirakit di balik tutupnya
async function lintasi(t) {
  const w = $('#wipe'); $('#modal').hidden = true; document.body.classList.add('pindah'); TRS = t; t.umur = 0; t.update(0, 0); size(); $('#nmD').innerHTML = t.nama || ''; if (t.warna) w.style.setProperty('--pc', '#' + t.warna.toString(16).padStart(6, '0'));
  const tutup = t.tutup === 'portal' ? .1 : .3; await new Promise(r => { const b = performance.now() + t.lama * 1000 + 2500; const cek = () => t.umur >= t.lama - tutup || performance.now() > b ? r() : setTimeout(cek, 16); cek(); }); /* kalau layar mati di tengah jalan, tetap lanjut */
  w.className = 'on ' + t.tutup; await jedaL(tutup * 1000 + 50); $('#nmD').innerHTML = '';
}
async function go(name, arg) {
  if (busy) return; if (!SC[name] || (waktuHabis() && document.body.classList.contains('main') && !['peta', 'tumbuh', 'telur'].includes(name))) { name = 'peta'; arg = undefined; } /* waktu main habis: hanya bisa ke peta */ const asal = terakhir; terakhir = [name, arg]; busy = true; const w = $('#wipe'); A.whoosh();
  if (G && !manual && !LAMBAT && !tenang() && !document.hidden && document.body.classList.contains('main')) await lintasi(pilihLintas(asal, terakhir)); else { w.className = 'on awan'; await new Promise(r => setTimeout(r, G ? 430 : 30)); }
  const old = G; A.id++; if (TRS && TRS.jenis !== 'pembuka') buangTR(); FX.list = []; FX.m = null; if (old) { buangAdegan(old.scene); old.exit && old.exit(); }
  bend.value = 0; $('#hud').innerHTML = ''; $('#modal').hidden = true; paused = false; document.body.dataset.s = name;
  G = null; const g = SC[name](arg); g.name = name; if (MAINAN[name]) { S.coba = { ...(S.coba || {}), [name]: 1 }; save(); } G = g; size(); { // benda yang muncul di tengah main dan serpihan bintang dirakit di kartu grafis sekarang, selagi layar tertutup
    const p = grp(...(g.panas ? g.panas() : []), ...bahanUmum()); p.traverse(o => { o.frustumCulled = false; }); g.scene.add(p); FX.burst(V(0, 0, 0), 2, WARNA); FX.step(.001); R.shadowMap.needsUpdate = true; R.render(g.scene, g.cam); p.removeFromParent(); FX.list = []; FX.step(0); }
  G.start && G.start(); R.shadowMap.needsUpdate = true; R.render(G.scene, G.cam);
  await new Promise(r => setTimeout(r, 60)); document.body.classList.remove('pindah'); const lp = w.className = w.className.replace('on', 'lepas'); busy = false; setTimeout(() => { if (w.className === lp) w.className = ''; }, 520);
}
// masukan sentuh: posisi layar -> adegan
const ray = new THREE.Raycaster(), nd = new THREE.Vector2();
const cast = (x, y) => { nd.set(x / W * 2 - 1, 1 - y / H * 2); ray.setFromCamera(nd, G.cam); return ray; };
const PT = { on: false, gerak: 0, cubit: 0 }, JARI = new Map(); // jari yang sedang menempel di dunia 3D
const sudutJari = () => { const [a, b] = [...JARI.values()]; return Math.atan2(b[1] - a[1], b[0] - a[0]); }, renggang = () => { const [a, b] = [...JARI.values()]; return Math.max(20, Math.hypot(a[0] - b[0], a[1] - b[1])); };
canvas.addEventListener('pointerdown', e => {
  if (!G || busy || paused) return; if (e.isPrimary) JARI.clear(); JARI.set(e.pointerId, [e.clientX, e.clientY]); try { canvas.setPointerCapture(e.pointerId); } catch (_) { }
  if (G.cubit && JARI.size === 2) { if (PT.on) { PT.on = false; G.batal && G.batal(); } PT.cubit = renggang(); PT.sudut = sudutJari(); G.cubit(1, true); return; } if (PT.cubit) return;
  if (PT.on && performance.now() - PT.gerak < 250) return; // jari pertama sedang menarik sesuatu. Kalau cuma menempel (jempol yang memegang HP), jari baru yang dipakai
  PT.on = true; PT.x = e.clientX; PT.y = e.clientY; PT.id = e.pointerId; PT.gerak = 0; G.down && G.down(e.clientX, e.clientY);
});
canvas.addEventListener('pointermove', e => {
  if (JARI.has(e.pointerId)) JARI.set(e.pointerId, [e.clientX, e.clientY]); if (PT.cubit) { if (JARI.size > 1 && G && G.cubit) { let p = sudutJari() - PT.sudut; if (p > Math.PI) p -= 6.2832; else if (p < -Math.PI) p += 6.2832; G.cubit(renggang() / PT.cubit, false, p); } return; }
  if (!PT.on || e.pointerId !== PT.id || !G) return; if (Math.hypot(e.clientX - PT.x, e.clientY - PT.y) > 8) PT.gerak = performance.now(); (e.getCoalescedEvents ? e.getCoalescedEvents() : [e]).concat(e).forEach(q => G.move && G.move(q.clientX, q.clientY));
});
const up = e => { JARI.delete(e.pointerId); if (PT.cubit) { if (!JARI.size) PT.cubit = 0; return; } if (!PT.on || e.pointerId !== PT.id) return; PT.on = false; G && G.up && G.up(e.clientX, e.clientY, e.clientX - PT.x, e.clientY - PT.y); };
canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up); addEventListener('blur', () => { PT.on = false; PT.cubit = 0; JARI.clear(); });
canvas.addEventListener('wheel', e => { e.preventDefault(); if (G && G.gulir && !busy && !paused) G.gulir(e.deltaY); }, { passive: false });
/* Zoom halaman. Chrome Android punya setelan "paksa zoom" dan Safari iPhone mengabaikan larangan zoom, jadi ketukan bisa membuat
   seluruh layar membesar-mengecil (terekam di HP asli: 5 persen tiap ketukan, bukan cuma ketukan cepat). Semua sentuhan ditahan sejak menempel,
   kecuali di kolom isian dan daftar yang bisa digulir; tombolnya ditekan sendiri lewat click(). */
(() => {
  const L = new Map(), bebas = t => !!(t.closest && t.closest('input,textarea')), o = { passive: false, capture: true }; let tk = null; const lepas = () => { if (tk) tk.classList.remove('tekan'); tk = null; };
  const gulir = t => { for (let e = t; e && e !== document.body && e.nodeType === 1; e = e.parentElement) if (e.scrollHeight > e.clientHeight + 1 || e.scrollWidth > e.clientWidth + 1) { const s = getComputedStyle(e); if (/auto|scroll/.test(s.overflowY + s.overflowX)) return true; } return false; };
  document.addEventListener('touchstart', e => { const tahan = e.cancelable && !bebas(e.target) && (e.touches.length > 1 || e.target === canvas || !gulir(e.target)); lepas(); tk = e.touches.length === 1 && e.target.closest ? e.target.closest('button') : null; if (tk) tk.classList.add('tekan'); if (!bebas(e.target) && document.activeElement && bebas(document.activeElement)) document.activeElement.blur(); if (tahan) e.preventDefault(); if (e.touches.length === e.changedTouches.length) L.clear(); for (const q of e.changedTouches) L.set(q.identifier, [q.clientX, q.clientY, tahan]); }, o);
  document.addEventListener('touchmove', e => { if (e.cancelable && e.touches.length > 1) e.preventDefault(); }, o);
  document.addEventListener('touchend', e => { for (const q of e.changedTouches) {
    const s = L.get(q.identifier); lepas(); L.delete(q.identifier); if (!s || Math.hypot(q.clientX - s[0], q.clientY - s[1]) > 16) continue;
    if (bebas(q.target) || q.target === canvas || !e.cancelable) continue;
    e.preventDefault(); const b = q.target.closest && q.target.closest('button,a,label') || q.target; if (b.isConnected && b.click) b.click();
  } }, o);
})();
addEventListener('keydown', e => { if (G && !TRS && !busy && !paused && G.key) G.key(e.key); });

/* ---------- putaran utama ---------- */
let last = 0, T = 0, manual = false;
function step(dt) { if (!G || paused) return; T += dt; stepTweens(dt); G.update(dt, T); gerakLangit(G.scene, T); FX.step(dt); if (gempa > .005) { G.cam.position.x += Math.sin(T * 71) * gempa * .5; G.cam.position.y += Math.sin(T * 93) * gempa * .4; gempa *= Math.exp(-7 * dt); } }
let ke = 0, hal = 1 / 60, jeda = false, ukur = { n: 0, t: 0, dulu: 0, kunci: false, lewat: 0 };
function gambar() { const b = MUTU[mutu][1]; if (++ke % b === 0) R.shadowMap.needsUpdate = true; R.render(G.scene, G.cam); }
function frame(ms) {
  requestAnimationFrame(frame); if (TRS) { if (TRS.diam) { last = ms; A.tick(); return; } const rw = (ms - last) / 1000, d = Math.min(.05, Math.max(0, rw)); last = ms; A.tick(); TRS.umur = (TRS.umur || 0) + d; TRS.update(d, TRS.lama ? Math.min(1, TRS.umur / TRS.lama) : TRS.umur); gerakLangit(TRS.scene, TRS.umur); if (++ke % MUTU[mutu][1] === 0) R.shadowMap.needsUpdate = true; R.render(TRS.scene, TRS.cam); if (TRS.jenis === 'pembuka') ringankan(rw); return; }
  if (manual) return; const raw = (ms - last) / 1000; last = ms; A.tick(); if (!G) return;
  if (paused) { if (!jeda) { jeda = true; gambar(); } return; } jeda = false; // papan terbuka: dunia diam, HP istirahat
  // langkah waktu dihaluskan supaya gerak tetap rata walau satu-dua frame telat
  hal = raw > .1 ? 1 / 60 : hal + (Math.min(.05, raw) - hal) * .35; step(hal); if (!G) return; gambar(); pantau(raw); if (document.body.classList.contains('main')) catatWaktu(Math.min(raw, 1));
}
let dtk = 0; function catatWaktu(d) { if ((dtk += d) < 5) return; const h = hariIni(); if (S.main.h !== h) { S.main = { h, dtk: 0 }; S.bonus = 0; } S.main.dtk += dtk; dtk = 0; save(); if (['taman', 'coba', 'lapangan'].includes(terakhir[0]) && waktuHabis() && !busy) { UI.toast('Waktu mainnya habis'); go('peta'); } }
const waktuHabis = () => S.batas > 0 && S.main.h === hariIni() && S.main.dtk >= (S.batas + (S.bonus || 0)) * 60;
function pantau(raw) { // nilai tengah tiap 90 frame, jadi tersendat sesaat tidak dianggap HP lemot
  if (LOW || ukur.kunci) return; if (raw > .25 || busy) { ukur.d = []; ukur.lewat = 40; return; } if (ukur.lewat > 0) { ukur.lewat--; return; }
  const d = ukur.d || (ukur.d = []); d.push(raw); if (d.length < 90) return; const r = d.sort((a, b) => a - b)[45]; ukur.d = [];
  const pasang = m => { mutu = m; pasangMutu(); size(); ukur.lewat = 40; };
  if (ukur.dulu) { const tolong = r < ukur.dulu * .9; if (tolong) { ingatHD(mutu); ukur.dulu = 0; } else { ukur.kunci = true; return pasang(ukur.asal); } } // tidak menolong (layar memang 30 fps atau mode hemat baterai): kembalikan yang tajam
  if (r > 1 / 45 && mutu < MUTU.length - 1) { const asal = mutu; let m = mutu + 1; while (m < MUTU.length && resolusi(m) >= DPR * .93) m++; if (m >= MUTU.length) { ukur.kunci = true; return; } ukur.dulu = r; ukur.asal = asal; pasang(m); }
}
// gambar kecil dari model 3D, untuk kartu di layar
const _th = {};
function thumb(k, model, besar = 448) {
  if (_th[k]) return _th[k]; const s = new THREE.Scene(), c = new THREE.PerspectiveCamera(30, 1, .1, 50), o = model(); const b = new THREE.Box3().setFromObject(o), m = b.getCenter(V(0, 0, 0)), r = b.getSize(V(0, 0, 0)).length() / 2;
  s.add(o, new THREE.HemisphereLight(0xffffff, 0xcfe3ff, 2)); const l = new THREE.DirectionalLight(0xffffff, 2.2); l.position.set(3, 6, 5); s.add(l); c.position.copy(m).add(V(.9, .75, 1.7).normalize().multiplyScalar(r * 4.1)); c.lookAt(m);
  // digambar di pojok kanvas yang sama tanpa mengubah ukurannya, supaya layar tidak berkedip atau kosong
  const bb = bend.value, TJ = besar, P = Math.min(TJ, canvas.width, canvas.height), q = P / DPR; bend.value = 0; R.setViewport(0, 0, q, q); R.setScissor(0, 0, q, q); R.setScissorTest(true); R.setClearColor(0, 0); R.clear(); R.render(s, c); const cv = document.createElement('canvas'); cv.width = cv.height = P; cv.getContext('2d').drawImage(canvas, 0, canvas.height - P, P, P, 0, 0, P, P);
  bend.value = bb; R.setScissorTest(false); R.setViewport(0, 0, W, H); if (G) R.render(G.scene, G.cam); return _th[k] = cv.toDataURL();
}

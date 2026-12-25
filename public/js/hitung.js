// Kebun Hitung: kasih makan Mono sebanyak yang dia minta, hitung buahnya, lalu tambah, kurang, dan kali.
// Semua angka punya buahnya: anak boleh mengetuk buah untuk menghitung sebelum menjawab.
const ucapAngka = n => n <= 20 ? ['c_a' + n] : ['c_a' + Math.floor(n / 10) * 10, ...(n % 10 ? ['c_a' + n % 10] : [])];
function soalHitung(L) {
  const c = L.cw, m = c < 1 ? 5 : c < 3 ? 10 : 20, POLA_ = c < 1 ? ['suap', 'berapa', 'suap', 'berapa', 'suap'] : c < 3 ? ['suap', 'berapa', 'tambah', 'suap', 'tambah'] : c < 7 ? ['berapa', 'tambah', 'kurang', 'tambah', 'kurang'] : ['tambah', 'kurang', 'kali', 'tambah', 'kali'], acak = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), sudah = new Set(), o = [];
  for (const j of POLA_.slice(0, L.ronde || 5)) for (let k = 0; k < 40; k++) {
    let q; if (j === 'suap') { const n = acak(c < 1 ? 2 : 3, Math.min(m, c < 1 ? 5 : 8)); q = { j, n, a: n, b: 0, t: String(n) }; } if (j === 'berapa') { const n = acak(c < 1 ? 1 : 4, m); q = { j, n, a: n, b: 0, t: '?' }; }
    if (j === 'tambah') { const n = acak(3, m), b = acak(1, Math.min(n - 1, 10)); q = { j, n, a: n - b, b, t: `${n - b} + ${b}` }; } if (j === 'kurang') { const a = acak(3, m), b = acak(1, Math.min(a - 1, 10)); q = { j, n: a - b, a, b, t: `${a} − ${b}` }; } if (j === 'kali') { const a = acak(2, 5), b = acak(2, 4); q = { j, n: a * b, a, b, t: `${a} × ${b}` }; }
    if (sudah.has(j + q.t + q.n) && k < 39) continue; sudah.add(j + q.t + q.n); q.kunci = 'hitung ' + (j === 'suap' || j === 'berapa' ? 'sampai ' + (q.n <= 5 ? 5 : q.n <= 10 ? 10 : 20) : q.t); const p = new Set([q.n]); while (p.size < 3) { const v = q.n + pick([-3, -2, -1, 1, 2, 3]); if (v >= 0) p.add(v); } q.op = shuffle([...p]); o.push(q); break;
  } return o;
}
SC.hitung = arg => {
  const L = typeof arg === 'number' ? level(arg) : { ...level(S.maju), n: 'hitung', tipe: 'hitung', monok: -1, ...(arg || {}) }, b = BIO[L.bio], sc = new THREE.Scene(), cam = mkCam(32, 42); langitDunia(sc, b, 30, 80);
  const v = new Vox(); for (let x = -16; x < 16; x++) for (let z = -18; z < 14; z++) { const X = (x + .5) / 2, Z = (z + .5) / 2, e = (X / 7.4) ** 2 + ((Z + .8) / 7.4) ** 2 + Math.sin(z * .8 + x) * .04; for (let y = 0; y > -8; y--) if (e < 1 - Math.max(0, -y - 1) * .1) v.set(x, y - 1, z, y ? b.tanah[(x * 3 + y + z) & 1] : b.top[(x + z) & 1]); } sc.add(voxOwn(v, .5));
  const tikar = new Vox(); for (let x = -13; x < 13; x++) for (let z = -10; z < 10; z++) tikar.set(x, 0, z, Math.abs(x + .5) > 12 || Math.abs(z + .5) > 9 ? 0xffffff : (x >> 2) + (z >> 2) & 1 ? 0xff8f7e : 0xffb3a6); const tk = voxOwn(tikar, .2); tk.position.set(0, 0, 2.5); sc.add(tk);
  for (const [x, z, i, s] of [[-5.6, -3.4, 0, 1.15], [5.7, -3.6, 1, 1.2], [-6, .4, 3, .9], [6.1, .2, 0, .95], [-2.8, -5.8, 1, 1.1], [3, -6, 0, 1.1]]) sc.add(at(hiasan(b, i), x, 0, z, s)); for (let i = 0; i < 7; i++) { const a = awan(b.gelap ? 0x5a4d94 : 0xffffff); at(a, rnd(-18, 18), rnd(5, 10), rnd(-34, -18), rnd(.8, 1.5)); sc.add(a); }
  const id = L.tamu !== undefined ? L.tamu : S.teman !== null ? S.teman : S.monok.length ? pick(S.monok) : 0, B = Monok(id, 1.55); B.g.position.set(.3, 0, -1.9); sc.add(B.g); const K = Oyen(); at(K.g, -2.7, 0, -1.2, .82); K.g.rotation.y = .5; sc.add(K.g);
  const Q = soalHitung(L); let i = 0, q = null, buah = [], siap = false, sibuk = false, makan = 0, hit = 0, first = true, bersih = 0, dapat = 0, hint = 0, sesi = 0; const mulutB = V(.3, 1, -1.1);
  // susunan sepuluh: lima per baris, supaya jumlahnya gampang dilihat
  const letak = (k, n) => { const br = Math.ceil(n / 5), r = Math.floor(k / 5), isi = Math.min(5, n - r * 5); return V((k % 5 - (n <= 5 ? (isi - 1) / 2 : 2)) * .98, .24, 2.5 + (r - (br - 1) / 2) * .92); };
  const taruh = (jenis, p, tunda) => { const g = grp(buahV(jenis)); g.position.set(p.x, 6, p.z); sc.add(g); const o = { g, p, jenis, dihitung: false, ada: true }; buah.push(o); tween(.5, e => { g.position.y = lerp(6, p.y, e); }, E.bounce, tunda).then(() => { if (o.ada) A.s('pop', { r: .9 + Math.random() * .3, v: .5 }); }); return o; };
  const suruh = () => { const u = { suap: ['u_mau', ...ucapAngka(q.n), 'c_buah'], berapa: ['u_berapa'], tambah: [...ucapAngka(q.a), 'c_tambah', ...ucapAngka(q.b), .15, 'u_jumlah'], kurang: [...ucapAngka(q.a), 'c_kurangi', ...ucapAngka(q.b), .15, 'u_sisa'], kali: [...ucapAngka(q.a), 'c_kali', ...ucapAngka(q.b), .15, 'u_jumlah'] }[q.j]; A.say(...u); };
  const suapkan = async o => { o.ada = false; const a = o.g.position.clone(); A.whoosh(); await tween(.38, e => { o.g.position.lerpVectors(a, mulutB, e); o.g.position.y += Math.sin(e * Math.PI) * 1.5; o.g.scale.setScalar(1 - e * .35); }, E.lin); o.g.removeFromParent(); A.s('kunyah'); tween(.3, e => { B.b.scale.y = 1 - Math.sin(e * 3.14) * .06; }); };
  async function ronde() {
    if (i >= Q.length) return tamat(); q = Q[i]; first = true; makan = hit = 0; hint = 0; siap = sibuk = false; sesi++; buah.forEach(o => o.g.removeFromParent()); buah = []; UI.hitungSoal(q, i / Q.length, api);
    const n = q.j === 'suap' ? Math.min(12, q.n + 2 + (i & 1)) : q.j === 'berapa' ? q.n : q.j === 'tambah' ? q.a + q.b : q.j === 'kali' ? q.a * q.b : q.a;
    for (let k = 0; k < n; k++) { const p = q.j === 'kali' ? V((Math.floor(k / q.b) - (q.a - 1) / 2) * 1.05, .24, 2.5 + (k % q.b - (q.b - 1) / 2) * .92) : letak(k, n), jn = q.j === 'tambah' ? (k < q.a ? 0 : 2) : q.j === 'kali' ? Math.floor(k / q.b) % 3 : (i + (q.j === 'suap' ? 1 : 0)) % 3; taruh(jn, p, k * .05); }
    const s = sesi; await wait(.55 + n * .05); if (q.j === 'kurang') { suruh(); await wait(.9); for (let k = 0; k < q.b; k++) { if (s !== sesi) return; await suapkan(buah[buah.length - 1 - k]); } buah = buah.filter(o => o.ada); } else suruh(); if (s === sesi) siap = true;
  }
  const benar = async () => { siap = false; if (first) bersih++; catat(q.kunci, first); A.ok(); addStar(4); dapat += 4; B.mode = K.mode = 'cheer'; B.hop(); FX.burst(V(.3, 2, -1.4), 26, WARNA, 6); UI.hitungBenar(q); A.say(...(q.j === 'suap' ? ['u_pas'] : [...ucapAngka(q.n), .1, puji()])); const s = sesi; await wait(q.j === 'suap' ? 2 : 1.7); if (s !== sesi) return; B.mode = K.mode = 'idle'; B.b.position.y = 0; i++; ronde(); };
  const api = {
    L, ulang: suruh,
    async cukup() { if (!siap || sibuk) return; if (makan === q.n) return benar(); first = false; A.no(); B.hop(); A.say('u_kurangbuah', .1, ...ucapAngka(q.n)); UI.hitungGoyang(); hint = 6; },
    // null: belum waktunya, tombolnya tidak boleh ditandai apa-apa. Jawaban benar selalu diterima, juga saat buahnya sedang dihitung bersama
    jawab(n) { if (!siap) return null; if (n === q.n) { sibuk = false; benar(); return true; } if (first) catat(q.kunci, false); first = false; A.no(); K.squash(.7); if (!sibuk) bantu(); return false; }
  };
  // salah menjawab: buahnya dihitung bersama, satu per satu, lalu anak menjawab lagi
  async function bantu() { sibuk = true; const s = sesi; buah.forEach(o => { o.dihitung = false; }); hit = 0; const l = [...buah]; await wait(.4); for (const o of l) { if (s !== sesi || !siap) return; hitungkan(o); await wait(l.length > 10 ? .42 : .62); } if (s === sesi) sibuk = false; }
  function hitungkan(o) { if (o.dihitung) return; o.dihitung = true; hit++; const n = hit; A.say(...ucapAngka(n)); A.nada('marimba', PENTA[(n - 1) % 11], .5); UI.angka(n, o.g.position.clone().add(V(0, .7, 0)), cam, false, String(n)); const y = o.p.y; tween(.35, e => { o.g.position.y = y + Math.sin(e * 3.14) * .6; o.g.rotation.y = e * 6.28; }, E.lin); FX.burst(o.g.position, 4, 0xffffff, 1.6, .08); }
  async function tamat() { UI.clearCard(); UI.latihanTutup(); B.mode = K.mode = 'cheer'; A.win(); FX.burst(V(0, 3, 0), 40, WARNA, 7); await wait(1.4); const r = bersih / Q.length; UI.end(L, dapat, r >= .8 ? 3 : r >= .5 ? 2 : 1); }
  const pos2 = p => { const s = p.clone().project(cam); return [(s.x + 1) / 2 * W, (1 - s.y) / 2 * H]; };
  return {
    scene: sc, cam, area: () => .74, dbg: () => ({ q, i, siap, sibuk, buah, makan, api, pos2, total: Q.length }), panas: () => [buahV(0), buahV(1), buahV(2)],
    start() { A.music('taman'); UI.game('hitung', L); UI.hitungBuka(); A.say(L.tamu !== undefined ? 'u_bantu' : 'u_hitung'); wait(L.tamu !== undefined ? 1.6 : 2.2).then(ronde); },
    down(x, y) {
      if (y > H) return; const r = cast(x, y), kena = buah.filter(o => o.ada).map(o => { const [a, c] = pos2(o.g.position.clone().add(V(0, .25, 0))); return { o, d: Math.hypot(a - x, c - y) }; }).filter(k => k.d < Math.max(34, W * .085)).sort((a, c) => a.d - c.d)[0]; hint = 0;
      if (kena && siap && !sibuk) { const o = kena.o; if (q.j !== 'suap') return hitungkan(o); if (makan >= q.n) { first = false; A.say('u_lebih'); A.no(); B.hop(); const a = o.g.position.clone(); tween(.7, e => { o.g.position.set(a.x + Math.sin(e * 18) * .12 * (1 - e), a.y + Math.sin(e * 3.14) * .8, a.z); }, E.lin); UI.hitungGoyang(); return; } makan++; const m = makan; suapkan(o).then(() => { A.say(...ucapAngka(m)); UI.angka(m, mulutB.clone().add(V(0, 1.4, 0)), cam, false, String(m)); UI.hitungTitik(m, q.n); }); return; }
      if (r.intersectObject(B.g, true)[0]) { B.hop(); if (siap && !sibuk) suruh(); } else if (r.intersectObject(K.g, true)[0]) { A.hop(); K.squash(.6); }
    },
    key(k) { if (k === ' ') suruh(); },
    update(dt, T) { K.update(dt); B.update(dt); hint += dt; if (siap && !sibuk && hint > 11) { hint = 0; suruh(); } if (siap && !sibuk) buah.forEach((o, k) => { if (o.ada && !o.dihitung) o.g.rotation.z = Math.sin(T * 3 + k) * .07; }); cam.position.set(Math.sin(T * .3) * .2, 7.6, 10.2); cam.lookAt(0, 1.15, 0); }
  };
};

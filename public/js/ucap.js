// Ajak Monok: latihan singkat campuran (dengar, pilih, susun, cocokkan, ucapkan). Tiap jawaban benar, Monok melompat mendekat.
/* ---------- mikrofon ---------- */
const Mik = {
  SR: window.SpeechRecognition || window.webkitSpeechRecognition, mati: false, // mati = tidak tersedia di tempat ini
  get rekamAda() { return !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder); },
  bersih: t => t.toLowerCase().replace(/[^a-z ]/g, ' ').replace(/(.)\1+/g, '$1').replace(/\s+/g, ' ').trim(),
  jarak(a, b) { const d = [...Array(b.length + 1).keys()]; for (let i = 1; i <= a.length; i++) { let p = d[0]; d[0] = i; for (let j = 1; j <= b.length; j++) { const t = d[j]; d[j] = Math.min(d[j] + 1, d[j - 1] + 1, p + (a[i - 1] === b[j - 1] ? 0 : 1)); p = t; } } return d[b.length]; },
  // longgar untuk suara anak: satu huruf meleset masih diterima, kalimat cukup 60% katanya
  cocok(teks, target) { const t = this.bersih(target), h = this.bersih(teks); if (!h) return false; const k = t.split(' '), p = h.split(' '), dekat = (a, b) => a === b || (!KATA[a] && this.jarak(a, b) <= (b.length < 4 ? 0 : b.length < 7 ? 1 : 2)); // kata lain yang dikenal (sapi/sapu) tidak dianggap mirip
    if (k.length > 1) return k.filter(q => p.some(r => dekat(r, q))).length / k.length >= .6; return p.some(r => dekat(r, t)) || dekat(h.replace(/ /g, ''), t); },
  // kenali ucapan bahasa Indonesia -> {ok, teks} atau {gagal}
  kenali(target, lihat) {
    return new Promise(res => {
      let r, beres = false, teks = ''; const selesai = o => { if (beres) return; beres = true; clearTimeout(tm); try { r.abort(); } catch (e) { } A.mode('playback'); setTimeout(() => A.bangun(), 60); res(o); }, tm = setTimeout(() => selesai({ ok: false, teks }), 7000);
      try { r = new this.SR(); } catch (e) { return selesai({ gagal: 'tidak-ada' }); } A.mode('play-and-record'); r.lang = 'id-ID'; r.interimResults = true; r.maxAlternatives = 5;
      r.onresult = e => { for (const s of e.results) for (const a of s) { teks = a.transcript; lihat && lihat(teks); if (this.cocok(a.transcript, target)) return selesai({ ok: true, teks }); } if (e.results[e.results.length - 1].isFinal) selesai({ ok: false, teks }); };
      r.onerror = e => selesai(/not-allowed|service-not-allowed|audio-capture/.test(e.error) ? { gagal: e.error } : { ok: false, teks: '' }); r.onend = () => selesai({ ok: false, teks }); try { r.start(); } catch (e) { selesai({ gagal: 'tidak-ada' }); }
    });
  },
  // ---- ngaji: dua telinga dipakai bergantian. Pengenal Arab memeriksa huruf awal, pengenal Indonesia mengenali nama huruf seperti "Ro" atau "Jim".
  // 2 = tepat, 1 = mirip huruf lain (disebutkan huruf apa), 0 = beda, -1 = tidak ada yang terbaca
  MIRIP: ['حهخ', 'سصثش', 'ذزظجد', 'دضظطت', 'كقخ', 'اعء', 'غخعق', 'بمف', 'نمل', 'رلغو'],
  // huruf yang tidak ada bunyinya di bahasa Indonesia didengar pengenal Arab dulu
  ARAB: 'tsa ha kho dza shod dhod tho dhzo ain ghoin qof hah'.split(' '),
  NAMA: { alif: 'alif alip elif aliv', ba: 'ba bah bak', ta: 'ta tah tak', tsa: 'tsa tsah', jim: 'jim jin gim gym', ha: '', kho: 'kho khoh kha', dal: 'dal da dah daal', dza: 'dza dzal dzat zal', ro: 'ro roh rok rho row raw ra rah roo', zay: 'zay zai zae zay jay', sin: 'sin sing', syin: 'syin shin syn', shod: 'shod sod sot sho so', dhod: 'dhod dod dhot do', tho: 'tho to toh thoh', dhzo: 'zho zo dzo zoh', ain: 'ain ayn ayin', ghoin: 'ghoin goin ghain', fa: 'fa fah va', qof: 'qof kof kop qo ko', kaf: 'kaf kap kav', lam: 'lam', mim: 'mim', nun: 'nun', waw: 'waw wau wow', hah: '', ya: 'ya yah yak iya' },
  rapi: t => t.replace(/[\u064B-\u065F\u0670\u0640]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/^(حرف|حرفي)\s+/, '').trim(),
  kunciHuruf: q => q.s.replace('ngaji ', ''),
  nilaiArab(teks, q) { // -> [nilai, huruf yang terdengar]
    const id = this.kunciHuruf(q), satu = q.k.startsWith('q_'), tgt = this.rapi(q.t), a = tgt[0], vok = satu ? '' : { a: 'ا', i: 'ي', u: 'و' }[id[1]]; let n = 0, dgr = '';
    for (let w of [this.rapi(teks), ...this.rapi(teks).split(/\s+/)]) {
      if (!w) continue; if (/[a-z]/i.test(w)) { const r = this.nilaiLatin(w, q); if (r[0] > n) [n, dgr] = r; continue; }
      if (a !== 'ا') w = w.replace(/^ال(?=..)/, ''); if (id.length > 4 && !satu) { const j = this.jarak(w.replace(/[اوي]/g, ''), tgt); if (!j) return [2, a]; if (j === 1) n = 1; continue; } // kata bersambung
      // vokal pembuka yang ditambahkan pengenal ("aro", "hro") diabaikan kalau hurufnya tinggal satu
      if (w.length < 5 && !'اعءهوي'.includes(a) && 'اعءهوي'.includes(w[0])) { const k = w.replace(/[اعءهوي]/g, ''); if (k.length === 1) w = k + w.slice(w.indexOf(k) + 1); }
      if (w[0] === a) { const v = w[1]; if (vok && 'اوي'.includes(v || '-') && v !== vok) { if (n < 1) [n, dgr] = [1, a]; } else return [2, a]; } else if (this.MIRIP.some(g => g.includes(a) && g.includes(w[0])) && n < 1) [n, dgr] = [1, w[0]];
    } return [n, dgr];
  },
  nilaiLatin(teks, q) {
    const id = this.kunciHuruf(q), satu = q.k.startsWith('q_'), h = this.bersih(teks); if (!h) return [0, '']; const kt = [...h.split(' '), h.replace(/ /g, '')];
    if (!satu) { const t = this.bersih(id); if (kt.some(w => w === t || w === t + 'h' || w === t + 'k' || (t.length > 4 && this.jarak(w, t) <= 1))) return [2, '']; return kt.some(w => w[0] === t[0]) ? [1, ''] : [0, '']; }
    const punya = k => this.NAMA[k].split(' ').map(this.bersih); if (kt.some(w => punya(id).includes(w))) return [2, HIJ[id]];
    for (const k of HL) if (k !== id && kt.some(w => w && punya(k).includes(w))) return [this.MIRIP.some(g => g.includes(HIJ[id]) && g.includes(HIJ[k])) ? 1 : 0, HIJ[k]]; return [0, ''];
  },
  // pilihan pertama pengenal paling dipercaya: kalau itu huruf lain yang mirip, tebakan cadangannya tidak meloloskan ("Da" tidak lagi jadi Dzal)
  putuskan(daftar, q, arab) {
    let n = -1, dgr = '', teks = ''; daftar.filter(t => t.trim()).forEach((t, i) => { let [v, d] = arab || /[ء-ي]/.test(t) ? this.nilaiArab(t, q) : this.nilaiLatin(t, q); if (i && v === 2 && n === 1 && dgr && dgr !== this.rapi(q.t)[0]) return; if (v > n) { n = v; dgr = d; teks = t; } }); return { nilai: n, dengar: dgr, teks: teks || daftar[0] || '' };
  },
  namaHuruf: h => { const k = HL.find(k => HIJ[k] === h); return k ? BACAAN[k] : ''; },
  simak(q, lihat, ke = 0) { // -> {nilai, teks, dengar, bunyi} atau {gagal}. ke = percobaan ke berapa
    const arab = !UI.tanpaArab && (this.ARAB.includes(this.kunciHuruf(q)) || this.kunciHuruf(q).length > 4) === !(ke % 2);
    return new Promise(res => {
      let r, beres = false, akhir = { nilai: -1, teks: '', dengar: '' }, bunyi = false; const selesai = o => { if (beres) return; beres = true; clearTimeout(tm); try { r.abort(); } catch (e) { } A.mode('playback'); setTimeout(() => A.bangun(), 60); res(o); }, hasil = () => selesai({ ...akhir, bunyi }), tm = setTimeout(hasil, 6500);
      try { r = new this.SR(); } catch (e) { return selesai({ gagal: 'tidak-ada' }); } A.mode('play-and-record'); r.lang = arab ? 'ar-SA' : 'id-ID'; r.interimResults = true; r.maxAlternatives = 6; r.onspeechstart = () => { bunyi = true; lihat && lihat(); };
      r.onresult = e => { const hs = e.results[e.results.length - 1], o = this.putuskan([...hs].map(a => a.transcript), q, arab); if (o.nilai >= akhir.nilai || hs.isFinal) akhir = o.nilai < 0 ? akhir : o; if (akhir.nilai === 2 || hs.isFinal) hasil(); };
      r.onerror = e => /language-not-supported/.test(e.error) && arab ? selesai({ gagal: e.error }) : /not-allowed|service-not-allowed|audio-capture|language-not-supported/.test(e.error) ? selesai({ gagal: e.error === 'language-not-supported' ? 'tidak-ada' : e.error }) : hasil(); r.onend = hasil; try { r.start(); } catch (e) { selesai({ gagal: 'tidak-ada' }); }
    });
  },
  // rekam sebentar lalu kembalikan alamat suaranya; tidak disimpan atau dikirim ke mana pun
  async rekam(lihat, ms = 2600) {
    let s; A.mode('play-and-record'); try { s = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch (e) { A.mode('playback'); return { gagal: e.name }; }
    let puncak = 0, iv; try { const c = A.ctx, an = c.createAnalyser(), sr = c.createMediaStreamSource(s), d = new Uint8Array(an.fftSize = 512); sr.connect(an); iv = setInterval(() => { an.getByteTimeDomainData(d); let m = 0; for (const q of d) m = Math.max(m, Math.abs(q - 128) / 128); puncak = Math.max(puncak, m); lihat && lihat(m); }, 60); } catch (e) { puncak = 1; }
    const url = await new Promise(res => { let r; const b = []; try { r = new MediaRecorder(s); } catch (e) { return res(null); } r.ondataavailable = e => b.push(e.data); r.onstop = () => res(URL.createObjectURL(new Blob(b, { type: r.mimeType }))); r.start(); setTimeout(() => r.state !== 'inactive' && r.stop(), ms); }); clearInterval(iv); s.getTracks().forEach(t => t.stop()); A.mode('playback'); A.bangun(); return url ? { url, puncak } : { gagal: 'tidak-ada' };
  },
  putar(url) { return new Promise(r => { const a = new Audio(url); a.onended = a.onerror = r; a.play().catch(r); setTimeout(r, 4500); }); }
};
/* ---------- penyusun soal ---------- */
const kalimatRapi = t => t[0].toUpperCase() + t.slice(1) + '.';
function susunSoal(L) {
  const N = L.soal, kd = kataDunia(L.cw), hd = hurufDunia(L.cw), sd = L.cw >= 4, kal = shuffle(sd ? KALIMAT : KALIMAT.slice(0, 10)), crt = pilihBelajar(CERITA.filter(c => L.cw < 6 ? c.lv === 1 : L.cw < 8 || c.lv === 2), c => 'cerita ' + c.id, 8), urt = kal.filter(q => q.t.split(' ').length > 2), sk = k => Math.max(perluUlang('baca ' + k.w), ...k.s.map(perluUlang)), kt = shuffle(kd).sort((a, b) => sk(b) - sk(a)), hb = pilihBelajar(L.cw < 9 && L.tipe !== 'ulang' ? hd.baru : hd.semua, q => q.s, 12), lain = (a, x, n, f) => shuffle(a.filter(q => f(q) !== f(x))).slice(0, n), o = []; let a = 0, h = 0, kl = 0, ci = 0, ui = 0;
  const nk = () => kt[a++ % kt.length], nh = () => hb[h++ % hb.length], m = clamp(3 + Math.floor(L.r / 2), 3, 4);
  const B = [() => { const k = nk(); return { j: 'gambar', k, op: shuffle([k, ...lain(kd, k, m - 1, q => q.w)]) }; }, () => ({ j: 'ucap', k: nk() }), () => { const k = nk(); return { j: 'susun', k, op: shuffle([...k.s, ...(L.r > 1 ? lain(kd.flatMap(q => q.s).filter(s => !k.s.includes(s)), '', 1, q => q) : [])]) }; }, () => (L.cw >= 2 ? { j: 'ucap', kal: kal[kl++ % kal.length] } : { j: 'ucap', k: nk() }), () => { const k = nk(); return { j: 'dengar', k, op: shuffle([k, ...lain(kd, k, m - 1, q => q.w)]) }; }, () => ({ j: 'pasang', kk: shuffle(kd).slice(0, 3) })];
  if (sd) { const c = () => { const c = crt[ci++ % crt.length]; return { j: 'cerita', c, op: shuffle(c.op) }; }; B.splice(1, 0, c); B.splice(4, 0, () => { const q = urt[ui++ % urt.length], k = kalimatRapi(q.t).split(' '); return { j: 'urut', kal: q, s: k, op: shuffle(k) }; }); B.splice(6, 0, c); } // SD: baca cerita dan susun kalimat
  const H = [() => { const q = nh(); return { j: 'hdengar', q, op: shuffle([q, ...lain(hd.semua, q, 3, x => x.s)]) }; }, () => ({ j: 'hucap', q: nh() }), () => ({ j: 'hpasang', kk: pilihBelajar(hd.semua, q => q.s, 3) }), () => ({ j: 'hucap', q: nh() })];
  for (let i = 0; i < N; i++) o.push(L.tipe === 'ucapB' ? B[i % B.length]() : L.tipe === 'ucapN' ? H[i % 4]() : i % 2 ? H[(i >> 1) % 4]() : B[(i >> 1) % B.length]()); return o;
}
/* ---------- adegan ---------- */
SC.ucap = n => {
  const ulang = n === 'ulang', L = ulang ? { ...level(S.maju), n: 'ulang', tipe: 'ulang', monok: -1, soal: 8 } : level(n), bos = L.tipe === 'bos', b = BIO[L.bio], sc = new THREE.Scene(), cam = mkCam(36, 36); langitDunia(sc, b, 30, 80);
  const v = new Vox(); for (let x = -13; x < 13; x++) for (let z = -30; z < 9; z++) { const X = (x + .5) / 2, Z = (z + .5) / 2, e = (X / 6.2) ** 2 + ((Z + 5) / 9.3) ** 2 + Math.sin(z * .8 + x) * .05, j = Math.abs(X - Math.sin(Z * .5) * .8) < .95; for (let y = 0; y > -9; y--) if (e < 1 - Math.max(0, -y - 1) * .1) v.set(x, y - 1, z, y ? b.tanah[(x * 3 + y + z) & 1] : j ? b.jalan : b.top[(x + z) & 1]); } sc.add(voxOwn(v, .5));
  const ps = []; let c0 = 0; while (ps.length < 18 && c0++ < 600) { const x = rnd(-5.4, 5.4), z = rnd(-13, .5); if ((x / 6.2) ** 2 + ((z + 5) / 9.3) ** 2 < .8 && Math.abs(x) > 2.5) ps.push([x, 0, z, rnd(.8, 1.15), Math.floor(rnd(4)) * 1.571]); } [0, 1, 3].forEach((q, i) => sc.add(scatter(hiasan(b, q), ps.filter((_, j) => j % 3 === i))));
  [[-13, -2, -20], [12, 0, -25], [15, -4, -9], [-14, -5, -6]].forEach((p, i) => { const g = grp(pulauV(b)); g.userData.pulau = 1; at(g, ...p, 1); g.add(hiasan(b, i)); sc.add(g); }); for (let i = 0; i < 8; i++) { const a = awan(b.gelap ? 0x5a4d94 : 0xffffff); at(a, rnd(-20, 20), i < 4 ? rnd(-9, -6) : rnd(6, 11), rnd(-38, -14), rnd(.8, 1.5)); sc.add(a); }
  const K = Cimol(), id = L.monok >= 0 ? L.monok : S.teman !== null ? S.teman : S.monok.length ? pick(S.monok) : Math.floor(rnd(4)), B = Monok(id, bos ? 1.9 : 1.15); at(K.g, -1.5, 0, .4, .9); K.g.rotation.y = 1.3; sc.add(K.g, B.g); const z0 = -9.5, z1 = bos ? -.9 : .3, posB = t => V(Math.sin(lerp(z0, z1, t) * .5) * .8 + t * (bos ? .9 : 1.05), 0, lerp(z0, z1, t)); B.g.position.copy(posB(0));
  let q = susunSoal(L), i = 0, benar = 0, salah = 0, dapat = 0, sesi = 0; const total = q.length; let maju = 0, tu = 0;
  const api = { L, id, bos, benar(it, bersih) { if (!it.lagi) { if (bersih) dapat += 0; } benar++; addStar(3); dapat += 3; A.ok(); K.mode = 'cheer'; B.hop(); FX.burst(B.g.position.clone().add(V(0, 1.2, 0)), 14, WARNA, 4); maju = benar / total; wait(1.1).then(() => { K.mode = 'idle'; }); }, salah(it) { salah++; A.no(); K.squash(.7); if (!it.lagi) q.push({ ...it, lagi: true }); else { benar++; maju = benar / total; } }, lanjut() { i++; soal(); } };
  function soal() { if (benar >= total || i >= q.length) return tamat(); UI.latihan(q[i], benar / total, api, ++sesi); }
  async function tamat() { UI.clearCard(); maju = 1; K.mode = 'cheer'; B.mode = 'cheer'; A.win(); FX.burst(V(0, 3, 0), 40, WARNA, 7); await wait(1.5); UI.end(L, dapat, salah <= 1 ? 3 : salah <= 4 ? 2 : 1); }
  return {
    area: () => innerHeight <= 700 ? .39 : .44, scene: sc, cam, dbg: () => ({ q, i, benar, salah, total, item: q[i] }),
    start() { A.music(null); UI.game('ucap', L); UI.latihanBuka(L); A.say(ulang ? 'u_ulang' : bos ? 'u_penjaga' : 'u_malu'); wait(ulang ? 2 : 3.2).then(soal); },
    down(x, y) { const r = cast(x, y); if (r.intersectObject(B.g, true)[0]) { B.hop(); A.tap(); } else if (r.intersectObject(K.g, true)[0]) { A.hop(); K.squash(.6); } },
    update(dt) { K.update(dt); B.update(dt); tu = damp(tu, maju, 3, dt); const p = posB(tu), jl = Math.abs(maju - tu) > .01; B.g.position.set(p.x, jl ? Math.abs(Math.sin(tu * 60)) * .25 : 0, p.z); cam.position.set(0, lerp(3.3, 3.7, tu), 7.6); cam.lookAt(0, bos ? 1.3 : .95, -2); }
  };
};

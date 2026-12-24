// Isi pelajaran dan susunan level. Ubah di sini untuk menambah kata, huruf, atau level.
/* ---------- kata: s = suku kata, a = nama suara suku kata (e pepet memakai akhiran 0) ---------- */
const KATA = {};
const kata = (t, ...l) => l.forEach(q => { const [s, a] = q.split('|'); const p = s.split('-'); KATA[p.join('')] = { w: p.join(''), s: p, a: a ? a.split('-') : p, t }; });
kata(1, 'bo-la', 'bu-ku', 'to-pi', 'ro-ti', 'me-ja', 'da-du', 'pa-lu', 'su-su', 'ke-ju|ke0-ju', 'ka-yu', 'sa-pu', 'ba-ju', 'sa-pi', 'ma-du');
kata(2, 'gu-ri-ta', 'se-pa-tu|se0-pa-tu', 'ke-la-pa|ke0-la-pa', 'ke-re-ta|ke0-re-ta', 'ce-la-na|ce0-la-na', 'pe-pa-ya|pe0-pa-ya');
kata(3, 'i-kan', 'bu-lan', 'po-hon', 'ka-pal', 'ru-mah', 'pa-yung', 'mas-jid', 'je-ruk|je0-ruk');
// tingkat SD: bunyi ng/ny dan konsonan di tengah kata, lalu kata panjang
kata(4, "bu-nga", "si-nga", "nya-muk", "gu-nung", "pi-sang", "ku-cing", "bin-tang", "ro-bot", "be-bek", "lam-pu", "pin-tu", "gar-pu");
kata(5, "se-mang-ka|se0-mang-ka", "pe-la-ngi|pe0-la-ngi", "ke-pi-ting|ke0-pi-ting", "pu-lau", "ker-bau|ker0-bau", "kom-pu-ter|kom-pu-ter0", "te-le-pon", "pe-sa-wat|pe0-sa-wat");
kata(6, "ma-ta-ha-ri", "ka-ca-ma-ta", "he-li-kop-ter|he-li-kop-ter0", "te-le-vi-si", "di-no-sau-rus");
const kataT = (...t) => Object.values(KATA).filter(k => t.includes(k.t));
const KALIMAT = [['k1', 'ini bola'], ['k2', 'aku suka susu'], ['k3', 'ibu beli roti'], ['k4', 'ayah naik kereta'], ['k5', 'aku baca buku'], ['k6', 'ada ikan di laut'], ['k7', 'sapi makan rumput'], ['k8', 'aku pakai sepatu'], ['k9', 'bulan sangat terang'], ['k10', 'kami pergi ke masjid'], ["k11","kucing tidur di atas meja"], ["k12","adik minum susu hangat"], ["k13","pesawat terbang di langit biru"], ["k14","bebek berenang di kolam"], ["k15","kakak menyapu lantai rumah"], ["k16","monyet makan pisang kuning"], ["k17","ibu membeli buah semangka"], ["k18","kami salat di masjid besar"]].map(([k, t]) => ({ k, t }));

// bacaan pendek untuk SD: jawaban benar selalu yang pertama, diacak saat ditampilkan
const CERITA = [["e1",1,"Raka punya kucing. Kucing itu suka tidur di sofa.","Di mana kucing tidur?",["di sofa","di dapur","di kebun"]],
  ["e2",1,"Ibu pergi ke pasar. Ibu membeli pisang dan jeruk.","Apa yang dibeli Ibu?",["pisang dan jeruk","roti dan susu","ikan dan telur"]],
  ["e3",1,"Hari ini hujan. Sinta memakai payung merah.","Apa warna payung Sinta?",["merah","biru","kuning"]],
  ["e4",1,"Pak Budi punya tiga bebek. Bebek itu berenang di kolam.","Ada berapa bebek Pak Budi?",["tiga","dua","lima"]],
  ["e5",1,"Adik jatuh dari sepeda. Kakak menolong adik.","Siapa yang menolong adik?",["kakak","ayah","ibu"]],
  ["e6",1,"Dina bangun pagi. Lalu Dina salat Subuh bersama ayah.","Dina salat bersama siapa?",["ayah","teman","nenek"]],
  ["e7",1,"Nenek membuat kue. Kue itu rasanya manis.","Bagaimana rasa kuenya?",["manis","asin","pahit"]],
  ["e8",1,"Lampu di kamar mati. Doni menyalakan senter.","Kenapa Doni menyalakan senter?",["lampunya mati","dia lapar","hari hujan"]],
  ["h1",2,"Setiap sore, Umar mengaji di masjid. Hari ini ia datang paling awal. Ustaz memujinya karena rajin.","Kenapa Umar dipuji?",["karena rajin","karena tinggi","karena lucu"]],
  ["h2",2,"Nina menanam biji semangka. Setiap pagi ia menyiram tanahnya. Seminggu kemudian, muncul daun kecil.","Apa yang Nina lakukan setiap pagi?",["menyiram tanah","memetik buah","memotong daun"]],
  ["h3",2,"Langit sangat gelap. Angin bertiup kencang. Ayah cepat-cepat mengangkat jemuran.","Apa yang mungkin terjadi?",["turun hujan","matahari terbit","banyak bintang"]],
  ["h4",2,"Seorang nenek naik bus, tetapi kursinya penuh. Bagas berdiri dan memberikan kursinya.","Bagaimana sikap Bagas?",["baik hati","pemarah","penakut"]],
  ["h5",2,"Kapal itu berangkat dari pulau kecil. Penumpangnya dua puluh orang. Mereka ingin melihat lumba-lumba.","Apa yang ingin mereka lihat?",["lumba-lumba","gunung api","pesawat"]],
  ["h6",2,"Rani menemukan dompet di jalan. Ia memberikannya kepada Pak Satpam. Pemilik dompet sangat senang.","Rani memberi dompet itu kepada siapa?",["Pak Satpam","Bu Guru","temannya"]],
  ["h7",2,"Kelinci berlari cepat, tetapi ia berhenti untuk tidur. Kura-kura berjalan pelan tanpa berhenti. Akhirnya kura-kura menang.","Kenapa kura-kura menang?",["ia tidak berhenti","ia paling cepat","ia naik sepeda"]],
  ["h8",2,"Sekarang bulan Ramadan. Keluarga Hadi bangun sebelum Subuh untuk makan sahur.","Kapan mereka makan sahur?",["sebelum Subuh","sesudah Magrib","siang hari"]]].map(([id, lv, t, q, op]) => ({ id, lv, t, q, op }));

/* ---------- hijaiyah ---------- */
const HIJ = { alif: 'ا', ba: 'ب', ta: 'ت', tsa: 'ث', jim: 'ج', ha: 'ح', kho: 'خ', dal: 'د', dza: 'ذ', ro: 'ر', zay: 'ز', sin: 'س', syin: 'ش', shod: 'ص', dhod: 'ض', tho: 'ط', dhzo: 'ظ', ain: 'ع', ghoin: 'غ', fa: 'ف', qof: 'ق', kaf: 'ك', lam: 'ل', mim: 'م', nun: 'ن', waw: 'و', hah: 'ه', ya: 'ي', lamalif: 'لا', hamzah: 'ء' };
const HL = Object.keys(HIJ).slice(0, 28), HRK = { a: '\u064E', i: '\u0650', u: '\u064F' };
const HB = { b: 'ب', t: 'ت', j: 'ج', d: 'د', s: 'س', k: 'ك', l: 'ل', m: 'م', n: 'ن' }; // harakat: huruf yang bunyinya sama dengan bunyi Indonesia
const hij = k => ({ k: 'q_' + k, t: HIJ[k], s: 'ngaji ' + k });
// tulisan bacaan, muncul setelah anak mengucapkannya
const BACAAN = { alif: 'Alif', ba: 'Ba', ta: 'Ta', tsa: 'Tsa', jim: 'Jim', ha: 'Ha', kho: 'Kho', dal: 'Dal', dza: 'Dzal', ro: 'Ro', zay: 'Zai', sin: 'Sin', syin: 'Syin', shod: 'Shod', dhod: 'Dhod', tho: 'Tho', dhzo: 'Zho', ain: 'Ain', ghoin: 'Ghoin', fa: 'Fa', qof: 'Qof', kaf: 'Kaf', lam: 'Lam', mim: 'Mim', nun: 'Nun', waw: 'Wau', hah: 'Ha bulat', ya: 'Ya', lamalif: 'Lam alif', hamzah: 'Hamzah' };
const bacaan = q => { const k = q.s.replace('ngaji ', ''); return q.k.startsWith('q_') ? BACAAN[k] : k[0].toUpperCase() + k.slice(1); };
const harakat = Object.keys(HB).flatMap(c => ['a', 'i', 'u'].map(v => ({ k: 's_' + c + v, t: HB[c] + HRK[v], s: 'ngaji ' + c + v, u: 'u_harakat' })));
// lanjutan: bacaan panjang (mad), tanwin, dan huruf bersambung
const MADH = { a: 'ا', i: 'ي', u: 'و' }, TNW = { a: '\u064B', i: '\u064D', u: '\u064C' }, HBV = Object.keys(HB).flatMap(c => ['a', 'i', 'u'].map(v => [c, v]));
const mad = HBV.map(([c, v]) => ({ k: 'a_' + c + v + v, t: HB[c] + HRK[v] + MADH[v], s: 'ngaji ' + c + v + v, u: 'u_sambung' })), tanwin = HBV.map(([c, v]) => ({ k: 'a_' + c + v + 'n', t: v === 'a' ? HB[c] + TNW.a + 'ا' : HB[c] + TNW[v], s: 'ngaji ' + c + v + 'n', u: 'u_sambung' }));
const sambung = [["kataba","كَتَبَ"],["jalasa","جَلَسَ"],["sajada","سَجَدَ"],["labisa","لَبِسَ"],["sakana","سَكَنَ"],["kasaba","كَسَبَ"],["badala","بَدَلَ"],["masaka","مَسَكَ"],["malaka","مَلَكَ"],["kutiba","كُتِبَ",1],["kutubu","كُتُبُ",1],["subulu","سُبُلُ",1],["mudunu","مُدُنُ",1],["sukiba","سُكِبَ",1],["kamula","كَمُلَ",1],["lubisa","لُبِسَ",1],["kusiba","كُسِبَ",1],["sunanu","سُنَنُ",1]].map(([k, t, dm]) => ({ dm, k: 'a_' + k, t, s: 'ngaji ' + k, u: 'u_sambung' }));
const labelNgaji = k => ([...mad, ...tanwin, ...sambung].find(q => q.s === 'ngaji ' + k) || {}).t || HIJ[k] || (HB[k[0]] || '') + (HRK[k[1]] || '');
// huruf per dunia: 7 huruf baru tiap dunia, dunia ke-5 harakat
function hurufDunia(w) {
  if (w >= 9) return { baru: [...mad, ...tanwin, ...sambung], semua: [...mad, ...tanwin, ...sambung] }; if (w === 8) return { baru: sambung, semua: sambung };
  if (w >= 6) { const a = w === 6 ? mad : tanwin; return { baru: a, semua: [...a, ...harakat] }; }
  if (w >= 4) return { baru: w === 4 ? harakat.slice(0, 12) : harakat, semua: w === 4 ? harakat : [...harakat, ...HL.map(hij)] };
  const X = w === 3 ? ['lamalif', 'hamzah'] : []; return { baru: [...HL.slice(w * 7, w * 7 + 7), ...X].map(hij), semua: [...HL.slice(0, w * 7 + 7), ...X].map(hij) };
}
const kataDunia = w => w < 2 ? kataT(1) : w === 2 ? kataT(1, 2) : w === 3 ? kataT(2) : w < 10 ? kataT(...[[3], [4], [3, 4], [5], [4, 5], [5, 6]][w - 4]) : kataT(4, 5, 6);
const TULIS_ARAB = [['alif', 'ba', 'ta', 'tsa'], ['alif', 'ba', 'ta', 'tsa'], ['dal', 'dza', 'ro', 'zay'], ['jim', 'ha', 'kho', 'nun'], ['lam', 'nun', 'jim', 'ba']];

/* ---------- level ---------- */
const POLA = ['baca', 'ngaji', 'nulis', 'ucapB', 'hitung', 'ucapN', 'nulisA', 'bos'], PER = 8, TAMAT = 48;
// permainan tiap level per dunia. Materinya (POLA) selalu sama, permainannya berganti: tidak ada yang muncul di dua dunia berurutan
const SUSUNAN = [
  ['baca', 'ngaji', 'nulis', 'ucap', 'hitung', 'ucap', 'nulis', 'tanding'],
  ['pancing', 'ketapel', 'kembang', 'menara', 'jungkat', 'pancing', 'kembang', 'kejar'],
  ['baca', 'ngaji', 'nulis', 'warung', 'hitung', 'kartu', 'nulis', 'bayangan'],
  ['pancing', 'ketapel', 'kembang', 'menara', 'jungkat', 'ucap', 'kembang', 'perahu'],
  ['baca', 'ngaji', 'nulis', 'warung', 'hitung', 'kartu', 'nulis', 'kejar'],
  ['pancing', 'ketapel', 'kembang', 'menara', 'jungkat', 'ucap', 'kembang', 'tanding']
], susunanDunia = w => SUSUNAN[w < 6 ? w : 4 + w % 2];
// nama, keterangan, dan suara permainan yang bukan bawaan jenis levelnya
const MAINAN = { pancing: ['Mancing Kata', 'Tangkap ikan yang benar', 'pancing'], pancingN: ['Mancing Hijaiyah', 'Tangkap ikan huruf yang kamu dengar', 'pancing'], warung: ['Warung Oyen', 'Baca pesanan, lalu ambil barangnya', 'warung'], menara: ['Menara Balok', 'Susun suku kata jadi menara', 'menara'], ketapel: ['Ketapel Balon', 'Dengar hurufnya, tembak balonnya', 'ketapel'], kembang: ['Kembang Api', 'Tulis hurufnya jadi kembang api', 'kembang'], jungkat: ['Jungkat-jungkit', 'Samakan jumlah buah kiri dan kanan', 'jungkat'], kartu: ['Kartu Kembar', 'Cari pasangan huruf yang sama', 'kartu'], kejar: ['Kejar Penjaga', 'Jawab yang benar supaya larinya cepat', 'kejar'], bayangan: ['Tebak Bayangan', 'Baca kata yang cocok dengan bayangannya', 'bayangan'], perahu: ['Balapan Perahu', 'Setir ke gerbang yang benar', 'perahu'] };
const infoLevel = L => MAINAN[L.adegan === 'pancing' && L.tipe === 'ucapN' ? 'pancingN' : L.adegan] || INFO[L.tipe];
const INFO = { baca: ['Jalan Suku Kata', 'Lari dan kumpulkan suku kata'], ngaji: ['Lentera Masjid', 'Dengar lalu pilih hurufnya'], nulis: ['Kereta Huruf', 'Tarik kereta, tulis hurufnya'], nulisA: ['Rel Hijaiyah', 'Tulis hijaiyah dari kanan'], ucapB: ['Ajak Mono: baca', 'Baca dan ucapkan katanya'], ucapN: ['Ajak Mono: ngaji', 'Ucapkan huruf hijaiyah'], bos: ['Tanding Penjaga', 'Tanding persahabatan lawan Mono besar'], tanding: ['Tanding bebas', 'Adu jurus lewat soal'], hitung: ['Kebun Hitung', 'Hitung buahnya, kasih makan Mono'], hafal: ['Hafalan', 'Dengar, tirukan, lalu susun'], tamu: ['Tamu hari ini', 'Bantu tamu kita, yuk'], ulang: ['Latihan hari ini', 'Mengulang yang masih susah'] };
function level(n) {
  const w = Math.floor((n - 1) / PER), p = (n - 1) % PER, tipe = w === 0 && p === 6 && !(AKU() && AKU().umur > 5) ? 'nulis' : POLA[p];
  const um = AKU() ? AKU().umur : 5, gs = um >= 8 ? 7 : um === 7 ? 4 : um === 6 ? 1 : 0, cw = w + gs; // umur menentukan materi mulai dari mana
  const r = w + p / PER + (um >= 8 ? 2.5 : um === 7 ? 1.5 : um === 6 ? .5 : 0); // kesulitan menerus: 0 di level 1, 5 di level 41, lalu terus naik
  const kb = { 1: 0, 3: 1, 5: 2, 7: 3 }[p], monok = kb !== undefined ? monokDunia(w, kb) : -1;
  return { n, w, cw, p, tipe, r, monok, bio: bioKe(w), adegan: susunanDunia(w)[p],
    laju: Math.min(16, 8 + r * 1.25), pilihan: tipe === 'ngaji' ? Math.min(6, 3 + Math.floor(r * .75)) : r < .4 ? 2 : 3,
    contoh: cw < 2 || (cw < 10 && cw > 2 && p === 0), // kata baru dikenalkan dulu dengan tulisannya
    jumlahKata: Math.min(cw >= 9 ? 3 : cw >= 7 ? 4 : 5, 2 + Math.floor((r + .6) / 1.2)), toleransi: Math.max(.72, 1.55 - r * .17), soal: tipe === 'bos' ? Math.min(12, 8 + w) : Math.min(10, 6 + w) };
}
const bintangLv = n => S.nilai[n] || 0;

/* ---------- enam dunia ---------- */
const BIO = [
  { nama: 'Padang Hijau', top: [0x8bd45c, 0x7cc950], tanah: [0xb9814f, 0xa87042], jalan: 0xf3d79a, air: 0x4cc3ee, langit: [0x3aa7f2, 0xa9e4ff, 0xe9fbff], kabut: 0xbfeaff, jalur: [[0xff8f7e, 0xff9f90], [0xffd766, 0xffe07f], [0x73cfff, 0x88d7ff]], deco: ['pohon', 'bunga', 'pohon', 'batu'] },
  { nama: 'Pantai Karang', top: [0xffe2a0, 0xfbd88e], tanah: [0xe5b46f, 0xd6a05d], jalan: 0xffffff, air: 0x16b6c9, langit: [0x18a8e0, 0xb8f1ee, 0xfff6d6], kabut: 0xc6f4ef, jalur: [[0x37cbbd, 0x4cd6c9], [0xfff0c4, 0xfff7dc], [0xff9f7a, 0xffb08f]], deco: ['kelapa', 'karang', 'kelapa', 'karang'] },
  { nama: 'Gua Kristal', top: [0x6a5fa8, 0x5e539b], tanah: [0x453c78, 0x3b3269], jalan: 0xb9b2ec, air: 0x2fd6d6, langit: [0x171238, 0x43347f, 0x2a1f58], kabut: 0x3a2d72, jalur: [[0x7f6fd6, 0x8c7ce0], [0x4fb7d6, 0x63c3df], [0xc774c9, 0xd085d1]], deco: ['kristal', 'jamur', 'kristal', 'batu'], gelap: true },
  { nama: 'Rimba Raya', top: [0x3fa564, 0x379a5a], tanah: [0x7a5233, 0x6b4529], jalan: 0xd9b77d, air: 0x4a9f86, langit: [0x2f8f9e, 0xd3efb4, 0xf7f6cf], kabut: 0xb9dfae, jalur: [[0xc98d52, 0xd39a61], [0x8fc65a, 0x9dd06a], [0xe0b04e, 0xe8bd63]], deco: ['rimba', 'jamur', 'rimba', 'bunga'] },
  { nama: 'Negeri Awan', top: [0xffffff, 0xf0f7ff], tanah: [0xcfe2fa, 0xb9d3f3], jalan: 0xffe08a, air: 0xffc2d8, langit: [0x5f8df0, 0xffc6dc, 0xfff0d0], kabut: 0xffd9e4, jalur: [[0xffa9c6, 0xffb9d1], [0xfff2b8, 0xfff7cf], [0xa9c8ff, 0xbad4ff]], deco: ['sakura', 'kristalA', 'sakura', 'bunga'] },
  { nama: 'Kota Robot', top: [0x9db6dc, 0x8ba6d0], tanah: [0x56688f, 0x4a5b80], jalan: 0xffb648, air: 0x3a63b8, langit: [0x4a72e8, 0xffd3a1, 0xffeccf], kabut: 0xffddb5, jalur: [[0xff9d5c, 0xffad73], [0xf3f7fc, 0xe2eaf4], [0x35c4cf, 0x4fd2dc]], deco: ['gedung', 'menara', 'gedung', 'gir'], rendah: 'lampuKota' }
];

/* ---------- elemen, jurus, dan tumbuh ----------
   Lingkaran elemen: tiap elemen kuat lawan elemen berikutnya. */
const EL = ['api', 'daun', 'batu', 'angin', 'air'];
const ELEMEN = {
  api: { nama: 'Api', c: '#f0562e', w: [0xff6a2b, 0xffb02e, 0xffe066], jurus: ['Percik Hangat', 'Bola Bara', 'Mentari Pagi'] },
  daun: { nama: 'Daun', c: '#2f9e4f', w: [0x43b85c, 0x8bdc6a, 0xff8fb8], jurus: ['Tiup Daun', 'Sulur Peluk', 'Taman Mekar'] },
  batu: { nama: 'Batu', c: '#8a6a4a', w: [0x9a8f86, 0xc8b8a4, 0xffc84a], jurus: ['Hujan Kerikil', 'Dinding Batu', 'Gempa Joget'] },
  angin: { nama: 'Angin', c: '#6a7fd6', w: [0xffffff, 0xbfd4ff, 0xffd6ec], jurus: ['Angin Sepoi', 'Pusaran', 'Badai Kapas'] },
  air: { nama: 'Air', c: '#1784cf', w: [0x3aa6f2, 0x8fdcff, 0xffffff], jurus: ['Cipratan', 'Ombak Geli', 'Hujan Pelangi'] }
};
const kuat = (a, b) => EL[(EL.indexOf(a) + 1) % 5] === b;
const BATAS = [25, 80]; // jawaban benar untuk jadi remaja, lalu besar
const tahap = id => { const x = S.xp[id] || 0; return x >= BATAS[1] ? 2 : x >= BATAS[0] ? 1 : 0; };
function tambahXP(n, id = S.teman) { if (id === null || id === undefined) return; const a = tahap(id); S.xp[id] = (S.xp[id] || 0) + n; if (tahap(id) > a) S.tumbuh = { id, dari: a }; }

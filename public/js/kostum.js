// Lemari Oyen: topi, baju, barang di punggung, barang di tangan, dan warna bulu. Dibeli pakai bintang.
// Semua rancangan sendiri; tidak meniru tokoh dari gim atau film mana pun.
TOPI.push(
  { id: 'bandana', nama: 'Bandana', harga: 60, f: v => { v.box(-7, -1, -5, 14, 2, 10, 0xe63946).box(-6, -1, -4, 12, 2, 8, null).box(-2, -1, 5, 4, 2, 1, 0xffd23f).box(-9, -3, -6, 3, 2, 1, 0xe63946).box(-8, -5, -6, 2, 2, 1, 0xc92f3b); } },
  { id: 'jerami', nama: 'Topi jerami', harga: 90, f: v => { lingkarT(v, 7.6, 0, 1, (x, z) => (x + z) & 1 ? 0xf2cf6b : 0xe5bd52); v.rb(-4, 1, -4, 8, 4, 8, 0xf2cf6b); v.box(-4, 1, -4, 8, 1, 8, 0x2f86d6); } },
  { id: 'pelatih', nama: 'Topi pelatih', harga: 120, f: v => { v.rb(-5, 0, -5, 10, 4, 10, 0x6a4fc4); v.box(-4, 0, 5, 8, 1, 4, 0xffd23f).box(-1, 4, -1, 2, 1, 2, 0xffd23f).box(-2, 1, 5, 4, 3, 1, 0xfff6e6).box(-1, 1, 6, 2, 2, 1, 0x3cc47c); } },
  { id: 'lebah', nama: 'Antena lebah', harga: 90, f: v => { v.box(-6, -1, -1, 12, 1, 2, DK); v.sym = true; v.box(2, 0, 0, 1, 4, 1, DK).box(3, 4, 0, 1, 1, 1, DK); v.rb(3, 5, -1, 3, 3, 3, 0xffc928); } },
  { id: 'bunga', nama: 'Mahkota bunga', harga: 100, f: v => { for (let i = 0; i < 12; i++) { const a = i * .5236, x = Math.round(Math.cos(a) * 5.4 - .5), z = Math.round(Math.sin(a) * 5 - .5); v.box(x, 0, z, 2, 1, 2, 0x43b85c).box(x, 1, z, 2, 1, 2, [0xff7aa8, 0xffd23f, 0x9ec5ff][i % 3]).set(x, 2, z, 0xffffff); } } },
  { id: 'kapten', nama: 'Topi kapten', harga: 170, f: v => { v.box(-7, 0, -5, 14, 2, 10, 0x22304d); for (let i = 0; i < 4; i++) v.box(-7 + i * 2, 2 + i, 2, 14 - i * 4, 1, 3, 0x22304d).box(-7 + i * 2, 2 + i, -5, 14 - i * 4, 1, 3, 0x22304d); v.box(-7, 1, 5, 14, 1, 1, 0xffd23f); bintangV({ box: (x, y, z, w, h, d, c) => { if (y % 2 === 0 && x % 2 === 0) v.box(x / 2, 2 + (y >> 1) - 1, 5, 1, 1, 1, c); } }, 0, 0, 0xffd23f); } },
  { id: 'dino', nama: 'Tudung dino', harga: 160, f: v => { const c = 0x4fbf62, d = 0x38a04c; v.sym = true; v.rb(0, -5, -6, 8, 8, 9, c); v.box(0, -5, -5, 7, 7, 10, null); v.box(3, 2, 2, 3, 2, 2, PTH).box(4, 2, 4, 1, 1, 1, DK); v.sym = false; for (let i = 0; i < 4; i++) v.box(-1, 3 - i, 1 - i * 2, 2, 3, 1, 0xffd23f); v.sym = true; for (const x of [1, 3, 5]) v.box(x, 1, 5, 1, 1, 1, PTH); v.box(0, 2, 3, 7, 1, 2, d); } },
  { id: 'penyihir', nama: 'Topi penyihir', harga: 210, f: v => { lingkarT(v, 7.6, 0, 1, 0x4b3a9e); for (let i = 0; i < 9; i++) { const r = 4.8 - i * .48; lingkarT(v, r, 1 + i, 1, i === 0 ? 0xffd23f : 0x5b48b8); } v.box(0, 10, -1, 3, 1, 1, 0x5b48b8).set(3, 10, -1, 0xfff6c0 + NYALA).set(2, 3, 4, 0xfff6c0 + NYALA).set(-3, 5, 2, 0xfff6c0 + NYALA); } },
  { id: 'ksatria', nama: 'Helm ksatria', harga: 270, f: v => { const c = 0xb9c6d6, d = 0x8fa0b5; v.sym = true; v.rb(0, -5, -6, 8, 10, 11, c); v.box(0, -5, -5, 7, 9, 10, null).box(0, -5, 4, 6, 5, 2, null).box(0, 2, 5, 7, 1, 1, d); v.sym = false; v.box(-1, 5, -5, 2, 4, 7, 0xe63946).box(-1, 4, -8, 2, 4, 3, 0xe63946); } },
  { id: 'angkasa', nama: 'Helm angkasa', harga: 330, f: v => { const c = 0xf4f8fd; v.sym = true; v.rb(0, -6, -7, 9, 13, 13, c); v.box(0, -6, -6, 8, 12, 11, null).box(0, -5, 4, 7, 9, 3, null).box(7, -5, 5, 1, 9, 1, 0x3a80db).box(0, 4, 5, 8, 1, 1, 0x3a80db).box(8, -2, -2, 1, 4, 4, 0xff8a2b); v.sym = false; v.box(4, 7, -2, 1, 4, 1, 0x8fa0b5).set(4, 11, -2, 0xff5d5d + NYALA); } }
);
// kelir badan: kotak luar yang menutup badan Oyen
const jas = (v, c, y0 = 2, h = 8) => v.rb(-5, y0, -4, 10, h, 8, c), kancing = (v, c, n = 3) => { for (let i = 0; i < n; i++) v.set(0, 8 - i * 2, 4, c); };
const BAJU = [
  { id: 'none', nama: 'Syal hijau', harga: 0 },
  { id: 'garis', nama: 'Kaos garis', harga: 50, lengan: 0xffffff, f: v => jas(v, (x, y) => y & 1 ? 0xffffff : 0x3a80db, 4, 6) },
  { id: 'koko', nama: 'Baju koko', harga: 70, lengan: 0xf7fbf8, kaki: 0xf7fbf8, f: v => { jas(v, 0xf7fbf8); v.box(-1, 4, 4, 2, 6, 1, 0x18a999).box(-3, 9, 4, 6, 1, 1, 0x18a999); kancing(v, 0xffd23f); } },
  { id: 'gamis', nama: 'Gamis bunga', harga: 70, lengan: 0xb79be8, kaki: 0xb79be8, f: v => { const c = (x, y, z) => Math.abs(x * 5 + y * 3 + z * 7) % 11 ? 0xb79be8 : 0xffe0f0; jas(v, c, 3, 7); v.rb(-6, 0, -5, 12, 4, 10, c); v.box(-6, 0, -5, 12, 1, 10, 0x8f73cf); } },
  { id: 'batik', nama: 'Kemeja batik', harga: 90, lengan: 0x8a4b22, f: v => { jas(v, (x, y, z) => { const q = (Math.abs(x + (z >> 1)) + y) % 4, w = (Math.abs(x - y + z) % 4); return q === 0 ? 0xf2c15f : w === 0 ? 0x4a2814 : 0x8a4b22; }, 3, 7); kancing(v, 0xfff1dc); } },
  { id: 'bola', nama: 'Kaos bola', harga: 90, lengan: 0xe63946, kaki: 0xffffff, sepatu: DK, f: v => { jas(v, 0xe63946, 3, 7); v.box(-5, 3, -4, 10, 1, 8, 0xffffff); for (const z of [4, -5]) v.box(-2, 5, z, 1, 4, 1, 0xffffff).box(0, 5, z, 1, 4, 1, 0xffffff).box(1, 5, z, 1, 4, 1, 0xffffff).box(0, 7, z, 2, 1, 1, 0xffffff); } },
  { id: 'hujan', nama: 'Jas hujan', harga: 110, lengan: 0xffc928, sepatu: 0xe63946, f: v => { jas(v, 0xffc928); v.rb(-6, 1, -5, 12, 3, 10, 0xffc928); v.box(-6, 10, -5, 12, 1, 9, 0xf2b200); kancing(v, 0x22304d); } },
  { id: 'petualang', nama: 'Rompi petualang', harga: 140, lengan: 0xe9dcc0, kaki: 0x6b4a2f, sepatu: 0x3f2c1d, f: v => { jas(v, 0x5f7d3a); v.box(-1, 2, 4, 2, 8, 1, 0xe9dcc0).box(-4, 3, 4, 2, 2, 1, 0x4a6530).box(2, 3, 4, 2, 2, 1, 0x4a6530).box(-5, 2, -4, 10, 1, 8, 0x6b4a2f).box(-1, 2, 4, 2, 1, 1, 0xffd23f); } },
  { id: 'pelatih', nama: 'Jaket pelatih', harga: 160, lengan: 0xffd23f, kaki: 0x2c3f63, sepatu: 0xffffff, f: v => { jas(v, 0x6a4fc4); v.box(-1, 2, 4, 2, 8, 1, 0xffffff).box(-5, 9, -4, 10, 1, 8, 0xffd23f).box(-5, 2, -4, 10, 1, 8, 0xffd23f).box(-2, 5, -5, 4, 4, 1, 0xffd23f).box(-1, 6, -6, 2, 2, 1, 0x3cc47c); } },
  { id: 'ninja', nama: 'Baju ninja', harga: 180, lengan: 0x2a3350, kaki: 0x2a3350, sepatu: 0x1a2036, f: v => { jas(v, 0x2a3350); for (let i = 0; i < 6; i++) v.set(-3 + i, 9 - i, 4, 0x5b6b9a).set(2 - i, 9 - i, 4, 0x5b6b9a); v.box(-5, 4, -4, 10, 2, 8, 0xe63946).box(-1, 1, 4, 2, 4, 1, 0xe63946); } },
  { id: 'kapten', nama: 'Jas kapten', harga: 200, lengan: 0x22304d, kaki: 0xffffff, sepatu: 0x3f2c1d, f: v => { jas(v, 0x22304d); v.rb(-6, 0, -5, 12, 4, 7, 0x22304d); v.box(-2, 3, 4, 4, 7, 1, 0xffffff).box(-5, 9, -4, 3, 1, 8, 0xffd23f).box(2, 9, -4, 3, 1, 8, 0xffd23f).box(-5, 4, -4, 10, 1, 8, 0x8a5a33).box(-1, 4, 4, 2, 1, 1, 0xffd23f); } },
  { id: 'penyihir', nama: 'Jubah penyihir', harga: 220, lengan: 0x5b48b8, kaki: 0x5b48b8, f: v => { const c = (x, y, z) => Math.abs(x * 7 + y * 5 + z * 3) % 17 ? 0x5b48b8 : 0xfff6c0 + NYALA; jas(v, c); v.rb(-6, 0, -5, 12, 4, 10, c); v.box(-6, 0, -5, 12, 1, 10, 0xffd23f).box(-5, 5, -4, 10, 1, 8, 0xffd23f); } },
  { id: 'jagoan', nama: 'Jagoan bintang', harga: 240, lengan: 0x18a999, kaki: 0x18a999, sarung: 0xffd23f, sepatu: 0xffd23f, f: v => { jas(v, 0x18a999); v.box(-5, 3, -4, 10, 1, 8, 0xffd23f); for (const [x, y, w] of [[0, 9, 1], [-1, 8, 3], [-3, 7, 7], [-2, 6, 5], [-2, 5, 2], [1, 5, 2]]) v.box(x, y, 4, w, 1, 1, 0xffd23f); } },
  { id: 'lebah', nama: 'Kostum lebah', harga: 260, lengan: 0xffc928, kaki: DK, f: v => { const c = (x, y) => (y >> 1) & 1 ? DK : 0xffc928; v.rb(-5, 1, -5, 10, 9, 10, c); v.box(-1, 3, -7, 2, 2, 2, DK); } },
  { id: 'ksatria', nama: 'Zirah ksatria', harga: 280, lengan: 0xb9c6d6, kaki: 0x8fa0b5, sarung: 0x6b7c92, sepatu: 0x6b7c92, f: v => { jas(v, (x, y) => y % 4 === 2 ? 0x8fa0b5 : 0xb9c6d6); v.sym = true; v.rb(4, 7, -4, 4, 4, 8, 0xd3dde9); v.sym = false; v.box(-1, 5, 4, 2, 4, 1, 0xe63946).box(-2, 6, 4, 4, 2, 1, 0xe63946).box(-5, 2, -4, 10, 1, 8, 0xffd23f); } },
  { id: 'dino', nama: 'Kostum dino', harga: 300, lengan: 0x4fbf62, kaki: 0x4fbf62, sarung: 0x38a04c, sepatu: 0x38a04c, f: v => { jas(v, 0x4fbf62); v.box(-3, 2, 4, 6, 6, 1, 0xe4ffd9); for (let i = 0; i < 4; i++) v.box(-1, 8 - i * 2, -6, 2, 2, 2, 0xffd23f); } },
  { id: 'angkasa', nama: 'Baju angkasa', harga: 320, lengan: 0xf4f8fd, kaki: 0xf4f8fd, sarung: 0x3a80db, sepatu: 0x3a80db, f: v => { v.rb(-5, 1, -5, 10, 10, 10, 0xf4f8fd); v.box(-3, 4, 5, 6, 4, 1, 0xb9c6d6).set(-2, 6, 6, 0xff5d5d + NYALA).set(0, 6, 6, 0x58d68d + NYALA).set(2, 6, 6, 0x37e0ff + NYALA).box(-5, 2, -5, 10, 1, 10, 0xff8a2b); } },
  { id: 'robot', nama: 'Zirah robot', harga: 350, lengan: 0x7fa8d6, kaki: 0x5f86b3, sarung: 0xff8a2b, sepatu: 0xff8a2b, f: v => { v.rb(-6, 2, -5, 12, 9, 10, 0x7fa8d6); v.box(-3, 5, 5, 6, 4, 1, 0x1c2b45).box(-2, 6, 6, 4, 2, 1, 0x37e0ff + NYALA).box(-6, 2, -5, 12, 1, 10, 0xff8a2b).box(-2, 9, -6, 4, 2, 1, 0xff8a2b); } }
];
// barang di punggung; titik nol = tengah punggung
const PUNGGUNG = [
  { id: 'none', nama: 'Kosong', harga: 0 },
  { id: 'ransel', nama: 'Ransel', harga: 80, f: v => { v.rb(-4, -4, -4, 8, 8, 4, 0xff8a2b); v.box(-3, -3, -5, 6, 3, 1, 0xf2701a).box(-1, -1, -6, 2, 1, 1, 0xffd23f).box(-3, 4, -3, 6, 1, 2, 0x8a5a33); } },
  { id: 'jubah', nama: 'Jubah merah', harga: 120, f: v => { for (let i = 0; i < 11; i++) v.box(-4 - (i >> 2), 3 - i, -1 - (i >> 2), 8 + (i >> 2) * 2, 1, 1, i === 10 ? 0xffd23f : 0xe63946); } },
  { id: 'cangkang', nama: 'Tempurung', harga: 150, f: v => { v.ell(0, 0, 0, 6, 6.5, 5, (x, y) => (Math.abs(x) + (y + 8)) % 4 === 0 ? 0x2f7d4a : 0x4fae62, (x, y, z) => z < 0); v.rb(-6, -7, -1, 12, 13, 1, 0xf2cf86); } },
  { id: 'gitar', nama: 'Gitar', harga: 160, f: v => { for (let i = 0; i < 18; i++) v.box(-6 + Math.round(i * .7), -7 + i, -2, 2, 1, 1, i > 15 ? 0x3f2c1d : 0x8a5a33); lingkar(v, -4, -5, 4, -3, 2, 0xd9843a); lingkar(v, -1, -1, 3, -3, 2, 0xd9843a); lingkar(v, -3, -4, 1.5, -4, 1, 0x3f2c1d); } },
  { id: 'kupu', nama: 'Sayap kupu-kupu', harga: 200, f: v => { v.sym = true; for (let x = 1; x < 11; x++) for (let y = -7; y < 9; y++) { const a = Math.hypot(x - 6, y - 4) < 4.6, c = Math.hypot(x - 5, y + 3.5) < 3.4; if (a || c) v.set(x, y, -1, Math.hypot(x - 6, y - 4) < 2 ? 0xfff6c0 : a ? 0xff8fc4 : 0x9775fa); } v.box(1, -2, -1, 1, 4, 1, DK); } },
  { id: 'jet', nama: 'Tas roket', harga: 260, f: v => { v.sym = true; v.rb(0, -4, -5, 5, 9, 5, 0xdfe7f2); v.box(1, 5, -4, 3, 2, 3, 0xe63946).box(1, -6, -4, 3, 2, 3, 0x4a5876).box(2, -9, -3, 1, 3, 1, 0xffb02e + NYALA).box(1, -7, -4, 3, 1, 3, 0xff6a2b + NYALA); v.sym = false; v.box(-1, -2, -6, 2, 4, 1, 0x3a80db); } },
  { id: 'naga', nama: 'Sayap naga', harga: 320, f: v => { v.sym = true; for (let x = 1; x < 13; x++) { const t = Math.round(3 + Math.sin(x * .26) * 5), h = 9 - Math.abs(x % 4 - 2) * 2 - (x >> 2); v.box(x, t - Math.max(2, h), -1, 1, Math.max(2, h), 1, x % 4 === 0 ? 0x7a2f9e : 0xa55bd1).box(x, t, -2, 1, 1, 2, 0x5c2080); } } }
];
// barang di tangan kanan; titik nol = telapak
const TANGAN = [
  { id: 'none', nama: 'Kosong', harga: 0 },
  { id: 'bendera', nama: 'Merah putih', harga: 50, f: v => v.box(0, -3, 0, 1, 16, 1, 0x8a5a33).box(1, 10, 0, 8, 3, 1, 0xe63946).box(1, 7, 0, 8, 3, 1, 0xffffff) },
  { id: 'balon', nama: 'Balon', harga: 60, f: v => { v.box(0, 0, 0, 1, 14, 1, 0xdfe7f2).ell(0, 18, 0, 5, 5.6, 5, (x, y) => x < -1 && y > 19 ? 0xffb3c0 : 0xff5d7a).box(0, 12, 0, 1, 1, 1, 0xd1415c); } },
  { id: 'lolipop', nama: 'Lolipop', harga: 70, f: v => { v.box(0, -2, 0, 1, 10, 1, 0xffffff); lingkar(v, .5, 12, 4.6, 0, 2, (x, y) => Math.floor(Math.hypot(x, y - 11.5) + Math.atan2(y - 11.5, x) * .8 + 9) & 1 ? 0xff7ab0 : 0xfff0f6); } },
  { id: 'lampion', nama: 'Lentera', harga: 100, f: v => { v.box(0, 0, 0, 1, 1, 7, 0x8a5a33); v.rb(-2, -6, 4, 5, 6, 5, 0xffd23f); v.box(-1, -5, 8, 3, 4, 1, 0xfff6c0 + NYALA).box(-1, 0, 5, 3, 1, 3, 0x8a3b12); } },
  { id: 'sihir', nama: 'Tongkat sihir', harga: 130, f: v => { v.box(0, -3, 0, 1, 13, 1, 0x5b48b8); bintangV(v, 9, 0, 0xffe066 + NYALA, 2); } },
  { id: 'pedang', nama: 'Pedang kayu', harga: 140, f: v => v.box(0, -2, 0, 2, 3, 2, 0x5a3d2a).box(-2, 1, 0, 6, 1, 2, 0xffd23f).box(0, 2, 0, 2, 11, 2, 0xd9a05f).box(0, 13, 0, 1, 1, 2, 0xd9a05f) },
  { id: 'beliung', nama: 'Beliung kristal', harga: 180, f: v => { v.box(0, -3, 0, 1, 14, 2, 0x8a5a33); for (let i = -6; i < 7; i++) v.box(i, 11 - Math.floor(i * i * .09), 0, 1, 2, 2, (i & 1 ? 0x5ce1ff : 0x9cf0ff) + NYALA); } },
  { id: 'raket', nama: 'Raket', harga: 90, f: v => { v.box(0, -3, 0, 1, 9, 1, 0x3a80db); lingkar(v, .5, 10, 4.6, 0, 1, (x, y) => Math.hypot(x, y - 9.5) > 3.4 ? 0xe63946 : 0xffffff, (x, y) => Math.hypot(x, y - 9.5) > 3.4 || (x + y) & 1); } }
];
const BULU = [
  { id: 'none', nama: 'Oren', harga: 0, O: 0xf79a3e, C: 0xfff1dc, D: 0xd9742a },
  { id: 'abu', nama: 'Abu', harga: 100, O: 0x9aa5b8, C: 0xf4f7fb, D: 0x6f7c93 },
  { id: 'susu', nama: 'Putih susu', harga: 100, O: 0xfffaf0, C: 0xffffff, D: 0xe8d9c0 },
  { id: 'malam', nama: 'Hitam', harga: 120, O: 0x3a3f52, C: 0xf4f7fb, D: 0x262a3a },
  { id: 'telon', nama: 'Belang tiga', harga: 200, O: (x, y, z) => { const q = Math.sin(x * .7 + z * .4) + Math.cos(y * .6 - z * .5 + x * .2); return q > .8 ? 0x3a3f52 : q > -.2 ? 0xfffaf0 : 0xf79a3e; }, C: 0xffffff, D: 0xf79a3e },
  { id: 'permen', nama: 'Permen', harga: 220, O: 0xff9ec9, C: 0xfff0f7, D: 0x9ec5ff },
  { id: 'langit', nama: 'Langit', harga: 220, O: 0x5cb8f5, C: 0xeaf7ff, D: 0x2f86d6 },
  { id: 'emas', nama: 'Emas', harga: 500, O: (x, y, z) => (x * 3 + y * 5 + z * 7) % 9 ? 0xffc928 : 0xfff0a0 + NYALA, C: 0xfff6cc, D: 0xe39d14 },
  { id: 'pelangi', nama: 'Pelangi', harga: 700, O: (x, y) => [0xf0475a, 0xff9a3c, 0xffd23f, 0x58c46a, 0x3fb9f2, 0x9775fa][((y + 20) >> 1) % 6], C: 0xffffff, D: 0x6a7fe0 }
];
// tiap rak: kunci simpanan, judul, isi. Barang selain topi disimpan di S.punya dengan awalan raknya, jadi id boleh sama
const RAK = [['topi', 'Topi', TOPI], ['baju', 'Baju', BAJU], ['punggung', 'Punggung', PUNGGUNG], ['tangan', 'Tangan', TANGAN], ['bulu', 'Bulu', BULU]];
const gaya = () => ({ baju: 'none', punggung: 'none', tangan: 'none', bulu: 'none', ...(S.pakai || {}), topi: S.topi || 'none' });
const kunciRak = (rak, id) => rak === 'topi' || id === 'none' ? id : rak + ':' + id, milik = (rak, id) => id === 'none' || S.punya.includes(kunciRak(rak, id));
const barang = (rak, id) => { const l = RAK.find(r => r[0] === rak)[2]; return l.find(q => q.id === id) || l[0]; };
const pakaiBarang = (rak, id) => { if (rak === 'topi') S.topi = id; else S.pakai = { ...(S.pakai || {}), [rak]: id }; save(); };
const kunciGaya = (g = gaya()) => RAK.map(r => g[r[0]]).join('-');

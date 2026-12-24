// Peta petualangan: satu pulau balok per dunia, delapan level per pulau.
const JALUR = [[-2.6, 7.2], [.6, 6], [3, 3.9], [.9, 1.8], [-2.4, .6], [-2.6, -2.2], [.4, -3.8], [2, -7]];
function langitDunia(sc, b, near = 38, far = 95) { sc.fog = new THREE.Fog(b.kabut, near, far); sc.add(sky(...b.langit)); hiasTema(sc); return b.gelap ? sun(sc, 0xe6e6ff, 2.5, 6, 14, 10, 14, 0xd6ccff, 0x8a7cd0, 2.3) : sun(sc, 0xfff0d2, 2.4, 7, 14, 9, 14, 0xf2faff, 0xb8c79a, 1.75); }
let sapa = true; // sapa nama anak sekali tiap mulai main
const hiasan = (b, i) => DUNIA[b.deco[i % b.deco.length]]();
const kembangV = () => vm('kembangikon', .1, v => { for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; for (let r = 3; r < 9; r += 2) v.box(Math.round(Math.cos(a) * r), 7 + Math.round(Math.sin(a) * r), 0, 2, 2, 2, [0xffd23f, 0xff6f91, 0x5ce1ff][(r - 3) / 2 % 3] + NYALA); } v.box(0, 7, 0, 2, 2, 2, 0xffffff + NYALA); });
// level lama yang sekarang punya permainan baru, belum dicoba
const permainanBaru = L => !!MAINAN[L.adegan] && !(S.coba || {})[L.adegan];
SC.peta = arg => {
  const W0 = Math.floor((S.maju - 1) / PER), w = arg === undefined ? W0 : clamp(arg, 0, W0 + 1), b = BIO[bioKe(w)], sc = new THREE.Scene(), cam = mkCam(29, 40); langitDunia(sc, b);
  // tanah balok, tinggi rumput 0
  const v = new Vox(), P = JALUR.map(p => V(p[0], 0, p[1])), s = .5, jarak = (x, z) => { let m = 9; for (let i = 0; i < P.length - 1; i++) { const a = P[i], c = P[i + 1], dx = c.x - a.x, dz = c.z - a.z, t = clamp(((x - a.x) * dx + (z - a.z) * dz) / (dx * dx + dz * dz), 0, 1); m = Math.min(m, Math.hypot(x - a.x - dx * t, z - a.z - dz * t)); } return m; };
  const tepi = (x, z) => ((x / 6.6) ** 2 + ((z - .2) / 10.6) ** 2) + Math.sin(x * 1.3 + w) * .05 + Math.sin(z * 1.1 + w * 2) * .06;
  // gundukan kecil; hiasan dan Mono tidak boleh ditaruh di dalamnya
  const TM = [2.9, 8], gundukX = (x, z, e, d) => Math.hypot((x + .5) * s - TM[0], (z + .5) * s - TM[1]) > 1.6 && e < .97 && e > .5 && d > 1.9 && Math.sin(x * .7 + w) + Math.cos(z * .6 - w) > 1.15, gunduk = (X, Z) => gundukX(Math.floor(X / s), Math.floor(Z / s), tepi((Math.floor(X / s) + .5) * s, (Math.floor(Z / s) + .5) * s), jarak((Math.floor(X / s) + .5) * s, (Math.floor(Z / s) + .5) * s)), rata = (X, Z, r = .6) => ![[0, 0], [r, r], [-r, r], [r, -r], [-r, -r], [r, 0], [-r, 0], [0, r], [0, -r]].some(([a, b]) => gunduk(X + a, Z + b) || tepi(X + a, Z + b) > .93);
  for (let x = -15; x < 15; x++) for (let z = -24; z < 24; z++) { const X = (x + .5) * s, Z = (z + .5) * s, e = tepi(X, Z), d = jarak(X, Z); for (let y = 0; y > -9; y--) if (e < 1 - Math.max(0, -y - 2) * .09) v.set(x, y - 1, z, y === 0 ? (d < .62 ? b.jalan : b.top[(x + z) & 1]) : b.tanah[(x * 3 + y + z * 2) & 1]); if (gundukX(x, z, e, d)) v.set(x, 0, z, b.top[(x + z + 1) & 1]); }
  sc.add(voxOwn(v, s));
  const wg = new THREE.CircleGeometry(90, 40); wg.rotateX(-Math.PI / 2); wg.userData.own = true; const air = new THREE.Mesh(wg, new THREE.MeshLambertMaterial({ color: b.air })); air.position.y = -2.6; sc.add(air); sc.userData.air = -2.6;
  // hiasan
  const kos = []; let k0 = 0; while (kos.length < 34 && k0++ < 1500) { const x = rnd(-6, 6), z = rnd(-9.6, 10); if (tepi(x, z) < .84 && jarak(x, z) > 1.35 && Math.hypot(x - TM[0], z - TM[1]) > 1.7 && rata(x, z) && !kos.some(p => Math.hypot(p[0] - x, p[2] - z) < 1.05)) kos.push([x, 0, z, rnd(.75, 1.1), Math.floor(rnd(4)) * Math.PI / 2]); }
  // jangan ada pohon tinggi tepat di depan jalur (menutupi level)
  const aman = kos.filter(p => !P.some(q => Math.abs(q.x - p[0]) < 2 && p[2] > q.z - .3 && p[2] - q.z < 3.1)), rendah = kos.filter(p => !aman.includes(p)); const tinggi = [aman.filter((_, i) => i % 3 === 0), aman.filter((_, i) => i % 3 === 1), aman.filter((_, i) => i % 3 === 2)];
  [hiasan(b, 0), hiasan(b, 1), hiasan(b, 3)].forEach((m, i) => { if (tinggi[i].length) sc.add(scatter(m, tinggi[i])); }); if (rendah.length) sc.add(scatter(DUNIA[b.rendah || 'bunga'](), rendah, false));
  [[-12, -1.5, -13], [12.4, -1.3, -15], [-13, -1.7, 1], [12.8, -1.5, 3]].forEach((p, i) => { const g = grp(pulauV(b)); g.userData.pulau = 1; at(g, p[0], p[1], p[2], .95); // berdiri di laut, bukan melayang
    const ht = bendaTema(i), h = ht || hiasan(b, i * 2); if (ht) h.scale.setScalar(1.45); h.position.y = 0; g.add(h); sc.add(g); });
  const cl = []; for (let i = 0; i < 9; i++) { const a = awan(b.gelap ? 0x5a4d94 : 0xffffff); at(a, rnd(-20, 20), rnd(3, 7), rnd(-34, -20), rnd(.8, 1.5)); a.userData.v = rnd(.2, .5); sc.add(a); cl.push(a); }
  // level
  const nd_ = P.map((p, i) => {
    const L = level(w * PER + i + 1), n = L.n, buka = n <= S.maju, st = bintangLv(n), kini = n === S.maju, bos = L.tipe === 'bos', c = !buka ? 0xdfe5ec : kini ? 0xffcf33 : st === 3 ? 0x2ec4b6 : 0x5aa9ff, c2 = new THREE.Color(c).multiplyScalar(.72).getHex(), z = bos ? 9 : 7;
    const g = grp(vm('pad' + c + bos, .13, v => { v.rb(-z, 0, -z, z * 2, 2, z * 2, c2); v.rb(-z, 1, -z, z * 2, 2, z * 2, c); })); g.position.copy(p); const t = textMesh(String(n), bos ? 1.15 : .95, JUDUL, buka ? (kini ? '#5b3d00' : '#ffffff') : '#5f6d84', n > 99 ? 2 : 1); t.rotation.x = -Math.PI / 2; t.position.y = .41; g.add(t);
    const IK = { pancing: () => ikanV(n % 5), warung: () => benda('roti'), menara: () => bataV(0x5a8dff), ketapel: () => balonV(0xf0475a), kembang: kembangV, jungkat: kantongV, kartu: () => vm('kartukecil', .09, v => v.rb(-6, 0, -1, 12, 15, 2, 0x3a80db).rb(-2, -1, 1, 12, 15, 2, 0xffffff).box(2, 4, 3, 4, 4, 1, 0xffd23f)), kejar: mahkotaV, bayangan: mahkotaV, perahu: mahkotaV }, SK = { pancing: .62, warung: .7, menara: .52, ketapel: .42, kembang: .75, jungkat: .85, kartu: .75, kejar: 1.1, bayangan: 1.1, perahu: 1.1 };
    const ic = IK[L.adegan] ? IK[L.adegan]() : { baca: () => benda('buku'), nulis: pensilV, nulisA: pensilV, ngaji: () => lentera(0xff7a45, 0), ucapB: balonKata, ucapN: balonKata, hitung: () => buahV(0), bos: mahkotaV }[L.tipe](); const ig = grp(ic); ic.scale.setScalar(SK[L.adegan] || (L.tipe === 'ngaji' ? .5 : L.tipe === 'baca' ? .55 : bos ? 1.1 : .6)); if (L.adegan === 'ketapel') ic.position.y = .5; if (L.adegan === 'ngaji') ic.position.y = .5; ig.position.set(0, bos ? 1.7 : 1.35, -.2); if (buka) g.add(ig); const br = buka && !kini && st && permainanBaru(L) ? textMesh('Baru', .62, JUDUL, '#ffffff', 2, '#f0475a') : null; if (br) { br.position.set(.75, 2.1, .4); br.renderOrder = 5; g.add(br); }
    if (st) for (let q = 0; q < 3; q++) { const b_ = q < st ? bintang() : vm('bintang0', .09, v => bintangV(v, -4, -1, 0xc4ccd8)); at(b_, (q - 1) * .52, .3, bos ? 1.35 : 1.08, .52); b_.rotation.x = -.6; g.add(b_); }
    const h = new THREE.Mesh(geo('hit', () => new THREE.SphereGeometry(1.25, 8, 6)), new THREE.MeshBasicMaterial({ visible: false })); h.position.y = .7; h.userData.n = n; g.add(h); sc.add(g); return { g, ig, h, n, L, buka, kini };
  });
  const di = clamp(S.maju - 1 - w * PER, 0, PER - 1), K = Oyen(); let pos = W0 === w ? di : 0; at(K.g, P[pos].x, .4, P[pos].z + .1, .78); sc.add(K.g);
  // Mono yang sudah jadi teman berkeliaran di pulaunya
  const kb = []; if (w < 6) for (let i = 0; i < 4; i++) { const id = monokDunia(w, i); if (!S.monok.includes(id) || id === S.teman) continue; const k = Monok(id, .62), q = pick(kos.filter(p => jarak(p[0], p[2]) > 1.5 && p[2] > -6)) || [0, 0, 9]; at(k.g, q[0] + .7, 0, q[2] + .5); k.tuju = null; k.tidur = rnd(1, 5); sc.add(k.g); kb.push(k); }
  const tm = S.teman !== null ? Monok(S.teman, .55) : null; if (tm) { tm.g.position.copy(K.g.position).add(V(.95, -.38, .75)); sc.add(tm.g); } let jalan = false, idle = 0, camT = 0, sx = 0, diam = 0;
  // tamu harian menunggu di tepi pulau, dengan tanda seru di atas kepalanya
  const th = tamuHariIni(), tamu = w === W0 && AKU() && S.maju > 1 && !th.sudah ? Monok(th.id, .72, 0) : null; let seru = null; if (tamu) { at(tamu.g, TM[0], 0, TM[1]); sc.add(tamu.g); seru = textMesh('!', 1.1, JUDUL, '#ffffff', 1, '#ff5d3a'); sc.add(seru); }
  const ke = async n => { // lompat dari level ke level
    if (jalan) return; jalan = true; const t = n - w * PER - 1; while (pos !== t) { const nx = pos + Math.sign(t - pos), a = K.g.position.clone(), c = P[nx]; K.g.rotation.y = Math.atan2(c.x - a.x, c.z - a.z); K.mode = 'jump'; A.hop(); await tween(Math.abs(t - pos) > 3 ? .2 : .36, e => { K.g.position.set(lerp(a.x, c.x, e), .4 + Math.sin(e * Math.PI) * 1.3, lerp(a.z, c.z + .1, e)); }, E.lin); pos = nx; } K.mode = 'idle'; K.g.rotation.y = 0; K.squash(.7); FX.burst(K.g.position, 6, 0xffffff, 2, .1); jalan = false; UI.kartu(nd_[t].L);
  };
  return {
    scene: sc, cam, k: K, w, ke, nodes: nd_,
    start() { A.music('peta'); UI.peta(w, W0); if (waktuHabis() && document.body.classList.contains('main')) { UI.istirahat(); return; } tween(1.3, t => { camT = t; }, E.io); if (S.tumbuh && A.ctx) { wait(.8).then(() => S.tumbuh && go('tumbuh', S.tumbuh)); return; } if (A.ctx) A.say(tamu ? 'u_tamu' : 'u_peta'); if (sapa && AKU() && document.body.classList.contains('main')) { UI.toast('Halo, ' + AKU().nama + '! Ayo main!'); sapa = false; UI.kabarBaru(); } },
    down(x) { sx = x; idle = diam = 0; UI.jari(false); },
    up(x, y, dx, dy) {
      if (jalan) return; if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.5) return UI.geserDunia(w - Math.sign(dx)); const r = cast(x, y); if (r.intersectObject(K.g, true)[0]) { A.hop(); K.squash(.6); }
      if (tamu) { const q = tamu.g.position.clone().add(V(0, .9, 0)).project(cam); if (Math.hypot((q.x + 1) / 2 * W - x, (1 - q.y) / 2 * H - y) < 40) { tamu.hop(); return UI.kartuTamu(); } }
      const q = kb.find(k => r.intersectObject(k.g, true)[0]); if (q) { q.hop(); A.tap(); UI.toast(infoMonok(q.i).nama + ': ' + MONOK[q.i].ket); return; }
      const h = r.intersectObjects(nd_.map(n => n.h), false)[0]; if (!h) { const q = r.intersectObject(sc, true).find(o => o.object.visible && o.distance < 90); if (q) { const basah = q.point.y < -1.5; A.s(basah ? 'air' : 'pop', { v: .6, r: rnd(.85, 1.25) }); FX.burst(q.point, 9, basah ? [0xffffff, 0x9fe4ff] : [b.top[0], 0xffffff], 4, .14); if (tm && !basah) tm.hop(); } return; } const n = nd_.find(q => q.h === h.object); if (!n.buka) { A.no(); A.say('u_terkunci'); tween(.4, e => { n.g.rotation.z = Math.sin(e * 16) * .09 * (1 - e); }, E.lin); return; } ke(n.n);
    },
    key(q) { if (q === 'Enter') ke(nd_[clamp(S.maju - 1 - w * PER, 0, 7)].n); if (q === 'ArrowLeft') UI.geserDunia(w - 1); if (q === 'ArrowRight') UI.geserDunia(w + 1); },
    update(dt, T) {
      K.update(dt); if (tamu) { tamu.update(dt); tamu.g.rotation.y = Math.sin(T * .8) * .35; seru.position.set(TM[0], 2.1 + Math.abs(Math.sin(T * 4)) * .25, TM[1]); seru.quaternion.copy(cam.quaternion); }
      // anak diam sebentar? jari menunjuk level berikutnya, supaya dia tahu harus ke mana
      diam += dt; const kn = nd_.find(q => q.kini); if (diam > 4 && kn && !jalan && $('#modal').hidden && document.body.classList.contains('main')) { const q = kn.g.position.clone().add(V(.25, .3, .5)).project(cam); UI.jari(true, (q.x + 1) / 2 * W, (1 - q.y) / 2 * H + Math.abs(Math.sin(T * 3.2)) * 12); } else UI.jari(false);
      idle += dt; if (idle > 16 && A.ctx && $('#modal').hidden) { idle = 0; A.say('u_peta'); }
      nd_.forEach((n, i) => { n.ig.rotation.y = Math.sin(T * 1.2 + i) * .5; n.ig.position.y = (n.L.tipe === 'bos' ? 1.7 : 1.25) + Math.sin(T * 2 + i) * .08; n.ig.visible = pos !== i; if (n.kini) { const q = 1 + Math.sin(T * 5) * .04; n.g.scale.set(q, 1, q); } });
      if (tm) { tm.update(dt); const p = K.g.position; tm.g.position.x = damp(tm.g.position.x, p.x + .95, 7, dt); tm.g.position.z = damp(tm.g.position.z, p.z + .75, 7, dt); tm.mode = jalan ? 'run' : 'idle'; if (!jalan) tm.b.position.y *= .92; }
      kb.forEach(k => { k.update(dt); k.tidur -= dt; if (k.tuju) { const d = k.tuju.clone().sub(k.g.position); d.y = 0; const L = d.length(); if (L < .1) { k.tuju = null; k.mode = 'idle'; k.b.position.y = 0; k.tidur = rnd(2, 6); } else { k.g.position.addScaledVector(d.normalize(), Math.min(L, 1.1 * dt)); k.g.rotation.y = Math.atan2(d.x, d.z); } } else if (k.tidur < 0) { for (let i = 0; i < 9; i++) { const a = rnd(6.28), x = k.g.position.x + Math.cos(a) * 1.6, z = k.g.position.z + Math.sin(a) * 1.6; if (tepi(x, z) < .75 && jarak(x, z) > 1.1 && rata(x, z, .4)) { k.tuju = V(x, 0, z); k.mode = 'run'; break; } } k.tidur = 2; } else k.g.rotation.y = damp(k.g.rotation.y, 0, 3, dt); });
      cl.forEach(c => { c.position.x += c.userData.v * dt; if (c.position.x > 24) c.position.x = -24; }); air.position.y = -2.6 + Math.sin(T) * .06;
      const e = 1 - camT; cam.position.set(e * 5, 23 + e * 7, 19 + e * 6); cam.lookAt(0, -.4, -.1);
    }
  };
};

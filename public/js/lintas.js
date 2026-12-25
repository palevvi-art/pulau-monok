// Pembuka dan layar pindah: semuanya adegan 3D hidup yang memakai kamera dan cahaya sendiri.
// Adegan ini jalan di atas adegan game (TRS di core.js), jadi game di belakangnya diam sampai layarnya terbuka.
const langitTR = (b, near = 34, far = 95) => { const sc = new THREE.Scene(); langitDunia(sc, b, near, far); return sc; };
const awanTR = (sc, b, n, x0, x1, z0, z1, y0 = -4, y1 = 8) => Array.from({ length: n }, (_, i) => { const a = awan(b.gelap ? 0x5a4d94 : 0xffffff); at(a, lerp(x0, x1, (i + rnd(.8)) / n), rnd(y0, y1), rnd(z0, z1), rnd(.7, 1.4)); sc.add(a); return a; });
const pulauTR = (b, x, y, z, s, h = [0, 1]) => { const g = grp(pulauV(b)); at(g, x, y, z, s); h.forEach((k, i) => g.add(at(hiasan(b, k), i ? 1.5 : -1.5, 0, i ? -1.2 : -1, .8))); return g; };
const langkahKe = (t, a, b) => clamp((t - a) / (b - a), 0, 1);

/* ---------- pembuka: pulau kecil berputar pelan ---------- */
function layarPembuka() {
  const b = BIO[0], sc = langitTR(b, 40, 110), cam = mkCam(36, 40), K = Oyen(), pl = grp(), T3 = 20; let T = 0, maju = 0, turun = -1;
  pl.add(vm('pulaubuka', .16, v => { for (let x = -T3; x < T3; x++) for (let z = -T3; z < T3; z++) { const d = Math.hypot(x + .5, z + .5) / T3 + Math.sin(x * .7 + z * .5) * .03; if (d >= 1) continue; for (let y = 0; y > -3; y--) v.set(x, y - 1, z, (x >> 1) + (z >> 1) & 1 ? 0x8bdc5f : 0x7ccd50); for (let y = -3; y > -17; y--) if (d < 1 - (-y - 3) * .07 - ((x * 5 + z * 3) & 1) * .05) v.set(x, y - 1, z, (x >> 1) + (y >> 1) & 1 ? 0xb9743f : 0xa86536); } }));
  pl.add(at(rumahV({ m: 'jamur', a: 0, d: 0 }), 1.75, 0, -1.25, .82), at(hiasan(b, 0), -1.9, 0, -1.2, .85), at(hiasan(b, 0), .1, 0, -2.4, .6)); [[-2.6, .4], [2.6, .6], [.9, 2.7], [-1.2, 2.6], [-.9, -2.2]].forEach(([x, z]) => pl.add(at(hiasan(b, 1), x, 0, z, .8)));
  (sc.userData.terbang || []).forEach(o => { if (o.userData.w === 'pelangi') o.visible = false; }); // supaya logo tetap terbaca
  sc.add(pl); at(K.g, 0, 0, .35, 1); pl.add(K.g);
  const id = [...new Set([...(S.monok || []), 0, 2, 5, 1, 6])].slice(0, 5), mn = id.map((k, i) => { const a = [.55, 2.5, 1.57, 3.6, 5.8][i], m = Monok(k, .62), g = m.g; at(g, Math.cos(a) * 2.25, 0, Math.sin(a) * 2.25); g.rotation.y = Math.PI / 2 - a; g.visible = false; pl.add(g); return { m, g, s: g.scale.x, t: -1 }; });
  const bl = grp(balonUdaraV()); bl.scale.setScalar(.42); sc.add(bl); const aw = awanTR(sc, b, 9, -13, 13, -16, -7, -6, 5), dekat = [at(awan(), -4.6, -4.6, 1.5, .8), at(awan(), 4.4, -5.4, 2.5, .9)]; sc.add(...dekat);
  return {
    scene: sc, cam, jenis: 'pembuka', maju(p) { maju = Math.max(maju, p); }, pergi() { if (turun < 0) turun = 0; },
    update(dt) {
      T += dt; K.update(dt); K.mode = turun >= 0 ? 'jump' : T % 5 < 2.2 ? 'cheer' : 'idle'; const y = T * .28; pl.rotation.y = tenang() ? 0 : y; K.g.rotation.y = -pl.rotation.y + Math.sin(T * .7) * .22; pl.position.y = Math.sin(T * 1.3) * .12;
      mn.forEach((o, i) => { if (o.t < 0) { if (maju >= (i + 1) / mn.length * .95 && T > .35 + i * .28) { o.t = 0; o.g.visible = true; } else return; } o.t += dt; const k = Math.min(1, o.t / .45); o.g.scale.setScalar(Math.max(.01, o.s * E.back(k))); o.m.mode = (T + i * .9) % 4 < 1.2 ? 'cheer' : 'idle'; o.m.update(dt); });
      const a = T * .42 + 2.4; bl.position.set(Math.cos(a) * 4.7, 2.3 + Math.sin(T * .9) * .3, Math.sin(a) * 4 - .6); aw.forEach((q, i) => { q.position.x += dt * (.18 + (i % 3) * .08); if (q.position.x > 14) q.position.x = -14; }); dekat.forEach((q, i) => { q.position.x += Math.sin(T * .5 + i) * dt * .2; });
      let z = 15.8, cy = 3.4, ly = .75; if (turun >= 0) { turun += dt; const k = E.io(Math.min(1, turun / .75)); z = lerp(z, 7.2, k); cy = lerp(cy, 1.8, k); ly = lerp(ly, 1.1, k); } cam.position.set(0, cy, z); cam.lookAt(0, ly, 0);
    }
  };
}

/* ---------- layar pindah ---------- */
const WPORTAL = [0x2f9cf0, 0x12a5b8, 0x7d5cf0, 0x2f9e62, 0xf06fa3, 0xff8a2b];
const LINTAS = {
  // Oyen melompat masuk portal, kamera ikut masuk
  portal(b, i) {
    const w = WPORTAL[i], sc = langitTR(b), cam = mkCam(36, 42), K = Oyen(), g = grp(), pt = grp(); cam.near = .1; /* kameranya masuk ke portal */ sc.add(g); awanTR(sc, b, 6, -12, 12, -18, -10, 0, 8); g.add(at(pulauV(b), 0, 0, .6, 1.25), at(hiasan(b, 0), -2.6, 0, -.4, .85), at(hiasan(b, 1), 2.6, 0, .1, .9));
    const cin = vm('cincin', .16, v => { for (let x = -13; x < 13; x++) for (let y = -13; y < 13; y++) { const r = Math.hypot(x + .5, y + .5); if (r < 12.6 && r > 9.6) v.box(x, y, -2, 1, 1, 4, r > 11.6 ? 0xffc928 : ((Math.atan2(y + .5, x + .5) + 3.1416) / 6.2832 * 16 | 0) & 1 ? 0xffffff : 0xffe27a); } }), pus = [0, 1, 2].map(k => at(vm('pusar' + i + k, .16, v => { for (let x = -10; x < 10; x++) for (let y = -10; y < 10; y++) { const r = Math.hypot(x + .5, y + .5), a = Math.atan2(y + .5, x + .5); if (r < 9.8 && (!k || Math.sin(a * 3 + r * .75 + k * 2) > .15 && r > 1 + k)) v.set(x, y, 0, (k ? new THREE.Color(w).lerp(new THREE.Color(0xffffff), k * .28).getHex() : w) + NYALA); } }, false), 0, 0, -.09 + k * .085));
    pt.add(cin, ...pus); at(pt, 0, 2.15, -.6); g.add(pt); at(K.g, 0, 0, 2.3, .95); g.add(K.g);
    return { scene: sc, cam, lama: .92, tutup: 'portal', warna: w, update(dt, t) { K.update(dt); pus.forEach((p, k) => { p.rotation.z -= dt * (1.5 + k * 2); }); pt.scale.setScalar(lerp(.6, 1, E.back(langkahKe(t, 0, .28)))); const j = langkahKe(t, .34, .74); K.mode = t < .3 ? 'cheer' : 'jump'; K.g.rotation.y = Math.PI * E.io(langkahKe(t, .26, .42)); K.g.position.set(0, Math.sin(j * Math.PI * .72) * 1.75, lerp(2.3, -.5, j)); K.g.scale.setScalar(.95 * (1 - langkahKe(t, .62, .76))); K.g.visible = t < .76; const m = langkahKe(t, .4, 1), q = m * m * m; cam.position.set(lerp(1.5, 0, E.io(langkahKe(t, 0, .7))), lerp(3, 2.15, q), lerp(9.4, .35, q)); cam.lookAt(0, lerp(1.7, 2.15, q), -.6); } };
  },
  // lari dan lompat dari pulau ke pulau, dilihat dari samping
  lompat(b) {
    const sc = langitTR(b), cam = mkCam(36, 42), K = Oyen(), X = [-4.2, 0, 4.2, 8.4]; X.forEach((x, k) => sc.add(pulauTR(b, x, k * .35, 0, .5, [k & 1, 1]))); awanTR(sc, b, 9, -14, 20, -16, -6, -3, 9); at(K.g, 0, 0, 0, .9); sc.add(K.g); const v = V(-1, 2, 0);
    return { scene: sc, cam, lama: 1.25, tutup: 'awan', update(dt, t) { K.update(dt, 1.2); const s = clamp(t * 2.35 + .12, 0, 2.6), n = Math.floor(s), f = s - n, l = langkahKe(f, .2, .86), x = X[n] + (X[n + 1] - X[n]) * (f < .2 ? f * .9 : lerp(.18, .82, l) + langkahKe(f, .86, 1) * .18), y = lerp(n * .35, (n + 1) * .35, l) + Math.sin(l * Math.PI) * 1.5; K.mode = l > 0 && l < 1 ? 'jump' : 'run'; K.g.position.set(x, y, .3); K.g.rotation.y = 1.05; v.x = damp(v.x, x + .6, 7, dt); v.y = damp(v.y, y * .5 + 1.3, 6, dt); cam.position.set(v.x + 1, v.y + 1.5, 9.4); cam.lookAt(v.x, v.y, 0); } };
  },
  // naik balon udara bersama Mono
  balon(b) {
    const sc = langitTR(b), cam = mkCam(36, 42), K = Oyen(), g = grp(balonUdaraV()), m = Monok(S.monok.length ? S.monok[S.teman] !== undefined && S.monok.includes(S.teman) ? S.teman : S.monok[0] : 0, .5); at(K.g, -.28, .4, .1, .62); at(m.g, .42, .45, .15); g.add(K.g, m.g); sc.add(g, pulauTR(b, -3.6, -1.6, -1, .75), pulauTR(b, 6.2, .8, -3, .8)); awanTR(sc, b, 12, -12, 14, -14, -3, -3, 9); const dp = [at(awan(b.gelap ? 0x5a4d94 : 0xffffff), 5, 3.6, 3, .55), at(awan(b.gelap ? 0x5a4d94 : 0xffffff), 1, -1.6, 3.4, .6)]; sc.add(...dp);
    return { scene: sc, cam, lama: 1.7, tutup: 'awan', update(dt, t) { K.update(dt); m.update(dt); K.mode = m.mode = 'cheer'; const e = E.io(t); g.position.set(lerp(-1.6, 2.2, e), lerp(-1.4, 2.4, e), 0); g.rotation.set(0, .25 - t * .3, Math.sin(t * 5) * .06); dp.forEach(q => { q.position.x -= dt * 2.6; }); const x = g.position.x, y = g.position.y; cam.position.set(x * .8 - 1 + t * 2, y * .8 + 2.2, 13.6 - t * 2.4); cam.lookAt(x * .85, y * .85 + 1.8, 0); } };
  },
  // pindah dunia: kendaraannya mengikuti dunia yang dituju
  dunia(b, i, a) {
    const sc = langitTR(b), cam = mkCam(38, 42), K = Oyen(), g = grp(), J = 7.6, puf = [], ex = []; sc.add(g, pulauTR(a, -J - 1.2, 0, 0, 1.25), pulauTR(b, J + 1.2, 0, 0, 1.25, [0, 1])); awanTR(sc, b, 11, -16, 16, -18, -7, -3, 9); let jalur = u => [u * 2 * J - J, 0], arah = Math.PI / 2, hadap = -.35;
    const rel = f => sc.add(at(voxOwn((() => { const v = new Vox(); for (let x = -26; x < 26; x++) { const y = Math.round(f((x + 26) / 52) / .25); for (const z of [-3, 2]) v.box(x, y - 1, z, 1, 1, 1, 0x7f8fa6); if (!(x & 1)) v.box(x, y - 2, -4, 1, 1, 8, 0x8a5a33); if (x % 9 === 0) v.box(x, y - 20, -1, 1, 18, 2, b.tanah[0]); } return v; })(), .25), 0, .03, .017)), duduk = (x, y, z, s = .75) => { at(K.g, x, y, z, s); g.add(K.g); };
    const asap = c => { for (let k = 0; k < 7; k++) { const o = vm('puf' + c, .16, v => v.ell(0, 0, 0, 2, 2, 2, c), false).clone(); o.visible = false; sc.add(o); puf.push({ o, t: -k * .13 }); } };
    if (i === 0) { rel(() => 0); g.add(at(grp(vm('loko3', .1, v => lokoV(v, 0xe63946))), 0, .05, 1), at(gerbong(), 0, .05, -1.15)); duduk(0, .5, -1.15, .8); asap(0xffffff); }
    else if (i === 1) { const air = kotak(60, .4, 34, M(b.air), 0, -.75, -6); air.castShadow = false; sc.add(air); for (let k = 0; k < 14; k++) { const o = vm('buih', .16, v => v.box(-4, 0, 0, 8, 1, 1, 0xffffff), false).clone(); at(o, -12 + k * 1.8, -.5, 1.6 + (k * 37 % 5) * .7); sc.add(o); ex.push(o); } g.add(at(perahuV(), 0, -.6, 0, 1.5)); duduk(-.75, -.1, .1, .85); arah = 0; hadap = .55; jalur = u => [lerp(-3.3, 2.9, u), Math.sin(u * 14) * .12]; }
    else if (i === 2) { const f = u => Math.sin(u * Math.PI * 3) * 1.1 * Math.sin(u * Math.PI); rel(f); g.add(at(gerbong(), 0, .05, 0, 1.25)); duduk(0, .62, -.1, .85); for (let k = 0; k < 8; k++) sc.add(at(hiasan(b, 0), -9 + k * 2.6, -3.2 + (k & 1), -3.6 - (k % 3), 1.1)); jalur = u => [u * 2 * J - J, f(u)]; }
    else if (i === 3) { const X = [-3.8, 0, 3.8]; X.forEach((x, k) => { const o = grp(vm('jamurpantul', .16, v => { for (let y = -16; y < 0; y++) lingkarT(v, 2.4, y, 1, 0xfff0d8); v.ell(0, 0, 0, 9, 5, 9, (x, y, z) => Math.sin(x * .9 + z * .4) + Math.cos(z * .9 - y * .5) > 1.3 ? 0xffffff : 0xe8413c, (x, y) => y >= 0); })); at(o, x, -.8 + k * .1, 0); sc.add(o); ex.push(o); }); g.add(K.g); K.g.scale.setScalar(.95); jalur = u => { const s = Math.min(3.999, u * 4), n = Math.floor(s), f = s - n, P = [-J, ...X, J]; return [lerp(P[n], P[n + 1], f), Math.sin(f * Math.PI) * 2.3 + (n ? .05 : 0)]; }; }
    else if (i === 4) { const p = grp(balingP()); g.add(pesawatV(), at(p, 0, .65, 1.72)); ex.push(p); duduk(0, .62, -.1, .72); jalur = u => [u * 2 * J - J, Math.sin(u * Math.PI) * 2 + .5 + Math.sin(u * 9) * .15]; asap(0xffffff); }
    else { g.add(at(roketBulanV(), 0, 0, 0, .8)); duduk(0, 1.55, .95, .62); asap(0xffb02e); jalur = u => [u * 2 * J - J, Math.sin(u * Math.PI) * 3.2]; }
    const c = V(i === 1 ? -3.3 : -J, 1.4, 0);
    return { scene: sc, cam, lama: 2.6, tutup: 'awan', update(dt, t) {
      const u = E.io(clamp(t * 1.04, 0, 1)) * .55 + clamp(t * 1.04, 0, 1) * .45, [x, y] = jalur(u), [x2, y2] = jalur(Math.min(1, u + .02)), mr = Math.atan2(y2 - y, Math.max(.02, x2 - x)); K.update(dt); g.position.set(x, y, 0);
      if (i === 3) { K.mode = 'jump'; g.rotation.y = 1; ex.forEach(o => { const d = clamp(1 - Math.abs(x - o.position.x) / 1.2, 0, 1) * (y < .9 ? 1 : 0); o.scale.y = damp(o.scale.y, 1 - d * .4, 16, dt); }); }
      else if (i === 5) { K.mode = 'cheer'; g.rotation.set(0, 0, -1.15 * Math.sin(u * Math.PI)); g.position.y += .1; }
      else { K.mode = t > .8 || i === 4 ? 'cheer' : 'idle'; g.rotation.set(0, arah, 0); if (arah) g.rotation.x = -mr * (i === 2 ? .9 : .6), g.rotation.order = 'YXZ'; else g.rotation.z = Math.sin(t * 16) * .06; K.g.rotation.y = hadap - (arah ? .75 : 0); }
      if (i === 1) ex.forEach((o, k) => { o.position.x -= dt * (1.6 + (k % 3) * .5); if (o.position.x < -13) o.position.x += 26; }); if (i === 4) ex[0].rotation.z += dt * 24;
      puf.forEach(p => { p.t += dt; if (p.t < 0) return; if (p.t > .9 || !p.o.visible) { p.t = 0; p.o.visible = true; const d = i === 0 ? [.95, 1.9] : i === 4 ? [-1.6, .5] : [-.2, .2]; p.o.position.set(x + d[0], y + d[1], 0); } p.o.position.y += dt * (i === 0 ? 1.7 : i === 5 ? -.8 : .2); p.o.scale.setScalar(Math.max(.05, (i === 0 ? .5 + p.t : 1 - p.t) * 1.1)); });
      c.x = damp(c.x, x + 1, 5, dt); c.y = damp(c.y, y * .7 + 1.2, 4, dt); cam.position.set(c.x - 1.4 + t * 2.6, c.y + 2.2, lerp(12.4, 10.6, t)); cam.lookAt(c.x, c.y, 0);
    } };
  }
};
const duniaDari = (nm, arg) => nm === 'peta' ? (Number.isInteger(arg) ? arg : Math.floor((S.maju - 1) / PER)) : typeof arg === 'number' && !['taman', 'tumbuh', 'telur'].includes(nm) ? Math.floor((arg - 1) / PER) : null;
// memilih layar pindah: portal untuk level, lompat untuk pulang ke peta, balon untuk taman, kendaraan untuk dunia lain
function pilihLintas(dari, ke) {
  const wa = duniaDari(...dari), w = duniaDari(...ke), W_ = w === null ? wa === null ? Math.floor((S.maju - 1) / PER) : wa : w, i = bioKe(W_), b = BIO[i], main = ['coba', 'lapangan'];
  if (ke[0] === 'peta' && wa !== null && wa !== w) return { ...LINTAS.dunia(b, i, BIO[bioKe(wa)]), nama: `<small>Dunia ${w + 1}</small>${b.nama}` };
  if (ke[0] === 'taman' && !main.includes(dari[0]) || dari[0] === 'taman' && ke[0] === 'peta') return LINTAS.balon(BIO[0]);
  if (ke[0] === 'peta') return LINTAS.lompat(b); return LINTAS.portal(b, i);
}
// dari pembuka ke peta: kamera mendekat ke Oyen, awan menutup, lalu terbuka di peta
async function tutupPembuka() {
  if (!TRS) return; const w = $('#wipe'), cepat = LAMBAT || tenang() || document.hidden; document.body.classList.add('pindah'); busy = true; if (!cepat) { TRS.pergi(); await jedaL(420); } w.className = 'on awan'; await jedaL(340); buangTR(); size(); R.shadowMap.needsUpdate = true; R.render(G.scene, G.cam); document.body.classList.remove('pindah'); w.className = 'lepas awan'; busy = false; setTimeout(() => { if (w.className === 'lepas awan') w.className = ''; }, 520);
}

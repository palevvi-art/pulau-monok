// Jalan Suku Kata: lari sambil mengumpulkan suku kata sampai jadi satu kata.
// Makin tinggi levelnya: makin cepat, pilihan makin mirip, tulisan contoh hilang, balok mulai bertukar tempat.
const petakSuku = (() => { const m = {}; Object.values(KATA).forEach(k => k.s.forEach((s, i) => { m[s] = 's_' + k.a[i]; })); return m; })();
const BATANG = v => { for (let y = 0; y < 4; y++) for (let k = 0; k < 4; k++) if (!((y === 0 || y === 3) && (k === 0 || k === 3))) v.box(-6, y, k - 2, 12, 1, 1, 0xa0622f); for (const x of [-6, 5]) v.box(x, 1, -1, 1, 2, 2, 0xf0c48a); }, JELI = v => { v.sym = true; v.rb(0, 0, -4, 5, 6, 8, 0x74d8a6); v.rb(0, 6, -3, 3, 3, 6, 0x95e8bd); mata(v, 1, 2, 4); };
const sukuV = c => vm('suku' + c, .2, v => { v.rb(-4, -4, -2, 8, 8, 4, c); v.box(-3, -3, 2, 6, 6, 1, 0xffffff); });
const garisV = () => vm('garis', .3, v => { for (const x of [-13, 10]) v.box(x, 0, -1, 3, 17, 3, 0xffffff).box(x, 17, -1, 3, 2, 3, 0xffcf33); for (let x = -10; x < 10; x++) v.box(x, 13, 0, 1, 4, 1, (x, y) => (x >> 1) + (y >> 1) & 1 ? 0xffffff : 0xff6b4a); });
// bayangan bulat sederhana: jauh lebih ringan daripada bayangan sungguhan dan tidak bergetar saat dunia bergerak cepat
const bayanganBulat = (n = 40) => {
  if (!_t.bulat) { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 4, 32, 32, 31); g.addColorStop(0, 'rgba(20,30,60,.42)'); g.addColorStop(.6, 'rgba(20,30,60,.3)'); g.addColorStop(1, 'rgba(20,30,60,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); _t.bulat = new THREE.CanvasTexture(c); _tm.bulat = bendy(new THREE.MeshBasicMaterial({ map: _t.bulat, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 })); }
  const m = new THREE.InstancedMesh(geo('bulat', () => new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2)), _tm.bulat, n), d = new THREE.Matrix4(); m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); m.frustumCulled = false; m.renderOrder = 1; m.raycast = () => { }; let i = 0;
  return { m, mulai() { i = 0; }, taruh(x, z, r, tinggi = 0) { if (i >= n) return; const s = r * Math.max(.35, 1 - tinggi * .14); d.makeScale(s, 1, s); d.setPosition(x, .03, z); m.setMatrixAt(i++, d); }, selesai() { m.count = i; m.instanceMatrix.needsUpdate = true; } };
};
const BYG = { coin: .75, syl: 1.9, peti: 1.9, log: 2.3, jeli: 1.7, magnet: 1.3, roket: 1.3 };
SC.baca = n => {
  const L = level(n), b = BIO[L.bio], sc = new THREE.Scene(), cam = mkCam(52, 56), byg = bayanganBulat(); langitDunia(sc, b, 34, 84).castShadow = false; for (const o of sc.userData.terbang || []) if (o.userData.w === 'pelangi') o.visible = false; /* menyembul di balik kartu kata */ sc.add(byg.m); bend.value = .0022;
  const LX = 2.1, K = Oyen(); K.g.rotation.y = Math.PI; K.mode = 'run'; sc.add(K.g); const tinggiT = clamp(new THREE.Box3().setFromObject(K.g).max.y - 2.25, 0, 1.6); /* topi tinggi: tulisan ikut naik */ const tm = S.teman !== null ? Monok(S.teman, .5) : null; if (tm) { tm.g.rotation.y = Math.PI; tm.mode = 'run'; sc.add(tm.g); }
  // jalan balok: pola berulang tiap dua balok, jadi cukup digeser
  const v = new Vox(); for (let z = -96; z < 14; z++) { for (let x = -3; x < 3; x++) v.set(x, -1, z, b.jalur[Math.floor((x + 3) / 2)][(x + z) & 1]); for (const x of [-4, 3]) { v.set(x, -1, z, b.tanah[0]); v.set(x, 0, z, z & 1 ? 0xffffff : b.top[0]); } if ((z & 3) === 0) for (let x = -4; x < 4; x++) v.set(x, -2, z, b.tanah[1]); }
  const road = voxOwn(v, 1.05); sc.add(road); let geser = 0;
  const dec = []; for (let i = 0; i < 16; i++) { const aw = i % 4 === 3, o = grp(aw ? awan(b.gelap ? 0x5a4d94 : 0xffffff) : pulauV(b)); if (!aw) { const h = hiasan(b, i); h.position.set(-.8, 0, .4); h.scale.setScalar(1.35); const h2 = hiasan(b, i + 1); h2.position.set(1.3, 0, -.6); o.add(h, h2); } at(o, (i % 2 ? 1 : -1) * (aw ? rnd(9, 15) : rnd(7.6, 10.5)), aw ? rnd(-2, 5) : rnd(-2, -.5), -i * 6.4 + 4, aw ? rnd(1, 1.7) : 1); o.traverse(q => { q.castShadow = false; q.frustumCulled = false; }); sc.add(o); dec.push(o); }
  /* aturan main */
  const words = pilihBelajar(kataDunia(L.cw), k => 'baca ' + k.w, L.jumlahKata), all = [...new Set(kataDunia(L.cw).flatMap(k => k.s))];
  let wi = 0, si = 0, first = true, bersih = 0, soal = 0, dapat = 0, lane = 0, y = 0, vy = 0, sp = 0, spT = L.laju, things = [], next = 20, state = 'intro', combo = 0, stun = 0, seq = 0, isi = 0, salahKata = 0, pakai = false, magnet = 0, terbang = 0, lgk = 0, tahan = 0, busur = null, cy = 0;
  /* lompatan trampolin: tinggi dan lama di udara tetap, bintangnya digantung persis di lintasan Oyen */ const TV = 14.6, TG = 15.5, TD = 2 * TV / TG, NB = 10, ty = t => TV * t - TG / 2 * t * t, tb = i => TD * (i + 1.1) / (NB + 1.2);
  words.forEach(k => thumb(k.w, () => benda(k.w)));
  const word = () => words[wi], syl = () => word().s[si], snd = i => 's_' + word().a[i];
  const add = (o, l, z, type, ex = {}) => { o.position.set(l * LX, o.position.y, z); sc.add(o); things.push({ o, l, type, ...ex }); return o; };
  const COL = [0xff6f59, 0x2ec4b6, 0x5a8dff, 0xffb01f, 0xe86fb0];
  function gate(z) {
    const ok = syl(), beda = all.filter(s => s !== ok), mirip = beda.filter(s => s[0] === ok[0] || s.slice(1) === ok.slice(1)), jauh = beda.filter(s => !mirip.includes(s)), m = L.r < .8 ? [...shuffle(jauh), ...mirip] : [...shuffle(mirip), ...shuffle(jauh)], N = L.pilihan, jl = shuffle([-1, 0, 1]).slice(0, N).sort((a, b) => a - b), ur = acakAman([ok, ...m.slice(0, N - 1)].map((t, i) => ({ t, i })), o => o.t), ls = ur.map(o => o.i).reduce((o, i, k) => { o[i] = jl[k]; return o; }, []), id = ++seq, cs = shuffle(COL);
    ls.forEach((l, i) => { const t = i ? m[i - 1] : ok, g = grp(sukuV(cs[i])), x = textMesh(t, t.length > 3 ? 1.3 : 1.25, LATIN); x.position.z = .63; g.add(x); g.position.y = 1.1; add(g, l, z, 'syl', { t, id, ok: !i, tukar: L.r >= 2.6 }); }); first = true; soal++;
  }
  const koin = (l, z, y = .8, ex) => { const s = grp(bintang()); s.position.y = y; add(s, l, z, 'coin', ex); };
  function fill() {
    const e = Math.random(); // kejutan sesekali
    if (L.n > 1 && e < .16) { shuffle([-1, 0, 1]).slice(0, 2).forEach((l, j) => { for (let i = 0; i < 2; i++) add(grp(petiKayu()), l, -62 - j * 11 - i * 3.2, 'peti'); }); tahan = 28; isi = -6; return; }
    if (e > .84) { const l = pick([-1, 0, 1]), o = trampolinV(); o.scale.setScalar(1.05); const id = ++seq; add(o, l, -60, 'tramp', { id }); for (let i = 0; i < NB; i++) koin(l, -60 - spT * tb(i), .9 + ty(tb(i)), { busur: id, tb: tb(i) }); tahan = spT * TD + 14; isi = -spT * TD + 6; return; }
    if (L.n > 2 && e > .75 && !magnet && !terbang) { const rk = Math.random() < .5, o = grp(rk ? roketV() : magnetV()); o.position.y = .7; add(o, pick([-1, 0, 1]), -62, rk ? 'roket' : 'magnet'); if (rk) { tahan = 52; isi = -24; } return; }
    tahan = 20; const z = -62, r = Math.random(), l = pick([-1, 0, 1]), ramai = .3 + L.r * .06; for (let i = 0; i < 5; i++) { const s = grp(bintang()); s.position.y = .8 + (r < ramai ? Math.sin(i / 4 * Math.PI) * 1.5 : 0); add(s, l, z - i * 1.7, 'coin'); }
    const batang = () => { const g = grp(vm('batang', .16, BATANG)); return g; }, jeli = () => grp(vm('jeli', .13, JELI));
    if (r < ramai) add(batang(), l, z - 3.4, 'log'); else if (r < .5 + L.r * .08) { const o = pick([-1, 0, 1].filter(q => q !== l)); add(jeli(), o, z - 3, 'jeli'); if (L.r > 3) add(batang(), [-1, 0, 1].find(q => q !== l && q !== o), z - 5, 'log'); }
  }
  const hud = () => UI.kata(word(), si, L), cari = () => A.say('cari_' + word().w, .12, snd(si)); const begin = () => { salahKata = 0; hud(); state = 'run'; next = 20; cari(); };
  function ambil(t) {
    const p = t.o.position.clone(); p.z = 0; things.filter(q => q.id === t.id && q !== t).forEach(q => { q.type = 'gone'; const o = q.o, y0 = o.position.y; tween(.5, e => { o.scale.setScalar(1 - e * .95); o.position.y = y0 + e * 2; }); }); t.type = 'gone';
    if (t.ok) {
      if (first) { bersih++; catat(syl(), true); } combo++; A.ok(); FX.burst(p, 18, WARNA, 5); tween(.3, e => { t.o.scale.setScalar(1 + e * .5); t.o.visible = e < .95; }); si++; hud(); UI.slotPop(si - 1); K.squash(1.25); addStar(1); dapat++;
      if (si >= word().s.length) { state = 'jadi'; const k = word(); catat('baca ' + k.w, !salahKata); A.say(...k.a.map(a => 's_' + a), .1, 'w_' + k.w, .1, puji()); show(k); } else { A.say(snd(si - 1), .15, snd(si)); next = 16; }
    } else { const o = t.o; A.no(); stun = .7; salahKata++; K.squash(.6); tween(.6, e => { o.position.y = 1.1 + Math.sin(e * 3.14) * 2.4; o.rotation.x = e * 6.28; o.position.z -= .25; }, E.lin); if (first) catat(syl(), false); first = false; combo = 0; A.say(petakSuku[t.t], .1, ups(), snd(si)); next = 14; }
  }
  const spin = [];
  async function show(k) {
    const o = benda(k.w), r = grp(o); o.position.y = -.7; r.position.set(0, 3.1, -3.6); sc.add(r); popIn(r, 1.5, .1, .6); spin.push(r); spT = L.laju * .65; FX.burst(V(0, 3.4, -2.4), 24, WARNA, 6); await wait(3.6); await tween(.4, e => { r.scale.setScalar(1.5 * (1 - e) + .001); r.position.y = 3.1 + e * 3; }); r.removeFromParent(); wi++; si = 0; if (wi < words.length) { spT = L.laju; begin(); } else finish();
  }
  function finish() {
    state = 'finish'; magnet = 99; UI.clearCard(); add(grp(garisV()), 0, -42, 'gate'); for (let i = 0; i < 6; i++) for (const l of [-1, 0, 1]) { const s = grp(bintang()); s.position.y = .8; add(s, l, -14 - i * 3.4, 'coin'); }
  }
  const setLane = l => { l = clamp(l, lane - 1, lane + 1); l = clamp(l, -1, 1); /* selalu lewat jalur sebelahnya, tidak loncat dua jalur */ if (l !== lane) { lane = l; A.s('geser'); } }, hop = () => { if (y <= .01 && state !== 'end' && !terbang) { vy = 8.6; K.mode = 'jump'; A.hop(); K.squash(1.2); } };
  return {
    scene: sc, cam, k: K, dbg: () => ({ state, wi, si, things, lane, y, busur, terbang }), setLane, paksa: e => { const r = Math.random; let k = 0; Math.random = () => k++ ? r() : e; fill(); Math.random = r; },
    panas: () => [garisV(), bintang(), petiKayu(), trampolinV(), roketV(), magnetV(), vm('batang', .16, BATANG), vm('jeli', .13, JELI), ...COL.map(sukuV), ...words.map(k => benda(k.w)), ...all.flatMap(s => [textMesh(s, 1, LATIN)])],
    start() { A.music('lari'); UI.game('baca', L); if (L.n < 3) UI.tip(); A.say('u_bism'); wait(1.9).then(begin); },
    // geser atau ketuk jalur untuk pindah satu jalur, geser ke atas atau ketuk jalur sendiri untuk lompat
    down() { pakai = false; },
    move(x, y0) { if (pakai) return; const dx = x - PT.x, dy = y0 - PT.y; if (dy < -34 && -dy > Math.abs(dx)) { pakai = true; hop(); } else if (Math.abs(dx) > 26) { pakai = true; setLane(lane + Math.sign(dx)); } },
    up(x) { if (pakai) return; const n = x / W, l = n < .36 ? -1 : n > .64 ? 1 : 0; if (l === lane) hop(); else setLane(l); },
    key(k) { if (k === 'ArrowLeft') setLane(lane - 1); if (k === 'ArrowRight') setLane(lane + 1); if (k === 'ArrowUp' || k === ' ') hop(); },
    update(dt, T) {
      if (tm) { tm.update(dt); const e = state === 'end'; tm.g.position.x = damp(tm.g.position.x, e ? 1.7 : K.g.position.x + (lane > 0 ? -1.15 : 1.15), 6, dt); tm.g.position.z = e ? .2 : 1.1; if (e) { tm.g.rotation.y = 0; tm.mode = 'cheer'; } }
      if (state === 'end') { byg.mulai(); byg.taruh(0, 0, 1.9); if (tm) byg.taruh(tm.g.position.x, tm.g.position.z, 1.1); byg.selesai(); K.update(dt); cam.position.set(Math.sin(T * .5) * 1.4, 3, 6.4); cam.lookAt(0, 1.6, 0); spin.forEach(s => { s.rotation.y += dt * 1.6; }); return; }
      stun = Math.max(0, stun - dt); sp = damp(sp, stun ? spT * .3 : spT, 3, dt); const d = sp * dt; geser = (geser + d) % 4.2; road.position.z = geser; dec.forEach(o => { o.position.z += d; if (o.position.z > 14) o.position.z -= 102.4; });
      magnet = Math.max(0, magnet - dt); tahan -= d;
      if (busur) { busur.t += dt; if (busur.t >= TD) { busur = null; y = .01; vy = -9; } else { y = ty(busur.t); vy = 0; K.mode = 'jump'; } }
      else if (terbang > 0) { terbang = things.some(q => q.rk && q.o.position.z < 1) ? .5 : Math.max(0, terbang - dt); y = damp(y, terbang > .4 ? 3.4 : 1, 5, dt); vy = 0; K.mode = 'jump'; if (Math.random() < dt * 30) FX.burst(K.g.position.clone().add(V(0, .1, .5)), 1, [0xff8a3c, 0xffd23f], 1.5, .14); } else { vy -= 22 * dt; if (y <= .01) { lgk += d; if (lgk > 2.1) { lgk = 0; A.langkah(); } } } if (!busur) y += vy * dt; if (y <= 0) { if (vy < -3) { K.squash(.75); A.land(); } y = 0; vy = 0; if (K.mode === 'jump') K.mode = 'run'; }
      K.g.position.x = damp(K.g.position.x, lane * LX, 13, dt); K.g.position.y = y; K.g.rotation.z = (K.g.position.x - lane * LX) * -.14; K.g.rotation.y = Math.PI + (K.g.position.x - lane * LX) * .3 + (busur ? E.io(clamp(busur.t / TD * 1.3 - .15, 0, 1)) * 6.283 : 0); K.update(dt, .75 + sp * .035);
      if (state === 'run') { next -= d; if (next <= 0 && tahan <= 0) { gate(-58); next = 1e9; } }
      if ((state === 'run' || state === 'intro') && (isi += d) > 21) { isi = 0; if ((next > 1e8 || next > 9) && !things.some(t => t.type === 'syl' && t.o.position.z < -50)) fill(); }
      for (let i = things.length - 1; i >= 0; i--) {
        const t = things[i], o = t.o; if (!o.parent) { things.splice(i, 1); continue; } o.position.z += d; const z = o.position.z, dx = Math.abs(K.g.position.x - o.position.x);
        if (t.type === 'coin') { o.rotation.y += 3 * dt; if (busur && t.busur === busur.id) { o.position.z = -sp * (t.tb - busur.t); if (o.position.z > -5) o.position.x = damp(o.position.x, K.g.position.x, 10, dt); } else if (t.rk && z > -5) o.position.x = damp(o.position.x, K.g.position.x, 10, dt); else if (magnet && z > -13 && z < 1) { o.position.x = damp(o.position.x, K.g.position.x, 9, dt); o.position.y = damp(o.position.y, y + .9, 9, dt); } if (Math.abs(o.position.z) < .9 && Math.abs(K.g.position.x - o.position.x) < 1.3 && Math.abs(y + .9 - o.position.y) < 1.75) { A.coin(combo++); addStar(1); dapat++; FX.burst(o.position, 4, 0xffd23f, 3, .1); o.removeFromParent(); things.splice(i, 1); continue; } }
        else if (t.type === 'syl') {
          o.position.y = 1.1 + Math.sin(T * 3 + t.l) * .08 + (1.45 + tinggiT) * E.io(clamp((z + 7.5 + tinggiT * 1.6) / 6, 0, 1)); /* melayang naik saat mendekat supaya tulisannya tidak tertutup kepala Oyen */ if (t.tukar && z > -34) { const g = things.filter(q => q.id === t.id && q.type === 'syl'); g.forEach(q => { q.tukar = false; }); if (g.length > 1) { const aman = shuffle(g.flatMap((p, i) => g.slice(i + 1).map(q => [p, q]))).find(([p, q]) => !KataLarang.cek([...g].sort((a, b) => (a === p ? q.l : a === q ? p.l : a.l) - (b === p ? q.l : b === q ? p.l : b.l)).map(o => o.t).join(''))); if (aman) { const [p, q] = aman, a = p.o.position.x, c = q.o.position.x; A.whoosh(); [p.l, q.l] = [q.l, p.l]; tween(.55, e => { p.o.position.x = lerp(a, c, e); q.o.position.x = lerp(c, a, e); }, E.io); } } }
          if (z > -.6 && z < 1 && dx < 1.05) { terbang = 0; ambil(t); } else if (z > 1.2) { t.type = 'gone'; if (!things.some(q => q.id === t.id && q.type === 'syl') && state === 'run') { next = 12; soal--; A.say(snd(si)); } }
        }
        else if (t.type === 'peti' && Math.abs(z) < .7 && dx < 1 && y < 1.2) { A.s('hancur'); guncang(.16); FX.burst(V(o.position.x, .8, 0), 20, [0xd9a05f, 0x9a6238, 0xffd23f], 6, .24); o.removeFromParent(); things.splice(i, 1); for (let q = 0; q < 2; q++) { addStar(1); dapat++; wait(q * .08).then(() => A.coin(combo++)); } K.squash(1.2); continue; }
        else if (t.type === 'tramp' && Math.abs(z) < 1 && dx < 1.3 && y < 2.6 && !terbang) { t.type = 'gone'; busur = { t: 0, id: t.id }; vy = 0; y = .1; A.sorak(.1); K.mode = 'jump'; A.s('pantul'); if (tm) tm.hop(); K.squash(1.4); tween(.3, e => { o.scale.y = .5 + .35 * e; }, E.back); }
        else if ((t.type === 'magnet' || t.type === 'roket') && (o.rotation.y += 3 * dt, Math.abs(z) < .8 && dx < 1 && y < 2)) { const rk = t.type === 'roket'; o.removeFromParent(); things.splice(i, 1); A.s('ajaib', { acak: 0 }); FX.burst(V(o.position.x, 1, 0), 18, WARNA, 5); if (rk) { terbang = 1.5; tahan = 9 + 16 * 1.9; A.s('desir', { r: .7 }); A.say('u_terbang'); let l = lane; for (let q = 0; q < 16; q++) { if (q % 4 === 3) l = clamp(l + pick([-1, 1]), -1, 1); koin(l, -9 - q * 1.9, 4.3, { rk: true }); } } else { magnet = 7; A.say('u_magnet'); } continue; }
        else if ((t.type === 'log' || t.type === 'jeli') && Math.abs(z) < .6 && dx < .9 && y < .7) { t.type = 'gone'; stun = .55; A.no(); K.squash(.55); FX.burst(V(o.position.x, .8, .2), 8, 0xffffff, 3); tween(.5, e => { o.position.y = Math.sin(e * 3.14) * 1.5; o.rotation.y = e * 8; }, E.lin); }
        else if (t.type === 'gate' && z > 0) { state = 'end'; K.mode = 'cheer'; K.g.rotation.set(0, 0, 0); K.g.position.set(0, 0, 0); A.win(); A.music(null); FX.burst(V(0, 3, 0), 40, WARNA, 7); things.forEach(q => q.o.removeFromParent()); things = []; const r = bersih / Math.max(1, soal); wait(1.4).then(() => UI.end(L, dapat, r >= .85 ? 3 : r >= .6 ? 2 : 1)); return; }
        if (z > 9) { o.removeFromParent(); things.splice(i, 1); }
      }
      byg.mulai(); byg.taruh(K.g.position.x, 0, 1.9, y); if (tm) byg.taruh(tm.g.position.x, tm.g.position.z, 1.1); for (const t of things) if (BYG[t.type] && t.o.position.z > -44) byg.taruh(t.o.position.x, t.o.position.z, BYG[t.type], Math.max(0, t.o.position.y - 1)); byg.selesai();
      spin.forEach(s => { s.rotation.y += dt * 1.6; }); cy = damp(cy, y, 9, dt); { const i = tenang() ? .5 : 1, kx = K.g.position.x * i; cam.position.set(kx * .45, 7.1 + cy * .45, 8.1 + cy * .25); cam.lookAt(kx * .3, .55 + cy * .42, -5); }
    }
  };
};

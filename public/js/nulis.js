// Kereta Huruf & Rel Hijaiyah: tarik kereta mengikuti bentuk huruf, relnya terpasang di belakangnya.
// Makin tinggi levelnya: jalur makin sempit, titik penuntun makin jarang, katanya makin panjang.
const namaTulis = () => { const p = AKU(); if (!p) return ''; const t = p.nama.normalize('NFD').replace(/[^A-Za-z ]/g, '').trim().split(' ')[0].slice(0, 8); return t.length > 1 ? t[0].toUpperCase() + t.slice(1).toLowerCase() : ''; }; // nama depan, diawali huruf besar
// kata atau huruf yang ditulis di satu level, dipakai Kereta Huruf dan Kembang Api
function bahanTulis(L, arab) {
  const mudah = kataT(1).filter(k => 'bola buku topi susu dadu palu sapi baju kayu'.includes(k.w)), kol = L.r < 1 ? mudah : L.cw < 3 ? kataT(1) : L.cw === 3 ? kataT(2) : L.cw === 4 ? kataT(3) : kataDunia(L.cw).filter(k => k.w.length < 7), NM = namaTulis(), pakaiNama = !arab && NM && L.p === 2 && L.w % 2 === 0;
  const words = arab ? [TULIS_ARAB[L.cw % 5]] : pilihBelajar(kol, k => 'baca ' + k.w, L.w === 0 && L.p === 2 ? 1 : 2).map(k => [...k.w]), kunci = arab ? [] : words.map(w => w.join('')); if (pakaiNama) { if (L.w === 0 && NM.length > 3) { words.length = kunci.length = 0; } words.unshift([...NM]); kunci.unshift('@'); }
  return { words, kunci };
}
SC.nulis = n => {
  const L = level(n), arab = L.tipe === 'nulisA', b = BIO[L.bio], sc = new THREE.Scene(), cam = mkCam(33, 40); langitDunia(sc, b, 34, 80);
  // lapangan balok
  const v = new Vox(); for (let x = -16; x < 16; x++) for (let z = -24; z < 15; z++) { v.set(x, -2, z, b.top[(x + z) & 1]); const h = Math.abs(x) > 6 || z < -9 ? Math.floor((Math.sin(x * .55 + 1) + Math.cos(z * .5)) * .9 + (z < -13 ? 1 : 0)) : 0; for (let i = 0; i < h; i++) v.set(x, i - 1, z, b.top[(x + z + i) & 1]); } sc.add(voxOwn(v, 1));
  const pd = new Vox(); pd.box(-19, -1, -25, 38, 1, 48, 0x9c6233); pd.box(-18, 0, -24, 36, 1, 46, (x, y, z) => (x + z) & 1 ? 0xffebc0 : 0xffe4b0); for (const [x, z, w, d] of [[-19, -25, 38, 1], [-19, 22, 38, 1], [-19, -25, 1, 48], [18, -25, 1, 48]]) pd.box(x, 0, z, w, 2, d, 0xb5733c); const pdm = voxOwn(pd, .25); pdm.position.set(0, -.75, -.3); sc.add(pdm);
  const ps = []; let c0 = 0; while (ps.length < 26 && c0++ < 600) { const x = rnd(-13, 13), z = rnd(-20, 8); if (Math.abs(x) > 6.2 || z < -9) ps.push([x, -1 + Math.max(0, Math.floor((Math.sin(Math.floor(x) * .55 + 1) + Math.cos(Math.floor(z) * .5)) * .9 + (Math.floor(z) < -13 ? 1 : 0))), z, rnd(.9, 1.4), Math.floor(rnd(4)) * 1.571]); } [0, 1, 3].forEach((q, i) => sc.add(scatter(hiasan(b, q), ps.filter((_, j) => j % 3 === i))));
  const Y0 = -.42, tr = kereta(); tr.g.scale.setScalar(.95); sc.add(tr.g); tr.g.visible = false; const K = Oyen(); at(K.g, S.teman !== null ? -.8 : 0, -.6, 7.5, 1.15); K.g.rotation.x = -.5; sc.add(K.g); const tm = S.teman !== null ? Monok(S.teman, .75) : null; if (tm) { at(tm.g, 1.1, -.6, 7.6); tm.g.rotation.x = -.5; sc.add(tm.g); }
  const relM = M(0x6b7684, { metalness: .35, roughness: .5 }), kayuM = M(0x8a5a33), titikM = M(0xffffff, { emissive: 0xffffff, emissiveIntensity: .35 }), selesaiM = 0xe63946;
  let root = null, st = [], cur = 0, prog = 0, hold = false, ready = false, salah = 0, dapat = 0, hint = 0, bersih = 0, total = 0, chug = 0;
  const { words, kunci } = bahanTulis(L, arab), tol = L.toleransi; let wi = 0, li = 0;
  const strip = (pts, w, m, y) => { const P = [], N = [], I = []; pts.forEach((p, i) => { const a = pts[Math.max(0, i - 1)], c = pts[Math.min(pts.length - 1, i + 1)], dx = c.x - a.x, dz = c.z - a.z, l = Math.hypot(dx, dz) || 1, nx = -dz / l * w, nz = dx / l * w; P.push(p.x + nx, y, p.z + nz, p.x - nx, y, p.z - nz); N.push(0, 1, 0, 0, 1, 0); if (i) { const k = i * 2; I.push(k - 2, k, k - 1, k - 1, k, k + 1); } }); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setIndex(I); g.userData.own = true; const mm = m.clone(); mm.side = THREE.DoubleSide; const o = new THREE.Mesh(g, mm); o.receiveShadow = true; return o; };
  function build(ch) {
    if (root) root.removeFromParent(); root = grp(); sc.add(root); st = []; const src = HURUF[ch], all = src.flat(), xs = all.map(p => p[0]), ys = all.map(p => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), k = Math.min(6 / Math.max(.7, x1 - x0), 8 / (y1 - y0), 4.6), mx = (x0 + x1) / 2, my = (y0 + y1) / 2, jl = new Vox();
    src.forEach((s, si) => {
      const raw = s.map(p => V((p[0] - mx) * k, 0, -(p[1] - my) * k - .5)), pts = []; for (let i = 1; i < raw.length; i++) { const a = raw[i - 1], c = raw[i], m = Math.max(1, Math.round(a.distanceTo(c) / .14)); for (let j = i === 1 ? 0 : 1; j <= m; j++) pts.push(a.clone().lerp(c, j / m)); }
      pts.forEach(p => { for (let x = Math.floor((p.x - .7) / .25); x <= (p.x + .7) / .25; x++) for (let z = Math.floor((p.z - .7) / .25); z <= (p.z + .7) / .25; z++) if (Math.hypot((x + .5) * .25 - p.x, (z + .5) * .25 - p.z) < .66) jl.set(x, 0, z, (x + z) & 1 ? 0xd49a5e : 0xcc9155); }); // jalur huruf dari balok tanah
      const g = grp(), m = pts.length, dots = [], sl = [], jr = L.r < 1.5 ? 4 : L.r < 3 ? 7 : 12; if (!s.dot) { for (let i = 3; i < m; i += jr) { const d = kotak(.17, .05, .17, titikM, pts[i].x, Y0 + .03, pts[i].z); d.castShadow = false; d.userData.i = i; g.add(d); dots.push(d); } for (let i = 1; i < m; i += 3) { const a = pts[Math.max(0, i - 1)], c = pts[Math.min(m - 1, i + 1)], q = kotak(1.02, .09, .22, kayuM, pts[i].x, Y0 + .05, pts[i].z); q.rotation.y = Math.atan2(c.x - a.x, c.z - a.z); q.visible = false; q.userData.i = i; g.add(q); sl.push(q); } }
      const rails = [-1, 1].map(sg => { const q = pts.map((p, i) => { const a = pts[Math.max(0, i - 1)], c = pts[Math.min(m - 1, i + 1)], dx = c.x - a.x, dz = c.z - a.z, l = Math.hypot(dx, dz) || 1; return V(p.x - dz / l * .33 * sg, 0, p.z + dx / l * .33 * sg); }), r = strip(q, .06, relM, Y0 + .12); r.geometry.setDrawRange(0, 0); g.add(r); return r; });
      const no = textMesh(String(si + 1), .85, JUDUL, '#ffffff', 1, '#e5484d'); no.rotation.x = -Math.PI / 2 + .45; no.visible = false; g.add(no); root.add(g); st.push({ pts, g, dots, sl, rails, n: m, dot: s.dot, no });
    });
    const jm = voxOwn(jl, .25, false); jm.scale.y = .3; jm.position.y = -.5; root.add(jm); popIn(root, 1, 0, .4);
  }
  const face = i => { const p = st[cur].pts, a = p[Math.max(0, i - 2)], c = p[Math.min(p.length - 1, i + 3)]; return Math.atan2(c.x - a.x, c.z - a.z); };
  async function stroke(i) {
    cur = i; prog = 0; ready = false; hold = false; hint = 0; const s = st[i], p = s.pts[0], g = tr.g, from = g.position.clone(), d0 = g.rotation.y, d1 = s.dot ? 0 : face(0); st.forEach((q, j) => { q.no.visible = j === i; });
    if (!g.visible) { g.visible = true; from.set(p.x, 9, p.z); g.position.copy(from); await tween(.6, e => { g.position.y = lerp(9, Y0, e); }, E.bounce); } else { A.hop(); await tween(.55, e => { g.position.set(lerp(from.x, p.x, e), Y0 + Math.sin(e * Math.PI) * 2.4, lerp(from.z, p.z, e)); g.rotation.y = lerp(d0, d1, e); }, E.io); } g.position.set(p.x, Y0, p.z); g.rotation.y = d1; ready = true;
  }
  const bunyi = ch => arab ? 'q_' + ch : 'h_' + ch.toLowerCase(), hud = i => UI.tulis(words[wi], i, arab ? null : kunci[wi]);
  async function letter() { const ch = words[wi][li], awal = wi === 0 && li === 0; hud(li); build(ch); tr.g.visible = false; salah = 0; total++; A.say(...(awal ? ['u_bism', arab ? 'u_arab' : kunci[0] === '@' ? 'u_tulisnama' : 'u_tarik', bunyi(ch)] : [bunyi(ch)])); await wait(.35); await stroke(0); }
  const lay = () => { const s = st[cur]; s.sl.forEach(q => { if (!q.visible && q.userData.i <= prog + 1) { q.visible = true; popIn(q, 1, 0, .25); } }); s.dots.forEach((q, i) => { if (q.visible && q.userData.i <= prog) { q.visible = false; if (i % 5 === 0) { addStar(1); dapat++; A.coin(i / 5); FX.burst(q.position, 4, 0xffd23f, 2.4, .11); } } }); s.rails.forEach(r => r.geometry.setDrawRange(0, Math.max(0, Math.floor(prog)) * 6)); };
  async function done() {
    ready = false; hold = false; const s = st[cur]; prog = s.n - 1; lay(); s.no.visible = false; if (s.dot) { FX.burst(tr.g.position.clone().add(V(0, .5, 0)), 10, WARNA, 3); s.g.add(kotak(.8, .22, .8, selesaiM, s.pts[0].x, Y0 + .12, s.pts[0].z)); A.coin(4); } if (cur + 1 < st.length) return stroke(cur + 1);
    const w = words[wi], ch = w[li], ok = salah < 2; catat('tulis ' + ch, ok); if (ok) bersih++; A.tut(); K.mode = 'cheer'; if (tm) tm.hop(); FX.burst(tr.g.position.clone().add(V(0, 1, 0)), 22, WARNA, 5); addStar(2); dapat += 2; hud(li + 1); UI.slotPop(li); A.say(puji(), bunyi(ch)); await jalan(); K.mode = 'idle'; li++;
    if (li < w.length) return letter(); if (!arab) await hadiah(kunci[wi]); wi++; li = 0; if (wi < words.length) return letter(); A.music(null); A.win(); K.mode = 'cheer'; const r = bersih / total; UI.end(L, dapat, r >= .85 ? 3 : r >= .6 ? 2 : 1);
  }
  async function jalan() { for (let i = 0; i < st.length; i++) { const s = st[i]; if (s.dot) continue; cur = i; const g = tr.g; await tween(Math.min(1, s.n / 60) + .25, e => { const f = e * (s.n - 1), k = Math.floor(f); g.position.lerpVectors(s.pts[k], s.pts[Math.min(s.n - 1, k + 1)], f - k); g.position.y = Y0; g.rotation.y = face(k); }, E.io); } }
  async function hadiah(w) {
    root.removeFromParent(); root = null; const nm = w === '@'; UI.tulis(nm ? words[wi] : [...w], 99, w); const c = grp(), t = kereta(), a = gerbong(), o = nm ? (S.teman !== null ? grp(Monok(S.teman, .8).g) : bintang()) : benda(w); a.position.z = -2; o.position.set(0, .62, -2); o.rotation.y = -1.2; o.scale.setScalar(.8); c.add(t.g, a, o); c.rotation.y = Math.PI / 2; c.scale.setScalar(1.6); sc.add(c); tr.g.visible = false; c.position.set(-13, Y0, -.5); A.tut(); await tween(1.6, e => { c.position.x = lerp(-13, 1.6, e); }, E.out);
    nm ? A.say('u_namamu') : A.say('w_' + w, .2, 'w_' + w, puji()); FX.burst(V(-1.4, 3, -.5), 26, WARNA, 6); K.mode = 'cheer'; await tween(1.6, e => { o.position.y = .62 + Math.abs(Math.sin(e * 9.4)) * .5; o.rotation.y = -1.2 + e * 6.28; }, E.lin); await wait(.5); A.tut(); await tween(1, e => { c.position.x = lerp(1.6, 16, e * e); }, E.lin); c.removeFromParent(); K.mode = 'idle';
  }
  const pl = new THREE.Plane(V(0, 1, 0), -Y0), q3 = V(0, 0, 0), hitp = (x, y) => cast(x, y).ray.intersectPlane(pl, q3), layar = p => { const w = p.clone().setY(Y0).project(cam); return [(w.x + 1) / 2 * W, (1 - w.y) / 2 * H]; };
  const drag = p => { const s = st[cur]; if (s.dot) return; const lo = Math.floor(prog), hi = Math.min(s.n - 1, lo + 9); let bi = lo, bd = 1e9; for (let i = lo; i <= hi; i++) { const d = Math.hypot(s.pts[i].x - p.x, s.pts[i].z - p.z); if (d <= bd) { bd = d; bi = i; } } // hanya boleh maju, tidak bisa lompat jalur
    if (bd > tol) { hold = false; salah++; A.no(); K.squash(.8); hint = 0; return; } if (bi > prog) { prog = bi; lay(); if (++chug % 3 === 0) A.chug(); if (prog >= s.n - 2) done(); } };
  return {
    scene: sc, cam, Y0, panas: () => [strip([V(0, 0, 0), V(0, 0, 1)], .1, relM, -50)], dbg: () => ({ st, cur, prog, ready, words, wi, li }),
    start() { A.music(arab ? 'malam' : 'kereta'); UI.game('nulis', L); wait(.4).then(letter); },
    down(x, y) { if (cast(x, y).intersectObject(K.g, true)[0]) { A.hop(); K.squash(.6); return; } if (tm && cast(x, y).intersectObject(tm.g, true)[0]) { tm.hop(); A.tap(); return; } if (!ready || !hitp(x, y)) return; const s = st[cur], p = s.pts[Math.floor(prog)]; if (Math.hypot(q3.x - p.x, q3.z - p.z) < 1.7) { if (s.dot) return done(); hold = true; hint = 0; A.tap(); } else hint = 4; },
    move(x, y) { if (hold && ready && hitp(x, y)) drag(q3); }, up() { hold = false; },
    update(dt, T) {
      K.update(dt); if (tm) tm.update(dt); if (ready) {
        const s = st[cur], g = tr.g, i = Math.floor(prog), p = s.pts[i]; g.position.x = damp(g.position.x, p.x, 18, dt); g.position.z = damp(g.position.z, p.z, 18, dt); if (!s.dot) { let d = face(i) - g.rotation.y; d = Math.atan2(Math.sin(d), Math.cos(d)); g.rotation.y += d * Math.min(1, 12 * dt); } g.scale.setScalar(.95 * (hold ? 1.06 : 1 + Math.sin(T * 5) * .035)); g.position.y = Y0 + (hold ? 0 : Math.abs(Math.sin(T * 4)) * .1); s.no.position.set(g.position.x + 1.1, Y0 + 1.9, g.position.z - .7);
        hint += dt; if (hint > 3.5 && !hold) { hint = -2.5; if (!s.dot) { UI.jari(true, ...layar(p)); tween(1.8, e => { if (!hold) UI.jari(true, ...layar(s.pts[Math.min(s.n - 1, i + Math.floor(e * 14))])); }, E.io).then(() => UI.jari(false)); } else { UI.jari(true, ...layar(p)); wait(1.2).then(() => UI.jari(false)); } } if (hold) UI.jari(false);
      }
      cam.position.set(Math.sin(T * .3) * .25, 17.5, 11.8); cam.lookAt(0, -.4, .25);
    }
  };
};

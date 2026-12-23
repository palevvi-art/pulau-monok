// Gamenya pindah alamat. Progres anak menempel ke alamat web, jadi alamat lama mengantarnya ke alamat baru.
// Isinya lewat bagian # di alamat, yang tidak pernah dikirim browser ke server.
const RUMAH = { lama: 'pulau-monok.vercel.app', baru: 'https://main-monoland.vercel.app/' };
const Pindah = {
  async bungkus(t) { const b = new Response(new Blob([t]).stream().pipeThrough(new CompressionStream('gzip'))), u = new Uint8Array(await b.arrayBuffer()); let s = ''; for (let i = 0; i < u.length; i += 8192) s += String.fromCharCode(...u.subarray(i, i + 8192)); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); },
  async buka(t) { const s = atob(t.replace(/-/g, '+').replace(/_/g, '/')), u = Uint8Array.from(s, c => c.charCodeAt(0)); return new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('gzip'))).text(); },
  // semua pemain di HP ini, masing-masing dengan kode yang sama seperti Pindah HP
  semua() { tulis(); return PROFIL.list.map(p => { let d = null; try { d = p.id === PROFIL.aktif ? S : JSON.parse(localStorage.getItem(kunciS(p.id)) || 'null'); } catch (e) { } return d ? buatKode({ ...AWAL(), ...d }, p) : null; }).filter(Boolean); },
  // alamat lama: antar ke alamat baru
  lama() {
    if (!PROFIL.list.length) return location.replace(RUMAH.baru);
    UI.modal(`<h2>Game ini pindah rumah!</h2><p>Sekarang namanya <b>Monoland</b>. Progres ${PROFIL.list.map(p => esc(p.nama)).join(' dan ')} bisa langsung dibawa ke alamat baru.</p>${SuaraOrtu.ada.size ? '<p class="ket">Rekaman suara Ayah atau Bunda tidak ikut, jadi perlu direkam lagi.</p>' : ''}<div class="baris tegak"><button class="besar" id="pB">Bawa progres</button><button class="besar biru" id="pL">Nanti saja</button></div>`, 'kartu');
    $('#pL').onclick = () => { A.tap(); UI.close(); }; $('#pB').onclick = async () => { const b = $('#pB'); b.disabled = true; try { location.href = RUMAH.baru + '#pindah=' + await this.bungkus(JSON.stringify(this.semua())); } catch (e) { b.disabled = false; UI.toast('Belum bisa dipindah otomatis. Pakai kode di menu Ortu, Pindah HP'); } };
  },
  // alamat baru: terima, periksa, lalu tanya dulu
  async baru(t) {
    history.replaceState(null, '', location.pathname); let d = []; try { d = JSON.parse(await this.buka(t)).slice(0, 6).map(k => bacaKode(String(k))).filter(q => q && q._p); } catch (e) { } if (!d.length) return UI.toast('Progresnya tidak terbaca. Coba lagi dari alamat lama');
    UI.modal(`<h2>Progres ditemukan!</h2><p>${d.map(q => `<b>${esc(q._p.nama)}</b>: level ${Math.floor(q.maju)}, ${Math.floor(q.bintang)} bintang`).join('<br>')}</p><p class="ket">Simpan di HP ini?</p><div class="baris tegak"><button class="besar" id="pY">Simpan</button><button class="besar biru" id="pT">Tidak usah</button></div>`, 'kartu');
    $('#pT').onclick = () => { A.tap(); UI.close(); }; $('#pY').onclick = () => { this.simpan(d); location.reload(); };
  },
  simpan(d) {
    tulis(); for (const q of d) {
      const p = q._p, ada = PROFIL.list.find(x => x.nama === p.nama); delete q._p; let id = ada ? ada.id : PROFIL.list.length ? Math.max(...PROFIL.list.map(x => x.id)) + 1 : 0;
      if (ada) { let l = null; try { l = JSON.parse(localStorage.getItem(kunciS(id)) || 'null'); } catch (e) { } if (l && l.maju > q.maju) continue; } else { if (PROFIL.list.length >= 6) break; PROFIL.list.push({ ...p, id }); }
      try { localStorage.setItem(kunciS(id), JSON.stringify(q)); } catch (e) { } } kotor = 0; if (!AKU() && PROFIL.list.length) PROFIL.aktif = PROFIL.list[0].id; simpanProfil(); muatS();
  }
};
// kartunya menunggu dunia selesai dimuat, karena pindah adegan menutup semua kartu
const gameSiap = f => { if (document.body.classList.contains('siap')) f(); else setTimeout(() => gameSiap(f), 200); };
addEventListener('load', () => { const m = location.hash.match(/^#pindah=([\w-]+)$/); if (location.hostname === RUMAH.lama) { if (!PROFIL.list.length) return Pindah.lama(); SuaraOrtu.muat().then(() => gameSiap(() => Pindah.lama())); } else if (m) gameSiap(() => Pindah.baru(m[1])); });

// Mengubah tools/kata-terlarang.txt menjadi public/js/kata.js. Kata-katanya disamarkan (ROT13) supaya tidak terbaca langsung di berkas game.
import { readFileSync, writeFileSync } from 'node:fs';
const o = {}; let b = null;
for (const l of readFileSync('tools/kata-terlarang.txt', 'utf8').split(/\r?\n/)) { const q = l.replace(/#.*/, '').trim(); if (!q) continue; const h = q.match(/^\[(.+)\]$/); if (h) { b = o[h[1]] = new Set(); continue; } q.split(/\s+/).forEach(k => b.add(k)); }
const samar = s => [...s].sort().join(' ').replace(/[a-z]/g, c => String.fromCharCode((c.charCodeAt(0) - 84) % 26 + 97));
writeFileSync('public/js/kata.js', `// Penyaring nama. Berkas ini dibuat oleh tools/kata.mjs, jangan diubah langsung.
const KataLarang = (() => {
  const buka = s => s.replace(/[a-z]/g, c => String.fromCharCode((c.charCodeAt(0) - 84) % 26 + 97)).split(' ');
  const AKAR = buka('${samar(o.akar)}'), KATA = new Set(buka('${samar(o.kata)}')), SUCI = new Set(buka('${samar(o.suci)}')), SEMUA = new Set(buka('${samar(o['suci-semua'])}'));
  const ANGKA = { 0: 'o', 3: 'e', 4: 'a', 5: 's', 6: 'g', 7: 't', 8: 'b', 9: 'g', '@': 'a', $: 's', '€': 'e', а: 'a', е: 'e', о: 'o', р: 'p', с: 'c', х: 'x', к: 'k', т: 't', м: 'm' }, EMOJI = /[\\u{1F346}\\u{1F351}\\u{1F4A9}\\u{1F595}\\u{1F51E}\\u{1F4A6}]/u, AKHIR = /(ku|mu|nya|lu|loe|elu|lo|banget|bgt)$/;
  const satu = s => s.replace(/(.)\\1+/g, '$1'), dua = s => s.replace(/(.)\\1{2,}/g, '$1$1'), A1 = AKAR.filter(k => satu(k) === k), A2 = AKAR.filter(k => satu(k) !== k), kecil = s => s.replace(/([^aiueo])\\1+/g, '$1').replace(/(.)\\1{2,}/g, '$1').replace(/(.)\\1+$/, '$1'), K1 = new Set([...KATA].filter(k => satu(k) === k)); // Cook tetap Cook, tapi asuuu jadi asu
  // ejaan yang mungkin dimaksud: angka jadi huruf (1 bisa i atau l), q jadi k, v jadi u, h sesudah t atau k hilang
  const ejaan = t => { const o = new Set(); for (const s of ['i', 'l', '']) { const a = [...t].map(c => c === '1' || c === '!' || c === '|' ? s : ANGKA[c] || c).join(''); for (const q of [a, a.replace(/q/g, 'k').replace(/v/g, 'u')]) o.add(q); } o.add(t.replace(/[0-9!|]/g, '')); return [...o]; };
  const kena = (w, d) => { const a = dua(w), b = kecil(w); return d.has(a) || d.has(b) && (d !== KATA || K1.has(b)); }, sendiri = (w, d) => kena(w, d) || w.length > 5 && kena(w.replace(AKHIR, ''), d);
  return {
    // true kalau nama tidak boleh dipakai. monok = nama untuk Monok, jadi nama suci ikut ditolak
    cek(nama, monok = false) {
      const n = String(nama).normalize('NFKD').replace(/[\\u0300-\\u036f\\u200b-\\u200f\\ufe0f]/g, '').toLowerCase(); if (EMOJI.test(n)) return true;
      for (const e of ejaan(n)) {
        const kt = e.split(/[^a-z]+/).filter(Boolean), g = kt.join(''), g1 = satu(g), g2 = dua(g), g3 = g1.replace(/([tk])h/g, '$1'); if (!g) continue;
        if (A1.some(a => g1.includes(a) || g3.includes(a)) || A2.some(a => g2.includes(a))) return true; for (const w of [g, ...kt]) { if (sendiri(w, KATA) || sendiri(w, SEMUA) || monok && kena(w, SUCI)) return true; }
      }
      // huruf yang ditutup bintang atau pagar, misalnya k*t*l
      if (/[*#?]/.test(n)) for (const w of n.split(/\\s+/)) { const p = w.replace(/[^a-z*#?]/g, ''); if (!/[*#?]/.test(p) || !/[a-z]{2}|[a-z].*[a-z]/.test(p)) continue; const r = new RegExp('^' + p.replace(/[*#?]+/g, m => '[a-z]{1,' + Math.max(1, m.length) + '}') + '$'); if (AKAR.some(a => r.test(a)) || [...KATA].some(a => a.length > 2 && r.test(a))) return true; }
      return false;
    }
  };
})();
`); console.log(Object.entries(o).map(([k, v]) => k + ' ' + v.size).join(', '));

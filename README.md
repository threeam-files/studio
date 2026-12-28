# Three A.M. Files · Studio (v1.0.3)

Dashboard penulisan novel **tanpa AI** untuk GitHub Pages. **AI menulis, dashboard mengatur.** Gemini (skill **/penulis-threeam**) menulis konsep, kerangka, dan setiap bab. Dashboard memeriksa format, batas konten, logika, gaya, dan kontinuitas, menjalankan kritikus, lalu merakit PDF, EPUB, DOCX, dan paket unggah platform.

Genre: **thriller, action, horor, petualangan, misteri gelap**. Bawaan proyek: **30 bab × 2.000 kata**, bahasa Indonesia dengan edisi bahasa Inggris.

## Batas konten
- Boleh: kekerasan, darah, horor, umpatan, tema gelap; ketegangan dan hasrat antartokoh dewasa; adegan intim **tersirat** (fade-to-black).
- Dilarang: deskripsi seksual eksplisit, konten seksual yang melibatkan tokoh di bawah 18 tahun, kekerasan seksual yang digambarkan, panduan teknis nyata (senjata, bahan peledak, racun, narkoba), metode bunuh diri, SARA.
- Ekspor: pilihan **Tandai 18+** dan **pernyataan AI**, keduanya tidak dicentang secara bawaan.

## Berkas
| Berkas | Isi |
|---|---|
| `index.html` | Aplikasi |
| `js/packs.js` | Data: DNA penulis, batas konten, 5 paket genre + matriks kombinasi, katalog variasi, paket bahasa |
| `js/core.js` | Mesin: skema, pemeriksa, prompt, kritikus, mesin status tahap |
| `js/export.js` | Sampul, PDF, EPUB, DOCX, paket promosi & unggah platform |
| `js/app.js` | Antarmuka |
| `js/kunci.js` | Gerbang kata sandi (ganti lewat `alat/ganti-sandi.html`) |
| `skill/penulis-threeam/SKILL.md` | Skill Gemini |
| `tests/` | Uji mesin (`node tests/test_core.js`) dan uji browser (`python3 tests/browser_smoke.py`) |

## Memakai
1. Aktifkan GitHub Pages (Settings → Pages → branch `main`, folder `/`).
2. Pasang skill di Gemini dari `skill/penulis-threeam/SKILL.md`. Pakai akun atau Gem yang terpisah dari pena lain.
3. Saat bekerja: buka chat, ketik `/penulis-threeam`, tempel paket prompt dari dashboard. Kritikus selalu di chat baru.
4. Semua naskah tersimpan di browser (IndexedDB). Cadangkan rutin dari menu Proyek.

# Changelog · Three A.M. Files Studio

## v1.0.5 (2026-12-29)
Identitas visual ekspor Three A.M. Files sendiri, lepas dari gaya byLia: tegas, bersudut, rata kiri.
- **Logo stempel** persegi merah "03:00 FILES" yang sedikit miring, dengan nama pena bergaya mesin ketik; menggantikan monogram lingkaran.
- **Huruf**: Oswald (judul, kapital), IBM Plex Mono (label & metadata), Source Serif 4 (isi naskah) di PDF; padanannya di EPUB.
- **Halaman depan**: halaman judul rata kiri (strip THREE A.M. FILES, garis merah, judul kapital, stempel); hak cipta bergaya catatan arsip; persembahan rata kiri.
- **Daftar isi**: baris rata kiri dengan nomor bab merah, nomor halaman mesin ketik, dan garis tipis antarbaris.
- **Bab**: label "BAB 01" merah, judul kapital, garis merah pendek; pemisah adegan / / /; kepala halaman "THREE A.M. FILES · JUDUL" dan nomor halaman bergaya mesin ketik.
- **Profil Penulis** (dulu Tentang) dengan baris data NAMA PENA dan JAM KERJA 03:00; **Catatan Lapangan** (dulu Catatan Penulis).
- **Sampul depan**: tanpa lingkaran, strip, dan bingkai byLia; strip atas THREE A.M. FILES, garis merah di atas judul, judul bawaan rata kiri, stempel di pojok bawah, tanda air 03:00 samar pada sampul tipografi.
- **Sampul belakang**: latar gelap, tanda air 03:00 samar, tagline kapital, blurb, stempel; "18+" di strip atas bila opsi 18+ dicentang saat ekspor.
- Kartu karya lain dan kartu promosi mengikuti gaya yang sama.

## v1.0.4 (2026-12-28)
- **Prompt terpotong saat ditempel ke Gemini**: jumlah karakter tampil di samping tombol Salin, dengan peringatan merah bila lebih dari 30.000 karakter (pakai Unduh .txt lalu lampirkan). Story Bible lebih ringkas untuk bab-bab jauh (ringkasan 12 kata) dan pengetahuan tokoh dibatasi 6 butir terakhir; fakta WAJIB COCOK tetap utuh.
- **Pernyataan AI tidak dicentang secara bawaan** di sampul ("Ilustrasi dibuat dengan AI") maupun ekspor; pilihan yang sudah dicentang di proyek tetap tersimpan.

## v1.0.3 (2026-12-28)
- **Kritikus tidak lagi "TIDAK SAH" karena bukti batas_konten kosong**: null, kosong, atau "tidak ada pelanggaran" diterima (batas konten tetap diperiksa mesin baris demi baris); bukti berupa daftar digabung otomatis; prompt kritikus memberi aturan tegas.
- **Panjang naskah**: kelebihan sampai 10% di atas batas atas cukup peringatan; lebih dari itu, atau kurang dari batas bawah, tetap ditolak. Prompt menyebut target dan batas atas dengan tegas.
- **Ringkasan bab**: batas 150 kata dan fakta_baru 10 butir; kelebihan dipangkas otomatis (di akhir kalimat) dengan catatan, tidak ditolak.

## v1.0.2 (2026-12-28)
- Kembali ke tema terang: abu dingin kebiruan (bukan krem), panel putih kebiruan, kepala gelap arang dengan garis merah tua, aksen merah tua.

## v1.0.1 (2026-12-28)
- Tema gelap yang nyaman di mata: latar abu gelap (bukan hitam pekat), teks putih gading, aksen merah bata yang diredam, panel naskah gelap dengan huruf Lora.

## v1.0.0 (2026-12-28)
Rilis pertama.
- Lima genre: thriller, action, horor, petualangan, misteri gelap, masing-masing dengan beat, palet emosi, trope, cliffhanger, aspek kritikus, dan gaya sampul sendiri.
- DNA Three A.M. Files: tajam, dingin, sinematik; batas konten dewasa (kekerasan dan horor boleh, adegan intim hanya tersirat, tanpa deskripsi seksual eksplisit).
- Bawaan 30 bab × 2.000 kata; peran uang bawaan "tipis"; tokoh utama minimal 18 tahun.
- Alur lengkap: riset pasar 5 ide berperingkat, konsep, kerangka, bab dengan rubrik nilai 9/6, daftar periksa, bank pelajaran, kritikus ketat, Story Bible, adaptasi bahasa Inggris.
- Ekspor PDF, EPUB, DOCX, TXT, paket unggah platform; pilihan "Tandai 18+" dan pernyataan AI (tidak dicentang secara bawaan).
- Skill Gemini `penulis-threeam`.

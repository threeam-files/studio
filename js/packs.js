/* ==========================================================================
   THREE A.M. FILES STUDIO — PAKET DATA v1.0 (mesin dari Three A.M. Files Studio)
   Semua aturan cerita ada di sini sebagai DATA, bukan kode.
   - DNA penulis (global, berlaku untuk semua genre)
   - Paket genre (thriller, action, horor, petualangan, misteri_gelap)
   - Paket bahasa (id)
   Proyek menyalin (snapshot) paket ini saat dibuat, sehingga perubahan
   paket di kemudian hari tidak mengubah novel yang sedang berjalan.
   ========================================================================== */
(function (root) {
  'use strict';

  // ------------------------------------------------------------------------
  // DNA PENULIS — Three A.M. Files
  // ------------------------------------------------------------------------
  const DNA = {
    versi: '1.0',
    pen_name: 'Three A.M. Files',
    handle: '',
    tautan_toko: '',
    bio: 'Three A.M. Files menulis thriller, horor, action, petualangan, dan misteri gelap: cerita yang dibaca dengan lampu menyala. Setiap novel adalah satu berkas kasus yang dibuka pukul tiga pagi.',
    bio_en: 'Three A.M. Files writes thrillers, horror, action, adventure, and dark mysteries: stories best read with the lights on. Every novel is a case file opened at three in the morning.',
    pilar: [
      'Genre adalah poros dan dieksekusi penuh: thriller benar-benar menegangkan, horor benar-benar menakutkan, action benar-benar bergerak, misteri benar-benar gelap. Tidak ada versi setengah hati.',
      'Taruhan nyata dan mahal: nyawa, kewarasan, orang tercinta, kebenaran. Tokoh membayar harga atas pilihannya, dan tidak ada yang selamat tanpa luka.',
      'Logika keras: setiap kejahatan punya motif, setiap petunjuk adil, setiap kemenangan direbut lewat keputusan tokoh, bukan kebetulan atau pihak luar.',
      'Gaya suara Three A.M. Files: tajam, dingin, sinematik. Kalimat pendek saat aksi, detail indrawi yang spesifik saat teror, dan subteks di setiap dialog.'
    ],
    gaya_suara: {
      aturan: [
        'Tunjukkan ketegangan lewat tindakan, detail indrawi, dan waktu yang terasa berjalan; jangan menamai emosi secara langsung.',
        'Ritme mengikuti adegan: kalimat pendek dan paragraf rapat saat aksi atau teror, kalimat lebih panjang saat menyusun suasana.',
        'Dialog hemat dan bermuatan: tokoh jarang mengatakan apa yang sebenarnya mereka maksud.',
        'Kekerasan dan kengerian ditulis lewat akibat dan dampaknya pada tokoh, dengan detail secukupnya agar terasa nyata, bukan untuk pamer.',
        'Setiap adegan punya detail konkret yang spesifik (jam, bunyi, bau, benda, luka), bukan deskripsi umum.',
        'Antagonis cerdas dan punya motif yang bisa dipahami; ancaman terasa nyata sampai halaman terakhir.',
        'Humor, bila ada, gelap dan kering; tidak meruntuhkan ketegangan.'
      ],
      humor: 'gelap, kering, jarang'
    },
    semesta_bersama: { aktif: false, elemen: '' },

    // Tingkat Dramatisasi (1 = dingin & tertahan, 5 = sangat intens). Default proyek: 3.
    dramatisasi: {
      '1': { label: 'Dingin', seru_per_1000: 4, aturan: ['Ketegangan dibangun pelan dan tertahan; ancaman lebih banyak tersirat.', 'Reaksi tokoh terkendali.'] },
      '2': { label: 'Tertahan', seru_per_1000: 6, aturan: ['Ketegangan nyata, ledakan jarang.', 'Maksimal satu konfrontasi terbuka per dua bab.'] },
      '3': { label: 'Tegang terukur', seru_per_1000: 9, aturan: ['Konfrontasi dan aksi boleh setiap bab, selalu dengan sebab yang logis.', 'Puncak intensitas di akhir bab.'] },
      '4': { label: 'Intens', seru_per_1000: 12, aturan: ['Aksi, teror, atau konfrontasi besar sering terjadi, tetap logis.', 'Tidak ada kebetulan beruntun.'] },
      '5': { label: 'Sangat intens', seru_per_1000: 15, aturan: ['Intensitas tinggi tanpa jeda panjang, tetapi tetap dilarang memakai trope terlarang.'] }
    },
    trope_terlarang_global: [
      'amnesia sebagai jalan pintas', 'kebetulan beruntun yang menyelesaikan masalah', 'tokoh jahat tanpa motif',
      'deus ex machina (masalah selesai oleh pihak luar tiba-tiba)', 'mimpi yang ternyata semua kejadian', 'kembar rahasia sebagai twist utama',
      'pelaku yang tidak pernah muncul sebelumnya', 'kematian yang dibatalkan tanpa aturan yang jelas'
    ],

    // ---------------- BATAS KONTEN (aturan global tertinggi) ----------------
    batas_konten: {
      boleh: ['kekerasan dan perkelahian yang digambarkan', 'darah, luka, dan kematian', 'pembunuhan dan kejahatan berat', 'horor yang mengerikan dan makhluk menyeramkan', 'umpatan dan kata kasar dalam dialog', 'tema gelap: trauma, korupsi, kecanduan, obsesi, balas dendam', 'ketegangan dan hasrat seksual antartokoh dewasa', 'adegan intim tersirat yang dipotong (fade-to-black)', 'imajinasi dan fantasi tokoh dewasa'],
      disebut_tidak_digambarkan: ['kekerasan seksual (hanya sebagai fakta cerita atau trauma, tanpa adegan, tidak diromantisasi)', 'penyiksaan anak atau kekerasan terhadap anak (hanya sebagai fakta, tanpa adegan)', 'bunuh diri (tanpa metode atau cara)'],
      dilarang: ['deskripsi eksplisit tindakan seksual', 'deskripsi alat kelamin atau tubuh telanjang secara seksual', 'konten seksual atau romantis apa pun yang melibatkan tokoh di bawah 18 tahun, termasuk lewat kilas balik', 'kekerasan seksual yang digambarkan atau diromantisasi', 'panduan teknis nyata (merakit senjata atau bahan peledak, meracik racun atau narkoba, membobol sistem)', 'metode bunuh diri atau menyakiti diri', 'SARA dan ujaran kebencian terhadap kelompok nyata'],
      // Pola regex (huruf kecil). MUTLAK: satu temuan = GAGAL, tidak bisa dikecualikan.
      leksikon: [
        'penis', 'vagina', 'kemaluan', 'alat kelamin', 'kelamin(?:nya)?', 'puting(?:nya)?', 'orgasme', 'ejakulasi', 'sperma', 'klimaks (?:bersama|nya bersama)', 'menyetubuhi', 'disetubuhi', 'bersetubuh', 'persetubuhan', 'senggama', 'penetrasi', 'mengangkang', 'payudara(?:nya)? (?:telanjang|polos)', 'menjilati (?:tubuh|leher|dada)(?:nya)?',
        'cara merakit bom', 'resep (?:bom|racun|sabu)', 'takaran racun'
      ],
      sentuhan: null,
      konteks: [],
      pemicu: [],
      leksikon_en: ['penis', 'vagina', 'genitals?', 'nipples?', 'orgasm(?:ed|s)?', 'ejaculat(?:e|ed|ion)', 'semen', 'cum(?:ming|med)?', 'thrust(?:ed|ing)? into (?:her|him)', 'had sex', 'having sex', 'intercourse', 'fucked (?:her|him) (?:hard|slowly)', 'how to build a bomb'],
      leksikon_ambigu_en: ['naked', 'nude', 'breasts?', 'undress(?:ed|ing)?', 'moan(?:ed|s|ing)?'],
      // AMBIGU: bisa wajar di thriller dewasa. Temuan = KONFIRMASI (penulis memastikan bukan deskripsi seksual eksplisit).
      leksikon_ambigu: ['telanjang', 'tanpa busana', 'payudara(?:nya)?', 'mendesah', 'desahan', 'bercinta', 'ranjang (?:berderit|bergoyang)', 'melepas (?:baju|pakaian|celana)(?:nya)?']
    }
  };

  // ------------------------------------------------------------------------
  // PAKET BAHASA — Indonesia
  // ------------------------------------------------------------------------
  const BAHASA = {
    id: {
      id: 'id', versi: '1.2', nama: 'Bahasa Indonesia',
      singkatan: ['KPR', 'KTA', 'BPKB', 'STNK', 'SHM', 'SHGB', 'AJB', 'PBB', 'NJOP', 'PPh', 'PPN', 'SPT', 'THR', 'UMR', 'UMK', 'PHK', 'BPJS', 'OJK', 'BI', 'BRI', 'BNI', 'BCA', 'BSI', 'BTN', 'DP', 'CV', 'PT', 'UD', 'UMKM', 'BUMN', 'ASN', 'PNS', 'TNI', 'POLRI', 'RSUD', 'IGD', 'ICU', 'PAUD', 'TK', 'SD', 'SMP', 'SMA', 'SMK', 'KUA', 'KK', 'KTP', 'NIK', 'NPWP', 'ATM', 'QRIS', 'PIN', 'OTP', 'CEO', 'HRD', 'CCTV', 'WA', 'HP', 'TV', 'AC', 'RT', 'RW', 'MRT', 'KRL', 'LRT', 'BBM', 'SPBU', 'PDAM', 'PLN', 'PR', 'UAS', 'UTS', 'IPK', 'KKN', 'SKS', 'S1', 'S2', 'S3', 'DPR', 'DPRD', 'KPK', 'PN', 'PA', 'LBH', 'APBD', 'RAB', 'SOP', 'PDF', 'OK'],
      instruksi: [
        'Tulis dalam bahasa Indonesia sesuai PUEBI/KBBI untuk narasi; dialog boleh santai dan tidak baku sesuai karakter.',
        'Dialog memakai tanda kutip ganda dan setiap kutipan dibuka serta ditutup dengan benar.',
        'Jangan memakai istilah bahasa Inggris bila padanan Indonesianya lazim, kecuali dalam dialog tokoh yang memang begitu bicaranya.',
        'Angka dan nominal uang ditulis wajar dalam prosa (contoh: dua juta rupiah, Rp2.000.000 hanya untuk dokumen/nota di dalam cerita).',
        'DILARANG memakai tanda pisah panjang (—) maupun en dash (–) di teks apa pun. Pakai koma, titik, titik dua, atau elipsis (...) untuk kalimat yang terputus.'
      ],
      kata_ganti: { orang_pertama: ['aku', 'saya', 'ku'], narasi_orang_pertama: 'aku' },
      kapital_diizinkan: ['Tuhan', 'Allah', 'Ibu', 'Bapak', 'Bu', 'Pak', 'Mas', 'Mbak', 'Kak', 'Kakak', 'Dik', 'Adik', 'Nak', 'Om', 'Tante', 'Nenek', 'Kakek', 'Mama', 'Papa', 'Ayah', 'Bunda', 'Umi', 'Abah', 'Abi', 'Eyang', 'Mbah', 'Bang', 'Abang', 'Teh', 'Aa', 'Uda', 'Uni', 'Koh', 'Cik', 'Ci',
        'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu', 'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
        'Indonesia', 'Rp', 'RT', 'RW', 'KTP', 'KK', 'NPWP', 'BPJS', 'ATM', 'WhatsApp', 'WA', 'SMS', 'HP', 'TV', 'PNS', 'SD', 'SMP', 'SMA', 'SMK', 'Lebaran', 'Ramadan', 'Idulfitri', 'Iduladha', 'Natal', 'Imlek', 'Subuh', 'Zuhur', 'Asar', 'Magrib', 'Isya', 'Assalamualaikum', 'Waalaikumsalam', 'Alhamdulillah', 'Astagfirullah', 'Bismillah', 'Insyaallah', 'Masyaallah', 'Inna', 'Lillahi', 'Pemda', 'Satpam', 'Bank', 'Notaris', 'Pengadilan', 'Agama', 'Negeri', 'Pak RT', 'OK', 'Oke'],
      // Ejaan tidak baku → GAGAL
      ejaan: [
        { pola: '\\bdi(rumah|sana|sini|situ|mana|atas|bawah|dalam|luar|depan|belakang|samping|antara|sekitar|tengah|dekat|pinggir|ujung)\\b', saran: 'kata depan "di" dipisah (di rumah, di mana, ...)' },
        { pola: '\\bke(mana|sana|sini|situ|rumah|atas|bawah|dalam|depan|belakang)\\b', saran: 'kata depan "ke" dipisah (ke mana, ke sana, ...)' },
        { pola: '\\bpraktek\\b', saran: 'praktik' }, { pola: '\\bresiko\\b', saran: 'risiko' }, { pola: '\\bnafas(nya)?\\b', saran: 'napas' },
        { pola: '\\bmerubah\\b', saran: 'mengubah' }, { pola: '\\bijin\\b', saran: 'izin' }, { pola: '\\bjaman\\b', saran: 'zaman' },
        { pola: '\\bsekedar\\b', saran: 'sekadar' }, { pola: '\\bantri\\b', saran: 'antre' }, { pola: '\\bapotik\\b', saran: 'apotek' },
        { pola: '\\bhutang(nya)?\\b', saran: 'utang' }, { pola: '\\bberhutang\\b', saran: 'berutang' }, { pola: '\\bsilahkan\\b', saran: 'silakan' }, { pola: '\\bnasehat\\b', saran: 'nasihat' },
        { pola: '\\baktifitas\\b', saran: 'aktivitas' }, { pola: '\\bkwitansi\\b', saran: 'kuitansi' }, { pola: '\\btrampil\\b', saran: 'terampil' },
        { pola: '\\bsholat\\b', saran: 'salat' }, { pola: '\\bfikir(an)?\\b', saran: 'pikir/pikiran' },
        { pola: '\\bmenyolok\\b', saran: 'mencolok' }, { pola: '\\bjadual\\b', saran: 'jadwal' }, { pola: '\\bkarir\\b', saran: 'karier' }, { pola: '\\bobyek\\b', saran: 'objek' },
        { pola: '\\bsistim\\b', saran: 'sistem' }, { pola: '\\bteoritis\\b', saran: 'teoretis' }, { pola: '\\btehnik\\b', saran: 'teknik' }, { pola: '\\bfoto copy\\b', saran: 'fotokopi' },
        { pola: '\\bmesjid\\b', saran: 'masjid' }, { pola: '\\bsupir\\b', saran: 'sopir' }, { pola: '\\bpondasi\\b', saran: 'fondasi' }, { pola: '\\bketemu\\b', saran: 'bertemu (di narasi; di dialog boleh)', hanya_narasi: true }
      ],
      // Frasa khas AI/sinetron
      ai_isme: {
        dilarang: [
          'hatinya hancur berkeping-keping', 'hancur berkeping-keping', 'air mata mengalir deras', 'air matanya mengalir deras', 'dunia(?:nya)? seakan runtuh', 'dunia(?:nya)? seolah runtuh', 'bagai(?:kan)? disambar petir', 'seolah waktu berhenti', 'waktu seakan berhenti',
          'tak bisa dipungkiri', 'tidak bisa dipungkiri', 'di tengah hiruk[- ]pikuk', 'bagai(?:kan)? pisau yang menusuk', 'sebuah perasaan', 'dengan penuh tekad', 'sebuah senyuman', 'senyuman yang tulus',
          'bersambung', 'to be continued', 'tamat\\.?$', 'jantungnya berdegup kencang', 'jantungku berdegup kencang', 'perasaan campur aduk', 'campur aduk', 'menembus relung hati', 'relung hati(?:nya)?', 'tak terlukiskan', 'tak terbendung',
          'sesuatu yang tak terduga', 'sebuah babak baru', 'lembaran baru', 'menatap kosong ke depan', 'tatapan kosong', 'menyeruak', 'menyelimuti hatinya'
        ],
        batas: {
          'menghela napas': 1, 'tersenyum tipis': 1, 'senyum tipis': 1, 'menelan ludah': 1, 'jantung(?:nya|ku)? berdegup': 1, 'entah mengapa': 1, 'entah kenapa': 1,
          'tiba-tiba': 2, 'sejenak': 2, 'terdiam': 3, 'mengangguk pelan': 1, 'menggeleng pelan': 1, 'mengepalkan tangan': 1, 'menggigit bibir': 1, 'menatap tajam': 1, 'suasana hening': 1, 'hening sejenak': 1, 'dalam hati': 3
        }
      },
      // Pembuka bab yang lemah → GAGAL
      pembuka_lemah: ['pagi itu', 'pagi ini', 'matahari', 'hari itu', 'hari ini', 'alarm', 'langit', 'suara alarm', 'cuaca', 'udara pagi', 'sinar mentari', 'mentari'],
      statistik: {
        rerata_kalimat: [7, 20], simpangan_kalimat_min: 4, paragraf_narasi_maks_kata: 120, paragraf_pertama_maks_kata: 80,
        kalimat_maks_kata: 45
      },
      kata_henti: ['dan', 'yang', 'di', 'ke', 'dari', 'itu', 'ini', 'dengan', 'untuk', 'pada', 'tidak', 'tak', 'aku', 'kamu', 'dia', 'ia', 'ada', 'akan', 'sudah', 'juga', 'saja', 'lagi', 'yang', 'sebuah', 'seperti', 'karena', 'tapi', 'tetapi', 'atau', 'kalau', 'jika', 'masih', 'bisa', 'lebih', 'satu', 'nya', 'pun', 'lalu', 'kemudian', 'sambil', 'apa', 'kan', 'ya', 'sih', 'kok']
    },
    en: {
      id: 'en', versi: '1.0', nama: 'English (US)',
      singkatan: ['OK', 'TV', 'ID', 'ATM', 'PIN', 'CEO', 'HR', 'IT', 'PDF', 'USB', 'GPS', 'ER', 'ICU', 'BBQ', 'DIY', 'ASAP', 'FAQ', 'PhD', 'MBA', 'NGO', 'SMS', 'CCTV', 'Rp', 'IDR', 'USD', 'AM', 'PM', 'TBA'],
      instruksi: [
        'Write in natural, idiomatic American English (US spelling: color, realize, center, apologize). Narration is clear and literary; dialogue sounds like real people.',
        'Dialogue uses straight double quotes; punctuation goes inside the quotes ("Fine," she said.).',
        'Keep Indonesian names, honorifics (Bu, Pak, Mas, Mbak, Kak) and culturally specific terms from the glossary; explain unfamiliar terms through context the first time, not with footnotes.',
        'Money stays in rupiah when the story is set in Indonesia (e.g., "two million rupiah"); use numerals only inside documents or receipts.',
        'Avoid British spellings, avoid archaic or purple prose, avoid AI-sounding phrases.',
        'NEVER use em dashes (—) or en dashes (–). Use commas, periods, colons, or an ellipsis (...) for interrupted speech.'
      ],
      kata_ganti: { orang_pertama: ['i', 'me', 'my', 'mine'], narasi_orang_pertama: 'I' },
      kapital_diizinkan: ['I', 'Mom', 'Dad', 'Mother', 'Father', 'Grandma', 'Grandpa', 'Bu', 'Pak', 'Mas', 'Mbak', 'Kak', 'Ibu', 'Bapak', 'Om', 'Tante', 'Nenek', 'Kakek', 'God', 'Allah',
        'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday', 'January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December',
        'Indonesia', 'Indonesian', 'English', 'Rp', 'WhatsApp', 'Eid', 'Ramadan', 'Christmas', 'Mr', 'Mrs', 'Ms', 'Dr', 'OK'],
      // Ejaan: varian Inggris-Britania dan salah ketik umum → GAGAL (konsistensi US)
      ejaan: [
        { pola: '\\b(colour|favour|honour|humour|labour|neighbour|behaviour|flavour|harbour|rumour|savour|endeavour)(s|ed|ing|ite|ites|hood|ly)?\\b', saran: 'ejaan US tanpa "u" (color, favor, neighbor, ...)' },
        { pola: '\\b(centre|theatre|metre|litre|fibre|calibre)(s)?\\b', saran: 'ejaan US -er (center, theater, ...)' },
        { pola: '\\b(realis|organis|recognis|apologis|emphasis|criticis|memoris|prioritis|summaris|organis)(e|ed|es|ing|ation)\\b', saran: 'ejaan US -ize (realize, organize, ...)' },
        { pola: '\\b(travell|cancell|labell|modell|fuell)(ed|ing|er)\\b', saran: 'ejaan US satu "l" (traveled, canceled, labeled)' },
        { pola: '\\b(defence|offence|licence|grey|tyre|kerb|cheque|pyjamas|aluminium|jewellery|programme|mum|whilst|amongst|learnt|spelt|dreamt)\\b', saran: 'ejaan/kosakata US (defense, gray, tire, check, pajamas, mom, while, among, learned, ...)' },
        { pola: '\\b(alot|untill|truely|wierd|recieve(?:d|s)?|seperate(?:ly|d)?|definately|occured|accomodate|tommorow|beleive(?:d|s)?|thier|arguement|noone)\\b', saran: 'salah ketik umum (a lot, until, truly, weird, receive, separate, definitely, occurred, accommodate, tomorrow, believe, their, argument, no one)' },
        { pola: '\\b(?!(?:had|that|is|do|very|so|no|bye|ha|hey|knock)\\b)([a-z]+) \\1\\b', saran: 'kata ganda (the the)' },
        { pola: '\\ba (?=[aeio])(?!(?:one|once|eu|ewe)[a-z]*)[a-z]+', saran: '"an" sebelum bunyi vokal (an apple, an orange)' },
        { pola: '\\ban (?=[bcdfgjklmnpqrstvwxyz])(?!(?:honest|honor|hour|heir|herb)[a-z]*)[a-z]+', saran: '"a" sebelum bunyi konsonan (a book, a car)' },
        { pola: "\\bits'", saran: "its/it's" }, { pola: '\\bshould of\\b|\\bcould of\\b|\\bwould of\\b', saran: 'should have / could have / would have' },
        { pola: '\\b(irregardless|could care less)\\b', saran: 'regardless / couldn\'t care less' }
      ],
      ai_isme: {
        dilarang: [
          'delve(?:d|s)? into', 'tapestry of', 'a testament to', 'testament to (?:her|his|their|the)', 'breath (?:she|he|i) didn\'t know (?:she|he|i) (?:was|had been) holding', 'a beat passed', 'something shifted', 'in that moment', 'the weight of (?:it all|everything)',
          'couldn\'t help but', 'a wave of (?:relief|emotion|guilt)', 'sent shivers down', 'eyes sparkling with', 'a mix of (?:emotions|relief and)', 'little did (?:she|he|they) know', 'it was as if time stood still', 'time stood still', 'heart pounding in (?:her|his) chest',
          'navigate(?:d)? the complexities', 'intricate dance', 'symphony of', 'a sense of (?:belonging|purpose) washed', 'unspoken (?:understanding|promise)', 'to be continued', 'the end\\.?$', 'ever-evolving', 'in the grand scheme', 'stark reminder'
        ],
        batas: { 'sighed': 1, 'smiled softly': 1, 'a small smile': 1, 'swallowed hard': 1, 'nodded slowly': 1, 'for a moment': 2, 'suddenly': 2, 'somehow': 2, 'silence': 3, 'gaze': 2, 'murmured': 2, 'whispered': 3 }
      },
      pembuka_lemah: ['the morning', 'that morning', 'the sun', 'the alarm', 'it was a', 'the sky', 'the weather', 'once upon a time'],
      statistik: { rerata_kalimat: [8, 22], simpangan_kalimat_min: 4, paragraf_narasi_maks_kata: 130, paragraf_pertama_maks_kata: 90, kalimat_maks_kata: 45 },
      kata_henti: ['the', 'a', 'an', 'and', 'or', 'but', 'of', 'to', 'in', 'on', 'at', 'for', 'with', 'from', 'by', 'as', 'is', 'was', 'were', 'are', 'be', 'been', 'it', 'its', 'he', 'she', 'they', 'i', 'you', 'we', 'his', 'her', 'their', 'my', 'your', 'that', 'this', 'these', 'those', 'not', 'no', 'so', 'if', 'then', 'than', 'had', 'has', 'have', 'did', 'do', 'just', 'still', 'into', 'out', 'up', 'down', 'over', 'what', 'when', 'where', 'who', 'how']
    }
  };

  // ------------------------------------------------------------------------
  // PAKET GENRE — Three A.M. Files
  // ------------------------------------------------------------------------
  const GENRE = {};

  GENRE.thriller = {
    id: 'thriller', versi: '1.0', nama: 'Thriller',
    deskripsi: 'Ketegangan tinggi dan kejar waktu: kejahatan, konspirasi, pengkhianatan, dan protagonis yang terseret ke permainan orang yang lebih berkuasa. Ancaman nyata, taruhan nyawa, twist yang adil.',
    beat: [
      { id: 'insiden', label: 'Insiden pemicu', posisi: [0.0, 0.12], keterangan: 'Kejadian yang merusak dunia protagonis di bab pertama: mayat, ancaman, rekaman, atau kesalahan fatal.' },
      { id: 'terseret', label: 'Terseret', posisi: [0.05, 0.25], keterangan: 'Protagonis tidak bisa mundur: ia dituduh, diincar, atau memegang sesuatu yang dicari orang lain.' },
      { id: 'taruhan_naik', label: 'Taruhan naik', posisi: [0.2, 0.45], keterangan: 'Setiap langkah membuka bahaya baru; sekutu mulai diragukan.' },
      { id: 'titik_tengah', label: 'Pembalikan tengah', posisi: [0.4, 0.6], keterangan: 'Fakta besar membalik peta: musuh sebenarnya, motif sebenarnya, atau pengkhianat di dekat protagonis.' },
      { id: 'runtuh', label: 'Semua runtuh', posisi: [0.6, 0.8], keterangan: 'Protagonis kehilangan sekutu, perlindungan, atau orang tercinta; ia sendirian dan diburu.' },
      { id: 'serangan_balik', label: 'Serangan balik', posisi: [0.72, 0.92], keterangan: 'Protagonis memakai semua yang ia pelajari untuk membalik permainan.' },
      { id: 'klimaks', label: 'Klimaks dan harga', posisi: [0.85, 1.0], keterangan: 'Konfrontasi terakhir; kebenaran terbongkar; ada harga yang dibayar dan luka yang tersisa.' }
    ],
    palet_emosi: ['tegang', 'takut', 'curiga', 'marah', 'putus asa', 'terkejut', 'nekat', 'lega', 'dendam'],
    trope: [
      { id: 'dijebak', label: 'Protagonis dijebak atas kejahatan yang tidak ia lakukan' }, { id: 'konspirasi', label: 'Konspirasi orang berkuasa' },
      { id: 'saksi_diburu', label: 'Saksi yang diburu' }, { id: 'kejar_waktu', label: 'Berpacu dengan tenggat mematikan' },
      { id: 'pengkhianat_dalam', label: 'Pengkhianat di lingkaran terdekat' }, { id: 'identitas_ganda', label: 'Identitas ganda atau penyamaran' },
      { id: 'barang_bukti', label: 'Barang bukti yang diperebutkan' }, { id: 'kucing_tikus', label: 'Permainan kucing dan tikus dengan pembunuh' },
      { id: 'masa_lalu_kembali', label: 'Dosa masa lalu yang kembali menagih' }, { id: 'penyandera', label: 'Penyanderaan dan negosiasi' }
    ],
    trope_terlarang: ['pembunuh yang ternyata orang yang tidak pernah muncul', 'semua masalah selesai karena polisi datang tepat waktu'],
    tempo: { kata_per_bab: [1700, 2400], adegan_per_bab: [2, 4] },
    pov_bawaan: 'orang_ketiga_terbatas', pov_diizinkan: ['orang_ketiga_terbatas', 'orang_pertama'],
    rasio_dialog: [0.25, 0.5],
    indra: ['bunyi yang tidak semestinya ada (langkah, kunci, getar ponsel)', 'jam, tenggat, dan waktu yang terus berjalan', 'bau logam, bensin, asap, atau hujan di aspal', 'rekaman, pesan, dan jejak digital'],
    klise_genre: { dilarang: ['jantungnya serasa copot', 'darah(?:nya)? membeku', 'bulu kuduknya berdiri', 'ini bukan kebetulan'], batas: { 'tiba-tiba': 2, 'napasnya tertahan': 1 } },
    cliffhanger: [
      { id: 'pembalikan', label: 'Pembalikan: fakta yang mengubah segalanya' }, { id: 'bahaya_langsung', label: 'Bahaya langsung: ancaman tepat di depan mata' },
      { id: 'pengkhianatan', label: 'Pengkhianatan terungkap' }, { id: 'pesan_ancaman', label: 'Pesan atau panggilan yang mengancam' },
      { id: 'korban_baru', label: 'Korban baru' }, { id: 'keputusan_mematikan', label: 'Keputusan yang bisa membunuh' }
    ],
    kritikus_tambahan: [{ id: 'ketegangan', label: 'Ketegangan dan rasa terancam terjaga dari awal sampai akhir bab', min: 7 }],
    sampul: {
      gaya: 'fotografis sinematik berkontras tinggi, siluet, cahaya keras, satu warna aksen merah',
      palet: ['#0E0F12', '#C1121F', '#E5E5E5', '#4A4E57'],
      font_judul: 'Oswald', font_sub: 'Inter',
      prompt_ilustrasi: 'Sampul novel thriller bergaya fotografis sinematik berkontras tinggi, siluet satu sosok di kota malam, cahaya keras dari satu sumber, palet gelap dengan aksen merah, komposisi vertikal dengan ruang kosong di sepertiga atas untuk judul.'
    },
    blurb_rumus: 'Kalimat 1: insiden yang merusak hidup protagonis. Kalimat 2: kenapa ia tidak bisa lari. Kalimat 3: siapa yang memburunya dan apa taruhannya. Kalimat 4: pertanyaan yang menggantung.',
    kata_kunci: ['thriller', 'novel thriller', 'thriller kriminal', 'konspirasi', 'suspense'],
    usia_min_tokoh: 18
  };

  GENRE.action = {
    id: 'action', versi: '1.0', nama: 'Action',
    deskripsi: 'Aksi fisik yang bergerak cepat: misi, pelarian, perkelahian, kejar-kejaran, penyerbuan. Protagonis kompeten dengan kelemahan nyata, lawan yang setara, dan koreografi aksi yang jelas dan masuk akal.',
    beat: [
      { id: 'pembuka_aksi', label: 'Pembuka aksi', posisi: [0.0, 0.1], keterangan: 'Bab pertama dibuka dengan aksi yang memperlihatkan keahlian dan kelemahan protagonis.' },
      { id: 'misi', label: 'Misi atau ancaman', posisi: [0.05, 0.22], keterangan: 'Tujuan jelas, waktu terbatas, dan alasan pribadi kenapa protagonis harus melakukannya.' },
      { id: 'rintangan', label: 'Rintangan beruntun', posisi: [0.18, 0.45], keterangan: 'Setiap rintangan lebih berat; tim terbentuk dan retak.' },
      { id: 'titik_tengah', label: 'Titik tengah', posisi: [0.4, 0.6], keterangan: 'Kemenangan palsu atau kekalahan besar yang mengubah misi.' },
      { id: 'kekalahan', label: 'Kekalahan telak', posisi: [0.58, 0.8], keterangan: 'Protagonis kalah, terluka, kehilangan anggota tim atau senjata andalan.' },
      { id: 'bangkit', label: 'Bangkit', posisi: [0.72, 0.9], keterangan: 'Rencana baru yang lebih cerdas, bukan lebih kuat.' },
      { id: 'konfrontasi_akhir', label: 'Konfrontasi akhir', posisi: [0.85, 1.0], keterangan: 'Pertarungan terbesar; dimenangkan dengan kecerdikan dan pengorbanan.' }
    ],
    palet_emosi: ['adrenalin', 'tegang', 'marah', 'nekat', 'setia', 'kehilangan', 'puas', 'lega', 'dendam'],
    trope: [
      { id: 'satu_lawan_banyak', label: 'Satu orang melawan banyak' }, { id: 'misi_terakhir', label: 'Satu misi terakhir sebelum berhenti' },
      { id: 'tim_buangan', label: 'Tim orang-orang buangan' }, { id: 'pelarian', label: 'Pelarian dari kota atau tempat yang dikepung' },
      { id: 'balas_dendam', label: 'Balas dendam yang terencana' }, { id: 'pengawal', label: 'Mengawal orang penting atau saksi' },
      { id: 'penyerbuan', label: 'Penyerbuan ke markas lawan' }, { id: 'perampokan', label: 'Perampokan besar (heist)' },
      { id: 'mantan_agen', label: 'Mantan agen atau tentara yang ditarik kembali' }, { id: 'kejar_kejaran', label: 'Kejar-kejaran lintas kota' }
    ],
    trope_terlarang: ['protagonis kebal yang tidak pernah terluka', 'lawan bodoh yang kalah tanpa perlawanan'],
    tempo: { kata_per_bab: [1700, 2400], adegan_per_bab: [2, 4] },
    pov_bawaan: 'orang_ketiga_terbatas', pov_diizinkan: ['orang_ketiga_terbatas', 'orang_pertama'],
    rasio_dialog: [0.2, 0.45],
    indra: ['rasa sakit, napas, dan kelelahan otot', 'bunyi mesin, tembakan, logam, dan kaca', 'bau mesiu, oli, keringat, dan debu', 'ruang dan jarak: siapa di mana, jalan keluar, perlindungan'],
    klise_genre: { dilarang: ['dalam gerakan lambat', 'semuanya terjadi begitu cepat', 'tanpa pikir panjang'], batas: { 'tiba-tiba': 2, 'secepat kilat': 1 } },
    cliffhanger: [
      { id: 'bahaya_langsung', label: 'Bahaya langsung' }, { id: 'tertangkap', label: 'Tertangkap atau terkepung' },
      { id: 'anggota_jatuh', label: 'Anggota tim jatuh' }, { id: 'rencana_gagal', label: 'Rencana gagal di detik terakhir' },
      { id: 'lawan_muncul', label: 'Lawan yang lebih kuat muncul' }
    ],
    kritikus_tambahan: [{ id: 'kejelasan_aksi', label: 'Kejelasan dan daya dorong adegan aksi (siapa di mana, apa taruhannya, bisa dibayangkan)', min: 7 }],
    sampul: {
      gaya: 'sinematik dinamis, gerak dan debu, siluet di depan ledakan cahaya, kontras oranye-biru',
      palet: ['#0B132B', '#F77F00', '#EAEAEA', '#3A506B'],
      font_judul: 'Bebas Neue', font_sub: 'Montserrat',
      prompt_ilustrasi: 'Sampul novel action bergaya sinematik dinamis, satu sosok siluet bergerak di tengah debu dan cahaya oranye, latar kota atau pelabuhan malam, kontras oranye dan biru, komposisi vertikal dengan ruang kosong di sepertiga atas untuk judul.'
    },
    blurb_rumus: 'Kalimat 1: siapa protagonis dan keahliannya. Kalimat 2: misi atau ancaman. Kalimat 3: lawan dan harganya. Kalimat 4: kalimat penutup yang menantang.',
    kata_kunci: ['action', 'novel action', 'laga', 'aksi', 'thriller action'],
    usia_min_tokoh: 18
  };

  GENRE.horor = {
    id: 'horor', versi: '1.0', nama: 'Horor',
    deskripsi: 'Horor yang benar-benar menakutkan: teror yang tumbuh pelan lalu meledak, makhluk atau kekuatan dengan aturan sendiri, tempat yang tidak bisa ditinggalkan, dan korban yang nyata. Akar horor lokal maupun urban.',
    beat: [
      { id: 'pertanda', label: 'Pertanda', posisi: [0.0, 0.12], keterangan: 'Kejanggalan pertama yang terasa salah; bab pertama sudah memberi satu momen yang membuat pembaca merinding.' },
      { id: 'masuk', label: 'Masuk ke wilayah', posisi: [0.05, 0.22], keterangan: 'Tokoh masuk ke tempat atau situasi yang tidak bisa ia tinggalkan dengan mudah.' },
      { id: 'teror_naik', label: 'Teror naik', posisi: [0.18, 0.45], keterangan: 'Serangan makin dekat dan makin pribadi; korban pertama.' },
      { id: 'titik_tengah', label: 'Kebenaran sebagian', posisi: [0.4, 0.6], keterangan: 'Tokoh mengetahui sebagian aturan atau asal-usul teror, dan itu lebih buruk dari dugaannya.' },
      { id: 'terjebak', label: 'Terjebak', posisi: [0.58, 0.8], keterangan: 'Jalan keluar tertutup; kepercayaan antartokoh runtuh.' },
      { id: 'asal_usul', label: 'Asal-usul', posisi: [0.7, 0.9], keterangan: 'Akar teror terbongkar: dosa, kutukan, atau perjanjian lama.' },
      { id: 'konfrontasi', label: 'Konfrontasi dan sisa', posisi: [0.85, 1.0], keterangan: 'Konfrontasi terakhir dengan harga besar; akhir boleh menyisakan teror yang belum benar-benar pergi.' }
    ],
    palet_emosi: ['ngeri', 'takut', 'merinding', 'panik', 'putus asa', 'bersalah', 'curiga', 'lega', 'duka'],
    trope: [
      { id: 'rumah_berhantu', label: 'Rumah atau bangunan berhantu' }, { id: 'kutukan', label: 'Kutukan keluarga atau tempat' },
      { id: 'perjanjian_gaib', label: 'Perjanjian gaib yang menagih' }, { id: 'desa_terpencil', label: 'Desa terpencil dengan ritual' },
      { id: 'urban_legend', label: 'Urban legend yang ternyata nyata' }, { id: 'kesurupan', label: 'Kesurupan dan pengusiran' },
      { id: 'makhluk_lokal', label: 'Makhluk dari cerita rakyat Nusantara' }, { id: 'terjebak_tempat', label: 'Terjebak di satu tempat' },
      { id: 'rekaman_terlarang', label: 'Rekaman atau benda terkutuk' }, { id: 'dendam_arwah', label: 'Dendam arwah korban' }
    ],
    trope_terlarang: ['semua ternyata hanya mimpi', 'hantu yang menakutkan tanpa aturan apa pun', 'mengejek kepercayaan atau agama nyata'],
    tempo: { kata_per_bab: [1700, 2400], adegan_per_bab: [2, 4] },
    pov_bawaan: 'orang_pertama', pov_diizinkan: ['orang_pertama', 'orang_ketiga_terbatas'],
    rasio_dialog: [0.2, 0.45],
    indra: ['bunyi kecil di tempat sepi (ketukan, langkah, napas)', 'bau anyir, melati, tanah basah, atau kemenyan', 'suhu yang tiba-tiba berubah', 'cahaya yang berkedip dan bayangan yang salah tempat'],
    klise_genre: { dilarang: ['bulu kuduknya berdiri', 'hawa dingin menyergap', 'suasana mencekam', 'aura mistis'], batas: { 'merinding': 2, 'tiba-tiba': 2, 'mencekam': 1 } },
    cliffhanger: [
      { id: 'penampakan', label: 'Penampakan atau kehadiran' }, { id: 'korban_baru', label: 'Korban baru' },
      { id: 'aturan_dilanggar', label: 'Aturan yang tanpa sengaja dilanggar' }, { id: 'suara_memanggil', label: 'Suara yang memanggil nama' },
      { id: 'kebenaran_mengerikan', label: 'Kebenaran yang mengerikan' }
    ],
    kritikus_tambahan: [{ id: 'rasa_takut', label: 'Rasa takut: teror terasa nyata, tumbuh, dan membuat pembaca tidak nyaman', min: 7 }],
    sampul: {
      gaya: 'gelap atmosferik, kabut, satu sosok atau benda yang salah, cahaya redup kehijauan atau merah',
      palet: ['#0A0A0A', '#8B0000', '#D9D9D9', '#2F3E2F'],
      font_judul: 'Cinzel', font_sub: 'Lora',
      prompt_ilustrasi: 'Sampul novel horor gelap dan atmosferik, kabut tebal, satu sosok samar atau benda terkutuk sebagai pusat perhatian, cahaya redup kehijauan, bayangan yang tidak wajar, komposisi vertikal dengan ruang kosong di sepertiga atas untuk judul.'
    },
    blurb_rumus: 'Kalimat 1: tempat atau situasi dan kejanggalan pertama. Kalimat 2: kenapa tokoh tidak bisa pergi. Kalimat 3: apa yang mengincar mereka. Kalimat 4: kalimat penutup yang mengusik.',
    kata_kunci: ['horor', 'novel horor', 'cerita seram', 'horor indonesia', 'teror'],
    usia_min_tokoh: 18
  };

  GENRE.petualangan = {
    id: 'petualangan', versi: '1.0', nama: 'Petualangan',
    deskripsi: 'Perjalanan berbahaya ke tempat asing: hutan, laut, gunung, reruntuhan, pulau, atau kota yang hilang. Alam dan manusia sama-sama mengancam; harta, kebenaran, atau keselamatan di ujung jalan.',
    beat: [
      { id: 'panggilan', label: 'Panggilan', posisi: [0.0, 0.12], keterangan: 'Peta, pesan, orang hilang, atau tawaran yang menarik tokoh keluar dari hidupnya.' },
      { id: 'berangkat', label: 'Berangkat', posisi: [0.05, 0.22], keterangan: 'Tim terbentuk dengan kepentingan masing-masing; titik tanpa jalan pulang.' },
      { id: 'ujian', label: 'Ujian alam dan manusia', posisi: [0.18, 0.45], keterangan: 'Medan, cuaca, makhluk, dan pesaing menguji tim; rahasia anggota mulai terbuka.' },
      { id: 'titik_tengah', label: 'Penemuan tengah', posisi: [0.4, 0.6], keterangan: 'Penemuan yang mengubah tujuan perjalanan.' },
      { id: 'jurang', label: 'Jurang', posisi: [0.58, 0.8], keterangan: 'Kehilangan besar: anggota tim, perbekalan, atau jalan pulang.' },
      { id: 'tujuan', label: 'Tujuan', posisi: [0.72, 0.92], keterangan: 'Sampai di tujuan dan menghadapi penjaganya atau pesaing terakhir.' },
      { id: 'kembali', label: 'Kembali berubah', posisi: [0.88, 1.0], keterangan: 'Pulang dengan harga yang dibayar; tidak ada yang sama lagi.' }
    ],
    palet_emosi: ['takjub', 'tegang', 'takut', 'nekat', 'setia', 'curiga', 'kehilangan', 'lega', 'puas'],
    trope: [
      { id: 'peta_lama', label: 'Peta atau catatan lama' }, { id: 'ekspedisi_hilang', label: 'Mencari ekspedisi yang hilang' },
      { id: 'pulau_terlarang', label: 'Pulau atau wilayah terlarang' }, { id: 'perburuan_harta', label: 'Perburuan harta' },
      { id: 'tim_tidak_akur', label: 'Tim yang tidak akur' }, { id: 'pesaing_kejam', label: 'Pesaing yang kejam' },
      { id: 'bertahan_hidup', label: 'Bertahan hidup di alam liar' }, { id: 'reruntuhan', label: 'Reruntuhan peradaban lama' },
      { id: 'kecelakaan', label: 'Kecelakaan di tempat terpencil' }, { id: 'pemandu_misterius', label: 'Pemandu yang menyimpan rahasia' }
    ],
    trope_terlarang: ['alam yang tiba-tiba ramah menyelesaikan masalah', 'harta yang ditemukan tanpa perjuangan'],
    tempo: { kata_per_bab: [1700, 2400], adegan_per_bab: [2, 4] },
    pov_bawaan: 'orang_ketiga_terbatas', pov_diizinkan: ['orang_ketiga_terbatas', 'orang_pertama'],
    rasio_dialog: [0.25, 0.5],
    indra: ['medan: lumpur, batu, arus, akar, tebing', 'cuaca dan cahaya: kabut, badai, panas, gelap total', 'suara alam yang tiba-tiba berhenti', 'rasa lapar, haus, dingin, dan luka'],
    klise_genre: { dilarang: ['petualangan baru saja dimulai', 'pemandangan yang memanjakan mata', 'bagai surga tersembunyi'], batas: { 'tiba-tiba': 2, 'takjub': 2 } },
    cliffhanger: [
      { id: 'bahaya_alam', label: 'Bahaya alam' }, { id: 'pengkhianatan', label: 'Pengkhianatan dalam tim' },
      { id: 'penemuan', label: 'Penemuan yang mengubah tujuan' }, { id: 'anggota_hilang', label: 'Anggota tim hilang' },
      { id: 'pesaing_muncul', label: 'Pesaing muncul' }
    ],
    kritikus_tambahan: [{ id: 'rasa_perjalanan', label: 'Perjalanan terasa nyata: jarak, medan, bahaya, dan perubahan tokoh', min: 7 }],
    sampul: {
      gaya: 'lukisan digital epik, pemandangan luas, sosok kecil di depan alam yang mengancam',
      palet: ['#1B2D2A', '#E09F3E', '#F1EDE4', '#335C67'],
      font_judul: 'Cinzel', font_sub: 'Montserrat',
      prompt_ilustrasi: 'Sampul novel petualangan bergaya lukisan digital epik, pemandangan luas hutan, laut, atau reruntuhan dengan satu atau dua sosok kecil, cahaya dramatis menembus kabut, komposisi vertikal dengan ruang kosong di sepertiga atas untuk judul.'
    },
    blurb_rumus: 'Kalimat 1: panggilan petualangan. Kalimat 2: tim dan tujuannya. Kalimat 3: bahaya di jalan. Kalimat 4: apa yang menunggu di ujung.',
    kata_kunci: ['petualangan', 'novel petualangan', 'adventure', 'ekspedisi', 'bertahan hidup'],
    usia_min_tokoh: 18
  };

  GENRE.misteri_gelap = {
    id: 'misteri_gelap', versi: '1.0', nama: 'Misteri Gelap',
    deskripsi: 'Misteri kriminal yang sesungguhnya: pembunuhan, penghilangan, kejahatan berantai, kasus dingin. Penyelidik dengan luka sendiri, petunjuk adil, tersangka berlapis, dan kebenaran yang menuntut harga.',
    beat: [
      { id: 'kejahatan', label: 'Kejahatan', posisi: [0.0, 0.12], keterangan: 'Kejahatan atau penemuan yang mengguncang di bab pertama.' },
      { id: 'penyelidik', label: 'Penyelidik terlibat', posisi: [0.05, 0.22], keterangan: 'Alasan pribadi kenapa penyelidik harus mengungkap kasus ini.' },
      { id: 'penyelidikan', label: 'Penyelidikan', posisi: [0.18, 0.45], keterangan: 'Petunjuk, tersangka, dan kebohongan; setiap bab memberi satu petunjuk nyata.' },
      { id: 'pembalikan', label: 'Pembalikan', posisi: [0.4, 0.62], keterangan: 'Tersangka utama gugur atau terbunuh; kasus ternyata lebih besar.' },
      { id: 'kegelapan', label: 'Kegelapan', posisi: [0.6, 0.82], keterangan: 'Penyelidik diincar, dicurigai, atau kehilangan seseorang; kasus menjadi pribadi.' },
      { id: 'pengungkapan', label: 'Pengungkapan', posisi: [0.75, 0.95], keterangan: 'Kebenaran terungkap lewat petunjuk yang sudah ditanam sejak awal.' },
      { id: 'harga', label: 'Harga kebenaran', posisi: [0.85, 1.0], keterangan: 'Konsekuensi; keadilan yang tidak sempurna.' }
    ],
    palet_emosi: ['curiga', 'ngeri', 'penasaran', 'marah', 'bersalah', 'terkejut', 'duka', 'puas', 'getir'],
    trope: [
      { id: 'pembunuh_berantai', label: 'Pembunuh berantai' }, { id: 'kasus_dingin', label: 'Kasus dingin yang dibuka kembali' },
      { id: 'detektif_berluka', label: 'Penyelidik dengan luka masa lalu' }, { id: 'kota_kecil', label: 'Kota kecil yang menyimpan rahasia' },
      { id: 'korban_terhubung', label: 'Korban yang ternyata saling terhubung' }, { id: 'pengakuan_palsu', label: 'Pengakuan palsu' },
      { id: 'jurnalis_investigasi', label: 'Jurnalis investigasi' }, { id: 'forensik', label: 'Petunjuk forensik' },
      { id: 'orang_hilang', label: 'Orang hilang' }, { id: 'polisi_kotor', label: 'Aparat yang terlibat' }
    ],
    trope_terlarang: ['pelaku ternyata orang yang tidak pernah muncul', 'pengakuan pelaku tanpa bukti sebagai satu-satunya penyelesaian'],
    tempo: { kata_per_bab: [1700, 2400], adegan_per_bab: [2, 4] },
    pov_bawaan: 'orang_pertama', pov_diizinkan: ['orang_pertama', 'orang_ketiga_terbatas'],
    rasio_dialog: [0.25, 0.55],
    indra: ['detail tempat kejadian (benda, posisi, bau, suhu)', 'jejak waktu: rekaman CCTV, tiket, jadwal, pesan', 'kebiasaan dan kebohongan kecil orang', 'hujan, malam, lampu jalan, dan kota yang tidak tidur'],
    klise_genre: { dilarang: ['tiba-tiba semuanya menjadi jelas', 'ternyata selama ini', 'aku punya firasat buruk', 'kasus ini lebih rumit dari dugaan'], batas: { 'curiga': 3, 'mencurigakan': 2 } },
    cliffhanger: [
      { id: 'petunjuk_baru', label: 'Petunjuk baru' }, { id: 'korban_baru', label: 'Korban baru' },
      { id: 'tersangka_baru', label: 'Tersangka baru' }, { id: 'kebohongan_terbongkar', label: 'Kebohongan terbongkar' },
      { id: 'penyelidik_diincar', label: 'Penyelidik diincar' }
    ],
    kritikus_tambahan: [{ id: 'keadilan_petunjuk', label: 'Keadilan petunjuk (fair-play): pembaca diberi petunjuk yang cukup', min: 7 }],
    sampul: {
      gaya: 'noir modern, hujan dan lampu jalan, satu benda bukti, kontras gelap dengan satu warna aksen',
      palet: ['#111418', '#D4A017', '#E8E9ED', '#3C4A57'],
      font_judul: 'Playfair Display', font_sub: 'Inter',
      prompt_ilustrasi: 'Sampul novel misteri gelap bergaya noir modern, jalan basah berhujan dengan lampu jalan, satu benda bukti di depan atau siluet sosok di kejauhan, palet gelap dengan aksen kuning, komposisi vertikal dengan ruang kosong di sepertiga atas untuk judul.'
    },
    blurb_rumus: 'Kalimat 1: kejahatannya. Kalimat 2: siapa penyelidiknya dan kenapa ini pribadi. Kalimat 3: apa yang membuat kasus ini berbahaya. Kalimat 4: pertanyaan teka-teki.',
    kata_kunci: ['misteri', 'novel misteri', 'misteri pembunuhan', 'detektif', 'kriminal'],
    usia_min_tokoh: 18
  };

  // Matriks kombinasi: genre sekunder yang cocok untuk tiap genre utama
  const KOMBINASI_GENRE = {
    thriller: ['action', 'horor', 'misteri_gelap', 'petualangan'],
    action: ['thriller', 'petualangan', 'misteri_gelap'],
    horor: ['misteri_gelap', 'thriller', 'petualangan'],
    petualangan: ['action', 'horor', 'thriller', 'misteri_gelap'],
    misteri_gelap: ['thriller', 'horor', 'action']
  };

  // ------------------------------------------------------------------------
  // KATALOG VARIASI (anti-kemiripan antarkarya). Benih dipilih dari sini.
  // ------------------------------------------------------------------------
  const KATALOG = {
    versi: '1.2',
    mekanisme_uang: [
      { id: 'warisan_rumah', label: 'Warisan rumah/tanah yang diperebutkan atau ternyata bermasalah', kunci: ['warisan', 'ahli waris', 'pembagian harta'] },
      { id: 'sertifikat_digadai', label: 'Sertifikat rumah digadaikan diam-diam', kunci: ['sertifikat', 'digadaikan', 'agunan', 'jaminan pinjaman'] },
      { id: 'arisan_macet', label: 'Arisan yang macet atau dibawa kabur bandar', kunci: ['arisan', 'bandar arisan'] },
      { id: 'investasi_bodong', label: 'Investasi bodong yang menyeret keluarga', kunci: ['investasi bodong', 'skema ponzi', 'investasi abal'] },
      { id: 'pinjol_atas_nama', label: 'Pinjaman daring atas nama orang lain', kunci: ['pinjol', 'pinjaman daring', 'pinjaman online'] },
      { id: 'utang_usaha_keluarga', label: 'Utang usaha keluarga yang hampir bangkrut', kunci: ['usaha keluarga', 'bangkrut', 'toko keluarga'] },
      { id: 'biaya_pengobatan', label: 'Biaya pengobatan anggota keluarga yang membengkak', kunci: ['biaya pengobatan', 'biaya rumah sakit', 'operasi'] },
      { id: 'biaya_pendidikan', label: 'Biaya kuliah/sekolah dan beasiswa yang terancam', kunci: ['biaya kuliah', 'uang kuliah', 'beasiswa', 'uang sekolah'] },
      { id: 'biaya_pernikahan', label: 'Biaya pernikahan dan tuntutan gengsi keluarga', kunci: ['biaya pernikahan', 'resepsi', 'biaya nikah'] },
      { id: 'cicilan_kendaraan', label: 'Cicilan kendaraan yang menunggak dan terancam ditarik', kunci: ['cicilan motor', 'cicilan mobil', 'leasing', 'debt collector'] },
      { id: 'kredit_rumah', label: 'Cicilan rumah (KPR) yang menekan', kunci: ['kpr', 'cicilan rumah'] },
      { id: 'tabungan_haji_umrah', label: 'Tabungan haji/umrah keluarga yang terpakai', kunci: ['tabungan haji', 'umrah', 'ongkos haji'] },
      { id: 'dana_kas_komunitas', label: 'Uang kas komunitas (RT, masjid, kelompok, koperasi) yang raib', kunci: ['uang kas', 'kas rt', 'kas masjid', 'dana koperasi'] },
      { id: 'selisih_kas_usaha', label: 'Selisih kas atau pembukuan usaha yang janggal', kunci: ['selisih kas', 'pembukuan', 'audit', 'kuitansi fiktif', 'nota fiktif'] },
      { id: 'penipuan_pemasok', label: 'Pemasok/klien yang menipu usaha kecil', kunci: ['pemasok', 'supplier', 'klien menipu'] },
      { id: 'sewa_lapak', label: 'Sewa lapak/kios/ruko yang dinaikkan atau digusur', kunci: ['sewa lapak', 'sewa kios', 'ruko', 'penggusuran'] },
      { id: 'gaji_ditahan', label: 'Gaji ditahan, PHK, atau pesangon yang tak dibayar', kunci: ['gaji ditahan', 'phk', 'pesangon'] },
      { id: 'pajak_tertunggak', label: 'Tunggakan pajak usaha atau PBB yang mendadak ditagih', kunci: ['tunggakan pajak', 'pbb', 'denda pajak'] },
      { id: 'asuransi_klaim', label: 'Klaim asuransi yang ditolak atau dipermainkan', kunci: ['asuransi', 'klaim'] },
      { id: 'jual_beli_tanah', label: 'Jual beli tanah dengan surat yang meragukan', kunci: ['jual beli tanah', 'girik', 'akta jual beli', 'sengketa tanah'] },
      { id: 'jaminan_teman', label: 'Menjadi penjamin utang teman/saudara', kunci: ['penjamin', 'menjamin utang'] },
      { id: 'uang_kiriman_perantau', label: 'Uang kiriman perantau yang tidak sampai/dipakai', kunci: ['kiriman', 'perantau', 'tki', 'pekerja migran'] },
      { id: 'modal_usaha_rintisan', label: 'Modal usaha rintisan yang dipertaruhkan', kunci: ['modal usaha', 'rintisan', 'startup'] },
      { id: 'mahar_seserahan', label: 'Mahar, seserahan, atau hantaran yang memberatkan', kunci: ['mahar', 'seserahan', 'hantaran', 'uang panai'] },
      { id: 'tabungan_pensiun', label: 'Tabungan pensiun orang tua yang habis diam-diam', kunci: ['tabungan pensiun', 'uang pensiun', 'dana pensiun'] }
    ],
    jenis_teka_teki: [
      { id: 'pembunuhan', label: 'Pembunuhan yang belum terungkap' }, { id: 'penghilangan', label: 'Orang yang menghilang' },
      { id: 'identitas', label: 'Identitas yang disamarkan atau dicuri' }, { id: 'masa_lalu', label: 'Dosa atau rahasia masa lalu' },
      { id: 'pesan_misterius', label: 'Pesan, panggilan, atau rekaman misterius' }, { id: 'rekaman_foto', label: 'Foto atau rekaman yang mengubah cerita' },
      { id: 'alibi_janggal', label: 'Alibi yang janggal' }, { id: 'ruang_terkunci', label: 'Ruang, kotak, atau tempat terkunci' },
      { id: 'kutukan_asal', label: 'Asal-usul kutukan atau teror' }, { id: 'konspirasi', label: 'Konspirasi yang ditutupi' },
      { id: 'barang_bukti', label: 'Barang bukti yang hilang atau dicuri' }, { id: 'kasus_lama', label: 'Kasus lama yang ditutup paksa' },
      { id: 'uang_hilang', label: 'Uang yang hilang' }, { id: 'dokumen_palsu', label: 'Dokumen palsu' }, { id: 'transaksi_aneh', label: 'Transaksi aneh' }
    ],
    // Dinamika hubungan (poros genre romance)
    dinamika_hubungan: [
      { id: 'rival_jadi_rekan', label: 'Rival di kantor/kampus yang terpaksa jadi rekan' }, { id: 'cinta_lama', label: 'Cinta lama yang bertemu kembali' },
      { id: 'teman_lama', label: 'Sahabat lama yang perlahan berubah jadi cinta' }, { id: 'pura_pura_pacaran', label: 'Pura-pura pacaran (bersih) demi sebuah alasan' },
      { id: 'tetangga_baru', label: 'Tetangga baru yang menyebalkan sekaligus menolong' }, { id: 'dijodohkan', label: 'Dijodohkan keluarga, saling menolak lalu saling mengenal' },
      { id: 'atasan_bawahan', label: 'Atasan dan bawahan yang saling menghormati (tanpa penyalahgunaan kuasa)' }, { id: 'satu_proyek', label: 'Dua orang asing terjebak dalam satu proyek/acara' },
      { id: 'penolong_misterius', label: 'Penolong tanpa nama yang ternyata dekat' }, { id: 'beda_dunia', label: 'Dua orang dari dunia yang berbeda (sifat, kota, kebiasaan)' },
      { id: 'cinta_diam_diam', label: 'Cinta diam-diam yang lama dipendam' }, { id: 'jarak_jauh', label: 'Hubungan jarak jauh yang diuji' },
      { id: 'mantan_klien', label: 'Pelanggan setia dan pemilik usaha kecil' }, { id: 'kesempatan_kedua', label: 'Kesempatan kedua setelah perpisahan' }
    ],
    profesi: ['penyidik polisi', 'detektif swasta', 'jurnalis investigasi', 'dokter forensik', 'mantan tentara', 'pengacara pidana', 'ahli keamanan siber', 'sopir taksi malam', 'perawat IGD', 'pemandu gunung', 'penyelam komersial', 'pilot pesawat kecil', 'arkeolog', 'fotografer perang', 'petugas pemadam kebakaran', 'mekanik kapal', 'penjaga kamar jenazah', 'penulis kisah kriminal', 'paranormal skeptis', 'kurir barang ilegal yang ingin berhenti', 'mahasiswa kedokteran', 'pegawai bank', 'akuntan forensik', 'teknisi menara telekomunikasi', 'penjaga mercusuar', 'pemilik bengkel', 'petugas SAR', 'peneliti biologi', 'penerjemah lepas', 'satpam malam'],
    jenis_latar: ['kota besar di malam hari', 'pelabuhan dan dermaga', 'desa terpencil', 'hutan lebat', 'gunung dan jalur pendakian', 'pulau terpencil', 'rumah tua', 'rumah sakit atau kamar jenazah', 'kantor polisi dan kota kecil', 'gedung tinggi atau apartemen', 'jalan lintas provinsi', 'laut lepas atau kapal', 'tambang atau pabrik terbengkalai', 'kampus atau asrama', 'reruntuhan kuno', 'perbatasan negara'],

    // Variasi sampul (v1.4): komposisi, gaya, cahaya, sudut kamera, dan palet warna
    sampul: {
      komposisi: [
        { id: 'dua_dari_belakang', label: 'Dua sosok dari belakang', prompt: 'dua sosok dewasa berpakaian sopan terlihat dari belakang, berjalan atau berdiri berdampingan tanpa bersentuhan', sudut: ['sejajar_mata', 'jauh', 'dari_bawah'] },
        { id: 'satu_di_jendela', label: 'Satu sosok di balik jendela', prompt: 'satu sosok dilihat dari luar jendela, sebagian tertutup bingkai dan pantulan kaca', sudut: ['sejajar_mata', 'dekat'] },
        { id: 'benda_berpasangan', label: 'Close-up benda berpasangan', prompt: 'close-up dua benda berpasangan yang mewakili kedua tokoh, tanpa sosok manusia', sudut: ['dekat', 'dari_atas', 'sejajar_mata'] },
        { id: 'benda_tunggal', label: 'Satu benda simbolik', prompt: 'satu benda simbolik sebagai pusat perhatian, ditata seperti foto still life', sudut: ['dekat', 'sejajar_mata', 'miring'] },
        { id: 'pemandangan_luas', label: 'Pemandangan luas, sosok kecil', prompt: 'pemandangan luas dengan satu atau dua sosok sangat kecil di dalamnya', sudut: ['jauh', 'dari_bawah', 'dari_atas'] },
        { id: 'tampak_atas_meja', label: 'Tampak atas meja', prompt: 'tampak dari atas sebuah meja berisi benda-benda kecil yang bercerita', sudut: ['dari_atas'] },
        { id: 'bingkai_pintu', label: 'Bingkai pintu/lorong', prompt: 'adegan dilihat melalui bingkai pintu atau lorong, memberi kesan mengintip ke dunia cerita', sudut: ['sejajar_mata'] },
        { id: 'siluet_hujan', label: 'Siluet di bawah hujan', prompt: 'siluet di bawah hujan dengan pantulan cahaya di jalan basah', sudut: ['jauh', 'sejajar_mata', 'dari_bawah'] },
        { id: 'dua_sisi_terpisah', label: 'Dua sisi terpisah', prompt: 'komposisi terbelah dua: dua tokoh di dua sisi gambar yang dipisahkan oleh elemen latar (jalan, jendela, rak), saling tidak melihat', sudut: ['sejajar_mata', 'jauh'] },
        { id: 'tangan_dan_benda', label: 'Tangan memegang benda', prompt: 'close-up tangan yang memegang benda penting dalam cerita, tanpa wajah', sudut: ['dekat', 'dari_atas'] },
        { id: 'bayangan_panjang', label: 'Bayangan panjang', prompt: 'bayangan panjang dua sosok yang jatuh di lantai atau trotoar, sosoknya sendiri di luar bingkai', sudut: ['dari_atas', 'miring'] },
        { id: 'pola_dekoratif', label: 'Pola dekoratif simbolik', prompt: 'ilustrasi dekoratif berpola dengan benda-benda simbolik cerita yang disusun berulang dan rapi', sudut: ['sejajar_mata'] },
        { id: 'jendela_kendaraan', label: 'Dari dalam kendaraan', prompt: 'pemandangan kota dilihat dari dalam bus, kereta, atau mobil, dengan satu sosok dari samping atau belakang', sudut: ['sejajar_mata', 'dekat'] },
        { id: 'rak_dan_ruang', label: 'Interior yang hidup', prompt: 'interior ruang yang penuh detail (kafe, kamar, toko, kantor) dengan sosok kecil sedang beraktivitas', sudut: ['sejajar_mata', 'jauh', 'miring'] },
        { id: 'langit_dominan', label: 'Langit dominan', prompt: 'langit yang mendominasi dua pertiga gambar, dengan siluet kota atau atap di bagian bawah', sudut: ['dari_bawah', 'jauh'] }
      ],
      gaya: [
        { id: 'flat_pastel', label: 'Flat modern pastel', prompt: 'ilustrasi flat modern dengan warna pastel dan bentuk sederhana' },
        { id: 'cat_air', label: 'Cat air', prompt: 'lukisan cat air dengan tekstur kertas dan sapuan warna yang lembut meresap' },
        { id: 'digital_lembut', label: 'Lukisan digital lembut', prompt: 'lukisan digital semi-realistis yang lembut dengan cahaya atmosferik' },
        { id: 'garis_blok', label: 'Garis tegas + blok warna', prompt: 'ilustrasi garis tinta tegas dengan blok warna rata, nuansa editorial' },
        { id: 'kolase_kertas', label: 'Kolase kertas', prompt: 'kolase potongan kertas berlapis dengan bayangan tipis, tampak buatan tangan' },
        { id: 'risograph', label: 'Risograph', prompt: 'gaya cetak risograph dengan dua atau tiga warna, butiran halus, dan sedikit pergeseran warna' },
        { id: 'gouache', label: 'Gouache', prompt: 'lukisan gouache dengan warna padat, tekstur kuas terlihat, nuansa buku cerita modern' },
        { id: 'minimalis_geometris', label: 'Minimalis geometris', prompt: 'ilustrasi minimalis geometris dengan bentuk dasar dan ruang negatif yang luas' },
        { id: 'pensil_warna', label: 'Pensil warna', prompt: 'gambar pensil warna dengan arsiran halus dan nuansa hangat seperti jurnal pribadi' },
        { id: 'cukil_kayu', label: 'Cukil kayu modern', prompt: 'gaya cukil kayu/linocut modern dengan garis kontras dan tekstur cetak' },
        { id: 'anime_lembut', label: 'Ilustrasi lembut ala slice-of-life', prompt: 'ilustrasi lembut bergaya slice-of-life dengan detail latar yang kaya dan cahaya hangat, tanpa wajah close-up' },
        { id: 'isometrik', label: 'Isometrik mungil', prompt: 'ilustrasi isometrik mungil seperti diorama, penuh detail kecil' },
        { id: 'siluet_grafis', label: 'Siluet grafis', prompt: 'ilustrasi siluet grafis dengan gradasi langit dan bentuk hitam/gelap yang rapi' },
        { id: 'foto_sinematik', label: 'Foto sinematik', prompt: 'gaya fotografis sinematik berkontras tinggi dengan butiran film' },
        { id: 'noir', label: 'Noir', prompt: 'gaya noir hitam-putih dengan satu warna aksen' },
        { id: 'grafis_gelap', label: 'Grafis gelap', prompt: 'ilustrasi grafis gelap bergaya poster film thriller' }
      ],
      cahaya: [
        { id: 'golden_hour', label: 'Sore keemasan', prompt: 'cahaya sore keemasan yang hangat' }, { id: 'pagi_berkabut', label: 'Pagi berkabut', prompt: 'pagi berkabut dengan cahaya pucat dan lembut' },
        { id: 'hujan_malam', label: 'Hujan malam', prompt: 'malam berhujan dengan pantulan lampu' }, { id: 'lampu_kota', label: 'Lampu kota', prompt: 'malam cerah dengan lampu kota dan jendela yang menyala' },
        { id: 'mendung_teduh', label: 'Mendung teduh', prompt: 'siang mendung yang teduh dan tenang' }, { id: 'siang_cerah', label: 'Siang cerah', prompt: 'siang cerah dengan bayangan tegas dan warna segar' },
        { id: 'biru_senja', label: 'Senja kebiruan', prompt: 'senja kebiruan setelah matahari terbenam' }, { id: 'lampu_dalam', label: 'Lampu dalam ruangan', prompt: 'cahaya lampu dalam ruangan yang hangat, kontras dengan luar yang gelap' },
        { id: 'fajar', label: 'Fajar', prompt: 'cahaya fajar merah muda dan jingga yang tipis' }, { id: 'kilau_jendela', label: 'Cahaya dari jendela', prompt: 'berkas cahaya matahari yang masuk dari jendela' },
        { id: 'pukul_tiga', label: 'Pukul tiga pagi', prompt: 'gelap pekat pukul tiga pagi dengan satu sumber cahaya dingin' }, { id: 'lampu_merah', label: 'Cahaya merah', prompt: 'cahaya merah darurat yang keras' }, { id: 'kabut_hijau', label: 'Kabut kehijauan', prompt: 'kabut tebal dengan cahaya redup kehijauan' }
      ],
      sudut: [
        { id: 'sejajar_mata', label: 'Sejajar mata', prompt: 'sudut pandang sejajar mata' }, { id: 'dari_bawah', label: 'Dari bawah', prompt: 'sudut pandang sedikit dari bawah, terasa lapang' },
        { id: 'dari_atas', label: 'Dari atas', prompt: 'sudut pandang dari atas (bird view)' }, { id: 'jauh', label: 'Jarak jauh', prompt: 'bidikan jarak jauh' },
        { id: 'dekat', label: 'Jarak dekat', prompt: 'bidikan jarak dekat yang intim namun sopan' }, { id: 'miring', label: 'Sedikit miring', prompt: 'komposisi sedikit miring yang dinamis' }
      ]
    },
    // Palet: [terang, aksen, gelap, aksen kedua]
    palet: [
      { id: 'senja_jingga', label: 'Senja jingga', warna: ['#FBF1E6', '#E07A5F', '#3D405B', '#F2CC8F'] },
      { id: 'hijau_sage', label: 'Hijau sage', warna: ['#F1F5EE', '#8FB996', '#2F4A3A', '#E9C46A'] },
      { id: 'biru_hujan', label: 'Biru hujan', warna: ['#EEF3F8', '#5B8DB8', '#1F3247', '#F4A259'] },
      { id: 'merah_bata', label: 'Merah bata', warna: ['#FAF0EB', '#C0583D', '#4A2A22', '#E8B04B'] },
      { id: 'lavender', label: 'Lavender', warna: ['#F5F1FA', '#9D86C9', '#3B2F55', '#F2B5A7'] },
      { id: 'teal_laut', label: 'Teal laut', warna: ['#EAF6F5', '#2A9D8F', '#16363A', '#F4A261'] },
      { id: 'mawar_debu', label: 'Mawar debu', warna: ['#FBF0F1', '#D48A99', '#4E2E3A', '#B8C5A6'] },
      { id: 'kopi_susu', label: 'Kopi susu', warna: ['#F6EFE7', '#A9744F', '#3B2A20', '#D9B48F'] },
      { id: 'malam_kota', label: 'Malam kota', warna: ['#EDEFF7', '#F2B134', '#1B1F3B', '#6C7AA8'] },
      { id: 'mustard', label: 'Mustard', warna: ['#FDF7E7', '#D9A421', '#2E2A24', '#5E8C61'] },
      { id: 'peach', label: 'Peach', warna: ['#FFF3EE', '#F28C7C', '#5A3A45', '#8CC5C2'] },
      { id: 'hutan_tua', label: 'Hutan tua', warna: ['#F0F3EE', '#4F7942', '#1E2B1E', '#D8A47F'] },
      { id: 'monokrom_emas', label: 'Monokrom emas', warna: ['#F4F4F2', '#C9A227', '#232323', '#8A8A85'] },
      { id: 'navy_emas', label: 'Navy emas', warna: ['#F5F2EA', '#C9A227', '#14213D', '#7D8FA9'] },
      { id: 'plum', label: 'Plum', warna: ['#F7EFF3', '#8E4162', '#2B1B2E', '#E3B23C'] },
      { id: 'mint', label: 'Mint', warna: ['#F4FBF7', '#6CC5A1', '#24453A', '#F7B267'] },
      { id: 'terakota_biru', label: 'Terakota biru', warna: ['#FBF3EC', '#D2694A', '#264653', '#9CC5D3'] },
      { id: 'ceri', label: 'Ceri', warna: ['#FFF2F2', '#C8344B', '#3A1C24', '#F3C969'] },
      { id: 'langit_pucat', label: 'Langit pucat', warna: ['#F3F8FC', '#7FB3D5', '#2C3E50', '#F5CBA7'] },
      { id: 'zaitun', label: 'Zaitun', warna: ['#F6F5EC', '#8A8C3C', '#33341D', '#D98F4E'] },
      { id: 'hitam_merah', label: 'Hitam merah', warna: ['#E5E5E5', '#C1121F', '#0E0F12', '#4A4E57'] },
      { id: 'noir_emas', label: 'Noir emas', warna: ['#E8E9ED', '#D4A017', '#111418', '#3C4A57'] },
      { id: 'hijau_kabut', label: 'Hijau kabut', warna: ['#D9D9D9', '#6B8F71', '#0A0F0A', '#8B0000'] },
      { id: 'biru_baja', label: 'Biru baja', warna: ['#EAEAEA', '#F77F00', '#0B132B', '#3A506B'] }
    ],  };

  // ------------------------------------------------------------------------
  // KONFIGURASI UMUM
  // ------------------------------------------------------------------------
  const KONFIG = {
    versi_aplikasi: '1.0.3',
    versi_prompt: 'P1.7',
    negara_latar: ['Jepang', 'Korea Selatan', 'Singapura', 'Malaysia', 'Australia', 'Belanda', 'Inggris', 'Jerman', 'Turki', 'Amerika Serikat'],
    bawaan_proyek: { target_bab: 30, kata_per_bab: 2000, tingkat_dramatisasi: 3, bahasa: 'id', bobot_sekunder: 0.3 },
    batas_percobaan: 2, // maksimal perbaikan per tahap sebelum MACET
    kritikus: { skor_min: 7, aspek: [
      { id: 'hook', label: 'Daya tarik pembuka (hook) dan dorongan membaca lanjut' },
      { id: 'emosi', label: 'Kekuatan emosi sesuai palet genre' },
      { id: 'logika', label: 'Logika tokoh dan sebab-akibat' },
      { id: 'konsistensi', label: 'Konsistensi dengan Story Bible dan bab sebelumnya' },
      { id: 'gaya_suara', label: 'Kesesuaian dengan gaya suara Three A.M. Files (tajam, dingin, sinematik)' },
      { id: 'dramatisasi', label: 'Kesesuaian dengan tingkat intensitas (logis, tidak lebay)' },
      { id: 'cliffhanger', label: 'Kekuatan akhir bab' },
      { id: 'batas_konten', label: 'Kepatuhan batas konten (harus 10)', min: 10 }
    ] },
    kritikus_konsep: { skor_min: 7, aspek: [
      { id: 'hook', label: 'Daya tarik premis dan logline' },
      { id: 'kebaruan', label: 'Kesegaran/kebaruan dibanding judul pembanding dan karya Three A.M. Files sebelumnya' },
      { id: 'pasar', label: 'Kecocokan dengan pembaca sasaran dan tren' },
      { id: 'simpul_uang', label: 'Kekuatan dan kelogisan simpul uang' },
      { id: 'tokoh', label: 'Kedalaman tokoh (keinginan, kebutuhan, luka, rahasia)' },
      { id: 'janji_pembaca', label: 'Kejelasan janji pembaca' },
      { id: 'batas_konten', label: 'Kepatuhan batas konten (harus 10)', min: 10 }
    ] },
    ukuran_sampul: [
      { id: 'ebook', label: 'Sampul ebook (EPUB/Play Books/lynk) 1600×2560', w: 1600, h: 2560 },
      { id: 'kotak', label: 'Pratinjau toko (kotak) 1600×1600', w: 1600, h: 1600 },
      { id: 'feed', label: 'Kartu feed IG 1080×1350', w: 1080, h: 1350 },
      { id: 'story', label: 'Story/Reels/TikTok 1080×1920', w: 1080, h: 1920 }
    ],
    peran_tokoh: ['protagonis', 'antagonis', 'deuteragonis', 'pendukung', 'mentor', 'figuran_penting'],
    // Pemeriksa kemiripan antarkarya (konsep baru dibanding arsip karya Three A.M. Files)
    kemiripan: { batas_cerita: 0.2, maks_cameo: 2 },
    // Dunia yang terlalu khusus untuk pembaca umum romance (hanya boleh bila diminta di arah rasa)
    dunia_khusus: [],
    font_sampul: ['Oswald', 'Bebas Neue', 'Playfair Display', 'DM Serif Display', 'Cormorant Garamond', 'Libre Baskerville', 'Abril Fatface', 'Cinzel', 'Lora', 'Josefin Sans', 'Montserrat', 'Dancing Script']
  };

  const PAKET = { DNA, BAHASA, GENRE, KONFIG, KATALOG, KOMBINASI_GENRE };
  if (typeof module !== 'undefined' && module.exports) module.exports = PAKET;
  else root.TAF_PAKET = PAKET;
})(typeof window !== 'undefined' ? window : globalThis);

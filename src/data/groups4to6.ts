import type { QuestionGroup, QuestionItem } from '../types/quiz';

export const GROUPS_4_TO_6: QuestionGroup[] = [
  {
    id: 'group-4',
    order: 4,
    rangeLabel: 'Soal 13–16',
    stimulusLabel: 'Teks 4',
    questionNumbers: [13, 14, 15, 16],
    motivation: 'Jawaban benar itu dicari dengan logika, bukan ditebak sambil menatap langit-langit ruangan!',
    stimulus: {
      kind: 'wacana',
      label: 'Teks 4',
      title: 'Transformasi Kawasan Jatinegara',
      sourceNote: 'Naskah adaptasi orisinal setara PPU SNBT 2027',
      instruction:
        'Bacalah tulisan di bawah ini dengan saksama untuk menjawab soal nomor 13 sampai dengan 16.',
      paragraphs: [
        {
          index: 1,
          sentences: [
            {
              number: 1,
              text: 'Kawasan Jatinegara di Jakarta Timur dikenal sebagai wilayah persimpangan strategis yang memadukan jejak kolonial, pasar tradisional, dan simpul transportasi modern.',
            },
            {
              number: 2,
              text: 'Secara administratif, wilayah ini dilintasi beberapa koridor arteri yang menghubungkan pusat ibu kota dengan daerah penyangga di sekitarnya.',
            },
            {
              number: 3,
              text: 'Koridor utama tersebut meliputi Jalan Jatinegara Barat, Jalan Matraman Raya, serta Jalan Bekasi Timur Raya.',
            },
          ],
        },
        {
          index: 2,
          sentences: [
            {
              number: 4,
              text: 'Bagaimana asal-usul penamaan Jatinegara pada masa lampau?',
            },
            {
              number: 5,
              text: 'Dalam sejumlah arsip historis, kawasan ini semula bernama Meester Cornelis yang merujuk pada seorang tokoh pendidik asal Belanda pada abad ketujuh belas.',
            },
            {
              number: 6,
              text: 'Penggantian nama menjadi Jatinegara kemudian menguatkan citra lokalitas setelah berakhirnya masa pendudukan kolonial.',
            },
            {
              number: 7,
              text: 'Catatan geografi lawas menyebutkan bahwa kontur tepian sungai di wilayah itu cenderung lembap dan [[berbatu]] meski pada puncak kemarau.',
            },
            {
              number: 8,
              text: 'Di sepanjang bantaran kali, rumpun bambu dan [[dedaunan]] rimbun pernah menjadi penahan erosi alami sebelum urbanisasi meluas.',
            },
            {
              number: 9,
              text: 'Seiring pertumbuhan penduduk, lahan terbuka tersebut diuruk dan ditata menjadi kawasan hunian serta sentra niaga.',
            },
            {
              number: 10,
              text: 'Transformasi lanskap inilah yang membentuk wajah Jatinegara sebagai salah satu [[simpul]] penting mobilitas perkotaan.',
            },
          ],
        },
      ],
    },
  },
  {
    id: 'group-5',
    order: 5,
    rangeLabel: 'Soal 17–19',
    stimulusLabel: 'Teks 5',
    questionNumbers: [17, 18, 19],
    motivation: 'Kalau soal ini terasa berat, artinya otot nalar kamu sedang naik kelas—bukan sedang menyerah!',
    stimulus: {
      kind: 'wacana',
      label: 'Teks 5',
      title: 'Pertunjukan Lintas Bunyi dan Ekologi Urban',
      sourceNote: 'Naskah adaptasi orisinal setara PPU SNBT 2027',
      instruction:
        'Bacalah tulisan di bawah ini dengan saksama untuk menjawab soal nomor 17 sampai dengan 19.',
      paragraphs: [
        {
          index: 1,
          sentences: [
            {
              number: 1,
              text: 'Kelompok seni Lintas Bunyi merancang pertunjukan akustik yang memadukan karawitan Sunda, komposisi *synthesizer*, gerak tari topeng kontemporer, dan monolog puitis.',
            },
            {
              number: 2,
              text: 'Rangkaian elemen tersebut dimaksudkan untuk membangun [[resonansi batin]] sekaligus mengasah kepekaan estetis penonton terhadap isu ekologis.',
            },
            {
              number: 3,
              text: 'Pementasan dibuka oleh nomor “Gema Lereng” yang menggambarkan perubahan lanskap pegunungan melalui teknik *live looping* berirama tenang.',
            },
            {
              number: 4,
              text: 'Bagian tengah beralih menuju “Selat Sunyi” sebagai jembatan dramatik yang memicu suasana reflektif dan khidmat sebelum memasuki klimaks.',
            },
            {
              number: 5,
              text: 'Repertoar pamungkas “Jejak Kabut” menampilkan empat fase dinamis yang menjadi puncak pementasan malam itu.',
            },
            {
              number: 6,
              text: 'Acara ditutup dengan dialog terbuka antara seniman dan penonton mengenai arah baru pelestarian budaya di ruang urban.',
            },
            {
              number: 7,
              text: 'Keunggulan utama kelompok ini terletak pada kemampuannya [[melarutkan]] instrumen tradisional dan teknologi *sound design* tanpa mengaburkan karakter asli tradisi tersebut.',
            },
          ],
        },
      ],
    },
  },
  {
    id: 'group-6',
    order: 6,
    rangeLabel: 'Soal 20',
    stimulusLabel: 'Bahasa Buatan',
    questionNumbers: [20],
    motivation: 'Satu soal terakhir! Tarik napas, bedah polanya kayak detektif, dan kunci skor tertinggimu!',
    stimulus: {
      kind: 'bahasa-buatan',
      label: 'Stimulus Bahasa Buatan',
      title: 'Penalaran Pola Bahasa Hipotetis',
      instruction:
        'Perhatikan data bahasa buatan berikut ini dengan cermat untuk menjawab soal nomor 20.',
      premises: [
        { source: 'Varen tolka', meaning: 'perpustakaan tua' },
        { source: 'Tolka drem', meaning: 'tua bersejarah' },
        { source: 'Nuvin kalen-a', meaning: 'merawat manuskrip-manuskrip' },
      ],
    },
  },
];

export const QUESTIONS_4_TO_6: QuestionItem[] = [
  {
    number: 13,
    groupId: 'group-4',
    type: 'pilihan-ganda',
    competency: 'Makna Kontekstual & Asosiasi Istilah',
    difficultyLabel: 'Sedang',
    irt: { a: 1.2, b: -0.05 },
    prompt:
      'Kata simpul dalam frasa "simpul penting mobilitas perkotaan" pada kalimat (10) paling kuat berasosiasi dengan ....',
    options: [
      { key: 'A', text: 'pusat pertemuan' },
      { key: 'B', text: 'batas wilayah' },
      { key: 'C', text: 'ruang penyangga' },
      { key: 'D', text: 'jalur alternatif' },
      { key: 'E', text: 'daerah pinggiran' },
    ],
    correctKey: 'A',
    formal: {
      jawabanBenar: 'A — pusat pertemuan',
      alasanBenar:
        'Dalam kajian tata kota dan transportasi, metafora "simpul" (seperti ikatan tempat bertemunya beberapa utas tali) merujuk pada titik temu atau pusat pertemuan berbagai arus pergerakan dan jalur lintas.',
      analisisStimulus:
        'Makna ini diperkuat langsung oleh kalimat (1) yang menyebut Jatinegara sebagai "wilayah persimpangan strategis" dan "simpul transportasi modern", serta kalimat (2)–(3) yang memaparkan pertemuan beberapa koridor jalan raya utama.',
      prosesPenalaran: [
        'Tarik makna dasar kata "simpul" (titik ikatan yang mempertemukan beberapa helai tali).',
        'Proyeksikan ke konteks mobilitas perkotaan: beberapa jalan/angkutan bertemu di satu titik strategis.',
        'Padankan dengan opsi: "pusat pertemuan" menangkap tepat fungsi konvergensi tersebut.',
      ],
      analisisDistraktor: {
        A: 'TEPAT. Simpul mobilitas berarti titik konvergensi atau pusat pertemuan arus transportasi.',
        B: 'Salah. "Batas wilayah" menandai garis pemisah, bertentangan dengan gagasan pertemuan.',
        C: 'Salah. "Ruang penyangga" adalah kawasan peralihan/penahan di sekitar pusat kota (seperti disebut di kalimat 2), bukan arti kata "simpul".',
        D: 'Salah. "Jalur alternatif" merujuk pada lintasan memutar, bukan titik temu utama.',
        E: 'Salah. Jatinegara digambarkan strategis dan sentral, bukan wilayah tepian terisolasi.',
      },
      konsepDiuji:
        'Makna asosiatif/metaforis istilah lintas disiplin (tata ruang & transportasi) berdasarkan kohesi leksikal seluruh teks.',
      kesimpulan:
        'Kata "simpul" pada kalimat (10) berasosiasi paling kuat dengan "pusat pertemuan".',
    },
    quick: {
      kataKunci: 'Kaitkan "simpul" di kalimat (10) dengan "persimpangan strategis" di kalimat (1)!',
      polaPenalaran:
        'Simpul tali = tempat beberapa tali bertemu. Simpul jalan = pusat pertemuan arus.',
      eliminasiCepat:
        'Coret kata pemisah/pinggir ("batas", "pinggiran"), coret jalur tunggal ("alternatif"), coret jebakan kata dari teks ("ruang penyangga").',
      trikMenjawab:
        'Untuk kata polisemi, selalu pinjam sinonim atau frasa paralel yang pernah disebut penulis di paragraf pertama.',
    },
  },
  {
    number: 14,
    groupId: 'group-4',
    type: 'pilihan-ganda',
    competency: 'Semantik Afiksasi (Makna Imbuhan)',
    difficultyLabel: 'Sulit',
    irt: { a: 1.5, b: 0.85 },
    prompt:
      'Makna gramatikal imbuhan ber- pada kata berbatu dalam kalimat (7) sama dengan makna imbuhan ber- pada kata bercetak tebal dalam kalimat ....',
    options: [
      { key: 'A', text: 'Setiap fajar, suara lonceng sekolah berbunyi nyaring di halaman.' },
      { key: 'B', text: 'Rombongan peneliti berjalan kaki menembus lembah berkabut.' },
      { key: 'C', text: 'Para siswa berdiskusi hangat untuk membedah argumen penulis.' },
      { key: 'D', text: 'Tanah di lereng timur gunung itu berkadar belerang tinggi.' },
      { key: 'E', text: 'Seluruh peserta upacara mengenakan jas dan berdasi rapi.' },
    ],
    correctKey: 'D',
    formal: {
      jawabanBenar: 'D — Tanah di lereng timur gunung itu berkadar belerang tinggi.',
      alasanBenar:
        'Imbuhan ber- pada "berbatu" bermakna "mempunyai atau mengandung (batu)". Makna yang persis sama ditemukan pada kata "berkadar" dalam kalimat D, yaitu "memiliki/mengandung kadar (belerang tinggi)".',
      analisisStimulus:
        'Kalimat (7): "...kontur tepian sungai di wilayah itu cenderung lembap dan berbatu meski pada puncak kemarau." Kata sifat dasar "batu" (nomina) yang diberi ber- menjadi bermakna sifat kepemilikan/kandungan material pada tanah.',
      prosesPenalaran: [
        'Uji parafrase kata model: "berbatu" = "mempunyai/mengandung batu".',
        'Parafrasekan setiap opsi satu per satu agar tidak tertipu kemiripan permukaan kata.',
        'Hanya "berkadar" yang lulus uji parafrase "memiliki/mengandung [nomina dasar]".',
      ],
      analisisDistraktor: {
        A: 'Salah. "Berbunyi" bermakna "mengeluarkan/menghasilkan bunyi".',
        B: 'Salah. Fokus utama kata yang dimaksud pada subjek perjalanan "berjalan" bermakna "melakukan tindakan menggunakan kaki" (hati-hati: bukan makna lokasi sifat, melainkan tindakan bertransportasi kaki).',
        C: 'Salah. "Berdiskusi" bermakna "melakukan tindakan timbal balik (resiprokal)".',
        D: 'TEPAT. "Berkadar" = memiliki/mengandung kadar, identik dengan makna ber- pada "berbatu".',
        E: 'Salah. "Berdasi" bermakna "memakai/mengenakan (dasi)".',
      },
      konsepDiuji:
        'Polisemi gramatikal prefiks ber- (mempunyai/mengandung, memakai, mengeluarkan, melakukan tindakan, resiprokal).',
      kesimpulan:
        'Kalimat dengan makna imbuhan ber- yang identik dengan "berbatu" adalah opsi D ("berkadar").',
    },
    quick: {
      kataKunci: 'Ganti awalan "ber-" dengan kata "memiliki/mengandung".',
      polaPenalaran:
        'Kontur berbatu = kontur yang mengandung/memiliki batu.',
      eliminasiCepat:
        'berbunyi = mengeluarkan; berjalan = melakukan dengan; berdiskusi = saling melakukan; berdasi = memakai; berkadar = mengandung/memiliki! (D)',
      trikMenjawab:
        'Waspada perbedaan tipis antara "memakai" (pakaian/aksesori) dan "memiliki/mengandung" (ciri alam/zat).',
    },
  },
  {
    number: 15,
    groupId: 'group-4',
    type: 'pilihan-ganda',
    competency: 'Hubungan Logis Antarkalimat',
    difficultyLabel: 'Sedang',
    irt: { a: 1.1, b: -0.25 },
    prompt:
      'Dalam struktur paragraf pertama bacaan tersebut, kalimat (3) merupakan ... bagi kalimat (2).',
    options: [
      { key: 'A', text: 'penambahan' },
      { key: 'B', text: 'perincian' },
      { key: 'C', text: 'pertentangan' },
      { key: 'D', text: 'penegasan' },
      { key: 'E', text: 'perbandingan' },
    ],
    correctKey: 'B',
    formal: {
      jawabanBenar: 'B — perincian',
      alasanBenar:
        'Kalimat (2) menyebut secara umum frasa jamak "beberapa koridor arteri", lalu kalimat (3) menguraikannya secara spesifik dengan menyebut nama-nama jalan (Jalan Jatinegara Barat, Jalan Matraman Raya, dan Jalan Bekasi Timur Raya). Hubungan ini disebut perincian (spesifikasi).',
      analisisStimulus:
        'Perhatikan penanda leksikal pada kalimat (3): "...meliputi ..." yang berfungsi mendaftar anggota konkret dari kategori umum pada kalimat sebelumnya.',
      prosesPenalaran: [
        'Bandingkan tingkat keumuman informasi kalimat (2) dan kalimat (3).',
        'Kalimat (2) bersifat umum ("beberapa koridor arteri"). Kalimat (3) bersifat spesifik (daftar tiga nama jalan).',
        'Hubungan umum → daftar anggota spesifik adalah hubungan perincian.',
      ],
      analisisDistraktor: {
        A: 'Salah. "Penambahan" menyajikan fakta baru yang setara/sejajar dan di luar cakupan frasa sebelumnya (ditandai "Selain itu", "Juga").',
        B: 'TEPAT. Kalimat (3) memerinci anggota dari kategori "beberapa koridor arteri".',
        C: 'Salah. Tidak ada kontradiksi atau perubahan arah logika antara kedua kalimat.',
        D: 'Salah. "Penegasan" mengulang makna inti dengan penekanan/parafrase tanpa memecah menjadi daftar contoh.',
        E: 'Salah. Tidak ada perbandingan dua entitas berbeda.',
      },
      konsepDiuji:
        'Analisis koherensi dan relasi retoris antarkalimat (umum–khusus/perincian vs penambahan/penegasan).',
      kesimpulan:
        'Kalimat (3) merupakan perincian bagi informasi yang disampaikan kalimat (2).',
    },
    quick: {
      kataKunci: '"beberapa koridor arteri" → "meliputi A, B, serta C".',
      polaPenalaran:
        'Kata "meliputi", "antara lain", "terdiri atas" = 100% sinyal perincian.',
      eliminasiCepat:
        'Bukan fakta tambahan di luar topik (coret A), tidak berlawanan (coret C), bukan pengulangan makna (coret D), tidak membandingkan (coret E).',
      trikMenjawab:
        'Tandai kata kunci penjelas: "beberapa [kategori]" di kalimat N hampir pasti diperinci oleh kalimat N+1.',
    },
  },
  {
    number: 16,
    groupId: 'group-4',
    type: 'pilihan-ganda',
    competency: 'Produktivitas Pola Morfologis',
    difficultyLabel: 'Sulit',
    irt: { a: 1.55, b: 1.05 },
    prompt:
      'Manakah kata pada bacaan tersebut yang memiliki pola pembentukan kata produktif sehingga dapat digunakan untuk membentuk kata-kata baru lain dengan makna serupa?',
    options: [
      { key: 'A', text: 'koridor' },
      { key: 'B', text: 'arteri' },
      { key: 'C', text: 'arsip' },
      { key: 'D', text: 'dedaunan' },
      { key: 'E', text: 'lanskap' },
    ],
    correctKey: 'D',
    formal: {
      jawabanBenar: 'D — dedaunan',
      alasanBenar:
        'Kata "dedaunan" dibentuk melalui proses morfologis reduplikasi dwipurwa + sufiks -an (daun → dedaun → dedaunan) yang bermakna kolektif ("kumpulan berbagai daun"). Pola ini produktif dalam bahasa Indonesia dan dapat direplikasi menjadi pepohonan, bebatuan, rerumputan, serta jejajaran.',
      analisisStimulus:
        'Empat kata lainnya ("koridor", "arteri", "arsip", "lanskap") merupakan kata dasar tunggal serapan utuh (monomorfemis) yang tidak menunjukkan pola afiksasi/reduplikasi asli bahasa Indonesia.',
      prosesPenalaran: [
        'Identifikasi apakah tiap kata tersusun dari satu morfem (kata dasar) atau hasil proses morfologis (polimorfemis).',
        'Koridor, arteri, arsip, dan lanskap masing-masing tidak dapat dipecah menjadi akar kata + imbuhan/pengulangan dalam tata bahasa Indonesia.',
        '"Dedaunan" berasal dari akar "daun" dengan pola dwipurwa + -an yang bermakna himpunan/kolektif.',
      ],
      analisisDistraktor: {
        A: 'Salah. Monomorfemis serapan (tidak memiliki pola pembentukan kata produktif).',
        B: 'Salah. Monomorfemis serapan utuh tanpa afiksasi atau reduplikasi.',
        C: 'Salah. Kata dasar serapan tunggal.',
        D: 'TEPAT. Pola dwipurwa + -an (dedaunan) produktif membentuk kata kolektif lain seperti rerumputan, bebatuan, pepohonan.',
        E: 'Salah. Kata dasar serapan tunggal.',
      },
      konsepDiuji:
        'Pembedaan kata monomorfemis (serapan) vs polimorfemis produktif (dwipurwa + sufiks -an bermakna kolektif).',
      kesimpulan:
        'Kata dengan pola pembentukan produktif pada bacaan tersebut adalah "dedaunan".',
    },
    quick: {
      kataKunci: 'Cari kata yang bisa dipecah jadi [kata dasar] + [pola imbuhan/ulang].',
      polaPenalaran:
        'daun → de-daun-an (rumput → re-rumput-an, batu → be-batu-an, pohon → pe-pohon-an).',
      eliminasiCepat:
        'koridor, arteri, arsip, lanskap semuanya kata tunggal asing. Hanya "dedaunan" yang punya cetak biru pembentukan kata!',
      trikMenjawab:
        'Jika 4 opsi berupa kata serapan tunggal, 1 opsi berimbuhan/reduplikasi asli bahasa Indonesia hampir pasti jawabannya.',
    },
  },
  {
    number: 17,
    groupId: 'group-5',
    type: 'pilihan-ganda',
    competency: 'Kesamaan Makna Frasa (Parafrase)',
    difficultyLabel: 'Sulit',
    irt: { a: 1.4, b: 0.75 },
    prompt:
      'Frasa resonansi batin dalam kalimat (2) memiliki kedekatan makna paling kuat dengan frasa ....',
    options: [
      { key: 'A', text: 'suasana reflektif dan khidmat (kalimat 4)' },
      { key: 'B', text: 'perubahan lanskap pegunungan (kalimat 3)' },
      { key: 'C', text: 'puncak pementasan malam itu (kalimat 5)' },
      { key: 'D', text: 'dialog terbuka antara seniman (kalimat 6)' },
      { key: 'E', text: 'teknologi sound design (kalimat 7)' },
    ],
    correctKey: 'A',
    formal: {
      jawabanBenar: 'A — suasana reflektif dan khidmat (kalimat 4)',
      alasanBenar:
        '"Resonansi batin" berarti getaran rasa atau gema penghayatan mendalam di dalam jiwa penonton. Di antara seluruh frasa yang ditawarkan, "suasana reflektif dan khidmat" merupakan satu-satunya frasa yang berada pada medan makna pengalaman batin/emosional yang sepadan.',
      analisisStimulus:
        'Pada kalimat (2), resonansi batin diarahkan untuk mengasah "kepekaan estetis penonton terhadap isu ekologis". Pada kalimat (4), bagian tengah pertunjukan secara konkret memicu "suasana reflektif dan khidmat" yang merealisasikan tujuan tersebut.',
      prosesPenalaran: [
        'Urai makna inti "resonansi batin": resonansi (gema/getaran berlanjut) + batin (perasaan/jiwa).',
        'Saring kelima frasa berdasarkan ranah maknanya (psikologis/emosional vs fisik/struktural/teknis).',
        '"Reflektif" (perenungan mendalam) dan "khidmat" (penuh hormat/penghayatan) tepat menangkap ranah getaran batin.',
      ],
      analisisDistraktor: {
        A: 'TEPAT. Keduanya menggambarkan dimensi penghayatan emosional-kontemplatif di dalam diri penonton.',
        B: 'Salah. Mengacu pada objek visual/fisik alam yang digambarkan dalam musik, bukan reaksi batin.',
        C: 'Salah. Merujuk pada struktur urutan waktu pertunjukan (klimaks), bukan kedalaman rasa.',
        D: 'Salah. Merujuk pada aktivitas komunikasi lisan/intelektual pascapertunjukan.',
        E: 'Salah. Merujuk pada perangkat/metode teknis akustik panggung.',
      },
      konsepDiuji:
        'Kohesi leksikal-semantik lintas kalimat dan kemampuan memparafrasakan frasa metaforis menjadi frasa deskriptif.',
      kesimpulan:
        'Frasa yang paling semakna dengan "resonansi batin" adalah "suasana reflektif dan khidmat".',
    },
    quick: {
      kataKunci: 'Cocokkan ranah makna kata "batin" (rasa/jiwa/emosi).',
      polaPenalaran:
        'Hanya ada satu opsi yang menggambarkan kondisi perasaan/perenungan: "reflektif dan khidmat".',
      eliminasiCepat:
        'lanskap (fisik), puncak (urutan waktu), dialog (interaksi bicara), sound design (alat/teknik). Kunci A!',
      trikMenjawab:
        'Jangan terkecoh kata "resonansi" lalu memilih "sound design"—konteksnya berpasangan dengan "batin", bukan "akustik"!',
    },
  },
  {
    number: 18,
    groupId: 'group-5',
    type: 'pilihan-ganda',
    competency: 'Rujukan Kata / Anafora',
    difficultyLabel: 'Sulit',
    irt: { a: 1.35, b: 0.5 },
    prompt:
      'Frasa "rangkaian elemen tersebut" pada kalimat (2) merujuk pada ....',
    options: [
      { key: 'A', text: 'kelompok seni Lintas Bunyi' },
      { key: 'B', text: 'pertunjukan akustik berskala urban' },
      { key: 'C', text: 'perpaduan karawitan Sunda, synthesizer, tari topeng kontemporer, dan monolog puitis' },
      { key: 'D', text: 'isu ekologis yang diangkat ke panggung' },
      { key: 'E', text: 'arah baru pelestarian budaya lokal' },
    ],
    correctKey: 'C',
    formal: {
      jawabanBenar:
        'C — perpaduan karawitan Sunda, synthesizer, tari topeng kontemporer, dan monolog puitis',
      alasanBenar:
        'Pronomina penunjuk "tersebut" bersifat anaforis (merujuk ke belakang, yakni kalimat 1). Kata "rangkaian elemen" menuntut anteseden jamak berupa unsur-unsur pembentuk pertunjukan yang disebutkan secara rinci pada kalimat (1).',
      analisisStimulus:
        'Kalimat (1): "Kelompok seni Lintas Bunyi merancang pertunjukan akustik yang memadukan karawitan Sunda, komposisi synthesizer, gerak tari topeng kontemporer, dan monolog puitis."',
      prosesPenalaran: [
        'Tentukan jenis rujukan: "tersebut" selalu melihat informasi yang sudah disebut sebelumnya (kalimat 1).',
        'Sesuaikan jumlah dan makna leksikal kata benda "rangkaian elemen" (beberapa unsur yang disusun bersama).',
        'Hanya empat unsur seni yang disebut di kalimat (1) yang cocok dengan "rangkaian elemen".',
      ],
      analisisDistraktor: {
        A: 'Salah. "Kelompok seni" adalah entitas penyelenggara/subjek pelaku, bukan "rangkaian elemen".',
        B: 'Salah. "Pertunjukan akustik" adalah wadah tunggal hasil pemaduan, bukan rincian elemennya.',
        C: 'TEPAT. Empat unsur seni ini merupakan anteseden jamak yang dimaksud oleh "rangkaian elemen tersebut".',
        D: 'Salah. "Isu ekologis" baru muncul di bagian belakang kalimat (2) itu sendiri (bukan rujukan anaforis).',
        E: 'Salah. "Arah baru pelestarian budaya" baru muncul di kalimat (6), jauh sesudah kalimat (2).',
      },
      konsepDiuji:
        'Identifikasi anteseden anafora berdasarkan kesesuaian jumlah (jamak/tunggal), makna kata inti, dan urutan posisi wacana.',
      kesimpulan:
        'Frasa "rangkaian elemen tersebut" merujuk pada empat unsur seni yang dipadukan dalam kalimat (1).',
    },
    quick: {
      kataKunci: '"tersebut" selalu melihat ke BELAKANG, dan "elemen" berarti banyak unsur!',
      polaPenalaran:
        'Baca mundur tepat 1 kalimat dan cari daftar unsur yang dirangkai.',
      eliminasiCepat:
        'Coret D dan E (muncul setelahnya). Coret A (pelaku). Antara B (wadah tunggal) dan C (daftar 4 unsur), "rangkaian elemen" mutlak memilih C!',
      trikMenjawab:
        'Selalu periksa uji tunggal vs jamak sebelum memilih rujukan pronomina.',
    },
  },
  {
    number: 19,
    groupId: 'group-5',
    type: 'pilihan-ganda',
    competency: 'Perbaikan Diksi & Nuansa Makna',
    difficultyLabel: 'Sulit',
    irt: { a: 1.5, b: 0.95 },
    prompt:
      'Penggunaan kata melarutkan pada kalimat (7) kurang tepat secara makna dan kolokasi. Kata yang paling tepat untuk menggantinya adalah ....',
    options: [
      { key: 'A', text: 'memadukan' },
      { key: 'B', text: 'menyamakan' },
      { key: 'C', text: 'menyeragamkan' },
      { key: 'D', text: 'menempelkan' },
      { key: 'E', text: 'mencampuradukkan' },
    ],
    correctKey: 'A',
    formal: {
      jawabanBenar: 'A — memadukan',
      alasanBenar:
        'Kata "melarutkan" bermakna meleburkan atau mencairkan zat hingga bentuk aslinya hilang. Ini bertentangan secara logis dengan klausa berikutnya: "...tanpa mengaburkan karakter asli tradisi tersebut." Kata paling tepat adalah "memadukan", yakni menggabungkan dua unsur berbeda secara harmonis sembari tetap mempertahankan identitas masing-masing.',
      analisisStimulus:
        'Perhatikan konsistensi lintas paragraf: pada kalimat (1) penulis sendiri sudah menggunakan bentuk tepat "memadukan". Pada kalimat (7) terjadi inkonsistensi diksi yang justru merusak maksud kalimat.',
      prosesPenalaran: [
        'Identifikasi syarat logis dari anak kalimat "...tanpa mengaburkan karakter asli tradisi tersebut."',
        'Syarat itu menuntut verba penggabungan yang (1) bernuansa positif/harmonis dan (2) tidak menghilangkan ciri khas masing-masing unsur.',
        'Uji tiap opsi terhadap kedua syarat tersebut: hanya "memadukan" yang lulus keduanya.',
      ],
      analisisDistraktor: {
        A: 'TEPAT. Bermakna menyatukan secara serasi tanpa meniadakan identitas asli tiap unsur.',
        B: 'Salah. "Menyamakan" menghilangkan perbedaan karakter asli tradisi dan elektronik.',
        C: 'Salah. "Menyeragamkan" memaksa keduanya menjadi identik sehingga bertentangan dengan kalimat (7).',
        D: 'Salah. "Menempelkan" bermakna dangkal/mekanis (tidak menciptakan harmoni artistik).',
        E: 'Salah. "Mencampuradukkan" berkonotasi negatif (menggabung secara kacau tanpa kaidah).',
      },
      konsepDiuji:
        'Ketepatan kolokasi, konotasi positif-negatif, serta konsistensi logis verba terhadap klausa pembatas.',
      kesimpulan:
        'Kata "melarutkan" pada kalimat (7) paling tepat diganti menjadi "memadukan".',
    },
    quick: {
      kataKunci: 'Baca syarat di belakang kalimat: "...tanpa mengaburkan karakter asli..."',
      polaPenalaran:
        'Cari verba gabung yang bernuansa harmonis (bukan kacau, bukan menghapus perbedaan, bukan sekadar tempel).',
      eliminasiCepat:
        'menyamakan/menyeragamkan (hapus ciri asli → coret!), mencampuradukkan (konotasi buruk → coret!), menempelkan (kurang menyatu → coret!). Pilih "memadukan"!',
      trikMenjawab:
        'Cek apakah kalimat (1) memakai sinonim yang lebih bersih—sering kali penulis sendiri memberi jejak diksi yang konsisten!',
    },
  },
  {
    number: 20,
    groupId: 'group-6',
    type: 'pilihan-ganda',
    competency: 'Penalaran Bahasa Buatan',
    difficultyLabel: 'Sangat Sulit',
    irt: { a: 1.85, b: 1.65 },
    prompt:
      'Berdasarkan pola kosakata, penanda jumlah, dan urutan kata dalam data bahasa buatan di atas, terjemahan yang paling tepat untuk menyatakan makna "merawat arsip-arsip bersejarah" adalah ....',
    options: [
      { key: 'A', text: 'nuvin selik drem-a' },
      { key: 'B', text: 'nuvin drem selik-a' },
      { key: 'C', text: 'selik-a drem nuvin' },
      { key: 'D', text: 'nuvin selik-a drem' },
      { key: 'E', text: 'nuvin selik-a tolka' },
    ],
    correctKey: 'D',
    formal: {
      jawabanBenar: 'D — nuvin selik-a drem',
      alasanBenar:
        'Dengan menganalisis ketiga premis secara sistematis, diperoleh tiga aturan wajib: (1) urutan klausa adalah Verba + Objek, (2) urutan frasa benda adalah Inti (Nomina) + Penjelas (Adjektiva), dan (3) akhiran -a menandai bentuk jamak/reduplikasi yang melekat langsung pada nomina.',
      analisisStimulus:
        'Premis 1: Varen tolka = perpustakaan tua. Premis 2: Tolka drem = tua bersejarah. Premis 3: Nuvin kalen-a = merawat manuskrip-manuskrip.',
      prosesPenalaran: [
        'Bandingkan premis 1 dan 2: kata yang muncul bersama adalah "tolka" dan makna yang sama adalah "tua". Jadi: tolka = tua, varen = perpustakaan, drem = bersejarah.',
        'Periksa urutan frasa benda pada premis 1: Nomina ("varen") mendahului Adjektiva ("tolka") → pola DM (Inti + Penjelas).',
        'Bedah premis 3: nuvin = merawat (Verba), kalen = manuskrip (Nomina), akhiran "-a" = jamak/reduplikasi langsung pada nomina. Urutan klausa: Verba + Objek.',
        'Deduksikan kata baru "arsip" yang belum ada di premis: selik (muncul seragam pada opsi A–E). Bentuk jamaknya wajib menjadi "selik-a".',
        'Rangkai ketiga aturan: Verba (nuvin) + Nomina jamak (selik-a) + Adjektiva (drem) = "nuvin selik-a drem".',
      ],
      analisisDistraktor: {
        A: 'Salah. Penanda jamak "-a" keliru ditempelkan pada kata sifat "drem" (seharusnya pada nomina "selik").',
        B: 'Salah. Urutan frasa benda terbalik (Adjektiva "drem" mendahului Nomina "selik-a").',
        C: 'Salah. Urutan klausa terbalik (Objek mendahului Verba "nuvin").',
        D: 'TEPAT. Memenuhi ketiganya: Verba + Nomina-a + Adjektiva dengan kosakata akurat.',
        E: 'Salah. Menggunakan "tolka" yang berarti "tua", bukan "drem" yang berarti "bersejarah".',
      },
      konsepDiuji:
        'Deduksi morfologi (afiks penanda jamak) dan sintaksis (urutan VO dan DM) dari korpus bahasa buatan terbatas.',
      kesimpulan:
        'Terjemahan paling tepat untuk "merawat arsip-arsip bersejarah" adalah "nuvin selik-a drem".',
    },
    quick: {
      kataKunci: 'Tiga kunci emas: (1) Verba di depan, (2) "-a" nempel di kata benda, (3) drem = bersejarah.',
      polaPenalaran:
        'Eliminasi tiga tahap berurutan—tiap aturan memangkas opsi salah secara instan.',
      eliminasiCepat:
        '1) Cek "nuvin" di depan → coret C. 2) Cek "-a" di nomina "selik" → coret A. 3) Cek arti "bersejarah" = drem → coret E. 4) Cek urutan DM (benda + sifat) → coret B. Tersisa D!',
      trikMenjawab:
        'Pada soal bahasa buatan tingkat lanjut, jangan hanya cocokkan kosakata—selalu pisahkan aturan URUTAN dan aturan IMBUHAN!',
    },
  },
];

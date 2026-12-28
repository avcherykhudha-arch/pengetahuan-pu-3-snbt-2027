import type { QuestionGroup, QuestionItem } from '../types/quiz';

export const GROUPS_1_TO_3: QuestionGroup[] = [
  {
    id: 'group-1',
    order: 1,
    rangeLabel: 'Soal 1–4',
    stimulusLabel: 'Teks 1',
    questionNumbers: [1, 2, 3, 4],
    motivation: 'Jangan takut kalimat panjang; yang panjang itu biasanya cuma jeda antara baca dan paham!',
    stimulus: {
      kind: 'wacana',
      label: 'Teks 1',
      title: 'Kompetensi Pragmatik dalam Alih Bahasa Akademik',
      sourceNote: 'Naskah adaptasi orisinal setara PPU SNBT 2027',
      instruction:
        'Bacalah tulisan di bawah ini dengan saksama untuk menjawab soal nomor 1 sampai dengan 4.',
      paragraphs: [
        {
          index: 1,
          sentences: [
            {
              number: 1,
              text: 'Penerjemahan teks akademik dari bahasa sumber (BS) pada prinsipnya bertujuan memindahkan gagasan utuh tanpa mengaburkan bobot ilmiahnya.',
            },
            {
              number: 2,
              text: 'Upaya tersebut menempuh serangkaian proses kognitif, mulai dari mengurai struktur sintaksis, menafsirkan makna kontekstual, hingga merumuskan padanan yang berterima.',
            },
            {
              number: 3,
              text: 'Interpretasi awal seorang penerjemah sering kali masih bersifat [[tentatif]] sebelum diverifikasi melalui keutuhan wacana dan literatur pendamping.',
            },
            {
              number: 4,
              text: 'Sedangkan dalam ranah praktis, alih bahasa menuntut keseimbangan antara teknik membaca sepintas (*skimming*) dan membaca teliti (*close reading*).',
            },
            {
              number: 5,
              text: 'Membaca sepintas diarahkan untuk memetakan kerangka argumentasi serta tesis utama yang dikembangkan penulis.',
            },
            {
              number: 6,
              text: 'Sebaliknya, membaca teliti berfungsi menguji nuansa diksi, baik pada tataran teknis (*denotatif*) maupun figuratif (*konotatif*).',
            },
            {
              number: 7,
              text: 'Kegagalan membedakan kedua tataran makna tersebut kerap melahirkan pergeseran pesan yang tidak disadari pembaca sasaran.',
            },
          ],
        },
        {
          index: 2,
          sentences: [
            {
              number: 8,
              text: 'Dalam ekosistem komunikasi tulis, keberhasilan alih bahasa juga ditentukan oleh keterlibatan latar pengetahuan (*background knowledge*) milik pembaca.',
            },
            {
              number: 9,
              text: 'Berbeda dengan percakapan lisan, pembaca tidak memperoleh ruang klarifikasi seketika dari pengarang teks asli ketika menjumpai istilah yang musykil.',
            },
            {
              number: 10,
              text: 'Oleh sebab itu, pemahaman yang akurat menuntut pembaca menautkan informasi tersurat dalam teks dengan skema pengetahuan yang telah dimilikinya.',
            },
          ],
        },
      ],
    },
  },
  {
    id: 'group-2',
    order: 2,
    rangeLabel: 'Soal 5–7',
    stimulusLabel: 'Teks 2',
    questionNumbers: [5, 6, 7],
    motivation: 'Otak boleh panas, tapi semangat tetap harus dingin kayak es teh manis di jam istirahat!',
    stimulus: {
      kind: 'wacana',
      label: 'Teks 2',
      title: 'Rawon dan Jejak Rasa Kota Pelabuhan',
      sourceNote: 'Naskah adaptasi orisinal setara PPU SNBT 2027',
      instruction:
        'Bacalah tulisan di bawah ini dengan saksama untuk menjawab soal nomor 5 sampai dengan 7.',
      paragraphs: [
        {
          index: 1,
          sentences: [
            {
              number: 1,
              text: 'Kota Surabaya menyimpan lapisan sejarah panjang sebagai kota pelabuhan yang mempertemukan beragam pengaruh kuliner Nusantara.',
            },
            {
              number: 2,
              text: 'Di antara kekayaan gastronominya, rawon tampil sebagai sajian ikonis yang mengandalkan cita rasa pekat dan aroma rempah.',
            },
            {
              number: 3,
              text: 'Ciri paling menonjol hidangan ini terletak pada [[kuah hitam]] yang berasal dari ekstraksi biji kluwek tua.',
            },
            {
              number: 4,
              text: 'Mangkuk rawon lazim dilengkapi irisan daging sapi, tauge pendek, telur asin, serta sambal terasi pedas.',
            },
            {
              number: 5,
              text: 'Sebagian penjaja menambahkan kerupuk udang dan jeruk nipis sebagai penyegar di tepi sajian.',
            },
            {
              number: 6,
              text: 'Perpaduan bahan tersebut menjadikan rawon bukan sekadar santapan harian, melainkan [[cikal bakal]] identitas kuliner pesisir Jawa Timur.',
            },
          ],
        },
        {
          index: 2,
          sentences: [
            {
              number: 7,
              text: 'Di beberapa sudut kota tua, rawon masih dimasak di atas tungku arang dengan panci tanah liat.',
            },
            {
              number: 8,
              text: 'Aroma gurih yang menguar perlahan dari tungku kayu ibarat pintu waktu yang mengantar perantau kembali ke masa kecilnya.',
            },
            {
              number: 9,
              text: 'Selain faktor teknik memasak, penggunaan bahan segar seperti daun serai dan lengkuas menjaga keseimbangan rasa agar tidak terlalu tajam.',
            },
            {
              number: 10,
              text: 'Kehangatan rasa itu kerap membuat rawon hadir dalam perjamuan keluarga sekaligus menjadi pengikat kenangan lintas generasi.',
            },
          ],
        },
      ],
    },
  },
  {
    id: 'group-3',
    order: 3,
    rangeLabel: 'Soal 8–12',
    stimulusLabel: 'Teks 3',
    questionNumbers: [8, 9, 10, 11, 12],
    motivation: 'SNBT tidak menanyakan seberapa sering kamu mengeluh, tetapi seberapa tajam kamu memilah distraktor!',
    stimulus: {
      kind: 'wacana',
      label: 'Teks 3',
      title: 'Filosofi dan Tradisi Rendang Minangkabau',
      sourceNote: 'Naskah adaptasi orisinal setara PPU SNBT 2027',
      instruction:
        'Bacalah tulisan di bawah ini dengan saksama untuk menjawab soal nomor 8 sampai dengan 12.',
      paragraphs: [
        {
          index: 1,
          sentences: [
            {
              number: 1,
              text: 'Menurut catatan tradisi lisan, kaum perantau Minangkabau merupakan [...] yang menyebarluaskan teknik pengawetan daging berbumbu santan ke berbagai wilayah kepulauan.',
            },
            {
              number: 2,
              text: 'Ketahanan rasa makanan ini menjadikannya bekal andalan dalam pelayaran niaga jarak jauh.',
            },
            {
              number: 3,
              text: 'Seiring waktu, teknik pengolahan serupa diadopsi oleh banyak komunitas lokal dengan penyesuaian rempah setempat.',
            },
            {
              number: 4,
              text: 'Hingga kini, rendang diakui secara luas sebagai mahakarya kuliner yang melampaui sekat geografis.',
            },
          ],
        },
        {
          index: 2,
          sentences: [
            {
              number: 5,
              text: 'Secara filosofis, empat bahan utama rendang merepresentasikan tatanan masyarakat adat Minangkabau.',
            },
            {
              number: 6,
              text: 'Daging melambangkan pemimpin adat, sementara kelapa melambangkan kalangan intelektual yang memberi pencerahan.',
            },
            {
              number: 7,
              text: 'Cabai menyimbolkan ketegasan ulama dalam menegakkan norma, sedangkan bumbu rempah mencerminkan keragaman peran masyarakat luas.',
            },
            {
              number: 8,
              text: 'Keseimbangan keempat unsur tersebut menegaskan bahwa harmoni sosial lahir dari kerja sama lintas golongan.',
            },
            {
              number: 9,
              text: 'Di luar makna simbolisnya, rendang juga menempati posisi sentral dalam [[kenduri]] adat seperti pengangkatan penghulu dan syukuran nagari.',
            },
            {
              number: 10,
              text: 'Kehadirannya menjadi wujud doa agar bencana sosial dan perpecahan komunal tidak [[mengulang]] kembali pada masa mendatang.',
            },
            {
              number: 11,
              text: 'Penyajian hidangan ini pun kerap disertai petuah ninik mamak untuk memperkokoh ikatan persaudaraan.',
            },
            {
              number: 12,
              text: 'Tradisi penyajian tersebut diwariskan secara turun-temurun.',
            },
          ],
        },
      ],
    },
  },
];

export const QUESTIONS_1_TO_3: QuestionItem[] = [
  {
    number: 1,
    groupId: 'group-1',
    type: 'pilihan-ganda',
    competency: 'Kebakuan & Keefektifan Kalimat',
    difficultyLabel: 'Sulit',
    irt: { a: 1.35, b: 0.45 },
    prompt: 'Kalimat nonformal berdasarkan kaidah bahasa Indonesia baku terdapat pada ....',
    options: [
      { key: 'A', text: 'kalimat (2)' },
      { key: 'B', text: 'kalimat (4)' },
      { key: 'C', text: 'kalimat (6)' },
      { key: 'D', text: 'kalimat (8)' },
      { key: 'E', text: 'kalimat (9)' },
    ],
    correctKey: 'B',
    formal: {
      jawabanBenar: 'B — kalimat (4)',
      alasanBenar:
        'Kalimat (4) menggunakan konjungsi intrakalimat "sedangkan" pada posisi awal kalimat mandiri. Dalam ragam formal, "sedangkan" hanya menghubungkan dua klausa dalam satu kalimat majemuk setara pertentangan, bukan menghubungkan dua kalimat terpisah.',
      analisisStimulus:
        'Teks 1 disusun dengan ragam ilmiah yang menuntut ketepatan konjungsi dan kelengkapan unsur sintaksis. Kalimat (4) berbunyi: "Sedangkan dalam ranah praktis, alih bahasa menuntut keseimbangan antara teknik membaca sepintas (skimming) dan membaca teliti (close reading)."',
      prosesPenalaran: [
        'Identifikasi konjungsi awal atau penghubung pada setiap kalimat yang ditawarkan di opsi.',
        'Uji fungsi konjungsi "sedangkan" pada kalimat (4): kata ini tergolong konjungsi koordinatif intrakalimat sehingga tidak baku mengawali kalimat.',
        'Bandingkan dengan kalimat (6) yang memakai "Sebaliknya," dan kalimat (10) yang memakai "Oleh sebab itu,"—keduanya adalah konjungsi antarkalimat baku dan diikuti tanda koma.',
        'Perbaiki kalimat (4) secara ideal: ganti "Sedangkan" dengan konjungsi antarkalimat "Sementara itu," atau gabungkan dengan kalimat (3).',
      ],
      analisisDistraktor: {
        A: 'Kalimat (2) baku; memiliki subjek "Upaya tersebut", predikat "menempuh", objek "serangkaian proses kognitif", dan pemerincian paralel berimbuhan meN-.',
        B: 'TEPAT. Penggunaan konjungsi intrakalimat "Sedangkan" di awal kalimat menjadikan kalimat (4) tidak formal.',
        C: 'Kalimat (6) baku; "Sebaliknya," adalah konjungsi antarkalimat yang tepat dan korelasi "baik ... maupun ..." digunakan secara benar.',
        D: 'Kalimat (8) baku; keterangan "Dalam ekosistem komunikasi tulis," dipisahkan koma, diikuti subjek-predikat pasif lengkap.',
        E: 'Kalimat (9) baku; struktur perbandingan dan kata baku "musykil" (sulit/pelik) sesuai KBBI dan konteks akademik.',
      },
      konsepDiuji:
        'Distingsi konjungsi intrakalimat (sedangkan, tetapi, dan, karena) versus konjungsi antarkalimat (sementara itu, namun, akan tetapi, oleh sebab itu) dalam kalimat formal.',
      kesimpulan:
        'Kalimat nonformal dalam Teks 1 adalah kalimat (4) karena kesalahan posisi konjungsi "Sedangkan".',
    },
    quick: {
      kataKunci: 'Cek kata pertama setiap kalimat pada opsi!',
      polaPenalaran:
        'Kalau ada kata "Sedangkan", "Dan", "Atau", "Karena", "Sehingga" berdiri di awal kalimat berhuruf kapital, itu hampir pasti jebakan nonformal SNBT.',
      eliminasiCepat:
        'Langsung saring (6) "Sebaliknya," (baku), (8) "Dalam..." (keterangan tempat/lingkup baku), (9) "Berbeda dengan..." (baku). Tersisa (2) dan (4)—kata "Sedangkan" langsung mengunci jawaban!',
      trikMenjawab:
        'Hafal pasangan wajib: "sedangkan" = di tengah kalimat; "sementara itu," = di awal kalimat.',
    },
  },
  {
    number: 2,
    groupId: 'group-1',
    type: 'pilihan-ganda',
    competency: 'Kepaduan & Pemecahan Paragraf',
    difficultyLabel: 'Sedang',
    irt: { a: 1.15, b: -0.2 },
    prompt:
      'Paragraf 1 pada bacaan tersebut sebenarnya memuat dua gagasan utama yang berbeda. Kalimat yang paling tepat menjadi awal paragraf kedua adalah kalimat ....',
    options: [
      { key: 'A', text: '(2)' },
      { key: 'B', text: '(4)' },
      { key: 'C', text: '(5)' },
      { key: 'D', text: '(6)' },
      { key: 'E', text: '(7)' },
    ],
    correctKey: 'B',
    formal: {
      jawabanBenar: 'B — kalimat (4)',
      alasanBenar:
        'Mulai kalimat (4), fokus pembahasan bergeser secara utuh dari hakikat dan proses kognitif awal penerjemahan (kalimat 1–3) menuju strategi teknis membaca dalam praktik alih bahasa (skimming dan close reading, kalimat 4–7).',
      analisisStimulus:
        'Kalimat (1) memperkenalkan tujuan penerjemahan. Kalimat (2) merinci tahapan kognitifnya. Kalimat (3) membahas sifat awal interpretasi penerjemah. Sementara itu, kalimat (4) membuka klasifikasi dua teknik membaca yang kemudian dijelaskan masing-masing oleh kalimat (5), (6), dan akibat kesalahannya pada kalimat (7).',
      prosesPenalaran: [
        'Kelompokkan kalimat berdasarkan topik yang dibahas secara berurutan.',
        'Kalimat (1)–(3) membentuk satu kesatuan ide: "hakikat dan tahap penafsiran dalam penerjemahan".',
        'Kalimat (4) memperkenalkan payung ide baru: "dua teknik membaca praktis (skimming dan close reading)".',
        'Kalimat (5)–(7) semuanya merupakan penjelas langsung bagi dua teknik yang diperkenalkan di kalimat (4), sehingga tidak boleh dipisah dari kalimat (4).',
      ],
      analisisDistraktor: {
        A: 'Salah. Kalimat (2) memiliki pronomina "Upaya tersebut" yang merujuk langsung pada kalimat (1).',
        B: 'TEPAT. Kalimat (4) menjadi kalimat topik yang memayungi rincian pada kalimat (5)–(7).',
        C: 'Salah. Memecah di kalimat (5) memisahkan penjelasan skimming dari kalimat induknya di nomor (4).',
        D: 'Salah. Kalimat (6) menggunakan "Sebaliknya," yang berpasangan erat dengan kalimat (5).',
        E: 'Salah. Kalimat (7) merujuk pada "kedua tataran makna tersebut" yang berasal dari kalimat (6).',
      },
      konsepDiuji:
        'Kesatuan paragraf (kohesi dan koherensi) serta identifikasi kalimat topik ketika terjadi peralihan fokus gagasan utama.',
      kesimpulan:
        'Pemecahan paling logis paragraf 1 adalah memisahkan kalimat (1)–(3) dan memulai paragraf baru pada kalimat (4).',
    },
    quick: {
      kataKunci: 'Cari kalimat yang memperkenalkan "istilah payung" baru dan menjadi rujukan kalimat-kalimat sesudahnya.',
      polaPenalaran:
        'Tarik garis batas tepat sebelum kalimat yang tidak lagi merujuk kata ganti ke kalimat sebelumnya dan justru membuka klasifikasi baru.',
      eliminasiCepat:
        'Coret (2) "Upaya tersebut", (6) "Sebaliknya", (7) "kedua tataran makna tersebut". Bandingkan (4) vs (5): kalimat (5) menjelaskan *skimming* yang dikenalkan di (4), jadi titik potong wajib di (4).',
      trikMenjawab:
        'Kalau satu kalimat menyebut "A dan B", lalu kalimat berikutnya mengulas A lalu B, itulah awal paragraf baru.',
    },
  },
  {
    number: 3,
    groupId: 'group-1',
    type: 'pilihan-ganda',
    competency: 'Antonim & Makna Kontekstual',
    difficultyLabel: 'Sulit',
    irt: { a: 1.45, b: 0.9 },
    prompt:
      'Lawan kata yang paling tepat untuk kata tentatif pada kalimat (3) dalam konteks bacaan tersebut adalah ....',
    options: [
      { key: 'A', text: 'objektif' },
      { key: 'B', text: 'kritis' },
      { key: 'C', text: 'definitif' },
      { key: 'D', text: 'normatif' },
      { key: 'E', text: 'komprehensif' },
    ],
    correctKey: 'C',
    formal: {
      jawabanBenar: 'C — definitif',
      alasanBenar:
        'Dalam konteks kalimat (3), "tentatif" bermakna belum pasti atau masih bersifat sementara sebelum diverifikasi. Lawan makna paling presisi secara semantik adalah "definitif", yaitu pasti, final, dan tidak lagi berubah.',
      analisisStimulus:
        'Perhatikan petunjuk kontekstual sesudahnya: "...sebelum diverifikasi melalui keutuhan wacana dan literatur pendamping." Verifikasi mengubah status suatu tafsiran dari sementara/belum pasti menjadi sudah pasti/final.',
      prosesPenalaran: [
        'Tentukan makna leksikal dan kontekstual kata "tentatif" (belum pasti; masih dapat berubah).',
        'Amati sumbu makna yang berlawanan: sumbu kepastian status (sementara ↔ final/pasti).',
        'Uji setiap opsi pada sumbu yang sama: hanya "definitif" yang menduduki kutub kepastian final.',
      ],
      analisisDistraktor: {
        A: 'Salah. "Objektif" berlawanan dengan "subjektif" (sumbu sudut pandang penilaian, bukan kepastian sementara).',
        B: 'Salah. "Kritis" berlawanan dengan "pasif/menerima begitu saja", bukan lawan dari sementara.',
        C: 'TEPAT. "Definitif" berarti sudah pasti, tetap, dan final—kebalikan langsung dari "tentatif".',
        D: 'Salah. "Normatif" berkaitan dengan norma/aturan baku, bukan tingkat kepastian interpretasi.',
        E: 'Salah. "Komprehensif" berlawanan dengan "parsial/terbatas" (sumbu cakupan, bukan kepastian).',
      },
      konsepDiuji:
        'Relasi oposisi makna (antonimi) berbasis sumbu semantik dan verifikasi petunjuk konteks dalam kalimat akademik.',
      kesimpulan:
        'Lawan kata paling tepat dari "tentatif" dalam kalimat (3) adalah "definitif".',
    },
    quick: {
      kataKunci: '"...tentatif sebelum diverifikasi..."',
      polaPenalaran:
        'Bayangkan lawan dari "hasil sementara menunggu verifikasi" = "hasil akhir yang sudah pasti".',
      eliminasiCepat:
        'Cocokkan pasangan antonim baku: objektif↔subjektif, komprehensif↔parsial, normatif↔deskriptif/empiris. Tersisa definitif (pasti/final)!',
      trikMenjawab:
        'Jangan terkecoh kata bernuansa "positif/ilmiah"—antonim wajib berada di dimensi makna yang sama.',
    },
  },
  {
    number: 4,
    groupId: 'group-1',
    type: 'pilihan-ganda',
    competency: 'Analogi & Relasi Semantik',
    difficultyLabel: 'Sangat Sulit',
    irt: { a: 1.65, b: 1.35 },
    prompt:
      'Hubungan makna pada pasangan kata pembaca dan pengarang dalam kalimat (9) tidak setipe dengan hubungan makna pada pasangan kata ....',
    options: [
      { key: 'A', text: 'pendengar dan komponis' },
      { key: 'B', text: 'penonton dan sutradara' },
      { key: 'C', text: 'penikmat dan pematung' },
      { key: 'D', text: 'penyimak dan orator' },
      { key: 'E', text: 'pelantun dan penggubah' },
    ],
    correctKey: 'E',
    formal: {
      jawabanBenar: 'E — pelantun dan penggubah',
      alasanBenar:
        'Pasangan "pembaca dan pengarang" membentuk relasi apresiator/penerima karya ↔ pencipta karya. Pada opsi E, "pelantun" (penyanyi) bukanlah sekadar penerima/penikmat pasif, melainkan penyaji atau penampil aktif yang membawakan karya ciptaan "penggubah".',
      analisisStimulus:
        'Dalam kalimat (9), pembaca berada di posisi penerima pesan teks yang sudah jadi dari pengarang teks asli tanpa ruang interaksi produksi langsung.',
      prosesPenalaran: [
        'Rumuskan jembatan logika yang ketat: "X adalah pihak yang menikmati/menerima karya yang dihasilkan oleh Y."',
        'Uji opsi A: pendengar menikmati karya musik komponis (setipe).',
        'Uji opsi B: penonton menikmati karya film/teater sutradara (setipe).',
        'Uji opsi C: penikmat mengapresiasi karya patung pematung (setipe).',
        'Uji opsi D: penyimak mendengarkan/menerima pidato orator (setipe).',
        'Uji opsi E: pelantun menyanyikan/memperagakan lagu gubahan penggubah—relasinya adalah pelaku/penyaji ↔ pencipta, bukan penerima/penikmat ↔ pencipta.',
      ],
      analisisDistraktor: {
        A: 'Setipe. Pendengar berperan sebagai penerima/apresiasi audio atas karya komponis.',
        B: 'Setipe. Penonton adalah penerima visual-naratif atas karya penyutradaraan.',
        C: 'Setipe. Penikmat adalah pengapresiasi karya seni rupa tiga dimensi buatan pematung.',
        D: 'Setipe. Penyimak menerima gagasan lisan yang disampaikan oleh orator.',
        E: 'TEPAT (tidak setipe). Pelantun bukan audiens/penerima, melainkan penampil/pembawa karya yang diciptakan penggubah.',
      },
      konsepDiuji:
        'Analogi semantik berbasis peran partisipan (agen pencipta, penyaji/performer, dan penerima/audiens).',
      kesimpulan:
        'Satu-satunya pasangan yang tidak setipe dengan "pembaca dan pengarang" adalah "pelantun dan penggubah".',
    },
    quick: {
      kataKunci: 'Perhatikan kata "TIDAK setipe" dan uji label "Audiens/Penerima vs Pencipta".',
      polaPenalaran:
        'A, B, C, D semuanya diisi konsumen indrawi (dengar, tonton, nikmat, simak). E diisi pelaku panggung (pelantun = penyanyi).',
      eliminasiCepat:
        'Tanyakan satu kalimat: "Apakah X itu audiens karya Y?" Pendengar? Ya. Penonton? Ya. Penikmat? Ya. Penyimak? Ya. Pelantun? Bukan—dia tampil!',
      trikMenjawab:
        'Pada soal pengecualian analogi, bedakan ketat antara "penikmat karya" dan "penampil karya".',
    },
  },
];

export const QUESTIONS_2_TO_3: QuestionItem[] = [
  {
    number: 5,
    groupId: 'group-2',
    type: 'pilihan-ganda',
    competency: 'Pola Frasa & Kelas Kata',
    difficultyLabel: 'Sulit',
    irt: { a: 1.4, b: 0.7 },
    prompt:
      'Kelompok kata pada bacaan tersebut yang memiliki pola hubungan unsur dan kelas kata yang setipe dengan frasa kuah hitam (kalimat 3) adalah ....',
    options: [
      { key: 'A', text: 'cita rasa' },
      { key: 'B', text: 'daun serai' },
      { key: 'C', text: 'tauge pendek' },
      { key: 'D', text: 'sambal terasi' },
      { key: 'E', text: 'pengaruh kuliner' },
    ],
    correctKey: 'C',
    formal: {
      jawabanBenar: 'C — tauge pendek',
      alasanBenar:
        'Frasa "kuah hitam" berpola Nomina + Adjektiva (Diterangkan–Menerangkan/DM), dengan kata kedua menerangkan sifat fisik kata pertama. Satu-satunya opsi berpola sama persis (N + Adj) adalah "tauge pendek".',
      analisisStimulus:
        'Pada kalimat (3), "kuah" adalah nomina (benda) dan "hitam" adalah adjektiva (sifat warna). Pada kalimat (4), "tauge" adalah nomina dan "pendek" adalah adjektiva (sifat ukuran).',
      prosesPenalaran: [
        'Tentukan kelas kata masing-masing unsur pada frasa model: kuah (N) + hitam (Adj).',
        'Terapkan tes adjektiva ("sangat/agak ...") pada kata kedua setiap opsi.',
        '"sangat pendek" berterima (Adjektiva), sedangkan "*sangat rasa", "*sangat serai", "*sangat terasi", dan "*sangat kuliner" tidak berterima karena semuanya nomina.',
      ],
      analisisDistraktor: {
        A: 'Salah. "Cita" (N) + "rasa" (N) adalah frasa/kata majemuk nominal N + N.',
        B: 'Salah. "Daun" (N) + "serai" (N) berpola N + N (nama jenis bahan).',
        C: 'TEPAT. "Tauge" (N) + "pendek" (Adj) identik dengan pola "kuah hitam" (N + Adj).',
        D: 'Salah. "Sambal" (N) + "terasi" (N) berpola N + N (bahan pembentuk).',
        E: 'Salah. "Pengaruh" (N) + "kuliner" (N) berpola N + N (ranah/asal pengaruh).',
      },
      konsepDiuji:
        'Analisis kategori kelas kata (nomina vs adjektiva) dalam struktur frasa endosentrik atributif DM.',
      kesimpulan:
        'Frasa yang setipe secara sintaksis dan kelas kata dengan "kuah hitam" adalah "tauge pendek".',
    },
    quick: {
      kataKunci: 'Uji kata kedua dengan sisipan kata "yang sangat ..."!',
      polaPenalaran:
        'kuah yang sangat hitam (masuk akal!). Cari pasangan yang lulus uji sama.',
      eliminasiCepat:
        'rasa? (x), serai? (x), terasi? (x), kuliner? (x). tauge yang sangat pendek? (V!).',
      trikMenjawab:
        'Kata benda (bahan masakan) yang menempel pada benda lain tetap N+N, bukan sifat!',
    },
  },
  {
    number: 6,
    groupId: 'group-2',
    type: 'pilihan-ganda',
    competency: 'Pasangan Kata Tetap & Idiom',
    difficultyLabel: 'Sulit',
    irt: { a: 1.3, b: 0.6 },
    prompt:
      'Kelompok kata pada bacaan tersebut yang merupakan pasangan kata tetap (idiomatis) sehingga unsurnya tidak dapat dipertukarkan atau diganti secara bebas adalah ....',
    options: [
      { key: 'A', text: 'kuah hitam' },
      { key: 'B', text: 'tauge pendek' },
      { key: 'C', text: 'cikal bakal' },
      { key: 'D', text: 'tungku arang' },
      { key: 'E', text: 'santapan harian' },
    ],
    correctKey: 'C',
    formal: {
      jawabanBenar: 'C — cikal bakal',
      alasanBenar:
        '"Cikal bakal" adalah ungkapan/pasangan tetap bermakna idiomatis "asal mula atau pendiri/pendahulu". Unsur-unsurnya tidak dapat disisipi kata lain ataupun diganti sinonimnya (misalnya "*cikal awal" atau "*bakal cikal") tanpa merusak keutuhan makna.',
      analisisStimulus:
        'Pada kalimat (6): "...menjadikan rawon bukan sekadar santapan harian, melainkan cikal bakal identitas kuliner pesisir Jawa Timur."',
      prosesPenalaran: [
        'Uji keterpisahan (sisipkan "yang" atau "dari") dan substitusi sinonim pada setiap opsi.',
        '"kuah (yang) hitam", "tauge (yang) pendek", "tungku (dari) arang", dan "santapan (untuk) harian" semuanya tetap logis dan mempertahankan makna literal—artinya frasa bebas.',
        '"*cikal (yang) bakal" dan "*tunas bakal" tidak berterima karena "cikal bakal" membentuk satu makna kesatuan tetap.',
      ],
      analisisDistraktor: {
        A: 'Salah. Frasa bebas; "hitam" dapat diganti "pekat/gelap" atau disisipi "yang".',
        B: 'Salah. Frasa bebas; "pendek" dapat diganti "panjang/segar".',
        C: 'TEPAT. Merupakan pasangan kata tetap bermakna idiomatis ("asal mula/perintis").',
        D: 'Salah. Frasa bebas; dapat diubah menjadi "tungku kayu" atau "tungku dari arang".',
        E: 'Salah. Frasa bebas; "santapan harian" bermakna literal dan dapat disisipi kata tugas.',
      },
      konsepDiuji:
        'Perbedaan frasa idiomatis/pasangan tetap dengan frasa bebas dalam wacana.',
      kesimpulan:
        'Pasangan kata tetap dalam Teks 2 adalah "cikal bakal".',
    },
    quick: {
      kataKunci: 'Lakukan tes sisip kata "yang" atau tukar sinonim.',
      polaPenalaran:
        'Frasa tetap menolak penyisipan dan menolak pergantian kata walau artinya mirip.',
      eliminasiCepat:
        'kuah yang hitam (bisa), tauge yang pendek (bisa), tungku dari arang (bisa), santapan untuk harian (bisa). Cikal yang bakal? Aneh! Kunci C.',
      trikMenjawab:
        'Cek apakah maknanya sudah berbeda dari arti harfiah tiap kata pembentuknya.',
    },
  },
  {
    number: 7,
    groupId: 'group-2',
    type: 'pilihan-ganda',
    competency: 'Majas & Bahasa Kiasan',
    difficultyLabel: 'Sedang',
    irt: { a: 1.25, b: 0.15 },
    prompt:
      'Majas perumpamaan (simile) dalam bacaan tersebut terdapat pada kalimat ....',
    options: [
      { key: 'A', text: '(2)' },
      { key: 'B', text: '(6)' },
      { key: 'C', text: '(8)' },
      { key: 'D', text: '(9)' },
      { key: 'E', text: '(10)' },
    ],
    correctKey: 'C',
    formal: {
      jawabanBenar: 'C — kalimat (8)',
      alasanBenar:
        'Kalimat (8) secara eksplisit membandingkan dua hal berbeda (aroma gurih dengan pintu waktu) menggunakan penanda pembanding eksplisit "ibarat". Inilah ciri khas majas perumpamaan atau simile.',
      analisisStimulus:
        'Kalimat (8): "Aroma gurih yang menguar perlahan dari tungku kayu ibarat pintu waktu yang mengantar perantau kembali ke masa kecilnya." Sementara kalimat (9) memakai kata "seperti", tetapi hanya berfungsi memerinci contoh literal (daun serai dan lengkuas), bukan membandingkan secara kiasan.',
      prosesPenalaran: [
        'Cari kata penanda perbandingan: seperti, bagai, bagaikan, laksana, ibarat.',
        'Ditemukan dua kandidat: kalimat (8) dengan "ibarat" dan kalimat (9) dengan "seperti".',
        'Uji apakah perbandingan menyandingkan dua ranah yang berbeda secara imajinatif: aroma gurih ↔ pintu waktu (kiasan → simile). Sebaliknya, bahan segar ↔ daun serai dan lengkuas (kelas ↔ anggota → literal).',
      ],
      analisisDistraktor: {
        A: 'Salah. Kalimat (2) bersifat denotatif-deskriptif tanpa penanda perbandingan imajinatif.',
        B: 'Salah. Kalimat (6) menggunakan idiom "cikal bakal", tetapi tidak menyusun kalimat perumpamaan/simile eksplisit.',
        C: 'TEPAT. Mengandung penanda "ibarat" yang menyetarakan aroma dengan "pintu waktu".',
        D: 'Salah (pengecoh utama!). Kata "seperti" di kalimat (9) berfungsi menyatakan contoh literal, bukan majas perumpamaan.',
        E: 'Salah. "pengikat kenangan" adalah metafora ringan tanpa penanda eksplisit simile.',
      },
      konsepDiuji:
        'Pembedaan majas perumpamaan (simile) dari penggunaan kata "seperti" dalam fungsi pemerincian/contoh literal.',
      kesimpulan:
        'Majas perumpamaan dalam Teks 2 terdapat pada kalimat (8).',
    },
    quick: {
      kataKunci: 'Awas jebakan kata "seperti" yang cuma berarti "contohnya"!',
      polaPenalaran:
        'Perumpamaan wajib membandingkan dua benda dari dunia yang berbeda (konkret vs abstrak/imajinatif).',
      eliminasiCepat:
        'Kalimat (9) "bahan segar seperti daun serai" = contoh literal (coret!). Kalimat (8) "aroma gurih ibarat pintu waktu" = kiasan murni (kunci C!).',
      trikMenjawab:
        'Ganti kata "seperti/ibarat" dengan kata "misalnya": jika kalimat masih wajar, berarti itu bukan majas perumpamaan.',
    },
  },
  {
    number: 8,
    groupId: 'group-3',
    type: 'pilihan-ganda',
    competency: 'Ketepatan Diksi & Pengisi Rumpang',
    difficultyLabel: 'Sedang',
    irt: { a: 1.2, b: -0.1 },
    prompt:
      'Kata yang paling tepat untuk melengkapi bagian rumpang [...] pada kalimat (1) adalah ....',
    options: [
      { key: 'A', text: 'pelapor' },
      { key: 'B', text: 'pelopor' },
      { key: 'C', text: 'penerus' },
      { key: 'D', text: 'penilai' },
      { key: 'E', text: 'penyerap' },
    ],
    correctKey: 'B',
    formal: {
      jawabanBenar: 'B — pelopor',
      alasanBenar:
        'Kalimat (1) menjelaskan peran historis awal kaum perantau Minangkabau sebagai pihak yang pertama kali menyebarluaskan teknik rendang ke berbagai kepulauan. Kata yang tepat secara makna dan kolokasi adalah "pelopor" (yang berjalan lebih dahulu; perintis; pionir).',
      analisisStimulus:
        'Perhatikan koherensi dengan kalimat (3): "Seiring waktu, teknik pengolahan serupa diadopsi oleh banyak komunitas lokal..." Hubungan kronologis ini menegaskan posisi Minangkabau sebagai pihak awal/pemicu penyebaran, bukan penerima atau penerus.',
      prosesPenalaran: [
        'Identifikasi peran subjek dalam klausa relatif "...yang menyebarluaskan teknik...".',
        'Tarik petunjuk waktu dari kalimat (3) yang memakai kata "diadopsi oleh banyak komunitas lokal".',
        'Pilih nomina pelaku yang bermakna "penggerak/penyebar awal": pelopor.',
      ],
      analisisDistraktor: {
        A: 'Salah (jebakan ortografi!). "Pelapor" berarti orang yang menyampaikan laporan resmi, tidak nyambung dengan tradisi memasak.',
        B: 'TEPAT. "Pelopor" bermakna perintis/pionir yang memulai penyebaran suatu tradisi atau gagasan.',
        C: 'Salah. "Penerus" bermakna pihak generasi berikutnya yang melanjutkan sesuatu yang sudah ada lebih dulu.',
        D: 'Salah. "Penilai" berarti pihak yang mengevaluasi, bertentangan dengan tindakan menyebarluaskan.',
        E: 'Salah. "Penyerap" justru mengacu pada pihak pasif yang menerima pengaruh luar (peran komunitas lokal di kalimat 3).',
      },
      konsepDiuji:
        'Ketepatan diksi nomina pelaku, koherensi antarkalimat, dan kewaspadaan terhadap kemiripan bentuk kata (paronim pelapor vs pelopor).',
      kesimpulan:
        'Bagian rumpang kalimat (1) paling tepat dilengkapi dengan kata "pelopor".',
    },
    quick: {
      kataKunci: 'Cocokkan "...yang menyebarluaskan..." dengan "...diadopsi oleh komunitas lokal".',
      polaPenalaran:
        'Yang menyebarkan lebih dulu sebelum diadopsi pihak lain = pionir = pelopor.',
      eliminasiCepat:
        'Coret jebakan ejaan "pelapor" (lapor!), coret arah terbalik "penyerap", coret makna tak nyambung "penilai" dan "penerus".',
      trikMenjawab:
        'Baca teliti vokal pada paronim mirip: pe-LA-por (laporan) vs pe-LO-por (pionir).',
    },
  },
  {
    number: 9,
    groupId: 'group-3',
    type: 'pilihan-ganda',
    competency: 'Struktur & Pemecahan Paragraf',
    difficultyLabel: 'Sulit',
    irt: { a: 1.35, b: 0.35 },
    prompt:
      'Apabila gagasan pada paragraf kedua bacaan tersebut hendak dipisahkan menjadi dua paragraf yang utuh dan padu, pengelompokan kalimat yang paling tepat adalah ....',
    options: [
      { key: 'A', text: '(5-6-7) dan (8-9-10-11-12)' },
      { key: 'B', text: '(5-6-7-8) dan (9-10-11-12)' },
      { key: 'C', text: '(5-6-7-8-9) dan (10-11-12)' },
      { key: 'D', text: '(5-6-7-8-9-10) dan (11-12)' },
      { key: 'E', text: '(5-6) dan (7-8-9-10-11-12)' },
    ],
    correctKey: 'B',
    formal: {
      jawabanBenar: 'B — (5-6-7-8) dan (9-10-11-12)',
      alasanBenar:
        'Kalimat (5) sampai (8) secara utuh membahas makna filosofis empat bahan utama rendang sebagai simbol tatanan masyarakat adat. Mulai kalimat (9), gagasan beralih tegas ke peran sosial-praktis rendang dalam kenduri adat, doa komunal, serta pewarisan tradisi.',
      analisisStimulus:
        'Perhatikan penanda transisi eksplisit pada awal kalimat (9): "Di luar makna simbolisnya, rendang juga menempati posisi sentral dalam kenduri adat..." Penanda "Di luar makna simbolisnya" secara langsung menutup blok topik simbolisme (5–8) dan membuka blok topik fungsi ritual-sosial (9–12).',
      prosesPenalaran: [
        'Tandai gagasan sentral kalimat (5): empat bahan utama → makna filosofis.',
        'Lacak cakupan: (6) daging & kelapa, (7) cabai & rempah, (8) sintesis "keempat unsur tersebut" (wajib menyatu dengan 5–7!).',
        'Temukan penanda peralihan topik pada kalimat (9): "Di luar makna simbolisnya..."',
        'Pastikan kalimat (10)–(12) tetap mendukung ide peran rendang dalam tradisi kenduri/adat.',
      ],
      analisisDistraktor: {
        A: 'Salah. Memisahkan kalimat (8) merusak kesimpulan langsung dari "keempat unsur tersebut" pada kalimat (5)–(7).',
        B: 'TEPAT. Membagi secara simetris berdasarkan dua gagasan utama berbeda: filosofi bahan (5–8) dan fungsi ritual (9–12).',
        C: 'Salah. Kalimat (9) justru membuka topik baru dan menjadi induk bagi "Kehadirannya" di kalimat (10).',
        D: 'Salah. Menggabungkan dua gagasan besar berbeda di paragraf pertama membuat struktur tidak seimbang.',
        E: 'Salah. Memotong di kalimat (7) membelah perincian empat bahan utama di tengah jalan.',
      },
      konsepDiuji:
        'Pemetaan struktur makro wacana dan fungsi frasa transisi penanda peralihan subtopik.',
      kesimpulan:
        'Pemecahan paragraf kedua yang paling tepat adalah kelompok (5-6-7-8) dan (9-10-11-12).',
    },
    quick: {
      kataKunci: 'Cari frasa penutup topik lama sekaligus pembuka topik baru di paragraf 2!',
      polaPenalaran:
        'Kalimat (9) diawali "Di luar makna simbolisnya..." — itu papan penunjuk resmi dari penulis untuk berpindah paragraf.',
      eliminasiCepat:
        'Pastikan kalimat (8) "keempat unsur tersebut" ikut blok atas (coret A dan E). Kalimat (9) membuka topik kenduri (coret C dan D).',
      trikMenjawab:
        'Penanda "Di luar ...", "Selain aspek ...", "Terlepas dari ..." di tengah paragraf hampir selalu menjadi titik potong terbaik.',
    },
  },
  {
    number: 10,
    groupId: 'group-3',
    type: 'pilihan-ganda',
    competency: 'Morfologi & Ketepatan Afiksasi',
    difficultyLabel: 'Sangat Sulit',
    irt: { a: 1.6, b: 1.2 },
    prompt:
      'Bentuk kata mengulang pada kalimat (10) tidak tepat secara gramatikal dan semantis. Kata bentukan yang paling tepat untuk menggantinya adalah ....',
    options: [
      { key: 'A', text: 'berulang' },
      { key: 'B', text: 'terulang' },
      { key: 'C', text: 'diulang' },
      { key: 'D', text: 'berulang-ulang' },
      { key: 'E', text: 'ulang' },
    ],
    correctKey: 'B',
    formal: {
      jawabanBenar: 'B — terulang',
      alasanBenar:
        'Subjek klausa adalah "bencana sosial dan perpecahan komunal"—peristiwa yang tidak dikehendaki dan tidak bertindak sebagai pelaku sengaja. Prefiks ter- pada "terulang" menyatakan kejadian terjadi kembali secara tidak disengaja atau tanpa pelaku yang bermaksud mengulanginya.',
      analisisStimulus:
        'Kalimat (10): "Kehadirannya menjadi wujud doa agar bencana sosial dan perpecahan komunal tidak mengulang kembali pada masa mendatang." Verba transitif aktif "mengulang" wajib memerlukan objek yang sengaja diulang (misalnya: "mengulang pelajaran").',
      prosesPenalaran: [
        'Uji kesesuaian subjek dan diatesis verba: apakah "bencana sosial" melakukan tindakan mengulang sesuatu? Tidak; bencana itulah yang terjadi kembali.',
        'Bedakan nuansa tiga kandidat utama: diulang (ada pelaku sengaja yang melakukan ulang), berulang (terjadi berkali-kali secara periodik/siklus), terulang (terjadi kembali tanpa disengaja/tak diinginkan).',
        'Karena konteksnya adalah doa menolak musibah agar tidak terjadi lagi, bentuk paling presisi adalah "terulang".',
      ],
      analisisDistraktor: {
        A: 'Kurang tepat. "Berulang" lazim menekankan sifat kejadian yang berkali-kali atau bersiklus rutin (mis. hari ulang tahun yang berulang tiap tahun), bukan satu peristiwa musibah tak dikehendaki.',
        B: 'TEPAT. "Terulang" secara tepat menyatakan peristiwa buruk terjadi kembali secara tidak disengaja.',
        C: 'Salah. "Diulang" mengandung makna adanya agen manusia yang sengaja melakukan kembali (mis. ujian susulan diulang panitia).',
        D: 'Salah. "Berulang-ulang" bersifat pleonastis bersama kata "kembali" dan menggeser makna menjadi frekuensi beruntun.',
        E: 'Salah. Bentuk dasar "ulang" tidak baku mengisi predikat klausa intransitif tanpa afiks.',
      },
      konsepDiuji:
        'Makna gramatikal prefiks meN-, ber-, di-, dan ter- dalam kesesuaian subjek kejadian tidak disengaja (aksidental).',
      kesimpulan:
        'Kata "mengulang" pada kalimat (10) harus diganti menjadi "terulang".',
    },
    quick: {
      kataKunci: 'Subjek = "bencana sosial" (kejadian buruk, tak disengaja).',
      polaPenalaran:
        'Tak sengaja terjadi lagi → ter- (terulang). Sengaja dikerjakan lagi oleh orang → di- (diulang). Rutin/bersiklus → ber- (berulang).',
      eliminasiCepat:
        'Bencana bukan manusia (coret "diulang" & bentuk dasar "ulang"). Ada kata "kembali" sehingga "berulang-ulang" berlebihan. Pilih "terulang"!',
      trikMenjawab:
        'Untuk peristiwa negatif (kesalahan, bencana, krisis), kolokasi paling tepat hampir selalu "tidak terulang kembali".',
    },
  },
  {
    number: 11,
    groupId: 'group-3',
    type: 'pilihan-ganda',
    competency: 'Medan Makna & Asosiasi Kata',
    difficultyLabel: 'Sulit',
    irt: { a: 1.3, b: 0.55 },
    prompt:
      'Kata kenduri dalam kalimat (9) tidak berasosiasi langsung dengan kata ....',
    options: [
      { key: 'A', text: 'selamatan' },
      { key: 'B', text: 'perjamuan' },
      { key: 'C', text: 'syukuran' },
      { key: 'D', text: 'perayaan' },
      { key: 'E', text: 'musyawarah' },
    ],
    correctKey: 'E',
    formal: {
      jawabanBenar: 'E — musyawarah',
      alasanBenar:
        'Berdasarkan KBBI, "kenduri" adalah perjamuan makan untuk memperingati peristiwa, meminta berkat, atau bersyukur. Sementara itu, "musyawarah" adalah pembahasan bersama untuk mencapai keputusan/mufakat sehingga berada di luar medan makna perjamuan peringatan.',
      analisisStimulus:
        'Pada kalimat (9), konteksnya adalah "...kenduri adat seperti pengangkatan penghulu dan syukuran nagari." Meskipun dalam praktik adat suatu nagari sering diadakan rapat/musyawarah, makna inti "kenduri" merujuk pada jamuan peringatan, bukan proses perundingan.',
      prosesPenalaran: [
        'Tentukan komponen makna inti kata "kenduri": [+acara bersama] [+peringatan/doa/syukur] [+jamuan makan].',
        'Periksa komponen makna tiap opsi: selamatan, perjamuan, syukuran, dan perayaan seluruhnya berada dalam rumpun acara peringatan/makan bersama.',
        '"Musyawarah" berfokus pada [+pembahasan/negosiasi keputusan], sehingga tidak memiliki asosiasi leksikal langsung dengan "kenduri".',
      ],
      analisisDistraktor: {
        A: 'Berasosiasi erat. "Selamatan" merupakan padanan kultural langsung dari kenduri/doa syukur.',
        B: 'Berasosiasi erat. Definisi inti kenduri dalam KBBI diawali frasa "perjamuan makan".',
        C: 'Berasosiasi erat. Tujuan utama kenduri sering kali adalah ungkapan syukuran.',
        D: 'Berasosiasi erat. Kenduri merupakan salah satu bentuk perayaan peristiwa penting masyarakat.',
        E: 'TEPAT (tidak berasosiasi langsung). Musyawarah adalah forum perundingan untuk mufakat, bukan jamuan peringatan.',
      },
      konsepDiuji:
        'Analisis komponen semantik dan pembedaan medan makna (asosiasi leksikal vs kedekatan situasi kultural).',
      kesimpulan:
        'Kata yang tidak berasosiasi langsung dengan "kenduri" adalah "musyawarah".',
    },
    quick: {
      kataKunci: 'Pisahkan "arti kata" dari "kegiatan yang kebetulan sering diadakan di hari yang sama".',
      polaPenalaran:
        '4 opsi adalah rumpun "pesta/makan/syukur"; 1 opsi adalah rumpun "rapat/debat keputusan".',
      eliminasiCepat:
        'selamatan ≈ syukuran ≈ perjamuan ≈ perayaan. Musyawarah? Beda topik!',
      trikMenjawab:
        'Kelompokkan 4 opsi yang bisa saling menggantikan dalam definisi kamus; yang terisolasi adalah jawabannya.',
    },
  },
  {
    number: 12,
    groupId: 'group-3',
    type: 'pilihan-ganda',
    competency: 'Pola Kalimat Dasar (Sintaksis)',
    difficultyLabel: 'Sangat Sulit',
    irt: { a: 1.7, b: 1.45 },
    prompt:
      'Kalimat pada bacaan tersebut yang memiliki pola kalimat dasar yang sama dengan kalimat contoh di bawah ini terdapat pada ....',
    referenceQuote: 'Pola pengawetan dan pengeringan diterapkan secara bertahap.',
    options: [
      { key: 'A', text: 'kalimat (2)' },
      { key: 'B', text: 'kalimat (4)' },
      { key: 'C', text: 'kalimat (5)' },
      { key: 'D', text: 'kalimat (8)' },
      { key: 'E', text: 'kalimat (12)' },
    ],
    correctKey: 'E',
    formal: {
      jawabanBenar: 'E — kalimat (12)',
      alasanBenar:
        'Kalimat contoh memiliki pola S (Pola pengawetan dan pengeringan) – P pasif (diterapkan) – K cara (secara bertahap). Hanya kalimat (12) yang memiliki susunan inti identik: S (Tradisi penyajian tersebut) – P pasif (diwariskan) – K cara (secara turun-temurun).',
      analisisStimulus:
        'Siswa harus membedakan struktur inti verba pasif murni (S–P–K) dari kalimat aktif berobjek maupun kalimat pasif yang masih membawa pelengkap bersyarat "sebagai ...".',
      prosesPenalaran: [
        'Bedah kalimat contoh: [Pola pengawetan dan pengeringan]S + [diterapkan]P(pasif) + [secara bertahap]K(cara).',
        'Pola dasar target: S – P (pasif) – K (cara), tanpa Objek dan tanpa Pelengkap.',
        'Uji kalimat (2), (4), (5), (8), dan (12) satu per satu dengan menguji perluasan frasa dan kategori predikatnya.',
      ],
      analisisDistraktor: {
        A: 'Salah. Kalimat (2): [Ketahanan rasa makanan ini]S + [menjadikan]P(aktif) + [nya]O + [bekal andalan]Pel + [dalam pelayaran...]K → S–P–O–Pel–K.',
        B: 'Salah (pengecoh paling halus!). Kalimat (4): [Hingga kini]K + [rendang]S + [diakui]P(pasif) + [secara luas]K + [sebagai mahakarya kuliner...]Pel → memiliki Pelengkap ("sebagai ...").',
        C: 'Salah. Kalimat (5): [Secara filosofis]K + [empat bahan utama rendang]S + [merepresentasikan]P(aktif) + [tatanan masyarakat...]O → S–P–O.',
        D: 'Salah. Kalimat (8): [Keseimbangan keempat unsur tersebut]S + [menegaskan]P(aktif) + [bahwa harmoni sosial...]O(klausa) → S–P–O.',
        E: 'TEPAT. Kalimat (12): [Tradisi penyajian tersebut]S + [diwariskan]P(pasif) + [secara turun-temurun]K(cara) → identik dengan S–P–K!',
      },
      konsepDiuji:
        'Analisis fungsi sintaksis (S–P–O–Pel–K), diatesis aktif-pasif, serta pembedaan keterangan cara vs pelengkap berpreposisi "sebagai".',
      kesimpulan:
        'Kalimat dengan pola dasar yang identik dengan kalimat contoh adalah kalimat (12).',
    },
    quick: {
      kataKunci: 'Cocokkan tiga ciri: Predikat berawalan di- + Keterangan "secara ..." + tanpa "sebagai".',
      polaPenalaran:
        'Contoh: [...] diterapkan secara [...]. Cari kalimat persis berkerangka: [...] di-... secara [...].',
      eliminasiCepat:
        'Coret semua kalimat berpredikat aktif meN- (2, 5, 8). Tersisa (4) dan (12). Kalimat (4) ada pelengkap "sebagai mahakarya kuliner" (coret!). Kunci E (12)!',
      trikMenjawab:
        'Cek imbuhan predikat dulu! Diatesis pasif (di-) memangkas 60% opsi hanya dalam 3 detik.',
    },
  },
];

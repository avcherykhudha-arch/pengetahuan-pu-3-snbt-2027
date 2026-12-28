import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Headphones,
  Info,
  Maximize2,
  Scale,
} from 'lucide-react';
import {
  APP_AUTHOR,
  APP_SHORT_TITLE,
  QUESTION_GROUPS,
  RECOMMENDED_MINUTES,
  TOTAL_QUESTIONS,
} from '../data/quizData';

interface InstructionsScreenProps {
  onBack: () => void;
  onStartQuiz: () => void;
}

export function InstructionsScreen({
  onBack,
  onStartQuiz,
}: InstructionsScreenProps) {
  return (
    <div className="flex min-h-screen flex-col bg-[#050914] text-slate-100">
      <header className="border-b border-slate-800/80 bg-[#070d1c]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <span className="truncate font-semibold tracking-tight text-slate-100">
            {APP_SHORT_TITLE}
          </span>
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:bg-slate-800 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Kembali ke Sampul
          </button>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center px-5 py-10 sm:px-8">
        <div className="mb-8">
          <p className="text-xs font-semibold tracking-wider text-cyan-300">
            Petunjuk Pengerjaan · {APP_AUTHOR}
          </p>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
            Siap Menguji Ketajaman Penalaranmu?
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-[15px]">
            Seluruh soal disusun mengikuti struktur pengelompokan stimulus
            referensi ({QUESTION_GROUPS.length} kelompok, {TOTAL_QUESTIONS} soal
            pilihan ganda A–E) dengan tingkat penalaran HOTS setara SNBT 2027.
          </p>
        </div>

        {/* 4 concise feature cards */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-slate-800 bg-[#0b1224] p-5">
            <BookOpen className="h-5 w-5 text-cyan-400" aria-hidden="true" />
            <h2 className="mt-3 text-sm font-bold text-slate-50">
              Stimulus Bersama Tetap Terlihat
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
              Setiap teks bacaan atau data bahasa buatan selalu berdampingan
              dengan seluruh soal yang bergantung padanya agar kamu nyaman
              memverifikasi informasi.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-[#0b1224] p-5">
            <Headphones className="h-5 w-5 text-blue-400" aria-hidden="true" />
            <h2 className="mt-3 text-sm font-bold text-slate-50">
              Narator Dwibahasa & Pembahasan Ganda
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
              Gunakan fitur Narator untuk mendengarkan stimulus, soal, maupun
              pembahasan. Setiap kelompok memiliki tombol{' '}
              <strong className="text-cyan-200">BUKA PEMBAHASAN</strong> berisi
              Pembahasan Formal dan Cara Cepat.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-[#0b1224] p-5">
            <Scale className="h-5 w-5 text-violet-400" aria-hidden="true" />
            <h2 className="mt-3 text-sm font-bold text-slate-50">
              Estimasi Skor Simulasi IRT 2PL (200–800)
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
              Penilaian menggunakan simulasi model Item Response Theory 2PL
              (parameter daya pembeda dan tingkat kesulitan) dengan estimasi
              kemampuan EAP.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-[#0b1224] p-5">
            <Maximize2 className="h-5 w-5 text-emerald-400" aria-hidden="true" />
            <h2 className="mt-3 text-sm font-bold text-slate-50">
              Progres Otomatis & Mode Layar Penuh
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
              Seluruh jawaban tersimpan otomatis di peramban. Kamu bebas
              mengubah jawaban, mengaktifkan layar penuh, atau mereset progres
              kapan saja.
            </p>
          </div>
        </div>

        {/* Group map table */}
        <section className="mt-8 overflow-hidden rounded-2xl border border-slate-800 bg-[#0b1224]">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 px-5 py-3.5">
            <h2 className="text-sm font-bold text-slate-100">
              Peta Kelompok Soal ({TOTAL_QUESTIONS} Soal)
            </h2>
            <span className="font-mono text-xs text-slate-400">
              Rekomendasi waktu: {RECOMMENDED_MINUTES} menit
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-800/80 bg-slate-900/50 text-xs text-slate-400">
                <tr>
                  <th className="px-5 py-2.5 font-medium">Kelompok</th>
                  <th className="px-5 py-2.5 font-medium">Jenis Stimulus</th>
                  <th className="px-5 py-2.5 font-medium">Judul Stimulus</th>
                  <th className="px-5 py-2.5 text-right font-medium">
                    Nomor Soal
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70">
                {QUESTION_GROUPS.map((g) => (
                  <tr key={g.id} className="hover:bg-slate-900/35">
                    <td className="px-5 py-3 font-medium text-cyan-300 whitespace-nowrap">
                      {g.stimulusLabel}
                    </td>
                    <td className="px-5 py-3 text-slate-300 whitespace-nowrap">
                      {g.stimulus.kind === 'wacana'
                        ? 'Wacana / Paragraf'
                        : 'Premis Bahasa Buatan'}
                    </td>
                    <td className="px-5 py-3 text-slate-100">
                      {g.stimulus.title}
                    </td>
                    <td className="px-5 py-3 text-right font-mono text-xs font-medium tabular-nums text-slate-300 whitespace-nowrap">
                      {g.rangeLabel}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Transparent IRT notice */}
        <div className="mt-6 flex items-start gap-3 rounded-xl border border-slate-700/80 bg-slate-900/50 px-4 py-3.5 text-xs leading-relaxed text-slate-300">
          <Info
            className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400"
            aria-hidden="true"
          />
          <p>
            <strong className="text-slate-100">Catatan Transparansi Skor:</strong>{' '}
            Skor 200–800 pada aplikasi ini dihitung menggunakan parameter
            simulasi IRT 2PL internal untuk kepentingan latihan dan diagnostik
            belajar, <strong className="text-slate-100">bukan</strong> skor resmi
            SNBT maupun hasil kalibrasi IRT resmi SNPMB.
          </p>
        </div>

        {/* Start button */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs text-slate-400">
            Baca stimulus dengan cermat sebelum menjatuhkan pilihan pada opsi
            pengecoh.
          </p>
          <button
            type="button"
            onClick={onStartQuiz}
            className="inline-flex min-h-[50px] items-center gap-2 whitespace-nowrap rounded-xl bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 px-7 py-3 text-sm font-bold text-slate-950 shadow-[0_0_24px_rgba(34,211,238,0.25)] transition-all hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
          >
            Mulai Mengerjakan Soal
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </main>
    </div>
  );
}

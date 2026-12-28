import {
  BookOpen,
  CheckCircle2,
  Clock,
  Info,
  MinusCircle,
  RotateCcw,
  Target,
  XCircle,
} from 'lucide-react';
import {
  APP_AUTHOR,
  APP_SHORT_TITLE,
  QUESTIONS,
} from '../data/quizData';
import type { IrtScoreResult, OptionKey } from '../types/quiz';
import { buildTestCharacteristicCurve } from '../utils/irt';
import { formatDuration } from '../utils/quizStats';

interface ResultsScreenProps {
  result: IrtScoreResult;
  answers: Record<number, OptionKey | undefined>;
  elapsedSeconds: number;
  onOpenExplanation: (questionNumber: number) => void;
  onBackToQuestions: () => void;
  onRequestReset: () => void;
}

export function ResultsScreen({
  result,
  answers,
  elapsedSeconds,
  onOpenExplanation,
  onBackToQuestions,
  onRequestReset,
}: ResultsScreenProps) {
  const tccPoints = buildTestCharacteristicCurve(QUESTIONS, 41);

  // SVG dimensions for TCC curve
  const width = 560;
  const height = 230;
  const padL = 44;
  const padR = 20;
  const padT = 20;
  const padB = 34;
  const innerW = width - padL - padR;
  const innerH = height - padT - padB;

  const mapX = (theta: number) => padL + ((theta + 3) / 6) * innerW;
  const mapY = (expected: number) =>
    padT + (1 - expected / QUESTIONS.length) * innerH;

  const linePath = tccPoints
    .map(
      (pt, i) =>
        `${i === 0 ? 'M' : 'L'} ${mapX(pt.theta).toFixed(1)} ${mapY(
          pt.expectedScore
        ).toFixed(1)}`
    )
    .join(' ');

  const userX = mapX(result.theta);
  const userY = mapY(result.correctCount);
  const areaPath = `${linePath} L ${mapX(3).toFixed(1)} ${(
    padT + innerH
  ).toFixed(1)} L ${mapX(-3).toFixed(1)} ${(padT + innerH).toFixed(1)} Z`;

  return (
    <div className="min-h-screen bg-[#050914] text-slate-100">
      <header className="border-b border-slate-800/80 bg-[#070d1c]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <div className="min-w-0">
            <p className="truncate text-sm font-bold text-slate-100">
              {APP_SHORT_TITLE}
            </p>
            <p className="text-[11px] text-cyan-300">
              Laporan Hasil Simulasi · {APP_AUTHOR}
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-2.5">
            <button
              type="button"
              onClick={onBackToQuestions}
              className="rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-cyan-400/60 hover:text-cyan-100"
            >
              Kembali ke Soal
            </button>
            <button
              type="button"
              onClick={onRequestReset}
              className="inline-flex items-center gap-1.5 rounded-xl border border-rose-500/40 bg-rose-500/10 px-3.5 py-2 text-xs font-semibold text-rose-200 transition-colors hover:bg-rose-500/20"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              RESET PROGRES
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-8 px-5 py-8 sm:px-8">
        {/* Hero Score Card */}
        <section className="rounded-2xl border border-slate-700/80 bg-gradient-to-br from-[#0c1630] via-[#0b1224] to-[#111530] p-6 shadow-xl sm:p-8">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-wider text-cyan-300">
                Estimasi Skor Simulasi IRT 2PL
              </p>
              <div className="mt-2 flex items-baseline gap-3">
                <span className="font-mono text-6xl font-bold tabular-nums tracking-tight text-white sm:text-7xl">
                  {result.scaledScore}
                </span>
                <span className="font-mono text-sm text-slate-400">/ 800</span>
              </div>
              <p className="mt-2 text-base font-semibold text-cyan-200">
                {result.tierLabel}
              </p>

              <div className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-slate-800">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 transition-all duration-500"
                  style={{
                    width: `${Math.min(
                      100,
                      Math.max(4, ((result.scaledScore - 200) / 600) * 100)
                    )}%`,
                  }}
                />
              </div>
              <div className="mt-1.5 flex justify-between font-mono text-[11px] tabular-nums text-slate-400">
                <span>200</span>
                <span>θ = {result.theta.toFixed(2)} (SE {result.standardError.toFixed(2)})</span>
                <span>800</span>
              </div>
            </div>

            <div className="space-y-4 lg:col-span-7">
              <p className="text-[15px] leading-relaxed text-slate-200">
                {result.interpretation}
              </p>
              <p className="rounded-xl border border-cyan-500/25 bg-cyan-500/8 px-4 py-3 text-sm font-medium leading-relaxed text-cyan-100">
                “{result.motivationMessage}”
              </p>
              <div className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-400">
                <Info
                  className="mt-0.5 h-4 w-4 shrink-0 text-slate-400"
                  aria-hidden="true"
                />
                <span>
                  Skor ini merupakan estimasi simulasi latihan menggunakan
                  parameter model 2PL internal (metode EAP) dan{' '}
                  <strong className="text-slate-200">bukan</strong> skor resmi
                  SNBT atau hasil kalibrasi SNPMB.
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Summary KPI Strip */}
        <section
          aria-label="Ringkasan pengerjaan"
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5"
        >
          <div className="rounded-xl border border-slate-800 bg-[#0b1224] p-4">
            <div className="flex items-center gap-2 text-xs text-emerald-300">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              Jawaban Benar
            </div>
            <p className="mt-2 font-mono text-2xl font-bold tabular-nums text-white">
              {result.correctCount}
            </p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-[#0b1224] p-4">
            <div className="flex items-center gap-2 text-xs text-rose-300">
              <XCircle className="h-4 w-4" aria-hidden="true" />
              Jawaban Salah
            </div>
            <p className="mt-2 font-mono text-2xl font-bold tabular-nums text-white">
              {result.wrongCount}
            </p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-[#0b1224] p-4">
            <div className="flex items-center gap-2 text-xs text-slate-300">
              <MinusCircle className="h-4 w-4" aria-hidden="true" />
              Tidak Dijawab
            </div>
            <p className="mt-2 font-mono text-2xl font-bold tabular-nums text-white">
              {result.unansweredCount}
            </p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-[#0b1224] p-4">
            <div className="flex items-center gap-2 text-xs text-cyan-300">
              <Target className="h-4 w-4" aria-hidden="true" />
              Persentase Akurasi
            </div>
            <p className="mt-2 font-mono text-2xl font-bold tabular-nums text-white">
              {result.accuracyPercent}%
            </p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-[#0b1224] p-4">
            <div className="flex items-center gap-2 text-xs text-violet-300">
              <Clock className="h-4 w-4" aria-hidden="true" />
              Durasi Sesi
            </div>
            <p className="mt-2 font-mono text-2xl font-bold tabular-nums text-white">
              {formatDuration(elapsedSeconds)}
            </p>
          </div>
        </section>

        {/* Visualization Row: TCC Curve + Competency Breakdown */}
        <section className="grid gap-6 lg:grid-cols-12">
          <div className="rounded-2xl border border-slate-800 bg-[#0b1224] p-5 lg:col-span-6">
            <h2 className="text-base font-bold text-slate-50">
              Kurva Karakteristik Tes (IRT 2PL Simulasi)
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              Posisi kemampuanmu (θ = {result.theta.toFixed(2)}) dibandingkan
              perkiraan jumlah benar berdasarkan parameter kesulitan soal.
            </p>

            <div className="mt-4 overflow-x-auto">
              <svg
                viewBox={`0 0 ${width} ${height}`}
                className="h-auto w-full min-w-[340px]"
                role="img"
                aria-label={`Kurva Karakteristik Tes dengan estimasi kemampuan theta ${result.theta.toFixed(
                  2
                )} dan jawaban benar ${result.correctCount} dari 20`}
              >
                <defs>
                  <linearGradient id="tccFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.0" />
                  </linearGradient>
                </defs>

                {/* Horizontal grid */}
                {[0, 5, 10, 15, 20].map((val) => {
                  const y = mapY(val);
                  return (
                    <g key={val}>
                      <line
                        x1={padL}
                        y1={y}
                        x2={width - padR}
                        y2={y}
                        stroke="#1e293b"
                        strokeWidth="1"
                      />
                      <text
                        x={padL - 8}
                        y={y + 4}
                        textAnchor="end"
                        fill="#94a3b8"
                        fontSize="10"
                        fontFamily="JetBrains Mono, monospace"
                      >
                        {val}
                      </text>
                    </g>
                  );
                })}

                {/* X-axis ticks */}
                {[-3, -2, -1, 0, 1, 2, 3].map((th) => {
                  const x = mapX(th);
                  return (
                    <text
                      key={th}
                      x={x}
                      y={height - 10}
                      textAnchor="middle"
                      fill="#94a3b8"
                      fontSize="10"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {th > 0 ? `+${th}` : th}
                    </text>
                  );
                })}

                <path d={areaPath} fill="url(#tccFill)" />
                <path
                  d={linePath}
                  fill="none"
                  stroke="#22d3ee"
                  strokeWidth="2.5"
                />

                {/* Reference line to user position */}
                <line
                  x1={userX}
                  y1={padT + innerH}
                  x2={userX}
                  y2={userY}
                  stroke="#a78bfa"
                  strokeDasharray="4 4"
                  strokeWidth="1.5"
                />
                <circle
                  cx={userX}
                  cy={userY}
                  r="6"
                  fill="#a78bfa"
                  stroke="#050914"
                  strokeWidth="2"
                />
                <text
                  x={Math.min(Math.max(userX, padL + 48), width - padR - 52)}
                  y={Math.max(userY - 16, padT + 12)}
                  textAnchor="middle"
                  fill="#f3e8ff"
                  stroke="#0b1224"
                  strokeWidth="4"
                  paintOrder="stroke"
                  fontSize="10"
                  fontFamily="JetBrains Mono, monospace"
                  fontWeight="600"
                >
                  θ={result.theta.toFixed(2)} ({result.correctCount}/20)
                </text>
              </svg>
            </div>
          </div>

          {/* Recommendations */}
          <div className="rounded-2xl border border-slate-800 bg-[#0b1224] p-5 lg:col-span-6">
            <h2 className="text-base font-bold text-slate-50">
              Rekomendasi Peningkatan Kompetensi
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              Disusun otomatis dari pola jawaban dan kompetensi yang paling
              perlu diperkuat.
            </p>
            <ul className="mt-4 space-y-3">
              {result.recommendations.map((rec, idx) => (
                <li
                  key={idx}
                  className="rounded-xl border border-slate-800 bg-[#080e1d] px-4 py-3 text-sm leading-relaxed text-slate-200"
                >
                  {rec}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Competency mastery bars */}
        <section className="rounded-2xl border border-slate-800 bg-[#0b1224] p-5">
          <h2 className="text-base font-bold text-slate-50">
            Analisis Penguasaan per Kompetensi
          </h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {result.competencyBreakdown.map((item) => (
              <div
                key={item.competency}
                className="rounded-xl border border-slate-800/80 bg-[#080e1d] p-3.5"
              >
                <div className="flex items-start justify-between gap-2 text-xs">
                  <span className="font-medium text-slate-200">
                    {item.competency}
                  </span>
                  <span className="shrink-0 font-mono tabular-nums text-cyan-300">
                    {item.correct}/{item.total}
                  </span>
                </div>
                <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-slate-800">
                  <div
                    className={`h-full rounded-full ${
                      item.accuracy === 100
                        ? 'bg-emerald-400'
                        : item.accuracy >= 50
                          ? 'bg-cyan-400'
                          : 'bg-rose-400'
                    }`}
                    style={{ width: `${item.accuracy}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Review all 20 questions */}
        <section className="rounded-2xl border border-slate-800 bg-[#0b1224] p-5">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-bold text-slate-50">
                Tinjauan Jawaban & Pembahasan (Soal 1–20)
              </h2>
              <p className="mt-0.5 text-xs text-slate-400">
                Klik salah satu nomor soal untuk membuka pembahasan formal dan
                cara cepatnya.
              </p>
            </div>
          </div>

          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {QUESTIONS.map((q) => {
              const userChoice = answers[q.number];
              const isCorrect = userChoice === q.correctKey;
              return (
                <button
                  key={q.number}
                  type="button"
                  onClick={() => onOpenExplanation(q.number)}
                  className="flex flex-col items-start rounded-xl border border-slate-800 bg-[#080e1d] p-3.5 text-left transition-colors hover:border-cyan-400/60 hover:bg-slate-900"
                >
                  <div className="flex w-full items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold text-slate-100">
                      Soal {q.number}
                    </span>
                    <span
                      className={`text-[11px] font-semibold ${
                        !userChoice
                          ? 'text-slate-400'
                          : isCorrect
                            ? 'text-emerald-300'
                            : 'text-rose-300'
                      }`}
                    >
                      {!userChoice
                        ? 'Kosong'
                        : isCorrect
                          ? 'Benar'
                          : 'Salah'}
                    </span>
                  </div>
                  <p className="mt-1 line-clamp-1 text-xs text-slate-400">
                    {q.competency}
                  </p>
                  <div className="mt-2.5 flex w-full items-center justify-between text-[11px]">
                    <span className="font-mono text-slate-300">
                      Kamu: {userChoice ?? '-'} · Kunci: {q.correctKey}
                    </span>
                    <span className="inline-flex items-center gap-1 font-medium text-cyan-300">
                      <BookOpen className="h-3 w-3" aria-hidden="true" />
                      Bahas
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}

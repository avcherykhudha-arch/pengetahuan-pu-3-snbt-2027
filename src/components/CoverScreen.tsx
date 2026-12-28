import { ArrowRight, Maximize2, Minimize2, RotateCcw } from 'lucide-react';
import {
  APP_AUTHOR,
  APP_SUBTITLE,
  QUESTION_GROUPS,
  RECOMMENDED_MINUTES,
  TOTAL_QUESTIONS,
} from '../data/quizData';

interface CoverScreenProps {
  hasSavedProgress: boolean;
  answeredCount: number;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
  onStart: () => void;
  onResume: () => void;
  onRequestReset: () => void;
}

export function CoverScreen({
  hasSavedProgress,
  answeredCount,
  isFullscreen,
  onToggleFullscreen,
  onStart,
  onResume,
  onRequestReset,
}: CoverScreenProps) {
  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-[#050914] text-slate-100">
      {/* Subtle futuristic academic ambient backdrop */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div className="ambient-orb absolute -top-28 -left-24 h-96 w-96 rounded-full bg-blue-600/18 blur-3xl" />
        <div className="ambient-orb absolute top-1/3 -right-24 h-[28rem] w-[28rem] rounded-full bg-violet-600/16 blur-3xl [animation-delay:-3s]" />
        <div className="ambient-orb absolute -bottom-32 left-1/3 h-80 w-80 rounded-full bg-cyan-500/12 blur-3xl [animation-delay:-6s]" />
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #38bdf8 1px, transparent 1px), linear-gradient(to bottom, #38bdf8 1px, transparent 1px)',
            backgroundSize: '64px 64px',
          }}
        />
      </div>

      {/* Minimal top utility bar */}
      <header className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-5 py-5 sm:px-8">
        <span className="whitespace-nowrap font-mono text-xs font-semibold tracking-wider text-cyan-300">
          {APP_AUTHOR}
        </span>

        <button
          type="button"
          onClick={onToggleFullscreen}
          aria-label={isFullscreen ? 'Keluar layar penuh' : 'Masuk layar penuh'}
          className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border border-slate-700/80 bg-slate-900/70 px-3.5 py-2 text-xs font-medium text-slate-200 backdrop-blur-sm transition-colors hover:border-cyan-400/60 hover:text-cyan-200"
        >
          {isFullscreen ? (
            <>
              <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
              Keluar Layar Penuh
            </>
          ) : (
            <>
              <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
              Layar Penuh
            </>
          )}
        </button>
      </header>

      {/* Main Hero */}
      <main className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 items-center px-5 py-8 sm:px-8 lg:py-12">
        <div className="grid w-full items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Typography column */}
          <div className="lg:col-span-7">
            <p className="cover-enter text-xs font-semibold tracking-[0.18em] text-cyan-300 sm:text-sm">
              {APP_SUBTITLE}
            </p>

            <h1 className="cover-enter-delay-1 mt-4 text-[clamp(2rem,4.5vw,3.6rem)] font-extrabold leading-[1.08] tracking-tight text-slate-50 [text-wrap:balance]">
              PENGETAHUAN DAN PEMAHAMAN UMUM{' '}
              <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-violet-400 bg-clip-text text-transparent">
                GACOR MISTER JONAS 3
              </span>
            </h1>

            <p className="cover-enter-delay-1 mt-5 max-w-xl text-[15.5px] leading-relaxed text-slate-300 sm:text-base">
              Platform simulasi Try Out SNBT 2027 berbasis penalaran tingkat
              tinggi (HOTS) yang dilengkapi pembahasan formal dan cara cepat,
              narator otomatis dwibahasa, serta estimasi skor simulasi model IRT
              2PL rentang 200–800.
            </p>

            {/* Primary CTA + Resume */}
            <div className="cover-enter-delay-2 mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onStart}
                className="inline-flex min-h-[52px] items-center gap-2.5 whitespace-nowrap rounded-xl bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 px-7 py-3.5 text-sm font-bold tracking-wide text-slate-950 shadow-[0_0_28px_rgba(34,211,238,0.28)] transition-all duration-150 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
              >
                MULAI LATIHAN
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              {hasSavedProgress && (
                <>
                  <button
                    type="button"
                    onClick={onResume}
                    className="inline-flex min-h-[52px] items-center gap-2 whitespace-nowrap rounded-xl border border-cyan-400/50 bg-cyan-500/10 px-5 py-3.5 text-sm font-semibold text-cyan-100 transition-colors hover:bg-cyan-500/20"
                  >
                    Lanjutkan Progres ({answeredCount}/{TOTAL_QUESTIONS})
                  </button>
                  <button
                    type="button"
                    onClick={onRequestReset}
                    className="inline-flex min-h-[52px] items-center gap-1.5 whitespace-nowrap rounded-xl border border-slate-700 bg-slate-900/70 px-4 py-3.5 text-xs font-semibold text-slate-300 transition-colors hover:border-rose-400/60 hover:text-rose-200"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    RESET PROGRES
                  </button>
                </>
              )}
            </div>

            {/* Clean unboxed spec metadata strip */}
            <div className="cover-enter-delay-2 mt-9 flex flex-wrap items-center gap-x-3.5 gap-y-2 border-t border-slate-800/80 pt-5 text-xs text-slate-400 sm:text-[13px]">
              <span className="whitespace-nowrap">
                <strong className="font-mono font-semibold tabular-nums text-slate-100">
                  {TOTAL_QUESTIONS}
                </strong>{' '}
                soal HOTS
              </span>
              <span aria-hidden="true" className="text-slate-700">
                ·
              </span>
              <span className="whitespace-nowrap">
                <strong className="font-mono font-semibold tabular-nums text-slate-100">
                  {QUESTION_GROUPS.length}
                </strong>{' '}
                kelompok stimulus
              </span>
              <span aria-hidden="true" className="text-slate-700">
                ·
              </span>
              <span className="whitespace-nowrap">
                <strong className="font-mono font-semibold tabular-nums text-slate-100">
                  {RECOMMENDED_MINUTES}
                </strong>{' '}
                menit rekomendasi
              </span>
              <span aria-hidden="true" className="text-slate-700">
                ·
              </span>
              <span className="whitespace-nowrap">
                Simulasi IRT{' '}
                <strong className="font-mono font-semibold tabular-nums text-cyan-300">
                  200–800
                </strong>
              </span>
            </div>
          </div>

          {/* Knowledge Network & Academic Reasoning SVG Visual */}
          <div className="cover-enter-delay-1 hidden lg:col-span-5 lg:flex lg:justify-end">
            <div className="relative w-full max-w-[440px] rounded-2xl border border-slate-800/90 bg-[#080f21]/85 p-5 shadow-2xl shadow-cyan-950/20 backdrop-blur-md">
              <svg
                viewBox="0 0 400 340"
                className="h-auto w-full"
                role="img"
                aria-label="Ilustrasi jaringan pengetahuan, buku terbuka, dan simpul penalaran SNBT 2027"
              >
                <defs>
                  <linearGradient id="netLine" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.85" />
                    <stop offset="50%" stopColor="#3b82f6" stopOpacity="0.7" />
                    <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.85" />
                  </linearGradient>
                  <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.32" />
                    <stop offset="60%" stopColor="#6366f1" stopOpacity="0.1" />
                    <stop offset="100%" stopColor="#050914" stopOpacity="0" />
                  </radialGradient>
                </defs>

                {/* Central glow */}
                <circle cx="200" cy="170" r="140" fill="url(#coreGlow)" />

                {/* Orbit rings */}
                <circle
                  cx="200"
                  cy="170"
                  r="116"
                  fill="none"
                  stroke="#1e293b"
                  strokeWidth="1"
                  strokeDasharray="4 6"
                />
                <circle
                  cx="200"
                  cy="170"
                  r="76"
                  fill="none"
                  stroke="#334155"
                  strokeWidth="1"
                />

                {/* Network edges */}
                <g stroke="url(#netLine)" strokeWidth="1.5" opacity="0.75">
                  <line x1="200" y1="170" x2="88" y2="92" />
                  <line x1="200" y1="170" x2="314" y2="86" />
                  <line x1="200" y1="170" x2="332" y2="196" />
                  <line x1="200" y1="170" x2="268" y2="274" />
                  <line x1="200" y1="170" x2="112" y2="266" />
                  <line x1="200" y1="170" x2="64" y2="180" />
                  <line x1="88" y1="92" x2="314" y2="86" strokeOpacity="0.35" />
                  <line x1="314" y1="86" x2="332" y2="196" strokeOpacity="0.35" />
                  <line x1="332" y1="196" x2="268" y2="274" strokeOpacity="0.35" />
                  <line x1="268" y1="274" x2="112" y2="266" strokeOpacity="0.35" />
                  <line x1="112" y1="266" x2="64" y2="180" strokeOpacity="0.35" />
                  <line x1="64" y1="180" x2="88" y2="92" strokeOpacity="0.35" />
                </g>

                {/* Open Book + Logic Glyph at Center */}
                <g transform="translate(154, 134)">
                  <rect
                    x="-6"
                    y="-8"
                    width="104"
                    height="86"
                    rx="18"
                    fill="#0b152d"
                    stroke="#22d3ee"
                    strokeOpacity="0.55"
                    strokeWidth="1.5"
                  />
                  {/* Left page */}
                  <path
                    d="M46 18 C34 14, 22 14, 12 18 L12 58 C22 54, 34 54, 46 58 Z"
                    fill="none"
                    stroke="#e0f2fe"
                    strokeWidth="2.2"
                    strokeLinejoin="round"
                  />
                  {/* Right page */}
                  <path
                    d="M46 18 C58 14, 70 14, 80 18 L80 58 C70 54, 58 54, 46 58 Z"
                    fill="none"
                    stroke="#c4b5fd"
                    strokeWidth="2.2"
                    strokeLinejoin="round"
                  />
                  <line x1="20" y1="29" x2="38" y2="27" stroke="#38bdf8" strokeWidth="1.6" strokeLinecap="round" />
                  <line x1="20" y1="38" x2="38" y2="36" stroke="#38bdf8" strokeWidth="1.6" strokeLinecap="round" />
                  <line x1="20" y1="47" x2="33" y2="45" stroke="#38bdf8" strokeWidth="1.6" strokeLinecap="round" />
                  <line x1="54" y1="27" x2="72" y2="29" stroke="#a78bfa" strokeWidth="1.6" strokeLinecap="round" />
                  <line x1="54" y1="36" x2="72" y2="38" stroke="#a78bfa" strokeWidth="1.6" strokeLinecap="round" />
                  <line x1="54" y1="45" x2="67" y2="47" stroke="#a78bfa" strokeWidth="1.6" strokeLinecap="round" />
                </g>

                {/* Outer competency nodes */}
                {[
                  { x: 88, y: 92, label: 'Teks 1', color: '#22d3ee' },
                  { x: 314, y: 86, label: 'Teks 2', color: '#60a5fa' },
                  { x: 332, y: 196, label: 'Teks 3', color: '#818cf8' },
                  { x: 268, y: 274, label: 'Teks 4', color: '#a78bfa' },
                  { x: 112, y: 266, label: 'Teks 5', color: '#e879f9' },
                  { x: 64, y: 180, label: 'Logika', color: '#38bdf8' },
                ].map((node) => (
                  <g key={node.label}>
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r="20"
                      fill="#0b152d"
                      stroke={node.color}
                      strokeWidth="1.5"
                    />
                    <text
                      x={node.x}
                      y={node.y + 3.5}
                      textAnchor="middle"
                      fill="#e2e8f0"
                      fontSize="9.5"
                      fontFamily="JetBrains Mono, monospace"
                      fontWeight="600"
                    >
                      {node.label}
                    </text>
                  </g>
                ))}
              </svg>

              <div className="mt-3 flex items-center justify-between border-t border-slate-800/80 pt-3 text-xs text-slate-400">
                <span>Model Penalaran SNBT 2027</span>
                <span className="font-mono font-medium text-cyan-300">
                  IRT 2PL Simulasi
                </span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

import { useEffect, useState } from 'react';
import {
  BookCheck,
  CheckCircle2,
  X,
  XCircle,
  Zap,
} from 'lucide-react';
import type { OptionKey, QuestionItem } from '../types/quiz';
import type { NarratorStatus } from '../hooks/useNarrator';
import {
  buildFormalNarration,
  buildQuickNarration,
} from '../utils/quizStats';
import { NarratorBar } from './NarratorBar';

interface ExplanationModalProps {
  open: boolean;
  title: string;
  questions: QuestionItem[];
  answers: Record<number, OptionKey | undefined>;
  initialQuestionNumber?: number;
  narratorStatus: NarratorStatus;
  narratorActiveId: string | null;
  narratorRate: number;
  narratorError: string | null;
  onNarratorPlay: (
    id: string,
    label: string,
    segments: ReturnType<typeof buildFormalNarration>
  ) => void;
  onNarratorPause: () => void;
  onNarratorResume: () => void;
  onNarratorStop: () => void;
  onNarratorRateChange: (rate: number) => void;
  onClose: () => void;
}

export function ExplanationModal({
  open,
  title,
  questions,
  answers,
  initialQuestionNumber,
  narratorStatus,
  narratorActiveId,
  narratorRate,
  narratorError,
  onNarratorPlay,
  onNarratorPause,
  onNarratorResume,
  onNarratorStop,
  onNarratorRateChange,
  onClose,
}: ExplanationModalProps) {
  const [selectedNum, setSelectedNum] = useState<number>(
    initialQuestionNumber ?? questions[0]?.number ?? 1
  );
  const [mode, setMode] = useState<'formal' | 'quick'>('formal');

  useEffect(() => {
    if (open) {
      const target =
        initialQuestionNumber &&
        questions.some((q) => q.number === initialQuestionNumber)
          ? initialQuestionNumber
          : questions[0]?.number ?? 1;
      setSelectedNum(target);
      setMode('formal');
    }
  }, [open, initialQuestionNumber, questions]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onNarratorStop();
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose, onNarratorStop]);

  if (!open || questions.length === 0) return null;

  const activeQuestion =
    questions.find((q) => q.number === selectedNum) ?? questions[0];
  const userChoice = answers[activeQuestion.number];
  const isCorrect = userChoice === activeQuestion.correctKey;

  const narratorTargetId = `explain-${activeQuestion.number}-${mode}`;
  const narratorLabel =
    mode === 'formal'
      ? `Pembahasan Formal Soal ${activeQuestion.number}`
      : `Cara Cepat Soal ${activeQuestion.number}`;

  const handlePlay = () => {
    const segments =
      mode === 'formal'
        ? buildFormalNarration(activeQuestion)
        : buildQuickNarration(activeQuestion);
    onNarratorPlay(narratorTargetId, narratorLabel, segments);
  };

  const handleClose = () => {
    onNarratorStop();
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-3 backdrop-blur-sm sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="explanation-modal-title"
      onClick={handleClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-slate-700/80 bg-[#0b1224] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-800 bg-[#080e1d] px-5 py-4 sm:px-6">
          <div>
            <p className="text-xs font-medium text-cyan-300">{title}</p>
            <h2
              id="explanation-modal-title"
              className="mt-0.5 text-lg font-bold text-slate-50 sm:text-xl"
            >
              Pembahasan Soal Nomor {activeQuestion.number}
            </h2>
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Tutup panel pembahasan"
            className="rounded-lg border border-slate-700 bg-slate-900 p-2 text-slate-300 transition-colors hover:border-slate-500 hover:text-white focus-visible:outline-2 focus-visible:outline-cyan-400"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Question selector strip + Formal/Quick segmented switch */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 bg-slate-900/50 px-5 py-3 sm:px-6">
          {questions.length > 1 ? (
            <div
              className="flex flex-wrap items-center gap-1.5"
              role="tablist"
              aria-label="Pilih nomor soal"
            >
              {questions.map((q) => {
                const chosen = answers[q.number];
                const ok = chosen === q.correctKey;
                const active = q.number === activeQuestion.number;
                return (
                  <button
                    key={q.number}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      onNarratorStop();
                      setSelectedNum(q.number);
                    }}
                    className={`rounded-lg border px-3 py-1.5 font-mono text-xs font-semibold tabular-nums transition-colors ${
                      active
                        ? 'border-cyan-400 bg-cyan-500/20 text-cyan-100'
                        : chosen
                          ? ok
                            ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-200 hover:border-emerald-400'
                            : 'border-rose-500/40 bg-rose-500/10 text-rose-200 hover:border-rose-400'
                          : 'border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-500'
                    }`}
                  >
                    No. {q.number}
                  </button>
                );
              })}
            </div>
          ) : (
            <span className="text-xs font-medium text-slate-400">
              {activeQuestion.competency}
            </span>
          )}

          <div
            className="flex items-center rounded-xl border border-slate-700/80 bg-slate-950/70 p-1"
            role="tablist"
            aria-label="Model pembahasan"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'formal'}
              onClick={() => {
                onNarratorStop();
                setMode('formal');
              }}
              className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                mode === 'formal'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <BookCheck className="h-3.5 w-3.5" aria-hidden="true" />
              Pembahasan Formal
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'quick'}
              onClick={() => {
                onNarratorStop();
                setMode('quick');
              }}
              className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                mode === 'quick'
                  ? 'bg-violet-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Zap className="h-3.5 w-3.5" aria-hidden="true" />
              Cara Cepat
            </button>
          </div>
        </div>

        {/* Scrollable explanation body */}
        <div className="flex-1 space-y-5 overflow-y-auto px-5 py-5 sm:px-6">
          {/* Status summary + key answer */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-700/80 bg-[#081022] px-4 py-3.5">
            <div>
              <p className="text-[11px] font-medium text-slate-400">
                Kunci Jawaban
              </p>
              <p className="mt-0.5 text-base font-bold text-cyan-200">
                {activeQuestion.formal.jawabanBenar}
              </p>
            </div>

            <div className="flex items-center gap-2 text-sm font-semibold">
              {!userChoice ? (
                <span className="text-slate-400">Belum dijawab</span>
              ) : isCorrect ? (
                <span className="inline-flex items-center gap-1.5 text-emerald-300">
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  Jawabanmu Benar ({userChoice})
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-rose-300">
                  <XCircle className="h-4 w-4" aria-hidden="true" />
                  Jawabanmu Kurang Tepat ({userChoice})
                </span>
              )}
            </div>
          </div>

          {/* Dedicated Narrator controls for active explanation */}
          <NarratorBar
            compact
            status={narratorStatus}
            activeId={narratorActiveId}
            targetId={narratorTargetId}
            label={narratorLabel}
            rate={narratorRate}
            errorMessage={
              narratorActiveId === narratorTargetId ? narratorError : null
            }
            onPlay={handlePlay}
            onPause={onNarratorPause}
            onResume={onNarratorResume}
            onStop={onNarratorStop}
            onReplay={handlePlay}
            onRateChange={onNarratorRateChange}
          />

          {mode === 'formal' ? (
            <div className="space-y-5 text-[15px] leading-relaxed text-slate-200">
              <section>
                <h3 className="text-xs font-semibold text-cyan-300">
                  1. Alasan Mengapa Jawaban Benar
                </h3>
                <p className="mt-1.5">{activeQuestion.formal.alasanBenar}</p>
              </section>

              <section className="border-t border-slate-800/80 pt-4">
                <h3 className="text-xs font-semibold text-cyan-300">
                  2. Analisis Informasi dalam Stimulus
                </h3>
                <p className="mt-1.5">
                  {activeQuestion.formal.analisisStimulus}
                </p>
              </section>

              <section className="border-t border-slate-800/80 pt-4">
                <h3 className="text-xs font-semibold text-cyan-300">
                  3. Proses Penalaran Sistematis
                </h3>
                <ol className="mt-2 list-decimal space-y-1.5 pl-5 text-slate-200">
                  {activeQuestion.formal.prosesPenalaran.map((step, i) => (
                    <li key={i}>{step}</li>
                  ))}
                </ol>
              </section>

              <section className="border-t border-slate-800/80 pt-4">
                <h3 className="text-xs font-semibold text-cyan-300">
                  4. Analisis Setiap Pilihan Jawaban (Distraktor)
                </h3>
                <div className="mt-2.5 divide-y divide-slate-800/80 rounded-xl border border-slate-800 bg-[#080e1d]">
                  {activeQuestion.options.map((opt) => {
                    const isKey = opt.key === activeQuestion.correctKey;
                    return (
                      <div
                        key={opt.key}
                        className={`flex items-start gap-3 px-4 py-3 text-sm ${
                          isKey ? 'bg-cyan-500/8' : ''
                        }`}
                      >
                        <span
                          className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md font-mono text-xs font-bold ${
                            isKey
                              ? 'bg-cyan-400 text-slate-950'
                              : 'bg-slate-800 text-slate-300'
                          }`}
                        >
                          {opt.key}
                        </span>
                        <p className="leading-relaxed text-slate-200">
                          {activeQuestion.formal.analisisDistraktor[opt.key]}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </section>

              <section className="grid gap-4 border-t border-slate-800/80 pt-4 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-4">
                  <h3 className="text-xs font-semibold text-violet-300">
                    5. Konsep / Prinsip yang Diuji
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
                    {activeQuestion.formal.konsepDiuji}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-4">
                  <h3 className="text-xs font-semibold text-emerald-300">
                    6. Kesimpulan Akhir
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
                    {activeQuestion.formal.kesimpulan}
                  </p>
                </div>
              </section>
            </div>
          ) : (
            <div className="space-y-4 text-[15px] leading-relaxed text-slate-200">
              <div className="rounded-xl border border-violet-500/30 bg-violet-500/8 p-4">
                <h3 className="text-xs font-semibold text-violet-300">
                  Kata Kunci Utama
                </h3>
                <p className="mt-1.5 text-base font-medium text-slate-50">
                  {activeQuestion.quick.kataKunci}
                </p>
              </div>

              <div className="rounded-xl border border-slate-800 bg-[#080e1d] p-4">
                <h3 className="text-xs font-semibold text-cyan-300">
                  Pola Penalaran Cepat
                </h3>
                <p className="mt-1.5">{activeQuestion.quick.polaPenalaran}</p>
              </div>

              <div className="rounded-xl border border-slate-800 bg-[#080e1d] p-4">
                <h3 className="text-xs font-semibold text-amber-300">
                  Langkah Eliminasi Distraktor
                </h3>
                <p className="mt-1.5">{activeQuestion.quick.eliminasiCepat}</p>
              </div>

              <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/8 p-4">
                <h3 className="text-xs font-semibold text-emerald-300">
                  Trik Menjawab Kilat
                </h3>
                <p className="mt-1.5">{activeQuestion.quick.trikMenjawab}</p>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end border-t border-slate-800 bg-[#080e1d] px-5 py-3.5 sm:px-6">
          <button
            type="button"
            onClick={handleClose}
            className="rounded-xl bg-slate-800 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-slate-700"
          >
            Tutup Pembahasan
          </button>
        </div>
      </div>
    </div>
  );
}

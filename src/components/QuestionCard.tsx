import { Check, Volume2 } from 'lucide-react';
import type { OptionKey, QuestionItem } from '../types/quiz';
import type { NarratorStatus } from '../hooks/useNarrator';
import { buildQuestionNarration } from '../utils/quizStats';
import { RichText } from './RichText';

interface QuestionCardProps {
  question: QuestionItem;
  selectedOption?: OptionKey;
  onSelect: (questionNumber: number, option: OptionKey) => void;
  narratorStatus: NarratorStatus;
  narratorActiveId: string | null;
  onNarratorPlay: (
    id: string,
    label: string,
    segments: ReturnType<typeof buildQuestionNarration>
  ) => void;
  onNarratorStop: () => void;
}

export function QuestionCard({
  question,
  selectedOption,
  onSelect,
  narratorStatus,
  narratorActiveId,
  onNarratorPlay,
  onNarratorStop,
}: QuestionCardProps) {
  const targetId = `question-${question.number}`;
  const isPlayingThis =
    narratorActiveId === targetId && narratorStatus === 'playing';
  const isAnswered = Boolean(selectedOption);

  const handleToggleNarrator = () => {
    if (isPlayingThis) {
      onNarratorStop();
    } else {
      onNarratorPlay(
        targetId,
        `Soal ${question.number}`,
        buildQuestionNarration(question)
      );
    }
  };

  return (
    <article
      id={`soal-${question.number}`}
      aria-label={`Soal nomor ${question.number}`}
      className={`question-wave-box ${
        isAnswered ? 'question-wave-box-answered' : ''
      }`}
    >
      <div className="question-wave-inner p-5 sm:p-6">
        {/* Top meta line — clean unboxed typography */}
        <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-3">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs">
            <span className="font-mono text-sm font-semibold tabular-nums text-cyan-300">
              Soal {question.number}
            </span>
            <span aria-hidden="true" className="text-slate-600">
              ·
            </span>
            <span className="font-medium text-slate-300">
              {question.competency}
            </span>
            <span aria-hidden="true" className="text-slate-600">
              ·
            </span>
            <span className="text-slate-400">
              Tingkat {question.difficultyLabel}
            </span>
          </div>

          <div className="flex items-center gap-3">
            {isAnswered && (
              <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-300">
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                Terjawab ({selectedOption})
              </span>
            )}
            <button
              type="button"
              onClick={handleToggleNarrator}
              disabled={narratorStatus === 'unsupported'}
              aria-label={
                isPlayingThis
                  ? `Hentikan narator soal ${question.number}`
                  : `Bacakan soal ${question.number}`
              }
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-cyan-400 disabled:opacity-40 ${
                isPlayingThis
                  ? 'border-cyan-400/70 bg-cyan-500/20 text-cyan-100'
                  : 'border-slate-700/80 bg-slate-900/90 text-slate-300 hover:border-cyan-400/50 hover:text-cyan-200'
              }`}
            >
              <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
              {isPlayingThis ? 'Hentikan' : 'Dengarkan'}
            </button>
          </div>
        </div>

        {/* Question prompt */}
        <p className="text-[15.5px] font-medium leading-[1.7] text-slate-50 sm:text-[16px]">
          <RichText text={question.prompt} />
        </p>

        {/* Optional quoted reference sentence (e.g. Question 12 syntax pattern) */}
        {question.referenceQuote && (
          <div className="mt-4 rounded-xl border border-slate-700/80 bg-[#070d1c] px-4 py-3">
            <p className="mb-1 text-[11px] font-medium text-cyan-300/90">
              Kalimat Contoh
            </p>
            <p className="font-serif text-[15.5px] italic text-slate-100">
              “{question.referenceQuote}”
            </p>
          </div>
        )}

        {/* Answer choices A–E */}
        <div
          className="mt-5 grid gap-2.5"
          role="radiogroup"
          aria-label={`Pilihan jawaban soal ${question.number}`}
        >
          {question.options.map((opt) => {
            const isSelected = selectedOption === opt.key;
            return (
              <button
                key={opt.key}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => onSelect(question.number, opt.key)}
                className={`group flex min-h-[48px] w-full items-start gap-3.5 rounded-xl border px-4 py-3 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-cyan-400 ${
                  isSelected
                    ? 'border-cyan-400/90 bg-cyan-500/14 text-white shadow-[0_0_0_1px_rgba(34,211,238,0.28)]'
                    : 'border-slate-700/70 bg-slate-900/55 text-slate-200 hover:border-blue-400/55 hover:bg-slate-800/75 hover:text-white'
                }`}
              >
                <span
                  className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-semibold transition-colors ${
                    isSelected
                      ? 'bg-cyan-400 text-slate-950'
                      : 'border border-slate-600/80 bg-slate-950/70 text-slate-300 group-hover:border-blue-400/70 group-hover:text-cyan-200'
                  }`}
                >
                  {opt.key}
                </span>
                <span className="pt-0.5 text-[15px] leading-relaxed">
                  {opt.text}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </article>
  );
}

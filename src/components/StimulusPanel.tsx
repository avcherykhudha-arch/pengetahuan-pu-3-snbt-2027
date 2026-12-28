import { useState } from 'react';
import { BookOpen, ChevronDown, ChevronUp, Languages } from 'lucide-react';
import type { QuestionGroup } from '../types/quiz';
import type { NarratorStatus } from '../hooks/useNarrator';
import { buildStimulusNarration } from '../utils/quizStats';
import { RichText } from './RichText';
import { NarratorBar } from './NarratorBar';

interface StimulusPanelProps {
  group: QuestionGroup;
  narratorStatus: NarratorStatus;
  narratorActiveId: string | null;
  narratorRate: number;
  narratorError: string | null;
  onNarratorPlay: (id: string, label: string, segments: ReturnType<typeof buildStimulusNarration>) => void;
  onNarratorPause: () => void;
  onNarratorResume: () => void;
  onNarratorStop: () => void;
  onNarratorRateChange: (rate: number) => void;
}

export function StimulusPanel({
  group,
  narratorStatus,
  narratorActiveId,
  narratorRate,
  narratorError,
  onNarratorPlay,
  onNarratorPause,
  onNarratorResume,
  onNarratorStop,
  onNarratorRateChange,
}: StimulusPanelProps) {
  const [collapsedOnMobile, setCollapsedOnMobile] = useState(false);
  const { stimulus } = group;
  const targetId = `stimulus-${group.id}`;

  const handlePlayStimulus = () => {
    onNarratorPlay(
      targetId,
      stimulus.label,
      buildStimulusNarration(group)
    );
  };

  return (
    <aside
      aria-label={`Stimulus ${stimulus.label}`}
      className="rounded-2xl border border-slate-700/70 bg-[#0c1428] p-5 shadow-lg shadow-slate-950/50 lg:sticky lg:top-[4.75rem] lg:max-h-[calc(100vh-6rem)] lg:overflow-y-auto"
    >
      <div className="mb-3 flex items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 text-xs font-medium text-cyan-300">
            {stimulus.kind === 'wacana' ? (
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Languages className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>{stimulus.label}</span>
            <span aria-hidden="true" className="text-slate-600">
              ·
            </span>
            <span className="text-slate-400">{group.rangeLabel}</span>
          </div>
          <h2 className="mt-1 text-lg font-bold leading-snug text-slate-50">
            {stimulus.title}
          </h2>
        </div>

        <button
          type="button"
          onClick={() => setCollapsedOnMobile((prev) => !prev)}
          aria-expanded={!collapsedOnMobile}
          aria-label={collapsedOnMobile ? 'Tampilkan stimulus' : 'Sembunyikan stimulus'}
          className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-xs font-medium text-slate-300 hover:border-slate-500 hover:text-white lg:hidden"
        >
          {collapsedOnMobile ? (
            <>
              Buka <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
            </>
          ) : (
            <>
              Tutup <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
            </>
          )}
        </button>
      </div>

      <div className={`${collapsedOnMobile ? 'hidden lg:block' : 'block'}`}>
        <p className="mb-4 text-xs leading-relaxed text-slate-400 italic">
          {stimulus.instruction}
        </p>

        <div className="mb-5">
          <NarratorBar
            compact
            status={narratorStatus}
            activeId={narratorActiveId}
            targetId={targetId}
            label={stimulus.label}
            rate={narratorRate}
            errorMessage={narratorActiveId === targetId ? narratorError : null}
            onPlay={handlePlayStimulus}
            onPause={onNarratorPause}
            onResume={onNarratorResume}
            onStop={onNarratorStop}
            onReplay={handlePlayStimulus}
            onRateChange={onNarratorRateChange}
          />
        </div>

        {stimulus.kind === 'wacana' ? (
          <div className="space-y-4 border-t border-slate-800/90 pt-4">
            {stimulus.paragraphs.map((paragraph) => (
              <p
                key={paragraph.index}
                className="font-serif text-[16px] leading-[1.85] text-slate-100/95 sm:text-[16.5px]"
              >
                {paragraph.sentences.map((sentence, sIdx) => (
                  <span key={sentence.number}>
                    <span className="sentence-num" aria-label={`Kalimat ${sentence.number}`}>
                      {sentence.number}
                    </span>
                    <RichText text={sentence.text} />
                    {sIdx < paragraph.sentences.length - 1 ? ' ' : ''}
                  </span>
                ))}
              </p>
            ))}

            <p className="pt-2 text-right text-[11px] text-slate-400 italic">
              {stimulus.sourceNote}
            </p>
          </div>
        ) : (
          <div className="border-t border-slate-800/90 pt-4">
            <div className="overflow-hidden rounded-xl border border-slate-700/80 bg-[#070d1c]">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-slate-800 bg-slate-900/90 text-xs font-semibold text-cyan-300">
                  <tr>
                    <th className="px-4 py-2.5">Bahasa Buatan</th>
                    <th className="px-4 py-2.5">Arti Bahasa Indonesia</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/80">
                  {stimulus.premises.map((item, idx) => (
                    <tr key={idx} className="hover:bg-slate-900/40">
                      <td className="px-4 py-3.5 font-mono text-[15px] font-medium text-slate-50">
                        {item.source}
                      </td>
                      <td className="px-4 py-3.5 text-[15px] text-slate-200">
                        ‘{item.meaning}’
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-slate-400">
              Identifikasi perubahan akar kata, penanda imbuhan jumlah, serta urutan frasa sebelum memilih jawaban.
            </p>
          </div>
        )}
      </div>
    </aside>
  );
}

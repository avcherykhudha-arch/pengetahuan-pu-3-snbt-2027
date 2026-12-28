import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpenCheck,
  CheckCircle2,
  Grid2x2,
  Maximize2,
  Minimize2,
  RotateCcw,
  X,
} from 'lucide-react';
import {
  APP_AUTHOR,
  APP_SHORT_TITLE,
  QUESTION_GROUPS,
  QUESTIONS,
  TOTAL_QUESTIONS,
  getGroupIndexByQuestion,
  getQuestionsForGroup,
} from './data/quizData';
import type { AppScreen, OptionKey, SavedQuizState } from './types/quiz';
import { evaluateQuizIRT } from './utils/irt';
import { formatDuration } from './utils/quizStats';
import { useNarrator } from './hooks/useNarrator';
import { useFullscreen } from './hooks/useFullscreen';
import { CoverScreen } from './components/CoverScreen';
import { InstructionsScreen } from './components/InstructionsScreen';
import { StimulusPanel } from './components/StimulusPanel';
import { QuestionCard } from './components/QuestionCard';
import { ExplanationModal } from './components/ExplanationModal';
import { ConfirmDialog } from './components/ConfirmDialog';
import { ResultsScreen } from './components/ResultsScreen';

const STORAGE_KEY = 'ppu_gacor_mister_jonas_3_state_v1';
const STATE_VERSION = 1;

function loadSavedState(): SavedQuizState | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as SavedQuizState;
    if (
      !parsed ||
      parsed.version !== STATE_VERSION ||
      typeof parsed.answers !== 'object'
    ) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export default function App() {
  const initialSaved = useMemo(() => loadSavedState(), []);
  const autoStart = useMemo(() => {
    if (typeof window === 'undefined') return false;
    return new URLSearchParams(window.location.search).get('autostart') === '1';
  }, []);

  const [screen, setScreen] = useState<AppScreen>(() => {
    if (autoStart) return 'quiz';
    return 'cover';
  });
  const [currentGroupIndex, setCurrentGroupIndex] = useState<number>(
    initialSaved
      ? Math.min(
          Math.max(initialSaved.currentGroupIndex ?? 0, 0),
          QUESTION_GROUPS.length - 1
        )
      : 0
  );
  const [answers, setAnswers] = useState<Record<number, OptionKey>>(
    initialSaved?.answers ?? {}
  );
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(
    initialSaved?.elapsedSeconds ?? 0
  );
  const [completedAt, setCompletedAt] = useState<string | null>(
    initialSaved?.completedAt ?? null
  );

  // Overlays & modals
  const [navDrawerOpen, setNavDrawerOpen] = useState(false);
  const [explanationOpen, setExplanationOpen] = useState(false);
  const [explanationGroupId, setExplanationGroupId] = useState<string>(
    QUESTION_GROUPS[0].id
  );
  const [explanationInitialNum, setExplanationInitialNum] = useState<
    number | undefined
  >(undefined);
  const [resetDialogOpen, setResetDialogOpen] = useState(false);
  const [finishDialogOpen, setFinishDialogOpen] = useState(false);

  const narrator = useNarrator();
  const { isFullscreen, toggleFullscreen } = useFullscreen();

  const answeredCount = Object.keys(answers).length;
  const hasSavedProgress = answeredCount > 0 || completedAt !== null;
  const progressPercent = Math.round((answeredCount / TOTAL_QUESTIONS) * 100);

  // Persist progress automatically to localStorage
  useEffect(() => {
    try {
      const payload: SavedQuizState = {
        version: STATE_VERSION,
        screen,
        currentGroupIndex,
        answers,
        elapsedSeconds,
        completedAt,
        updatedAt: new Date().toISOString(),
      };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [screen, currentGroupIndex, answers, elapsedSeconds, completedAt]);

  // Track elapsed session duration while actively solving questions
  useEffect(() => {
    if (screen !== 'quiz') return;
    const timer = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [screen]);

  const activeGroup = QUESTION_GROUPS[currentGroupIndex];
  const groupQuestions = useMemo(
    () => getQuestionsForGroup(activeGroup.id),
    [activeGroup.id]
  );

  const explanationQuestions = useMemo(() => {
    if (screen === 'results') {
      return QUESTIONS;
    }
    return getQuestionsForGroup(explanationGroupId);
  }, [screen, explanationGroupId]);

  const irtResult = useMemo(
    () => evaluateQuizIRT(QUESTIONS, answers),
    [answers]
  );

  const handleSelectOption = useCallback(
    (questionNumber: number, option: OptionKey) => {
      setAnswers((prev) => ({ ...prev, [questionNumber]: option }));
    },
    []
  );

  const goToGroup = useCallback(
    (index: number) => {
      narrator.stop();
      const clamped = Math.min(Math.max(index, 0), QUESTION_GROUPS.length - 1);
      setCurrentGroupIndex(clamped);
      setNavDrawerOpen(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [narrator]
  );

  const handleOpenGroupExplanation = useCallback(
    (groupId: string, questionNumber?: number) => {
      narrator.stop();
      setExplanationGroupId(groupId);
      setExplanationInitialNum(questionNumber);
      setExplanationOpen(true);
    },
    [narrator]
  );

  const handleJumpToQuestion = useCallback(
    (questionNumber: number) => {
      const targetIdx = getGroupIndexByQuestion(questionNumber);
      if (targetIdx >= 0) {
        goToGroup(targetIdx);
        window.setTimeout(() => {
          document
            .getElementById(`soal-${questionNumber}`)
            ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 120);
      }
    },
    [goToGroup]
  );

  const handleConfirmFinish = useCallback(() => {
    narrator.stop();
    setFinishDialogOpen(false);
    setCompletedAt(new Date().toISOString());
    setScreen('results');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [narrator]);

  const handleConfirmReset = useCallback(() => {
    narrator.stop();
    setResetDialogOpen(false);
    setExplanationOpen(false);
    setNavDrawerOpen(false);
    setFinishDialogOpen(false);
    setAnswers({});
    setCurrentGroupIndex(0);
    setElapsedSeconds(0);
    setCompletedAt(null);
    setScreen('cover');
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [narrator]);

  if (screen === 'cover') {
    return (
      <>
        <CoverScreen
          hasSavedProgress={hasSavedProgress}
          answeredCount={answeredCount}
          isFullscreen={isFullscreen}
          onToggleFullscreen={toggleFullscreen}
          onStart={() => setScreen('instructions')}
          onResume={() =>
            setScreen(completedAt ? 'results' : 'quiz')
          }
          onRequestReset={() => setResetDialogOpen(true)}
        />
        <ConfirmDialog
          open={resetDialogOpen}
          title="Reset Seluruh Progres?"
          description="Seluruh jawaban tersimpan, durasi sesi, dan hasil penilaian simulasi IRT akan dihapus permanen. Aplikasi akan dikembalikan ke kondisi awal."
          confirmLabel="Ya, Reset Progres"
          tone="danger"
          onConfirm={handleConfirmReset}
          onCancel={() => setResetDialogOpen(false)}
        />
      </>
    );
  }

  if (screen === 'instructions') {
    return (
      <InstructionsScreen
        onBack={() => setScreen('cover')}
        onStartQuiz={() => {
          setScreen('quiz');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />
    );
  }

  if (screen === 'results') {
    return (
      <>
        <ResultsScreen
          result={irtResult}
          answers={answers}
          elapsedSeconds={elapsedSeconds}
          onOpenExplanation={(qNum) => {
            const gIdx = getGroupIndexByQuestion(qNum);
            const gId =
              gIdx >= 0 ? QUESTION_GROUPS[gIdx].id : QUESTION_GROUPS[0].id;
            handleOpenGroupExplanation(gId, qNum);
          }}
          onBackToQuestions={() => {
            setScreen('quiz');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onRequestReset={() => setResetDialogOpen(true)}
        />
        <ExplanationModal
          open={explanationOpen}
          title="Tinjauan Pembahasan Lengkap (Soal 1–20)"
          questions={explanationQuestions}
          answers={answers}
          initialQuestionNumber={explanationInitialNum}
          narratorStatus={narrator.status}
          narratorActiveId={narrator.activeId}
          narratorRate={narrator.rate}
          narratorError={narrator.errorMessage}
          onNarratorPlay={narrator.play}
          onNarratorPause={narrator.pause}
          onNarratorResume={narrator.resume}
          onNarratorStop={narrator.stop}
          onNarratorRateChange={narrator.setRate}
          onClose={() => setExplanationOpen(false)}
        />
        <ConfirmDialog
          open={resetDialogOpen}
          title="Reset Seluruh Progres?"
          description="Seluruh jawaban, riwayat hasil simulasi IRT, dan progres latihan akan dihapus. Anda akan kembali ke halaman awal."
          confirmLabel="Ya, Reset Progres"
          tone="danger"
          onConfirm={handleConfirmReset}
          onCancel={() => setResetDialogOpen(false)}
        />
      </>
    );
  }

  const isFirstGroup = currentGroupIndex === 0;
  const isLastGroup = currentGroupIndex === QUESTION_GROUPS.length - 1;
  const unansweredTotal = TOTAL_QUESTIONS - answeredCount;

  return (
    <div className="flex min-h-screen flex-col bg-[#050914] text-slate-100">
      {/* Compact Sticky Exam Header */}
      <header className="sticky top-0 z-30 border-b border-slate-800/90 bg-[#070d1c]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
          {/* Left: App Title + Current Group / Question range */}
          <div className="min-w-0">
            <button
              type="button"
              onClick={() => {
                narrator.stop();
                setScreen('cover');
              }}
              className="block truncate text-left text-xs font-bold tracking-tight text-slate-100 transition-colors hover:text-cyan-200 sm:text-sm"
            >
              {APP_SHORT_TITLE}
            </button>
            <p className="truncate font-mono text-[11px] tabular-nums text-cyan-300">
              <span className="hidden sm:inline">
                Kelompok {activeGroup.order}/{QUESTION_GROUPS.length} ·{' '}
              </span>
              {activeGroup.stimulusLabel} · {activeGroup.rangeLabel}
            </p>
          </div>

          {/* Right: Compact utility actions */}
          <div className="flex shrink-0 items-center gap-2">
            <span className="hidden font-mono text-xs tabular-nums text-slate-400 md:inline">
              {answeredCount}/{TOTAL_QUESTIONS} · {formatDuration(elapsedSeconds)}
            </span>

            <button
              type="button"
              onClick={() => setNavDrawerOpen(true)}
              aria-label="Buka peta navigasi soal"
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-400/60 hover:text-cyan-100"
            >
              <Grid2x2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Nomor</span>
              <span className="font-mono tabular-nums text-cyan-300">
                {answeredCount}/{TOTAL_QUESTIONS}
              </span>
            </button>

            <button
              type="button"
              onClick={toggleFullscreen}
              aria-label={
                isFullscreen ? 'Keluar layar penuh' : 'Masuk layar penuh'
              }
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700 bg-slate-900 text-slate-300 transition-colors hover:border-cyan-400/60 hover:text-cyan-100"
            >
              {isFullscreen ? (
                <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setResetDialogOpen(true)}
              aria-label="Reset progres"
              className="inline-flex items-center gap-1 whitespace-nowrap rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-rose-400/60 hover:text-rose-200"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden md:inline">RESET PROGRES</span>
            </button>
          </div>
        </div>

        {/* Hairline progress bar */}
        <div
          className="h-[2px] w-full bg-slate-800"
          role="progressbar"
          aria-valuenow={progressPercent}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Progres pengerjaan soal"
        >
          <div
            className="h-full bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </header>

      {/* Main Split Workspace */}
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:py-8">
        {/* Clean group stepper */}
        <nav
          aria-label="Navigasi kelompok stimulus"
          className="mb-6 flex flex-wrap items-center gap-2"
        >
          {QUESTION_GROUPS.map((g, idx) => {
            const gAnswered = g.questionNumbers.filter((n) => answers[n]).length;
            const gTotal = g.questionNumbers.length;
            const isActive = idx === currentGroupIndex;
            const isComplete = gAnswered === gTotal;
            return (
              <button
                key={g.id}
                type="button"
                onClick={() => goToGroup(idx)}
                className={`inline-flex items-center gap-2 whitespace-nowrap rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors ${
                  isActive
                    ? 'border-cyan-400/80 bg-cyan-500/15 text-cyan-100'
                    : isComplete
                      ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-200 hover:border-emerald-400'
                      : 'border-slate-800 bg-slate-900/70 text-slate-400 hover:border-slate-600 hover:text-slate-200'
                }`}
              >
                <span>{g.stimulusLabel}</span>
                <span className="font-mono text-[11px] tabular-nums opacity-80">
                  {gAnswered}/{gTotal}
                </span>
              </button>
            );
          })}
        </nav>

        {/* Two-column layout: sticky stimulus left + neon-wave question stack right */}
        <div className="grid items-start gap-6 lg:grid-cols-12 lg:gap-7">
          <div className="lg:col-span-5">
            <StimulusPanel
              group={activeGroup}
              narratorStatus={narrator.status}
              narratorActiveId={narrator.activeId}
              narratorRate={narrator.rate}
              narratorError={narrator.errorMessage}
              onNarratorPlay={narrator.play}
              onNarratorPause={narrator.pause}
              onNarratorResume={narrator.resume}
              onNarratorStop={narrator.stop}
              onNarratorRateChange={narrator.setRate}
            />
          </div>

          <section
            aria-label={`Daftar pertanyaan ${activeGroup.rangeLabel}`}
            className="space-y-6 lg:col-span-7"
          >
            {groupQuestions.map((question) => (
              <QuestionCard
                key={question.number}
                question={question}
                selectedOption={answers[question.number]}
                onSelect={handleSelectOption}
                narratorStatus={narrator.status}
                narratorActiveId={narrator.activeId}
                onNarratorPlay={narrator.play}
                onNarratorStop={narrator.stop}
              />
            ))}

            {/* Dedicated BUKA PEMBAHASAN trigger right at the end of the group */}
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-violet-500/35 bg-[#0e132b] px-5 py-4">
              <div>
                <p className="text-sm font-bold text-slate-100">
                  Selesai menelaah {activeGroup.rangeLabel}?
                </p>
                <p className="mt-0.5 text-xs text-slate-400">
                  Pelajari Pembahasan Formal & Cara Cepat lengkap untuk setiap
                  soal dalam kelompok ini.
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleOpenGroupExplanation(activeGroup.id)}
                className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-xl bg-gradient-to-r from-violet-500 to-fuchsia-500 px-5 py-2.5 text-xs font-bold tracking-wide text-white shadow-[0_0_20px_rgba(139,92,246,0.28)] transition-all hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300"
              >
                <BookOpenCheck className="h-4 w-4" aria-hidden="true" />
                BUKA PEMBAHASAN
              </button>
            </div>

            {/* Previous / Next / Finish Navigation */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <button
                type="button"
                disabled={isFirstGroup}
                onClick={() => goToGroup(currentGroupIndex - 1)}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm font-semibold text-slate-200 transition-colors hover:border-cyan-400/60 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Sebelumnya
              </button>

              <div className="flex items-center gap-3">
                {!isLastGroup ? (
                  <button
                    type="button"
                    onClick={() => goToGroup(currentGroupIndex + 1)}
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-5 py-2.5 text-sm font-bold text-slate-950 transition-all hover:brightness-110"
                  >
                    Kelompok Berikutnya
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setFinishDialogOpen(true)}
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-400 to-cyan-400 px-6 py-2.5 text-sm font-bold text-slate-950 shadow-[0_0_24px_rgba(16,185,129,0.24)] transition-all hover:brightness-110"
                  >
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    Akhiri Sesi Try Out
                  </button>
                )}
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Footer with UNIQUE witty SNBT 2027 motivation per slide */}
      <footer className="mt-8 border-t border-slate-800/80 bg-[#070d1c]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-4 text-center sm:flex-row sm:px-6 sm:text-left">
          <p className="text-sm font-medium text-cyan-200/95">
            “{activeGroup.motivation}”
          </p>
          <span className="shrink-0 font-mono text-[11px] text-slate-500">
            {APP_AUTHOR}
          </span>
        </div>
      </footer>

      {/* Question Navigator Drawer */}
      {navDrawerOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-slate-950/75 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Navigasi nomor soal"
          onClick={() => setNavDrawerOpen(false)}
        >
          <div
            className="flex h-full w-full max-w-sm flex-col border-l border-slate-800 bg-[#0b1224] p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <h2 className="text-base font-bold text-slate-50">
                  Navigasi Soal (1–20)
                </h2>
                <p className="mt-0.5 text-xs text-slate-400">
                  {answeredCount} terjawab · {unansweredTotal} belum dijawab
                </p>
              </div>
              <button
                type="button"
                onClick={() => setNavDrawerOpen(false)}
                aria-label="Tutup navigasi soal"
                className="rounded-lg border border-slate-700 p-1.5 text-slate-300 hover:bg-slate-800 hover:text-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-4 flex-1 space-y-5 overflow-y-auto pr-1">
              {QUESTION_GROUPS.map((g, gIdx) => (
                <div key={g.id}>
                  <p className="mb-2 text-xs font-semibold text-cyan-300">
                    {g.stimulusLabel} · {g.rangeLabel}
                  </p>
                  <div className="grid grid-cols-5 gap-2">
                    {g.questionNumbers.map((num) => {
                      const chosen = answers[num];
                      const isInCurrentGroup = gIdx === currentGroupIndex;
                      return (
                        <button
                          key={num}
                          type="button"
                          onClick={() => handleJumpToQuestion(num)}
                          className={`flex h-11 flex-col items-center justify-center rounded-xl border font-mono text-xs font-semibold tabular-nums transition-colors ${
                            chosen
                              ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-200 hover:border-emerald-400'
                              : isInCurrentGroup
                                ? 'border-cyan-400/70 bg-cyan-500/10 text-cyan-100 hover:border-cyan-300'
                                : 'border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-500'
                          }`}
                        >
                          <span>{num}</span>
                          {chosen && (
                            <span className="text-[9px] leading-none text-emerald-300/90">
                              {chosen}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 space-y-3 border-t border-slate-800 pt-4">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span className="flex items-center gap-1.5">
                  <span className="inline-block h-2.5 w-2.5 rounded-sm border border-emerald-500/60 bg-emerald-500/20" />
                  Sudah dijawab
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="inline-block h-2.5 w-2.5 rounded-sm border border-slate-600 bg-slate-900" />
                  Belum dijawab
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setNavDrawerOpen(false);
                  setFinishDialogOpen(true);
                }}
                className="w-full rounded-xl bg-gradient-to-r from-emerald-400 to-cyan-400 py-2.5 text-sm font-bold text-slate-950 transition-all hover:brightness-110"
              >
                Akhiri Sesi Try Out
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Dual Explanation Modal */}
      <ExplanationModal
        open={explanationOpen}
        title={`Kelompok ${activeGroup.order} · ${activeGroup.stimulusLabel} (${activeGroup.rangeLabel})`}
        questions={explanationQuestions}
        answers={answers}
        initialQuestionNumber={explanationInitialNum}
        narratorStatus={narrator.status}
        narratorActiveId={narrator.activeId}
        narratorRate={narrator.rate}
        narratorError={narrator.errorMessage}
        onNarratorPlay={narrator.play}
        onNarratorPause={narrator.pause}
        onNarratorResume={narrator.resume}
        onNarratorStop={narrator.stop}
        onNarratorRateChange={narrator.setRate}
        onClose={() => setExplanationOpen(false)}
      />

      {/* Finish Try Out Confirmation */}
      <ConfirmDialog
        open={finishDialogOpen}
        title="Akhiri Sesi Try Out?"
        description={
          unansweredTotal > 0
            ? `Masih ada ${unansweredTotal} dari ${TOTAL_QUESTIONS} soal yang belum dijawab. Lanjutkan untuk menghitung estimasi skor simulasi IRT 2PL sekarang?`
            : `Seluruh ${TOTAL_QUESTIONS} soal telah terjawab! Lanjutkan untuk melihat skor simulasi IRT 2PL dan analisis lengkap?`
        }
        confirmLabel="Lihat Hasil Skor"
        onConfirm={handleConfirmFinish}
        onCancel={() => setFinishDialogOpen(false)}
      />

      {/* Reset Progress Confirmation */}
      <ConfirmDialog
        open={resetDialogOpen}
        title="Reset Seluruh Progres?"
        description="Seluruh jawaban yang sudah disimpan, status pengerjaan, dan hasil simulasi IRT akan dihapus. Aplikasi akan kembali ke kondisi awal."
        confirmLabel="Ya, Reset Progres"
        tone="danger"
        onConfirm={handleConfirmReset}
        onCancel={() => setResetDialogOpen(false)}
      />
    </div>
  );
}

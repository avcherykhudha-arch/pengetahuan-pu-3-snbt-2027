export type OptionKey = 'A' | 'B' | 'C' | 'D' | 'E';

export interface QuestionOption {
  key: OptionKey;
  text: string;
  /** Optional English segment hints for bilingual TTS pronunciation */
  langHint?: 'id' | 'en';
}

export interface FormalExplanation {
  jawabanBenar: string;
  alasanBenar: string;
  analisisStimulus: string;
  prosesPenalaran: string[];
  analisisDistraktor: Record<OptionKey, string>;
  konsepDiuji: string;
  kesimpulan: string;
}

export interface QuickExplanation {
  kataKunci: string;
  polaPenalaran: string;
  eliminasiCepat: string;
  trikMenjawab: string;
}

export interface IrtParameters {
  /** Discrimination parameter (a > 0): higher means steeper distinction around b */
  a: number;
  /** Difficulty parameter (b in roughly -2.5 to +2.5): higher means harder */
  b: number;
}

export interface QuestionItem {
  number: number; // 1..20 matching exact PDF order
  groupId: string;
  type: 'pilihan-ganda';
  competency: string;
  prompt: string;
  /** Optional quoted example sentence displayed with emphasis inside the question */
  referenceQuote?: string;
  options: QuestionOption[];
  correctKey: OptionKey;
  irt: IrtParameters;
  difficultyLabel: 'Sedang' | 'Sulit' | 'Sangat Sulit';
  formal: FormalExplanation;
  quick: QuickExplanation;
}

export interface PassageSentence {
  number: number;
  /** Text supports **bold**, *italic*, and [[highlight]] tokens for crisp inline formatting */
  text: string;
}

export interface PassageParagraph {
  index: number;
  sentences: PassageSentence[];
}

export interface ArtificialLanguagePremise {
  source: string;
  meaning: string;
}

export type StimulusContent =
  | {
      kind: 'wacana';
      label: string;
      title: string;
      sourceNote: string;
      instruction: string;
      paragraphs: PassageParagraph[];
    }
  | {
      kind: 'bahasa-buatan';
      label: string;
      title: string;
      instruction: string;
      premises: ArtificialLanguagePremise[];
    };

export interface QuestionGroup {
  id: string;
  order: number; // 1..6 matching exact PDF groups
  rangeLabel: string; // e.g., "Soal 1–4"
  stimulusLabel: string; // e.g., "Teks 1"
  stimulus: StimulusContent;
  questionNumbers: number[];
  motivation: string; // Unique witty SNBT 2027 motivation per slide
}

export interface NarrationSegment {
  text: string;
  lang: 'id-ID' | 'en-US';
}

export type AppScreen = 'cover' | 'instructions' | 'quiz' | 'results';

export interface SavedQuizState {
  version: number;
  screen: AppScreen;
  currentGroupIndex: number;
  answers: Record<number, OptionKey>;
  elapsedSeconds: number;
  completedAt: string | null;
  updatedAt: string;
}

export interface CompetencyBreakdown {
  competency: string;
  correct: number;
  total: number;
  accuracy: number;
  avgDifficulty: number;
}

export interface IrtScoreResult {
  /** Estimated latent ability theta (clamped to [-3, 3]) */
  theta: number;
  /** Standard error of measurement around theta */
  standardError: number;
  /** Simulated scaled score mapped strictly onto [200, 800] */
  scaledScore: number;
  /** Correct item count */
  correctCount: number;
  /** Incorrect answered item count */
  wrongCount: number;
  /** Unanswered item count */
  unansweredCount: number;
  /** Total item count */
  totalCount: number;
  /** Accuracy percentage based on total items */
  accuracyPercent: number;
  /** Performance tier label in Indonesian */
  tierLabel: string;
  /** Narrative interpretation */
  interpretation: string;
  /** Personalized motivation based on score */
  motivationMessage: string;
  /** Per-item probability at estimated theta for SVG diagnostic chart */
  itemDiagnostics: Array<{
    number: number;
    competency: string;
    a: number;
    b: number;
    isCorrect: boolean;
    isAnswered: boolean;
    probabilityAtTheta: number;
  }>;
  /** Grouped competency breakdown */
  competencyBreakdown: CompetencyBreakdown[];
  /** Targeted study recommendations */
  recommendations: string[];
}

import { GROUPS_1_TO_3, QUESTIONS_1_TO_3, QUESTIONS_2_TO_3 } from './groups1to3';
import { GROUPS_4_TO_6, QUESTIONS_4_TO_6 } from './groups4to6';
import type { QuestionGroup, QuestionItem } from '../types/quiz';

export const APP_TITLE = 'PENGETAHUAN DAN PEMAHAMAN UMUM GACOR MISTER JONAS 3';
export const APP_SHORT_TITLE = 'PPU GACOR MISTER JONAS 3';
export const APP_SUBTITLE = 'LATIHAN INTENSIF DAN SIMULASI TRY OUT SNBT 2027';
export const APP_AUTHOR = 'BY MISTER JONAS';
export const RECOMMENDED_MINUTES = 15;

export const QUESTION_GROUPS: QuestionGroup[] = [
  ...GROUPS_1_TO_3,
  ...GROUPS_4_TO_6,
];

export const QUESTIONS: QuestionItem[] = [
  ...QUESTIONS_1_TO_3,
  ...QUESTIONS_2_TO_3,
  ...QUESTIONS_4_TO_6,
].sort((a, b) => a.number - b.number);

export const TOTAL_QUESTIONS = QUESTIONS.length;

export function getQuestionsForGroup(groupId: string): QuestionItem[] {
  return QUESTIONS.filter((q) => q.groupId === groupId).sort(
    (a, b) => a.number - b.number
  );
}

export function getGroupIndexByQuestion(questionNumber: number): number {
  return QUESTION_GROUPS.findIndex((g) =>
    g.questionNumbers.includes(questionNumber)
  );
}

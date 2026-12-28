import test from 'node:test';
import assert from 'node:assert/strict';
import { QUESTIONS, QUESTION_GROUPS, TOTAL_QUESTIONS } from '../data/quizData';
import {
  buildTestCharacteristicCurve,
  estimateThetaEAP,
  evaluateQuizIRT,
  probability2PL,
  thetaToScaledScore,
} from './irt';
import { buildBilingualSegments, formatDuration } from './quizStats';
import type { OptionKey } from '../types/quiz';

test('PDF fidelity: exact count of 20 questions, ordered 1..20, exact grouping', () => {
  assert.equal(TOTAL_QUESTIONS, 20);
  assert.equal(QUESTION_GROUPS.length, 6);

  const groupSizes = QUESTION_GROUPS.map((g) => g.questionNumbers.length);
  assert.deepEqual(groupSizes, [4, 3, 5, 4, 3, 1]);

  const numbers = QUESTIONS.map((q) => q.number);
  assert.deepEqual(
    numbers,
    Array.from({ length: 20 }, (_, i) => i + 1)
  );

  // Check stimulus types match PDF (5 wacana + 1 bahasa buatan)
  assert.deepEqual(
    QUESTION_GROUPS.map((g) => g.stimulus.kind),
    ['wacana', 'wacana', 'wacana', 'wacana', 'wacana', 'bahasa-buatan']
  );

  // Unique motivational quote per slide
  const uniqueMotivations = new Set(QUESTION_GROUPS.map((g) => g.motivation));
  assert.equal(uniqueMotivations.size, QUESTION_GROUPS.length);
});

test('Question quality invariants: unique A-E options, valid key, full dual explanations', () => {
  const validKeys: OptionKey[] = ['A', 'B', 'C', 'D', 'E'];

  for (const q of QUESTIONS) {
    assert.deepEqual(
      q.options.map((o) => o.key),
      validKeys,
      `Soal ${q.number} harus memiliki opsi A-E`
    );

    const normalizedTexts = q.options.map((o) =>
      o.text.trim().toLowerCase()
    );
    assert.equal(
      new Set(normalizedTexts).size,
      5,
      `Soal ${q.number} tidak boleh memiliki opsi duplikat`
    );

    assert.ok(validKeys.includes(q.correctKey));
    assert.ok(q.irt.a > 0);
    assert.ok(q.formal.jawabanBenar.length > 0);
    assert.ok(q.formal.alasanBenar.length > 20);
    assert.ok(q.formal.analisisStimulus.length > 20);
    assert.ok(q.formal.prosesPenalaran.length >= 2);
    assert.ok(q.formal.konsepDiuji.length > 10);
    assert.ok(q.formal.kesimpulan.length > 10);

    for (const k of validKeys) {
      assert.ok(
        q.formal.analisisDistraktor[k].length > 10,
        `Soal ${q.number} analisis distraktor ${k} harus lengkap`
      );
    }

    assert.ok(q.quick.kataKunci.length > 5);
    assert.ok(q.quick.polaPenalaran.length > 10);
    assert.ok(q.quick.eliminasiCepat.length > 10);
    assert.ok(q.quick.trikMenjawab.length > 5);
  }
});

test('2PL IRT probability and EAP scoring are monotonic and bounded to 200-800', () => {
  assert.equal(probability2PL(0, { a: 1.5, b: 0 }), 0.5);
  assert.ok(probability2PL(1, { a: 1.5, b: 0 }) > 0.5);
  assert.ok(probability2PL(-1, { a: 1.5, b: 0 }) < 0.5);

  assert.equal(thetaToScaledScore(-10), 200);
  assert.equal(thetaToScaledScore(10), 800);
  assert.equal(thetaToScaledScore(0), 500);

  const allWrong: Record<number, OptionKey> = {};
  const allRight: Record<number, OptionKey> = {};
  const halfRightEasy: Record<number, OptionKey> = {};
  const halfRightHard: Record<number, OptionKey> = {};

  const sortedByDiff = [...QUESTIONS].sort((a, b) => a.irt.b - b.irt.b);
  const easiest10 = new Set(sortedByDiff.slice(0, 10).map((q) => q.number));
  const hardest10 = new Set(sortedByDiff.slice(10).map((q) => q.number));

  for (const q of QUESTIONS) {
    const wrongKey = q.options.find((o) => o.key !== q.correctKey)!.key;
    allWrong[q.number] = wrongKey;
    allRight[q.number] = q.correctKey;
    halfRightEasy[q.number] = easiest10.has(q.number) ? q.correctKey : wrongKey;
    halfRightHard[q.number] = hardest10.has(q.number) ? q.correctKey : wrongKey;
  }

  const resWrong = evaluateQuizIRT(QUESTIONS, allWrong);
  const resRight = evaluateQuizIRT(QUESTIONS, allRight);
  const resEasy10 = evaluateQuizIRT(QUESTIONS, halfRightEasy);
  const resHard10 = evaluateQuizIRT(QUESTIONS, halfRightHard);

  assert.ok(resWrong.scaledScore >= 200 && resWrong.scaledScore <= 260);
  assert.ok(resRight.scaledScore >= 770 && resRight.scaledScore <= 800);
  assert.ok(resRight.theta > resEasy10.theta);
  assert.ok(resEasy10.theta > resWrong.theta);
  // True 2PL IRT property: answering the 10 HARDER high-discrimination items yields higher theta than 10 easy items
  assert.ok(
    resHard10.theta > resEasy10.theta,
    `Expected hard-10 theta (${resHard10.theta}) > easy-10 theta (${resEasy10.theta})`
  );

  // Check unanswered accounting
  const partialRes = evaluateQuizIRT(QUESTIONS, { 1: QUESTIONS[0].correctKey });
  assert.equal(partialRes.correctCount, 1);
  assert.equal(partialRes.wrongCount, 0);
  assert.equal(partialRes.unansweredCount, 19);
  assert.equal(
    partialRes.correctCount + partialRes.wrongCount + partialRes.unansweredCount,
    20
  );
  assert.equal(partialRes.accuracyPercent, 5);

  const eap = estimateThetaEAP([]);
  assert.equal(eap.theta, 0);

  const tcc = buildTestCharacteristicCurve(QUESTIONS, 11);
  assert.equal(tcc.length, 11);
  assert.ok(tcc[tcc.length - 1].expectedScore > tcc[0].expectedScore);
});

test('Bilingual TTS segmentation separates embedded English terms cleanly', () => {
  const segs = buildBilingualSegments(
    'Teknik membaca sepintas (*skimming*) dan membaca teliti (*close reading*) sangat penting.'
  );
  assert.ok(segs.some((s) => s.lang === 'en-US' && /skimming/i.test(s.text)));
  assert.ok(segs.some((s) => s.lang === 'en-US' && /close reading/i.test(s.text)));
  assert.ok(segs.some((s) => s.lang === 'id-ID'));

  assert.equal(formatDuration(125), '02:05');
  assert.equal(formatDuration(0), '00:00');
});

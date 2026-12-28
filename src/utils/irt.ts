import type {
  CompetencyBreakdown,
  IrtParameters,
  IrtScoreResult,
  OptionKey,
  QuestionItem,
} from '../types/quiz';

/**
 * 2-Parameter Logistic (2PL) Item Response Theory probability function.
 * P(correct | theta, a, b) = 1 / (1 + exp(-a * (theta - b)))
 */
export function probability2PL(theta: number, params: IrtParameters): number {
  const exponent = -params.a * (theta - params.b);
  // Guard numerical overflow while keeping smooth curve
  if (exponent > 30) return 0;
  if (exponent < -30) return 1;
  return 1 / (1 + Math.exp(exponent));
}

/**
 * Fisher item information for the 2PL model:
 * I(theta) = a^2 * P(theta) * (1 - P(theta))
 */
export function itemInformation2PL(theta: number, params: IrtParameters): number {
  const p = probability2PL(theta, params);
  return params.a * params.a * p * (1 - p);
}

/**
 * Expected A Posteriori (EAP) estimation of latent ability theta using
 * Gauss-Hermite-style uniform numerical quadrature over [-3.5, 3.5] with a
 * standard normal prior N(0, 1).
 *
 * EAP is numerically stable even for all-correct or all-wrong response vectors,
 * unlike raw MLE which diverges to +/- infinity.
 */
export function estimateThetaEAP(
  items: Array<{ irt: IrtParameters; isCorrect: boolean }>,
  quadraturePoints = 81,
  minTheta = -3.5,
  maxTheta = 3.5
): { theta: number; standardError: number } {
  if (items.length === 0) {
    return { theta: 0, standardError: 1 };
  }

  const step = (maxTheta - minTheta) / (quadraturePoints - 1);
  const logWeights: number[] = [];
  const nodes: number[] = [];

  let maxLogWeight = -Infinity;

  for (let i = 0; i < quadraturePoints; i++) {
    const theta = minTheta + i * step;
    // Standard normal prior log density (constant omitted)
    let logPrior = -0.5 * theta * theta;
    let logLik = 0;

    for (const item of items) {
      const p = probability2PL(theta, item.irt);
      const safeP = Math.min(Math.max(p, 1e-12), 1 - 1e-12);
      logLik += item.isCorrect ? Math.log(safeP) : Math.log(1 - safeP);
    }

    const totalLog = logPrior + logLik;
    nodes.push(theta);
    logWeights.push(totalLog);
    if (totalLog > maxLogWeight) {
      maxLogWeight = totalLog;
    }
  }

  let weightSum = 0;
  let weightedThetaSum = 0;

  const weights = logWeights.map((lw) => Math.exp(lw - maxLogWeight));
  for (let i = 0; i < nodes.length; i++) {
    weightSum += weights[i];
    weightedThetaSum += weights[i] * nodes[i];
  }

  const theta = weightSum > 0 ? weightedThetaSum / weightSum : 0;

  let varianceSum = 0;
  for (let i = 0; i < nodes.length; i++) {
    const diff = nodes[i] - theta;
    varianceSum += weights[i] * diff * diff;
  }

  const variance = weightSum > 0 ? varianceSum / weightSum : 1;
  const standardError = Math.sqrt(Math.max(variance, 0.01));

  return {
    theta: clamp(theta, -3, 3),
    standardError: Number(standardError.toFixed(3)),
  };
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/**
 * Maps latent ability theta onto the simulated SNBT-style scale [200, 800].
 * Uses calibrated reference anchors (all wrong ≈ 200..260, average ≈ 500,
 * all correct ≈ 760..800) with explicit monotonic scaling over theta.
 */
export function thetaToScaledScore(theta: number): number {
  // Linear transform centered at theta = 0 -> 500 with SD ≈ 115,
  // smoothly clamped into [200, 800].
  const raw = 500 + theta * 115;
  return Math.round(clamp(raw, 200, 800));
}

function buildTierInterpretation(score: number): {
  tierLabel: string;
  interpretation: string;
  motivationMessage: string;
} {
  if (score >= 700) {
    return {
      tierLabel: 'Penalaran Sangat Tajam',
      interpretation:
        'Pola jawabanmu menunjukkan penguasaan analisis wacana, ketepatan diksi, dan penalaran bahasa buatan yang sangat matang, termasuk pada butir berdaya pembeda tinggi dan tingkat kesulitan sulit.',
      motivationMessage:
        'Otakmu sedang mode jet tempur! Pertahankan konsistensi latihan dan jangan lengah pada detail pengecoh halus.',
    };
  }
  if (score >= 600) {
    return {
      tierLabel: 'Penalaran Kuat',
      interpretation:
        'Kamu sudah mampu menangkap ide pokok, struktur paragraf, dan hubungan semantik dengan baik. Peningkatan pada butir-butir HOTS berparameter tinggi akan mendorong skormu menembus zona elit.',
      motivationMessage:
        'Tinggal beberapa langkah lagi menuju puncak! Bedah kembali pembahasan soal yang sempat menjebakmu agar makin kebal distraktor.',
    };
  }
  if (score >= 500) {
    return {
      tierLabel: 'Penalaran Cukup Stabil',
      interpretation:
        'Fondasi pemahaman bacaanmu sudah terbentuk, terutama pada soal literal dan hubungan kalimat dasar. Fokuskan latihan berikutnya pada presisi makna kontekstual, pola kalimat inti, dan analisis afiksasi.',
      motivationMessage:
        'Pondasi sudah kuat, sekarang waktunya membangun pencakar langit logika! Setiap salah di latihan adalah tiket gratis untuk benar saat ujian.',
    };
  }
  if (score >= 400) {
    return {
      tierLabel: 'Perlu Penguatan Strategi',
      interpretation:
        'Beberapa distraktor tingkat tinggi masih memengaruhi keputusan jawabanmu. Coba latih teknik membaca kritis (skimming dan close reading) serta pelajari pola eliminasi pada Pembahasan Cara Cepat.',
      motivationMessage:
        'Tenang, SNBT bukan lomba siapa yang paling cepat pintar, tapi siapa yang paling tekun mengevaluasi kesalahan!',
    };
  }
  return {
    tierLabel: 'Tahap Fondasi Awal',
    interpretation:
      'Hasil simulasi menunjukkan kamu masih perlu membangun kebiasaan membedah stimulus sebelum membaca opsi jawaban. Manfaatkan fitur Narator dan Pembahasan Formal untuk memahami pola penalaran setiap soal.',
    motivationMessage:
      'Semua juara pernah berada di titik start. Buka pembahasannya satu per satu—otakmu pasti makin gacor setelah tahu celah logika setiap soal!',
  };
}

/**
 * Full transparent 2PL IRT simulation scorer over the 20-question set.
 */
export function evaluateQuizIRT(
  questions: QuestionItem[],
  answers: Record<number, OptionKey | undefined>
): IrtScoreResult {
  const totalCount = questions.length;
  let correctCount = 0;
  let wrongCount = 0;
  let unansweredCount = 0;

  const responseVector: Array<{ irt: IrtParameters; isCorrect: boolean }> = [];
  const competencyMap = new Map<
    string,
    { correct: number; total: number; diffSum: number }
  >();

  for (const q of questions) {
    const selected = answers[q.number];
    const isAnswered = selected !== undefined;
    const isCorrect = isAnswered && selected === q.correctKey;

    if (!isAnswered) {
      unansweredCount += 1;
    } else if (isCorrect) {
      correctCount += 1;
    } else {
      wrongCount += 1;
    }

    responseVector.push({ irt: q.irt, isCorrect });

    const entry = competencyMap.get(q.competency) ?? {
      correct: 0,
      total: 0,
      diffSum: 0,
    };
    entry.total += 1;
    entry.diffSum += q.irt.b;
    if (isCorrect) entry.correct += 1;
    competencyMap.set(q.competency, entry);
  }

  // Raw EAP estimate using simulation parameters
  const eap = estimateThetaEAP(responseVector);
  // Ensure explicit boundary consistency for extreme vectors
  let scaledScore = thetaToScaledScore(eap.theta);
  if (correctCount === 0) {
    scaledScore = Math.min(scaledScore, 240);
  } else if (correctCount === totalCount && totalCount > 0) {
    scaledScore = Math.max(scaledScore, 770);
  }

  const accuracyPercent =
    totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;

  const itemDiagnostics = questions.map((q) => {
    const selected = answers[q.number];
    const isAnswered = selected !== undefined;
    const isCorrect = isAnswered && selected === q.correctKey;
    return {
      number: q.number,
      competency: q.competency,
      a: q.irt.a,
      b: q.irt.b,
      isCorrect,
      isAnswered,
      probabilityAtTheta: Number(probability2PL(eap.theta, q.irt).toFixed(3)),
    };
  });

  const competencyBreakdown: CompetencyBreakdown[] = Array.from(
    competencyMap.entries()
  )
    .map(([competency, stat]) => ({
      competency,
      correct: stat.correct,
      total: stat.total,
      accuracy: Math.round((stat.correct / stat.total) * 100),
      avgDifficulty: Number((stat.diffSum / stat.total).toFixed(2)),
    }))
    .sort((a, b) => a.accuracy - b.accuracy || b.avgDifficulty - a.avgDifficulty);

  const weakAreas = competencyBreakdown.filter((c) => c.accuracy < 100).slice(0, 3);
  const recommendations: string[] = [];

  if (weakAreas.length === 0) {
    recommendations.push(
      'Seluruh kompetensi pada paket ini telah kamu kuasai dengan sempurna. Lanjutkan ke latihan berbatas waktu ketat untuk melatih ketahanan fokus.'
    );
    recommendations.push(
      'Coba tinjau kembali Pembahasan Cara Cepat pada setiap kelompok agar waktu pengerjaanmu di bawah 45 detik per soal.'
    );
  } else {
    for (const area of weakAreas) {
      recommendations.push(
        `Perkuat kompetensi "${area.competency}" (${area.correct}/${area.total} benar). Pelajari ulang analisis distraktor agar mampu membedakan opsi pengecoh yang mirip.`
      );
    }
  }

  if (unansweredCount > 0) {
    recommendations.push(
      `Terdapat ${unansweredCount} soal yang belum dijawab. Pada simulasi try out, usahakan seluruh soal terisi dengan eliminasi terukur agar estimasi kemampuan lebih optimal.`
    );
  }

  const tier = buildTierInterpretation(scaledScore);

  return {
    theta: Number(eap.theta.toFixed(3)),
    standardError: eap.standardError,
    scaledScore,
    correctCount,
    wrongCount,
    unansweredCount,
    totalCount,
    accuracyPercent,
    tierLabel: tier.tierLabel,
    interpretation: tier.interpretation,
    motivationMessage: tier.motivationMessage,
    itemDiagnostics,
    competencyBreakdown,
    recommendations,
  };
}

/**
 * Generates sample points along the Test Characteristic Curve (TCC)
 * to plot the participant's expected accuracy curve in SVG.
 */
export function buildTestCharacteristicCurve(
  questions: QuestionItem[],
  steps = 41
): Array<{ theta: number; expectedScore: number; scaledScore: number }> {
  const points: Array<{ theta: number; expectedScore: number; scaledScore: number }> =
    [];
  for (let i = 0; i < steps; i++) {
    const theta = -3 + (6 * i) / (steps - 1);
    let expected = 0;
    for (const q of questions) {
      expected += probability2PL(theta, q.irt);
    }
    points.push({
      theta: Number(theta.toFixed(2)),
      expectedScore: Number(expected.toFixed(2)),
      scaledScore: thetaToScaledScore(theta),
    });
  }
  return points;
}

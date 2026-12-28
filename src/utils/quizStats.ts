import type { NarrationSegment, QuestionGroup, QuestionItem } from '../types/quiz';

/**
 * Splits mixed Indonesian / English text marked with *italic English phrases*
 * or explicit foreign terms into natural TTS segments so Web Speech API can
 * switch between id-ID and en-US voices seamlessly.
 */
const KNOWN_ENGLISH_PHRASES = [
  'skimming',
  'close reading',
  'target audience',
  'source text',
  'synthesizer',
  'ambient',
  'live looping',
  'sound design',
  'electronic dance music',
  'soundscape',
  'background knowledge',
];

export function stripMarkup(text: string): string {
  return text
    .replace(/\[\[(.*?)\]\]/g, '$1')
    .replace(/\*\*(.*?)\*\*/g, '$1')
    .replace(/\*(.*?)\*/g, '$1')
    .replace(/\[\.\.\.\]/g, 'titik titik')
    .replace(/\s+/g, ' ')
    .trim();
}

export function buildBilingualSegments(rawText: string): NarrationSegment[] {
  const cleaned = stripMarkup(rawText);
  if (!cleaned) return [];

  const escaped = KNOWN_ENGLISH_PHRASES.map((p) =>
    p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  ).sort((a, b) => b.length - a.length);

  const pattern = new RegExp(`\\b(${escaped.join('|')})\\b`, 'gi');
  const segments: NarrationSegment[] = [];
  let lastIndex = 0;

  for (const match of cleaned.matchAll(pattern)) {
    const start = match.index ?? 0;
    if (start > lastIndex) {
      const idChunk = cleaned.slice(lastIndex, start).trim();
      if (idChunk) {
        segments.push({ text: idChunk, lang: 'id-ID' });
      }
    }
    const enChunk = match[0].trim();
    if (enChunk) {
      segments.push({ text: enChunk, lang: 'en-US' });
    }
    lastIndex = start + match[0].length;
  }

  if (lastIndex < cleaned.length) {
    const tail = cleaned.slice(lastIndex).trim();
    if (tail) {
      segments.push({ text: tail, lang: 'id-ID' });
    }
  }

  return segments.length > 0 ? segments : [{ text: cleaned, lang: 'id-ID' }];
}

export function buildStimulusNarration(group: QuestionGroup): NarrationSegment[] {
  const { stimulus } = group;
  const parts: NarrationSegment[] = [];

  parts.push({
    text: `${stimulus.label}. ${stimulus.title}. ${stripMarkup(stimulus.instruction)}`,
    lang: 'id-ID',
  });

  if (stimulus.kind === 'wacana') {
    stimulus.paragraphs.forEach((p) => {
      const combined = p.sentences
        .map((s) => `Kalimat ${s.number}: ${s.text}`)
        .join(' ');
      parts.push(...buildBilingualSegments(combined));
    });
  } else {
    stimulus.premises.forEach((prem, idx) => {
      parts.push({
        text: `Premis ${idx + 1}: ${prem.source} berarti ${prem.meaning}.`,
        lang: 'id-ID',
      });
    });
  }

  return parts;
}

export function buildQuestionNarration(question: QuestionItem): NarrationSegment[] {
  const segments: NarrationSegment[] = [];
  segments.push({
    text: `Nomor ${question.number}.`,
    lang: 'id-ID',
  });
  segments.push(...buildBilingualSegments(question.prompt));

  if (question.referenceQuote) {
    segments.push(...buildBilingualSegments(question.referenceQuote));
  }

  question.options.forEach((opt) => {
    segments.push({
      text: `Pilihan ${opt.key}:`,
      lang: 'id-ID',
    });
    segments.push(...buildBilingualSegments(opt.text));
  });

  return segments;
}

export function buildFormalNarration(question: QuestionItem): NarrationSegment[] {
  const f = question.formal;
  const text = [
    `Pembahasan formal nomor ${question.number}.`,
    `Jawaban yang benar adalah ${f.jawabanBenar}.`,
    `Alasan utama: ${f.alasanBenar}`,
    `Analisis stimulus: ${f.analisisStimulus}`,
    `Langkah penalaran: ${f.prosesPenalaran.join(' ')}`,
    `Konsep yang diuji: ${f.konsepDiuji}`,
    `Kesimpulan: ${f.kesimpulan}`,
  ].join(' ');
  return buildBilingualSegments(text);
}

export function buildQuickNarration(question: QuestionItem): NarrationSegment[] {
  const q = question.quick;
  const text = [
    `Pembahasan cara cepat nomor ${question.number}.`,
    `Kata kunci: ${q.kataKunci}.`,
    `Pola penalaran: ${q.polaPenalaran}.`,
    `Eliminasi cepat: ${q.eliminasiCepat}.`,
    `Trik menjawab: ${q.trikMenjawab}.`,
  ].join(' ');
  return buildBilingualSegments(text);
}

export function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

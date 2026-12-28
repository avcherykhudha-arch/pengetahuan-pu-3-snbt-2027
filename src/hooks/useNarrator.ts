import { useCallback, useEffect, useRef, useState } from 'react';
import type { NarrationSegment } from '../types/quiz';

export type NarratorStatus = 'idle' | 'playing' | 'paused' | 'unsupported';

interface NarratorState {
  status: NarratorStatus;
  activeId: string | null;
  activeLabel: string | null;
  rate: number;
  errorMessage: string | null;
}

function pickBestVoice(
  voices: SpeechSynthesisVoice[],
  lang: 'id-ID' | 'en-US'
): SpeechSynthesisVoice | null {
  if (voices.length === 0) return null;
  const targetPrefix = lang.split('-')[0].toLowerCase();

  // Prefer natural/neural/Google/Microsoft voices for matching locale
  const exact = voices.filter(
    (v) => v.lang.toLowerCase() === lang.toLowerCase()
  );
  const partial = voices.filter((v) =>
    v.lang.toLowerCase().startsWith(targetPrefix)
  );
  const candidates = exact.length > 0 ? exact : partial;
  if (candidates.length === 0) return null;

  const preferred = candidates.find((v) =>
    /google|natural|online|gadis|ardi|damayanti|aria|jenny|samantha/i.test(
      v.name
    )
  );
  return preferred ?? candidates[0];
}

export function useNarrator() {
  const [state, setState] = useState<NarratorState>({
    status:
      typeof window !== 'undefined' && 'speechSynthesis' in window
        ? 'idle'
        : 'unsupported',
    activeId: null,
    activeLabel: null,
    rate: 0.96,
    errorMessage: null,
  });

  const voicesRef = useRef<SpeechSynthesisVoice[]>([]);
  const segmentsRef = useRef<NarrationSegment[]>([]);
  const currentIndexRef = useRef(0);
  const sessionTokenRef = useRef(0);
  const lastPlaybackRef = useRef<{
    id: string;
    label: string;
    segments: NarrationSegment[];
  } | null>(null);
  const rateRef = useRef(0.96);

  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return;
    }

    const loadVoices = () => {
      voicesRef.current = window.speechSynthesis.getVoices();
    };
    loadVoices();
    window.speechSynthesis.addEventListener('voiceschanged', loadVoices);

    return () => {
      window.speechSynthesis.removeEventListener('voiceschanged', loadVoices);
      sessionTokenRef.current += 1;
      window.speechSynthesis.cancel();
    };
  }, []);

  const speakSegmentAt = useCallback((index: number, token: number) => {
    if (token !== sessionTokenRef.current) return;
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;

    const segments = segmentsRef.current;
    if (index >= segments.length) {
      setState((prev) => ({
        ...prev,
        status: 'idle',
        activeId: null,
        activeLabel: null,
      }));
      return;
    }

    currentIndexRef.current = index;
    const segment = segments[index];
    const utterance = new SpeechSynthesisUtterance(segment.text);
    utterance.lang = segment.lang;
    utterance.rate = rateRef.current;
    utterance.pitch = 1.0;

    const chosenVoice = pickBestVoice(voicesRef.current, segment.lang);
    if (chosenVoice) {
      utterance.voice = chosenVoice;
    }

    utterance.onend = () => {
      if (token !== sessionTokenRef.current) return;
      speakSegmentAt(index + 1, token);
    };

    utterance.onerror = (event) => {
      if (token !== sessionTokenRef.current) return;
      if (event.error === 'interrupted' || event.error === 'canceled') {
        return;
      }
      setState((prev) => ({
        ...prev,
        status: 'idle',
        errorMessage:
          'Audio narator tidak tersedia pada perangkat atau peramban ini.',
      }));
    };

    window.speechSynthesis.speak(utterance);
  }, []);

  const stop = useCallback(() => {
    sessionTokenRef.current += 1;
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setState((prev) => ({
      ...prev,
      status: prev.status === 'unsupported' ? 'unsupported' : 'idle',
      activeId: null,
      activeLabel: null,
      errorMessage: null,
    }));
  }, []);

  const play = useCallback(
    (id: string, label: string, segments: NarrationSegment[]) => {
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
        setState((prev) => ({
          ...prev,
          status: 'unsupported',
          errorMessage: 'Peramban ini belum mendukung Web Speech API.',
        }));
        return;
      }
      if (segments.length === 0) return;

      sessionTokenRef.current += 1;
      const token = sessionTokenRef.current;
      window.speechSynthesis.cancel();

      segmentsRef.current = segments;
      currentIndexRef.current = 0;
      lastPlaybackRef.current = { id, label, segments };

      setState((prev) => ({
        ...prev,
        status: 'playing',
        activeId: id,
        activeLabel: label,
        errorMessage: null,
      }));

      speakSegmentAt(0, token);
    },
    [speakSegmentAt]
  );

  const pause = useCallback(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
      window.speechSynthesis.pause();
      setState((prev) => ({ ...prev, status: 'paused' }));
    }
  }, []);

  const resume = useCallback(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
      setState((prev) => ({ ...prev, status: 'playing' }));
    } else if (lastPlaybackRef.current) {
      const { id, label, segments } = lastPlaybackRef.current;
      play(id, label, segments);
    }
  }, [play]);

  const replay = useCallback(
    (fallback?: { id: string; label: string; segments: NarrationSegment[] }) => {
      const target = fallback ?? lastPlaybackRef.current;
      if (!target) return;
      play(target.id, target.label, target.segments);
    },
    [play]
  );

  const setRate = useCallback((nextRate: number) => {
    rateRef.current = nextRate;
    setState((prev) => ({ ...prev, rate: nextRate }));
  }, []);

  return {
    ...state,
    play,
    pause,
    resume,
    stop,
    replay,
    setRate,
    hasLastPlayback: Boolean(lastPlaybackRef.current),
  };
}

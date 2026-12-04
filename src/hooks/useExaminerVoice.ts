/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { pickFemaleNarratorVoice, splitTextSafely } from '../utils/listeningAudio';

export interface ExaminerVoiceState {
  isSpeaking: boolean;
  voiceSupported: boolean;
  playbackError: string | null;
  lastSpokenText: string;
  speakQuestion: (text: string, onDone?: () => void) => void;
  replayQuestion: () => void;
  stopSpeaking: () => void;
  clearError: () => void;
}

/**
 * Plays authentic IELTS Speaking examiner instructions and questions cleanly via browser TTS.
 * Uses short chunked utterances with GC-retained references and explicit failure fallback
 * so candidates are never blocked if speech synthesis fails.
 */
export function useExaminerVoice(): ExaminerVoiceState {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [playbackError, setPlaybackError] = useState<string | null>(null);
  const [lastSpokenText, setLastSpokenText] = useState('');

  const voiceSupported =
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof SpeechSynthesisUtterance !== 'undefined';

  const voicesRef = useRef<SpeechSynthesisVoice[]>([]);
  const activeUtteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const tokenRef = useRef<number>(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastTextRef = useRef<string>('');
  const lastDoneRef = useRef<(() => void) | undefined>(undefined);

  const loadVoices = useCallback(() => {
    if (!voiceSupported) return;
    try {
      const list = window.speechSynthesis.getVoices();
      if (Array.isArray(list) && list.length > 0) {
        voicesRef.current = list;
      }
    } catch {
      // Ignore getVoices error
    }
  }, [voiceSupported]);

  useEffect(() => {
    if (!voiceSupported) return;
    loadVoices();
    const handleChanged = () => loadVoices();
    window.speechSynthesis.addEventListener?.('voiceschanged', handleChanged);
    return () => {
      window.speechSynthesis.removeEventListener?.('voiceschanged', handleChanged);
    };
  }, [loadVoices, voiceSupported]);

  const stopSpeaking = useCallback(() => {
    tokenRef.current += 1;
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    activeUtteranceRef.current = null;
    setIsSpeaking(false);
    if (voiceSupported) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore cancel errors
      }
    }
  }, [voiceSupported]);

  useEffect(() => {
    return () => {
      stopSpeaking();
    };
  }, [stopSpeaking]);

  const speakChunks = useCallback(
    (chunks: string[], idx: number, token: number, onDone?: () => void) => {
      if (token !== tokenRef.current) return;
      if (idx >= chunks.length) {
        activeUtteranceRef.current = null;
        setIsSpeaking(false);
        if (onDone) onDone();
        return;
      }

      loadVoices();
      const chosen = pickFemaleNarratorVoice(voicesRef.current);
      const utterance = new SpeechSynthesisUtterance(chunks[idx]);
      if (chosen.voice) {
        utterance.voice = chosen.voice;
        utterance.lang = chosen.voice.lang || 'en-GB';
      } else {
        utterance.lang = 'en-GB';
      }
      utterance.rate = 0.94;
      utterance.pitch = 1.02;

      let settled = false;
      const finishChunk = (hadError: boolean, reason?: string) => {
        if (settled || token !== tokenRef.current) return;
        settled = true;
        if (timerRef.current) {
          clearTimeout(timerRef.current);
          timerRef.current = null;
        }
        if (hadError) {
          activeUtteranceRef.current = null;
          setIsSpeaking(false);
          setPlaybackError(
            reason ||
              'Examiner voice audio could not play cleanly on this device. Please read the question shown on screen or tap Replay Examiner Question.'
          );
          if (onDone) onDone();
          return;
        }
        timerRef.current = setTimeout(() => {
          speakChunks(chunks, idx + 1, token, onDone);
        }, 220);
      };

      utterance.onend = () => finishChunk(false);
      utterance.onerror = (ev: SpeechSynthesisErrorEvent) => {
        if (ev?.error === 'interrupted' || ev?.error === 'canceled') {
          return;
        }
        finishChunk(
          true,
          'Examiner voice playback failed in this browser. You can read the question on screen or tap Replay Examiner Question.'
        );
      };

      activeUtteranceRef.current = utterance;

      // Safety watchdog so a frozen browser synthesis engine never traps the student
      const maxWaitMs = Math.max(10000, chunks[idx].length * 140 + 4000);
      timerRef.current = setTimeout(() => {
        if (!settled && token === tokenRef.current) {
          finishChunk(false);
        }
      }, maxWaitMs);

      try {
        window.speechSynthesis.speak(utterance);
      } catch {
        finishChunk(true);
      }
    },
    [loadVoices]
  );

  const speakQuestion = useCallback(
    (text: string, onDone?: () => void) => {
      const clean = (text || '').replace(/\s+/g, ' ').trim();
      lastTextRef.current = clean;
      lastDoneRef.current = onDone;
      setLastSpokenText(clean);
      setPlaybackError(null);

      stopSpeaking();
      if (!clean) {
        if (onDone) onDone();
        return;
      }

      if (!voiceSupported) {
        setPlaybackError(
          'Examiner voice synthesis is not supported on this browser. Please read the question directly on screen.'
        );
        if (onDone) onDone();
        return;
      }

      const chunks = splitTextSafely(clean, 150);
      if (chunks.length === 0) {
        if (onDone) onDone();
        return;
      }

      const myToken = tokenRef.current;
      setIsSpeaking(true);

      // Brief delay after cancel() avoids Chrome dropping the first chunk silently
      timerRef.current = setTimeout(() => {
        if (myToken === tokenRef.current) {
          speakChunks(chunks, 0, myToken, onDone);
        }
      }, 60);
    },
    [speakChunks, stopSpeaking, voiceSupported]
  );

  const replayQuestion = useCallback(() => {
    if (lastTextRef.current) {
      speakQuestion(lastTextRef.current, lastDoneRef.current);
    }
  }, [speakQuestion]);

  const clearError = useCallback(() => {
    setPlaybackError(null);
  }, []);

  return {
    isSpeaking,
    voiceSupported,
    playbackError,
    lastSpokenText,
    speakQuestion,
    replayQuestion,
    stopSpeaking,
    clearError
  };
}

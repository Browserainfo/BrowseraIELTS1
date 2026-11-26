/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { ListeningSection } from '../types';
import {
  LISTENING_FINAL_REVIEW_SECONDS,
  LISTENING_SECTION_CHECK_SECONDS,
  LISTENING_SECTION_PREP_SECONDS,
  NARRATOR_SPEECH_RATE,
  ListeningExamStage,
  buildSectionIntroNarration,
  buildSectionOutroNarration,
  buildSectionStartRecordingCue,
  getListeningQuestionRange,
  pickFemaleNarratorVoice,
  shouldStartListeningRecording
} from '../utils/listeningAudio';

export interface UseIeltsListeningFlowOptions {
  testId: string;
  sections: ListeningSection[];
  isActive: boolean;
  isTestSubmitted: boolean;
  onSyncSectionView: (sectionIndex: number) => void;
  onStartSectionAudio: () => void;
  onPauseSectionAudio: () => void;
  onResumeSectionAudio: () => void;
  onStopSectionAudio: () => void;
  onFinalReviewExpired: () => void;
}

export interface IeltsListeningFlowState {
  stage: ListeningExamStage;
  flowSectionIndex: number;
  isSequencePaused: boolean;
  prepSecondsRemaining: number;
  checkSecondsRemaining: number;
  finalReviewSecondsRemaining: number;
  narratorMessage: string | null;
  narratorSpeaking: boolean;
  canPlaySectionAudio: boolean;
  startExamSequence: (sectionIdx?: number, forceActive?: boolean) => void;
  notifySectionAudioCompleted: (completedSectionIndex: number) => void;
  pauseSequence: () => void;
  resumeSequence: () => void;
  stopSequence: () => void;
}

export function useIeltsListeningFlow({
  testId,
  sections,
  isActive,
  isTestSubmitted,
  onSyncSectionView,
  onStartSectionAudio,
  onPauseSectionAudio,
  onResumeSectionAudio,
  onStopSectionAudio,
  onFinalReviewExpired
}: UseIeltsListeningFlowOptions): IeltsListeningFlowState {
  const [stage, setStage] = useState<ListeningExamStage>('idle');
  const [flowSectionIndex, setFlowSectionIndex] = useState<number>(0);
  const [isSequencePaused, setIsSequencePaused] = useState<boolean>(false);
  const [prepSecondsRemaining, setPrepSecondsRemaining] = useState<number>(LISTENING_SECTION_PREP_SECONDS);
  const [checkSecondsRemaining, setCheckSecondsRemaining] = useState<number>(LISTENING_SECTION_CHECK_SECONDS);
  const [finalReviewSecondsRemaining, setFinalReviewSecondsRemaining] = useState<number>(LISTENING_FINAL_REVIEW_SECONDS);
  const [narratorMessage, setNarratorMessage] = useState<string | null>(null);
  const [narratorSpeaking, setNarratorSpeaking] = useState<boolean>(false);

  const stageRef = useRef<ListeningExamStage>('idle');
  const flowSectionIndexRef = useRef<number>(0);
  const isSequencePausedRef = useRef<boolean>(false);
  const prepSecondsRemainingRef = useRef<number>(LISTENING_SECTION_PREP_SECONDS);
  const checkSecondsRemainingRef = useRef<number>(LISTENING_SECTION_CHECK_SECONDS);
  const isActiveRef = useRef<boolean>(isActive);
  isActiveRef.current = isActive;

  const sectionsRef = useRef<ListeningSection[]>(sections);
  sectionsRef.current = sections;

  const onSyncSectionViewRef = useRef(onSyncSectionView);
  onSyncSectionViewRef.current = onSyncSectionView;
  const onStartSectionAudioRef = useRef(onStartSectionAudio);
  onStartSectionAudioRef.current = onStartSectionAudio;
  const onPauseSectionAudioRef = useRef(onPauseSectionAudio);
  onPauseSectionAudioRef.current = onPauseSectionAudio;
  const onResumeSectionAudioRef = useRef(onResumeSectionAudio);
  onResumeSectionAudioRef.current = onResumeSectionAudio;
  const onStopSectionAudioRef = useRef(onStopSectionAudio);
  onStopSectionAudioRef.current = onStopSectionAudio;
  const onFinalReviewExpiredRef = useRef(onFinalReviewExpired);
  onFinalReviewExpiredRef.current = onFinalReviewExpired;

  const sequenceTokenRef = useRef<number>(0);
  const voicesRef = useRef<SpeechSynthesisVoice[]>([]);
  const narratorUtteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const narratorFallbackTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const nextStepTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const sectionSwitchDelayTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const pendingLinesRef = useRef<string[]>([]);
  const pendingDoneCallbackRef = useRef<(() => void) | null>(null);
  const prepExpiredHandledTokenRef = useRef<number>(-1);
  const checkExpiredHandledTokenRef = useRef<number>(-1);
  const finalReviewSubmittedRef = useRef<boolean>(false);

  const updateStage = useCallback((next: ListeningExamStage) => {
    stageRef.current = next;
    setStage(next);
  }, []);

  const updateFlowSectionIndex = useCallback((nextIdx: number) => {
    flowSectionIndexRef.current = nextIdx;
    setFlowSectionIndex(nextIdx);
  }, []);

  const updatePrepSeconds = useCallback((nextSec: number) => {
    const safe = Math.max(0, Math.floor(nextSec));
    prepSecondsRemainingRef.current = safe;
    setPrepSecondsRemaining(safe);
  }, []);

  const updateCheckSeconds = useCallback((nextSec: number) => {
    const safe = Math.max(0, Math.floor(nextSec));
    checkSecondsRemainingRef.current = safe;
    setCheckSecondsRemaining(safe);
  }, []);

  const clearNarratorTimers = useCallback(() => {
    if (narratorFallbackTimerRef.current) {
      clearTimeout(narratorFallbackTimerRef.current);
      narratorFallbackTimerRef.current = null;
    }
    if (nextStepTimerRef.current) {
      clearTimeout(nextStepTimerRef.current);
      nextStepTimerRef.current = null;
    }
    if (sectionSwitchDelayTimerRef.current) {
      clearTimeout(sectionSwitchDelayTimerRef.current);
      sectionSwitchDelayTimerRef.current = null;
    }
  }, []);

  const cancelNarratorSpeech = useCallback(() => {
    narratorUtteranceRef.current = null;
    setNarratorSpeaking(false);
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore browser speech cancel errors
      }
    }
  }, []);

  // Refresh OS/browser voice list for female narrator selection (Windows Chrome/Edge voiceschanged)
  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    const synth = window.speechSynthesis;

    const refresh = () => {
      try {
        const list = synth.getVoices();
        if (Array.isArray(list) && list.length > 0) {
          voicesRef.current = list;
        }
      } catch {
        // Ignore
      }
    };

    refresh();
    if (typeof synth.addEventListener === 'function') {
      synth.addEventListener('voiceschanged', refresh);
      return () => synth.removeEventListener('voiceschanged', refresh);
    }
    return undefined;
  }, []);

  const speakNarratorLines = useCallback(
    (lines: string[], token: number, onComplete: () => void, allowInitialCancel: boolean = true) => {
      clearNarratorTimers();
      pendingLinesRef.current = [...lines];
      pendingDoneCallbackRef.current = onComplete;

      if (lines.length === 0) {
        setNarratorSpeaking(false);
        pendingDoneCallbackRef.current = null;
        nextStepTimerRef.current = setTimeout(() => {
          if (token !== sequenceTokenRef.current || isSequencePausedRef.current) return;
          onComplete();
        }, 350);
        return;
      }

      const speakAt = (idx: number, retryAttempt: number = 0) => {
        if (token !== sequenceTokenRef.current || isSequencePausedRef.current) return;

        if (idx >= lines.length) {
          narratorUtteranceRef.current = null;
          setNarratorSpeaking(false);
          pendingLinesRef.current = [];
          pendingDoneCallbackRef.current = null;
          nextStepTimerRef.current = setTimeout(() => {
            if (token !== sequenceTokenRef.current || isSequencePausedRef.current) return;
            onComplete();
          }, 500);
          return;
        }

        const currentLine = lines[idx];
        pendingLinesRef.current = lines.slice(idx);

        if (
          typeof window === 'undefined' ||
          !('speechSynthesis' in window) ||
          typeof SpeechSynthesisUtterance === 'undefined'
        ) {
          // Graceful headless / unsupported TTS fallback with natural reading cadence
          setNarratorSpeaking(true);
          const fallbackMs = Math.max(900, Math.min(3500, currentLine.length * 40));
          narratorFallbackTimerRef.current = setTimeout(() => {
            if (token !== sequenceTokenRef.current || isSequencePausedRef.current) return;
            speakAt(idx + 1, 0);
          }, fallbackMs);
          return;
        }

        const synth = window.speechSynthesis;
        try {
          const latest = synth.getVoices();
          if (Array.isArray(latest) && latest.length > 0) {
            voicesRef.current = latest;
          }
        } catch {
          // Ignore
        }

        const utterance = new SpeechSynthesisUtterance(currentLine);
        const { voice, isConfirmedFemale } = pickFemaleNarratorVoice(voicesRef.current);
        if (voice && retryAttempt === 0) {
          utterance.voice = voice;
          utterance.lang = voice.lang || 'en-GB';
        } else {
          utterance.lang = 'en-GB';
        }
        utterance.rate = NARRATOR_SPEECH_RATE;
        utterance.pitch = isConfirmedFemale ? 1.04 : 1.12;
        utterance.volume = 1.0;

        narratorUtteranceRef.current = utterance;
        setNarratorSpeaking(true);

        let settled = false;
        const finishLine = () => {
          if (settled) return;
          settled = true;
          if (narratorFallbackTimerRef.current) {
            clearTimeout(narratorFallbackTimerRef.current);
            narratorFallbackTimerRef.current = null;
          }
          narratorUtteranceRef.current = null;
          if (token !== sequenceTokenRef.current || isSequencePausedRef.current) return;
          nextStepTimerRef.current = setTimeout(() => {
            if (token !== sequenceTokenRef.current || isSequencePausedRef.current) return;
            speakAt(idx + 1, 0);
          }, 220);
        };

        utterance.onend = finishLine;
        utterance.onerror = () => {
          if (settled) return;
          settled = true;
          if (narratorFallbackTimerRef.current) {
            clearTimeout(narratorFallbackTimerRef.current);
            narratorFallbackTimerRef.current = null;
          }
          narratorUtteranceRef.current = null;
          if (token !== sequenceTokenRef.current || isSequencePausedRef.current) return;
          if (retryAttempt === 0) {
            nextStepTimerRef.current = setTimeout(() => {
              if (token !== sequenceTokenRef.current || isSequencePausedRef.current) return;
              speakAt(idx, 1);
            }, 220);
          } else {
            nextStepTimerRef.current = setTimeout(() => {
              if (token !== sequenceTokenRef.current || isSequencePausedRef.current) return;
              speakAt(idx + 1, 0);
            }, 220);
          }
        };

        // Upper-bound guard so silent/blocked browser TTS never stalls the 30s countdown indefinitely
        const maxGuardMs = Math.max(4500, Math.min(18000, currentLine.length * 115 + 2500));
        narratorFallbackTimerRef.current = setTimeout(() => {
          finishLine();
        }, maxGuardMs);

        try {
          synth.speak(utterance);
          if (synth.paused) {
            synth.resume();
          }
        } catch {
          finishLine();
        }
      };

      const dispatchFirst = () => {
        if (token !== sequenceTokenRef.current || isSequencePausedRef.current) return;
        speakAt(0, 0);
      };

      if (
        allowInitialCancel &&
        typeof window !== 'undefined' &&
        'speechSynthesis' in window &&
        (window.speechSynthesis.speaking || window.speechSynthesis.pending || window.speechSynthesis.paused)
      ) {
        try {
          window.speechSynthesis.cancel();
        } catch {
          // Ignore
        }
        nextStepTimerRef.current = setTimeout(dispatchFirst, 65);
        return;
      }

      dispatchFirst();
    },
    [clearNarratorTimers]
  );

  const enterReadingPrep = useCallback(
    (sectionIdx: number, token: number) => {
      if (token !== sequenceTokenRef.current || isSequencePausedRef.current) return;
      const { start, end } = getListeningQuestionRange(sectionIdx);
      prepExpiredHandledTokenRef.current = -1;
      updatePrepSeconds(LISTENING_SECTION_PREP_SECONDS);
      updateStage('reading_prep');
      setNarratorSpeaking(false);
      setNarratorMessage(
        `Preparation time: Read Questions ${start}–${end}. Recording begins automatically at 00:00.`
      );
    },
    [updatePrepSeconds, updateStage]
  );

  const startSectionIntro = useCallback(
    (sectionIdx: number = 0, forceActive: boolean = false) => {
      if (!forceActive && !isActiveRef.current) return;

      const totalSections = Math.max(1, sectionsRef.current.length || 4);
      const boundedIdx = Math.max(0, Math.min(totalSections - 1, sectionIdx));
      const token = ++sequenceTokenRef.current;

      clearNarratorTimers();
      isSequencePausedRef.current = false;
      setIsSequencePaused(false);
      prepExpiredHandledTokenRef.current = -1;
      updateFlowSectionIndex(boundedIdx);
      updatePrepSeconds(LISTENING_SECTION_PREP_SECONDS);
      updateStage('intro');

      onSyncSectionViewRef.current(boundedIdx);

      const section = sectionsRef.current[boundedIdx];
      const { start, end } = getListeningQuestionRange(boundedIdx);
      setNarratorMessage(
        `Female Examiner: Introducing Section ${boundedIdx + 1} (Questions ${start}–${end})...`
      );

      const introLines = buildSectionIntroNarration(
        boundedIdx + 1,
        totalSections,
        section?.audioScenario
      );

      speakNarratorLines(introLines, token, () => {
        enterReadingPrep(boundedIdx, token);
      });
    },
    [clearNarratorTimers, enterReadingPrep, speakNarratorLines, updateFlowSectionIndex, updatePrepSeconds, updateStage]
  );

  const beginSectionAudio = useCallback(
    (sectionIdx: number, token: number) => {
      if (token !== sequenceTokenRef.current || isSequencePausedRef.current) return;
      // Enforce strict guard: never begin recording while prep countdown > 0
      if (!shouldStartListeningRecording('playing_section', prepSecondsRemainingRef.current)) {
        return;
      }
      const { start, end } = getListeningQuestionRange(sectionIdx);
      updateStage('playing_section');
      setNarratorSpeaking(false);
      setNarratorMessage(`Now playing Section ${sectionIdx + 1} recording (Questions ${start}–${end}).`);
      onStartSectionAudioRef.current();
    },
    [updateStage]
  );

  const enterStartingRecordingCue = useCallback(
    (sectionIdx: number) => {
      const token = ++sequenceTokenRef.current;
      const { start, end } = getListeningQuestionRange(sectionIdx);
      updateStage('starting_recording');
      setNarratorMessage(`Female Examiner: Now listen carefully and answer Questions ${start}–${end}.`);
      const cueLines = buildSectionStartRecordingCue(sectionIdx + 1);
      speakNarratorLines(cueLines, token, () => {
        beginSectionAudio(sectionIdx, token);
      });
    },
    [beginSectionAudio, speakNarratorLines, updateStage]
  );

  const enterCheckingAnswers = useCallback(
    (completedSectionIndex: number, token: number) => {
      if (token !== sequenceTokenRef.current || isSequencePausedRef.current) return;
      const finishedSecNum = completedSectionIndex + 1;
      const { start, end } = getListeningQuestionRange(completedSectionIndex);
      const nextSecNum = finishedSecNum + 1;
      checkExpiredHandledTokenRef.current = -1;
      updateCheckSeconds(LISTENING_SECTION_CHECK_SECONDS);
      updateStage('checking_answers');
      setNarratorSpeaking(false);
      setNarratorMessage(
        `Checking time: Review your answers for Section ${finishedSecNum} (Questions ${start}–${end}). Section ${nextSecNum} begins automatically at 00:00.`
      );
    },
    [updateCheckSeconds, updateStage]
  );

  const notifySectionAudioCompleted = useCallback(
    (completedSectionIndex: number) => {
      const totalSections = Math.max(1, sectionsRef.current.length || 4);
      const token = ++sequenceTokenRef.current;
      clearNarratorTimers();
      isSequencePausedRef.current = false;
      setIsSequencePaused(false);

      const finishedSecNum = completedSectionIndex + 1;
      const { start, end } = getListeningQuestionRange(completedSectionIndex);

      if (completedSectionIndex + 1 < totalSections) {
        const nextIdx = completedSectionIndex + 1;
        const nextRange = getListeningQuestionRange(nextIdx);
        updateStage('outro_transition');
        setNarratorMessage(
          `Section ${finishedSecNum} complete (Questions ${start}–${end}). Answer checking pause before Section ${nextIdx + 1} (Questions ${nextRange.start}–${nextRange.end})...`
        );

        const outroLines = buildSectionOutroNarration(finishedSecNum, totalSections);
        speakNarratorLines(outroLines, token, () => {
          enterCheckingAnswers(completedSectionIndex, token);
        });
      } else {
        finalReviewSubmittedRef.current = false;
        setFinalReviewSecondsRemaining(LISTENING_FINAL_REVIEW_SECONDS);
        updateStage('final_review');
        setNarratorMessage(
          'End of Section 4 and end of the Listening test. You have 2 minutes to review all your answers before submission.'
        );

        const finalLines = buildSectionOutroNarration(finishedSecNum, totalSections);
        speakNarratorLines(finalLines, token, () => {
          setNarratorSpeaking(false);
        });
      }
    },
    [clearNarratorTimers, enterCheckingAnswers, speakNarratorLines, updateStage]
  );

  const pauseSequence = useCallback(() => {
    const currentStage = stageRef.current;
    if (currentStage === 'idle') return;

    isSequencePausedRef.current = true;
    setIsSequencePaused(true);
    sequenceTokenRef.current += 1;
    clearNarratorTimers();

    if (currentStage === 'playing_section') {
      onPauseSectionAudioRef.current();
    } else {
      cancelNarratorSpeech();
    }
  }, [cancelNarratorSpeech, clearNarratorTimers]);

  const resumeSequence = useCallback(() => {
    const currentStage = stageRef.current;
    if (currentStage === 'idle') {
      startSectionIntro(flowSectionIndexRef.current, true);
      return;
    }

    isSequencePausedRef.current = false;
    setIsSequencePaused(false);

    if (currentStage === 'playing_section') {
      onResumeSectionAudioRef.current();
      return;
    }

    if (
      currentStage === 'reading_prep' ||
      currentStage === 'checking_answers' ||
      currentStage === 'final_review'
    ) {
      return;
    }

    const token = ++sequenceTokenRef.current;
    const remainingLines = pendingLinesRef.current;
    const doneCb = pendingDoneCallbackRef.current;

    if (remainingLines.length > 0 && doneCb) {
      speakNarratorLines(remainingLines, token, doneCb);
    } else if (currentStage === 'intro') {
      startSectionIntro(flowSectionIndexRef.current, true);
    } else if (currentStage === 'starting_recording') {
      enterStartingRecordingCue(flowSectionIndexRef.current);
    } else if (currentStage === 'outro_transition') {
      const nextIdx = flowSectionIndexRef.current + 1;
      if (nextIdx < sectionsRef.current.length) {
        enterCheckingAnswers(flowSectionIndexRef.current, token);
      } else {
        updateStage('final_review');
      }
    }
  }, [
    enterCheckingAnswers,
    enterStartingRecordingCue,
    speakNarratorLines,
    startSectionIntro,
    updateStage
  ]);

  const stopSequence = useCallback(() => {
    sequenceTokenRef.current += 1;
    clearNarratorTimers();
    cancelNarratorSpeech();
    pendingLinesRef.current = [];
    pendingDoneCallbackRef.current = null;
    isSequencePausedRef.current = false;
    setIsSequencePaused(false);
    setNarratorMessage(null);
    updatePrepSeconds(LISTENING_SECTION_PREP_SECONDS);
    updateCheckSeconds(LISTENING_SECTION_CHECK_SECONDS);
    setFinalReviewSecondsRemaining(LISTENING_FINAL_REVIEW_SECONDS);
    updateStage('idle');
    onStopSectionAudioRef.current();
  }, [cancelNarratorSpeech, clearNarratorTimers, updateCheckSeconds, updatePrepSeconds, updateStage]);

  // 30-second Question Reading Countdown ticker (strictly holds recording until 00:00)
  useEffect(() => {
    if (!isActive || isTestSubmitted || isSequencePaused || stage !== 'reading_prep') return;

    if (prepSecondsRemaining <= 0) {
      if (prepExpiredHandledTokenRef.current !== sequenceTokenRef.current) {
        prepExpiredHandledTokenRef.current = sequenceTokenRef.current;
        enterStartingRecordingCue(flowSectionIndexRef.current);
      }
      return;
    }

    const timer = setInterval(() => {
      if (isSequencePausedRef.current) return;
      setPrepSecondsRemaining(prev => {
        const next = Math.max(0, prev - 1);
        prepSecondsRemainingRef.current = next;
        return next;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [enterStartingRecordingCue, isActive, isSequencePaused, isTestSubmitted, prepSecondsRemaining, stage]);

  // 30-second Post-Section Answer Checking Countdown ticker (Sections 1–3)
  useEffect(() => {
    if (!isActive || isTestSubmitted || isSequencePaused || stage !== 'checking_answers') return;

    if (checkSecondsRemaining <= 0) {
      if (checkExpiredHandledTokenRef.current !== sequenceTokenRef.current) {
        checkExpiredHandledTokenRef.current = sequenceTokenRef.current;
        const totalSections = Math.max(1, sectionsRef.current.length || 4);
        const nextIdx = flowSectionIndexRef.current + 1;
        if (nextIdx < totalSections) {
          updateFlowSectionIndex(nextIdx);
          onSyncSectionViewRef.current(nextIdx);
          startSectionIntro(nextIdx, true);
        }
      }
      return;
    }

    const timer = setInterval(() => {
      if (isSequencePausedRef.current) return;
      setCheckSecondsRemaining(prev => {
        const next = Math.max(0, prev - 1);
        checkSecondsRemainingRef.current = next;
        return next;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [checkSecondsRemaining, isActive, isSequencePaused, isTestSubmitted, stage, startSectionIntro, updateFlowSectionIndex]);

  // Final 2-minute Review Countdown after Section 4 completes
  useEffect(() => {
    if (!isActive || isTestSubmitted || isSequencePaused || stage !== 'final_review') return;

    if (finalReviewSecondsRemaining <= 0) {
      if (!finalReviewSubmittedRef.current) {
        finalReviewSubmittedRef.current = true;
        onFinalReviewExpiredRef.current();
      }
      return;
    }

    const timer = setInterval(() => {
      if (isSequencePausedRef.current) return;
      setFinalReviewSecondsRemaining(prev => Math.max(0, prev - 1));
    }, 1000);

    return () => clearInterval(timer);
  }, [finalReviewSecondsRemaining, isActive, isSequencePaused, isTestSubmitted, stage]);

  // Reset sequence cleanly if testId changes
  useEffect(() => {
    sequenceTokenRef.current += 1;
    clearNarratorTimers();
    cancelNarratorSpeech();
    pendingLinesRef.current = [];
    pendingDoneCallbackRef.current = null;
    isSequencePausedRef.current = false;
    setIsSequencePaused(false);
    setNarratorMessage(null);
    finalReviewSubmittedRef.current = false;
    updateFlowSectionIndex(0);
    updatePrepSeconds(LISTENING_SECTION_PREP_SECONDS);
    updateCheckSeconds(LISTENING_SECTION_CHECK_SECONDS);
    setFinalReviewSecondsRemaining(LISTENING_FINAL_REVIEW_SECONDS);
    updateStage('idle');
  }, [cancelNarratorSpeech, clearNarratorTimers, testId, updateCheckSeconds, updateFlowSectionIndex, updatePrepSeconds, updateStage]);

  // Stop narrator & timers if module transitions from active -> inactive or exam is submitted
  const wasActiveRef = useRef<boolean>(false);
  useEffect(() => {
    const becameInactive = wasActiveRef.current && !isActive;
    wasActiveRef.current = isActive;
    if (becameInactive || isTestSubmitted) {
      sequenceTokenRef.current += 1;
      clearNarratorTimers();
      cancelNarratorSpeech();
    }
  }, [cancelNarratorSpeech, clearNarratorTimers, isActive, isTestSubmitted]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      sequenceTokenRef.current += 1;
      clearNarratorTimers();
      cancelNarratorSpeech();
    };
  }, [cancelNarratorSpeech, clearNarratorTimers]);

  return {
    stage,
    flowSectionIndex,
    isSequencePaused,
    prepSecondsRemaining,
    checkSecondsRemaining,
    finalReviewSecondsRemaining,
    narratorMessage,
    narratorSpeaking,
    canPlaySectionAudio: shouldStartListeningRecording(stage, prepSecondsRemaining) && !isSequencePaused,
    startExamSequence: startSectionIntro,
    notifySectionAudioCompleted,
    pauseSequence,
    resumeSequence,
    stopSequence
  };
}

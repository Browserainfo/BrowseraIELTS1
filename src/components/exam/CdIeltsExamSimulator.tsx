/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { 
  Clock, 
  HelpCircle, 
  Volume2, 
  Play, 
  Pause,
  Square,
  Mic, 
  MicOff, 
  Flag, 
  ChevronLeft, 
  ChevronRight, 
  CheckCircle, 
  Sparkles,
  Maximize2,
  X,
  BookOpen,
  Headphones,
  FileEdit,
  Radio,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { 
  User, 
  ReadingTest, 
  ListeningTest, 
  WritingTask, 
  SpeakingTest, 
  ExamModule, 
  MockModuleKey,
  TestSubmission,
  QuestionItem
} from '../../types';
import { DataService } from '../../services/dataService';
import { apiService } from '../../services/apiService';
import { evaluateCombinedWritingSubmission, evaluateSpeakingSubmission, transcribeSpeakingClip } from '../../services/aiEvaluationService';
import { speechService } from '../../services/speechService';
import { PreTestAudioCheckModal } from '../common/PreTestAudioCheckModal';
import { findTestById } from '../../data/tests';
import { 
  getAcademicReadingBand, 
  getGeneralReadingBand, 
  getListeningBand, 
  evaluateAnswer,
  getEffectiveQuestionWordLimit
} from '../../utils/ieltsScoring';
import { useListeningAudioPlayer } from '../../hooks/useListeningAudioPlayer';
import { useIeltsListeningFlow } from '../../hooks/useIeltsListeningFlow';
import { useIeltsWritingFlow } from '../../hooks/useIeltsWritingFlow';
import { useExaminerVoice } from '../../hooks/useExaminerVoice';
import { formatAudioTime, getListeningQuestionRange, estimateTotalListeningExamSeconds, LISTENING_SECTION_PREP_SECONDS, LISTENING_SECTION_CHECK_SECONDS } from '../../utils/listeningAudio';
import { findPassageIndexForQuestion, getPassageQuestionRange } from '../../utils/readingPassages';
import { WRITING_TOTAL_SECONDS } from '../../utils/writingSession';
import {
  SPEAKING_PART2_MAX_SECONDS,
  SPEAKING_PART2_PREP_SECONDS,
  SpeakingResponseItem,
  SpeakingStage,
  buildExaminerSpokenPrompt,
  buildSpeakingSteps,
  canAdvanceSpeakingStep,
  consolidateSpeakingSubmissionData
} from '../../utils/speakingSession';
import { SpeakingExamPanel } from './SpeakingExamPanel';
import { AcademicWritingVisual } from './AcademicWritingVisual';

export interface MockExamSimulatorContext {
  mockAssignmentId: string;
  mockTestId: string;
  mockTitle: string;
  mockNumber: number;
  stageIndex: number;
  totalStages: number;
  completedModules: MockModuleKey[];
  initialDraft?: any;
  onDraftChange?: (draft: any) => void;
}

interface CdIeltsExamSimulatorProps {
  currentUser: User;
  initialModule?: ExamModule;
  testId?: string;
  assignmentId?: string;
  mockContext?: MockExamSimulatorContext;
  onExit: () => void;
  onTestCompleted: (
    submission: TestSubmission,
    meta?: { assignment?: any; consolidatedSubmission?: TestSubmission }
  ) => void;
}

export const CdIeltsExamSimulator: React.FC<CdIeltsExamSimulatorProps> = ({
  currentUser,
  initialModule = 'reading',
  testId,
  assignmentId,
  mockContext,
  onExit,
  onTestCompleted
}) => {
  const isLockedAssignedMode = Boolean(mockContext || testId || assignmentId || (currentUser as any)?.role === 'student');
  const specificTest = testId ? findTestById(testId) : undefined;
  const initialResolvedModule: ExamModule = specificTest?.module && ['reading', 'listening', 'writing', 'speaking'].includes(specificTest.module.toLowerCase())
    ? (specificTest.module.toLowerCase() as ExamModule)
    : initialModule;

  const hasValidAssignedPayload = !isLockedAssignedMode ? true : Boolean(
    specificTest && (
      (initialResolvedModule === 'reading' && (specificTest.readingData || specificTest.readingTest)) ||
      (initialResolvedModule === 'listening' && (specificTest.listeningData || specificTest.listeningTest)) ||
      (initialResolvedModule === 'writing' && (Boolean(specificTest.writingTasks?.length) || specificTest.writingData || specificTest.writingTask)) ||
      (initialResolvedModule === 'speaking' && (specificTest.speakingData || specificTest.speakingTest))
    )
  );

  const assignedLoadError: string | null = isLockedAssignedMode && !hasValidAssignedPayload
    ? (!testId
        ? 'No assigned test ID was provided for this exam session. Please launch a test from your dashboard.'
        : !specificTest
          ? `Assigned test "${testId}" could not be found. Please contact your trainer.`
          : `Assigned test "${specificTest.title}" does not contain valid ${initialResolvedModule} content.`)
    : null;

  const [activeModule, setActiveModule] = useState<ExamModule>(initialResolvedModule);

  // Exam Category Determination (Academic vs General Training)
  const isGeneralTraining = (currentUser as any).courseType === 'ielts_general' ||
    Boolean((currentUser as any).course && (currentUser as any).course.toLowerCase().includes('general')) ||
    (specificTest as any)?.courseType === 'ielts_general' ||
    (specificTest as any)?.courseType === 'CD-IELTS General Training';

  // Appearance & Accessibility (Official CD-IELTS settings)
  const [fontSize, setFontSize] = useState<'standard' | 'large' | 'extralarge'>('standard');
  const [contrastTheme, setContrastTheme] = useState<'standard' | 'yellow_black' | 'blue_black'>('standard');

  // Test data sources (Separate Academic and GT Banks)
  const readingTests = DataService.getReadingTests();
  const gtReadingTests = DataService.getGtReadingTests();
  const defaultReadingTest = isGeneralTraining ? (gtReadingTests[0] || readingTests[0]) : readingTests[0];
  const currentReadingTest: ReadingTest = (specificTest && (specificTest.readingData || specificTest.readingTest)) || defaultReadingTest;

  const listeningTests = DataService.getListeningTests();
  const currentListeningTest: ListeningTest = (specificTest && (specificTest.listeningData || specificTest.listeningTest)) || listeningTests[0];

  const academicWritingTests = DataService.getWritingTests();
  const gtWritingTests = DataService.getGtWritingTests();
  const defaultWritingTest = isGeneralTraining
    ? (gtWritingTests[0] || academicWritingTests[0])
    : academicWritingTests[0];
  const currentWritingTestItem =
    (specificTest && specificTest.module?.toLowerCase() === 'writing' ? specificTest : undefined) ||
    defaultWritingTest;
  const fallbackTask1: WritingTask = {
    id: `${currentWritingTestItem?.id || 'writing_default'}_t1`,
    taskNumber: 1,
    title: isGeneralTraining ? 'General Training Task 1 Letter' : 'Academic Writing Task 1 Report',
    courseType: isGeneralTraining ? 'ielts_general' : 'ielts_academic',
    prompt: currentWritingTestItem?.writingData?.prompt || '',
    minWords: 150,
    suggestedMinutes: 20,
  };
  const fallbackTask2: WritingTask = {
    id: `${currentWritingTestItem?.id || 'writing_default'}_t2`,
    taskNumber: 2,
    title: isGeneralTraining ? 'General Training Task 2 Essay' : 'Academic Writing Task 2 Essay',
    courseType: isGeneralTraining ? 'ielts_general' : 'ielts_academic',
    prompt: currentWritingTestItem?.writingData?.prompt || '',
    minWords: 250,
    suggestedMinutes: 40,
  };
  const resolvedWritingTasks: [WritingTask, WritingTask] = currentWritingTestItem?.writingTasks
    ? currentWritingTestItem.writingTasks
    : currentWritingTestItem?.writingData?.taskNumber === 1
      ? [currentWritingTestItem.writingData, fallbackTask2]
      : [fallbackTask1, currentWritingTestItem?.writingData || currentWritingTestItem?.writingTask || fallbackTask2];
  const writingTask1 = resolvedWritingTasks[0];
  const writingTask2 = resolvedWritingTasks[1];

  const speakingTest: SpeakingTest = (specificTest && (specificTest.speakingData || specificTest.speakingTest)) || DataService.getSpeakingTest();

  // Test Execution State (hydrated from mock draft on crash/refresh recovery if present)
  const initialDraft = mockContext?.initialDraft;
  const [userAnswers, setUserAnswers] = useState<Record<number, string>>(() =>
    initialDraft?.userAnswers && typeof initialDraft.userAnswers === 'object' ? initialDraft.userAnswers : {}
  );
  const [flaggedQuestions, setFlaggedQuestions] = useState<Record<number, boolean>>(() =>
    initialDraft?.flaggedQuestions && typeof initialDraft.flaggedQuestions === 'object' ? initialDraft.flaggedQuestions : {}
  );
  const [activeQuestionNumber, setActiveQuestionNumber] = useState<number>(() =>
    typeof initialDraft?.activeQuestionNumber === 'number' && initialDraft.activeQuestionNumber >= 1
      ? initialDraft.activeQuestionNumber
      : 1
  );
  const [task1Essay, setTask1Essay] = useState<string>(() =>
    typeof initialDraft?.task1Essay === 'string' ? initialDraft.task1Essay : ''
  );
  const [task2Essay, setTask2Essay] = useState<string>(() =>
    typeof initialDraft?.task2Essay === 'string' ? initialDraft.task2Essay : ''
  );
  
  // Official IELTS Timers (60m for Reading/Writing, dynamic ~30m+ for full 4-section Listening, 15m for Speaking)
  const initialDuration = initialResolvedModule === 'listening'
    ? estimateTotalListeningExamSeconds(currentListeningTest.sections)
    : initialResolvedModule === 'speaking'
      ? 15 * 60
      : WRITING_TOTAL_SECONDS;
  const [secondsRemaining, setSecondsRemaining] = useState<number>(() => {
    const saved = initialDraft?.secondsRemaining;
    if (typeof saved === 'number' && Number.isFinite(saved) && saved > 0) {
      return Math.min(initialDuration, Math.max(30, Math.round(saved)));
    }
    return initialDuration;
  });
  const [isTestSubmitted, setIsTestSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  // Active Passage / Section Navigation
  const [activeReadingPassageIndex, setActiveReadingPassageIndex] = useState<number>(0);
  const [activeListeningSectionIndex, setActiveListeningSectionIndex] = useState<number>(0);
  const [playingListeningSectionIndex, setPlayingListeningSectionIndex] = useState<number>(0);

  // Pre-test Audio Device Check State
  const [pendingAudioCheckModule, setPendingAudioCheckModule] = useState<'listening' | 'speaking' | null>(
    !assignedLoadError && initialResolvedModule === 'listening' ? 'listening' : !assignedLoadError && initialResolvedModule === 'speaking' ? 'speaking' : null
  );
  const [verifiedAudioModules, setVerifiedAudioModules] = useState<{ listening: boolean; speaking: boolean }>({
    listening: false,
    speaking: false,
  });

  const currentPassages = currentReadingTest.passages || [
    {
      passageNumber: 1,
      title: currentReadingTest.passageTitle,
      subtitle: currentReadingTest.passageSubtitle,
      text: currentReadingTest.passageText,
      questions: currentReadingTest.questions
    }
  ];

  // Viewed section (questions pane) vs actively playing audio section (prevents mid-section audio cutoffs)
  const activeListeningSection = currentListeningTest.sections[activeListeningSectionIndex] || currentListeningTest.sections[0];
  const playingListeningSection = currentListeningTest.sections[playingListeningSectionIndex] || currentListeningTest.sections[0];
  const listeningSectionKey = `${currentListeningTest.id}_sec_${playingListeningSectionIndex}`;
  const completedListeningSectionsRef = useRef<Record<string, boolean>>({});
  const [completedListeningSections, setCompletedListeningSections] = useState<Record<string, boolean>>({});
  const [sectionTransitionNotice, setSectionTransitionNotice] = useState<string | null>(null);
  const notifyListeningAudioCompletedRef = useRef<(completedIdx: number) => void>(() => {});

  // Reliable Listening audio playback with Play/Pause/Resume/Stop, recovery & single-play per section
  const listeningPlayer = useListeningAudioPlayer({
    sectionKey: listeningSectionKey,
    transcript: playingListeningSection?.transcript || '',
    audioScenario: playingListeningSection?.audioScenario,
    audioDurationSeconds: playingListeningSection?.audioDurationSeconds || 180,
    audioUrl: (currentListeningTest as any).audioSimulatedUrl,
    isActive: !assignedLoadError && !isTestSubmitted && activeModule === 'listening' && pendingAudioCheckModule === null,
    singlePlay: true,
    isLockedCompleted: Boolean(completedListeningSections[listeningSectionKey]),
    onSectionCompleted: (completedKey) => {
      completedListeningSectionsRef.current = { ...completedListeningSectionsRef.current, [completedKey]: true };
      setCompletedListeningSections(prev => (prev[completedKey] ? prev : { ...prev, [completedKey]: true }));

      const match = completedKey.match(/_sec_(\d+)$/);
      const finishedIdx = match ? parseInt(match[1], 10) : playingListeningSectionIndex;
      setSectionTransitionNotice(null);
      notifyListeningAudioCompletedRef.current(finishedIdx);
    }
  });

  // Speaking 3-part state machine, examiner voice & per-question audio capture
  const speakingSteps = React.useMemo(() => buildSpeakingSteps(speakingTest), [speakingTest]);
  const [speakingStage, setSpeakingStage] = useState<SpeakingStage>('welcome');
  const [speakingStepIndex, setSpeakingStepIndex] = useState<number>(0);
  const [speakingResponses, setSpeakingResponses] = useState<Record<string, SpeakingResponseItem>>({});
  const speakingResponsesRef = useRef<Record<string, SpeakingResponseItem>>({});
  speakingResponsesRef.current = speakingResponses;
  const [speakingRecordingElapsed, setSpeakingRecordingElapsed] = useState<number>(0);
  const speakingRecordingDurationRef = useRef<number>(0);
  const speakingRecordTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const [part2PrepSecondsRemaining, setPart2PrepSecondsRemaining] = useState<number>(SPEAKING_PART2_PREP_SECONDS);
  const [part2SpeakSecondsRemaining, setPart2SpeakSecondsRemaining] = useState<number>(SPEAKING_PART2_MAX_SECONDS);
  const [part2Notes, setPart2Notes] = useState<string>(() =>
    typeof initialDraft?.part2Notes === 'string' ? initialDraft.part2Notes : ''
  );
  const [speakingVolume, setSpeakingVolume] = useState<number>(0);
  const [replayingSpeakingStepId, setReplayingSpeakingStepId] = useState<string | null>(null);
  const [speakingStepGuardError, setSpeakingStepGuardError] = useState<string | null>(null);
  const activeSpeakingStepIdRef = useRef<string | null>(null);
  const liveStepTranscriptRef = useRef<string>('');
  const studentReplayAudioRef = useRef<HTMLAudioElement | null>(null);
  const pendingTranscriptionsRef = useRef<Promise<void>[]>([]);
  const examinerVoice = useExaminerVoice();

  // Dedicated container refs for isolated question scrolling
  const readingQuestionsRef = useRef<HTMLDivElement>(null);
  const listeningQuestionsRef = useRef<HTMLDivElement>(null);

  const scrollToQuestion = (qNum: number, explicitModule?: ExamModule) => {
    setActiveQuestionNumber(qNum);
    const mod = explicitModule || activeModule;
    const container = mod === 'reading' ? readingQuestionsRef.current : listeningQuestionsRef.current;
    const anchorId = mod === 'reading' ? `q_anchor_${qNum}` : `lq_anchor_${qNum}`;
    const target = document.getElementById(anchorId);
    if (container && target) {
      const containerRect = container.getBoundingClientRect();
      const targetRect = target.getBoundingClientRect();
      const targetScrollTop = container.scrollTop + (targetRect.top - containerRect.top) - 16;
      container.scrollTo({ top: Math.max(0, targetScrollTop), behavior: 'smooth' });
    }
  };

  // Auto-submit guard & Countdown timer (pauses while pre-test hardware check is active)
  const autoSubmittedOnExpiryRef = useRef(false);
  const handleSubmitTestRef = useRef<() => Promise<void>>(async () => {});

  // Official 4-section IELTS Listening examiner narration, 30s reading prep countdown & final review controller
  const listeningFlow = useIeltsListeningFlow({
    testId: currentListeningTest.id,
    sections: currentListeningTest.sections,
    isActive: !assignedLoadError && !isTestSubmitted && activeModule === 'listening' && pendingAudioCheckModule === null,
    isTestSubmitted,
    onSyncSectionView: (nextSectionIdx) => {
      setSectionTransitionNotice(null);
      setPlayingListeningSectionIndex(nextSectionIdx);
      setActiveListeningSectionIndex(nextSectionIdx);
      scrollToQuestion(nextSectionIdx * 10 + 1, 'listening');
    },
    onStartSectionAudio: () => {
      listeningPlayer.startPlayback();
    },
    onPauseSectionAudio: () => {
      listeningPlayer.pausePlayback();
    },
    onResumeSectionAudio: () => {
      listeningPlayer.resumePlayback();
    },
    onStopSectionAudio: () => {
      listeningPlayer.stopPlayback();
    },
    onFinalReviewExpired: () => {
      if (!autoSubmittedOnExpiryRef.current) {
        autoSubmittedOnExpiryRef.current = true;
        void handleSubmitTestRef.current();
      }
    }
  });
  notifyListeningAudioCompletedRef.current = listeningFlow.notifySectionAudioCompleted;

  const isListeningPausedOrRecovering =
    activeModule === 'listening' &&
    (listeningFlow.isSequencePaused ||
      listeningPlayer.status === 'paused' ||
      listeningPlayer.status === 'recovering' ||
      listeningPlayer.status === 'error');

  const isListeningActivelyRunning =
    activeModule === 'listening' &&
    listeningFlow.stage !== 'idle' &&
    listeningFlow.stage !== 'final_review';

  const writingFlow = useIeltsWritingFlow({
    sessionKey: `${mockContext?.mockAssignmentId || 'standalone'}_${currentWritingTestItem?.id || 'default_writing'}`,
    isActive: !assignedLoadError && !isTestSubmitted && activeModule === 'writing',
    isTestSubmitted,
    initialState: initialDraft?.writingSession,
    onOverallTimeExpired: () => {
      if (!autoSubmittedOnExpiryRef.current) {
        autoSubmittedOnExpiryRef.current = true;
        void handleSubmitTestRef.current();
      }
    },
  });

  // Persist mid-module draft progress for crash/refresh recovery inside Complete Mock tests
  const onDraftChangeRef = useRef(mockContext?.onDraftChange);
  onDraftChangeRef.current = mockContext?.onDraftChange;
  useEffect(() => {
    if (!onDraftChangeRef.current || isTestSubmitted || assignedLoadError) return;
    const timer = setTimeout(() => {
      onDraftChangeRef.current?.({
        userAnswers,
        flaggedQuestions,
        activeQuestionNumber,
        task1Essay,
        task2Essay,
        part2Notes,
        secondsRemaining,
        writingSession:
          activeModule === 'writing'
            ? {
                activeTask: writingFlow.activeTask,
                overallSecondsRemaining: writingFlow.overallSecondsRemaining,
                task1SecondsRemaining: writingFlow.task1SecondsRemaining,
                task2SecondsRemaining: writingFlow.task2SecondsRemaining,
                task1Completed: writingFlow.task1Completed,
                task2Started: writingFlow.task2Started,
              }
            : undefined,
        updatedAt: Date.now(),
      });
    }, 700);
    return () => clearTimeout(timer);
  }, [
    userAnswers,
    flaggedQuestions,
    activeQuestionNumber,
    task1Essay,
    task2Essay,
    part2Notes,
    secondsRemaining,
    activeModule,
    writingFlow.activeTask,
    writingFlow.overallSecondsRemaining,
    writingFlow.task1SecondsRemaining,
    writingFlow.task2SecondsRemaining,
    writingFlow.task1Completed,
    writingFlow.task2Started,
    isTestSubmitted,
    assignedLoadError,
  ]);

  useEffect(() => {
    if (
      assignedLoadError ||
      secondsRemaining <= 0 ||
      isTestSubmitted ||
      pendingAudioCheckModule !== null ||
      isListeningPausedOrRecovering ||
      activeModule === 'writing'
    ) {
      return;
    }
    const timer = setInterval(() => {
      setSecondsRemaining(prev => {
        const next = Math.max(0, prev - 1);
        if (next === 0 && isListeningActivelyRunning) {
          return 1;
        }
        return next;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [assignedLoadError, secondsRemaining, isTestSubmitted, pendingAudioCheckModule, isListeningPausedOrRecovering, isListeningActivelyRunning, activeModule]);

  useEffect(() => {
    if (
      secondsRemaining <= 0 &&
      !assignedLoadError &&
      !isTestSubmitted &&
      !isSubmitting &&
      pendingAudioCheckModule === null &&
      !isListeningActivelyRunning &&
      activeModule !== 'writing' &&
      !autoSubmittedOnExpiryRef.current
    ) {
      autoSubmittedOnExpiryRef.current = true;
      void handleSubmitTestRef.current();
    }
  }, [secondsRemaining, assignedLoadError, isTestSubmitted, isSubmitting, pendingAudioCheckModule, isListeningActivelyRunning, activeModule]);

  // Synchronize active passage/section when activeQuestionNumber changes (supports GT 1-14/15-27/28-40 & Academic 1-13/14-26/27-40)
  useEffect(() => {
    if (activeModule === 'reading') {
      setActiveReadingPassageIndex(findPassageIndexForQuestion(currentPassages, activeQuestionNumber));
    } else if (activeModule === 'listening') {
      const sectionIdx = Math.min(3, Math.floor((activeQuestionNumber - 1) / 10));
      setActiveListeningSectionIndex(sectionIdx);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeQuestionNumber, activeModule, currentReadingTest.id]);

  // Handle module switching with hardware check gating (locked when in assigned test mode)
  const handleSelectModule = (mod: ExamModule) => {
    if (isLockedAssignedMode && mod !== initialResolvedModule) {
      return;
    }
    if (mod === 'listening' && !verifiedAudioModules.listening) {
      setPendingAudioCheckModule('listening');
      return;
    }
    if (mod === 'speaking' && !verifiedAudioModules.speaking) {
      setPendingAudioCheckModule('speaking');
      return;
    }
    setActiveModule(mod);
    setActiveQuestionNumber(1);
  };

  const handleAudioCheckPassed = () => {
    if (pendingAudioCheckModule === 'listening') {
      setVerifiedAudioModules(prev => ({ ...prev, listening: true }));
      setActiveModule('listening');
      setPendingAudioCheckModule(null);
      if (listeningFlow.stage === 'idle' && !completedListeningSections[`${currentListeningTest.id}_sec_0`]) {
        listeningFlow.startExamSequence(0, true);
      }
      return;
    } else if (pendingAudioCheckModule === 'speaking') {
      setVerifiedAudioModules(prev => ({ ...prev, speaking: true }));
      setActiveModule('speaking');
    }
    setPendingAudioCheckModule(null);
  };

  const handleAudioCheckCancelled = () => {
    if ((initialResolvedModule === 'listening' || initialResolvedModule === 'speaking') && !verifiedAudioModules[initialResolvedModule]) {
      onExit();
    } else {
      setPendingAudioCheckModule(null);
    }
  };

  const stopStudentAudioReplay = () => {
    if (studentReplayAudioRef.current) {
      try {
        studentReplayAudioRef.current.pause();
        studentReplayAudioRef.current.onended = null;
        studentReplayAudioRef.current.onerror = null;
      } catch {
        // Ignore audio cleanup error
      }
      studentReplayAudioRef.current = null;
    }
    setReplayingSpeakingStepId(null);
  };

  useEffect(() => {
    return () => {
      if (speakingRecordTimerRef.current) {
        clearInterval(speakingRecordTimerRef.current);
      }
      stopStudentAudioReplay();
      speechService.cancelAll();
      Object.values(speakingResponsesRef.current).forEach(item => {
        if (item?.audioUrl) {
          try {
            URL.revokeObjectURL(item.audioUrl);
          } catch {
            // Ignore revoke error
          }
        }
      });
    };
  }, []);

  const activateSpeakingStep = (nextIdx: number, forceStage?: SpeakingStage) => {
    const step = speakingSteps[nextIdx];
    if (!step) return;
    stopStudentAudioReplay();
    setSpeakingStepGuardError(null);
    setSpeakingStepIndex(nextIdx);
    setSpeakingRecordingElapsed(0);
    speakingRecordingDurationRef.current = 0;

    if (step.part === 2) {
      const nextStage: SpeakingStage = forceStage || 'part2_prep';
      setSpeakingStage(nextStage);
      if (nextStage === 'part2_prep') {
        setPart2PrepSecondsRemaining(step.prepTimeSeconds || SPEAKING_PART2_PREP_SECONDS);
        setPart2SpeakSecondsRemaining(step.speakTimeSeconds || SPEAKING_PART2_MAX_SECONDS);
        examinerVoice.speakQuestion(buildExaminerSpokenPrompt(step, true));
      } else {
        setPart2SpeakSecondsRemaining(step.speakTimeSeconds || SPEAKING_PART2_MAX_SECONDS);
      }
    } else {
      setSpeakingStage(step.part === 1 ? 'part1' : 'part3');
      examinerVoice.speakQuestion(buildExaminerSpokenPrompt(step, true));
    }
  };

  const handleStartSpeakingTest = () => {
    if (speakingSteps.length === 0) return;
    activateSpeakingStep(0);
  };

  const handleStartSpeakingRecording = async () => {
    const step = speakingSteps[speakingStepIndex];
    if (!step) return;

    examinerVoice.stopSpeaking();
    stopStudentAudioReplay();
    setSpeakingStepGuardError(null);
    setSubmitError(null);
    activeSpeakingStepIdRef.current = step.id;
    liveStepTranscriptRef.current = '';
    setSpeakingRecordingElapsed(0);
    speakingRecordingDurationRef.current = 0;

    const startRes = await speechService.startAudioRecordingDetailed((vol) => {
      setSpeakingVolume(vol);
    });

    if (!startRes.ok) {
      setSpeakingResponses(prev => ({
        ...prev,
        [step.id]: {
          stepId: step.id,
          part: step.part,
          topic: step.topic,
          questionText: step.questionText,
          status: 'error',
          durationSeconds: prev[step.id]?.durationSeconds || 0,
          transcript: prev[step.id]?.transcript || '',
          errorMessage:
            startRes.errorMessage ||
            'Could not access your microphone. Allow permission in your browser and tap Start Recording again.'
        }
      }));
      return;
    }

    if (speakingRecordTimerRef.current) {
      clearInterval(speakingRecordTimerRef.current);
    }
    speakingRecordTimerRef.current = setInterval(() => {
      speakingRecordingDurationRef.current += 1;
      setSpeakingRecordingElapsed(prev => prev + 1);
    }, 1000);

    setSpeakingResponses(prev => {
      const existing = prev[step.id];
      if (existing?.audioUrl) {
        try {
          URL.revokeObjectURL(existing.audioUrl);
        } catch {
          // Ignore revoke error
        }
      }
      return {
        ...prev,
        [step.id]: {
          stepId: step.id,
          part: step.part,
          topic: step.topic,
          questionText: step.questionText,
          status: 'recording',
          durationSeconds: 0,
          transcript: '',
          errorMessage: undefined
        }
      };
    });

    speechService.startListening((payload) => {
      const captured = (payload.transcript || '').trim();
      if (!captured) return;
      liveStepTranscriptRef.current = captured;
      setSpeakingResponses(prev => {
        const cur = prev[step.id];
        if (!cur || cur.status !== 'recording') return prev;
        return {
          ...prev,
          [step.id]: {
            ...cur,
            transcript: captured
          }
        };
      });
    });
  };

  const handleStopSpeakingRecording = async () => {
    const activeId = activeSpeakingStepIdRef.current || speakingSteps[speakingStepIndex]?.id;
    const step = speakingSteps.find(s => s.id === activeId) || speakingSteps[speakingStepIndex];
    if (!step) return;

    if (speakingRecordTimerRef.current) {
      clearInterval(speakingRecordTimerRef.current);
      speakingRecordTimerRef.current = null;
    }

    setSpeakingVolume(0);
    setSpeakingResponses(prev => ({
      ...prev,
      [step.id]: {
        ...(prev[step.id] || {
          stepId: step.id,
          part: step.part,
          topic: step.topic,
          questionText: step.questionText,
          durationSeconds: 0,
          transcript: ''
        }),
        status: 'saving'
      }
    }));

    speechService.stopListening();
    const recorded = await speechService.stopAudioRecording();
    const recordedSecs = Math.max(1, speakingRecordingDurationRef.current || speakingRecordingElapsed || 1);
    const liveTranscript = liveStepTranscriptRef.current.trim();

    if (!recorded || recorded.sizeBytes === 0) {
      setSpeakingResponses(prev => ({
        ...prev,
        [step.id]: {
          ...(prev[step.id] || {
            stepId: step.id,
            part: step.part,
            topic: step.topic,
            questionText: step.questionText,
            durationSeconds: 0,
            transcript: ''
          }),
          status: 'error',
          errorMessage: 'No usable audio was captured. Check that your microphone is unmuted and re-record.'
        }
      }));
      return;
    }

    const needsServerTranscription = !liveTranscript;
    setSpeakingResponses(prev => ({
      ...prev,
      [step.id]: {
        stepId: step.id,
        part: step.part,
        topic: step.topic,
        questionText: step.questionText,
        status: 'saved',
        audioBlob: recorded.audioBlob,
        audioUrl: recorded.audioUrl,
        mimeType: recorded.mimeType,
        durationSeconds: recordedSecs,
        transcript: liveTranscript,
        transcribing: needsServerTranscription,
        errorMessage: undefined
      }
    }));

    if (needsServerTranscription) {
      const transcribeTask = transcribeSpeakingClip(recorded.audioBlob, recorded.mimeType)
        .then(res => {
          setSpeakingResponses(prev => {
            const cur = prev[step.id];
            if (!cur) return prev;
            return {
              ...prev,
              [step.id]: {
                ...cur,
                transcribing: false,
                transcript: res.transcribed && res.transcript ? res.transcript : cur.transcript
              }
            };
          });
        })
        .catch(() => {
          setSpeakingResponses(prev => {
            const cur = prev[step.id];
            if (!cur) return prev;
            return {
              ...prev,
              [step.id]: {
                ...cur,
                transcribing: false
              }
            };
          });
        });
      pendingTranscriptionsRef.current.push(transcribeTask);
    }
  };

  const handleReplayStudentAudio = (stepId: string) => {
    const item = speakingResponsesRef.current[stepId];
    if (!item?.audioUrl) return;
    stopStudentAudioReplay();

    const audio = new Audio(item.audioUrl);
    studentReplayAudioRef.current = audio;
    setReplayingSpeakingStepId(stepId);
    audio.onended = () => setReplayingSpeakingStepId(null);
    audio.onerror = () => setReplayingSpeakingStepId(null);
    audio.play().catch(() => {
      setReplayingSpeakingStepId(null);
      setSpeakingStepGuardError('Could not play back recorded audio on this device. Please verify speaker volume or re-record.');
    });
  };

  const handleStartPart2SpeakNow = () => {
    setSpeakingStage('part2_speak');
    const step = speakingSteps[speakingStepIndex];
    setPart2SpeakSecondsRemaining(step?.speakTimeSeconds || SPEAKING_PART2_MAX_SECONDS);
    examinerVoice.speakQuestion('You may start speaking now. You have one to two minutes.', () => {
      void handleStartSpeakingRecording();
    });
  };

  const handleContinueSpeakingStep = () => {
    const step = speakingSteps[speakingStepIndex];
    const resp = step ? speakingResponsesRef.current[step.id] : undefined;
    const guard = canAdvanceSpeakingStep(step, resp);
    if (!guard.allowed) {
      setSpeakingStepGuardError(guard.reason || 'Please record and save your answer before continuing.');
      return;
    }

    setSpeakingStepGuardError(null);
    if (speakingStepIndex + 1 < speakingSteps.length) {
      activateSpeakingStep(speakingStepIndex + 1);
    } else {
      examinerVoice.stopSpeaking();
      stopStudentAudioReplay();
      setSpeakingStage('review');
    }
  };

  // Part 2 Preparation countdown (60s -> transitions automatically to Speaking Turn)
  useEffect(() => {
    if (
      activeModule !== 'speaking' ||
      speakingStage !== 'part2_prep' ||
      pendingAudioCheckModule !== null ||
      isTestSubmitted
    ) {
      return;
    }

    if (part2PrepSecondsRemaining <= 0) {
      handleStartPart2SpeakNow();
      return;
    }

    const t = setInterval(() => {
      setPart2PrepSecondsRemaining(prev => Math.max(0, prev - 1));
    }, 1000);
    return () => clearInterval(t);
  }, [activeModule, speakingStage, part2PrepSecondsRemaining, pendingAudioCheckModule, isTestSubmitted]);

  // Part 2 Speaking countdown (120s max while recording -> auto-stops & saves at 0)
  useEffect(() => {
    const step = speakingSteps[speakingStepIndex];
    const resp = step ? speakingResponses[step.id] : undefined;
    if (
      activeModule !== 'speaking' ||
      speakingStage !== 'part2_speak' ||
      resp?.status !== 'recording' ||
      isTestSubmitted
    ) {
      return;
    }

    if (part2SpeakSecondsRemaining <= 0) {
      void handleStopSpeakingRecording();
      return;
    }

    const t = setInterval(() => {
      setPart2SpeakSecondsRemaining(prev => Math.max(0, prev - 1));
    }, 1000);
    return () => clearInterval(t);
  }, [activeModule, speakingStage, part2SpeakSecondsRemaining, speakingResponses, speakingStepIndex, speakingSteps, isTestSubmitted]);

  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins < 10 ? '0' : ''}${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const toggleFlag = (qNum: number) => {
    setFlaggedQuestions(prev => ({ ...prev, [qNum]: !prev[qNum] }));
  };

  const handleSelectAnswer = (qNum: number, answer: string) => {
    setUserAnswers(prev => ({ ...prev, [qNum]: answer }));
  };

  // Submit test and calculate exact score / AI evaluation
  const handleSubmitTest = async () => {
    if (isSubmitting || assignedLoadError) return;
    setIsSubmitting(true);
    setSubmitError(null);

    const submissionId = `sub_${Date.now()}`;
    const totalAllowedTime = activeModule === 'writing' ? WRITING_TOTAL_SECONDS : initialDuration;
    const remainingForElapsed = activeModule === 'writing' ? writingFlow.overallSecondsRemaining : secondsRemaining;
    const timeSpent = Math.max(1, totalAllowedTime - remainingForElapsed);
    const resolvedTestId = testId || specificTest?.id;

    let newSubmission: TestSubmission;

    if (activeModule === 'reading') {
      const questions = currentReadingTest.questions;
      let correct = 0;
      const analysis = questions.map(q => {
        const userAns = (userAnswers[q.number] || '').trim();
        const wordLimit = getEffectiveQuestionWordLimit(q.type, q.correctAnswer);
        const isCorrect = evaluateAnswer(userAns, q.correctAnswer, {
          maxWords: wordLimit?.maxWords,
          allowNumber: wordLimit?.allowNumber,
          questionType: q.type
        });
        if (isCorrect) correct++;
        const displayCorrect = Array.isArray(q.correctAnswer) ? q.correctAnswer.join(' / ') : q.correctAnswer;
        return {
          questionNumber: q.number,
          userAnswer: userAns || '(Blank / Not answered)',
          correctAnswer: displayCorrect,
          isCorrect,
          explanation: q.explanation,
          category: q.type.replace(/_/g, ' ')
        };
      });

      const isGt = isGeneralTraining || currentReadingTest.courseType === 'ielts_general';
      const band = isGt
        ? getGeneralReadingBand(correct, questions.length)
        : getAcademicReadingBand(correct, questions.length);

      newSubmission = {
        id: submissionId,
        testId: resolvedTestId || currentReadingTest.id,
        assignmentId,
        studentId: currentUser.id,
        studentName: currentUser.name,
        candidateNumber: currentUser.candidateNumber || (currentUser as any).studentId || 'CD-2026-9042',
        testTitle: isGt && !currentReadingTest.title.includes('General Training')
          ? currentReadingTest.title.replace('Academic', 'General Training')
          : currentReadingTest.title,
        courseType: isGt ? 'ielts_general' : 'ielts_academic',
        module: 'reading',
        submittedAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
        timeSpentSeconds: timeSpent,
        totalQuestions: questions.length,
        correctCount: correct,
        rawBandScore: band,
        overallBand: band,
        questionAnalysis: analysis,
        teacherReviewed: false
      };
    } else if (activeModule === 'listening') {
      // Gather all questions across all 4 listening sections (total 40 questions)
      const allListeningQuestions: QuestionItem[] = currentListeningTest.sections.flatMap(s => s.questions);
      let correct = 0;
      const analysis = allListeningQuestions.map(q => {
        const userAns = (userAnswers[q.number] || '').trim();
        const wordLimit = getEffectiveQuestionWordLimit(q.type, q.correctAnswer);
        const isCorrect = evaluateAnswer(userAns, q.correctAnswer, {
          maxWords: wordLimit?.maxWords,
          allowNumber: wordLimit?.allowNumber,
          questionType: q.type
        });
        if (isCorrect) correct++;
        const displayCorrect = Array.isArray(q.correctAnswer) ? q.correctAnswer.join(' / ') : q.correctAnswer;
        return {
          questionNumber: q.number,
          userAnswer: userAns || '(Blank / Not answered)',
          correctAnswer: displayCorrect,
          isCorrect,
          explanation: q.explanation,
          category: q.type.replace(/_/g, ' ')
        };
      });

      const band = getListeningBand(correct, allListeningQuestions.length);

      newSubmission = {
        id: submissionId,
        testId: resolvedTestId || currentListeningTest.id,
        assignmentId,
        studentId: currentUser.id,
        studentName: currentUser.name,
        candidateNumber: currentUser.candidateNumber || (currentUser as any).studentId || 'CD-2026-9042',
        testTitle: currentListeningTest.title,
        courseType: currentListeningTest.courseType,
        module: 'listening',
        submittedAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
        timeSpentSeconds: timeSpent,
        totalQuestions: allListeningQuestions.length,
        correctCount: correct,
        rawBandScore: band,
        overallBand: band,
        questionAnalysis: analysis,
        teacherReviewed: false
      };
    } else if (activeModule === 'writing') {
      const writingCourseType: 'ielts_academic' | 'ielts_general' =
        isGeneralTraining || writingTask1.courseType === 'ielts_general'
          ? 'ielts_general'
          : 'ielts_academic';

      const aiReport = await evaluateCombinedWritingSubmission(
        writingTask1.prompt,
        task1Essay || '',
        writingTask2.prompt,
        task2Essay || '',
        writingCourseType
      );

      const archiveCombinedText = [
        `=== TASK 1 (${writingTask1.title}) ===`,
        task1Essay.trim() || '(No response entered)',
        '',
        `=== TASK 2 (${writingTask2.title}) ===`,
        task2Essay.trim() || '(No response entered)'
      ].join('\n');

      newSubmission = {
        id: submissionId,
        testId: resolvedTestId || currentWritingTestItem?.id || writingTask1.id,
        assignmentId,
        studentId: currentUser.id,
        studentName: currentUser.name,
        candidateNumber: currentUser.candidateNumber || (currentUser as any).studentId || 'CD-2026-9042',
        testTitle: currentWritingTestItem?.title || writingTask1.title,
        courseType: writingCourseType,
        module: 'writing',
        submittedAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
        timeSpentSeconds: timeSpent,
        writtenText: archiveCombinedText,
        task1Text: task1Essay,
        task2Text: task2Essay,
        task1Prompt: writingTask1.prompt,
        task2Prompt: writingTask2.prompt,
        task1Band: aiReport.task1Band,
        task2Band: aiReport.task2Band,
        rawBandScore: aiReport.overallBand,
        overallBand: aiReport.overallBand,
        aiReport: aiReport,
        teacherReviewed: false
      };
    } else {
      // Speaking Module (3-Part Official Flow, Real Transcripts + Real Recorded Durations)
      examinerVoice.stopSpeaking();
      stopStudentAudioReplay();

      if (speechService.isCurrentlyRecording()) {
        await handleStopSpeakingRecording();
      }
      if (pendingTranscriptionsRef.current.length > 0) {
        await Promise.allSettled(pendingTranscriptionsRef.current);
        pendingTranscriptionsRef.current = [];
      }

      const consolidated = consolidateSpeakingSubmissionData(
        speakingTest,
        speakingSteps,
        speakingResponsesRef.current
      );

      if (consolidated.completedStepsCount === 0) {
        setSubmitError('Please start the Speaking test and record your responses before submitting.');
        setIsSubmitting(false);
        return;
      }

      const actualDurationSeconds = Math.max(consolidated.totalSpeakingSeconds, 1);
      const aiReport = await evaluateSpeakingSubmission(
        consolidated.combinedPrompt,
        consolidated.combinedTranscript,
        actualDurationSeconds
      );

      newSubmission = {
        id: submissionId,
        testId: resolvedTestId || speakingTest.id,
        assignmentId,
        studentId: currentUser.id,
        studentName: currentUser.name,
        candidateNumber: currentUser.candidateNumber || (currentUser as any).studentId || 'CD-2026-9042',
        testTitle: speakingTest.title,
        courseType: isGeneralTraining ? 'ielts_general' : 'ielts_academic',
        module: 'speaking',
        submittedAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
        timeSpentSeconds: Math.max(actualDurationSeconds, timeSpent),
        part1Transcript: consolidated.part1Transcript,
        part2Transcript: consolidated.part2Transcript,
        part3Transcript: consolidated.part3Transcript,
        speechTranscript: consolidated.combinedTranscript,
        rawBandScore: aiReport.overallBand,
        overallBand: aiReport.overallBand,
        assessmentIncomplete: Boolean(aiReport.assessmentIncomplete),
        aiReport: aiReport,
        teacherReviewed: false
      };
    }

    const submissionPayload: any = mockContext
      ? {
          ...newSubmission,
          assignmentId: undefined,
          mockAssignmentId: mockContext.mockAssignmentId,
          mockTestId: mockContext.mockTestId,
          score: typeof newSubmission.correctCount === 'number' ? newSubmission.correctCount : undefined,
        }
      : {
          ...newSubmission,
          score: typeof newSubmission.correctCount === 'number' ? newSubmission.correctCount : undefined,
        };

    let savedMeta: { assignment?: any; consolidatedSubmission?: TestSubmission } | undefined;
    let finalSubmission: TestSubmission = submissionPayload;

    const hasAuthToken = typeof window !== 'undefined' && Boolean(apiService.getToken() || localStorage.getItem('browsera_auth_token') || (currentUser as any)?.role);
    if (hasAuthToken) {
      try {
        if (mockContext) {
          const res = await apiService.submitTestWithContext(submissionPayload);
          finalSubmission = res.submission || submissionPayload;
          DataService.saveSubmission(finalSubmission);
          if (res.consolidatedSubmission) {
            DataService.saveSubmission(res.consolidatedSubmission);
          }
          savedMeta = {
            assignment: res.assignment,
            consolidatedSubmission: res.consolidatedSubmission,
          };
        } else {
          const saved = await apiService.submitTest(submissionPayload);
          finalSubmission = saved || submissionPayload;
          DataService.saveSubmission(finalSubmission);
        }
      } catch (err: any) {
        setSubmitError(err?.message || 'Could not submit test. Please contact your instructor.');
        setIsSubmitting(false);
        return;
      }
    } else {
      DataService.saveSubmission(submissionPayload);
    }

    setIsTestSubmitted(true);
    setIsSubmitting(false);
    onTestCompleted(finalSubmission, savedMeta);
  };
  handleSubmitTestRef.current = handleSubmitTest;

  // Determine container styling based on accessibility choices
  const getContainerStyles = () => {
    let classes = 'fixed inset-0 z-50 h-screen w-screen overflow-hidden flex flex-col select-none ';
    if (contrastTheme === 'yellow_black') {
      classes += 'bg-black text-yellow-300 ';
    } else if (contrastTheme === 'blue_black') {
      classes += 'bg-[#0f172a] text-sky-200 ';
    } else {
      classes += 'bg-[#f4f6f8] text-[#1e293b] ';
    }

    if (fontSize === 'large') {
      classes += 'text-base ';
    } else if (fontSize === 'extralarge') {
      classes += 'text-lg ';
    } else {
      classes += 'text-sm ';
    }
    return classes;
  };

  const countWords = (text: string) => text.trim().split(/\s+/).filter(Boolean).length;
  const wordsInTask1 = countWords(task1Essay);
  const wordsInTask2 = countWords(task2Essay);
  const activeWritingTask = writingFlow.activeTask === 1 ? writingTask1 : writingTask2;
  const activeWritingEssay = writingFlow.activeTask === 1 ? task1Essay : task2Essay;
  const wordsInActiveTask = writingFlow.activeTask === 1 ? wordsInTask1 : wordsInTask2;
  const displaySecondsRemaining = activeModule === 'writing' ? writingFlow.overallSecondsRemaining : secondsRemaining;
  
  // Total 40 questions list for objective modules
  const allListeningQuestions = currentListeningTest.sections.flatMap(s => s.questions);
  const questionsList = activeModule === 'reading' 
    ? currentReadingTest.questions 
    : allListeningQuestions;

  const activePassage = currentPassages[activeReadingPassageIndex] || currentPassages[0];

  if (assignedLoadError) {
    return (
      <div className="fixed inset-0 z-50 h-screen w-screen bg-slate-950/90 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-red-200 text-center space-y-4">
          <div className="w-12 h-12 rounded-full bg-red-100 text-red-600 flex items-center justify-center mx-auto">
            <AlertCircle className="w-6 h-6" />
          </div>
          <h2 className="text-lg font-bold text-slate-900">Unable to Launch Assigned Exam</h2>
          <p className="text-xs text-slate-600 leading-relaxed">{assignedLoadError}</p>
          <button
            type="button"
            onClick={onExit}
            className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl text-xs transition cursor-pointer"
          >
            Return to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={getContainerStyles()}>
      
      {/* AUTHENTIC OFFICIAL CD-IELTS HEADER */}
      <header className="min-h-[52px] h-auto flex-shrink-0 bg-[#1f2937] text-white px-3 py-2 sm:px-4 flex flex-wrap items-center justify-between gap-2 border-b border-slate-700 shadow select-none">
        
        {/* Candidate & Test ID */}
        <div className="flex items-center gap-2.5 sm:gap-4 min-w-0">
          <div className="sm:border-r sm:border-slate-600 sm:pr-4 min-w-0">
            <span className="text-[10px] uppercase tracking-wider text-slate-400 hidden sm:block">Candidate Name</span>
            <span className="font-bold text-xs text-white truncate block max-w-[120px] sm:max-w-none">{currentUser.name}</span>
          </div>

          <div className="border-r border-slate-600 pr-4 hidden sm:block">
            <span className="text-[10px] uppercase tracking-wider text-slate-400 block">Candidate Number</span>
            <span className="font-mono text-xs text-amber-400 font-bold">{currentUser.candidateNumber || (currentUser as any).studentId || 'CD-2026-9042'}</span>
          </div>

          <div className="min-w-0">
            <span className="text-[10px] uppercase tracking-wider text-slate-400 hidden sm:block">Exam Simulator</span>
            <span className="font-bold text-[11px] sm:text-xs text-slate-200 uppercase truncate block">
              <span className="sm:hidden">CD-IELTS {activeModule}</span>
              <span className="hidden sm:inline">
                {isGeneralTraining ? 'CD-IELTS • GENERAL TRAINING ' : 'CD-IELTS • ACADEMIC '}
                {activeModule} ({activeModule === 'speaking' ? '3 Parts' : questionsList.length > 0 ? `${questionsList.length} Questions` : 'Assessment'})
              </span>
            </span>
          </div>
        </div>

        {/* Accessibility & Timer Controls */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          
          {/* Sequential 4-Module Mock Progress Bar OR Standard Module Switcher */}
          {mockContext ? (
            <div className="hidden lg:flex items-center gap-1.5 bg-slate-800/90 px-2.5 py-1 rounded-lg border border-slate-700 text-[11px]">
              <span className="text-amber-400 font-bold uppercase tracking-wider mr-1 whitespace-nowrap">
                Mock {mockContext.mockNumber} ({mockContext.stageIndex + 1}/{mockContext.totalStages})
              </span>
              {(['reading', 'listening', 'writing', 'speaking'] as MockModuleKey[]).map((mod, idx) => {
                const isDone = mockContext.completedModules.includes(mod);
                const isCurr = activeModule === mod;
                const label = `${idx + 1}. ${mod.charAt(0).toUpperCase() + mod.slice(1)}`;
                return (
                  <React.Fragment key={mod}>
                    <span
                      className={`px-2 py-0.5 rounded whitespace-nowrap ${
                        isCurr
                          ? 'bg-amber-500 text-slate-950 font-bold'
                          : isDone
                            ? 'bg-emerald-500/20 text-emerald-300 font-semibold'
                            : 'text-slate-400'
                      }`}
                    >
                      {isDone ? `✓ ${label}` : label}
                    </span>
                    {idx < 3 && <span className="text-slate-600">→</span>}
                  </React.Fragment>
                );
              })}
            </div>
          ) : (
            <div className="hidden lg:flex items-center bg-slate-800 p-0.5 rounded-lg border border-slate-700 text-xs">
              {(['reading', 'listening', 'writing', 'speaking'] as ExamModule[]).map((mod) => {
                const isLockedOut = isLockedAssignedMode && mod !== initialResolvedModule;
                const label = mod.charAt(0).toUpperCase() + mod.slice(1);
                return (
                  <button
                    key={mod}
                    type="button"
                    disabled={isLockedOut}
                    onClick={() => handleSelectModule(mod)}
                    title={isLockedOut ? 'Locked to assigned exam module' : `Switch to ${label}`}
                    className={`px-2.5 py-1 rounded transition ${
                      activeModule === mod
                        ? 'bg-amber-500 text-slate-950 font-bold'
                        : isLockedOut
                          ? 'text-slate-600 cursor-not-allowed opacity-40'
                          : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          )}

          {/* Text Size (A, A+) */}
          <div className="hidden sm:flex items-center bg-slate-800 rounded border border-slate-700 text-[11px] font-bold">
            <button 
              onClick={() => setFontSize('standard')} 
              className={`px-2 py-1 ${fontSize === 'standard' ? 'bg-slate-700 text-amber-400' : 'text-slate-300'}`}
              title="Standard Font Size"
            >
              A
            </button>
            <button 
              onClick={() => setFontSize('large')} 
              className={`px-2 py-1 ${fontSize === 'large' ? 'bg-slate-700 text-amber-400' : 'text-slate-300'}`}
              title="Large Font Size"
            >
              A+
            </button>
          </div>

          {/* Contrast Mode */}
          <div className="hidden md:flex items-center bg-slate-800 rounded border border-slate-700 text-[11px] font-bold">
            <button
              onClick={() => setContrastTheme('standard')}
              className={`px-2 py-1 ${contrastTheme === 'standard' ? 'bg-slate-700 text-white' : 'text-slate-400'}`}
              title="Standard Contrast"
            >
              Standard
            </button>
            <button
              onClick={() => setContrastTheme('yellow_black')}
              className={`px-2 py-1 ${contrastTheme === 'yellow_black' ? 'bg-black text-yellow-300 border border-yellow-400' : 'text-slate-400'}`}
              title="High Contrast (Yellow on Black)"
            >
              Yellow
            </button>
          </div>

          {/* Countdown Clock */}
          <div className={`px-2.5 sm:px-3 py-1.5 rounded-lg flex items-center gap-1.5 font-mono font-bold text-xs tabular-nums ${
            displaySecondsRemaining < 300 ? 'bg-red-600 text-white animate-pulse' : 'bg-slate-800 text-amber-400 border border-slate-700'
          }`}>
            <Clock className="w-3.5 h-3.5 shrink-0" />
            <span>{formatTimer(displaySecondsRemaining)}</span>
            <span className="hidden sm:inline">remaining</span>
          </div>

          {/* Finish Test / Next Module Button */}
          <button
            type="button"
            onClick={handleSubmitTest}
            disabled={isSubmitting}
            className="min-h-[36px] bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs px-3 sm:px-3.5 py-1.5 rounded-lg shadow transition active:scale-95 flex items-center gap-1 cursor-pointer disabled:opacity-50 whitespace-nowrap"
          >
            <CheckCircle className="w-3.5 h-3.5 shrink-0" />
            <span>
              {isSubmitting
                ? 'Evaluating...'
                : mockContext
                  ? mockContext.stageIndex < mockContext.totalStages - 1
                    ? 'Submit & Continue →'
                    : 'Submit & Finish Mock'
                  : 'Finish Test'}
            </span>
          </button>

          <button
            type="button"
            onClick={onExit}
            className="min-h-[36px] min-w-[36px] flex items-center justify-center text-slate-400 hover:text-white rounded hover:bg-slate-800 transition cursor-pointer"
            title="Exit Exam Simulator"
            aria-label="Exit Exam Simulator"
          >
            <X className="w-4 h-4" />
          </button>

        </div>
      </header>

      {submitError && (
        <div className="bg-red-600 text-white px-4 py-2 text-xs font-semibold flex items-center justify-between">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{submitError}</span>
          </div>
          <button type="button" onClick={onExit} className="underline font-bold ml-4">Exit to Dashboard</button>
        </div>
      )}

      {/* MAIN SPLIT-SCREEN EXAM BODY */}
      <main className="flex-1 min-h-0 flex flex-col lg:flex-row overflow-hidden relative">

        {/* ================= READING MODULE (40 QUESTIONS ACROSS 3 PASSAGES) ================= */}
        {activeModule === 'reading' && (
          <>
            {/* Left Column: Authentic Passage with Passage 1 / 2 / 3 Navigation */}
            <div className="w-full lg:w-1/2 h-full min-h-0 p-6 overflow-y-auto border-r border-slate-300 bg-white cd-ielts-font leading-relaxed">
              <div className="max-w-2xl mx-auto space-y-4 pb-12">
                
                {/* Passage Switcher Tabs (Dynamic ranges for GT 1–14 / 15–27 / 28–40 and Academic 1–13 / 14–26 / 27–40) */}
                <div className="flex items-center gap-2 border-b border-slate-200 pb-3 sticky top-0 bg-white z-10">
                  {currentPassages.map((p, idx) => {
                    const isSelected = activeReadingPassageIndex === idx;
                    const range = getPassageQuestionRange(p, idx, currentPassages);
                    const qRange = `${range.start}–${range.end}`;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => {
                          setActiveReadingPassageIndex(idx);
                          scrollToQuestion(range.start, 'reading');
                        }}
                        className={`px-3 py-1.5 rounded-lg font-bold text-xs transition cursor-pointer flex items-center gap-1.5 ${
                          isSelected 
                            ? 'bg-amber-500 text-slate-950 shadow-sm' 
                            : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                        }`}
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>{isGeneralTraining ? `Section ${idx + 1}` : `Passage ${idx + 1}`} (Q {qRange})</span>
                      </button>
                    );
                  })}
                </div>

                <div className="pb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    {isGeneralTraining ? `GENERAL TRAINING READING SECTION ${activeReadingPassageIndex + 1}` : `READING PASSAGE ${activeReadingPassageIndex + 1}`}
                  </span>
                  <h1 className="text-xl font-bold text-slate-900 mt-1">
                    {activePassage.title}
                  </h1>
                  {activePassage.subtitle && (
                    <p className="text-xs text-slate-600 italic mt-1">
                      {activePassage.subtitle}
                    </p>
                  )}
                </div>

                <div className="text-xs text-slate-800 whitespace-pre-line space-y-3 leading-loose select-text">
                  {activePassage.text}
                </div>
              </div>
            </div>

            {/* Right Column: Interactive Questions 1–40 */}
            <div ref={readingQuestionsRef} className="w-full lg:w-1/2 h-full min-h-0 p-6 overflow-y-auto bg-slate-50 cd-ielts-font">
              <div className="max-w-2xl mx-auto space-y-6 pb-16">
                
                <div className="bg-amber-50 p-3 rounded-xl border border-amber-200 text-xs text-amber-900 flex items-center justify-between sticky top-0 bg-amber-50/95 backdrop-blur z-10 shadow-sm">
                  <span className="font-semibold">
                    Questions 1–{questionsList.length}: {isGeneralTraining ? 'Section' : 'Passage'} {activeReadingPassageIndex + 1} selected (Active Question: {activeQuestionNumber})
                  </span>
                  <button
                    type="button"
                    onClick={() => toggleFlag(activeQuestionNumber)}
                    className={`flex items-center gap-1 text-xs font-bold px-2 py-1 rounded transition cursor-pointer ${
                      flaggedQuestions[activeQuestionNumber] 
                        ? 'bg-amber-500 text-slate-950' 
                        : 'bg-white border border-amber-300 text-amber-800'
                    }`}
                  >
                    <Flag className="w-3 h-3" />
                    <span>{flaggedQuestions[activeQuestionNumber] ? 'Flagged for Review' : 'Flag Question'}</span>
                  </button>
                </div>

                {/* Questions List (All 40 Questions) */}
                <div className="space-y-6">
                  {currentReadingTest.questions.map((q) => (
                    <div 
                      key={q.id}
                      id={`q_anchor_${q.number}`}
                      className={`p-4 rounded-xl border transition ${
                        activeQuestionNumber === q.number
                          ? 'border-amber-500 bg-white shadow-md ring-1 ring-amber-400'
                          : 'border-slate-200 bg-white'
                      }`}
                      onClick={() => setActiveQuestionNumber(q.number)}
                    >
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <span className="font-bold text-xs text-slate-900 flex items-center gap-1.5">
                          <span className={`w-6 h-6 rounded flex items-center justify-center font-bold text-xs ${
                            userAnswers[q.number] ? 'bg-slate-900 text-white' : 'bg-slate-200 text-slate-700'
                          }`}>
                            {q.number}
                          </span>
                          <span>
                            {q.type === 'true_false_not_given' && 'Do the following statements agree with the text? (TRUE / FALSE / NOT GIVEN)'}
                            {q.type === 'yes_no_not_given' && 'Do the following statements agree with the claims of the writer? (YES / NO / NOT GIVEN)'}
                            {(q.type === 'fill_blank' || q.type === 'summary_completion' || q.type === 'short_answer') && (
                              <>
                                {q.type === 'summary_completion'
                                  ? 'Complete the summary with NO MORE THAN TWO WORDS:'
                                  : q.type === 'short_answer'
                                    ? 'Answer using NO MORE THAN THREE WORDS AND/OR A NUMBER:'
                                    : 'Complete with NO MORE THAN TWO WORDS AND/OR A NUMBER:'}
                                {getEffectiveQuestionWordLimit(q.type, q.correctAnswer)?.exceedsDefaultLabel && (
                                  <span className="block text-[10px] font-normal text-amber-700 mt-0.5">
                                    Legacy item note: stored answer key exceeds the default word limit — manual review advised.
                                  </span>
                                )}
                              </>
                            )}
                            {q.type === 'multiple_choice' && 'Choose the correct letter (A, B, C, or D):'}
                            {q.type === 'matching_headings' && 'Choose the correct heading for the paragraph:'}
                            {q.type === 'matching_information' && 'Which paragraph contains the following information?'}
                          </span>
                        </span>

                        {flaggedQuestions[q.number] && (
                          <span className="text-[10px] font-bold text-amber-600 bg-amber-100 px-1.5 py-0.5 rounded">
                            Review
                          </span>
                        )}
                      </div>

                      <p className="text-xs text-slate-800 font-medium mb-3">
                        {q.questionText}
                      </p>

                      {/* True/False/Not Given Options */}
                      {q.type === 'true_false_not_given' && (
                        <div className="flex flex-wrap gap-2 text-xs">
                          {['TRUE', 'FALSE', 'NOT GIVEN'].map((opt) => (
                            <button
                              key={opt}
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleSelectAnswer(q.number, opt);
                              }}
                              className={`px-3.5 py-2 rounded-lg border cursor-pointer font-bold transition flex items-center gap-1.5 select-none ${
                                userAnswers[q.number] === opt
                                  ? 'bg-amber-500 border-amber-600 text-slate-950 shadow-sm'
                                  : 'bg-slate-50 border-slate-300 text-slate-700 hover:bg-slate-100 hover:border-slate-400'
                              }`}
                            >
                              <span>{opt}</span>
                            </button>
                          ))}
                        </div>
                      )}

                      {/* Yes/No/Not Given Options */}
                      {q.type === 'yes_no_not_given' && (
                        <div className="flex flex-wrap gap-2 text-xs">
                          {['YES', 'NO', 'NOT GIVEN'].map((opt) => (
                            <button
                              key={opt}
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleSelectAnswer(q.number, opt);
                              }}
                              className={`px-3.5 py-2 rounded-lg border cursor-pointer font-bold transition flex items-center gap-1.5 select-none ${
                                userAnswers[q.number] === opt
                                  ? 'bg-amber-500 border-amber-600 text-slate-950 shadow-sm'
                                  : 'bg-slate-50 border-slate-300 text-slate-700 hover:bg-slate-100 hover:border-slate-400'
                              }`}
                            >
                              <span>{opt}</span>
                            </button>
                          ))}
                        </div>
                      )}

                      {/* Fill in Blank / Summary Completion / Short Answer Input */}
                      {(q.type === 'fill_blank' || q.type === 'summary_completion' || q.type === 'short_answer') && (
                        <div>
                          <input
                            type="text"
                            placeholder="Type your exact answer here..."
                            value={userAnswers[q.number] || ''}
                            onChange={(e) => handleSelectAnswer(q.number, e.target.value)}
                            onClick={(e) => e.stopPropagation()}
                            className="w-full text-xs px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:outline-none"
                          />
                        </div>
                      )}

                      {/* Matching Headings / Matching Information Options */}
                      {(q.type === 'matching_headings' || q.type === 'matching_information') && q.options && (
                        <div className="space-y-1.5 text-xs">
                          {q.options.map((opt, i) => {
                            const keyMatch = opt.match(/^([ivx]+|[A-H])(?:[\.\:\)\s-]+|$)/i);
                            const optionKey = keyMatch ? keyMatch[1].trim() : opt.trim();
                            const isSelected = (userAnswers[q.number] || '').toLowerCase() === optionKey.toLowerCase();
                            return (
                              <button
                                key={i}
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleSelectAnswer(q.number, optionKey);
                                }}
                                className={`w-full text-left p-2.5 rounded-lg border cursor-pointer transition flex items-center gap-2 select-none ${
                                  isSelected
                                    ? 'bg-amber-50 border-amber-400 font-semibold text-slate-900 ring-1 ring-amber-400 shadow-sm'
                                    : 'border-slate-200 hover:bg-slate-50 text-slate-700 hover:border-slate-300'
                                }`}
                              >
                                <span className={`min-w-[1.5rem] h-6 px-1.5 rounded flex items-center justify-center font-bold text-xs border ${
                                  isSelected ? 'border-amber-600 bg-amber-500 text-slate-950' : 'border-slate-300 bg-white text-slate-600'
                                }`}>
                                  {optionKey}
                                </span>
                                <span>{opt.replace(/^([ivx]+|[A-H])[\.\:\)\s-]+/i, '')}</span>
                              </button>
                            );
                          })}
                        </div>
                      )}

                      {/* Multiple Choice Options */}
                      {q.type === 'multiple_choice' && q.options && (
                        <div className="space-y-2 text-xs">
                          {q.options.map((opt, i) => {
                            const letter = opt.substring(0, 1);
                            const isSelected = userAnswers[q.number] === letter;
                            return (
                              <button
                                key={i}
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleSelectAnswer(q.number, letter);
                                }}
                                className={`w-full text-left p-2.5 rounded-lg border cursor-pointer transition flex items-center gap-2 select-none ${
                                  isSelected
                                    ? 'bg-amber-50 border-amber-400 font-semibold text-slate-900 ring-1 ring-amber-400 shadow-sm'
                                    : 'border-slate-200 hover:bg-slate-50 text-slate-700 hover:border-slate-300'
                                }`}
                              >
                                <span className={`w-5 h-5 rounded-full flex items-center justify-center font-bold text-xs border ${
                                  isSelected ? 'border-amber-600 bg-amber-500 text-slate-950' : 'border-slate-300 bg-white text-slate-600'
                                }`}>
                                  {letter}
                                </span>
                                <span>{opt}</span>
                              </button>
                            );
                          })}
                        </div>
                      )}

                    </div>
                  ))}
                </div>

              </div>
            </div>
          </>
        )}

        {/* ================= LISTENING MODULE (40 QUESTIONS ACROSS 4 SEPARATED SECTIONS) ================= */}
        {activeModule === 'listening' && (
          <>
            {/* Left Column: Section-Based Audio Player & Section Selector */}
            <div className="w-full lg:w-1/2 h-full min-h-0 p-6 overflow-y-auto border-r border-slate-300 bg-white space-y-4 pb-16">
              
              {/* Clearly Separated 4 Sections Navigation Tabs */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 border-b border-slate-200 pb-3 sticky top-0 bg-white z-10">
                {currentListeningTest.sections.map((s, idx) => {
                  const isViewed = activeListeningSectionIndex === idx;
                  const isAudioLoaded = playingListeningSectionIndex === idx;
                  const secKey = `${currentListeningTest.id}_sec_${idx}`;
                  const isSecDone = Boolean(completedListeningSections[secKey]);
                  const secRange = getListeningQuestionRange(idx);
                  const qRange = `${secRange.start}–${secRange.end}`;
                  const isPreparingSection =
                    isAudioLoaded &&
                    (listeningFlow.stage === 'intro' ||
                      listeningFlow.stage === 'reading_prep' ||
                      listeningFlow.stage === 'starting_recording' ||
                      listeningFlow.stage === 'checking_answers');
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        setActiveListeningSectionIndex(idx);
                        if (listeningFlow.stage === 'idle' && !listeningPlayer.isPlaying) {
                          setSectionTransitionNotice(null);
                          setPlayingListeningSectionIndex(idx);
                        }
                        scrollToQuestion(idx * 10 + 1, 'listening');
                      }}
                      className={`p-2 rounded-xl border text-left transition cursor-pointer ${
                        isViewed
                          ? 'bg-sky-50 border-sky-500 ring-1 ring-sky-400'
                          : isAudioLoaded && (listeningPlayer.isPlaying || isPreparingSection)
                            ? 'bg-amber-50 border-amber-400'
                            : 'bg-slate-50 hover:bg-slate-100 border-slate-200'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="font-bold text-[11px] text-slate-900">Section {idx + 1}</span>
                        {isAudioLoaded && listeningFlow.stage === 'checking_answers' ? (
                          <span className="text-[9px] font-bold uppercase px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800">
                            {listeningFlow.checkSecondsRemaining}s Check
                          </span>
                        ) : isSecDone ? (
                          <span className="text-[9px] font-bold uppercase px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-700">Done</span>
                        ) : isAudioLoaded && listeningFlow.stage === 'reading_prep' ? (
                          <span className="text-[9px] font-bold uppercase px-1.5 py-0.5 rounded bg-amber-100 text-amber-800">
                            {listeningFlow.prepSecondsRemaining}s Prep
                          </span>
                        ) : isAudioLoaded && (listeningFlow.stage === 'intro' || listeningFlow.stage === 'starting_recording') ? (
                          <span className="text-[9px] font-bold uppercase px-1.5 py-0.5 rounded bg-sky-100 text-sky-800">Examiner</span>
                        ) : isAudioLoaded && listeningPlayer.isPlaying ? (
                          <span className="text-[9px] font-bold uppercase px-1.5 py-0.5 rounded bg-amber-500 text-slate-950">Playing</span>
                        ) : isAudioLoaded && (listeningPlayer.status === 'paused' || listeningFlow.isSequencePaused) ? (
                          <span className="text-[9px] font-bold uppercase px-1.5 py-0.5 rounded bg-sky-100 text-sky-800">Paused</span>
                        ) : (
                          <span className="text-[9px] font-semibold text-slate-400">Ready</span>
                        )}
                      </div>
                      <div className="text-[10px] text-slate-600 font-medium mt-0.5">Questions {qRange}</div>
                    </button>
                  );
                })}
              </div>

              {/* Prominent Current Section & Question Range Header */}
              <div className="border-b border-slate-200 pb-3 space-y-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-sky-700 bg-sky-50 px-2.5 py-0.5 rounded border border-sky-200">
                    Section {playingListeningSectionIndex + 1} of 4 • Questions {playingListeningSectionIndex * 10 + 1}–{playingListeningSectionIndex * 10 + 10}
                  </span>
                  {listeningFlow.stage !== 'idle' && (
                    <span className="text-[11px] font-bold bg-sky-100 text-sky-900 border border-sky-200 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                      <Volume2 className="w-3 h-3" />
                      <span>
                        {listeningFlow.stage === 'intro'
                          ? `Female Examiner • Section ${playingListeningSectionIndex + 1} Intro`
                          : listeningFlow.stage === 'reading_prep'
                            ? `Read Questions ${playingListeningSectionIndex * 10 + 1}–${playingListeningSectionIndex * 10 + 10} (${formatAudioTime(listeningFlow.prepSecondsRemaining)})`
                            : listeningFlow.stage === 'starting_recording'
                              ? `Starting Section ${playingListeningSectionIndex + 1} Audio`
                              : listeningFlow.stage === 'outro_transition'
                                ? `Section ${playingListeningSectionIndex + 1} Complete • Examiner Notice`
                                : listeningFlow.stage === 'checking_answers'
                                  ? `Check Questions ${playingListeningSectionIndex * 10 + 1}–${playingListeningSectionIndex * 10 + 10} (${formatAudioTime(listeningFlow.checkSecondsRemaining)})`
                                  : listeningFlow.stage === 'final_review'
                                    ? `Final Answer Review (${formatAudioTime(listeningFlow.finalReviewSecondsRemaining)})`
                                    : listeningPlayer.status === 'paused'
                                      ? `Section ${playingListeningSectionIndex + 1} Audio Paused`
                                      : `Section ${playingListeningSectionIndex + 1} Audio Playing`}
                      </span>
                    </span>
                  )}
                </div>
                <h1 className="text-lg font-bold text-slate-900 mt-1">
                  {playingListeningSection.title}
                </h1>
                <p className="text-xs text-slate-500">
                  {playingListeningSection.audioScenario}
                </p>
              </div>

              {/* Listening Audio Player with Official Narrator Intro, 30s Reading Countdown, Recovery & Final Review */}
              <div className="bg-slate-900 text-white p-5 rounded-2xl border border-slate-800 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <div className="text-xs font-bold flex items-center gap-2">
                      <Volume2 className="w-4 h-4 text-amber-400 shrink-0" />
                      <span>Section {playingListeningSectionIndex + 1} Track: {playingListeningSection.title}</span>
                    </div>
                    <div className="text-[11px] text-slate-300 mt-1 flex flex-wrap items-center gap-2">
                      <span className="font-mono">
                        Elapsed: {formatAudioTime(listeningPlayer.elapsedSeconds)}
                      </span>
                      <span className="text-slate-600">•</span>
                      <span className="font-mono text-amber-300">
                        Remaining: {formatAudioTime(listeningPlayer.remainingSeconds)}
                      </span>
                      <span className="text-slate-600">•</span>
                      <span className="font-mono text-slate-400">
                        Total: {formatAudioTime(listeningPlayer.totalDurationSeconds)}
                      </span>
                      <span className="text-slate-600">•</span>
                      <span className="font-semibold text-sky-300">
                        {Math.round(listeningPlayer.progressPercent)}%
                      </span>
                    </div>
                  </div>
                </div>

                {/* Visible 30-Second Question Reading / Answer Checking Countdown & Examiner Announcement Panel */}
                {(listeningFlow.stage === 'intro' ||
                  listeningFlow.stage === 'reading_prep' ||
                  listeningFlow.stage === 'starting_recording' ||
                  listeningFlow.stage === 'outro_transition' ||
                  listeningFlow.stage === 'checking_answers') && (
                  <div className="bg-slate-950/90 border border-sky-500/40 rounded-xl p-4 space-y-2.5">
                    <div className="flex items-center justify-between gap-3">
                      <div className="space-y-0.5">
                        <div className="text-[10px] font-bold uppercase tracking-wider text-sky-400 flex items-center gap-1.5">
                          <Radio className={`w-3.5 h-3.5 ${listeningFlow.narratorSpeaking ? 'animate-pulse text-amber-400' : 'text-sky-400'}`} />
                          <span>
                            {listeningFlow.stage === 'reading_prep'
                              ? `Reading Preparation Time • Section ${playingListeningSectionIndex + 1}`
                              : listeningFlow.stage === 'checking_answers'
                                ? `Answer Checking Time • Section ${playingListeningSectionIndex + 1}`
                                : listeningFlow.stage === 'outro_transition'
                                  ? `Section ${playingListeningSectionIndex + 1} Complete • Examiner Transition`
                                  : `Female Examiner Announcement • Section ${playingListeningSectionIndex + 1}`}
                          </span>
                        </div>
                        <p className="text-xs text-slate-200 leading-relaxed">
                          {listeningFlow.narratorMessage}
                        </p>
                      </div>

                      {(listeningFlow.stage === 'reading_prep' || listeningFlow.stage === 'checking_answers') && (
                        <div className="text-right shrink-0 bg-amber-500/15 border border-amber-400/40 rounded-xl px-3.5 py-2">
                          <div className="text-[10px] uppercase tracking-wider text-amber-300 font-semibold">
                            {listeningFlow.stage === 'checking_answers' ? 'Check Answers' : 'Read Questions'}
                          </div>
                          <div className="font-mono text-2xl font-black text-amber-400 leading-tight">
                            {formatAudioTime(
                              listeningFlow.stage === 'checking_answers'
                                ? listeningFlow.checkSecondsRemaining
                                : listeningFlow.prepSecondsRemaining
                            )}
                          </div>
                        </div>
                      )}
                    </div>

                    {(listeningFlow.stage === 'reading_prep' || listeningFlow.stage === 'checking_answers') && (
                      <div className="space-y-1">
                        <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-sky-400 transition-all duration-1000"
                            style={{
                              width: `${Math.round(
                                (((listeningFlow.stage === 'checking_answers'
                                  ? LISTENING_SECTION_CHECK_SECONDS - listeningFlow.checkSecondsRemaining
                                  : LISTENING_SECTION_PREP_SECONDS - listeningFlow.prepSecondsRemaining) /
                                  (listeningFlow.stage === 'checking_answers'
                                    ? LISTENING_SECTION_CHECK_SECONDS
                                    : LISTENING_SECTION_PREP_SECONDS)) *
                                  100)
                              )}%`
                            }}
                          ></div>
                        </div>
                        <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                          <span>Questions {playingListeningSectionIndex * 10 + 1}–{playingListeningSectionIndex * 10 + 10}</span>
                          <span>
                            {listeningFlow.stage === 'checking_answers'
                              ? `Section ${playingListeningSectionIndex + 2} begins at 00:00`
                              : 'Audio locked until 00:00'}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Section 4 Complete: Final Answer Check Time & Submission Flow */}
                {listeningFlow.stage === 'final_review' && (
                  <div className="bg-emerald-950/50 border border-emerald-500/40 rounded-xl p-4 space-y-3">
                    <div className="flex items-center justify-between gap-3">
                      <div className="space-y-0.5">
                        <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>All 4 Sections Complete • Final Answer Review</span>
                        </div>
                        <p className="text-xs text-slate-200 leading-relaxed">
                          {listeningFlow.narratorMessage || 'Check all 40 answers before submitting your Listening test.'}
                        </p>
                      </div>
                      <div className="text-right shrink-0 bg-emerald-500/15 border border-emerald-400/40 rounded-xl px-3.5 py-2">
                        <div className="text-[10px] uppercase tracking-wider text-emerald-300 font-semibold">
                          Review Time
                        </div>
                        <div className="font-mono text-2xl font-black text-emerald-300 leading-tight">
                          {formatAudioTime(listeningFlow.finalReviewSecondsRemaining)}
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-emerald-500/20 text-xs">
                      <span className="text-slate-300">
                        Answered: <strong className="text-white">{Object.keys(userAnswers).filter(k => Boolean((userAnswers as any)[k])).length}</strong> / {allListeningQuestions.length} Questions
                      </span>
                      <button
                        type="button"
                        onClick={() => void handleSubmitTestRef.current()}
                        disabled={isSubmitting || isTestSubmitted}
                        className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 cursor-pointer transition shadow disabled:opacity-50"
                      >
                        <CheckCircle className="w-3.5 h-3.5" />
                        <span>{isSubmitting ? 'Submitting...' : 'Finish & Submit Test'}</span>
                      </button>
                    </div>
                  </div>
                )}

                {/* Clear Explicit Audio Controls: Start Official Sequence, Pause, Resume, Stop */}
                <div className="flex flex-wrap items-center gap-2">
                  {listeningFlow.stage === 'final_review' ? (
                    <button
                      type="button"
                      onClick={() =>
                        listeningFlow.isSequencePaused ? listeningFlow.resumeSequence() : listeningFlow.pauseSequence()
                      }
                      className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-bold text-xs flex items-center gap-1.5 cursor-pointer transition"
                    >
                      {listeningFlow.isSequencePaused ? <Play className="w-3.5 h-3.5 fill-current" /> : <Pause className="w-3.5 h-3.5" />}
                      <span>{listeningFlow.isSequencePaused ? 'Resume Review Timer' : 'Pause Review Timer'}</span>
                    </button>
                  ) : listeningFlow.stage === 'intro' ||
                    listeningFlow.stage === 'reading_prep' ||
                    listeningFlow.stage === 'starting_recording' ||
                    listeningFlow.stage === 'outro_transition' ||
                    listeningFlow.stage === 'checking_answers' ? (
                    <>
                      {listeningFlow.isSequencePaused ? (
                        <button
                          type="button"
                          onClick={listeningFlow.resumeSequence}
                          className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 cursor-pointer transition shadow"
                        >
                          <Play className="w-3.5 h-3.5 fill-current" />
                          <span>
                            {listeningFlow.stage === 'checking_answers' ? 'Resume Answer Check' : 'Resume Preparation'}
                          </span>
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={listeningFlow.pauseSequence}
                          className="px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 cursor-pointer transition shadow"
                        >
                          <Pause className="w-3.5 h-3.5" />
                          <span>Pause</span>
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={listeningFlow.stopSequence}
                        className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-bold text-xs flex items-center gap-1.5 cursor-pointer transition"
                      >
                        <Square className="w-3 h-3 fill-current" />
                        <span>Stop</span>
                      </button>
                    </>
                  ) : listeningPlayer.isLockedCompleted ? (
                    <span className="px-3 py-1.5 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-xs font-bold flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Section {playingListeningSectionIndex + 1} Completed (Single-Play Rule)</span>
                    </span>
                  ) : (
                    <>
                      {listeningFlow.stage === 'idle' && listeningPlayer.status === 'idle' && (
                        <button
                          type="button"
                          onClick={() => {
                            setSectionTransitionNotice(null);
                            listeningFlow.startExamSequence(playingListeningSectionIndex, true);
                          }}
                          className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 cursor-pointer transition shadow"
                        >
                          <Play className="w-3.5 h-3.5 fill-current" />
                          <span>Start Section {playingListeningSectionIndex + 1} (Examiner Intro + 30s Prep)</span>
                        </button>
                      )}

                      {listeningPlayer.isPlaying && (
                        <button
                          type="button"
                          onClick={listeningPlayer.pausePlayback}
                          className="px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 cursor-pointer transition shadow"
                        >
                          <Pause className="w-3.5 h-3.5" />
                          <span>Pause</span>
                        </button>
                      )}

                      {(listeningPlayer.status === 'paused' || listeningPlayer.status === 'error') && (
                        <button
                          type="button"
                          onClick={() => {
                            setSectionTransitionNotice(null);
                            listeningPlayer.resumePlayback();
                          }}
                          className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 cursor-pointer transition shadow"
                        >
                          <Play className="w-3.5 h-3.5 fill-current" />
                          <span>Resume Audio</span>
                        </button>
                      )}

                      {listeningPlayer.status !== 'idle' && (
                        <button
                          type="button"
                          onClick={listeningFlow.stopSequence}
                          className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-bold text-xs flex items-center gap-1.5 cursor-pointer transition"
                        >
                          <Square className="w-3 h-3 fill-current" />
                          <span>Stop</span>
                        </button>
                      )}
                    </>
                  )}
                </div>

                <div className="w-full bg-slate-800 h-2.5 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-amber-400 transition-all duration-300"
                    style={{ width: `${listeningPlayer.progressPercent}%` }}
                  ></div>
                </div>

                {/* Status / Recovery Notice */}
                {(listeningPlayer.recoveryNotice || sectionTransitionNotice) && (
                  <div className="bg-slate-800/80 border border-slate-700 rounded-xl p-3 text-xs flex flex-wrap items-center justify-between gap-2">
                    <span className={listeningPlayer.status === 'error' ? 'text-amber-300 font-semibold' : 'text-sky-300 font-medium'}>
                      {listeningPlayer.recoveryNotice || sectionTransitionNotice}
                    </span>
                  </div>
                )}
              </div>

              {/* Listening Instructions & Context Box (Transcript hidden during active exam) */}
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs text-slate-700 space-y-2">
                <span className="font-bold text-slate-900 uppercase tracking-wider text-[10px]">
                  Section {activeListeningSectionIndex + 1} Instructions & Context (Questions {activeListeningSectionIndex * 10 + 1}–{activeListeningSectionIndex * 10 + 10})
                </span>
                <p className="text-slate-600 leading-relaxed text-[11px]">
                  {activeListeningSection.audioScenario}
                </p>
                <p className="text-slate-500 text-[11px] border-t border-slate-200 pt-2">
                  Official IELTS sequence: Each section begins with a female examiner introduction and 30 seconds to read the questions before the recording starts, followed by 30 seconds of answer checking between sections and 2 minutes of final review after Section 4. Full transcripts remain hidden until submission.
                </p>
              </div>
            </div>

            {/* Right Column: Section Listening Questions */}
            <div ref={listeningQuestionsRef} className="w-full lg:w-1/2 h-full min-h-0 p-6 overflow-y-auto bg-slate-50">
              <div className="max-w-2xl mx-auto space-y-4 pb-16">
                
                <div className="bg-sky-50 p-3 rounded-xl border border-sky-200 text-xs text-sky-900 flex flex-wrap items-center justify-between gap-2 sticky top-0 bg-sky-50/95 backdrop-blur z-10 shadow-sm">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold">
                      Section {activeListeningSectionIndex + 1} (Questions {activeListeningSectionIndex * 10 + 1}–{activeListeningSectionIndex * 10 + 10})
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleFlag(activeQuestionNumber)}
                    className={`flex items-center gap-1 text-xs font-bold px-2 py-1 rounded transition cursor-pointer ${
                      flaggedQuestions[activeQuestionNumber] 
                        ? 'bg-amber-500 text-slate-950' 
                        : 'bg-white border border-sky-300 text-sky-800'
                    }`}
                  >
                    <Flag className="w-3 h-3" />
                    <span>{flaggedQuestions[activeQuestionNumber] ? 'Flagged' : 'Flag Question'}</span>
                  </button>
                </div>

                {/* Render questions for active section (IDP-style: uniform question cards without audio-driven emphasis) */}
                {activeListeningSection.questions.map(q => (
                  <div 
                    key={q.id} 
                    id={`lq_anchor_${q.number}`}
                    className="p-4 bg-white rounded-xl border border-slate-200 transition"
                    onClick={() => setActiveQuestionNumber(q.number)}
                  >
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <span className="font-bold text-xs text-slate-900 flex items-center gap-1.5">
                        <span className={`w-6 h-6 rounded flex items-center justify-center font-bold text-xs ${
                          userAnswers[q.number] ? 'bg-slate-900 text-white' : 'bg-slate-200 text-slate-700'
                        }`}>
                          {q.number}
                        </span>
                        <span>
                          {(q.type === 'fill_blank' || q.type === 'summary_completion' || q.type === 'short_answer')
                            ? (
                              <>
                                {q.type === 'summary_completion'
                                  ? 'Complete the summary with NO MORE THAN TWO WORDS:'
                                  : q.type === 'short_answer'
                                    ? 'Answer using NO MORE THAN THREE WORDS AND/OR A NUMBER:'
                                    : 'Complete the notes with NO MORE THAN TWO WORDS AND/OR A NUMBER:'}
                                {getEffectiveQuestionWordLimit(q.type, q.correctAnswer)?.exceedsDefaultLabel && (
                                  <span className="block text-[10px] font-normal text-amber-700 mt-0.5">
                                    Legacy item note: stored answer key exceeds the default word limit — manual review advised.
                                  </span>
                                )}
                              </>
                            )
                            : 'Choose the correct letter:'}
                        </span>
                      </span>
                      {flaggedQuestions[q.number] && (
                        <span className="text-[10px] font-bold text-amber-700 bg-amber-100 px-1.5 py-0.5 rounded shrink-0">
                          Flagged
                        </span>
                      )}
                    </div>

                    <p className="text-xs text-slate-700 mb-2 font-medium">{q.questionText}</p>
                    
                    {(q.type === 'fill_blank' || q.type === 'summary_completion' || q.type === 'short_answer') ? (
                      <input
                        type="text"
                        placeholder="Type answer..."
                        value={userAnswers[q.number] || ''}
                        onChange={(e) => handleSelectAnswer(q.number, e.target.value)}
                        onFocus={() => setActiveQuestionNumber(q.number)}
                        onClick={(e) => e.stopPropagation()}
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs focus:ring-2 focus:ring-sky-500 focus:border-sky-500 focus:outline-none"
                      />
                    ) : (
                      <div className="space-y-1.5">
                        {q.options?.map((opt, i) => {
                          const letter = opt[0];
                          const isSelected = userAnswers[q.number] === letter;
                          return (
                            <button
                              key={i}
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setActiveQuestionNumber(q.number);
                                handleSelectAnswer(q.number, letter);
                              }}
                              className={`w-full text-left p-2 border rounded-lg text-xs cursor-pointer transition flex items-center gap-2 select-none ${
                                isSelected
                                  ? 'bg-sky-50 border-sky-400 font-semibold text-slate-900 ring-1 ring-sky-400 shadow-sm'
                                  : 'border-slate-200 hover:bg-slate-50 text-slate-700 hover:border-slate-300'
                              }`}
                            >
                              <span className={`w-5 h-5 rounded-full flex items-center justify-center font-bold text-xs border ${
                                isSelected ? 'border-sky-600 bg-sky-500 text-white' : 'border-slate-300 bg-white text-slate-600'
                              }`}>
                                {letter}
                              </span>
                              <span>{opt}</span>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {/* ================= WRITING MODULE (OFFICIAL 60-MIN COMBINED TASK 1 & TASK 2) ================= */}
        {activeModule === 'writing' && (
          <>
            <div className="w-full lg:w-1/2 h-full min-h-0 p-6 overflow-y-auto border-r border-slate-300 bg-white space-y-4 pb-16">
              {/* Task 1 / Task 2 Combined Exam Navigation Tabs */}
              <div className="grid grid-cols-2 gap-2 border-b border-slate-200 pb-3 sticky top-0 bg-white z-10">
                <button
                  type="button"
                  onClick={() => writingFlow.selectTask(1)}
                  className={`p-2.5 rounded-xl border text-left transition cursor-pointer ${
                    writingFlow.activeTask === 1
                      ? 'bg-amber-50 border-amber-500 ring-1 ring-amber-400 shadow-xs'
                      : 'bg-slate-50 hover:bg-slate-100 border-slate-200'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="font-bold text-xs text-slate-900">
                      Task 1 ({isGeneralTraining ? 'Letter' : 'Visual Report'})
                    </span>
                    <span className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded ${
                      writingFlow.task1Completed
                        ? 'bg-emerald-100 text-emerald-800'
                        : writingFlow.activeTask === 1
                          ? 'bg-amber-500 text-slate-950'
                          : 'bg-slate-200 text-slate-700'
                    }`}>
                      {writingFlow.task1Completed ? 'Reviewable' : formatTimer(writingFlow.task1SecondsRemaining)}
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-600 mt-0.5 flex items-center justify-between">
                    <span>20 mins • Min 150 words</span>
                    <span className={`font-mono font-bold ${wordsInTask1 >= 150 ? 'text-emerald-700' : 'text-slate-500'}`}>
                      {wordsInTask1}w
                    </span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => writingFlow.selectTask(2)}
                  className={`p-2.5 rounded-xl border text-left transition cursor-pointer ${
                    writingFlow.activeTask === 2
                      ? 'bg-amber-50 border-amber-500 ring-1 ring-amber-400 shadow-xs'
                      : 'bg-slate-50 hover:bg-slate-100 border-slate-200'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="font-bold text-xs text-slate-900">
                      Task 2 (Essay • 2× Weight)
                    </span>
                    <span className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded ${
                      writingFlow.task2Started
                        ? 'bg-amber-500 text-slate-950'
                        : 'bg-slate-200 text-slate-600'
                    }`}>
                      {writingFlow.task2Started ? formatTimer(writingFlow.task2SecondsRemaining) : '40:00 Queued'}
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-600 mt-0.5 flex items-center justify-between">
                    <span>40 mins • Min 250 words</span>
                    <span className={`font-mono font-bold ${wordsInTask2 >= 250 ? 'text-emerald-700' : 'text-slate-500'}`}>
                      {wordsInTask2}w
                    </span>
                  </div>
                </button>
              </div>

              {/* Dedicated Active Task Timer & Continuous 60-Min Session Status */}
              <div className="bg-slate-900 text-white rounded-xl p-3.5 border border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-amber-400 shrink-0" />
                  <div>
                    <div className="font-bold text-white">
                      {writingFlow.activeTask === 1
                        ? (writingFlow.task1Completed ? 'Task 1 Review Mode' : 'Task 1 Countdown (20 Mins)')
                        : 'Task 2 Countdown (40 Mins)'}
                    </div>
                    <div className="text-[10px] text-slate-400">
                      Overall 60-Min Exam Session: <span className="font-mono text-amber-300 font-bold">{formatTimer(writingFlow.overallSecondsRemaining)}</span> remaining
                    </div>
                  </div>
                </div>
                <div className="font-mono text-lg font-black text-amber-400 bg-slate-950 px-3 py-1 rounded-lg border border-slate-700">
                  {writingFlow.activeTask === 1
                    ? formatTimer(writingFlow.task1SecondsRemaining)
                    : formatTimer(writingFlow.task2SecondsRemaining)}
                </div>
              </div>

              {writingFlow.transitionNotice && (
                <div className="bg-sky-50 border border-sky-200 rounded-xl p-3 text-xs text-sky-900 flex items-start justify-between gap-2">
                  <div className="flex items-start gap-2">
                    <Sparkles className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
                    <span>{writingFlow.transitionNotice}</span>
                  </div>
                  <button
                    type="button"
                    onClick={writingFlow.dismissNotice}
                    className="text-sky-600 hover:text-sky-900 font-bold text-[11px] shrink-0"
                  >
                    Dismiss
                  </button>
                </div>
              )}

              <div className="border-b border-slate-200 pb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-rose-600">
                  {isGeneralTraining
                    ? `GENERAL TRAINING WRITING • TASK ${writingFlow.activeTask} OF 2`
                    : `ACADEMIC WRITING • TASK ${writingFlow.activeTask} OF 2`}
                </span>
                <h1 className="text-xl font-bold text-slate-900 mt-1">
                  {activeWritingTask.title}
                </h1>
                <div className="flex flex-wrap gap-3 text-xs text-slate-500 mt-2">
                  <span>Suggested Time: {activeWritingTask.suggestedMinutes || (writingFlow.activeTask === 1 ? 20 : 40)} minutes</span>
                  <span>•</span>
                  <span className="font-bold text-slate-800">Minimum {activeWritingTask.minWords || (writingFlow.activeTask === 1 ? 150 : 250)} Words</span>
                  {writingFlow.activeTask === 1 && isGeneralTraining && activeWritingTask.letterTone && (
                    <>
                      <span>•</span>
                      <span className="font-bold text-emerald-700 capitalize">
                        Tone: {activeWritingTask.letterTone.replace('_', '-')} Letter
                      </span>
                    </>
                  )}
                  {writingFlow.activeTask === 1 && !isGeneralTraining && activeWritingTask.chartType && (
                    <>
                      <span>•</span>
                      <span className="font-bold text-sky-700 capitalize">
                        Format: {activeWritingTask.chartType.replace(/_/g, ' ')}
                      </span>
                    </>
                  )}
                </div>
              </div>

              {writingFlow.activeTask === 1 && !isGeneralTraining && (
                <AcademicWritingVisual
                  task={activeWritingTask}
                  contrastTheme={contrastTheme}
                />
              )}

              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 text-xs text-slate-800 space-y-3 leading-relaxed">
                <span className="font-bold text-slate-900 uppercase text-[10px] tracking-wider">
                  {writingFlow.activeTask === 1
                    ? (isGeneralTraining ? 'Task 1 Letter Prompt & Bullet Points' : 'Task 1 Report Instructions & Data')
                    : 'Task 2 Essay Topic & Instructions'}
                </span>
                <p className="font-serif text-sm font-medium text-slate-900 whitespace-pre-line leading-relaxed">
                  {activeWritingTask.prompt}
                </p>
              </div>

              <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-xs text-amber-900 space-y-1">
                <div className="font-bold">Official IELTS Writing Assessment & Band Weighting:</div>
                <div className="text-[11px] text-amber-800 space-y-0.5">
                  <div>
                    • {writingFlow.activeTask === 1 ? 'Task Achievement (TA)' : 'Task Response (TR)'} • Coherence &amp; Cohesion (CC) • Lexical Resource (LR) • Grammatical Range &amp; Accuracy (GRA)
                  </div>
                  <div>
                    • Overall Writing Band combines both tasks with official weighting: Task 2 contributes twice as much as Task 1.
                  </div>
                </div>
              </div>
            </div>

            <div className="w-full lg:w-1/2 h-full min-h-0 p-6 flex flex-col bg-slate-50 pb-16">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2 text-xs">
                <span className="font-bold text-slate-700">
                  {writingFlow.activeTask === 1
                    ? (isGeneralTraining ? 'Write Your Task 1 Letter Below' : 'Write Your Task 1 Visual Report Below')
                    : 'Write Your Task 2 Essay Below'}
                </span>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-mono text-slate-500">
                    T1: {wordsInTask1}w • T2: {wordsInTask2}w
                  </span>
                  <span className={`font-mono font-bold px-2 py-0.5 rounded text-xs ${
                    wordsInActiveTask >= (activeWritingTask.minWords || (writingFlow.activeTask === 1 ? 150 : 250))
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-amber-100 text-amber-800'
                  }`}>
                    {wordsInActiveTask} / {activeWritingTask.minWords || (writingFlow.activeTask === 1 ? 150 : 250)} Words
                  </span>
                </div>
              </div>

              <textarea
                rows={18}
                value={activeWritingEssay}
                onChange={(e) => {
                  const val = e.target.value;
                  if (writingFlow.activeTask === 1) {
                    setTask1Essay(val);
                  } else {
                    setTask2Essay(val);
                  }
                }}
                placeholder={
                  writingFlow.activeTask === 1
                    ? (isGeneralTraining
                        ? 'Begin your formal, semi-formal, or informal letter here (at least 150 words)...'
                        : 'Write your Task 1 visual data overview and key comparisons here (at least 150 words)...')
                    : 'Write your Task 2 essay with clear introduction, body paragraphs, and conclusion here (at least 250 words)...'
                }
                className="flex-1 min-h-0 w-full p-4 border border-slate-300 rounded-xl focus:ring-2 focus:ring-amber-500 focus:outline-none text-xs leading-relaxed font-serif bg-white text-slate-900 resize-none shadow-inner"
              />

              <div className="pt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                {writingFlow.activeTask === 1 ? (
                  <>
                    <span>Task 2 opens automatically after 20:00, or click to continue now.</span>
                    <button
                      type="button"
                      onClick={writingFlow.completeTask1}
                      className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-4 py-2 rounded-xl text-xs transition cursor-pointer flex items-center gap-1.5 shadow-sm"
                    >
                      <span>Complete Task 1 &amp; Continue to Task 2</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => writingFlow.selectTask(1)}
                      className="bg-white hover:bg-slate-100 border border-slate-300 text-slate-800 font-bold px-3.5 py-2 rounded-xl text-xs transition cursor-pointer flex items-center gap-1"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" />
                      <span>Review Task 1 ({wordsInTask1}w)</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleSubmitTest}
                      disabled={isSubmitting}
                      className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-4 py-2 rounded-xl text-xs transition cursor-pointer disabled:opacity-50 shadow-sm flex items-center gap-1.5"
                    >
                      <CheckCircle className="w-3.5 h-3.5" />
                      <span>{isSubmitting ? 'Evaluating Both Tasks...' : 'Submit Complete Writing Test (Task 1 & 2)'}</span>
                    </button>
                  </>
                )}
              </div>
            </div>
          </>
        )}

        {/* ================= SPEAKING MODULE (OFFICIAL 3-PART STRUCTURE) ================= */}
        {activeModule === 'speaking' && (
          <SpeakingExamPanel
            speakingTest={speakingTest}
            stage={speakingStage}
            steps={speakingSteps}
            currentStepIndex={speakingStepIndex}
            responses={speakingResponses}
            recordingElapsedSeconds={speakingRecordingElapsed}
            part2PrepSecondsRemaining={part2PrepSecondsRemaining}
            part2SpeakSecondsRemaining={part2SpeakSecondsRemaining}
            part2Notes={part2Notes}
            onPart2NotesChange={setPart2Notes}
            audioLevel={speakingVolume}
            examinerSpeaking={examinerVoice.isSpeaking}
            examinerVoiceError={examinerVoice.playbackError}
            replayingStepId={replayingSpeakingStepId}
            stepGuardError={speakingStepGuardError}
            isSubmitting={isSubmitting}
            onStartTest={handleStartSpeakingTest}
            onReplayExaminer={() => {
              const step = speakingSteps[speakingStepIndex];
              if (step) {
                examinerVoice.speakQuestion(buildExaminerSpokenPrompt(step, false));
              }
            }}
            onStartRecording={() => {
              void handleStartSpeakingRecording();
            }}
            onStopRecording={() => {
              void handleStopSpeakingRecording();
            }}
            onReplayStudentAudio={handleReplayStudentAudio}
            onStopStudentAudio={stopStudentAudioReplay}
            onContinueNext={handleContinueSpeakingStep}
            onStartPart2SpeakNow={handleStartPart2SpeakNow}
            onFinishExam={() => {
              void handleSubmitTest();
            }}
            onReturnToStep={(idx) => activateSpeakingStep(idx, speakingSteps[idx]?.part === 2 ? 'part2_speak' : undefined)}
          />
        )}

      </main>

      {/* OFFICIAL CD-IELTS BOTTOM NAVIGATION BAR (ALL 40 QUESTIONS) */}
      {(activeModule === 'reading' || activeModule === 'listening') && (
        <footer className="h-12 flex-shrink-0 bg-[#1f2937] text-white px-4 border-t border-slate-700 flex items-center justify-between gap-2 text-xs select-none">
          
          <div className="flex items-center gap-2 overflow-hidden">
            <span className="text-[11px] text-slate-400 font-semibold uppercase whitespace-nowrap hidden sm:inline">
              Questions (1–{questionsList.length})
            </span>
            <div className="flex items-center gap-1 overflow-x-auto max-w-md sm:max-w-2xl py-1">
              {questionsList.map((q) => {
                const isAnswered = Boolean(userAnswers[q.number]);
                const isFlagged = Boolean(flaggedQuestions[q.number]);
                const isActive = activeQuestionNumber === q.number;

                return (
                  <button
                    key={q.number}
                    type="button"
                    onClick={() => scrollToQuestion(q.number)}
                    className={`w-7 h-7 rounded text-[11px] font-bold relative transition flex items-center justify-center cursor-pointer flex-shrink-0 ${
                      isActive 
                        ? 'bg-amber-500 text-slate-950 ring-2 ring-white' 
                        : isAnswered 
                        ? 'bg-slate-700 text-white border border-slate-500' 
                        : 'bg-slate-800 text-slate-400 border border-slate-700 hover:bg-slate-700'
                    }`}
                  >
                    <span>{q.number}</span>
                    {isFlagged && (
                      <span className="w-2 h-2 rounded-full bg-amber-400 absolute -top-1 -right-1"></span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            <button
              type="button"
              onClick={() => {
                if (activeQuestionNumber > 1) {
                  scrollToQuestion(activeQuestionNumber - 1);
                }
              }}
              disabled={activeQuestionNumber === 1}
              className="p-1.5 bg-slate-800 hover:bg-slate-700 rounded text-slate-200 disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => {
                if (activeQuestionNumber < questionsList.length) {
                  scrollToQuestion(activeQuestionNumber + 1);
                }
              }}
              disabled={activeQuestionNumber === questionsList.length}
              className="p-1.5 bg-slate-800 hover:bg-slate-700 rounded text-slate-200 disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

        </footer>
      )}

      {/* Pre-Test Equipment & Audio Device Check */}
      <PreTestAudioCheckModal
        isOpen={pendingAudioCheckModule !== null}
        moduleType={pendingAudioCheckModule || 'listening'}
        testTitle={pendingAudioCheckModule === 'speaking' ? 'CD-IELTS Speaking Module' : 'CD-IELTS Listening Module'}
        category="CD-IELTS"
        hasSpeaking={pendingAudioCheckModule === 'speaking'}
        onProceed={handleAudioCheckPassed}
        onCancel={handleAudioCheckCancelled}
      />

    </div>
  );
};

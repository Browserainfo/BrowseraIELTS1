/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Clock,
  Mic,
  MicOff,
  Play,
  RotateCcw,
  Square,
  Volume2
} from 'lucide-react';
import { SpeakingTest } from '../../types';
import {
  SPEAKING_PART2_MAX_SECONDS,
  SPEAKING_PART2_MIN_GUIDANCE_SECONDS,
  SpeakingQuestionStep,
  SpeakingResponseItem,
  SpeakingStage,
  formatSpeakingDuration,
  isResponseSaved
} from '../../utils/speakingSession';

export interface SpeakingExamPanelProps {
  speakingTest: SpeakingTest;
  stage: SpeakingStage;
  steps: SpeakingQuestionStep[];
  currentStepIndex: number;
  responses: Record<string, SpeakingResponseItem>;
  recordingElapsedSeconds: number;
  part2PrepSecondsRemaining: number;
  part2SpeakSecondsRemaining: number;
  part2Notes: string;
  onPart2NotesChange: (notes: string) => void;
  audioLevel: number;
  examinerSpeaking: boolean;
  examinerVoiceError: string | null;
  replayingStepId: string | null;
  stepGuardError: string | null;
  isSubmitting: boolean;
  onStartTest: () => void;
  onReplayExaminer: () => void;
  onStartRecording: () => void;
  onStopRecording: () => void;
  onReplayStudentAudio: (stepId: string) => void;
  onStopStudentAudio: () => void;
  onContinueNext: () => void;
  onStartPart2SpeakNow: () => void;
  onFinishExam: () => void;
  onReturnToStep: (stepIndex: number) => void;
}

export const SpeakingExamPanel: React.FC<SpeakingExamPanelProps> = ({
  speakingTest,
  stage,
  steps,
  currentStepIndex,
  responses,
  recordingElapsedSeconds,
  part2PrepSecondsRemaining,
  part2SpeakSecondsRemaining,
  part2Notes,
  onPart2NotesChange,
  audioLevel,
  examinerSpeaking,
  examinerVoiceError,
  replayingStepId,
  stepGuardError,
  isSubmitting,
  onStartTest,
  onReplayExaminer,
  onStartRecording,
  onStopRecording,
  onReplayStudentAudio,
  onStopStudentAudio,
  onContinueNext,
  onStartPart2SpeakNow,
  onFinishExam,
  onReturnToStep
}) => {
  const currentStep = steps[currentStepIndex];
  const currentResponse = currentStep ? responses[currentStep.id] : undefined;
  const isRecording = currentResponse?.status === 'recording';
  const isSaving = currentResponse?.status === 'saving';
  const isSaved = isResponseSaved(currentResponse);
  const hasError = currentResponse?.status === 'error';
  const isTranscribing = Boolean(currentResponse?.transcribing);

  const part1Steps = steps.filter(s => s.part === 1);
  const part2Steps = steps.filter(s => s.part === 2);
  const part3Steps = steps.filter(s => s.part === 3);

  const isPartCompleted = (partSteps: SpeakingQuestionStep[]) =>
    partSteps.length > 0 && partSteps.every(s => isResponseSaved(responses[s.id]));

  const activePartNumber: 1 | 2 | 3 | null =
    stage === 'part1'
      ? 1
      : stage === 'part2_prep' || stage === 'part2_speak'
        ? 2
        : stage === 'part3'
          ? 3
          : null;

  const isLastStep = currentStepIndex >= steps.length - 1;
  const completedCount = steps.filter(s => isResponseSaved(responses[s.id])).length;

  // Determine step guidance indicator (1: Listen, 2: Record, 3: Save & Continue)
  const guidanceStep: 1 | 2 | 3 = isSaved ? 3 : isRecording || isSaving ? 2 : 1;

  return (
    <div className="w-full h-full min-h-0 overflow-y-auto overflow-x-hidden bg-slate-50 text-slate-900">
      <div className="max-w-5xl mx-auto px-3 sm:px-6 py-4 sm:py-6 space-y-4 sm:space-y-5 pb-16">
        {/* Top Part Indicator Strip */}
        <section
          aria-label="Speaking Test Progress"
          className="bg-white border border-slate-200 rounded-2xl p-3 sm:p-4 shadow-sm space-y-3"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="min-w-0">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                IELTS Speaking Simulation
              </div>
              <h1 className="text-base sm:text-lg font-extrabold text-slate-900 leading-snug break-words">
                {speakingTest.title}
              </h1>
            </div>

            <div className="flex items-center justify-between sm:justify-end gap-2 text-xs shrink-0">
              {stage === 'part2_prep' && (
                <div className="px-3 py-1.5 rounded-xl bg-amber-50 border border-amber-300 text-amber-900 font-mono font-bold tabular-nums flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-amber-600 shrink-0" />
                  <span>Prep {formatSpeakingDuration(part2PrepSecondsRemaining)}</span>
                </div>
              )}
              {stage === 'part2_speak' && (
                <div
                  className={`px-3 py-1.5 rounded-xl border font-mono font-bold tabular-nums flex items-center gap-1.5 ${
                    part2SpeakSecondsRemaining <= 15
                      ? 'bg-red-50 border-red-300 text-red-700'
                      : 'bg-emerald-50 border-emerald-300 text-emerald-900'
                  }`}
                >
                  <Clock className="w-4 h-4 shrink-0" />
                  <span>Speak {formatSpeakingDuration(part2SpeakSecondsRemaining)}</span>
                </div>
              )}
              {(stage === 'part1' || stage === 'part3') && currentStep && (
                <div className="px-3 py-1.5 rounded-xl bg-slate-100 border border-slate-200 text-slate-800 font-semibold tabular-nums">
                  Part {currentStep.part} • Q{currentStep.questionNumberInPart} of{' '}
                  {currentStep.totalQuestionsInPart}
                </div>
              )}
              {stage === 'review' && (
                <div className="px-3 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 font-semibold tabular-nums">
                  {completedCount} of {steps.length} Saved
                </div>
              )}
            </div>
          </div>

          {/* 3-Part Progress Segments */}
          <div className="grid grid-cols-3 gap-2">
            {[
              {
                part: 1 as const,
                title: 'Part 1',
                subtitle: 'Interview (4–5m)',
                done: isPartCompleted(part1Steps)
              },
              {
                part: 2 as const,
                title: 'Part 2',
                subtitle: 'Cue Card (3–4m)',
                done: isPartCompleted(part2Steps)
              },
              {
                part: 3 as const,
                title: 'Part 3',
                subtitle: 'Discussion (4–5m)',
                done: isPartCompleted(part3Steps)
              }
            ].map(item => {
              const isCurrent = activePartNumber === item.part;
              return (
                <div
                  key={item.part}
                  className={`rounded-xl px-2.5 py-2 border transition ${
                    isCurrent
                      ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                      : item.done
                        ? 'bg-emerald-50 text-emerald-900 border-emerald-200'
                        : 'bg-slate-50 text-slate-600 border-slate-200'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-xs font-bold">{item.title}</span>
                    {item.done && !isCurrent && (
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    )}
                  </div>
                  <div
                    className={`text-[11px] truncate ${
                      isCurrent ? 'text-amber-300' : item.done ? 'text-emerald-700' : 'text-slate-500'
                    }`}
                  >
                    {item.subtitle}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* WELCOME STAGE */}
        {stage === 'welcome' && (
          <section className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-8 shadow-sm space-y-6">
            <div className="space-y-2 max-w-2xl">
              <div className="text-xs font-bold uppercase tracking-wider text-amber-700">
                Before You Begin
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                How Your Speaking Exam Works
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                This simulation follows the three-part IELTS Speaking format. An examiner will read each question aloud one at a time. Record your answer, replay it if you want to check clarity, then click Continue.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4">
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-1.5">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500">Part 1 • 4–5 Mins</div>
                <div className="text-sm font-bold text-slate-900">Introduction & Interview</div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {part1Steps.length} short questions about everyday topics asked one at a time with follow-ups.
                </p>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-1.5">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500">Part 2 • 3–4 Mins</div>
                <div className="text-sm font-bold text-slate-900">Cue Card Long Turn</div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Exactly 1 minute to prepare notes with the cue card visible, followed by 1–2 minutes of continuous speaking.
                </p>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-1.5">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500">Part 3 • 4–5 Mins</div>
                <div className="text-sm font-bold text-slate-900">Two-Way Discussion</div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {part3Steps.length} deeper analytical questions connected to the Part 2 topic, asked individually.
                </p>
              </div>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-xl p-3.5 text-xs text-amber-950 flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
              <p className="leading-relaxed">
                Every question is saved before moving on so none of your recordings are lost. Your final report gives an estimated practice score for study guidance.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
              <div className="text-xs text-slate-500">
                Total questions & tasks: <strong className="text-slate-900">{steps.length}</strong>
              </div>
              <button
                type="button"
                onClick={onStartTest}
                className="w-full sm:w-auto min-h-[48px] px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm rounded-xl shadow-md transition flex items-center justify-center gap-2 cursor-pointer active:scale-[0.99]"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>Start Test</span>
              </button>
            </div>
          </section>
        )}

        {/* PART 1 OR PART 3 QUESTION FLOW */}
        {(stage === 'part1' || stage === 'part3') && currentStep && (
          <div className="space-y-4">
            {/* Simple Step Instruction Bar */}
            <div className="grid grid-cols-3 gap-2 text-xs">
              {[
                { num: 1, text: '1. Listen' },
                { num: 2, text: '2. Record' },
                { num: 3, text: '3. Continue' }
              ].map(s => (
                <div
                  key={s.num}
                  className={`px-3 py-2 rounded-xl border text-center font-semibold ${
                    guidanceStep === s.num
                      ? 'bg-amber-50 border-amber-300 text-amber-900'
                      : guidanceStep > s.num
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                        : 'bg-white border-slate-200 text-slate-500'
                  }`}
                >
                  {s.text}
                </div>
              ))}
            </div>

            {/* Examiner Question Card */}
            <section className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-7 shadow-sm space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-amber-700">
                    Part {currentStep.part} • {currentStep.topic}
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5">
                    {currentStep.isFollowUp ? 'Follow-up Question' : 'Main Topic Question'} • Question{' '}
                    {currentStep.questionNumberInPart} of {currentStep.totalQuestionsInPart}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onReplayExaminer}
                  disabled={isRecording}
                  className="min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-300 bg-slate-50 hover:bg-slate-100 text-slate-800 text-xs font-bold flex items-center gap-2 transition disabled:opacity-40 cursor-pointer"
                >
                  <Volume2 className={`w-4 h-4 ${examinerSpeaking ? 'text-amber-600' : 'text-slate-600'}`} />
                  <span>{examinerSpeaking ? 'Examiner Speaking...' : 'Replay Question'}</span>
                </button>
              </div>

              {currentStep.examinerIntro && (
                <p className="text-xs sm:text-sm text-slate-600 italic bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5">
                  &ldquo;{currentStep.examinerIntro}&rdquo;
                </p>
              )}

              <h2 className="text-lg sm:text-2xl font-bold text-slate-900 leading-snug">
                &ldquo;{currentStep.questionText}&rdquo;
              </h2>

              {examinerVoiceError && (
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-xs text-amber-900 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <span>{examinerVoiceError}</span>
                  <button
                    type="button"
                    onClick={onReplayExaminer}
                    className="min-h-[44px] sm:min-h-[36px] px-3 py-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-lg text-xs shrink-0 cursor-pointer"
                  >
                    Try Voice Again
                  </button>
                </div>
              )}
            </section>

            {/* Recording & Answer Control Deck */}
            <section className="bg-slate-900 text-white rounded-2xl p-4 sm:p-6 border border-slate-800 shadow-md space-y-4">
              {/* Status Strip */}
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-2 font-semibold">
                  {isRecording ? (
                    <>
                      <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse" />
                      <span className="text-red-300">Recording in progress</span>
                    </>
                  ) : isSaving ? (
                    <span className="text-amber-300">Saving your recorded answer...</span>
                  ) : isSaved ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      <span className="text-emerald-300">
                        Answer saved ({formatSpeakingDuration(currentResponse?.durationSeconds || 0)})
                      </span>
                    </>
                  ) : hasError ? (
                    <>
                      <MicOff className="w-4 h-4 text-red-400" />
                      <span className="text-red-300">Microphone attention needed</span>
                    </>
                  ) : (
                    <>
                      <Mic className="w-4 h-4 text-amber-400" />
                      <span className="text-slate-200">Ready — tap Start Recording to answer</span>
                    </>
                  )}
                </div>

                <div className="font-mono font-bold tabular-nums text-amber-300">
                  {isRecording
                    ? formatSpeakingDuration(recordingElapsedSeconds)
                    : isSaved
                      ? formatSpeakingDuration(currentResponse?.durationSeconds || 0)
                      : '00:00'}
                </div>
              </div>

              {/* Audio Input Bar when Recording */}
              {isRecording && (
                <div className="space-y-1.5">
                  <div className="w-full bg-slate-800 h-2.5 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-emerald-400 via-amber-400 to-red-400 transition-all duration-75"
                      style={{ width: `${Math.max(8, audioLevel)}%` }}
                    />
                  </div>
                  <div className="text-[11px] text-slate-400">
                    Speak clearly into your microphone. Tap Stop Recording when finished.
                  </div>
                </div>
              )}

              {/* Error Recovery Notice */}
              {(hasError || stepGuardError) && (
                <div className="bg-red-500/15 border border-red-400/40 rounded-xl p-3 text-xs text-red-200 flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                  <span>{currentResponse?.errorMessage || stepGuardError}</span>
                </div>
              )}

              {/* Saved Audio Transcription status */}
              {isSaved && (
                <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-3 text-xs space-y-1">
                  <div className="text-[11px] font-semibold text-slate-400">
                    {isTranscribing ? 'Processing speech clarity...' : 'Recorded Speech Preview'}
                  </div>
                  <p className="text-slate-200 leading-relaxed">
                    {currentResponse?.transcript?.trim()
                      ? `"${currentResponse.transcript.trim()}"`
                      : 'Audio saved cleanly. Tap Replay Recording to verify your answer.'}
                  </p>
                </div>
              )}

              {/* Primary Touch-Friendly Controls */}
              <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-between gap-2.5 pt-1">
                <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-2.5">
                  {!isRecording ? (
                    <button
                      type="button"
                      onClick={onStartRecording}
                      disabled={isSaving}
                      className={`min-h-[48px] px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition cursor-pointer disabled:opacity-50 ${
                        isSaved
                          ? 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700'
                          : 'bg-red-600 hover:bg-red-500 text-white shadow-md'
                      }`}
                    >
                      {isSaved ? <RotateCcw className="w-4 h-4 shrink-0" /> : <Mic className="w-4 h-4 shrink-0" />}
                      <span>{isSaved ? 'Re-record Answer' : 'Start Recording'}</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={onStopRecording}
                      className="min-h-[48px] px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs sm:text-sm font-extrabold flex items-center justify-center gap-2 shadow-md transition cursor-pointer"
                    >
                      <Square className="w-4 h-4 fill-current shrink-0" />
                      <span>Stop Recording</span>
                    </button>
                  )}

                  {isSaved && !isRecording && currentStep && (
                    <button
                      type="button"
                      onClick={() =>
                        replayingStepId === currentStep.id
                          ? onStopStudentAudio()
                          : onReplayStudentAudio(currentStep.id)
                      }
                      className="min-h-[48px] px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-emerald-300 border border-slate-700 text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition cursor-pointer"
                    >
                      {replayingStepId === currentStep.id ? (
                        <>
                          <Square className="w-3.5 h-3.5 fill-current shrink-0" />
                          <span>Stop Replay</span>
                        </>
                      ) : (
                        <>
                          <Play className="w-3.5 h-3.5 fill-current shrink-0" />
                          <span>Replay Recording</span>
                        </>
                      )}
                    </button>
                  )}
                </div>

                <button
                  type="button"
                  onClick={onContinueNext}
                  disabled={isRecording || isSaving}
                  className={`min-h-[48px] px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition cursor-pointer ${
                    isSaved && !isRecording && !isSaving
                      ? 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-md'
                      : 'bg-slate-800 text-slate-400 border border-slate-700 hover:bg-slate-700'
                  }`}
                >
                  <span>
                    {currentStep.part === 1 && currentStep.questionNumberInPart === currentStep.totalQuestionsInPart
                      ? 'Continue to Part 2'
                      : isLastStep
                        ? 'Continue to Review'
                        : 'Continue to Next Question'}
                  </span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>
              </div>
            </section>
          </div>
        )}

        {/* PART 2: CUE CARD + PREPARATION (1 MIN) + SPEAKING (1-2 MIN) */}
        {(stage === 'part2_prep' || stage === 'part2_speak') && currentStep && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
            {/* Persistent Cue Card (Always visible during Prep AND Speaking) */}
            <section
              aria-label="Part 2 Cue Card"
              className="lg:col-span-6 bg-white border-2 border-slate-300 rounded-2xl p-4 sm:p-6 shadow-sm space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-amber-700">
                    Part 2 • Candidate Task Card
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5">
                    Keep this card on screen while preparing and speaking
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onReplayExaminer}
                  disabled={isRecording}
                  className="min-h-[44px] px-3 py-2 rounded-xl border border-slate-300 bg-slate-50 hover:bg-slate-100 text-slate-800 text-xs font-bold flex items-center gap-1.5 transition disabled:opacity-40 cursor-pointer"
                >
                  <Volume2 className="w-4 h-4 text-slate-600" />
                  <span>Replay Prompt</span>
                </button>
              </div>

              <div className="space-y-3">
                <h2 className="text-base sm:text-xl font-extrabold text-slate-900 leading-snug">
                  {currentStep.questionText}
                </h2>
                <div className="text-xs font-bold text-slate-700 uppercase tracking-wide">
                  You should say:
                </div>
                <ul className="space-y-2 pl-5 list-disc text-sm text-slate-800 leading-relaxed">
                  {(currentStep.bulletPoints || []).map((bp, idx) => (
                    <li key={idx}>{bp}</li>
                  ))}
                </ul>
              </div>

              {stage === 'part2_prep' && (
                <div className="space-y-1.5 pt-2 border-t border-slate-100">
                  <label
                    htmlFor="part2-prep-notes"
                    className="block text-xs font-bold text-slate-700"
                  >
                    Preparation Notes (Optional — private to you)
                  </label>
                  <textarea
                    id="part2-prep-notes"
                    value={part2Notes}
                    onChange={e => onPart2NotesChange(e.target.value)}
                    placeholder="Jot down keywords or ideas to cover all bullet points..."
                    rows={4}
                    className="w-full rounded-xl border border-slate-300 bg-slate-50 p-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-400"
                  />
                </div>
              )}

              {stage === 'part2_speak' && part2Notes.trim() && (
                <div className="bg-amber-50/70 border border-amber-200 rounded-xl p-3 space-y-1">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-amber-800">
                    Your Prep Notes
                  </div>
                  <p className="text-xs text-slate-800 whitespace-pre-line">{part2Notes}</p>
                </div>
              )}
            </section>

            {/* Right / Bottom Stage Deck: Prep Timer OR Speaking Controls */}
            <section className="lg:col-span-6 bg-slate-900 text-white rounded-2xl p-4 sm:p-6 border border-slate-800 shadow-md space-y-5">
              {stage === 'part2_prep' ? (
                <>
                  <div className="space-y-2 text-center py-2">
                    <div className="text-xs font-bold uppercase tracking-wider text-amber-400">
                      1-Minute Preparation Time
                    </div>
                    <div className="text-5xl font-extrabold font-mono tabular-nums text-white">
                      {formatSpeakingDuration(part2PrepSecondsRemaining)}
                    </div>
                    <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
                      Read your cue card carefully and organize your talk. Your 2-minute speaking turn begins automatically when this timer reaches zero.
                    </p>
                  </div>

                  {examinerVoiceError && (
                    <div className="bg-amber-500/15 border border-amber-400/40 rounded-xl p-3 text-xs text-amber-200">
                      {examinerVoiceError}
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={onStartPart2SpeakNow}
                    className="w-full min-h-[48px] px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm transition flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Mic className="w-4 h-4 shrink-0" />
                    <span>I Am Ready — Start Speaking Now</span>
                  </button>
                </>
              ) : (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                        Part 2 • Speaking Turn (1–2 Minutes)
                      </div>
                      <div className="text-xs text-slate-400 mt-0.5">
                        {recordingElapsedSeconds < SPEAKING_PART2_MIN_GUIDANCE_SECONDS && isRecording
                          ? 'Keep speaking until you pass 01:00 if possible.'
                          : 'Speak naturally until the timer ends or tap Stop Recording.'}
                      </div>
                    </div>
                    <div className="text-right font-mono tabular-nums">
                      <div className="text-2xl font-extrabold text-amber-300">
                        {formatSpeakingDuration(part2SpeakSecondsRemaining)}
                      </div>
                      <div className="text-[11px] text-slate-400">
                        Max {formatSpeakingDuration(SPEAKING_PART2_MAX_SECONDS)}
                      </div>
                    </div>
                  </div>

                  {/* Status + Progress */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-200">
                        {isRecording
                          ? 'Recording your talk...'
                          : isSaving
                            ? 'Saving your recording...'
                            : isSaved
                              ? `Saved (${formatSpeakingDuration(currentResponse?.durationSeconds || 0)})`
                              : hasError
                                ? 'Microphone paused — tap Start Recording below'
                                : 'Tap Start Recording to speak for 1–2 minutes'}
                      </span>
                      <span className="font-mono tabular-nums text-emerald-300">
                        Recorded {formatSpeakingDuration(isRecording ? recordingElapsedSeconds : currentResponse?.durationSeconds || 0)}
                      </span>
                    </div>

                    {isRecording && (
                      <div className="w-full bg-slate-800 h-2.5 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-emerald-400 via-amber-400 to-red-400 transition-all duration-75"
                          style={{ width: `${Math.max(8, audioLevel)}%` }}
                        />
                      </div>
                    )}
                  </div>

                  {(hasError || stepGuardError) && (
                    <div className="bg-red-500/15 border border-red-400/40 rounded-xl p-3 text-xs text-red-200 flex items-start gap-2">
                      <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                      <span>{currentResponse?.errorMessage || stepGuardError}</span>
                    </div>
                  )}

                  {isSaved && (
                    <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-3 text-xs space-y-1">
                      <div className="text-[11px] font-semibold text-slate-400">
                        {isTranscribing ? 'Processing speech clarity...' : 'Recorded Talk Preview'}
                      </div>
                      <p className="text-slate-200 leading-relaxed max-h-28 overflow-y-auto">
                        {currentResponse?.transcript?.trim()
                          ? `"${currentResponse.transcript.trim()}"`
                          : 'Audio saved cleanly. You can replay it before continuing to Part 3.'}
                      </p>
                    </div>
                  )}

                  <div className="flex flex-col gap-2.5">
                    {!isRecording ? (
                      <button
                        type="button"
                        onClick={onStartRecording}
                        disabled={isSaving}
                        className={`w-full min-h-[48px] px-5 py-2.5 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition cursor-pointer disabled:opacity-50 ${
                          isSaved
                            ? 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700'
                            : 'bg-red-600 hover:bg-red-500 text-white shadow-md'
                        }`}
                      >
                        {isSaved ? <RotateCcw className="w-4 h-4 shrink-0" /> : <Mic className="w-4 h-4 shrink-0" />}
                        <span>{isSaved ? 'Re-record Long Turn' : 'Start Recording'}</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={onStopRecording}
                        className="w-full min-h-[48px] px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-sm font-extrabold flex items-center justify-center gap-2 shadow-md transition cursor-pointer"
                      >
                        <Square className="w-4 h-4 fill-current shrink-0" />
                        <span>Stop Recording & Save</span>
                      </button>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {isSaved && !isRecording && (
                        <button
                          type="button"
                          onClick={() =>
                            replayingStepId === currentStep.id
                              ? onStopStudentAudio()
                              : onReplayStudentAudio(currentStep.id)
                          }
                          className="min-h-[48px] px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-emerald-300 border border-slate-700 text-xs font-bold flex items-center justify-center gap-2 transition cursor-pointer"
                        >
                          {replayingStepId === currentStep.id ? (
                            <>
                              <Square className="w-3.5 h-3.5 fill-current shrink-0" />
                              <span>Stop Replay</span>
                            </>
                          ) : (
                            <>
                              <Play className="w-3.5 h-3.5 fill-current shrink-0" />
                              <span>Replay Recording</span>
                            </>
                          )}
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={onContinueNext}
                        disabled={isRecording || isSaving}
                        className={`min-h-[48px] px-5 py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition cursor-pointer ${
                          isSaved ? '' : 'sm:col-span-2'
                        } ${
                          isSaved && !isRecording && !isSaving
                            ? 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-md'
                            : 'bg-slate-800 text-slate-400 border border-slate-700 hover:bg-slate-700'
                        }`}
                      >
                        <span>Continue to Part 3</span>
                        <ArrowRight className="w-4 h-4 shrink-0" />
                      </button>
                    </div>
                  </div>
                </>
              )}
            </section>
          </div>
        )}

        {/* FINAL REVIEW & FINISH TEST */}
        {stage === 'review' && (
          <section className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-7 shadow-sm space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-4">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                  Final Step • Review Recordings
                </div>
                <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 mt-0.5">
                  All Three Parts Ready for Submission
                </h2>
                <p className="text-xs text-slate-600 mt-0.5">
                  You can replay any saved recording below before submitting your speaking exam.
                </p>
              </div>
              <button
                type="button"
                onClick={onFinishExam}
                disabled={isSubmitting}
                className="w-full sm:w-auto min-h-[48px] px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm rounded-xl shadow-md transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{isSubmitting ? 'Evaluating Your Speaking...' : 'Finish Test & View Score'}</span>
              </button>
            </div>

            <div className="space-y-2.5">
              {steps.map((step, idx) => {
                const resp = responses[step.id];
                const saved = isResponseSaved(resp);
                const playingThis = replayingStepId === step.id;
                return (
                  <div
                    key={step.id}
                    className="border border-slate-200 rounded-xl p-3.5 bg-slate-50/70 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span className="font-bold text-slate-900">
                          Part {step.part} {step.part === 2 ? 'Cue Card' : `Q${step.questionNumberInPart}`}
                        </span>
                        <span className="text-slate-500">• {step.topic}</span>
                        {saved ? (
                          <span className="text-emerald-700 font-semibold tabular-nums">
                            Saved ({formatSpeakingDuration(resp?.durationSeconds || 0)})
                          </span>
                        ) : (
                          <span className="text-red-600 font-semibold">Missing recording</span>
                        )}
                      </div>
                      <p className="text-xs text-slate-700 font-medium leading-snug">{step.questionText}</p>
                      {resp?.transcript?.trim() && (
                        <p className="text-xs text-slate-500 italic line-clamp-2">
                          &ldquo;{resp.transcript.trim()}&rdquo;
                        </p>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      {saved && (
                        <button
                          type="button"
                          onClick={() => (playingThis ? onStopStudentAudio() : onReplayStudentAudio(step.id))}
                          className="min-h-[44px] px-3.5 py-2 rounded-xl bg-white hover:bg-slate-100 border border-slate-300 text-slate-800 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                        >
                          {playingThis ? <Square className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current" />}
                          <span>{playingThis ? 'Stop' : 'Replay'}</span>
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => onReturnToStep(idx)}
                        className="min-h-[44px] px-3.5 py-2 rounded-xl bg-white hover:bg-slate-100 border border-slate-300 text-slate-700 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Re-record</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

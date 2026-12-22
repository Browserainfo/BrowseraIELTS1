/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { 
  X, 
  Award, 
  CheckCircle2, 
  XCircle, 
  AlertTriangle, 
  Sparkles, 
  UserCheck, 
  Clock, 
  HelpCircle,
  TrendingUp,
  FileText,
  ArrowLeft,
  BookOpen,
  Headphones,
  FileEdit,
  Mic
} from 'lucide-react';
import { MockModuleKey, TestSubmission } from '../../types';
import { COMPLETE_MOCK_MODULE_LABELS, COMPLETE_MOCK_SEQUENCE } from '../../data/tests/fullMockCatalog';
import { apiService } from '../../services/apiService';
import { DataService } from '../../services/dataService';
import { getIeltsBandDescriptor } from '../../utils/ieltsScoring';

import { performLinguisticWritingEvaluation, combineWritingEvaluations, WRITING_FALLBACK_NOTICE } from '../../server/linguisticEvaluator';

interface MistakeAnalysisModalProps {
  submission: TestSubmission | null;
  allSubmissions?: TestSubmission[];
  onClose: () => void;
}

export const MistakeAnalysisModal: React.FC<MistakeAnalysisModalProps> = ({
  submission: rootSubmission,
  allSubmissions,
  onClose
}) => {
  const [drilldownSubmission, setDrilldownSubmission] = useState<TestSubmission | null>(null);
  const [fetchedSubmissions, setFetchedSubmissions] = useState<TestSubmission[] | null>(null);

  useEffect(() => {
    setDrilldownSubmission(null);
  }, [rootSubmission?.id]);

  const submission = drilldownSubmission || rootSubmission;

  useEffect(() => {
    if (!rootSubmission || rootSubmission.module !== 'full_mock') return;
    if (allSubmissions && allSubmissions.length > 0) return;
    let cancelled = false;
    void apiService.getSubmissions().then((rows) => {
      if (!cancelled && Array.isArray(rows)) {
        setFetchedSubmissions(rows);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [rootSubmission?.id, rootSubmission?.module, allSubmissions]);

  if (!submission) return null;

  const isFullMock = submission.module === 'full_mock';
  const lookupPool: TestSubmission[] = allSubmissions || fetchedSubmissions || DataService.getSubmissions();

  const correctAnswersCount = submission.questionAnalysis 
    ? submission.questionAnalysis.filter(q => q.isCorrect).length 
    : submission.correctCount || 0;

  const totalQuestions = submission.questionAnalysis 
    ? submission.questionAnalysis.length 
    : submission.totalQuestions || 0;

  // Writing module evaluation & word count audit
  const countWords = (text?: string) =>
    text ? text.trim().split(/\s+/).filter(w => /[a-zA-Z0-9]/.test(w)).length : 0;

  const isWriting = submission.module === 'writing' || Boolean(submission.writtenText) || submission.task1Text !== undefined || submission.task2Text !== undefined;
  const writingCourseType: 'ielts_academic' | 'ielts_general' =
    submission.courseType === 'ielts_general' ? 'ielts_general' : 'ielts_academic';
  const hasSeparateTaskFields =
    isWriting && (submission.task1Text !== undefined || submission.task2Text !== undefined || Boolean(submission.aiReport?.task1Report && submission.aiReport?.task2Report));

  const isTask1 = !hasSeparateTaskFields && submission.testTitle?.toLowerCase().includes('task 1');
  const minRequiredWords = submission.aiReport?.minRequiredWords ?? (hasSeparateTaskFields ? 400 : (isTask1 ? 150 : 250));

  const task1WordCount = countWords(submission.task1Text);
  const task2WordCount = countWords(submission.task2Text);
  const writingWordCount = hasSeparateTaskFields
    ? (task1WordCount + task2WordCount)
    : (submission.aiReport?.wordCount ?? countWords(submission.writtenText));

  // Derive effective AI report, evaluating dynamically if legacy submission or missing dual-task breakdown
  const effectiveAiReport = (() => {
    if (!isWriting) return submission.aiReport;
    if (hasSeparateTaskFields) {
      if (submission.aiReport?.task1Report && submission.aiReport?.task2Report) {
        return submission.aiReport;
      }
      const r1 = performLinguisticWritingEvaluation(
        submission.task1Prompt || `${submission.testTitle} Task 1`,
        submission.task1Text || '',
        1,
        writingCourseType
      );
      const r2 = performLinguisticWritingEvaluation(
        submission.task2Prompt || `${submission.testTitle} Task 2`,
        submission.task2Text || '',
        2,
        writingCourseType
      );
      return combineWritingEvaluations(r1, r2, writingCourseType);
    }
    if (submission.writtenText && (!submission.aiReport || submission.aiReport.wordCount === undefined)) {
      return performLinguisticWritingEvaluation(submission.testTitle, submission.writtenText, isTask1 ? 1 : 2, writingCourseType);
    }
    return submission.aiReport;
  })();

  const isUnderLength = hasSeparateTaskFields
    ? (task1WordCount < 150 || task2WordCount < 250)
    : (isWriting && writingWordCount < minRequiredWords);
  const shortfallWords = hasSeparateTaskFields
    ? Math.max(0, 150 - task1WordCount) + Math.max(0, 250 - task2WordCount)
    : (isWriting ? Math.max(0, minRequiredWords - writingWordCount) : 0);

  const task1BandValue = submission.task1Band ?? effectiveAiReport?.task1Band ?? effectiveAiReport?.task1Report?.overallBand;
  const task2BandValue = submission.task2Band ?? effectiveAiReport?.task2Band ?? effectiveAiReport?.task2Report?.overallBand;

  const isSpeaking = submission.module === 'speaking';
  const isAssessmentIncomplete =
    !submission.teacherReviewed &&
    Boolean(
      submission.assessmentIncomplete ||
      effectiveAiReport?.assessmentIncomplete ||
      effectiveAiReport?.overallBand === null ||
      submission.overallBand === null
    );

  const rawDisplayBand = submission.teacherAdjustedBand ??
    (isAssessmentIncomplete
      ? null
      : (effectiveAiReport?.overallBand ?? submission.overallBand ?? submission.rawBandScore ?? 0.0));
  const displayBand = typeof rawDisplayBand === 'number' ? rawDisplayBand : null;

  const descriptor = displayBand !== null ? getIeltsBandDescriptor(displayBand) : null;

  const isHeuristicFallback =
    (isWriting || isSpeaking) &&
    (effectiveAiReport?.evaluationSource === 'heuristic_fallback' || !effectiveAiReport?.isLiveAIEvaluation);

  const formatDurationLabel = (secs: number) => {
    const safe = Math.max(0, Math.round(secs || 0));
    const m = Math.floor(safe / 60);
    const s = safe % 60;
    return m > 0 ? `${m}m ${s}s` : `${s}s`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start sm:items-center justify-center p-2.5 sm:p-4 bg-slate-950/80 backdrop-blur-sm overflow-y-auto">
      <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full p-4 sm:p-8 border border-slate-200 my-4 sm:my-8 space-y-5 sm:space-y-6">
        
        {/* Header */}
        <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4">
          <div className="min-w-0">
            {drilldownSubmission && (
              <button
                type="button"
                onClick={() => setDrilldownSubmission(null)}
                className="mb-2 text-xs font-bold text-slate-700 hover:text-slate-950 flex items-center gap-1 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to Complete Mock Summary</span>
              </button>
            )}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700 bg-amber-50 px-2.5 py-0.5 rounded border border-amber-200">
                {isFullMock
                  ? 'Complete 4-Module Practice Mock Report'
                  : isSpeaking
                    ? (isHeuristicFallback ? 'Rule-Based Speaking Practice Estimate' : 'Estimated Practice Speaking Report')
                    : isWriting && !submission.teacherReviewed
                      ? (isHeuristicFallback ? 'Rule-Based Writing Practice Estimate (Not Official)' : 'Provisional AI Writing Practice Report')
                      : 'Mistake Diagnostic Report'}
              </span>
              <span className="text-xs font-mono text-slate-500">
                Submitted {submission.submittedAt}
              </span>
            </div>
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 mt-1 break-words">{submission.testTitle}</h2>
            <p className="text-xs text-slate-500">
              Candidate: <span className="font-semibold text-slate-800">{submission.studentName}</span> ({submission.candidateNumber})
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 transition shrink-0 cursor-pointer"
            aria-label="Close report"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Score Summary Banner */}
        <div className="bg-gradient-to-r from-slate-900 to-slate-950 text-white rounded-2xl p-5 border border-slate-800 shadow-md">
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 items-center">
            
            <div className="sm:border-r sm:border-slate-800 pr-4">
              <div className="text-[11px] text-slate-400 font-semibold uppercase">
                {isAssessmentIncomplete
                  ? 'Assessment Status'
                  : isFullMock
                    ? 'Overall Estimated Band'
                    : isSpeaking || (isWriting && !submission.teacherReviewed)
                      ? 'Estimated Practice Band'
                      : 'Practice Band Score'}
              </div>
              <div className={`font-extrabold text-amber-400 mt-1 flex items-baseline gap-1 tabular-nums ${displayBand === null ? 'text-xl leading-tight' : 'text-4xl'}`}>
                {displayBand === null ? (
                  <span>Assessment incomplete</span>
                ) : (
                  <>
                    <span>Band {displayBand}</span>
                    <span className="text-xs text-slate-400 font-normal">/ 9.0</span>
                  </>
                )}
              </div>
              <div className={`text-[10px] font-medium mt-1 ${descriptor ? 'text-emerald-400' : 'text-amber-200'}`}>
                {descriptor
                  ? `${descriptor.label} (${descriptor.cefr})`
                  : 'Audio pronunciation could not be assessed'}
              </div>
              {hasSeparateTaskFields && task1BandValue !== undefined && task2BandValue !== undefined && (
                <div className="text-[10px] text-amber-300 font-mono mt-1">
                  T1: {task1BandValue} • T2: {task2BandValue} (2× weight)
                </div>
              )}
            </div>

            {isFullMock ? (
              <div className="sm:border-r sm:border-slate-800 pr-4">
                <div className="text-[11px] text-slate-400 font-semibold uppercase">Mock Modules Completed</div>
                <div className="text-2xl font-bold text-white mt-1 tabular-nums">
                  {COMPLETE_MOCK_SEQUENCE.filter((m) => Boolean(submission.mockModuleScores?.[m])).length} / 4 Modules
                </div>
                <div className="text-[10px] text-slate-400 mt-1">
                  Reading · Listening · Writing · Speaking
                </div>
              </div>
            ) : totalQuestions > 0 ? (
              <div className="sm:border-r sm:border-slate-800 pr-4">
                <div className="text-[11px] text-slate-400 font-semibold uppercase">Accuracy Rate</div>
                <div className="text-2xl font-bold text-white mt-1">
                  {correctAnswersCount} / {totalQuestions} Correct
                </div>
                <div className="text-[10px] text-slate-400 mt-1">
                  {Math.round((correctAnswersCount / totalQuestions) * 100)}% Raw Accuracy
                </div>
              </div>
            ) : (
              <div className="sm:border-r sm:border-slate-800 pr-4">
                <div className="text-[11px] text-slate-400 font-semibold uppercase">
                  {hasSeparateTaskFields ? 'Combined Word Count' : isSpeaking ? 'Recorded Duration' : 'Word Count / Duration'}
                </div>
                <div className="text-2xl font-bold text-white mt-1 tabular-nums">
                  {isWriting ? `${writingWordCount} Words` : formatDurationLabel(submission.timeSpentSeconds)}
                </div>
                {hasSeparateTaskFields ? (
                  <div className={`text-[10px] font-semibold mt-1 flex items-center gap-1 ${isUnderLength ? 'text-rose-400' : 'text-emerald-400'}`}>
                    {isUnderLength ? <AlertTriangle className="w-3 h-3 shrink-0" /> : <CheckCircle2 className="w-3 h-3 shrink-0" />}
                    <span>T1: {task1WordCount}/150+ • T2: {task2WordCount}/250+</span>
                  </div>
                ) : isWriting ? (
                  isUnderLength ? (
                    <div className="text-[10px] text-rose-400 font-semibold mt-1 flex items-center gap-1">
                      <AlertTriangle className="w-3 h-3 text-rose-400 shrink-0" />
                      <span>Under-length penalty ({writingWordCount}/{minRequiredWords} words • {shortfallWords} short)</span>
                    </div>
                  ) : (
                    <div className="text-[10px] text-emerald-400 font-semibold mt-1 flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0" />
                      <span>Meets official threshold ({writingWordCount}/{minRequiredWords}+ words)</span>
                    </div>
                  )
                ) : (
                  <div className="text-[10px] text-slate-400 mt-1">Speaking duration logged</div>
                )}
              </div>
            )}

            <div className="sm:border-r sm:border-slate-800 pr-4">
              <div className="text-[11px] text-slate-400 font-semibold uppercase">Teacher Verification</div>
              <div className="text-sm font-bold text-slate-200 mt-1 flex items-center gap-1.5">
                {submission.teacherReviewed ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span className="text-emerald-300">Reviewed & Approved</span>
                  </>
                ) : (
                  <>
                    <Clock className="w-4 h-4 text-amber-400" />
                    <span className="text-amber-300">
                      {isAssessmentIncomplete
                        ? 'Assessment incomplete'
                        : isFullMock
                          ? 'Practice Estimate'
                          : isHeuristicFallback
                            ? 'Rule-Based Estimate (No Live AI)'
                            : (isWriting || isSpeaking)
                              ? 'Provisional AI Estimate'
                              : 'Auto-Graded (Answer Key)'}
                    </span>
                  </>
                )}
              </div>
              <div className="text-[10px] text-slate-400 mt-1">
                {submission.teacherName ? `Examiner: ${submission.teacherName}` : 'Faculty check pending'}
              </div>
            </div>

            <div>
              <div className="text-[11px] text-slate-400 font-semibold uppercase">Exam Module</div>
              <div className="text-sm font-bold text-amber-400 capitalize mt-1">
                {submission.courseType.replace(/_/g, ' ')}
              </div>
              <div className="text-[10px] text-slate-400 uppercase font-semibold mt-1">
                {isFullMock ? 'Complete 4-Module Mock' : `${submission.module} Test`}
              </div>
            </div>

          </div>
        </div>

        {/* Complete 4-Module Mock Breakdown Grid */}
        {isFullMock && submission.mockModuleScores && (
          <div className="space-y-4">
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-3.5 text-xs text-amber-950 flex items-start gap-2.5">
              <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
              <div className="leading-relaxed">
                <span className="font-bold">Complete Mock Practice Estimate Notice:</span>{' '}
                Reading and Listening reflect objective answer-key scoring. Writing and Speaking represent automated practice estimates pending faculty review. Overall IELTS Band averages all four modules rounded to the nearest 0.5 band.
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {COMPLETE_MOCK_SEQUENCE.map((modKey, idx) => {
                const modData = submission.mockModuleScores?.[modKey];
                const matchingSub = modData?.submissionId
                  ? lookupPool.find((s) => s.id === modData.submissionId)
                  : undefined;
                const iconMap: Record<MockModuleKey, React.ReactNode> = {
                  reading: <BookOpen className="w-4 h-4 text-amber-600" />,
                  listening: <Headphones className="w-4 h-4 text-sky-600" />,
                  writing: <FileEdit className="w-4 h-4 text-rose-600" />,
                  speaking: <Mic className="w-4 h-4 text-emerald-600" />,
                };
                return (
                  <div
                    key={modKey}
                    className="border border-slate-200 rounded-xl p-4 bg-slate-50/70 flex flex-col justify-between space-y-3"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5">
                          {iconMap[modKey]}
                          <span className="text-xs font-bold text-slate-900">
                            {idx + 1}. {COMPLETE_MOCK_MODULE_LABELS[modKey]}
                          </span>
                        </div>
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      </div>
                      <div className={`font-extrabold tabular-nums pt-1 ${modData?.assessmentIncomplete || modData?.band === null ? 'text-sm text-amber-800' : 'text-2xl text-slate-900'}`}>
                        {modData?.assessmentIncomplete || modData?.band === null
                          ? 'Assessment incomplete'
                          : `Band ${Number(modData?.band || 0).toFixed(1)}`}
                      </div>
                      <div className="text-[11px] text-slate-600">
                        {modData?.assessmentIncomplete || modData?.band === null
                          ? 'Missing audio pronunciation assessment'
                          : typeof modData?.correctCount === 'number'
                            ? `${modData.correctCount} / ${modData.totalQuestions || 40} Correct`
                            : typeof modData?.task1Band === 'number' && typeof modData?.task2Band === 'number'
                              ? `T1: ${modData.task1Band} · T2: ${modData.task2Band}`
                              : modData?.isPracticeEstimate
                                ? 'Automated practice estimate'
                                : 'Completed'}
                      </div>
                    </div>

                    {matchingSub && (
                      <button
                        type="button"
                        onClick={() => setDrilldownSubmission(matchingSub)}
                        className="w-full py-1.5 px-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-[11px] font-bold transition cursor-pointer whitespace-nowrap"
                      >
                        Inspect {COMPLETE_MOCK_MODULE_LABELS[modKey]} Details
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* IELTS Official Under-Length Warning Callout Box */}
        {isWriting && isUnderLength && (
          <div className="bg-rose-50 border border-rose-200 rounded-xl p-4 space-y-1.5">
            <div className="flex items-center gap-2 text-rose-700 font-bold uppercase tracking-wider text-xs">
              <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
              <span>Official IELTS Under-Length Warning ({shortfallWords} Words Short)</span>
            </div>
            <p className="text-xs text-rose-950 leading-relaxed font-medium">
              {hasSeparateTaskFields ? (
                <>
                  Official IELTS Writing requires at least <strong className="font-bold">150 words</strong> for Task 1 (submitted: <strong className="font-bold">{task1WordCount}</strong>) and <strong className="font-bold">250 words</strong> for Task 2 (submitted: <strong className="font-bold">{task2WordCount}</strong>). Under-length tasks receive strict Task Achievement / Task Response band caps.
                </>
              ) : (
                <>
                  Academic Writing Task {isTask1 ? '1' : '2'} requires a minimum of <strong className="text-rose-900 font-bold">{minRequiredWords} words</strong>. 
                  This submission contains only <strong className="text-rose-900 font-bold">{writingWordCount} words</strong>. In accordance with official IELTS band descriptors, under-length essays cannot sufficiently develop arguments or demonstrate the required grammatical and lexical complexity, resulting in strict Task Response band caps.
                </>
              )}
            </p>
          </div>
        )}

        {/* Speaking Estimated Practice Score & Acoustic Limitation Notice */}
        {isSpeaking && (
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-3.5 text-xs text-amber-950 flex items-start gap-2.5">
            <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
            <div className="space-y-1 leading-relaxed">
              <div className="font-bold text-amber-900">
                {isAssessmentIncomplete
                  ? 'Assessment incomplete — Audio Pronunciation Not Assessed'
                  : 'Estimated Practice Score (Not an Official IELTS Result)'}
              </div>
              <p>
                {isAssessmentIncomplete
                  ? 'No numeric Speaking band is assigned because Pronunciation cannot be evaluated from a text transcript alone. Missing audio features: word and sentence stress, rhythm, intonation, and individual sound intelligibility. Fluency, Lexical Resource, and Grammar show transcript-only practice feedback pending examiner audio review.'
                  : (effectiveAiReport?.disclaimer ||
                      'These criteria scores and feedback suggestions are generated from your recorded responses for study practice. Your trainer may also review your submission and leave faculty marks.')}
              </p>
              {effectiveAiReport?.missingCriteria && effectiveAiReport.missingCriteria.length > 0 && (
                <p className="text-[11px] text-amber-900 font-semibold">
                  Missing: {effectiveAiReport.missingCriteria.join('; ')}
                </p>
              )}
              {effectiveAiReport?.acousticNote && !isAssessmentIncomplete && (
                <p className="text-[11px] text-amber-900/90 font-medium">{effectiveAiReport.acousticNote}</p>
              )}
              {effectiveAiReport?.fallbackNotice && (
                <p className="text-[11px] text-amber-800 italic">{effectiveAiReport.fallbackNotice}</p>
              )}
            </div>
          </div>
        )}

        {/* Writing Fallback Notice (when evaluated by local rule-based fallback instead of live AI) */}
        {isWriting && !submission.teacherReviewed && isHeuristicFallback && (
          <div className="bg-amber-50 border border-amber-300 rounded-xl p-3.5 text-xs text-amber-950 flex items-start gap-2.5">
            <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
            <div className="space-y-0.5 leading-relaxed">
              <div className="font-bold text-amber-900">Rule-Based Practice Estimate — Not an Official IELTS Band</div>
              <p>{effectiveAiReport?.fallbackNotice || WRITING_FALLBACK_NOTICE}</p>
            </div>
          </div>
        )}

        {/* Teacher Feedback Note (If reviewed) */}
        {submission.teacherFeedbackNotes && (
          <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 space-y-1">
            <div className="flex items-center gap-2 text-xs font-bold text-emerald-800">
              <UserCheck className="w-4 h-4" />
              <span>Certified Faculty Remarks ({submission.teacherName || 'Master Trainer'})</span>
            </div>
            <p className="text-xs text-emerald-950 leading-relaxed font-medium">
              "{submission.teacherFeedbackNotes}"
            </p>
          </div>
        )}

        {/* AI Rubric Criteria Breakdown (Dual-Task Writing OR Single-Task Writing / Speaking) */}
        {hasSeparateTaskFields && effectiveAiReport?.task1Report && effectiveAiReport?.task2Report ? (
          <div className="space-y-4">
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-3.5 text-xs text-amber-950 flex flex-wrap items-center justify-between gap-2">
              <div className="font-bold flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-amber-600" />
                <span>Combined Writing Weighting Breakdown ({effectiveAiReport.modelUsed || 'Practice Rubric'})</span>
              </div>
              <div className="font-mono font-bold text-amber-900">
                {effectiveAiReport.weightingNote ||
                  `Task 1 (${effectiveAiReport.task1Report.overallBand}) + 2 × Task 2 (${effectiveAiReport.task2Report.overallBand}) ÷ 3 = Band ${effectiveAiReport.overallBand}`}
              </div>
            </div>

            {[
              {
                taskNum: 1 as const,
                label: submission.courseType === 'ielts_general' ? 'Task 1: Letter Writing (1/3 Weight • Min 150 Words)' : 'Task 1: Visual Report (1/3 Weight • Min 150 Words)',
                words: task1WordCount,
                minW: 150,
                report: effectiveAiReport.task1Report,
                text: submission.task1Text,
              },
              {
                taskNum: 2 as const,
                label: 'Task 2: Discursive Essay (2/3 Weight • Min 250 Words)',
                words: task2WordCount,
                minW: 250,
                report: effectiveAiReport.task2Report,
                text: submission.task2Text,
              }
            ].map((taskPanel) => (
              <div key={taskPanel.taskNum} className="border border-slate-200 rounded-2xl p-4 bg-slate-50/40 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2.5">
                  <div>
                    <h3 className="text-sm font-extrabold text-slate-900">{taskPanel.label}</h3>
                    <div className="text-[11px] text-slate-500">
                      Word Count: <span className={`font-bold ${taskPanel.words >= taskPanel.minW ? 'text-emerald-700' : 'text-rose-600'}`}>{taskPanel.words} / {taskPanel.minW}+ words</span>
                    </div>
                  </div>
                  <span className="text-sm font-extrabold text-amber-700 bg-amber-100 px-3 py-1 rounded-xl border border-amber-200">
                    Task {taskPanel.taskNum} Band {taskPanel.report.overallBand}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {taskPanel.report.criteriaScores.map((criterion, idx) => (
                    <div key={idx} className="bg-white border border-slate-200 rounded-xl p-3 space-y-1">
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-bold text-slate-900">{criterion.name}</span>
                        <span className="text-xs font-extrabold text-amber-600 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                          Band {criterion.score}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-600 leading-relaxed">{criterion.description}</p>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div className="bg-emerald-50/50 border border-emerald-200 rounded-xl p-3 space-y-1.5">
                    <span className="text-xs font-bold text-emerald-900 flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Task {taskPanel.taskNum} Strengths
                    </span>
                    <ul className="space-y-1 text-[11px] text-emerald-950">
                      {taskPanel.report.strengths.map((str, i) => (
                        <li key={i} className="flex items-start gap-1.5">
                          <span className="text-emerald-600">•</span>
                          <span>{str}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-amber-50/50 border border-amber-200 rounded-xl p-3 space-y-1.5">
                    <span className="text-xs font-bold text-amber-900 flex items-center gap-1">
                      <TrendingUp className="w-3.5 h-3.5 text-amber-600" /> Task {taskPanel.taskNum} Improvements
                    </span>
                    <ul className="space-y-1 text-[11px] text-amber-950">
                      {taskPanel.report.areasToImprove.map((area, i) => (
                        <li key={i} className="flex items-start gap-1.5">
                          <span className="text-amber-600">•</span>
                          <span>{area}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {taskPanel.text !== undefined && (
                  <div className="space-y-1">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-600">
                      Submitted Task {taskPanel.taskNum} Response
                    </div>
                    <div className="bg-white border border-slate-200 rounded-xl p-3.5 text-xs text-slate-800 leading-relaxed font-serif whitespace-pre-line max-h-48 overflow-y-auto">
                      {taskPanel.text.trim() || '(No response entered for this task)'}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : effectiveAiReport && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-amber-500" />
                <span>{isHeuristicFallback ? 'Rule-Based Practice Estimate' : 'Practice Rubric Assessment'} ({effectiveAiReport.modelUsed || 'Practice Rubric'})</span>
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {effectiveAiReport.criteriaScores.map((criterion, idx) => (
                <div key={idx} className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 space-y-1">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-slate-900">{criterion.name}</span>
                    <span className={`text-xs font-extrabold px-2 py-0.5 rounded border ${
                      criterion.score === null
                        ? 'text-slate-700 bg-slate-200/80 border-slate-300'
                        : 'text-amber-600 bg-amber-50 border-amber-200'
                    }`}>
                      {criterion.score === null ? 'Not assessed' : `Band ${criterion.score}`}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-600 leading-relaxed">{criterion.description}</p>
                </div>
              ))}
            </div>

            {/* Strengths & Areas to Improve */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div className="bg-emerald-50/50 border border-emerald-200 rounded-xl p-3.5 space-y-2">
                <span className="text-xs font-bold text-emerald-900 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Key Strengths
                </span>
                <ul className="space-y-1 text-xs text-emerald-950">
                  {effectiveAiReport.strengths.map((str, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <span className="text-emerald-600">•</span>
                      <span>{str}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-amber-50/50 border border-amber-200 rounded-xl p-3.5 space-y-2">
                <span className="text-xs font-bold text-amber-900 flex items-center gap-1">
                  <TrendingUp className="w-3.5 h-3.5 text-amber-600" /> Targeted Band Improvements
                </span>
                <ul className="space-y-1 text-xs text-amber-950">
                  {effectiveAiReport.areasToImprove.map((area, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <span className="text-amber-600">•</span>
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Vocabulary & Grammar Enhancements */}
            {effectiveAiReport.grammarFixes && effectiveAiReport.grammarFixes.length > 0 && (
              <div className="border border-slate-200 rounded-xl p-4 bg-slate-50/60 space-y-2">
                <span className="text-xs font-bold text-slate-900">Specific Mistakes & Corrections:</span>
                {effectiveAiReport.grammarFixes.map((fix, i) => (
                  <div key={i} className="text-xs space-y-0.5 bg-white p-2.5 rounded-lg border border-slate-200">
                    <div className="text-slate-500 line-through text-[11px]">{fix.original}</div>
                    <div className="text-emerald-700 font-semibold">{fix.suggestion}</div>
                    <div className="text-slate-600 text-[10px] mt-0.5 italic">{fix.rule}</div>
                  </div>
                ))}
              </div>
            )}

            {effectiveAiReport.vocabularyUpgrades && effectiveAiReport.vocabularyUpgrades.length > 0 && (
              <div className="border border-slate-200 rounded-xl p-4 bg-slate-50/60 space-y-2">
                <span className="text-xs font-bold text-slate-900">Vocabulary & Expression Upgrades:</span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {effectiveAiReport.vocabularyUpgrades.map((v, i) => (
                    <div key={i} className="text-xs bg-white p-2.5 rounded-lg border border-slate-200 space-y-0.5">
                      <div>
                        <span className="text-slate-500">Instead of </span>
                        <span className="font-bold text-slate-800">&ldquo;{v.word}&rdquo;</span>
                      </div>
                      <div className="text-emerald-700 font-semibold">Try: {v.betterAlternative}</div>
                      <div className="text-slate-600 text-[11px] italic">&ldquo;{v.context}&rdquo;</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Speaking Recorded Transcript */}
        {isSpeaking && submission.speechTranscript && (
          <div className="space-y-1.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">Recorded Speaking Transcript (Parts 1–3)</h3>
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs text-slate-800 leading-relaxed whitespace-pre-line max-h-60 overflow-y-auto">
              {submission.speechTranscript}
            </div>
          </div>
        )}

        {/* Written Essay Display if legacy single-task submission */}
        {!hasSeparateTaskFields && submission.writtenText && (
          <div className="space-y-1.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">Submitted Essay Text</h3>
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs text-slate-800 leading-relaxed font-serif whitespace-pre-line max-h-56 overflow-y-auto">
              {submission.writtenText}
            </div>
          </div>
        )}

        {/* Objective Question-by-Question Mistake Breakdown (Reading / Listening) */}
        {submission.questionAnalysis && submission.questionAnalysis.length > 0 && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800">
                Detailed Question-by-Question Mistake Analysis ({submission.questionAnalysis.length} Questions)
              </h3>
              <div className="flex items-center gap-3 text-xs">
                <span className="flex items-center gap-1 text-emerald-700 font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Correct: {correctAnswersCount}
                </span>
                <span className="flex items-center gap-1 text-red-600 font-medium">
                  <XCircle className="w-3.5 h-3.5" /> Mistakes: {submission.questionAnalysis.length - correctAnswersCount}
                </span>
              </div>
            </div>

            <div className="space-y-2.5 max-h-80 overflow-y-auto pr-1">
              {submission.questionAnalysis.map((item, idx) => (
                <div
                  key={idx}
                  className={`p-3.5 rounded-xl border text-xs transition ${
                    item.isCorrect
                      ? 'bg-emerald-50/40 border-emerald-200'
                      : 'bg-red-50/40 border-red-200'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-[11px] ${
                        item.isCorrect ? 'bg-emerald-600 text-white' : 'bg-red-600 text-white'
                      }`}>
                        Q{item.questionNumber}
                      </span>
                      <span className="font-semibold text-slate-900">
                        {item.category}
                      </span>
                    </div>

                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
                      item.isCorrect ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'
                    }`}>
                      {item.isCorrect ? 'Correct (+1)' : 'Mistake (0)'}
                    </span>
                  </div>

                  <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
                    <div className="bg-white p-2 rounded-lg border border-slate-200">
                      <span className="text-slate-500 font-medium">Your Answer: </span>
                      <span className={`font-bold ${item.isCorrect ? 'text-emerald-700' : 'text-red-600'}`}>
                        {item.userAnswer || '(Blank / Not answered)'}
                      </span>
                    </div>
                    <div className="bg-white p-2 rounded-lg border border-slate-200">
                      <span className="text-slate-500 font-medium">Correct Key: </span>
                      <span className="font-bold text-slate-900">{item.correctAnswer}</span>
                    </div>
                  </div>

                  <div className="mt-2 text-[11px] text-slate-700 bg-white/80 p-2.5 rounded-lg border border-slate-200/80">
                    <span className="font-bold text-slate-900">Examiner Analysis: </span>
                    {item.explanation}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Modal Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-100">
          <div className="text-xs text-slate-400">
            BrowseraIELTS Practice Diagnostic Record • Not an Official IELTS Test Report
          </div>
          <button
            onClick={onClose}
            className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl shadow-sm transition"
          >
            Close Report
          </button>
        </div>

      </div>
    </div>
  );
};

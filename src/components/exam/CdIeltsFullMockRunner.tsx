/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  Award,
  BookOpen,
  CheckCircle2,
  Eye,
  FileEdit,
  Headphones,
  Home,
  Mic,
} from 'lucide-react';
import {
  MockModuleKey,
  MockModuleScoreSummary,
  TestSubmission,
  User,
} from '../../types';
import {
  COMPLETE_MOCK_MODULE_LABELS,
  COMPLETE_MOCK_SEQUENCE,
  findCompleteMockById,
} from '../../data/tests/fullMockCatalog';
import { apiService } from '../../services/apiService';
import { DataService } from '../../services/dataService';
import { getIeltsBandDescriptor, roundIeltsBand } from '../../utils/ieltsScoring';
import { CdIeltsExamSimulator } from './CdIeltsExamSimulator';

interface CdIeltsFullMockRunnerProps {
  currentUser: User;
  assignment: any;
  onExit: () => void;
  onMockCompleted: (
    consolidatedSubmission: TestSubmission,
    openDiagnosticModal?: boolean
  ) => void;
}

const DRAFT_STORAGE_PREFIX = 'browsera_mock_draft_';

function readLocalDraftStore(assignmentId: string): Record<string, any> {
  try {
    const raw = localStorage.getItem(`${DRAFT_STORAGE_PREFIX}${assignmentId}`);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function writeLocalDraftModule(assignmentId: string, mod: MockModuleKey, draft: any) {
  try {
    const current = readLocalDraftStore(assignmentId);
    current[mod] = draft;
    localStorage.setItem(`${DRAFT_STORAGE_PREFIX}${assignmentId}`, JSON.stringify(current));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

function clearLocalDraftModule(assignmentId: string, mod: MockModuleKey) {
  try {
    const current = readLocalDraftStore(assignmentId);
    if (current[mod]) {
      delete current[mod];
      if (Object.keys(current).length === 0) {
        localStorage.removeItem(`${DRAFT_STORAGE_PREFIX}${assignmentId}`);
      } else {
        localStorage.setItem(`${DRAFT_STORAGE_PREFIX}${assignmentId}`, JSON.stringify(current));
      }
    }
  } catch {
    // Ignore cleanup errors
  }
}

function clearAllLocalDrafts(assignmentId: string) {
  try {
    localStorage.removeItem(`${DRAFT_STORAGE_PREFIX}${assignmentId}`);
  } catch {
    // Ignore cleanup errors
  }
}

export const CdIeltsFullMockRunner: React.FC<CdIeltsFullMockRunnerProps> = ({
  currentUser,
  assignment,
  onExit,
  onMockCompleted,
}) => {
  const [assignmentState, setAssignmentState] = useState<any>(() => assignment);
  const [completedSubmissionsByModule, setCompletedSubmissionsByModule] = useState<
    Partial<Record<MockModuleKey, TestSubmission>>
  >({});
  const [consolidatedResult, setConsolidatedResult] = useState<TestSubmission | null>(null);
  const lastServerSyncAtRef = useRef<number>(0);

  useEffect(() => {
    setAssignmentState(assignment);
    setConsolidatedResult(null);
  }, [assignment?.id]);

  const completeMock = useMemo(
    () => findCompleteMockById(assignmentState?.testId),
    [assignmentState?.testId]
  );

  const mockModules = assignmentState?.mockModules || completeMock?.modules;
  const mockTitle =
    assignmentState?.testTitle ||
    completeMock?.title ||
    'Complete CD-IELTS Mock Examination';
  const mockNumber = assignmentState?.mockTestNumber || completeMock?.mockNumber || 1;

  const completedModules: MockModuleKey[] = useMemo(() => {
    const progList: MockModuleKey[] = Array.isArray(assignmentState?.mockProgress?.completedModules)
      ? assignmentState.mockProgress.completedModules
      : [];
    const resultsMap = assignmentState?.mockProgress?.moduleResults || {};
    return COMPLETE_MOCK_SEQUENCE.filter(
      (mod) => progList.includes(mod) || resultsMap[mod]?.status === 'completed'
    );
  }, [assignmentState]);

  const currentModule: MockModuleKey | 'completed' = useMemo(() => {
    if (consolidatedResult || assignmentState?.status === 'completed') {
      return 'completed';
    }
    const serverCurrent = assignmentState?.mockProgress?.currentModule;
    if (serverCurrent === 'completed') return 'completed';
    if (
      serverCurrent &&
      COMPLETE_MOCK_SEQUENCE.includes(serverCurrent) &&
      !completedModules.includes(serverCurrent)
    ) {
      return serverCurrent;
    }
    return COMPLETE_MOCK_SEQUENCE.find((m) => !completedModules.includes(m)) || 'completed';
  }, [assignmentState, completedModules, consolidatedResult]);

  const currentInitialDraft = useMemo(() => {
    if (!assignmentState?.id || currentModule === 'completed') return undefined;
    const serverDraft =
      assignmentState?.mockProgress?.moduleResults?.[currentModule]?.draftState;
    const localDraft = readLocalDraftStore(assignmentState.id)[currentModule];
    if (!serverDraft) return localDraft;
    if (!localDraft) return serverDraft;
    const serverTs = Number(serverDraft?.updatedAt || 0);
    const localTs = Number(localDraft?.updatedAt || 0);
    return localTs >= serverTs ? localDraft : serverDraft;
  }, [assignmentState, currentModule]);

  const handleDraftChange = useCallback(
    (draft: any) => {
      if (!assignmentState?.id || currentModule === 'completed') return;
      writeLocalDraftModule(assignmentState.id, currentModule, draft);

      const now = Date.now();
      const hasToken = Boolean(apiService.getToken() || localStorage.getItem('browsera_auth_token'));
      if (hasToken && now - lastServerSyncAtRef.current >= 4500) {
        lastServerSyncAtRef.current = now;
        void apiService.saveMockProgress(assignmentState.id, currentModule, draft);
      }
    },
    [assignmentState?.id, currentModule]
  );

  const handleModuleCompleted = (
    moduleSubmission: TestSubmission,
    meta?: { assignment?: any; consolidatedSubmission?: TestSubmission }
  ) => {
    if (currentModule === 'completed') return;
    const finishedMod = currentModule;
    if (assignmentState?.id) {
      clearLocalDraftModule(assignmentState.id, finishedMod);
    }

    const updatedSubmissionsMap: Partial<Record<MockModuleKey, TestSubmission>> = {
      ...completedSubmissionsByModule,
      [finishedMod]: moduleSubmission,
    };
    setCompletedSubmissionsByModule(updatedSubmissionsMap);

    if (meta?.consolidatedSubmission) {
      if (assignmentState?.id) clearAllLocalDrafts(assignmentState.id);
      if (meta.assignment) setAssignmentState(meta.assignment);
      setConsolidatedResult(meta.consolidatedSubmission);
      return;
    }

    if (meta?.assignment) {
      setAssignmentState(meta.assignment);
      if (
        meta.assignment.status === 'completed' ||
        meta.assignment.mockProgress?.currentModule === 'completed'
      ) {
        if (assignmentState?.id) clearAllLocalDrafts(assignmentState.id);
      }
      return;
    }

    // Fallback offline/demo local progression if unauthenticated demo user runs complete mock
    const nextCompleted = COMPLETE_MOCK_SEQUENCE.filter(
      (m) => completedModules.includes(m) || m === finishedMod
    );
    const nextModule = COMPLETE_MOCK_SEQUENCE.find((m) => !nextCompleted.includes(m));
    const existingResults = { ...(assignmentState?.mockProgress?.moduleResults || {}) };
    const isFinishedIncomplete = Boolean(
      moduleSubmission.assessmentIncomplete ||
      moduleSubmission.aiReport?.assessmentIncomplete ||
      moduleSubmission.overallBand === null ||
      moduleSubmission.rawBandScore === null
    );
    existingResults[finishedMod] = {
      status: 'completed',
      submissionId: moduleSubmission.id,
      bandScore: isFinishedIncomplete ? null : (moduleSubmission.overallBand ?? moduleSubmission.rawBandScore ?? 0),
      assessmentIncomplete: isFinishedIncomplete || undefined,
      submittedAt: moduleSubmission.submittedAt,
    };

    if (nextModule) {
      setAssignmentState((prev: any) => ({
        ...prev,
        mockProgress: {
          ...(prev?.mockProgress || {}),
          currentModule: nextModule,
          completedModules: nextCompleted,
          moduleResults: existingResults,
        },
      }));
      return;
    }

    // All 4 stages finished locally -> synthesize consolidated submission
    const moduleScores: Partial<Record<MockModuleKey, MockModuleScoreSummary>> = {};
    const bands: (number | null)[] = [];
    let anyIncomplete = false;
    let totalTime = 0;

    for (const mod of COMPLETE_MOCK_SEQUENCE) {
      const modSub = updatedSubmissionsMap[mod];
      const prog = existingResults[mod];
      const modIncomplete = Boolean(
        prog?.assessmentIncomplete ||
        modSub?.assessmentIncomplete ||
        modSub?.aiReport?.assessmentIncomplete ||
        prog?.bandScore === null ||
        modSub?.overallBand === null
      );
      if (modIncomplete) anyIncomplete = true;
      const band: number | null = modIncomplete
        ? null
        : typeof prog?.bandScore === 'number'
          ? prog.bandScore
          : modSub?.overallBand ?? modSub?.rawBandScore ?? 0;
      bands.push(band);
      totalTime += modSub?.timeSpentSeconds || 0;
      moduleScores[mod] = {
        band,
        assessmentIncomplete: modIncomplete || undefined,
        submissionId: prog?.submissionId || modSub?.id,
        testId: modSub?.testId || mockModules?.[mod],
        testTitle: modSub?.testTitle,
        correctCount: modSub?.correctCount,
        totalQuestions: modSub?.totalQuestions,
        task1Band: modSub?.task1Band,
        task2Band: modSub?.task2Band,
        submittedAt: modSub?.submittedAt || prog?.submittedAt,
        isPracticeEstimate: mod === 'writing' || mod === 'speaking',
      };
    }

    const numericBands = bands.filter((v): v is number => typeof v === 'number');
    const overallBand: number | null = anyIncomplete || numericBands.length < 4
      ? null
      : roundIeltsBand(numericBands.reduce((a, b) => a + b, 0) / 4);
    const syntheticConsolidated: TestSubmission = {
      id: `sub_mock_${Date.now()}`,
      assignmentId: assignmentState?.id,
      mockAssignmentId: assignmentState?.id,
      mockTestId: assignmentState?.testId,
      testId: assignmentState?.testId,
      testTitle: mockTitle,
      studentId: currentUser.id,
      studentName: currentUser.name,
      candidateNumber: currentUser.candidateNumber || (currentUser as any).studentId || 'CR38',
      courseType: (assignmentState?.courseType || '').toLowerCase().includes('general')
        ? 'ielts_general'
        : 'ielts_academic',
      module: 'full_mock',
      submittedAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
      timeSpentSeconds: totalTime,
      rawBandScore: overallBand,
      overallBand,
      assessmentIncomplete: anyIncomplete || undefined,
      isPracticeEstimate: true,
      mockModuleScores: moduleScores,
      teacherReviewed: false,
    };

    DataService.saveSubmission(syntheticConsolidated);
    if (assignmentState?.id) clearAllLocalDrafts(assignmentState.id);
    setAssignmentState((prev: any) => ({
      ...prev,
      status: 'completed',
      overallBand,
      assessmentIncomplete: anyIncomplete || undefined,
      mockProgress: {
        ...(prev?.mockProgress || {}),
        currentModule: 'completed',
        completedModules: COMPLETE_MOCK_SEQUENCE,
        overallBand,
        moduleResults: existingResults,
      },
    }));
    setConsolidatedResult(syntheticConsolidated);
  };

  if (!mockModules) {
    return (
      <div className="fixed inset-0 z-50 h-screen w-screen bg-slate-950/90 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl border border-red-200 text-center space-y-4">
          <div className="w-12 h-12 rounded-full bg-red-100 text-red-600 flex items-center justify-center mx-auto">
            <AlertCircle className="w-6 h-6" />
          </div>
          <h2 className="text-lg font-bold text-slate-900">Complete Mock Test Configuration Error</h2>
          <p className="text-xs text-slate-600 leading-relaxed">
            This mock assignment does not link all four IELTS exam modules. Please ask your trainer to reassign the mock test.
          </p>
          <button
            type="button"
            onClick={onExit}
            className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl text-xs transition cursor-pointer"
          >
            Return to Student Portal
          </button>
        </div>
      </div>
    );
  }

  // Final Consolidated Results Screen inside Runner after Stage 4 (Speaking) completes
  if (currentModule === 'completed') {
    const scoresByMod: Partial<Record<MockModuleKey, MockModuleScoreSummary>> =
      consolidatedResult?.mockModuleScores || {};

    const speakingIncomplete = Boolean(
      scoresByMod.speaking?.assessmentIncomplete ||
      scoresByMod.speaking?.band === null ||
      assignmentState?.mockProgress?.moduleResults?.speaking?.assessmentIncomplete ||
      assignmentState?.mockProgress?.moduleResults?.speaking?.bandScore === null
    );

    const resolvedModuleBands: Record<MockModuleKey, { band: number | null; detail: string; incomplete?: boolean }> = {
      reading: {
        band:
          scoresByMod.reading?.band ??
          assignmentState?.mockProgress?.moduleResults?.reading?.bandScore ??
          0,
        detail:
          typeof scoresByMod.reading?.correctCount === 'number'
            ? `${scoresByMod.reading.correctCount}/${scoresByMod.reading.totalQuestions || 40} correct`
            : 'Objective Scoring',
      },
      listening: {
        band:
          scoresByMod.listening?.band ??
          assignmentState?.mockProgress?.moduleResults?.listening?.bandScore ??
          0,
        detail:
          typeof scoresByMod.listening?.correctCount === 'number'
            ? `${scoresByMod.listening.correctCount}/${scoresByMod.listening.totalQuestions || 40} correct`
            : 'Objective Scoring',
      },
      writing: {
        band:
          scoresByMod.writing?.band ??
          assignmentState?.mockProgress?.moduleResults?.writing?.bandScore ??
          0,
        detail:
          typeof scoresByMod.writing?.task1Band === 'number' &&
          typeof scoresByMod.writing?.task2Band === 'number'
            ? `Task 1: ${scoresByMod.writing.task1Band} · Task 2: ${scoresByMod.writing.task2Band}`
            : 'Practice Estimate',
      },
      speaking: {
        band: speakingIncomplete
          ? null
          : (scoresByMod.speaking?.band ??
              assignmentState?.mockProgress?.moduleResults?.speaking?.bandScore ??
              null),
        incomplete: speakingIncomplete,
        detail: speakingIncomplete
          ? 'Missing audio pronunciation assessment'
          : 'Parts 1–3 Practice Estimate',
      },
    };

    const anyIncomplete =
      Boolean(consolidatedResult?.assessmentIncomplete || assignmentState?.assessmentIncomplete) ||
      COMPLETE_MOCK_SEQUENCE.some((m) => resolvedModuleBands[m].band === null || resolvedModuleBands[m].incomplete);

    const overallBand: number | null = anyIncomplete
      ? null
      : (consolidatedResult?.overallBand ??
          assignmentState?.overallBand ??
          assignmentState?.mockProgress?.overallBand ??
          roundIeltsBand(
            ((resolvedModuleBands.reading.band ?? 0) +
              (resolvedModuleBands.listening.band ?? 0) +
              (resolvedModuleBands.writing.band ?? 0) +
              (resolvedModuleBands.speaking.band ?? 0)) /
              4
          ));
    const descriptor = overallBand !== null ? getIeltsBandDescriptor(overallBand) : null;

    const summaryForReport: TestSubmission = consolidatedResult || {
      id: `sub_mock_${assignmentState?.id}`,
      assignmentId: assignmentState?.id,
      mockAssignmentId: assignmentState?.id,
      mockTestId: assignmentState?.testId,
      testId: assignmentState?.testId,
      testTitle: mockTitle,
      studentId: currentUser.id,
      studentName: currentUser.name,
      candidateNumber: currentUser.candidateNumber || (currentUser as any).studentId || 'CR38',
      courseType: (assignmentState?.courseType || '').toLowerCase().includes('general')
        ? 'ielts_general'
        : 'ielts_academic',
      module: 'full_mock',
      submittedAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
      timeSpentSeconds: 0,
      rawBandScore: overallBand,
      overallBand,
      assessmentIncomplete: anyIncomplete || undefined,
      isPracticeEstimate: true,
      mockModuleScores: {
        reading: { band: resolvedModuleBands.reading.band, correctCount: scoresByMod.reading?.correctCount, totalQuestions: scoresByMod.reading?.totalQuestions },
        listening: { band: resolvedModuleBands.listening.band, correctCount: scoresByMod.listening?.correctCount, totalQuestions: scoresByMod.listening?.totalQuestions },
        writing: { band: resolvedModuleBands.writing.band, task1Band: scoresByMod.writing?.task1Band, task2Band: scoresByMod.writing?.task2Band, isPracticeEstimate: true },
        speaking: { band: resolvedModuleBands.speaking.band, assessmentIncomplete: speakingIncomplete || undefined, isPracticeEstimate: true },
      },
      teacherReviewed: false,
    };

    const icons: Record<MockModuleKey, React.ReactNode> = {
      reading: <BookOpen className="w-4 h-4 text-amber-600" />,
      listening: <Headphones className="w-4 h-4 text-sky-600" />,
      writing: <FileEdit className="w-4 h-4 text-rose-600" />,
      speaking: <Mic className="w-4 h-4 text-emerald-600" />,
    };

    return (
      <div className="fixed inset-0 z-50 bg-slate-950/95 overflow-y-auto flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl max-w-3xl w-full p-6 sm:p-8 border border-slate-200 shadow-2xl space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                Complete Examination Finished · 4 / 4 Modules
              </div>
              <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-1">
                {mockTitle}
              </h1>
              <p className="text-xs text-slate-500 mt-0.5">
                Candidate: <strong className="text-slate-800">{currentUser.name}</strong> ({currentUser.candidateNumber || (currentUser as any).studentId || 'Candidate'})
              </p>
            </div>

            <div className="bg-slate-900 text-white px-5 py-3.5 rounded-xl border border-slate-800 text-right shrink-0">
              <div className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">
                {overallBand === null ? 'Overall Status' : 'Estimated Overall Band'}
              </div>
              <div className={`font-extrabold text-amber-400 tabular-nums mt-0.5 ${overallBand === null ? 'text-lg' : 'text-3xl'}`}>
                {overallBand === null ? 'Assessment incomplete' : overallBand.toFixed(1)}
              </div>
              <div className={`text-[11px] font-medium ${overallBand === null ? 'text-amber-200' : 'text-emerald-400'}`}>
                {descriptor ? `${descriptor.label} (${descriptor.cefr})` : 'Audio pronunciation missing'}
              </div>
            </div>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-xl p-3.5 text-xs text-amber-950 flex items-start gap-2.5">
            <Award className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
            <div className="leading-relaxed">
              {overallBand === null ? (
                <>
                  <span className="font-bold">Assessment incomplete:</span>{' '}
                  No numeric Overall Mock Band is calculated because Speaking Pronunciation cannot be assessed without audio analysis (word/sentence stress, rhythm, intonation, and individual sound intelligibility). Completed module results remain available below.
                </>
              ) : (
                <>
                  <span className="font-bold">Official IELTS Averaging &amp; Practice Estimate Notice:</span>{' '}
                  Overall Band ({overallBand.toFixed(1)}) averages Reading, Listening, Writing, and Speaking rounded to the nearest 0.5 band. Writing and Speaking scores represent automated practice estimates pending faculty review.
                </>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {COMPLETE_MOCK_SEQUENCE.map((mod, idx) => {
              const modData = resolvedModuleBands[mod];
              const isModIncomplete = modData.band === null || modData.incomplete;
              return (
                <div
                  key={mod}
                  className="border border-slate-200 rounded-xl p-4 bg-slate-50/60 flex flex-col justify-between space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      {icons[mod]}
                      <span className="text-xs font-bold text-slate-900">
                        {idx + 1}. {COMPLETE_MOCK_MODULE_LABELS[mod]}
                      </span>
                    </div>
                    <CheckCircle2 className={`w-4 h-4 shrink-0 ${isModIncomplete ? 'text-amber-500' : 'text-emerald-600'}`} />
                  </div>
                  <div>
                    <div className={`font-extrabold text-slate-900 tabular-nums ${isModIncomplete ? 'text-sm text-amber-800' : 'text-2xl'}`}>
                      {isModIncomplete ? 'Assessment incomplete' : `Band ${Number(modData.band).toFixed(1)}`}
                    </div>
                    <div className="text-[11px] text-slate-500 mt-0.5">{modData.detail}</div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3 pt-2 border-t border-slate-200">
            <button
              type="button"
              onClick={() => onMockCompleted(summaryForReport, true)}
              className="px-4 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-xl transition flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <Eye className="w-4 h-4" />
              <span>Inspect Diagnostic Breakdown</span>
            </button>
            <button
              type="button"
              onClick={() => onMockCompleted(summaryForReport, false)}
              className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl transition flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <Home className="w-4 h-4" />
              <span>Return to Student Portal</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  const stageIndex = COMPLETE_MOCK_SEQUENCE.indexOf(currentModule);
  const currentModuleTestId = mockModules[currentModule];

  return (
    <CdIeltsExamSimulator
      key={`${assignmentState.id}_${currentModule}`}
      currentUser={currentUser}
      initialModule={currentModule}
      testId={currentModuleTestId}
      mockContext={{
        mockAssignmentId: assignmentState.id,
        mockTestId: assignmentState.testId,
        mockTitle,
        mockNumber,
        stageIndex: stageIndex >= 0 ? stageIndex : 0,
        totalStages: COMPLETE_MOCK_SEQUENCE.length,
        completedModules,
        initialDraft: currentInitialDraft,
        onDraftChange: handleDraftChange,
      }}
      onExit={onExit}
      onTestCompleted={handleModuleCompleted}
    />
  );
};

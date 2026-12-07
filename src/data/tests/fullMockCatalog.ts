/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CompleteIeltsMockTest, MockModuleKey, TestItem } from '../../types';
import { READING_TESTS } from './readingTests';
import { GT_READING_TESTS } from './gtReadingTests';
import { LISTENING_TESTS } from './listeningTests';
import { WRITING_TESTS } from './writingTests';
import { GT_WRITING_TESTS } from './gtWritingTests';
import { SPEAKING_TESTS } from './speakingTests';

/**
 * Official sequential module order for a Complete IELTS Mock Examination.
 */
export const COMPLETE_MOCK_SEQUENCE: readonly MockModuleKey[] = [
  'reading',
  'listening',
  'writing',
  'speaking',
] as const;

export const COMPLETE_MOCK_MODULE_LABELS: Record<MockModuleKey, string> = {
  reading: 'Reading',
  listening: 'Listening',
  writing: 'Writing',
  speaking: 'Speaking',
};

function getDifficultyTier(mockNumber: number): 'Easy' | 'Moderate' | 'Very Difficult' {
  if (mockNumber <= 5) return 'Easy';
  if (mockNumber <= 15) return 'Moderate';
  return 'Very Difficult';
}

function summarizeModule(test: TestItem) {
  return {
    id: test.id,
    title: test.title,
    durationMinutes: test.durationMinutes,
    totalQuestions: test.totalQuestions,
  };
}

function buildAcademicCompleteMocks(): CompleteIeltsMockTest[] {
  const readingMocks = READING_TESTS.filter((t) => t.testType === 'mock').sort(
    (a, b) => a.testNumber - b.testNumber
  );
  const listeningMocks = LISTENING_TESTS.filter((t) => t.testType === 'mock').sort(
    (a, b) => a.testNumber - b.testNumber
  );
  const writingMocks = WRITING_TESTS.filter((t) => t.testType === 'mock').sort(
    (a, b) => a.testNumber - b.testNumber
  );
  const speakingMocks = SPEAKING_TESTS.filter((t) => t.testType === 'mock').sort(
    (a, b) => a.testNumber - b.testNumber
  );

  const count = Math.min(
    readingMocks.length,
    listeningMocks.length,
    writingMocks.length,
    speakingMocks.length
  );

  const items: CompleteIeltsMockTest[] = [];
  for (let i = 0; i < count; i++) {
    const r = readingMocks[i];
    const l = listeningMocks[i];
    const w = writingMocks[i];
    const s = speakingMocks[i];
    const mockNumber = i + 1;
    const difficulty = getDifficultyTier(mockNumber);
    const totalDuration =
      (r.durationMinutes || 60) +
      (l.durationMinutes || 30) +
      (w.durationMinutes || 60) +
      (s.durationMinutes || 15);

    items.push({
      id: `cd_ielts_academic_mock_${mockNumber}`,
      mockNumber,
      courseType: 'CD-IELTS Academic',
      testType: 'mock',
      module: 'Full Mock',
      title: `Mock Test ${mockNumber}: Complete CD-IELTS Academic Examination`,
      description: `Full 4-module sequential IELTS Academic exam (${difficulty} tier): Reading, Listening, Combined Writing (Task 1 & 2), and 3-Part Speaking.`,
      difficulty,
      durationMinutes: totalDuration,
      totalQuestions: (r.totalQuestions || 40) + (l.totalQuestions || 40) + 2 + 3,
      modules: {
        reading: r.id,
        listening: l.id,
        writing: w.id,
        speaking: s.id,
      },
      moduleSummaries: {
        reading: summarizeModule(r),
        listening: summarizeModule(l),
        writing: {
          id: w.id,
          title: w.title,
          durationMinutes: w.durationMinutes || 60,
        },
        speaking: {
          id: s.id,
          title: s.title,
          durationMinutes: s.durationMinutes || 15,
        },
      },
    });
  }
  return items;
}

function buildGeneralTrainingCompleteMocks(): CompleteIeltsMockTest[] {
  // Reuse the 20 authentic 40-question GT Reading tests (paired by testNumber 1..20)
  // alongside the 20 shared Listening Mocks, 20 GT Writing Mocks, and 20 shared Speaking Mocks.
  const gtReadingPool = [...GT_READING_TESTS].sort((a, b) => a.testNumber - b.testNumber);
  const listeningMocks = LISTENING_TESTS.filter((t) => t.testType === 'mock').sort(
    (a, b) => a.testNumber - b.testNumber
  );
  const gtWritingMocks = GT_WRITING_TESTS.filter((t) => t.testType === 'mock').sort(
    (a, b) => a.testNumber - b.testNumber
  );
  const speakingMocks = SPEAKING_TESTS.filter((t) => t.testType === 'mock').sort(
    (a, b) => a.testNumber - b.testNumber
  );

  const count = Math.min(
    gtReadingPool.length,
    listeningMocks.length,
    gtWritingMocks.length,
    speakingMocks.length
  );

  const items: CompleteIeltsMockTest[] = [];
  for (let i = 0; i < count; i++) {
    const r = gtReadingPool[i];
    const l = listeningMocks[i];
    const w = gtWritingMocks[i];
    const s = speakingMocks[i];
    const mockNumber = i + 1;
    const difficulty = getDifficultyTier(mockNumber);
    const totalDuration =
      (r.durationMinutes || 60) +
      (l.durationMinutes || 30) +
      (w.durationMinutes || 60) +
      (s.durationMinutes || 15);

    items.push({
      id: `cd_ielts_gt_mock_${mockNumber}`,
      mockNumber,
      courseType: 'CD-IELTS General Training',
      testType: 'mock',
      module: 'Full Mock',
      title: `Mock Test ${mockNumber}: Complete CD-IELTS General Training Examination`,
      description: `Full 4-module sequential IELTS General Training exam (${difficulty} tier): GT Reading, Listening, Combined GT Writing (Letter & Essay), and 3-Part Speaking.`,
      difficulty,
      durationMinutes: totalDuration,
      totalQuestions: (r.totalQuestions || 40) + (l.totalQuestions || 40) + 2 + 3,
      modules: {
        reading: r.id,
        listening: l.id,
        writing: w.id,
        speaking: s.id,
      },
      moduleSummaries: {
        reading: summarizeModule(r),
        listening: summarizeModule(l),
        writing: {
          id: w.id,
          title: w.title,
          durationMinutes: w.durationMinutes || 60,
        },
        speaking: {
          id: s.id,
          title: s.title,
          durationMinutes: s.durationMinutes || 15,
        },
      },
    });
  }
  return items;
}

export const ACADEMIC_COMPLETE_MOCKS: CompleteIeltsMockTest[] = buildAcademicCompleteMocks();
export const GT_COMPLETE_MOCKS: CompleteIeltsMockTest[] = buildGeneralTrainingCompleteMocks();
export const ALL_COMPLETE_MOCKS: CompleteIeltsMockTest[] = [
  ...ACADEMIC_COMPLETE_MOCKS,
  ...GT_COMPLETE_MOCKS,
];

export function getCompleteMocksByCourse(courseType?: string): CompleteIeltsMockTest[] {
  if (!courseType) return ALL_COMPLETE_MOCKS;
  const lower = courseType.toLowerCase();
  if (lower.includes('pte')) return [];
  if (lower.includes('general') || lower === 'ielts_general') {
    return GT_COMPLETE_MOCKS;
  }
  if (lower.includes('academic') || lower === 'cd-ielts' || lower === 'ielts_academic') {
    return ACADEMIC_COMPLETE_MOCKS;
  }
  return [];
}

export function findCompleteMockById(id?: string): CompleteIeltsMockTest | undefined {
  if (!id) return undefined;
  return ALL_COMPLETE_MOCKS.find((m) => m.id === id);
}

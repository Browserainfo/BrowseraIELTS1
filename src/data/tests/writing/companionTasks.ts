/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { TestItem, WritingTask } from '../../../types';
import { ACADEMIC_COMPANION_TASK1_MAP } from './companionTasksPart1';
import { ACADEMIC_COMPANION_TASK2_MAP } from './companionTasksPart2';
import { ACADEMIC_VISUAL_SPEC_MAP } from './academicVisualSpecs';

function formatCombinedAcademicTitle(originalTitle: string): string {
  const cleaned = originalTitle
    .replace(': Academic Task 1:', ': Full Exam (Task 1 & 2) —')
    .replace(': Academic Task 2:', ': Full Exam (Task 1 & 2) —');
  if (cleaned !== originalTitle) return cleaned;
  return `${originalTitle} (Task 1 & Task 2 Full Exam)`;
}

export function enrichAcademicWritingTests(tests: TestItem[]): TestItem[] {
  return tests.map((test) => {
    if (test.writingTasks && test.writingTasks.length === 2) {
      return test;
    }
    const primary = test.writingData;
    if (!primary) return test;

    const visualSpec = ACADEMIC_VISUAL_SPEC_MAP[test.id];
    let task1: WritingTask;
    let task2: WritingTask;

    if (primary.taskNumber === 1) {
      const companionT2 = ACADEMIC_COMPANION_TASK2_MAP[test.id];
      if (!companionT2) {
        throw new Error(`Missing Academic companion Task 2 for ${test.id}`);
      }
      task1 = {
        ...primary,
        taskNumber: 1,
        courseType: 'ielts_academic',
        suggestedMinutes: 20,
        minWords: 150,
        chartType: visualSpec?.chartType || primary.chartType,
        visualData: visualSpec?.visualData || primary.visualData,
      };
      task2 = companionT2;
    } else {
      const companionT1 = ACADEMIC_COMPANION_TASK1_MAP[test.id];
      if (!companionT1) {
        throw new Error(`Missing Academic companion Task 1 for ${test.id}`);
      }
      task1 = {
        ...companionT1,
        chartType: visualSpec?.chartType || companionT1.chartType,
        visualData: visualSpec?.visualData || companionT1.visualData,
      };
      task2 = { ...primary, taskNumber: 2, courseType: 'ielts_academic', suggestedMinutes: 40, minWords: 250 };
    }

    const enrichedPrimary =
      primary.taskNumber === 1
        ? {
            ...primary,
            chartType: visualSpec?.chartType || primary.chartType,
            visualData: visualSpec?.visualData || primary.visualData,
          }
        : primary;

    return {
      ...test,
      title: formatCombinedAcademicTitle(test.title),
      description: `Complete 60-minute IELTS Academic Writing exam: Task 1 Visual Report (${task1.chartType?.replace(/_/g, ' ') || 'data'}, 20 mins, 150+ words) followed automatically by Task 2 Academic Essay (40 mins, 250+ words).`,
      durationMinutes: 60,
      totalQuestions: 2,
      minWords: 400,
      writingData: enrichedPrimary,
      writingTasks: [task1, task2],
    };
  });
}

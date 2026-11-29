/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { TestItem, WritingTask } from '../../../types';
import { GT_COMPANION_TASK1_MAP } from './companionTasksPart1';
import { GT_COMPANION_TASK2_MAP } from './companionTasksPart2';

function inferGtLetterTone(title: string): 'formal' | 'semi_formal' | 'informal' {
  const lower = title.toLowerCase();
  if (lower.includes('informal')) return 'informal';
  if (lower.includes('semi-formal') || lower.includes('semi_formal')) return 'semi_formal';
  return 'formal';
}

function formatCombinedGtTitle(originalTitle: string): string {
  if (originalTitle.includes('Task 1 Letter & Task 2 Essay')) {
    return originalTitle;
  }
  const replaced = originalTitle
    .replace(/: Task 1 \(([^)]+)\)/, ': Full Exam (Task 1 Letter & Task 2 Essay) — $1')
    .replace(/: Task 2 \(([^)]+)\)/, ': Full Exam (Task 1 Letter & Task 2 Essay) — $1');
  if (replaced !== originalTitle) return replaced;
  return `${originalTitle} (Task 1 Letter & Task 2 Essay)`;
}

export function enrichGtWritingTests(tests: TestItem[]): TestItem[] {
  return tests.map((test) => {
    const primary = test.writingData;
    if (!primary) return test;

    let task1: WritingTask;
    let task2: WritingTask;

    if (primary.taskNumber === 1) {
      const companionT2 = GT_COMPANION_TASK2_MAP[test.id];
      if (!companionT2) {
        throw new Error(`Missing GT companion Task 2 for ${test.id}`);
      }
      task1 = {
        ...primary,
        taskNumber: 1,
        courseType: 'ielts_general',
        letterTone: primary.letterTone || inferGtLetterTone(primary.title),
        suggestedMinutes: 20,
        minWords: 150,
      };
      task2 = companionT2;
    } else {
      const companionT1 = GT_COMPANION_TASK1_MAP[test.id];
      if (!companionT1) {
        throw new Error(`Missing GT companion Task 1 for ${test.id}`);
      }
      task1 = companionT1;
      task2 = {
        ...primary,
        taskNumber: 2,
        courseType: 'ielts_general',
        suggestedMinutes: 40,
        minWords: 250,
      };
    }

    const toneLabel =
      task1.letterTone === 'informal'
        ? 'Informal Letter'
        : task1.letterTone === 'semi_formal'
          ? 'Semi-Formal Letter'
          : 'Formal Letter';

    return {
      ...test,
      title: formatCombinedGtTitle(test.title),
      description: `Complete 60-minute IELTS General Training Writing exam: Task 1 ${toneLabel} (20 mins, 150+ words) followed automatically by Task 2 Discursive Essay (40 mins, 250+ words).`,
      durationMinutes: 60,
      totalQuestions: 2,
      minWords: 400,
      writingData: primary,
      writingTasks: [task1, task2],
    };
  });
}

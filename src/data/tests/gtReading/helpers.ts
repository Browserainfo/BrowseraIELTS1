/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { QuestionItem, ReadingPassage, TestItem } from '../../../types';

export interface GtReadingSpec {
  id: string;
  testNumber: number;
  testType: 'practice' | 'mock';
  title: string;
  description: string;
  passages: [ReadingPassage, ReadingPassage, ReadingPassage];
}

export function buildGtReadingTest(spec: GtReadingSpec): TestItem {
  const [s1, s2, s3] = spec.passages;
  const allQuestions: QuestionItem[] = [...s1.questions, ...s2.questions, ...s3.questions];

  return {
    id: spec.id,
    testNumber: spec.testNumber,
    courseType: 'CD-IELTS General Training',
    testType: spec.testType,
    module: 'Reading',
    title: spec.title,
    description: spec.description,
    durationMinutes: 60,
    totalQuestions: allQuestions.length,
    readingData: {
      id: spec.id,
      title: spec.title,
      courseType: 'ielts_general',
      durationMinutes: 60,
      passageTitle: s1.title,
      passageSubtitle: s1.subtitle,
      passageText: s1.text,
      passages: [s1, s2, s3],
      questions: allQuestions
    }
  };
}

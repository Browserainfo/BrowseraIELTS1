/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { TestItem } from '../../types';
import { WRITING_BATCH_01 } from './writing/batch01';
import { WRITING_BATCH_02 } from './writing/batch02';
import { WRITING_BATCH_03 } from './writing/batch03';
import { WRITING_BATCH_04 } from './writing/batch04';
import { WRITING_BATCH_05 } from './writing/batch05';
import { WRITING_BATCH_06 } from './writing/batch06';
import { WRITING_BATCH_07 } from './writing/batch07';

import { enrichAcademicWritingTests } from './writing/companionTasks';

export const WRITING_TESTS: TestItem[] = enrichAcademicWritingTests([
  ...WRITING_BATCH_01,
  ...WRITING_BATCH_02,
  ...WRITING_BATCH_03,
  ...WRITING_BATCH_04,
  ...WRITING_BATCH_05,
  ...WRITING_BATCH_06,
  ...WRITING_BATCH_07
]);


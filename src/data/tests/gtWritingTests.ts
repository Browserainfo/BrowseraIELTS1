/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { TestItem } from '../../types';
import { GT_WRITING_BATCH_01 } from './gtWriting/batch01';
import { GT_WRITING_BATCH_02 } from './gtWriting/batch02';
import { GT_WRITING_BATCH_03 } from './gtWriting/batch03';

import { enrichGtWritingTests } from './gtWriting/companionTasks';

export const GT_WRITING_TESTS: TestItem[] = enrichGtWritingTests([
  ...GT_WRITING_BATCH_01,
  ...GT_WRITING_BATCH_02,
  ...GT_WRITING_BATCH_03
]);


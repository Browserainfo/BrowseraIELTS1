/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { TestItem } from '../../types';
import { SPEAKING_BATCH_01 } from './speaking/batch01';
import { SPEAKING_BATCH_02 } from './speaking/batch02';
import { SPEAKING_BATCH_03 } from './speaking/batch03';
import { SPEAKING_BATCH_04 } from './speaking/batch04';
import { SPEAKING_BATCH_05 } from './speaking/batch05';
import { SPEAKING_BATCH_06 } from './speaking/batch06';
import { SPEAKING_BATCH_07 } from './speaking/batch07';

export const SPEAKING_TESTS: TestItem[] = [
  ...SPEAKING_BATCH_01,
  ...SPEAKING_BATCH_02,
  ...SPEAKING_BATCH_03,
  ...SPEAKING_BATCH_04,
  ...SPEAKING_BATCH_05,
  ...SPEAKING_BATCH_06,
  ...SPEAKING_BATCH_07
];

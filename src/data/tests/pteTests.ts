/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { TestItem } from '../../types';
import { PTE_BATCH_01 } from './pte/batch01';
import { PTE_BATCH_02 } from './pte/batch02';
import { PTE_BATCH_03 } from './pte/batch03';
import { PTE_BATCH_04 } from './pte/batch04';
import { PTE_BATCH_05 } from './pte/batch05';

export const PTE_TESTS: TestItem[] = [
  ...PTE_BATCH_01,
  ...PTE_BATCH_02,
  ...PTE_BATCH_03,
  ...PTE_BATCH_04,
  ...PTE_BATCH_05
];

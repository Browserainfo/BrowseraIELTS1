/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ACADEMIC_VISUAL_SPECS_PART1, AcademicVisualSpecEntry } from './academicVisualSpecsPart1';
import { ACADEMIC_VISUAL_SPECS_PART2 } from './academicVisualSpecsPart2';

export type { AcademicVisualSpecEntry };

export const ACADEMIC_VISUAL_SPEC_MAP: Record<string, AcademicVisualSpecEntry> = {
  ...ACADEMIC_VISUAL_SPECS_PART1,
  ...ACADEMIC_VISUAL_SPECS_PART2,
};

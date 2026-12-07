/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type CourseProgramOption =
  | 'CD-IELTS Academic'
  | 'CD-IELTS General Training'
  | 'PTE Academic';

export const CANONICAL_MODULES = [
  'Reading',
  'Listening',
  'Writing',
  'Speaking',
  'Full Mock',
] as const;

export interface ModuleFilterOption {
  module: string;
  label: string;
  count: number;
}

/**
 * Normalizes any course label/alias into one of the 3 canonical exam programs.
 */
export function normalizeCourseProgram(course?: string): CourseProgramOption {
  const lower = (course || '').toLowerCase();
  if (lower.includes('general')) return 'CD-IELTS General Training';
  if (lower.includes('pte')) return 'PTE Academic';
  return 'CD-IELTS Academic';
}

/**
 * Checks whether a TestItem belongs to the selected exam program while preserving
 * strict Academic vs General Training vs PTE separation (Listening & Speaking are
 * shared across IELTS Academic and General Training).
 */
export function isTestMatchingProgram(
  test: { courseType?: string; module?: string },
  courseProgram: CourseProgramOption | string
): boolean {
  const itemCourse = (test.courseType || '').toLowerCase();
  const mod = (test.module || '').toLowerCase();
  const program = normalizeCourseProgram(courseProgram);

  if (program === 'CD-IELTS General Training') {
    if (mod === 'reading' || mod === 'writing') {
      return itemCourse.includes('general') && itemCourse.includes('ielts');
    }
    return itemCourse.includes('ielts');
  }

  if (program === 'CD-IELTS Academic') {
    if (mod === 'reading' || mod === 'writing') {
      return !itemCourse.includes('general') && itemCourse.includes('ielts');
    }
    return itemCourse.includes('ielts');
  }

  return itemCourse.includes('pte');
}

/**
 * Checks whether a student record belongs to the selected exam program.
 */
export function isStudentMatchingProgram(
  student: { courseType?: string; course?: string },
  courseProgram: CourseProgramOption | string
): boolean {
  const program = normalizeCourseProgram(courseProgram);
  if (program === 'CD-IELTS General Training') {
    return (
      student.courseType === 'ielts_general' ||
      student.course === 'CD-IELTS General Training' ||
      Boolean(student.course && student.course.toLowerCase().includes('general'))
    );
  }
  if (program === 'PTE Academic') {
    return (
      student.courseType === 'pte_academic' ||
      Boolean(student.course && student.course.toLowerCase().includes('pte'))
    );
  }
  return (
    student.courseType === 'ielts_academic' ||
    student.course === 'CD-IELTS Academic' ||
    (student.course === 'CD-IELTS' && (!student.courseType || student.courseType === 'ielts_academic'))
  );
}

/**
 * Derives module filter pills dynamically from actual tests matching the selected
 * program (and optional testType). Never hardcodes cross-program pills like
 * "Full Mock" under CD-IELTS when CD-IELTS tests are module-specific.
 */
export function getAvailableModuleOptions<
  T extends { courseType?: string; testType?: string; module?: string }
>(
  tests: T[],
  courseProgram?: CourseProgramOption | 'all' | string,
  testType?: 'practice' | 'mock' | 'all'
): ModuleFilterOption[] {
  const scoped = tests.filter((t) => {
    if (courseProgram && courseProgram !== 'all' && !isTestMatchingProgram(t, courseProgram)) {
      return false;
    }
    if (testType && testType !== 'all' && (t.testType || '').toLowerCase() !== testType.toLowerCase()) {
      return false;
    }
    return true;
  });

  const countsByLower = new Map<string, { displayName: string; count: number }>();
  for (const t of scoped) {
    const rawMod = (t.module || '').trim();
    if (!rawMod) continue;
    const key = rawMod.toLowerCase();
    const existing = countsByLower.get(key);
    if (existing) {
      existing.count += 1;
    } else {
      const canonical = CANONICAL_MODULES.find((c) => c.toLowerCase() === key);
      countsByLower.set(key, { displayName: canonical || rawMod, count: 1 });
    }
  }

  const options: ModuleFilterOption[] = [
    { module: 'all', label: 'All Modules', count: scoped.length },
  ];

  for (const canonical of CANONICAL_MODULES) {
    const entry = countsByLower.get(canonical.toLowerCase());
    if (entry && entry.count > 0) {
      options.push({ module: canonical, label: canonical, count: entry.count });
      countsByLower.delete(canonical.toLowerCase());
    }
  }

  for (const remaining of countsByLower.values()) {
    if (remaining.count > 0) {
      options.push({
        module: remaining.displayName,
        label: remaining.displayName,
        count: remaining.count,
      });
    }
  }

  return options;
}

export function getStudentIdentityKeys(student?: { id?: string; studentId?: string } | null): Set<string> {
  if (!student) return new Set();
  return new Set([student.studentId, student.id].filter(Boolean) as string[]);
}

export function filterAssignableTests<
  T extends { id: string; courseType?: string; testType?: string; module?: string }
>(params: {
  tests: T[];
  courseProgram: CourseProgramOption | string;
  testType: 'practice' | 'mock';
  moduleFilter: string;
  assignMode: 'student' | 'batch';
  selectedStudent?: { id?: string; studentId?: string } | null;
  assignments: Array<{ studentId?: string; testId?: string }>;
  submissions: Array<{ studentId?: string; candidateNumber?: string; testId?: string }>;
  excludeAlreadyAssigned: boolean;
  allowDuplicate: boolean;
}): {
  matchingBeforeDedupe: T[];
  availableTests: T[];
  assignedTestIds: Set<string>;
  completedTestIds: Set<string>;
} {
  const studentKeys = getStudentIdentityKeys(params.selectedStudent);

  const assignedTestIds = new Set<string>(
    params.assignments
      .filter((a) => a.studentId && studentKeys.has(a.studentId))
      .map((a) => a.testId)
      .filter(Boolean) as string[]
  );

  const completedTestIds = new Set<string>(
    params.submissions
      .filter(
        (s) =>
          (s.studentId && studentKeys.has(s.studentId)) ||
          (s.candidateNumber && studentKeys.has(s.candidateNumber))
      )
      .map((s) => s.testId)
      .filter(Boolean) as string[]
  );

  const matchingBeforeDedupe = params.tests.filter((t) => {
    if (!isTestMatchingProgram(t, params.courseProgram)) return false;
    if ((t.testType || '').toLowerCase() !== params.testType) return false;
    if (
      params.moduleFilter !== 'all' &&
      (t.module || '').toLowerCase() !== params.moduleFilter.toLowerCase()
    ) {
      return false;
    }
    return true;
  });

  const availableTests = matchingBeforeDedupe.filter((t) => {
    if (
      params.assignMode === 'student' &&
      params.excludeAlreadyAssigned &&
      params.selectedStudent &&
      !params.allowDuplicate
    ) {
      if (assignedTestIds.has(t.id) || completedTestIds.has(t.id)) {
        return false;
      }
    }
    return true;
  });

  return {
    matchingBeforeDedupe,
    availableTests,
    assignedTestIds,
    completedTestIds,
  };
}

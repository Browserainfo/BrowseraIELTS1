/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import fs from 'fs';
import os from 'os';
import path from 'path';
import { ALL_TESTS, getTestAuditCounts, findTestById } from '../data/tests';
import {
  filterAssignableTests,
  getAvailableModuleOptions,
  isStudentMatchingProgram,
  isTestMatchingProgram
} from './testLibraryFilters';

let passed = 0;
let failed = 0;

function assert(condition: boolean, label: string, details?: string) {
  if (condition) {
    passed++;
  } else {
    failed++;
    console.error(`  ✗ FAIL: ${label}${details ? ` (${details})` : ''}`);
  }
}

console.log('=== OFFICIAL MOCK TEST ASSIGNMENT & FILTERING AUDIT ===\n');

// 1. Audit library counts (Academic vs GT vs PTE)
const audit = getTestAuditCounts();
assert(audit.total === 313, `Total library tests === 313 (got ${audit.total})`);
assert(audit.ielts.total === 200, `CD-IELTS Academic total === 200 (got ${audit.ielts.total})`);
assert(audit.ieltsGt.total === 60, `CD-IELTS GT-specific total === 60 (got ${audit.ieltsGt.total})`);
assert(audit.pte.total === 53, `PTE total (incl. UKVI & Core) === 53 (got ${audit.pte.total})`);
assert(
  audit.ielts.total + audit.ieltsGt.total + audit.pte.total === 313,
  'Audit category buckets sum cleanly to 313'
);

// 2. CD-IELTS Academic Official Mock Tests (80) & Module Pills
const acadMockTests = ALL_TESTS.filter(
  (t) => isTestMatchingProgram(t, 'CD-IELTS Academic') && t.testType === 'mock'
);
assert(acadMockTests.length === 80, `CD-IELTS Academic Official Mock count === 80 (got ${acadMockTests.length})`);

const acadMockModules = getAvailableModuleOptions(ALL_TESTS, 'CD-IELTS Academic', 'mock');
assert(
  acadMockModules.map((m) => m.module).join(',') === 'all,Reading,Listening,Writing,Speaking',
  `CD-IELTS Academic Mock module pills match actual modules (got ${acadMockModules.map((m) => m.module).join(',')})`
);
assert(
  !acadMockModules.some((m) => m.module === 'Full Mock'),
  'CD-IELTS Academic Mock module pills do NOT render empty Full Mock tab'
);
assert(acadMockModules[0].count === 80, `All Modules pill count === 80 (got ${acadMockModules[0].count})`);
assert(
  acadMockModules.slice(1).every((m) => m.count === 20),
  'CD-IELTS Academic Reading/Listening/Writing/Speaking Mock pills each have count 20'
);

// Simulate selecting an Academic student with 0 assignments (e.g. CR43)
const freshStudent = {
  id: 'user_student_cr43',
  studentId: 'CR43',
  name: 'sukhwinder',
  course: 'CD-IELTS',
  courseType: 'ielts_academic'
};
assert(isStudentMatchingProgram(freshStudent, 'CD-IELTS Academic'), 'Academic student matches CD-IELTS Academic');
assert(!isStudentMatchingProgram(freshStudent, 'CD-IELTS General Training'), 'Academic student excluded from GT');
assert(!isStudentMatchingProgram(freshStudent, 'PTE Academic'), 'Academic student excluded from PTE');

const acadAllMocksFiltered = filterAssignableTests({
  tests: ALL_TESTS,
  courseProgram: 'CD-IELTS Academic',
  testType: 'mock',
  moduleFilter: 'all',
  assignMode: 'student',
  selectedStudent: freshStudent,
  assignments: [],
  submissions: [],
  excludeAlreadyAssigned: true,
  allowDuplicate: false
});
assert(
  acadAllMocksFiltered.availableTests.length === 80,
  `Fresh Academic student sees all 80 Official Mock Tests (got ${acadAllMocksFiltered.availableTests.length})`
);
assert(
  acadAllMocksFiltered.availableTests.every((t) => !t.courseType.toLowerCase().includes('general') && !t.courseType.toLowerCase().includes('pte')),
  'No GT or PTE tests leak into CD-IELTS Academic Official Mock dropdown'
);

for (const mod of ['Reading', 'Listening', 'Writing', 'Speaking']) {
  const modFiltered = filterAssignableTests({
    tests: ALL_TESTS,
    courseProgram: 'CD-IELTS Academic',
    testType: 'mock',
    moduleFilter: mod,
    assignMode: 'student',
    selectedStudent: freshStudent,
    assignments: [],
    submissions: [],
    excludeAlreadyAssigned: true,
    allowDuplicate: false
  });
  assert(
    modFiltered.availableTests.length === 20,
    `CD-IELTS Academic ${mod} Mock dropdown has 20 tests (got ${modFiltered.availableTests.length})`
  );
}

// 3. CD-IELTS General Training Separation & Filtering
const gtPracticeModules = getAvailableModuleOptions(ALL_TESTS, 'CD-IELTS General Training', 'practice');
const gtMockModules = getAvailableModuleOptions(ALL_TESTS, 'CD-IELTS General Training', 'mock');
assert(gtPracticeModules[0].count === 100, `CD-IELTS GT Practice count === 100 (got ${gtPracticeModules[0].count})`);
assert(gtMockModules[0].count === 60, `CD-IELTS GT Mock count === 60 (got ${gtMockModules[0].count})`);
assert(
  gtMockModules.map((m) => m.module).join(',') === 'all,Listening,Writing,Speaking',
  `CD-IELTS GT Mock modules exclude empty Reading & Full Mock (got ${gtMockModules.map((m) => m.module).join(',')})`
);

const gtMockFiltered = filterAssignableTests({
  tests: ALL_TESTS,
  courseProgram: 'CD-IELTS General Training',
  testType: 'mock',
  moduleFilter: 'all',
  assignMode: 'student',
  selectedStudent: { id: 'gt_1', studentId: 'CR42' },
  assignments: [],
  submissions: [],
  excludeAlreadyAssigned: true,
  allowDuplicate: false
});
assert(
  gtMockFiltered.availableTests.every((t) => {
    if (t.module === 'Writing' || t.module === 'Reading') return t.courseType === 'CD-IELTS General Training';
    return t.courseType === 'CD-IELTS';
  }),
  'GT Mock dropdown strictly includes GT Writing + shared Listening/Speaking only'
);

// 4. PTE Academic Separation & Full Mock Classification
const ptePracticeModules = getAvailableModuleOptions(ALL_TESTS, 'PTE Academic', 'practice');
const pteMockModules = getAvailableModuleOptions(ALL_TESTS, 'PTE Academic', 'mock');
assert(ptePracticeModules[0].count === 33, `PTE Practice count === 33 (got ${ptePracticeModules[0].count})`);
assert(pteMockModules[0].count === 20, `PTE Official Mock count === 20 (got ${pteMockModules[0].count})`);
assert(
  pteMockModules.map((m) => m.module).join(',') === 'all,Full Mock',
  `PTE Mock modules properly show Full Mock (got ${pteMockModules.map((m) => m.module).join(',')})`
);

// 5. Deduplication & Already-Assigned/Completed Filtering
const deduped = filterAssignableTests({
  tests: ALL_TESTS,
  courseProgram: 'CD-IELTS Academic',
  testType: 'mock',
  moduleFilter: 'Reading',
  assignMode: 'student',
  selectedStudent: freshStudent,
  assignments: [{ studentId: 'CR43', testId: 'cd_reading_m1' }],
  submissions: [{ studentId: 'user_student_cr43', candidateNumber: 'CR43', testId: 'cd_reading_m2' }],
  excludeAlreadyAssigned: true,
  allowDuplicate: false
});
assert(deduped.matchingBeforeDedupe.length === 20, 'Before dedupe Reading Mocks === 20');
assert(deduped.availableTests.length === 18, `Excluded 1 assigned + 1 completed Reading Mock (got ${deduped.availableTests.length})`);

const notExcluded = filterAssignableTests({
  tests: ALL_TESTS,
  courseProgram: 'CD-IELTS Academic',
  testType: 'mock',
  moduleFilter: 'Reading',
  assignMode: 'student',
  selectedStudent: freshStudent,
  assignments: [{ studentId: 'CR43', testId: 'cd_reading_m1' }],
  submissions: [{ studentId: 'user_student_cr43', candidateNumber: 'CR43', testId: 'cd_reading_m2' }],
  excludeAlreadyAssigned: false,
  allowDuplicate: false
});
assert(notExcluded.availableTests.length === 20, 'Unchecking excludeAlreadyAssigned restores all 20 tests');

// 6. Isolated Database End-to-End Test (temp directory, never touches data/browsera_db.json)
const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'browsera-mock-test-'));
const tempDbFile = path.join(tempDir, 'test_db.json');
process.env.DATA_DIR = tempDir;
process.env.DB_FILE = tempDbFile;

async function runDbTests() {
  const { Database } = await import('../server/db');
  const testDb = new Database();

  // Verify API-equivalent getTestLibrary counts
  const apiAcad = testDb.getTestLibrary({ courseType: 'CD-IELTS Academic' });
  const apiAcadAlias = testDb.getTestLibrary({ courseType: 'CD-IELTS' });
  const apiGt = testDb.getTestLibrary({ courseType: 'CD-IELTS General Training' });
  const apiPte = testDb.getTestLibrary({ courseType: 'PTE Academic' });

  assert(apiAcad.length === 200, `db.getTestLibrary('CD-IELTS Academic') === 200 (got ${apiAcad.length})`);
  assert(apiAcadAlias.length === 200, `db.getTestLibrary('CD-IELTS') === 200 without GT leakage (got ${apiAcadAlias.length})`);
  assert(apiAcad.filter((t) => t.testType === 'mock').length === 80, 'db Academic mocks === 80');
  assert(apiGt.length === 160, `db.getTestLibrary('CD-IELTS General Training') === 160 (got ${apiGt.length})`);
  assert(apiGt.filter((t) => t.testType === 'mock').length === 60, 'db GT mocks === 60');
  assert(apiPte.length === 53, `db.getTestLibrary('PTE Academic') === 53 (got ${apiPte.length})`);
  assert(apiPte.filter((t) => t.testType === 'mock').length === 20, 'db PTE mocks === 20');

  // Create Academic student + GT student + PTE student in isolated temp DB
  const { student: sukh } = testDb.createStudent({
    name: 'sukhwinder',
    contact: '9876500043',
    email: 'sukhwinder@student.browsera.com',
    course: 'CD-IELTS Academic',
    courseType: 'ielts_academic',
    enrolmentDate: '2026-12-04',
    accountStatus: 'Active'
  });
  const { student: gtStu } = testDb.createStudent({
    name: 'GT Candidate',
    contact: '9876500044',
    email: 'gt@student.browsera.com',
    course: 'CD-IELTS General Training',
    courseType: 'ielts_general',
    enrolmentDate: '2026-12-04',
    accountStatus: 'Active'
  });

  // Assign each CD-IELTS Official Mock module to Academic student
  for (const mockId of ['cd_reading_m1', 'cd_listening_m1', 'cd_writing_m1', 'cd_speaking_m1']) {
    const res = testDb.assignTestToStudent({
      testId: mockId,
      studentId: sukh.studentId!,
      assignedBy: 'Browsera Administrator',
      dueDate: '2026-12-10',
      availability: 'Immediate',
      allowDuplicate: false
    });
    assert(res.success, `Assign Academic mock ${mockId} succeeds`, res.message);
    assert(res.assignment?.testType === 'mock', `Assignment ${mockId} saved with testType === 'mock'`);
    assert(Boolean(findTestById(mockId)), `Assigned mock ${mockId} resolves cleanly via findTestById`);
  }

  // Student-side availability check
  const sukhAssignments = testDb.getAssignments(sukh.studentId!, sukh.batch);
  assert(sukhAssignments.length === 4, `Student receives all 4 assigned Official Mock Tests (got ${sukhAssignments.length})`);
  assert(
    sukhAssignments.filter((a) => a.testType === 'mock').length === 4,
    'Student Official Mocks filter sees all 4 assigned mocks'
  );

  // Strict cross-category rejection checks
  const crossGtToAcad = testDb.assignTestToStudent({
    testId: 'cd_gt_writing_m1',
    studentId: sukh.studentId!,
    assignedBy: 'Admin',
    dueDate: '2026-12-10'
  });
  assert(!crossGtToAcad.success, 'Blocks assigning GT Writing Mock to Academic student');

  const crossPteToAcad = testDb.assignTestToStudent({
    testId: 'pte_mock_1',
    studentId: sukh.studentId!,
    assignedBy: 'Admin',
    dueDate: '2026-12-10'
  });
  assert(!crossPteToAcad.success, 'Blocks assigning PTE Full Mock to IELTS student');

  const crossAcadToGt = testDb.assignTestToStudent({
    testId: 'cd_reading_m1',
    studentId: gtStu.studentId!,
    assignedBy: 'Admin',
    dueDate: '2026-12-10'
  });
  assert(!crossAcadToGt.success, 'Blocks assigning Academic Reading Mock to GT student');

  const validGtMock = testDb.assignTestToStudent({
    testId: 'cd_gt_writing_m1',
    studentId: gtStu.studentId!,
    assignedBy: 'Admin',
    dueDate: '2026-12-10'
  });
  assert(validGtMock.success, 'Allows assigning GT Writing Mock to GT student');

  // PTE student + PTE Full Mock assignment
  const pteAssign = testDb.assignTestToStudent({
    testId: 'pte_mock_1',
    studentId: 'CR40',
    assignedBy: 'Admin',
    dueDate: '2026-12-10'
  });
  assert(pteAssign.success && pteAssign.assignment?.module === 'Full Mock', 'Assigns PTE Full Mock cleanly to PTE student');

  // Complete a mock assignment and verify status transition
  const readingAsg = sukhAssignments.find((a) => a.testId === 'cd_reading_m1');
  testDb.createSubmission({
    assignmentId: readingAsg?.id,
    testId: 'cd_reading_m1',
    testTitle: readingAsg?.testTitle || 'Mock',
    studentId: sukh.studentId!,
    studentName: sukh.name,
    candidateNumber: sukh.studentId!,
    courseType: 'CD-IELTS',
    module: 'Reading',
    timeSpentSeconds: 1800,
    score: 32,
    totalQuestions: 40,
    rawBandScore: 7.5,
    overallBand: 7.5
  });
  const updatedAsg = testDb.getAssignments(sukh.studentId!).find((a) => a.id === readingAsg?.id);
  assert(updatedAsg?.status === 'completed', 'Submitting Official Mock marks assignment completed');

  fs.rmSync(tempDir, { recursive: true, force: true });

  console.log(`\n=== SUMMARY: ${passed} passed, ${failed} failed ===`);
  if (failed > 0) process.exit(1);
}

runDbTests().catch((err) => {
  console.error(err);
  fs.rmSync(tempDir, { recursive: true, force: true });
  process.exit(1);
});

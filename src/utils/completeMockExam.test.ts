/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import fs from 'fs';
import os from 'os';
import path from 'path';
import { ALL_TESTS, findTestById } from '../data/tests';
import {
  ACADEMIC_COMPLETE_MOCKS,
  GT_COMPLETE_MOCKS,
  ALL_COMPLETE_MOCKS,
  COMPLETE_MOCK_SEQUENCE,
  getCompleteMocksByCourse,
  findCompleteMockById,
} from '../data/tests/fullMockCatalog';
import { roundIeltsBand } from './ieltsScoring';
import { buildWritingSessionState } from '../hooks/useIeltsWritingFlow';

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

console.log('=== COMPLETE 4-MODULE IELTS MOCK EXAM E2E VERIFICATION ===\n');

// 1. Catalog & Course Integrity Checks
assert(ALL_TESTS.length === 313, `ALL_TESTS.length === 313 preserved (got ${ALL_TESTS.length})`);
assert(ACADEMIC_COMPLETE_MOCKS.length === 20, `ACADEMIC_COMPLETE_MOCKS === 20 (got ${ACADEMIC_COMPLETE_MOCKS.length})`);
assert(GT_COMPLETE_MOCKS.length === 20, `GT_COMPLETE_MOCKS === 20 (got ${GT_COMPLETE_MOCKS.length})`);
assert(ALL_COMPLETE_MOCKS.length === 40, `ALL_COMPLETE_MOCKS === 40 (got ${ALL_COMPLETE_MOCKS.length})`);
assert(
  COMPLETE_MOCK_SEQUENCE.join(',') === 'reading,listening,writing,speaking',
  `Official sequential order is reading,listening,writing,speaking`
);

assert(
  getCompleteMocksByCourse('CD-IELTS Academic').length === 20,
  'getCompleteMocksByCourse("CD-IELTS Academic") returns 20 mocks'
);
assert(
  getCompleteMocksByCourse('CD-IELTS General Training').length === 20,
  'getCompleteMocksByCourse("CD-IELTS General Training") returns 20 mocks'
);
assert(
  getCompleteMocksByCourse('PTE Academic').length === 0,
  'getCompleteMocksByCourse("PTE Academic") returns 0 IELTS mocks (no PTE leakage)'
);

for (const mock of ACADEMIC_COMPLETE_MOCKS) {
  const r = findTestById(mock.modules.reading);
  const l = findTestById(mock.modules.listening);
  const w = findTestById(mock.modules.writing);
  const s = findTestById(mock.modules.speaking);
  assert(
    Boolean(r && r.module === 'Reading' && !r.courseType.toLowerCase().includes('general') && !r.courseType.toLowerCase().includes('pte')),
    `Academic Mock #${mock.mockNumber} Reading is Academic Reading (${mock.modules.reading})`
  );
  assert(
    Boolean(l && l.module === 'Listening' && l.courseType === 'CD-IELTS'),
    `Academic Mock #${mock.mockNumber} Listening is IELTS Listening (${mock.modules.listening})`
  );
  assert(
    Boolean(w && w.module === 'Writing' && !w.courseType.toLowerCase().includes('general') && !w.courseType.toLowerCase().includes('pte')),
    `Academic Mock #${mock.mockNumber} Writing is Academic Writing (${mock.modules.writing})`
  );
  assert(
    Boolean(s && s.module === 'Speaking' && s.courseType === 'CD-IELTS'),
    `Academic Mock #${mock.mockNumber} Speaking is IELTS Speaking (${mock.modules.speaking})`
  );
}

for (const mock of GT_COMPLETE_MOCKS) {
  const r = findTestById(mock.modules.reading);
  const l = findTestById(mock.modules.listening);
  const w = findTestById(mock.modules.writing);
  const s = findTestById(mock.modules.speaking);
  assert(
    Boolean(r && r.module === 'Reading' && r.courseType === 'CD-IELTS General Training'),
    `GT Mock #${mock.mockNumber} Reading is GT Reading (${mock.modules.reading})`
  );
  assert(
    Boolean(l && l.module === 'Listening' && l.courseType === 'CD-IELTS'),
    `GT Mock #${mock.mockNumber} Listening is IELTS Listening (${mock.modules.listening})`
  );
  assert(
    Boolean(w && w.module === 'Writing' && w.courseType === 'CD-IELTS General Training'),
    `GT Mock #${mock.mockNumber} Writing is GT Writing (${mock.modules.writing})`
  );
  assert(
    Boolean(s && s.module === 'Speaking' && s.courseType === 'CD-IELTS'),
    `GT Mock #${mock.mockNumber} Speaking is IELTS Speaking (${mock.modules.speaking})`
  );
}

assert(Boolean(findCompleteMockById('cd_ielts_academic_mock_1')), 'findCompleteMockById locates Academic Mock 1');
assert(Boolean(findCompleteMockById('cd_ielts_gt_mock_1')), 'findCompleteMockById locates GT Mock 1');

// 2. Writing mid-test state restoration helper check
const hydratedWriting = buildWritingSessionState({
  activeTask: 2,
  task1SecondsRemaining: 0,
  task2SecondsRemaining: 1945,
  overallSecondsRemaining: 1945,
  task1Completed: true,
});
assert(hydratedWriting.activeTask === 2, 'Writing crash-recovery restores activeTask === 2');
assert(hydratedWriting.task2SecondsRemaining === 1945, 'Writing crash-recovery preserves task2 remaining time');
assert(hydratedWriting.overallSecondsRemaining === 1945, 'Writing crash-recovery preserves overall remaining time');
assert(hydratedWriting.task1Completed === true, 'Writing crash-recovery preserves task1Completed state');

// 3. Isolated Temp Database End-to-End Flow
const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'browsera-complete-mock-'));
const tempDbFile = path.join(tempDir, 'test_db.json');
process.env.DATA_DIR = tempDir;
process.env.DB_FILE = tempDbFile;

async function runE2E() {
  const { Database } = await import('../server/db');
  const testDb = new Database();

  assert(
    testDb.getCompleteMockCatalog('CD-IELTS Academic').length === 20,
    'db.getCompleteMockCatalog returns 20 Academic mocks'
  );
  assert(
    testDb.getCompleteMockCatalog('CD-IELTS General Training').length === 20,
    'db.getCompleteMockCatalog returns 20 GT mocks'
  );
  assert(
    testDb.getCompleteMockCatalog('PTE Academic').length === 0,
    'db.getCompleteMockCatalog excludes PTE'
  );

  // Create Academic, GT, and PTE students in isolated batch
  const { student: acadStu } = testDb.createStudent({
    name: 'Aarav Academic',
    contact: '9876511101',
    email: 'aarav@student.browsera.com',
    course: 'CD-IELTS Academic',
    courseType: 'ielts_academic',
    batch: 'Batch-Complete-Mock',
    enrolmentDate: '2026-12-04',
    accountStatus: 'Active',
  });
  const { student: gtStu } = testDb.createStudent({
    name: 'Simran GT',
    contact: '9876511102',
    email: 'simran@student.browsera.com',
    course: 'CD-IELTS General Training',
    courseType: 'ielts_general',
    batch: 'Batch-Complete-Mock',
    enrolmentDate: '2026-12-04',
    accountStatus: 'Active',
  });
  const { student: pteStu } = testDb.createStudent({
    name: 'Rohan PTE',
    contact: '9876511103',
    email: 'rohan@student.browsera.com',
    course: 'PTE Academic',
    courseType: 'pte_academic',
    batch: 'Batch-Complete-Mock',
    enrolmentDate: '2026-12-04',
    accountStatus: 'Active',
  });

  // Cross-course rejection checks
  const crossGtMockToAcad = testDb.assignTestToStudent({
    testId: 'cd_ielts_gt_mock_1',
    studentId: acadStu.studentId!,
    assignedBy: 'Admin',
    dueDate: '2026-12-20',
  });
  assert(!crossGtMockToAcad.success, 'Rejects assigning GT Complete Mock to Academic student');

  const crossAcadMockToGt = testDb.assignTestToStudent({
    testId: 'cd_ielts_academic_mock_1',
    studentId: gtStu.studentId!,
    assignedBy: 'Admin',
    dueDate: '2026-12-20',
  });
  assert(!crossAcadMockToGt.success, 'Rejects assigning Academic Complete Mock to GT student');

  const crossIeltsMockToPte = testDb.assignTestToStudent({
    testId: 'cd_ielts_academic_mock_1',
    studentId: pteStu.studentId!,
    assignedBy: 'Admin',
    dueDate: '2026-12-20',
  });
  assert(!crossIeltsMockToPte.success, 'Rejects assigning IELTS Complete Mock to PTE student');

  // Single-student assignment creates ONE complete mock assignment
  const acadAssign = testDb.assignTestToStudent({
    testId: 'cd_ielts_academic_mock_1',
    studentId: acadStu.studentId!,
    assignedBy: 'Browsera Administrator',
    dueDate: '2026-12-20',
    availability: 'Immediate',
    allowDuplicate: false,
  });
  assert(acadAssign.success, 'Assigns Complete Academic Mock 1 to Academic student');
  const mockAsg = acadAssign.assignment!;
  assert(mockAsg.module === 'Full Mock', 'Complete Mock assignment uses module === "Full Mock"');
  assert(mockAsg.testType === 'mock', 'Complete Mock assignment uses testType === "mock"');
  assert(mockAsg.mockTestNumber === 1, 'Complete Mock assignment stores mockTestNumber === 1');
  assert(
    mockAsg.mockProgress?.currentModule === 'reading',
    'Complete Mock initializes at currentModule === "reading"'
  );
  assert(
    testDb.getAssignments(acadStu.studentId!, acadStu.batch).filter((a) => a.testId === 'cd_ielts_academic_mock_1').length === 1,
    'Creates exactly ONE assignment record for Complete Mock 1'
  );

  // Duplicate assignment blocked by default
  const dupBlocked = testDb.assignTestToStudent({
    testId: 'cd_ielts_academic_mock_1',
    studentId: acadStu.studentId!,
    assignedBy: 'Admin',
    dueDate: '2026-12-20',
    allowDuplicate: false,
  });
  assert(!dupBlocked.success, 'Blocks duplicate Complete Mock assignment unless allowDuplicate=true');

  // Batch assignment strictly targets matching course in mixed batch
  const batchGtRes = testDb.assignTestToBatch({
    testId: 'cd_ielts_gt_mock_2',
    batchName: 'Batch-Complete-Mock',
    assignedBy: 'Admin',
    dueDate: '2026-12-20',
    allowDuplicate: false,
  });
  assert(
    batchGtRes.success && batchGtRes.count === 1,
    `Batch GT Complete Mock assignment reaches only the 1 eligible GT student (got count=${batchGtRes.count})`
  );
  assert(
    testDb.getAssignments(gtStu.studentId!, gtStu.batch).some((a) => a.testId === 'cd_ielts_gt_mock_2'),
    'GT student received batch Complete Mock'
  );
  assert(
    !testDb.getAssignments(acadStu.studentId!, acadStu.batch).some((a) => a.testId === 'cd_ielts_gt_mock_2'),
    'Academic student did NOT receive GT Complete Mock'
  );
  assert(
    !testDb.getAssignments(pteStu.studentId!, pteStu.batch).some((a) => a.testId === 'cd_ielts_gt_mock_2'),
    'PTE student did NOT receive GT Complete Mock'
  );

  // Ownership check & draft persistence (crash/refresh recovery)
  const wrongStuDraft = testDb.saveMockModuleDraft({
    assignmentId: mockAsg.id,
    studentKeys: new Set([gtStu.studentId!, gtStu.id]),
    moduleKey: 'reading',
    draftState: { userAnswers: { 1: 'TRUE' }, secondsRemaining: 2400 },
  });
  assert(!wrongStuDraft.success && wrongStuDraft.status === 403, 'Rejects draft save from wrong student with 403');

  const readingDraftSave = testDb.saveMockModuleDraft({
    assignmentId: mockAsg.id,
    studentKeys: new Set([acadStu.studentId!, acadStu.id]),
    moduleKey: 'reading',
    draftState: {
      userAnswers: { 1: 'TRUE', 2: 'FALSE', 3: 'NOT GIVEN' },
      flaggedQuestions: [2],
      activeQuestionNumber: 4,
      secondsRemaining: 2850,
    },
  });
  assert(readingDraftSave.success, 'Persists mid-module Reading draft for crash/refresh recovery');

  // Reload DB from temp file to verify disk persistence
  const reloadedDb = new Database();
  const reloadedAsg = reloadedDb.getAssignments(acadStu.studentId!).find((a) => a.id === mockAsg.id);
  assert(
    reloadedAsg?.mockProgress?.moduleResults?.reading?.draftState?.userAnswers?.[1] === 'TRUE' &&
      reloadedAsg?.mockProgress?.moduleResults?.reading?.draftState?.secondsRemaining === 2850,
    'Reloaded DB preserves Reading draft answers and remaining timer'
  );

  // Sequential order enforcement (cannot skip Reading -> Listening / Writing / Speaking)
  const wrongStudentSubmit = reloadedDb.checkSubmissionAllowed({
    studentId: gtStu.studentId!,
    candidateNumber: gtStu.studentId!,
    mockAssignmentId: mockAsg.id,
    module: 'Reading',
  });
  assert(!wrongStudentSubmit.allowed, 'Blocks submission from non-owning student');

  for (const skippedMod of ['Listening', 'Writing', 'Speaking']) {
    const checkSkip = reloadedDb.checkSubmissionAllowed({
      studentId: acadStu.studentId!,
      candidateNumber: acadStu.studentId!,
      mockAssignmentId: mockAsg.id,
      module: skippedMod,
    });
    assert(!checkSkip.allowed, `Blocks skipping ahead to ${skippedMod} while Reading is pending`);
  }

  // Stage 1: Submit Reading (band 7.5, score 33/40)
  const rAllowed = reloadedDb.checkSubmissionAllowed({
    studentId: acadStu.studentId!,
    candidateNumber: acadStu.studentId!,
    mockAssignmentId: mockAsg.id,
    module: 'Reading',
  });
  assert(rAllowed.allowed, 'Allows Stage 1 Reading submission');
  const rRes = reloadedDb.createSubmissionWithContext({
    mockAssignmentId: mockAsg.id,
    mockTestId: mockAsg.testId,
    testId: mockAsg.mockModules!.reading,
    testTitle: 'Reading Mock 1',
    studentId: acadStu.studentId!,
    studentName: acadStu.name,
    candidateNumber: acadStu.studentId!,
    courseType: 'CD-IELTS Academic',
    module: 'Reading',
    timeSpentSeconds: 3100,
    score: 33,
    totalQuestions: 40,
    rawBandScore: 7.5,
    overallBand: 7.5,
  });
  assert(
    rRes.assignment?.mockProgress?.currentModule === 'listening' && rRes.assignment.status === 'pending',
    'After Stage 1 Reading submission, auto-advances to currentModule === "listening" and stays pending'
  );
  assert(!rRes.consolidatedSubmission, 'Does not emit consolidated full_mock submission before Stage 4');

  // Duplicate Reading submission & completed draft save blocked
  const dupReadCheck = reloadedDb.checkSubmissionAllowed({
    studentId: acadStu.studentId!,
    candidateNumber: acadStu.studentId!,
    mockAssignmentId: mockAsg.id,
    module: 'Reading',
  });
  assert(!dupReadCheck.allowed, 'Blocks duplicate Reading submission in same Complete Mock');

  const completedModDraft = reloadedDb.saveMockModuleDraft({
    assignmentId: mockAsg.id,
    studentKeys: new Set([acadStu.studentId!, acadStu.id]),
    moduleKey: 'reading',
    draftState: { userAnswers: {} },
  });
  assert(!completedModDraft.success && completedModDraft.status === 409, 'Rejects draft save for already submitted module (409)');

  // Stage 2: Submit Listening (band 8.0, score 35/40)
  const lAllowed = reloadedDb.checkSubmissionAllowed({
    studentId: acadStu.studentId!,
    candidateNumber: acadStu.studentId!,
    mockAssignmentId: mockAsg.id,
    module: 'Listening',
  });
  assert(lAllowed.allowed, 'Allows Stage 2 Listening submission');
  const lRes = reloadedDb.createSubmissionWithContext({
    mockAssignmentId: mockAsg.id,
    mockTestId: mockAsg.testId,
    testId: mockAsg.mockModules!.listening,
    testTitle: 'Listening Mock 1',
    studentId: acadStu.studentId!,
    studentName: acadStu.name,
    candidateNumber: acadStu.studentId!,
    courseType: 'CD-IELTS Academic',
    module: 'Listening',
    timeSpentSeconds: 1850,
    score: 35,
    totalQuestions: 40,
    rawBandScore: 8.0,
    overallBand: 8.0,
  });
  assert(
    lRes.assignment?.mockProgress?.currentModule === 'writing',
    'After Stage 2 Listening submission, auto-advances to currentModule === "writing"'
  );

  // Stage 3: Save Writing mid-session draft, then submit Writing (band 6.5)
  const wDraftSave = reloadedDb.saveMockModuleDraft({
    assignmentId: mockAsg.id,
    studentKeys: new Set([acadStu.studentId!, acadStu.id]),
    moduleKey: 'writing',
    draftState: {
      task1Essay: 'The chart illustrates global ICT adoption...',
      task2Essay: 'Many believe urban greenery improves wellbeing...',
      writingSessionState: hydratedWriting,
    },
  });
  assert(wDraftSave.success, 'Persists mid-Writing draft with Task 1 + Task 2 essays and timers');

  const wRes = reloadedDb.createSubmissionWithContext({
    mockAssignmentId: mockAsg.id,
    mockTestId: mockAsg.testId,
    testId: mockAsg.mockModules!.writing,
    testTitle: 'Writing Mock 1',
    studentId: acadStu.studentId!,
    studentName: acadStu.name,
    candidateNumber: acadStu.studentId!,
    courseType: 'CD-IELTS Academic',
    module: 'Writing',
    timeSpentSeconds: 3420,
    task1Band: 6.5,
    task2Band: 6.5,
    rawBandScore: 6.5,
    overallBand: 6.5,
  });
  assert(
    wRes.assignment?.mockProgress?.currentModule === 'speaking',
    'After Stage 3 Writing submission, auto-advances to currentModule === "speaking"'
  );

  // Stage 4: Submit Speaking (band 7.0) -> triggers consolidated full_mock result
  const sRes = reloadedDb.createSubmissionWithContext({
    mockAssignmentId: mockAsg.id,
    mockTestId: mockAsg.testId,
    testId: mockAsg.mockModules!.speaking,
    testTitle: 'Speaking Mock 1',
    studentId: acadStu.studentId!,
    studentName: acadStu.name,
    candidateNumber: acadStu.studentId!,
    courseType: 'CD-IELTS Academic',
    module: 'Speaking',
    timeSpentSeconds: 780,
    rawBandScore: 7.0,
    overallBand: 7.0,
  });

  // (7.5 + 8.0 + 6.5 + 7.0) / 4 = 29.0 / 4 = 7.25 -> IELTS rounds .25 up to 7.5
  const expectedOverall = roundIeltsBand((7.5 + 8.0 + 6.5 + 7.0) / 4);
  assert(expectedOverall === 7.5, `roundIeltsBand((7.5+8.0+6.5+7.0)/4) === 7.5 (got ${expectedOverall})`);

  assert(
    sRes.assignment?.status === 'completed' &&
      sRes.assignment.mockProgress?.currentModule === 'completed' &&
      sRes.assignment.overallBand === expectedOverall,
    'After Stage 4 Speaking submission, assignment transitions to completed with consolidated overallBand'
  );
  assert(
    Boolean(sRes.consolidatedSubmission) &&
      sRes.consolidatedSubmission?.module === 'full_mock' &&
      sRes.consolidatedSubmission?.overallBand === expectedOverall &&
      sRes.consolidatedSubmission?.isPracticeEstimate === true,
    'Emits consolidated full_mock submission with Practice Estimate flag and exact Overall Band'
  );

  const modScores = sRes.consolidatedSubmission?.mockModuleScores;
  assert(
    modScores?.reading?.band === 7.5 &&
      modScores?.reading?.correctCount === 33 &&
      modScores?.reading?.isPracticeEstimate === false &&
      modScores?.listening?.band === 8.0 &&
      modScores?.listening?.correctCount === 35 &&
      modScores?.listening?.isPracticeEstimate === false &&
      modScores?.writing?.band === 6.5 &&
      modScores?.writing?.task1Band === 6.5 &&
      modScores?.writing?.task2Band === 6.5 &&
      modScores?.writing?.isPracticeEstimate === true &&
      modScores?.speaking?.band === 7.0 &&
      modScores?.speaking?.isPracticeEstimate === true,
    'Consolidated mockModuleScores preserves all 4 module bands, R/L correct counts, W task bands, and estimate flags'
  );

  // Completed mock cannot accept further submissions or draft writes
  const postCompleteCheck = reloadedDb.checkSubmissionAllowed({
    studentId: acadStu.studentId!,
    candidateNumber: acadStu.studentId!,
    mockAssignmentId: mockAsg.id,
    module: 'Speaking',
  });
  assert(!postCompleteCheck.allowed, 'Blocks any re-submission after complete mock reaches completed status');

  fs.rmSync(tempDir, { recursive: true, force: true });

  console.log(`\n=== SUMMARY: ${passed} passed, ${failed} failed ===`);
  if (failed > 0) process.exit(1);
}

runE2E().catch((err) => {
  console.error(err);
  fs.rmSync(tempDir, { recursive: true, force: true });
  process.exit(1);
});

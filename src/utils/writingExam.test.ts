/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import fs from 'fs';
import path from 'path';
import { spawn, ChildProcess } from 'child_process';
import {
  WRITING_TOTAL_SECONDS,
  WRITING_TASK1_SECONDS,
  WRITING_TASK2_SECONDS,
  createInitialWritingSessionState,
  tickWritingSession,
  completeTask1AndAdvance,
  selectWritingTask,
  clearWritingTransitionNotice,
} from './writingSession';
import {
  performLinguisticWritingEvaluation,
  combineWritingEvaluations,
} from '../server/linguisticEvaluator';
import { calculateWeightedWritingBand } from './ieltsScoring';

let passed = 0;
let failed = 0;

function assert(condition: boolean, label: string, details?: string) {
  if (condition) {
    passed++;
    console.log(`  ✓ ${label}`);
  } else {
    failed++;
    console.error(`  ✗ FAIL: ${label}${details ? ` (${details})` : ''}`);
  }
}

async function runTests() {
  console.log('=== IELTS WRITING COMBINED FORMAT & E2E VERIFICATION ===\n');

  // ---------------------------------------------------------------------------
  // SUITE 1: Writing 60-Min Combined Session & Auto-Transition State Machine
  // ---------------------------------------------------------------------------
  console.log('--- SUITE 1: 60-MIN SESSION TIMER & AUTOMATIC TASK TRANSITION ---');
  let state = createInitialWritingSessionState();
  assert(state.activeTask === 1, 'Starts on Task 1');
  assert(state.overallSecondsRemaining === 3600, 'Overall exam timer initializes at 60:00 (3600s)');
  assert(state.task1SecondsRemaining === 1200, 'Task 1 countdown initializes at 20:00 (1200s)');
  assert(state.task2SecondsRemaining === 2400, 'Task 2 countdown initializes at 40:00 (2400s)');
  assert(!state.task1Completed && !state.task2Started && !state.shouldSubmit, 'Initial flags clean');

  // Advance 1199 seconds (1 second left in Task 1)
  for (let i = 0; i < 1199; i++) {
    state = tickWritingSession(state);
  }
  assert(state.activeTask === 1, 'Remains on Task 1 at 1199s elapsed');
  assert(state.task1SecondsRemaining === 1, 'Task 1 shows 00:01 remaining at 1199s');
  assert(state.overallSecondsRemaining === 2401, 'Overall timer shows 40:01 at 1199s');
  assert(!state.task2Started, 'Task 2 has not started before 1200s');

  // Advance 1 more second -> automatic expiry transition to Task 2
  state = tickWritingSession(state);
  assert(state.activeTask === 2, 'Automatically switches to Task 2 when Task 1 20:00 expires');
  assert(state.task1SecondsRemaining === 0, 'Task 1 timer reaches 00:00');
  assert(state.task1Completed === true, 'Task 1 marked completed on expiry');
  assert(state.task2Started === true, 'Task 2 countdown started automatically');
  assert(state.task2SecondsRemaining === 2400, 'Task 2 starts with 40:00 (2400s)');
  assert(state.overallSecondsRemaining === 2400, 'Continuous 60-min timer accurately shows 40:00 left');
  assert(state.transitionReason === 'timer_expired', 'Transition reason recorded as timer_expired');
  assert(Boolean(state.transitionNotice), 'Transition notice surfaced for candidate');
  assert(!state.shouldSubmit, 'Does not prematurely submit on Task 1 expiry');

  state = clearWritingTransitionNotice(state);
  assert(state.transitionNotice === null, 'Transition notice dismisses cleanly');

  // Tick 600s into Task 2, then navigate back to Task 1 to review
  for (let i = 0; i < 600; i++) {
    state = tickWritingSession(state);
  }
  assert(state.task2SecondsRemaining === 1800, 'Task 2 decremented to 30:00 after 600s');
  assert(state.overallSecondsRemaining === 1800, 'Overall timer decremented continuously to 30:00');

  state = selectWritingTask(state, 1);
  assert(state.activeTask === 1, 'Candidate can navigate back to Task 1 for review while time remains');
  assert(state.task2Started === true, 'Returning to Task 1 keeps continuous Task 2 session active');

  state = tickWritingSession(state);
  assert(state.overallSecondsRemaining === 1799, 'Overall timer keeps running during Task 1 review');
  assert(state.task2SecondsRemaining === 1799, 'Task 2 timer keeps counting inside continuous 60-min session');

  // Switch back to Task 2 and run out the remaining overall time
  state = selectWritingTask(state, 2);
  assert(state.activeTask === 2, 'Switches back to Task 2 cleanly');
  let submittedPrematurely = false;
  for (let i = 0; i < 1798; i++) {
    state = tickWritingSession(state);
    if (state.shouldSubmit) submittedPrematurely = true;
  }
  assert(!submittedPrematurely, 'Never triggers submission before overall timer reaches 00:00');
  assert(state.overallSecondsRemaining === 1, 'Overall timer reaches 00:01 before final tick');
  state = tickWritingSession(state);
  assert(state.overallSecondsRemaining === 0, 'Overall timer reaches 00:00');
  assert(state.shouldSubmit === true, 'Triggers combined submission when overall 60-min timer expires');

  // Early manual completion of Task 1
  let earlyState = createInitialWritingSessionState();
  for (let i = 0; i < 300; i++) earlyState = tickWritingSession(earlyState); // 5 mins used
  earlyState = completeTask1AndAdvance(earlyState);
  assert(earlyState.activeTask === 2, 'Manual Task 1 completion immediately opens Task 2');
  assert(earlyState.task1Completed && earlyState.task2Started, 'Task 1 completed & Task 2 started flags set');
  assert(earlyState.overallSecondsRemaining === 3300, 'Overall session clock remains continuous (55:00 remaining)');
  assert(earlyState.task2SecondsRemaining === WRITING_TASK2_SECONDS, 'Task 2 receives full 40:00 countdown');
  assert(earlyState.transitionReason === 'completed', 'Manual transition reason recorded as completed');
  assert(WRITING_TOTAL_SECONDS === WRITING_TASK1_SECONDS + WRITING_TASK2_SECONDS, '60m = 20m + 40m');

  // ---------------------------------------------------------------------------
  // SUITE 2: Proportional Linguistic Evaluation & 1:2 Official Band Weighting
  // ---------------------------------------------------------------------------
  console.log('\n--- SUITE 2: PROPORTIONAL EVALUATOR & 1:2 WEIGHTED BAND ---');
  const academicTask1Good = `The bar chart illustrates electricity generation from three renewable sources—solar, wind, and hydroelectric power—across four regions between 2015 and 2023.

Overall, wind and solar output expanded considerably in every region, whereas hydroelectric production remained relatively stable throughout the period. Furthermore, the Northern grid recorded the highest total renewable capacity by the final year.

In 2015, hydroelectric plants accounted for the largest share of clean energy, generating 42 gigawatt-hours compared with just 14 gigawatt-hours from solar panels. However, by 2020, wind turbines surpassed hydroelectricity as technological improvements reduced installation costs and boosted offshore turbine efficiency.

By contrast, solar power experienced the most rapid relative percentage growth, increasing more than threefold from 14 to 48 gigawatt-hours across major industrial corridors and suburban rooftops. Consequently, the combined contribution of wind and solar energy represented well over two-thirds of total regional renewable electricity output by 2023, demonstrating a clear, sustained structural transition toward diversified clean power infrastructure across every surveyed district.`;

  const academicTask1Short = `The chart shows solar and wind electricity from 2015 to 2023. Wind energy grew fast while water energy stayed almost same in all regions. Solar also rose every year because panels became cheaper and governments supported clean energy projects.`;

  const gtTask1LetterGood = `Dear Mr. Henderson,

I am writing to inform you about a recurring heating malfunction in Apartment 4B at Oakwood Residences over the past ten days. Although I submitted an online maintenance ticket last Monday, no technician has visited the property yet.

Specifically, the living room radiator fails to warm up after 6:00 PM, causing the indoor temperature to drop considerably during winter evenings. Furthermore, the thermostat display flickers intermittently and automatically resets itself every few hours, which makes regulating the temperature impossible.

Could you please arrange for a certified heating engineer to inspect both the radiator valve and the thermostat before this Friday? I work from home on Wednesday and Thursday afternoons, so I would be grateful if the visit could be scheduled between 1:00 PM and 5:00 PM on either day.

Thank you very much for your prompt attention to this matter, and please let me know once the appointment is confirmed.

Yours sincerely,
Amritpal Kaur`;

  const task2EssayGood = `In recent decades, many municipalities have debated whether public funds should prioritize expanding high-speed rail corridors or upgrading everyday urban bus and tram networks. While intercity rail brings undeniable economic benefits, I strongly believe that local transit investments deliver far greater social equity and environmental returns.

On the one hand, intercity rail links stimulate regional commerce and reduce short-haul aviation emissions. Consequently, skilled workers can commute between satellite towns and metropolitan hubs without relocating their families, which eases housing pressure in overcrowded capital cities. Furthermore, predictable high-speed schedules encourage corporate conferences and tourism across wider geographical areas.

Nevertheless, urban public transport serves a substantially broader cross-section of daily commuters, including students, elderly residents, and essential workers. When city buses and light rail lines operate with dedicated lanes and affordable fares, traffic congestion declines markedly and urban air quality improves for everyone. In addition, reliable neighborhood transit reduces household reliance on private cars, lowering transport expenditure for lower-income citizens who rarely travel between distant cities on business trips.

For example, several European metropolitan municipalities that modernized electric articulated bus fleets alongside dedicated bus-only avenues, timed signal priority, and contactless daily fare capping saw weekday transit ridership surge by nearly thirty percent within just two operating years, demonstrating an immediate measurable improvement in workforce productivity, street safety, and broad social inclusion.

In conclusion, although intercity high-speed rail corridors remain a valuable long-term component of integrated national infrastructure, municipal and regional governments should consistently prioritize reliable urban bus and light-rail tram systems because they directly improve air quality, affordability, and mobility for the vast majority of citizens every single day.`;

  const repAcadT1 = performLinguisticWritingEvaluation('Academic T1 Chart', academicTask1Good, 1, 'ielts_academic');
  assert(repAcadT1.minRequiredWords === 150, 'Academic Task 1 minRequiredWords === 150');
  assert(!repAcadT1.isUnderLength, `Compliant Academic T1 (${repAcadT1.wordCount}w) is NOT flagged under-length`);
  assert(typeof repAcadT1.overallBand === 'number' && repAcadT1.overallBand >= 6.5, `Compliant Academic T1 scores >= 6.5 (got ${repAcadT1.overallBand})`);
  assert(repAcadT1.criteriaScores[0].name === 'Task Achievement', 'Task 1 uses Task Achievement criterion');

  const repAcadT1Short = performLinguisticWritingEvaluation('Academic T1 Chart', academicTask1Short, 1, 'ielts_academic');
  assert(repAcadT1Short.minRequiredWords === 150, 'Short Academic Task 1 checks 150w target');
  assert(Boolean(repAcadT1Short.isUnderLength) && (repAcadT1Short.shortfallWords || 0) > 50, 'Short Task 1 flags under-length accurately');
  assert(typeof repAcadT1Short.overallBand === 'number' && repAcadT1Short.overallBand <= 4.5, `Under-length Task 1 capped appropriately (got ${repAcadT1Short.overallBand})`);

  const repGtT1 = performLinguisticWritingEvaluation('GT Formal Letter', gtTask1LetterGood, 1, 'ielts_general');
  assert(repGtT1.minRequiredWords === 150, 'GT Task 1 minRequiredWords === 150');
  assert(!repGtT1.isUnderLength, `Compliant GT Letter (${repGtT1.wordCount}w) is NOT flagged under-length`);
  assert(typeof repGtT1.overallBand === 'number' && repGtT1.overallBand >= 7.0, `Well-structured GT Letter scores >= 7.0 (got ${repGtT1.overallBand})`);

  const repT2 = performLinguisticWritingEvaluation('Task 2 Essay', task2EssayGood, 2, 'ielts_academic');
  assert(repT2.minRequiredWords === 250, 'Task 2 minRequiredWords === 250');
  assert(!repT2.isUnderLength, `Compliant Task 2 (${repT2.wordCount}w) is NOT flagged under-length`);
  assert(typeof repT2.overallBand === 'number' && repT2.overallBand >= 7.0, `Well-structured Task 2 scores >= 7.0 (got ${repT2.overallBand})`);
  assert(repT2.criteriaScores[0].name === 'Task Response', 'Task 2 uses Task Response criterion');

  const combinedReport = combineWritingEvaluations(repAcadT1Short, repT2, 'ielts_academic');
  const expectedWeighted = calculateWeightedWritingBand(repAcadT1Short.overallBand ?? 0, repT2.overallBand ?? 0);
  assert(combinedReport.overallBand === expectedWeighted, `Combined report applies 1:2 weighting (T1=${repAcadT1Short.overallBand}, T2=${repT2.overallBand} => ${expectedWeighted})`);
  assert(combinedReport.task1Band === repAcadT1Short.overallBand, 'Combined report exposes independent task1Band');
  assert(combinedReport.task2Band === repT2.overallBand, 'Combined report exposes independent task2Band');
  assert(combinedReport.minRequiredWords === 400, 'Combined minRequiredWords === 400 (150 + 250)');
  assert(Boolean(combinedReport.task1Report && combinedReport.task2Report), 'Combined report embeds separate task1Report & task2Report');

  // ---------------------------------------------------------------------------
  // SUITE 3: Live Isolated Server E2E API Flow (Academic & GT Writing)
  // ---------------------------------------------------------------------------
  console.log('\n--- SUITE 3: LIVE SERVER API E2E (ISOLATED TEMP DB) ---');
  const tempDbPath = `/tmp/browsera_writing_e2e_${Date.now()}.json`;
  const testPort = 3100 + Math.floor(Math.random() * 400);
  const baseUrl = `http://127.0.0.1:${testPort}`;

  const tsxBin = path.resolve(process.cwd(), 'node_modules/.bin/tsx');
  const serverProc: ChildProcess = spawn(tsxBin, ['server.ts'], {
    cwd: process.cwd(),
    detached: true,
    env: {
      ...process.env,
      PORT: String(testPort),
      DB_FILE: tempDbPath,
      GEMINI_API_KEY: '',
      NODE_ENV: 'development',
    },
    stdio: ['ignore', 'pipe', 'pipe'],
  });

  let serverLogs = '';
  serverProc.stdout?.on('data', (d) => { serverLogs += d.toString(); });
  serverProc.stderr?.on('data', (d) => { serverLogs += d.toString(); });

  const waitForServer = async () => {
    for (let i = 0; i < 40; i++) {
      try {
        const res = await fetch(`${baseUrl}/api/health`);
        if (res.ok) return true;
      } catch {
        // Server still booting
      }
      await new Promise((r) => setTimeout(r, 300));
    }
    return false;
  };

  const apiJson = async (path: string, opts: { method?: string; token?: string; body?: any } = {}) => {
    const headers: Record<string, string> = { 'Content-Type': 'application/json' };
    if (opts.token) headers.Authorization = `Bearer ${opts.token}`;
    const res = await fetch(`${baseUrl}${path}`, {
      method: opts.method || 'GET',
      headers,
      body: opts.body !== undefined ? JSON.stringify(opts.body) : undefined,
    });
    const data = await res.json();
    return { status: res.status, data };
  };

  try {
    const ready = await waitForServer();
    assert(ready, `Isolated Express server started on port ${testPort}`, serverLogs.slice(-300));
    if (!ready) {
      throw new Error('Server failed to start within timeout');
    }

    // 1. Admin login
    const adminLogin = await apiJson('/api/auth/login', {
      method: 'POST',
      body: { username: 'admin', password: 'admin123' },
    });
    assert(adminLogin.status === 200 && Boolean(adminLogin.data.token), 'Admin login succeeds', JSON.stringify(adminLogin));
    const adminToken = adminLogin.data.token as string;

    // 2. Teacher login
    const teacherLogin = await apiJson('/api/auth/login', {
      method: 'POST',
      body: { username: 'vikram.trainer', password: 'teacher123' },
    });
    assert(teacherLogin.status === 200 && Boolean(teacherLogin.data.token), 'Teacher login succeeds', JSON.stringify(teacherLogin));
    const teacherToken = teacherLogin.data.token as string;

    // 3. Enrol dedicated Academic and General Training test students in temp DB
    const enrolAcad = await apiJson('/api/students/enrol', {
      method: 'POST',
      token: adminToken,
      body: {
        name: 'Academic Test Student',
        contact: '9800001111',
        email: 'acad.writing.e2e@browsera.com',
        course: 'CD-IELTS Academic',
      },
    });
    assert(
      enrolAcad.status === 200 && Boolean(enrolAcad.data.generatedCredentials),
      'Academic student enrolled in temp DB',
      JSON.stringify(enrolAcad)
    );

    const enrolGt = await apiJson('/api/students/enrol', {
      method: 'POST',
      token: adminToken,
      body: {
        name: 'GT Test Student',
        contact: '9800002222',
        email: 'gt.writing.e2e@browsera.com',
        course: 'CD-IELTS General Training',
      },
    });
    assert(
      enrolGt.status === 200 && Boolean(enrolGt.data.generatedCredentials),
      'GT student enrolled in temp DB',
      JSON.stringify(enrolGt)
    );

    const acadCreds = enrolAcad.data.generatedCredentials;
    const gtCreds = enrolGt.data.generatedCredentials;

    // 4. Verify Writing catalog API filtering & strict Academic/GT separation
    const acadCatalog = await apiJson('/api/tests?module=writing&courseType=ielts_academic');
    const gtCatalog = await apiJson('/api/tests?module=writing&courseType=ielts_general');
    assert(acadCatalog.data.count === 60, `API returns 60 Academic Writing tests (got ${acadCatalog.data.count})`);
    assert(gtCatalog.data.count === 40, `API returns 40 GT Writing tests (got ${gtCatalog.data.count})`);
    assert(
      acadCatalog.data.tests.every((t: any) => t.durationMinutes === 60 && t.writingTasks?.length === 2 && Boolean(t.writingTasks[0].chartType) && Boolean(t.writingTasks[0].visualData) && !t.writingTasks[0].letterTone),
      'API Academic Writing tests all have 60m duration, 2 tasks, structured visualData Task 1, zero letters'
    );
    const apiVisualKinds = new Set(acadCatalog.data.tests.map((t: any) => t.writingTasks?.[0]?.visualData?.kind));
    assert(
      apiVisualKinds.size === 8,
      `API Academic Writing catalog spans all 8 visual formats (got ${apiVisualKinds.size})`
    );
    assert(
      gtCatalog.data.tests.every((t: any) => t.durationMinutes === 60 && t.writingTasks?.length === 2 && Boolean(t.writingTasks[0].letterTone) && !t.writingTasks[0].chartType && !t.writingTasks[0].visualData),
      'API GT Writing tests all have 60m duration, 2 tasks, letter Task 1, zero charts or visualData'
    );

    // 5. Strict cross-module assignment protection
    const badAssignGtToAcad = await apiJson('/api/assignments/assign', {
      method: 'POST',
      token: adminToken,
      body: {
        targetType: 'student',
        testId: 'cd_gt_writing_p1',
        studentId: acadCreds.studentId,
        dueDate: '2026-12-31',
      },
    });
    assert(badAssignGtToAcad.status === 400 && !badAssignGtToAcad.data.success, 'Rejects assigning GT Writing to Academic student');

    const badAssignAcadToGt = await apiJson('/api/assignments/assign', {
      method: 'POST',
      token: adminToken,
      body: {
        targetType: 'student',
        testId: 'cd_writing_p1',
        studentId: gtCreds.studentId,
        dueDate: '2026-12-31',
      },
    });
    assert(badAssignAcadToGt.status === 400 && !badAssignAcadToGt.data.success, 'Rejects assigning Academic Writing to GT student');

    // 6. Valid Combined Writing Assignments
    const assignAcad = await apiJson('/api/assignments/assign', {
      method: 'POST',
      token: adminToken,
      body: {
        targetType: 'student',
        testId: 'cd_writing_p1',
        studentId: acadCreds.studentId,
        dueDate: '2026-12-31',
      },
    });
    assert(assignAcad.status === 200 && assignAcad.data.success, 'Assigns combined Academic Writing exam (cd_writing_p1)');
    const acadAsgId = assignAcad.data.assignment.id as string;

    const assignGt = await apiJson('/api/assignments/assign', {
      method: 'POST',
      token: adminToken,
      body: {
        targetType: 'student',
        testId: 'cd_gt_writing_p1',
        studentId: gtCreds.studentId,
        dueDate: '2026-12-31',
      },
    });
    assert(assignGt.status === 200 && assignGt.data.success, 'Assigns combined GT Writing exam (cd_gt_writing_p1)');
    const gtAsgId = assignGt.data.assignment.id as string;

    // 7. Academic Student Flow: Login -> Fetch Assignment & Test -> Evaluate Both Tasks -> Submit Together -> Verify Persistence
    const acadLogin = await apiJson('/api/auth/login', {
      method: 'POST',
      body: { username: acadCreds.username, password: acadCreds.temporaryPassword },
    });
    assert(acadLogin.status === 200 && Boolean(acadLogin.data.token), 'Academic student logs in');
    const acadToken = acadLogin.data.token as string;

    const acadMyAsg = await apiJson('/api/assignments', { token: acadToken });
    assert(
      acadMyAsg.data.assignments.some((a: any) => a.id === acadAsgId && a.status === 'pending'),
      'Academic student sees pending combined Writing assignment'
    );

    const acadTestRes = await apiJson('/api/tests/cd_writing_p1', { token: acadToken });
    const acadTest = acadTestRes.data.test;
    assert(
      acadTest?.writingTasks?.length === 2 &&
        acadTest.writingTasks[0].taskNumber === 1 &&
        Boolean(acadTest.writingTasks[0].chartType) &&
        acadTest.writingTasks[1].taskNumber === 2,
      'GET /api/tests/cd_writing_p1 delivers paired Academic Task 1 chart + Task 2 essay'
    );

    const evalAcadT1 = await apiJson('/api/evaluate/writing', {
      method: 'POST',
      token: acadToken,
      body: {
        prompt: acadTest.writingTasks[0].prompt,
        text: academicTask1Good,
        taskNumber: 1,
        courseType: 'ielts_academic',
      },
    });
    const evalAcadT2 = await apiJson('/api/evaluate/writing', {
      method: 'POST',
      token: acadToken,
      body: {
        prompt: acadTest.writingTasks[1].prompt,
        text: task2EssayGood,
        taskNumber: 2,
        courseType: 'ielts_academic',
      },
    });
    assert(evalAcadT1.status === 200 && evalAcadT1.data.report.minRequiredWords === 150, 'API evaluates Academic Task 1 against 150-word rubric');
    assert(evalAcadT2.status === 200 && evalAcadT2.data.report.minRequiredWords === 250, 'API evaluates Academic Task 2 against 250-word rubric');

    const acadCombined = combineWritingEvaluations(evalAcadT1.data.report, evalAcadT2.data.report, 'ielts_academic');
    const acadSubmit = await apiJson('/api/submissions', {
      method: 'POST',
      token: acadToken,
      body: {
        assignmentId: acadAsgId,
        testId: acadTest.id,
        testTitle: acadTest.title,
        courseType: 'ielts_academic',
        module: 'writing',
        timeSpentSeconds: 3240,
        writtenText: `=== TASK 1 ===\n${academicTask1Good}\n\n=== TASK 2 ===\n${task2EssayGood}`,
        task1Text: academicTask1Good,
        task2Text: task2EssayGood,
        task1Prompt: acadTest.writingTasks[0].prompt,
        task2Prompt: acadTest.writingTasks[1].prompt,
        task1Band: evalAcadT1.data.report.overallBand,
        task2Band: evalAcadT2.data.report.overallBand,
        rawBandScore: acadCombined.overallBand,
        overallBand: acadCombined.overallBand,
        aiReport: acadCombined,
      },
    });
    assert(acadSubmit.status === 200 && acadSubmit.data.success, 'Academic combined Writing submission saved');

    const acadSubs = await apiJson('/api/submissions', { token: acadToken });
    const savedAcadSub = acadSubs.data.submissions.find((s: any) => s.testId === 'cd_writing_p1');
    assert(
      Boolean(savedAcadSub) &&
        savedAcadSub.task1Text === academicTask1Good &&
        savedAcadSub.task2Text === task2EssayGood &&
        savedAcadSub.task1Band === evalAcadT1.data.report.overallBand &&
        savedAcadSub.task2Band === evalAcadT2.data.report.overallBand &&
        savedAcadSub.overallBand === acadCombined.overallBand,
      'Saved Academic submission retains independent Task 1 & Task 2 texts, bands, and weighted overall band'
    );

    const acadMyAsgAfter = await apiJson('/api/assignments', { token: acadToken });
    assert(
      acadMyAsgAfter.data.assignments.some((a: any) => a.id === acadAsgId && a.status === 'completed'),
      'Single Academic Writing assignment automatically marked completed after dual-task submission'
    );

    // 8. GT Student Flow: Login -> Fetch Test -> Evaluate Both Tasks -> Submit Together
    const gtLogin = await apiJson('/api/auth/login', {
      method: 'POST',
      body: { username: gtCreds.username, password: gtCreds.temporaryPassword },
    });
    assert(gtLogin.status === 200 && Boolean(gtLogin.data.token), 'GT student logs in');
    const gtToken = gtLogin.data.token as string;

    const gtTestRes = await apiJson('/api/tests/cd_gt_writing_p1', { token: gtToken });
    const gtTest = gtTestRes.data.test;
    assert(
      gtTest?.writingTasks?.length === 2 &&
        gtTest.writingTasks[0].taskNumber === 1 &&
        Boolean(gtTest.writingTasks[0].letterTone) &&
        !gtTest.writingTasks[0].chartType &&
        gtTest.writingTasks[1].taskNumber === 2,
      'GET /api/tests/cd_gt_writing_p1 delivers paired GT Task 1 letter + Task 2 essay (zero charts)'
    );

    const evalGtT1 = await apiJson('/api/evaluate/writing', {
      method: 'POST',
      token: gtToken,
      body: {
        prompt: gtTest.writingTasks[0].prompt,
        text: gtTask1LetterGood,
        taskNumber: 1,
        courseType: 'ielts_general',
      },
    });
    const evalGtT2 = await apiJson('/api/evaluate/writing', {
      method: 'POST',
      token: gtToken,
      body: {
        prompt: gtTest.writingTasks[1].prompt,
        text: task2EssayGood,
        taskNumber: 2,
        courseType: 'ielts_general',
      },
    });
    const gtCombined = combineWritingEvaluations(evalGtT1.data.report, evalGtT2.data.report, 'ielts_general');

    const gtSubmit = await apiJson('/api/submissions', {
      method: 'POST',
      token: gtToken,
      body: {
        assignmentId: gtAsgId,
        testId: gtTest.id,
        testTitle: gtTest.title,
        courseType: 'ielts_general',
        module: 'writing',
        timeSpentSeconds: 3100,
        writtenText: `=== TASK 1 ===\n${gtTask1LetterGood}\n\n=== TASK 2 ===\n${task2EssayGood}`,
        task1Text: gtTask1LetterGood,
        task2Text: task2EssayGood,
        task1Prompt: gtTest.writingTasks[0].prompt,
        task2Prompt: gtTest.writingTasks[1].prompt,
        task1Band: evalGtT1.data.report.overallBand,
        task2Band: evalGtT2.data.report.overallBand,
        rawBandScore: gtCombined.overallBand,
        overallBand: gtCombined.overallBand,
        aiReport: gtCombined,
      },
    });
    assert(gtSubmit.status === 200 && gtSubmit.data.success, 'GT combined Writing submission saved');

    // 9. Teacher Review Verification
    const teacherReview = await apiJson(`/api/submissions/${savedAcadSub.id}/review`, {
      method: 'PATCH',
      token: teacherToken,
      body: {
        adjustedBand: 7.5,
        feedbackNotes: 'Strong Academic Task 1 overview and well-supported Task 2 body paragraphs.',
      },
    });
    assert(
      teacherReview.status === 200 &&
        teacherReview.data.submission.teacherReviewed === true &&
        teacherReview.data.submission.teacherAdjustedBand === 7.5 &&
        teacherReview.data.submission.task1Text === academicTask1Good &&
        teacherReview.data.submission.task2Text === task2EssayGood,
      'Teacher review updates combined submission while preserving independent Task 1 & Task 2 responses'
    );
  } finally {
    try {
      if (serverProc.pid) {
        process.kill(-serverProc.pid, 'SIGKILL');
      } else {
        serverProc.kill('SIGKILL');
      }
    } catch {
      try {
        serverProc.kill('SIGKILL');
      } catch {
        // Ignore cleanup errors
      }
    }
    await new Promise((r) => setTimeout(r, 150));
    if (fs.existsSync(tempDbPath)) {
      fs.unlinkSync(tempDbPath);
    }
  }

  console.log(`\n========================================`);
  console.log(`WRITING E2E TEST SUMMARY: ${passed} passed, ${failed} failed`);
  console.log(`========================================\n`);

  process.exit(failed > 0 ? 1 : 0);
}

runTests().catch((err) => {
  console.error('Fatal test error:', err);
  process.exit(1);
});

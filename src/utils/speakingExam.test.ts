/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import fs from 'fs';
import path from 'path';
import { spawn, ChildProcess } from 'child_process';
import { SPEAKING_TESTS } from '../data/tests';
import {
  SpeakingResponseItem,
  buildExaminerSpokenPrompt,
  buildSpeakingSteps,
  canAdvanceSpeakingStep,
  consolidateSpeakingSubmissionData,
  formatSpeakingDuration,
  isResponseSaved
} from './speakingSession';
import { performLinguisticSpeakingEvaluation, SPEAKING_PRACTICE_DISCLAIMER } from '../server/linguisticEvaluator';
import { negotiateSupportedAudioMimeType } from '../services/speechService';

let passed = 0;
let failed = 0;

function assert(condition: boolean, label: string, details?: string) {
  if (condition) {
    passed += 1;
    console.log(`PASS: ${label}`);
  } else {
    failed += 1;
    console.error(`FAIL: ${label}${details ? ` — ${details}` : ''}`);
  }
}

async function runTests() {
  console.log('\n--- SUITE 1: SPEAKING BANK & 3-PART STEP BUILDER ---');
  const allSpeakingItems = SPEAKING_TESTS;
  assert(allSpeakingItems.length >= 20, `Speaking catalog populated (${allSpeakingItems.length} tests)`);

  for (const item of allSpeakingItems) {
    const sp = item.speakingData || item.speakingTest;
    assert(Boolean(sp), `${item.id} has speakingData`);
    if (!sp) continue;

    const steps = buildSpeakingSteps(sp);
    const p1 = steps.filter(s => s.part === 1);
    const p2 = steps.filter(s => s.part === 2);
    const p3 = steps.filter(s => s.part === 3);
    assert(p1.length >= 4, `${item.id} builds step-by-step Part 1 questions (${p1.length})`);
    assert(
      p2.length === 1 &&
        (p2[0].bulletPoints?.length || 0) >= 3 &&
        p2[0].prepTimeSeconds === 60 &&
        p2[0].speakTimeSeconds === 120,
      `${item.id} Part 2 cue card enforces 60s prep & 120s speak with bullets`
    );
    assert(p3.length >= 3, `${item.id} builds step-by-step Part 3 discussion questions (${p3.length})`);
  }

  const sampleItem = allSpeakingItems[0];
  const sampleSpeaking = sampleItem.speakingData!;
  const steps = buildSpeakingSteps(sampleSpeaking);
  assert(
    Boolean(steps[0].examinerIntro && steps[0].examinerIntro.includes('Part 1')),
    'First Part 1 step includes examiner greeting & intro'
  );
  const p2Step = steps.find(s => s.part === 2)!;
  const p2Spoken = buildExaminerSpokenPrompt(p2Step, true);
  assert(
    p2Spoken.includes('one minute to prepare') && p2Spoken.includes(p2Step.questionText),
    'Part 2 spoken prompt instructs 1-minute prep and states cue card topic'
  );

  console.log('\n--- SUITE 2: STRICT SAVE GUARD & REAL CONSOLIDATION ---');
  const firstStep = steps[0];
  assert(!canAdvanceSpeakingStep(firstStep, undefined).allowed, 'Guard blocks advancing when idle/unrecorded');
  assert(
    !canAdvanceSpeakingStep(firstStep, {
      stepId: firstStep.id,
      part: 1,
      topic: firstStep.topic,
      questionText: firstStep.questionText,
      status: 'recording',
      durationSeconds: 5,
      transcript: 'partial'
    }).allowed,
    'Guard blocks advancing while recording is still active'
  );
  assert(
    !canAdvanceSpeakingStep(firstStep, {
      stepId: firstStep.id,
      part: 1,
      topic: firstStep.topic,
      questionText: firstStep.questionText,
      status: 'error',
      durationSeconds: 0,
      transcript: '',
      errorMessage: 'Microphone blocked'
    }).allowed,
    'Guard blocks advancing on error state'
  );
  assert(
    !canAdvanceSpeakingStep(firstStep, {
      stepId: firstStep.id,
      part: 1,
      topic: firstStep.topic,
      questionText: firstStep.questionText,
      status: 'saved',
      durationSeconds: 12,
      transcript: 'text without audio artifact'
    }).allowed,
    'Guard blocks advancing if no recorded audio artifact exists'
  );

  const validResponses: Record<string, SpeakingResponseItem> = {};
  const distinctAnswers = [
    'In my opinion, balanced daily routines help students manage complex deadlines effectively while staying calm and focused.',
    'Actually, I enjoy visiting quiet parks in the morning because fresh air clears my mind before classes begin.',
    'For example, my hometown hosts an annual book festival that encourages young readers to explore history and science.',
    'To be honest, I prefer cooking home meals with fresh vegetables since it saves money and supports good health.',
    'Specifically, teamwork teaches people how to listen patiently and solve practical challenges together in the workplace.',
    'Furthermore, public buses reduce urban traffic congestion significantly when cities invest in reliable routes and fair tickets.',
    'On the other hand, remote work offers greater flexibility for families who live far from major office districts.',
    'Consequently, modern technology allows teachers to share interactive lessons with students living in distant rural areas.',
    'Although smartphones improve daily communication, people should set healthy screen limits to protect their sleep quality.',
    'Overall, lifelong learning helps adults adapt smoothly whenever industries introduce new tools and working methods.',
    'Ultimately, governments and local communities must cooperate closely to preserve clean water and green spaces for future generations.'
  ];
  steps.forEach((step, idx) => {
    const dur = step.part === 2 ? 42 : 12 + (idx % 4);
    validResponses[step.id] = {
      stepId: step.id,
      part: step.part,
      topic: step.topic,
      questionText: step.questionText,
      status: 'saved',
      audioUrl: `blob:mock-${step.id}`,
      mimeType: 'audio/webm',
      durationSeconds: dur,
      transcript:
        step.part === 2
          ? 'During my final university semester, I organized an environmental sustainability campaign with classmates. For example, we partnered with local cafes to reduce single-use plastic cups, which ultimately lowered campus waste substantially and taught everyone valuable leadership skills.'
          : distinctAnswers[idx % distinctAnswers.length]
    };
  });

  assert(isResponseSaved(validResponses[firstStep.id]), 'Saved response with real duration + audioUrl passes isResponseSaved');
  assert(canAdvanceSpeakingStep(firstStep, validResponses[firstStep.id]).allowed, 'Guard allows continuing once recorded response is saved');

  const consolidated = consolidateSpeakingSubmissionData(sampleSpeaking, steps, validResponses);
  assert(consolidated.completedStepsCount === steps.length, `All ${steps.length} steps counted as completed`);
  assert(consolidated.missingStepIds.length === 0, 'Zero missing step IDs');
  assert(consolidated.totalSpeakingSeconds > 120, `Consolidates actual duration sum (${consolidated.totalSpeakingSeconds}s, not hardcoded 180s)`);
  assert(
    consolidated.combinedTranscript.includes('[Part 1 Interview]') &&
      consolidated.combinedTranscript.includes('[Part 2 Cue Card]') &&
      consolidated.combinedTranscript.includes('[Part 3 Discussion]'),
    'Consolidated transcript retains Part 1, Part 2, and Part 3 separation'
  );
  assert(formatSpeakingDuration(125) === '02:05', 'Duration formats cleanly as MM:SS');
  assert(typeof negotiateSupportedAudioMimeType === 'function', 'Cross-browser MIME negotiation helper exported cleanly');

  console.log('\n--- SUITE 3: SPEAKING EVALUATION INTEGRITY & DISCLAIMERS ---');
  const zeroEval = performLinguisticSpeakingEvaluation('Prompt', '', 0);
  assert(zeroEval.overallBand === 0.0, 'Zero transcript strictly evaluates to Band 0.0');
  assert(zeroEval.isPracticeEstimate === true, 'Speaking report carries isPracticeEstimate flag');
  assert(zeroEval.disclaimer === SPEAKING_PRACTICE_DISCLAIMER, 'Speaking report carries official practice score disclaimer');

  const shortEval = performLinguisticSpeakingEvaluation('Prompt', 'Yes I like coffee.', 5);
  assert(typeof shortEval.overallBand === 'number' && shortEval.overallBand <= 2.0, `Extremely short fragment capped honestly (got Band ${shortEval.overallBand})`);
  assert(shortEval.grammarFixes.length >= 1, 'Short response receives authentic extension feedback');

  const richEval = performLinguisticSpeakingEvaluation(
    consolidated.combinedPrompt,
    'Um I gonna explain why urban public transit is very good and important for things in daily life. For example, although private cars offer convenience, public buses consequently reduce congestion and transform commuting habits whenever cities invest in infrastructure.',
    22
  );
  assert(
    richEval.overallBand === null &&
      richEval.assessmentIncomplete === true &&
      richEval.isAudioPronunciationAssessed === false,
    'Transcript-only English speech returns overallBand=null and assessmentIncomplete=true'
  );
  assert(
    richEval.criteriaScores.length === 4 && richEval.criteriaScores[3].score === null && /incomplete/i.test(richEval.criteriaScores[3].description),
    'Evaluates all 4 criteria and withholds numeric Pronunciation score without audio'
  );
  assert(richEval.grammarFixes.length >= 1 && !richEval.grammarFixes[0].original.includes('Candidate speech fragment'), 'Detects genuine spoken mistakes without dummy placeholder');
  assert(richEval.vocabularyUpgrades.length >= 1, 'Provides targeted vocabulary upgrades');

  console.log('\n--- SUITE 4: LIVE SERVER SPEAKING E2E (ISOLATED TEMP DB) ---');
  const tempDbPath = `/tmp/browsera_speaking_e2e_${Date.now()}.json`;
  const testPort = 3400 + Math.floor(Math.random() * 400);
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
      NODE_ENV: 'development'
    },
    stdio: ['ignore', 'pipe', 'pipe']
  });

  let serverLogs = '';
  serverProc.stdout?.on('data', d => { serverLogs += d.toString(); });
  serverProc.stderr?.on('data', d => { serverLogs += d.toString(); });

  const waitForServer = async () => {
    for (let i = 0; i < 40; i++) {
      try {
        const res = await fetch(`${baseUrl}/api/health`);
        if (res.ok) return true;
      } catch {
        // Still booting
      }
      await new Promise(r => setTimeout(r, 300));
    }
    return false;
  };

  const apiJson = async (path: string, opts: { method?: string; token?: string; body?: any } = {}) => {
    const headers: Record<string, string> = { 'Content-Type': 'application/json' };
    if (opts.token) headers.Authorization = `Bearer ${opts.token}`;
    const res = await fetch(`${baseUrl}${path}`, {
      method: opts.method || 'GET',
      headers,
      body: opts.body !== undefined ? JSON.stringify(opts.body) : undefined
    });
    const data = await res.json();
    return { status: res.status, data };
  };

  try {
    const ready = await waitForServer();
    assert(ready, `Isolated Express server started cleanly on port ${testPort}`, serverLogs.slice(-300));
    if (!ready) throw new Error('Server boot timeout');

    // 1. Transcription validation (no fake text when payload empty or key absent)
    const emptyStt = await apiJson('/api/stt/transcribe', {
      method: 'POST',
      body: { audioBase64: '', mimeType: 'audio/webm' }
    });
    assert(emptyStt.status === 400 && emptyStt.data.transcribed === false, 'Empty audio transcription payload rejected cleanly with 400');

    const unconfiguredStt = await apiJson('/api/stt/transcribe', {
      method: 'POST',
      body: { audioBase64: Buffer.from('mock-webm-binary-payload-for-test-validation').toString('base64'), mimeType: 'audio/webm;codecs=opus' }
    });
    assert(
      unconfiguredStt.status === 200 && unconfiguredStt.data.transcribed === false && !unconfiguredStt.data.transcript,
      'Without GEMINI_API_KEY, /api/stt/transcribe returns transcribed:false and never invents fake text'
    );

    // 2. Speaking evaluation endpoint (zero + rich)
    const evalZero = await apiJson('/api/evaluate/speaking', {
      method: 'POST',
      body: { prompt: consolidated.combinedPrompt, transcript: '', durationSeconds: 0 }
    });
    assert(evalZero.status === 200 && evalZero.data.report?.overallBand === 0.0, 'Server Speaking evaluation returns Band 0.0 for empty speech');

    const evalRich = await apiJson('/api/evaluate/speaking', {
      method: 'POST',
      body: {
        prompt: consolidated.combinedPrompt,
        transcript: consolidated.combinedTranscript,
        durationSeconds: consolidated.totalSpeakingSeconds
      }
    });
    assert(
      evalRich.status === 200 &&
        evalRich.data.report?.overallBand === null &&
        evalRich.data.report?.assessmentIncomplete === true &&
        evalRich.data.report?.criteriaScores?.[3]?.score === null &&
        evalRich.data.report?.isPracticeEstimate === true &&
        Boolean(evalRich.data.report?.disclaimer),
      'Server Speaking evaluation marks transcript-only multi-part response as assessmentIncomplete (overallBand=null, Pronunciation=null) with disclaimer'
    );

    // 3. Login Admin + Teacher -> Enrol student -> Assign Speaking test
    const adminLogin = await apiJson('/api/auth/login', {
      method: 'POST',
      body: { username: 'admin', password: 'admin123' }
    });
    assert(adminLogin.status === 200 && Boolean(adminLogin.data.token), 'Admin login succeeds');
    const adminToken = adminLogin.data.token as string;

    const teacherLogin = await apiJson('/api/auth/login', {
      method: 'POST',
      body: { username: 'vikram.trainer', password: 'teacher123' }
    });
    assert(teacherLogin.status === 200 && Boolean(teacherLogin.data.token), 'Teacher login succeeds');
    const teacherToken = teacherLogin.data.token as string;

    const enrolRes = await apiJson('/api/students/enrol', {
      method: 'POST',
      token: adminToken,
      body: {
        name: 'Speaking E2E Candidate',
        contact: '9800003333',
        email: 'speaking.e2e@browsera.com',
        course: 'CD-IELTS Academic'
      }
    });
    assert(enrolRes.status === 200 && Boolean(enrolRes.data.generatedCredentials), 'Enrols Speaking test candidate in temp DB');
    const creds = enrolRes.data.generatedCredentials;

    const assignRes = await apiJson('/api/assignments/assign', {
      method: 'POST',
      token: teacherToken,
      body: {
        targetType: 'student',
        testId: sampleItem.id,
        studentId: creds.studentId,
        dueDate: '2026-12-31'
      }
    });
    assert(assignRes.status === 200 && assignRes.data.success, `Assigns Speaking test (${sampleItem.id}) to student`);
    const assignmentId = assignRes.data.assignment.id as string;

    const studentLogin = await apiJson('/api/auth/login', {
      method: 'POST',
      body: { username: creds.username, password: creds.temporaryPassword }
    });
    assert(studentLogin.status === 200 && Boolean(studentLogin.data.token), 'Student login succeeds');
    const studentToken = studentLogin.data.token as string;
    const studentUser = studentLogin.data.user;

    const submitRes = await apiJson('/api/submissions', {
      method: 'POST',
      token: studentToken,
      body: {
        testId: sampleItem.id,
        assignmentId,
        studentId: studentUser.id,
        studentName: studentUser.name,
        candidateNumber: studentUser.candidateNumber || 'CD-2026-9042',
        testTitle: sampleSpeaking.title,
        courseType: 'ielts_academic',
        module: 'speaking',
        submittedAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
        timeSpentSeconds: consolidated.totalSpeakingSeconds,
        part1Transcript: consolidated.part1Transcript,
        part2Transcript: consolidated.part2Transcript,
        part3Transcript: consolidated.part3Transcript,
        speechTranscript: consolidated.combinedTranscript,
        rawBandScore: evalRich.data.report.overallBand,
        overallBand: evalRich.data.report.overallBand,
        aiReport: evalRich.data.report,
        teacherReviewed: false
      }
    });
    const savedSubmissionId = submitRes.data.submission?.id as string;
    assert(
      (submitRes.status === 200 || submitRes.status === 201) && Boolean(savedSubmissionId),
      'Speaking submission saved cleanly via POST /api/submissions'
    );

    const studentList = await apiJson('/api/submissions', { token: studentToken });
    const storedSub = (studentList.data.submissions || []).find((s: any) => s.id === savedSubmissionId);
    assert(
      Boolean(storedSub) &&
        storedSub.timeSpentSeconds === consolidated.totalSpeakingSeconds &&
        Boolean(storedSub.part2Transcript) &&
        storedSub.overallBand === null &&
        storedSub.assessmentIncomplete === true &&
        storedSub.aiReport?.isPracticeEstimate === true,
      'Saved Speaking submission persists Part 1–3 transcripts, real duration, null overallBand, and assessmentIncomplete flag'
    );

    const studentAsgAfter = await apiJson('/api/assignments', { token: studentToken });
    assert(
      (studentAsgAfter.data.assignments || []).some((a: any) => a.id === assignmentId && a.status === 'completed'),
      'Assigned Speaking test marked completed after submission'
    );

    // 4. Teacher reviews Speaking submission
    const reviewRes = await apiJson(`/api/submissions/${savedSubmissionId}/review`, {
      method: 'PATCH',
      token: teacherToken,
      body: { adjustedBand: 7.0, feedbackNotes: 'Strong cue card organization; extend Part 3 comparisons.' }
    });
    assert(
      reviewRes.status === 200 && reviewRes.data.submission?.teacherReviewed === true && reviewRes.data.submission?.overallBand === 7.0,
      'Teacher faculty review & band adjustment persists on Speaking submission'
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
        // Ignore process exit errors
      }
    }
    try {
      if (fs.existsSync(tempDbPath)) fs.unlinkSync(tempDbPath);
    } catch {
      // Ignore cleanup errors
    }
  }

  console.log(`\nSpeaking Exam Verification Complete: ${passed} passed, ${failed} failed`);
  process.exit(failed > 0 ? 1 : 0);
}

runTests().catch(err => {
  console.error('Fatal Speaking E2E test error:', err);
  process.exit(1);
});

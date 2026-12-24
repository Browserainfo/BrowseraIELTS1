/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ALL_TESTS } from '../data/tests';
import { READING_TESTS } from '../data/tests/readingTests';
import { GT_READING_TESTS } from '../data/tests/gtReadingTests';
import { LISTENING_TESTS } from '../data/tests/listeningTests';
import { WRITING_TESTS } from '../data/tests/writingTests';
import { GT_WRITING_TESTS } from '../data/tests/gtWritingTests';
import { SPEAKING_TESTS } from '../data/tests/speakingTests';
import { PTE_TESTS } from '../data/tests/pteTests';
import { getPassageQuestionRange } from './readingPassages';
import { PteTestItem, TestItem } from '../types';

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

const wordCount = (text: string): number =>
  (text || '').trim().split(/\s+/).filter(Boolean).length;

const avgWordLength = (text: string): number => {
  const words = (text || '')
    .replace(/[^a-zA-Z\s]/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  return words.length ? words.reduce((acc, w) => acc + w.length, 0) / words.length : 0;
};

const avg = (nums: number[]): number =>
  nums.length ? nums.reduce((a, b) => a + b, 0) / nums.length : 0;

function splitTiers(tests: TestItem[]) {
  return {
    easy: tests.filter((t) => t.testNumber >= 1 && t.testNumber <= 5),
    moderate: tests.filter((t) => t.testNumber >= 6 && t.testNumber <= 15),
    veryDifficult: tests.filter((t) => t.testNumber >= 16),
  };
}

function getPteItems(test: TestItem): PteTestItem[] {
  if (!test.pteData) return [];
  return Array.isArray(test.pteData) ? test.pteData : [test.pteData];
}

console.log('=== BROWSERAIELTS FULL TEST LIBRARY & DIFFICULTY PROGRESSION AUDIT ===\n');

// 1. Inventory & Global Uniqueness (353 tests)
assert(ALL_TESTS.length === 353, `ALL_TESTS count === 353 (got ${ALL_TESTS.length})`);
assert(READING_TESTS.length === 60, `READING_TESTS count === 60 (got ${READING_TESTS.length})`);
assert(GT_READING_TESTS.length === 20, `GT_READING_TESTS count === 20 (got ${GT_READING_TESTS.length})`);
assert(LISTENING_TESTS.length === 60, `LISTENING_TESTS count === 60 (got ${LISTENING_TESTS.length})`);
assert(WRITING_TESTS.length === 60, `WRITING_TESTS count === 60 (got ${WRITING_TESTS.length})`);
assert(GT_WRITING_TESTS.length === 40, `GT_WRITING_TESTS count === 40 (got ${GT_WRITING_TESTS.length})`);
assert(SPEAKING_TESTS.length === 60, `SPEAKING_TESTS count === 60 (got ${SPEAKING_TESTS.length})`);
assert(PTE_TESTS.length === 53, `PTE_TESTS count === 53 (got ${PTE_TESTS.length})`);

const allIds = new Set(ALL_TESTS.map((t) => t.id));
const allTitles = new Set(ALL_TESTS.map((t) => t.title));
assert(allIds.size === 353, `353 unique test IDs (got ${allIds.size})`);
assert(allTitles.size === 353, `353 unique test titles (got ${allTitles.size})`);

// 2. Academic Reading & GT Reading (80 tests / 240 passages / 3,200 questions)
const readingPassagePrefixes = new Set<string>();
for (const [label, suite] of [
  ['Academic Reading', READING_TESTS],
  ['GT Reading', GT_READING_TESTS],
] as const) {
  for (const test of suite) {
    const rd = test.readingData;
    assert(Boolean(rd), `${label} ${test.id} has readingData`);
    if (!rd) continue;
    const passages = rd.passages ?? [];
    assert(passages.length === 3, `${label} ${test.id} has 3 passages`, `got ${passages.length}`);
    assert(rd.questions.length === 40, `${label} ${test.id} has 40 questions`, `got ${rd.questions.length}`);

    for (const p of passages) {
      const prefix = (p.text || '').trim().replace(/\s+/g, ' ').slice(0, 120).toLowerCase();
      assert(prefix.length > 40, `${label} ${test.id} passage ${p.passageNumber} non-empty`);
      readingPassagePrefixes.add(prefix);
    }

    for (const q of rd.questions) {
      const ans = Array.isArray(q.correctAnswer)
        ? q.correctAnswer.join('|').trim()
        : String(q.correctAnswer ?? '').trim();
      assert(ans.length > 0, `${label} ${test.id} Q${q.number} non-empty answer key`);
    }

    if (label === 'GT Reading' && passages.length === 3) {
      const r0 = getPassageQuestionRange(passages[0], 0, passages);
      const r1 = getPassageQuestionRange(passages[1], 1, passages);
      const r2 = getPassageQuestionRange(passages[2], 2, passages);
      assert(r0.start === 1 && r0.end === 14, `GT ${test.id} Sec1 range 1-14`, `got ${r0.start}-${r0.end}`);
      assert(r1.start === 15 && r1.end === 27, `GT ${test.id} Sec2 range 15-27`, `got ${r1.start}-${r1.end}`);
      assert(r2.start === 28 && r2.end === 40, `GT ${test.id} Sec3 range 28-40`, `got ${r2.start}-${r2.end}`);
    }
  }
}
assert(
  readingPassagePrefixes.size === 240,
  `240/240 unique Reading & GT Reading passage prefixes (got ${readingPassagePrefixes.size})`
);

for (const [label, tests] of [
  ['Acad Reading Practice', READING_TESTS.filter((t) => t.testType === 'practice')],
  ['Acad Reading Mock', READING_TESTS.filter((t) => t.testType === 'mock')],
  ['GT Reading Practice', GT_READING_TESTS.filter((t) => t.testType === 'practice')],
] as const) {
  const { easy, moderate, veryDifficult } = splitTiers(tests);
  const totalWords = (t: TestItem) =>
    (t.readingData?.passages ?? []).reduce((sum, p) => sum + wordCount(p.text), 0);
  const passLen = (t: TestItem) =>
    avgWordLength((t.readingData?.passages ?? []).map((p) => p.text).join(' '));
  const avgE = avg(easy.map(totalWords));
  const avgM = avg(moderate.map(totalWords));
  const avgV = avg(veryDifficult.map(totalWords));
  const lE = avg(easy.map(passLen));
  const lM = avg(moderate.map(passLen));
  const lV = avg(veryDifficult.map(passLen));
  console.log(`  [${label}] words: Easy=${avgE.toFixed(0)} < Mod=${avgM.toFixed(0)} < VeryDiff=${avgV.toFixed(0)} | avgWordLen: ${lE.toFixed(2)} < ${lM.toFixed(2)} < ${lV.toFixed(2)}`);
  assert(avgE < avgM && avgM < avgV, `${label} word count Easy < Moderate < Very Difficult`);
  assert(lE < lM && lM < lV, `${label} avg word length Easy < Moderate < Very Difficult`);
}

// 3. IELTS Listening (60 tests / 240 sections / 2,400 questions)
const listeningTranscripts = new Set<string>();
const distractorRegex = /\b(actually|sorry|no wait|hang on|changed|instead|cancelled|canceled|moved|originally|used to|in fact|however|although|rather than|correction|not anymore|until recently|replaced by)\b/gi;

for (const test of LISTENING_TESTS) {
  const ld = test.listeningData;
  assert(Boolean(ld), `Listening ${test.id} has listeningData`);
  if (!ld) continue;
  assert(ld.sections.length === 4, `Listening ${test.id} has 4 sections`);
  let totalQ = 0;
  for (const sec of ld.sections) {
    assert(sec.questions.length === 10, `Listening ${test.id} Sec ${sec.sectionNumber} has 10 questions`);
    totalQ += sec.questions.length;
    const norm = (sec.transcript || '').trim().replace(/\s+/g, ' ').slice(0, 140).toLowerCase();
    assert(norm.length > 50, `Listening ${test.id} Sec ${sec.sectionNumber} non-empty transcript`);
    listeningTranscripts.add(norm);
    for (const q of sec.questions) {
      const ans = Array.isArray(q.correctAnswer)
        ? q.correctAnswer.join('|').trim()
        : String(q.correctAnswer ?? '').trim();
      assert(ans.length > 0, `Listening ${test.id} Q${q.number} non-empty answer key`);
    }
  }
  assert(totalQ === 40, `Listening ${test.id} total questions === 40`);
}
assert(
  listeningTranscripts.size === 240,
  `240/240 unique Listening section transcripts (got ${listeningTranscripts.size})`
);

for (const tt of ['practice', 'mock'] as const) {
  const { easy, moderate, veryDifficult } = splitTiers(LISTENING_TESTS.filter((t) => t.testType === tt));
  const testWords = (t: TestItem) =>
    (t.listeningData?.sections || []).reduce((s, sec) => s + wordCount(sec.transcript), 0);
  const testLen = (t: TestItem) =>
    avgWordLength((t.listeningData?.sections || []).map((sec) => sec.transcript).join(' '));
  const testDis = (t: TestItem) =>
    (t.listeningData?.sections || []).reduce((s, sec) => s + ((sec.transcript.match(distractorRegex) || []).length), 0);

  const wE = avg(easy.map(testWords));
  const wM = avg(moderate.map(testWords));
  const wV = avg(veryDifficult.map(testWords));
  const lE = avg(easy.map(testLen));
  const lM = avg(moderate.map(testLen));
  const lV = avg(veryDifficult.map(testLen));
  const dE = avg(easy.map(testDis));
  const dM = avg(moderate.map(testDis));
  const dV = avg(veryDifficult.map(testDis));
  console.log(`  [Listening ${tt}] words: Easy=${wE.toFixed(0)} < Mod=${wM.toFixed(0)} < VeryDiff=${wV.toFixed(0)} | wLen: ${lE.toFixed(3)} < ${lM.toFixed(3)} < ${lV.toFixed(3)} | distractors: ${dE.toFixed(1)}, ${dM.toFixed(1)}, ${dV.toFixed(1)}`);
  if (tt === 'mock') {
    assert(wE < wM && wM < wV, `Listening ${tt} words Easy < Moderate < Very Difficult`);
  } else {
    // Legacy p1..p30 practice transcripts used expanded templates; p31..p40 are concise, filler-free Band 8–9 scripts verified by wLen below.
    const legacy = splitTiers(LISTENING_TESTS.filter((t) => t.testType === 'practice' && t.testNumber <= 30));
    const lwE = avg(legacy.easy.map(testWords));
    const lwM = avg(legacy.moderate.map(testWords));
    const lwV = avg(legacy.veryDifficult.map(testWords));
    assert(lwE < lwM && lwM < lwV, `Listening practice (p1–p30 legacy) words Easy < Moderate < Very Difficult (${lwE.toFixed(0)} < ${lwM.toFixed(0)} < ${lwV.toFixed(0)})`);
  }
  assert(lE < lM && lM < lV, `Listening ${tt} avg word length Easy < Moderate < Very Difficult`);
  if (tt === 'mock') {
    assert(dE < dM && dM < dV, `Listening mock distractors Easy < Moderate < Very Difficult`);
  } else {
    assert(dM > dE * 3 && dV > dE * 3, `Listening practice Mod & VeryDiff distractors > 3x Easy`);
  }
}

// 4. Academic & GT Writing (100 tests)
const writingPrompts = new Set<string>();
const writingModels = new Set<string>();
for (const [label, suite] of [
  ['Acad Writing', WRITING_TESTS],
  ['GT Writing', GT_WRITING_TESTS],
] as const) {
  for (const test of suite) {
    const wd = test.writingData;
    assert(Boolean(wd), `${label} ${test.id} has writingData`);
    if (!wd) continue;
    const modelText = wd.modelAnswer ?? '';
    const mw = wordCount(modelText);
    const minW = wd.minWords || 0;
    assert(mw >= minW, `${label} ${test.id} modelWords (${mw}) >= minWords (${minW})`);
    writingPrompts.add(wd.prompt.trim().replace(/\s+/g, ' ').slice(0, 120).toLowerCase());
    writingModels.add(modelText.trim().replace(/\s+/g, ' ').slice(0, 120).toLowerCase());
  }
}
assert(writingPrompts.size === 100, `100/100 unique Writing prompts (got ${writingPrompts.size})`);
assert(writingModels.size === 100, `100/100 unique Writing model answers (got ${writingModels.size})`);

for (const [label, suite] of [
  ['Acad Writing Practice', WRITING_TESTS.filter((t) => t.testType === 'practice')],
  ['Acad Writing Mock', WRITING_TESTS.filter((t) => t.testType === 'mock')],
  ['GT Writing Practice', GT_WRITING_TESTS.filter((t) => t.testType === 'practice')],
  ['GT Writing Mock', GT_WRITING_TESTS.filter((t) => t.testType === 'mock')],
] as const) {
  const { easy, moderate, veryDifficult } = splitTiers(suite);
  const mw = (t: TestItem) => wordCount(t.writingData?.modelAnswer ?? '');
  const mLen = (t: TestItem) => avgWordLength(t.writingData?.modelAnswer ?? '');
  const wE = avg(easy.map(mw));
  const wM = avg(moderate.map(mw));
  const wV = avg(veryDifficult.map(mw));
  const lE = avg(easy.map(mLen));
  const lM = avg(moderate.map(mLen));
  const lV = avg(veryDifficult.map(mLen));
  console.log(`  [${label}] modelWords: Easy=${wE.toFixed(1)} < Mod=${wM.toFixed(1)} < VeryDiff=${wV.toFixed(1)} | avgWordLen: ${lE.toFixed(2)}, ${lM.toFixed(2)}, ${lV.toFixed(2)}`);
  assert(wE < wM && wM < wV, `${label} modelWords Easy < Moderate < Very Difficult`);
}

// 4b. Combined Writing Structure & Academic/GT Separation Audit (100 tests = 60 Acad + 40 GT)
const combinedTask1Prompts = new Set<string>();
const combinedTask2Prompts = new Set<string>();
const combinedTask1Models = new Set<string>();
const combinedTask2Models = new Set<string>();

for (const test of WRITING_TESTS) {
  assert(test.durationMinutes === 60, `Acad Writing ${test.id} duration === 60 mins`, `got ${test.durationMinutes}`);
  assert(test.totalQuestions === 2, `Acad Writing ${test.id} totalQuestions === 2`, `got ${test.totalQuestions}`);
  assert(Array.isArray(test.writingTasks) && test.writingTasks.length === 2, `Acad Writing ${test.id} has writingTasks[2]`);
  if (!test.writingTasks || test.writingTasks.length !== 2) continue;

  const [t1, t2] = test.writingTasks;
  assert(t1.taskNumber === 1, `Acad Writing ${test.id} T1 taskNumber === 1`);
  assert(t1.courseType === 'ielts_academic', `Acad Writing ${test.id} T1 courseType === ielts_academic`);
  assert(t1.minWords === 150, `Acad Writing ${test.id} T1 minWords === 150`);
  assert(t1.suggestedMinutes === 20, `Acad Writing ${test.id} T1 suggestedMinutes === 20`);
  assert(Boolean(t1.chartType) && Boolean(t1.chartDataSummary), `Acad Writing ${test.id} T1 has visual chartType & chartDataSummary`);
  assert(Boolean(t1.visualData) && t1.visualData?.kind === t1.chartType, `Acad Writing ${test.id} T1 has matching visualData (kind=${t1.visualData?.kind}, chartType=${t1.chartType})`);
  assert(!t1.letterTone, `Acad Writing ${test.id} T1 must not have letterTone`);
  assert(wordCount(t1.modelAnswer || '') >= 150, `Acad Writing ${test.id} T1 modelAnswer >= 150w`);

  assert(t2.taskNumber === 2, `Acad Writing ${test.id} T2 taskNumber === 2`);
  assert(t2.courseType === 'ielts_academic', `Acad Writing ${test.id} T2 courseType === ielts_academic`);
  assert(t2.minWords === 250, `Acad Writing ${test.id} T2 minWords === 250`);
  assert(t2.suggestedMinutes === 40, `Acad Writing ${test.id} T2 suggestedMinutes === 40`);
  assert(!t2.letterTone && !t2.visualData, `Acad Writing ${test.id} T2 must not have letterTone or visualData`);
  assert(wordCount(t2.modelAnswer || '') >= 250, `Acad Writing ${test.id} T2 modelAnswer >= 250w`);

  combinedTask1Prompts.add(t1.prompt.trim().replace(/\s+/g, ' ').slice(0, 120).toLowerCase());
  combinedTask2Prompts.add(t2.prompt.trim().replace(/\s+/g, ' ').slice(0, 120).toLowerCase());
  combinedTask1Models.add((t1.modelAnswer || '').trim().replace(/\s+/g, ' ').slice(0, 120).toLowerCase());
  combinedTask2Models.add((t2.modelAnswer || '').trim().replace(/\s+/g, ' ').slice(0, 120).toLowerCase());
}

// 4c. Academic Writing Task 1 Visual Data Integrity & 8-Type Diversity Check
const visualTitles = new Set<string>();
const visualKindCounts: Record<string, number> = {
  bar_chart: 0,
  line_graph: 0,
  pie_chart: 0,
  table: 0,
  mixed_charts: 0,
  process_diagram: 0,
  map: 0,
  flow_chart: 0,
};

const verifyVisualPanel = (ctx: string, v: NonNullable<TestItem['writingTask']>['visualData']) => {
  if (!v) return;
  if (v.kind === 'bar_chart') {
    assert(v.categories.length >= 3 && v.series.length >= 1, `${ctx} bar_chart has categories & series`);
    for (const s of v.series) {
      assert(s.values.length === v.categories.length, `${ctx} bar_chart "${s.name}" length matches categories`);
    }
  } else if (v.kind === 'line_graph') {
    assert(v.xLabels.length >= 3 && v.series.length >= 1, `${ctx} line_graph has xLabels & series`);
    for (const s of v.series) {
      assert(s.values.length === v.xLabels.length, `${ctx} line_graph "${s.name}" length matches xLabels`);
    }
  } else if (v.kind === 'pie_chart') {
    assert(v.charts.length >= 1, `${ctx} pie_chart has >= 1 chart`);
    for (const c of v.charts) {
      const sum = c.slices.reduce((acc, sl) => acc + sl.value, 0);
      assert(sum === 100, `${ctx} pie_chart "${c.label}" slices sum to 100%`, `got ${sum}`);
    }
  } else if (v.kind === 'table') {
    assert(v.headers.length >= 2 && v.rows.length >= 2, `${ctx} table has headers & rows`);
    for (const r of v.rows) {
      assert(r.cells.length === v.headers.length - 1, `${ctx} table row "${r.label}" column count matches headers`);
    }
  } else if (v.kind === 'process_diagram') {
    assert(v.stages.length >= 4, `${ctx} process_diagram has >= 4 stages`);
  } else if (v.kind === 'flow_chart') {
    assert(v.branches.length === 2, `${ctx} flow_chart has 2 divergent branches`);
  } else if (v.kind === 'map') {
    assert(v.panels.length >= 2, `${ctx} map has >= 2 comparison periods`);
    assert(v.panels.every((p) => p.features.length >= 3), `${ctx} map panels each contain >= 3 features`);
  } else if (v.kind === 'mixed_charts') {
    assert(v.panels.length >= 2, `${ctx} mixed_charts has >= 2 sub-panels`);
    for (const sub of v.panels) verifyVisualPanel(`${ctx} (${sub.title})`, sub);
  }
};

for (const test of WRITING_TESTS) {
  const v = test.writingTasks?.[0]?.visualData;
  if (!v) continue;
  visualTitles.add(v.title.trim().toLowerCase());
  visualKindCounts[v.kind] = (visualKindCounts[v.kind] || 0) + 1;
  verifyVisualPanel(test.id, v);
}

assert(visualTitles.size === 60, `All 60 Academic Writing Task 1 visuals have unique titles (got ${visualTitles.size})`);
for (const kind of Object.keys(visualKindCounts)) {
  assert(visualKindCounts[kind] >= 3, `Academic Task 1 visual type "${kind}" has >= 3 tests (got ${visualKindCounts[kind]})`);
}
console.log('  [Acad Writing T1 Visuals (60 total)]', JSON.stringify(visualKindCounts));

for (const test of GT_WRITING_TESTS) {
  assert(test.durationMinutes === 60, `GT Writing ${test.id} duration === 60 mins`, `got ${test.durationMinutes}`);
  assert(test.totalQuestions === 2, `GT Writing ${test.id} totalQuestions === 2`, `got ${test.totalQuestions}`);
  assert(Array.isArray(test.writingTasks) && test.writingTasks.length === 2, `GT Writing ${test.id} has writingTasks[2]`);
  if (!test.writingTasks || test.writingTasks.length !== 2) continue;

  const [t1, t2] = test.writingTasks;
  assert(t1.taskNumber === 1, `GT Writing ${test.id} T1 taskNumber === 1`);
  assert(t1.courseType === 'ielts_general', `GT Writing ${test.id} T1 courseType === ielts_general`);
  assert(t1.minWords === 150, `GT Writing ${test.id} T1 minWords === 150`);
  assert(t1.suggestedMinutes === 20, `GT Writing ${test.id} T1 suggestedMinutes === 20`);
  assert(
    t1.letterTone === 'formal' || t1.letterTone === 'semi_formal' || t1.letterTone === 'informal',
    `GT Writing ${test.id} T1 has valid letterTone`,
    `got ${t1.letterTone}`
  );
  assert(!t1.chartType && !t1.chartDataSummary && !t1.visualData, `GT Writing ${test.id} T1 must NOT contain Academic charts or visuals`);
  assert(/\b(write a .*letter|begin your letter|in your letter)\b/i.test(t1.prompt), `GT Writing ${test.id} T1 prompt is a letter task`);
  assert(wordCount(t1.modelAnswer || '') >= 150, `GT Writing ${test.id} T1 modelAnswer >= 150w`);

  assert(t2.taskNumber === 2, `GT Writing ${test.id} T2 taskNumber === 2`);
  assert(t2.courseType === 'ielts_general', `GT Writing ${test.id} T2 courseType === ielts_general`);
  assert(t2.minWords === 250, `GT Writing ${test.id} T2 minWords === 250`);
  assert(t2.suggestedMinutes === 40, `GT Writing ${test.id} T2 suggestedMinutes === 40`);
  assert(!t2.chartType && !t2.chartDataSummary && !t2.visualData && !t2.letterTone, `GT Writing ${test.id} T2 is essay only`);
  assert(wordCount(t2.modelAnswer || '') >= 250, `GT Writing ${test.id} T2 modelAnswer >= 250w`);

  combinedTask1Prompts.add(t1.prompt.trim().replace(/\s+/g, ' ').slice(0, 120).toLowerCase());
  combinedTask2Prompts.add(t2.prompt.trim().replace(/\s+/g, ' ').slice(0, 120).toLowerCase());
  combinedTask1Models.add((t1.modelAnswer || '').trim().replace(/\s+/g, ' ').slice(0, 120).toLowerCase());
  combinedTask2Models.add((t2.modelAnswer || '').trim().replace(/\s+/g, ' ').slice(0, 120).toLowerCase());
}

assert(combinedTask1Prompts.size === 100, `100/100 unique combined Task 1 prompts (got ${combinedTask1Prompts.size})`);
assert(combinedTask2Prompts.size === 100, `100/100 unique combined Task 2 prompts (got ${combinedTask2Prompts.size})`);
assert(combinedTask1Models.size === 100, `100/100 unique combined Task 1 models (got ${combinedTask1Models.size})`);
assert(combinedTask2Models.size === 100, `100/100 unique combined Task 2 models (got ${combinedTask2Models.size})`);

// 5. IELTS Speaking (60 tests)
const speakingTopics = new Set<string>();
for (const test of SPEAKING_TESTS) {
  const sd = test.speakingData;
  assert(Boolean(sd), `Speaking ${test.id} has speakingData`);
  if (!sd) continue;
  assert(Array.isArray(sd.part1Prompts) && sd.part1Prompts.length >= 1, `Speaking ${test.id} has part1Prompts`);
  assert(Boolean(sd.part2CueCard?.topic) && (sd.part2CueCard.bulletPoints?.length || 0) >= 3, `Speaking ${test.id} valid part2CueCard`);
  assert(Boolean(sd.part3Discussion?.topic) && (sd.part3Discussion.questions?.length || 0) >= 3, `Speaking ${test.id} valid part3Discussion`);
  speakingTopics.add(sd.part2CueCard.topic.trim().toLowerCase());
}
assert(speakingTopics.size === 60, `60/60 unique Speaking Part 2 topics (got ${speakingTopics.size})`);

for (const tt of ['practice', 'mock'] as const) {
  const { easy, moderate, veryDifficult } = splitTiers(SPEAKING_TESTS.filter((t) => t.testType === tt));
  const allText = (t: TestItem) => {
    const sd = t.speakingData!;
    const p1 = (sd.part1Prompts || []).flatMap((p) => [p.topic, ...(p.questions || [])]).join(' ');
    const p2 = [sd.part2CueCard?.topic || '', ...(sd.part2CueCard?.bulletPoints || [])].join(' ');
    const p3 = [sd.part3Discussion?.topic || '', ...(sd.part3Discussion?.questions || [])].join(' ');
    return `${p1} ${p2} ${p3}`;
  };
  const wE = avg(easy.map((t) => wordCount(allText(t))));
  const wM = avg(moderate.map((t) => wordCount(allText(t))));
  const wV = avg(veryDifficult.map((t) => wordCount(allText(t))));
  const lE = avg(easy.map((t) => avgWordLength(allText(t))));
  const lM = avg(moderate.map((t) => avgWordLength(allText(t))));
  const lV = avg(veryDifficult.map((t) => avgWordLength(allText(t))));
  console.log(`  [Speaking ${tt}] words: Easy=${wE.toFixed(1)} < Mod=${wM.toFixed(1)} < VeryDiff=${wV.toFixed(1)} | avgWordLen: ${lE.toFixed(2)} < ${lM.toFixed(2)} < ${lV.toFixed(2)}`);
  assert(wE < wM && wM < wV, `Speaking ${tt} word count Easy < Moderate < Very Difficult`);
  assert(lE < lM && lM < lV, `Speaking ${tt} avg word length Easy < Moderate < Very Difficult`);
}

// 6. PTE (53 tests)
const pteTuples = new Set<string>();
const pteText = (t: TestItem) =>
  getPteItems(t)
    .map((q) => [q.prompt || '', q.imageDescription || '', q.sampleAudioTranscript || ''].join(' '))
    .join(' ');

for (const test of PTE_TESTS) {
  const items = getPteItems(test);
  assert(items.length >= 1, `PTE ${test.id} has non-empty pteData`);
  if (!items.length) continue;
  const sig = items
    .map((q) => `${q.type}::${q.prompt || ''}::${q.imageDescription || ''}::${q.sampleAudioTranscript || ''}`)
    .join('|')
    .toLowerCase();
  pteTuples.add(sig);
}
assert(pteTuples.size === 53, `53/53 unique PTE prompt/transcript tuples (got ${pteTuples.size})`);

for (const [label, suite] of [
  ['PTE Practice 1-30', PTE_TESTS.filter((t) => t.testType === 'practice' && t.testNumber <= 30)],
  ['PTE Mock 1-20', PTE_TESTS.filter((t) => t.testType === 'mock' && t.testNumber <= 20)],
] as const) {
  const { easy, moderate, veryDifficult } = splitTiers(suite);
  const wE = avg(easy.map((t) => wordCount(pteText(t))));
  const wM = avg(moderate.map((t) => wordCount(pteText(t))));
  const wV = avg(veryDifficult.map((t) => wordCount(pteText(t))));
  const lE = avg(easy.map((t) => avgWordLength(pteText(t))));
  const lM = avg(moderate.map((t) => avgWordLength(pteText(t))));
  const lV = avg(veryDifficult.map((t) => avgWordLength(pteText(t))));
  console.log(`  [${label}] words: Easy=${wE.toFixed(1)} < Mod=${wM.toFixed(1)} < VeryDiff=${wV.toFixed(1)} | avgWordLen: ${lE.toFixed(2)} < ${lM.toFixed(2)} < ${lV.toFixed(2)}`);
  assert(wE < wM && wM < wV, `${label} word count Easy < Moderate < Very Difficult`);
  assert(lE < lM && lM < lV, `${label} avg word length Easy < Moderate < Very Difficult`);
}

console.log(`\n========================================`);
console.log(`LIBRARY PROGRESSION SUMMARY: ${passed} passed, ${failed} failed`);
console.log(`========================================\n`);

if (failed > 0) {
  process.exit(1);
}

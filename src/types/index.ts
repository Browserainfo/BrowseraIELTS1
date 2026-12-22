/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type UserRole = 'admin' | 'teacher' | 'student';

export type CourseType = 
  | 'ielts_academic'
  | 'ielts_general'
  | 'pte_academic'
  | 'spoken_english'
  | 'computer_courses';

export type ExamModule = 'listening' | 'reading' | 'writing' | 'speaking';
export type MockModuleKey = 'reading' | 'listening' | 'writing' | 'speaking';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatarUrl?: string;
  phone?: string;
  // Student specific
  candidateNumber?: string;
  enrolledCourses?: CourseType[];
  batchName?: string;
  targetBand?: number;
  currentBand?: number;
  targetExamDate?: string;
  assignedTeacherId?: string;
  // Teacher specific
  specialization?: string[];
  assignedBatches?: string[];
  rating?: number;
  // Admin specific
  adminLevel?: 'super_admin' | 'center_manager';
}

export interface QuestionItem {
  id: string;
  number: number;
  type:
    | 'multiple_choice'
    | 'true_false_not_given'
    | 'yes_no_not_given'
    | 'matching_headings'
    | 'matching_information'
    | 'fill_blank'
    | 'summary_completion'
    | 'short_answer';
  questionText: string;
  options?: string[];
  correctAnswer: string | string[];
  explanation: string;
  userAnswer?: string;
  isFlagged?: boolean;
}

export interface ReadingPassage {
  passageNumber: 1 | 2 | 3;
  title: string;
  subtitle?: string;
  text: string;
  questions: QuestionItem[];
}

export interface ReadingTest {
  id: string;
  title: string;
  courseType: 'ielts_academic' | 'ielts_general';
  passageTitle: string;
  passageSubtitle?: string;
  passageText: string;
  passages?: ReadingPassage[];
  durationMinutes: number;
  questions: QuestionItem[];
}

export interface ListeningSection {
  sectionNumber: number;
  title: string;
  audioScenario: string;
  audioDurationSeconds: number;
  transcript: string;
  questions: QuestionItem[];
}

export interface ListeningTest {
  id: string;
  title: string;
  courseType: 'ielts_academic' | 'ielts_general';
  durationMinutes: number;
  audioSimulatedUrl?: string;
  sections: ListeningSection[];
}

export type WritingChartType =
  | 'bar_chart'
  | 'line_graph'
  | 'pie_chart'
  | 'table'
  | 'mixed_charts'
  | 'process_diagram'
  | 'map'
  | 'flow_chart';

export interface WritingBarChartVisual {
  kind: 'bar_chart';
  title: string;
  subtitle?: string;
  unit: string;
  orientation?: 'vertical' | 'horizontal';
  stacked?: boolean;
  categories: string[];
  series: { name: string; color?: string; values: number[] }[];
  yMax?: number;
  footnote?: string;
}

export interface WritingLineGraphVisual {
  kind: 'line_graph';
  title: string;
  subtitle?: string;
  unit: string;
  xLabels: string[];
  series: { name: string; color?: string; values: number[]; dashed?: boolean }[];
  yMin?: number;
  yMax?: number;
  footnote?: string;
}

export interface WritingPieChartVisual {
  kind: 'pie_chart';
  title: string;
  subtitle?: string;
  unit?: string;
  charts: {
    label: string;
    totalNote?: string;
    slices: { label: string; value: number; color?: string }[];
  }[];
  footnote?: string;
}

export interface WritingTableVisual {
  kind: 'table';
  title: string;
  subtitle?: string;
  headers: string[];
  rows: { label: string; cells: string[] }[];
  footnote?: string;
}

export interface WritingMixedChartsVisual {
  kind: 'mixed_charts';
  title: string;
  subtitle?: string;
  panels: Array<
    | WritingBarChartVisual
    | WritingLineGraphVisual
    | WritingPieChartVisual
    | WritingTableVisual
  >;
  footnote?: string;
}

export interface WritingProcessDiagramVisual {
  kind: 'process_diagram';
  title: string;
  subtitle?: string;
  mode: 'linear' | 'cyclic';
  stages: {
    stepNumber: number;
    title: string;
    detail: string;
    tag?: string;
  }[];
  sideLoop?: {
    title: string;
    detail: string;
    connectsFromStep: number;
    connectsToStep?: number;
  };
  footnote?: string;
}

export interface WritingFlowChartVisual {
  kind: 'flow_chart';
  title: string;
  subtitle?: string;
  entryNode: { title: string; detail: string };
  decisionNode: { title: string; criteria: string };
  branches: {
    label: string;
    steps: { title: string; detail: string }[];
    outcome: string;
  }[];
  convergenceSteps?: { title: string; detail: string }[];
  finalOutcome?: { title: string; detail: string };
  footnote?: string;
}

export type MapZonePosition =
  | 'north'
  | 'northwest'
  | 'northeast'
  | 'west'
  | 'center'
  | 'east'
  | 'southwest'
  | 'south'
  | 'southeast';

export interface WritingMapFeature {
  label: string;
  zone: MapZonePosition;
  status: 'existing' | 'new' | 'removed' | 'expanded' | 'natural';
  note?: string;
}

export interface WritingMapVisual {
  kind: 'map';
  title: string;
  subtitle?: string;
  settingLabel: string;
  panels: {
    periodLabel: string;
    waterEdge?: 'north' | 'east' | 'south' | 'west' | 'perimeter' | 'canal' | 'river' | 'none';
    roadLayout?: 'cross' | 'loop' | 'coastal' | 'campus' | 'grid' | 'none';
    features: WritingMapFeature[];
  }[];
  footnote?: string;
}

export type WritingVisualData =
  | WritingBarChartVisual
  | WritingLineGraphVisual
  | WritingPieChartVisual
  | WritingTableVisual
  | WritingMixedChartsVisual
  | WritingProcessDiagramVisual
  | WritingFlowChartVisual
  | WritingMapVisual;

export interface WritingTask {
  id: string;
  taskNumber: 1 | 2;
  title: string;
  courseType: 'ielts_academic' | 'ielts_general';
  prompt: string;
  chartType?: WritingChartType;
  chartDataSummary?: string;
  visualData?: WritingVisualData;
  letterTone?: 'formal' | 'semi_formal' | 'informal';
  minWords: number;
  suggestedMinutes: number;
  modelAnswer?: string;
}

export interface SpeakingTest {
  id: string;
  title: string;
  part1Prompts: { topic: string; questions: string[] }[];
  part2CueCard: {
    topic: string;
    bulletPoints: string[];
    prepTimeSeconds: number;
    speakTimeSeconds: number;
  };
  part3Discussion: {
    topic: string;
    questions: string[];
  };
}

export type PteItemType = 
  | 'read_aloud' 
  | 'repeat_sentence' 
  | 'describe_image' 
  | 'summarize_written_text' 
  | 'write_essay'
  | 'summarize_spoken_text'
  | 'write_from_dictation'
  | 'highlight_correct_summary'
  | 'listening_multiple_choice';

export interface PteTestItem {
  id: string;
  type: PteItemType;
  title: string;
  prompt: string;
  imageDescription?: string;
  prepTimeSeconds: number;
  responseTimeSeconds: number;
  sampleAudioTranscript?: string;
  audioSimulatedUrl?: string;
  options?: string[];
  correctAnswer?: string;
  scoringGuide: string;
}

export interface ComputerCourseModule {
  id: string;
  courseCode: 'DCA' | 'PGDCA' | 'MS_OFFICE' | 'WEB_BASICS' | 'TYPING_PRO';
  title: string;
  durationWeeks: number;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  syllabus: { topic: string; hours: number; completed: boolean }[];
  practicalTestTitle: string;
  practicalTaskDescription: string;
}

export interface SpokenTopicLesson {
  id: string;
  category: 'Daily Conversation' | 'Job Interview' | 'Travel & Airport' | 'Presentation Skills';
  title: string;
  dialogue: { speaker: string; text: string; phoneticTips?: string }[];
  keyVocab: { word: string; meaning: string; pronunciation: string; example: string }[];
  drillPrompt: string;
}

export interface DailyAssignment {
  id: string;
  title: string;
  courseType: CourseType;
  module: ExamModule | 'computer_practical' | 'spoken_drill';
  assignedByTeacherId: string;
  teacherName: string;
  batchName: string;
  assignedDate: string;
  dueDate: string;
  durationMinutes: number;
  testReferenceId: string;
  status: 'pending' | 'submitted' | 'reviewed';
}

export interface MockTestSchedule {
  id: string;
  title: string;
  testType: 'CD_IELTS_FULL' | 'PTE_ACADEMIC_FULL' | 'IELTS_ACADEMIC_MOCK';
  date: string;
  startTime: string;
  hallName: string;
  totalSeats: number;
  bookedSeats: number;
  status: 'upcoming' | 'ongoing' | 'completed';
}

export interface AiEvaluationReport {
  isLiveAIEvaluation: boolean;
  modelUsed?: string;
  evaluatedAt: string;
  overallBand: number | null; // 0 - 9 for IELTS, 10-90 for PTE, or null when assessment is incomplete
  wordCount?: number;
  minRequiredWords?: number;
  isUnderLength?: boolean;
  shortfallWords?: number;
  criteriaScores: {
    name: string; // e.g. "Task Achievement" or "Fluency"
    score: number | null; // null when criterion cannot be assessed (e.g., Pronunciation without audio)
    description: string;
  }[];
  strengths: string[];
  areasToImprove: string[];
  detailedFeedback: string;
  grammarFixes?: {
    original: string;
    suggestion: string;
    rule: string;
  }[];
  vocabularyUpgrades?: {
    word: string;
    betterAlternative: string;
    context: string;
  }[];
  // Combined Writing (Task 1 + Task 2) breakdown
  task1Band?: number;
  task2Band?: number;
  task1Report?: AiEvaluationReport;
  task2Report?: AiEvaluationReport;
  weightingNote?: string;
  isPracticeEstimate?: boolean;
  disclaimer?: string;
  evaluationSource?: 'live_ai' | 'heuristic_fallback';
  fallbackNotice?: string;
  integrityFlags?: string[];
  acousticNote?: string;
  assessmentIncomplete?: boolean;
  isAudioPronunciationAssessed?: boolean;
  missingCriteria?: string[];
}

export interface MockModuleScoreSummary {
  band: number | null;
  submissionId?: string;
  testId?: string;
  testTitle?: string;
  correctCount?: number;
  totalQuestions?: number;
  task1Band?: number;
  task2Band?: number;
  submittedAt?: string;
  isPracticeEstimate?: boolean;
  assessmentIncomplete?: boolean;
}

export interface MockModuleProgress {
  status: 'pending' | 'completed';
  submissionId?: string;
  bandScore?: number | null;
  submittedAt?: string;
  draftState?: any;
  assessmentIncomplete?: boolean;
}

export interface MockExamProgress {
  currentModule: MockModuleKey | 'completed';
  completedModules: MockModuleKey[];
  startedAt?: string;
  completedAt?: string;
  overallBand?: number | null;
  assessmentIncomplete?: boolean;
  moduleResults: Partial<Record<MockModuleKey, MockModuleProgress>>;
}

export interface CompleteIeltsMockTest {
  id: string;
  mockNumber: number;
  courseType: 'CD-IELTS Academic' | 'CD-IELTS General Training';
  testType: 'mock';
  module: 'Full Mock';
  title: string;
  description: string;
  difficulty: 'Easy' | 'Moderate' | 'Very Difficult';
  durationMinutes: number;
  totalQuestions: number;
  modules: {
    reading: string;
    listening: string;
    writing: string;
    speaking: string;
  };
  moduleSummaries?: {
    reading: { id: string; title: string; durationMinutes: number; totalQuestions: number };
    listening: { id: string; title: string; durationMinutes: number; totalQuestions: number };
    writing: { id: string; title: string; durationMinutes: number };
    speaking: { id: string; title: string; durationMinutes: number };
  };
}

export interface TestSubmission {
  id: string;
  testId?: string;
  assignmentId?: string;
  mockAssignmentId?: string;
  mockTestId?: string;
  studentId: string;
  studentName: string;
  candidateNumber: string;
  testTitle: string;
  courseType: CourseType;
  module: ExamModule | 'full_mock';
  submittedAt: string;
  timeSpentSeconds: number;
  
  // Objective answers (Reading / Listening)
  totalQuestions?: number;
  correctCount?: number;
  rawBandScore?: number | null;
  overallBand?: number | null;
  assessmentIncomplete?: boolean;
  questionAnalysis?: {
    questionNumber: number;
    userAnswer: string;
    correctAnswer: string;
    isCorrect: boolean;
    explanation: string;
    category: string;
  }[];

  // Subjective answers (Writing / Speaking)
  writtenText?: string;
  task1Text?: string;
  task2Text?: string;
  task1Prompt?: string;
  task2Prompt?: string;
  task1Band?: number;
  task2Band?: number;
  audioUrl?: string;
  speechTranscript?: string;
  part1Transcript?: string;
  part2Transcript?: string;
  part3Transcript?: string;

  // Complete 4-Module Mock Summary
  isPracticeEstimate?: boolean;
  mockModuleScores?: Partial<Record<MockModuleKey, MockModuleScoreSummary>>;

  // AI Evaluation report
  aiReport?: AiEvaluationReport;

  // Teacher Review & Override
  teacherReviewed: boolean;
  reviewedByTeacherId?: string;
  teacherName?: string;
  teacherAdjustedBand?: number;
  teacherFeedbackNotes?: string;
  feedbackNotes?: string;
  teacherReviewedAt?: string;
}

export interface SystemIntegrationStatus {
  backendApiStatus: 'ready_configured' | 'offline_standalone';
  databaseStatus: 'indexed_db_ready' | 'firestore_ready';
  geminiAiStatus: 'active' | 'standby_key_needed';
  speechToTextStatus: 'web_speech_api_ready' | 'transcribe_api_hook_ready';
}

export interface TestItem {
  id: string;
  testNumber: number;
  courseType: 'CD-IELTS' | 'PTE Academic' | 'PTE Academic UKVI' | 'PTE Core' | string;
  testType: 'practice' | 'mock';
  module: 'Reading' | 'Listening' | 'Writing' | 'Speaking' | 'Full Mock';
  title: string;
  description: string;
  durationMinutes: number;
  totalQuestions: number;
  minWords?: number;
  readingData?: ReadingTest;
  readingTest?: ReadingTest;
  listeningData?: ListeningTest;
  listeningTest?: ListeningTest;
  writingData?: WritingTask;
  writingTask?: WritingTask;
  writingTasks?: [WritingTask, WritingTask];
  speakingData?: SpeakingTest;
  speakingTest?: SpeakingTest;
  pteData?: PteTestItem[] | PteTestItem;
}


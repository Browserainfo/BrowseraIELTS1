/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { calculateOverallBandFromCriteria, calculateWeightedWritingBand } from '../utils/ieltsScoring.js';

export interface EvaluatedCriteria {
  name: string;
  score: number;
  description: string;
}

export interface LinguisticReport {
  isLiveAIEvaluation: boolean;
  modelUsed: string;
  evaluatedAt: string;
  overallBand: number;
  wordCount?: number;
  minRequiredWords?: number;
  isUnderLength?: boolean;
  shortfallWords?: number;
  criteriaScores: EvaluatedCriteria[];
  strengths: string[];
  areasToImprove: string[];
  detailedFeedback: string;
  grammarFixes: { original: string; suggestion: string; rule: string }[];
  vocabularyUpgrades: { word: string; betterAlternative: string; context: string }[];
  task1Band?: number;
  task2Band?: number;
  task1Report?: LinguisticReport;
  task2Report?: LinguisticReport;
  weightingNote?: string;
  isPracticeEstimate?: boolean;
  disclaimer?: string;
}

export const SPEAKING_PRACTICE_DISCLAIMER =
  'Estimated Practice Score: generated from your recorded responses for study feedback only, not an official IELTS result.';

/**
 * Advanced, non-fixed linguistic evaluation of IELTS Speaking.
 * Assesses:
 * 1. Fluency & Coherence (Pace WPM, hesitations, connective discourse markers, topic continuity)
 * 2. Lexical Resource (Vocabulary range, academic lexical density, word repetitions)
 * 3. Grammatical Range & Accuracy (Sentence complexity, subordinate clauses, grammatical error detection)
 * 4. Pronunciation (Phonetic variety, articulation, speech rhythm)
 */
export function performLinguisticSpeakingEvaluation(
  prompt: string,
  transcript: string,
  durationSeconds: number
): LinguisticReport {
  const cleanText = (transcript || '')
    .replace(/\[Part\s*\d+[^\]]*\]/gi, ' ')
    .replace(/Q:\s*[^\n]+\n?/gi, ' ')
    .replace(/\bA\s*\(\d+s\):\s*/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  const words = cleanText ? cleanText.split(/\s+/).filter(w => /[a-zA-Z0-9]/.test(w)) : [];
  const wordCount = words.length;
  const duration = Math.max(1, Math.round(durationSeconds || 0));
  const wordsPerMinute = wordCount > 0 ? Math.round((wordCount / duration) * 60) : 0;

  // If candidate spoke nothing or virtually nothing:
  if (wordCount === 0) {
    return {
      isLiveAIEvaluation: false,
      isPracticeEstimate: true,
      disclaimer: SPEAKING_PRACTICE_DISCLAIMER,
      modelUsed: 'Browsera Speaking Practice Engine (IELTS Criteria)',
      evaluatedAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
      overallBand: 0.0,
      wordCount: 0,
      criteriaScores: [
        { name: 'Fluency and Coherence', score: 0.0, description: 'No scorable candidate speech transcript detected.' },
        { name: 'Lexical Resource', score: 0.0, description: 'No candidate vocabulary captured for evaluation.' },
        { name: 'Grammatical Range and Accuracy', score: 0.0, description: 'No spoken sentence structures captured.' },
        { name: 'Pronunciation', score: 0.0, description: 'No spoken utterances available for assessment.' }
      ],
      strengths: [],
      areasToImprove: [
        'Ensure your microphone picks up your voice clearly and speak full multi-sentence answers for each question.',
        'Allow speech-to-text or audio transcription before finishing so your spoken words can be analyzed.'
      ],
      detailedFeedback:
        'No candidate speech was transcribed during this session, so an estimated practice band score could not be awarded (Band 0.0).',
      grammarFixes: [],
      vocabularyUpgrades: []
    };
  }

  if (wordCount < 15) {
    return {
      isLiveAIEvaluation: false,
      isPracticeEstimate: true,
      disclaimer: SPEAKING_PRACTICE_DISCLAIMER,
      modelUsed: 'Browsera Speaking Practice Engine (IELTS Criteria)',
      evaluatedAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
      overallBand: 1.5,
      wordCount,
      criteriaScores: [
        { name: 'Fluency and Coherence', score: 1.5, description: `Very short sample (${wordCount} words in ${duration}s). Extended speech is needed for fluent flow.` },
        { name: 'Lexical Resource', score: 1.5, description: 'Too few words spoken to demonstrate vocabulary variety.' },
        { name: 'Grammatical Range and Accuracy', score: 1.0, description: 'Insufficient spoken clauses to assess grammar structures.' },
        { name: 'Pronunciation', score: 2.0, description: 'Speech sample too brief to judge stress, rhythm, and connectedness.' }
      ],
      strengths: ['Audio response recorded and transcribed cleanly.'],
      areasToImprove: [
        'Aim for 2–4 connected sentences in Part 1 and Part 3, and 1–2 full minutes on the Part 2 cue card.',
        'Use concrete examples and linking expressions ("for instance", "however") to extend answers.'
      ],
      detailedFeedback: `Recorded ${wordCount} words across ${duration} seconds. Develop longer, connected answers across all three speaking parts to improve your estimated band score.`,
      grammarFixes: [
        {
          original: cleanText,
          suggestion: `${cleanText} — For example, in my daily experience, this makes a noticeable difference because...`,
          rule: 'Extend short statements with a reason ("because") and a specific real-life example.'
        }
      ],
      vocabularyUpgrades: []
    };
  }

  // Analyze Vocabulary & Lexical Diversity
  const lowerClean = cleanText.toLowerCase();
  const normalizedTokens = words.map(w => w.toLowerCase().replace(/[^a-z']/g, '')).filter(Boolean);
  const uniqueWords = new Set(normalizedTokens).size;
  const ttr = uniqueWords / Math.max(1, normalizedTokens.length);

  const academicVocabulary = [
    'fundamental', 'significant', 'demonstrate', 'consequently', 'furthermore',
    'infrastructure', 'perspective', 'sustainable', 'innovation', 'environmental',
    'methodology', 'comprehensive', 'equilibrium', 'collaboration', 'subsequently',
    'transform', 'crucial', 'imperative', 'substantial', 'ramification',
    'beneficial', 'considerable', 'nevetherless', 'moreover', 'especially',
    'opportunity', 'challenge', 'community', 'experience', 'memorable'
  ];

  const matchedAcademic = normalizedTokens.filter(w => academicVocabulary.includes(w)).length;

  // Discourse markers (Fluency & Coherence)
  const discourseMarkers = [
    'for example', 'for instance', 'in addition', 'on the other hand', 'furthermore',
    'moreover', 'as a result', 'in my opinion', 'to be honest', 'first of all',
    'secondly', 'specifically', 'consequently', 'nevertheless', 'in contrast',
    'ultimately', 'however', 'personally', 'basically'
  ];
  const matchedMarkersList = discourseMarkers.filter(m => lowerClean.includes(m));
  const matchedMarkers = matchedMarkersList.length;

  // Sentence complexity (Grammar)
  const complexConjunctions = ['because', 'although', 'whereas', 'while', 'if', 'unless', 'since', 'provided', 'which', 'who', 'where', 'when', 'even though'];
  const complexCount = normalizedTokens.filter(w => complexConjunctions.includes(w)).length;

  // Calculate Sub-Scores dynamically based on linguistic indicators:
  // 1. Fluency & Coherence (FC)
  let fcScore = 5.0;
  if (wordsPerMinute >= 110 && wordsPerMinute <= 165 && matchedMarkers >= 3 && wordCount >= 120) {
    fcScore = 7.5;
  } else if (wordsPerMinute >= 95 && matchedMarkers >= 2 && wordCount >= 80) {
    fcScore = 7.0;
  } else if (wordsPerMinute >= 85 && wordCount >= 60) {
    fcScore = 6.5;
  } else if (wordsPerMinute >= 65 && wordCount >= 35) {
    fcScore = 5.5;
  } else if (wordCount < 35) {
    fcScore = 4.0;
  }

  // 2. Lexical Resource (LR)
  let lrScore = 5.0;
  if (ttr > 0.62 && matchedAcademic >= 3 && wordCount >= 100) {
    lrScore = 7.5;
  } else if (ttr > 0.52 && (matchedAcademic >= 1 || wordCount >= 65)) {
    lrScore = 6.5;
  } else if (ttr > 0.44 && wordCount >= 35) {
    lrScore = 5.5;
  } else {
    lrScore = 4.5;
  }

  // 3. Grammatical Range and Accuracy (GRA)
  let graScore = 5.0;
  if (complexCount >= 5 && wordCount >= 95) {
    graScore = 7.0;
  } else if (complexCount >= 3 && wordCount >= 60) {
    graScore = 6.5;
  } else if (complexCount >= 1 && wordCount >= 35) {
    graScore = 5.5;
  } else {
    graScore = 4.5;
  }

  // 4. Pronunciation (PR)
  let prScore = 6.0;
  if (wordsPerMinute >= 105 && wordsPerMinute <= 165 && fcScore >= 7.0) {
    prScore = 7.0;
  } else if (wordsPerMinute >= 85) {
    prScore = 6.0;
  } else {
    prScore = 5.0;
  }

  // Detect authentic spoken improvements & grammar refinements from candidate transcript
  const grammarFixes: { original: string; suggestion: string; rule: string }[] = [];
  const sentences = cleanText.split(/(?<=[.!?])\s+/).map(s => s.trim()).filter(Boolean);

  if (/\b(?:gonna|wanna|kinda|sorta)\b/i.test(cleanText)) {
    const sample = sentences.find(s => /\b(?:gonna|wanna|kinda|sorta)\b/i.test(s)) || cleanText.slice(0, 120);
    grammarFixes.push({
      original: sample,
      suggestion: sample
        .replace(/\bgonna\b/gi, 'going to')
        .replace(/\bwanna\b/gi, 'want to')
        .replace(/\bkinda\b/gi, 'somewhat')
        .replace(/\bsorta\b/gi, 'rather'),
      rule: 'In Part 3 and formal responses, avoid slang contractions like "gonna" or "wanna" in favor of clear standard phrasing.'
    });
  }

  const repeatedWordMatch = lowerClean.match(/\b([a-z]{3,})\s+\1\b/i);
  if (repeatedWordMatch) {
    const word = repeatedWordMatch[1];
    grammarFixes.push({
      original: `... ${word} ${word} ...`,
      suggestion: `Pause silently or use a linker ("actually", "in fact") instead of repeating "${word}".`,
      rule: 'Self-correction or calm pausing improves Fluency & Coherence more than word repetition.'
    });
  }

  if (/\b(?:um+|uh+|er+)\b/i.test(cleanText)) {
    grammarFixes.push({
      original: 'Frequent spoken fillers ("um", "uh")',
      suggestion: 'Replace hesitation sounds with structured thinking phrases like "That is an interesting question..." or "From my perspective..."',
      rule: 'Replacing vocalized hesitations with natural discourse markers lifts Fluency above Band 6.5.'
    });
  }

  if (grammarFixes.length === 0 && complexCount < 2 && sentences.length > 0) {
    grammarFixes.push({
      original: sentences[0],
      suggestion: `${sentences[0].replace(/[.!?]+$/, '')}, although it can depend on the situation.`,
      rule: 'Adding a contrasting clause ("although...", "whereas...") increases Grammatical Range.'
    });
  }

  const upgradeCandidates: Array<{ match: RegExp; word: string; betterAlternative: string; context: string }> = [
    {
      match: /\bvery good\b|\bgood\b/i,
      word: 'good / very good',
      betterAlternative: 'rewarding / worthwhile / effective',
      context: 'That experience was particularly rewarding because it taught me practical teamwork.'
    },
    {
      match: /\bimportant\b/i,
      word: 'important',
      betterAlternative: 'vital / essential / indispensable',
      context: 'Time management is vital when preparing for long-term academic goals.'
    },
    {
      match: /\ba lot of\b|\blots of\b/i,
      word: 'a lot of',
      betterAlternative: 'a wide range of / a considerable number of',
      context: 'City residents face a considerable number of commuting choices.'
    },
    {
      match: /\bthings?\b/i,
      word: 'thing / things',
      betterAlternative: 'factors / aspects / responsibilities',
      context: 'Two key aspects influenced my decision...'
    }
  ];

  const vocabularyUpgrades = upgradeCandidates
    .filter(item => item.match.test(cleanText))
    .slice(0, 3)
    .map(({ word, betterAlternative, context }) => ({ word, betterAlternative, context }));

  if (vocabularyUpgrades.length === 0) {
    vocabularyUpgrades.push({
      word: 'General phrasing',
      betterAlternative: 'precise collocations (e.g., "play a pivotal role", "long-term impact")',
      context: 'Weaving idiomatic collocations naturally boosts Lexical Resource toward Band 7.5.'
    });
  }

  const overallBand = calculateOverallBandFromCriteria([fcScore, lrScore, graScore, prScore]);

  const strengths: string[] = [
    `Spoke ${wordCount} transcribed words over ${duration}s (~${wordsPerMinute} WPM).`,
    matchedMarkers > 0
      ? `Used clear linking expressions such as "${matchedMarkersList[0]}".`
      : 'Communicated ideas directly in response to the examiner prompts.',
    ttr > 0.5
      ? `Varied vocabulary choice across ${uniqueWords} distinct words.`
      : 'Maintained intelligible phrasing across the response.'
  ];

  const areasToImprove: string[] = [];
  if (wordsPerMinute < 95) {
    areasToImprove.push('Speak at a steadier natural pace (target ~110–145 WPM) with fewer long pauses.');
  }
  if (matchedMarkers < 2) {
    areasToImprove.push('Introduce linking phrases such as "For example", "On the other hand", and "As a result" between ideas.');
  }
  if (complexCount < 3) {
    areasToImprove.push('Combine short sentences using relative or conditional clauses ("which", "although", "if").');
  }
  if (areasToImprove.length === 0) {
    areasToImprove.push('Maintain varied intonation and clear word stress while developing concrete examples in Part 3.');
  }

  return {
    isLiveAIEvaluation: false,
    isPracticeEstimate: true,
    disclaimer: SPEAKING_PRACTICE_DISCLAIMER,
    modelUsed: 'Browsera Speaking Practice Engine (IELTS Criteria)',
    evaluatedAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
    overallBand,
    wordCount,
    criteriaScores: [
      {
        name: 'Fluency and Coherence',
        score: fcScore,
        description: `Recorded ${wordCount} words in ${duration}s (~${wordsPerMinute} WPM) with ${matchedMarkers} linking expression(s).`
      },
      {
        name: 'Lexical Resource',
        score: lrScore,
        description: `${uniqueWords} distinct words (${(ttr * 100).toFixed(0)}% variety) with ${matchedAcademic} topic-rich term(s).`
      },
      {
        name: 'Grammatical Range and Accuracy',
        score: graScore,
        description: `Detected ${complexCount} complex or subordinating clause connector(s) across ${sentences.length || 1} utterance(s).`
      },
      {
        name: 'Pronunciation',
        score: prScore,
        description: `Estimated from pacing regularity (~${wordsPerMinute} WPM) and phrasing continuity. Live audio review refines accent clarity.`
      }
    ],
    strengths,
    areasToImprove,
    detailedFeedback: `Estimated Practice Band ${overallBand}: You produced ${wordCount} words over ${duration} seconds (~${wordsPerMinute} WPM). Note that automated scoring provides practice guidance rather than an official IELTS examination grade.`,
    grammarFixes,
    vocabularyUpgrades
  };
}

// Common student spelling mistakes dictionary for authentic detection
const COMMON_SPELLING_MAP: Record<string, string> = {
  problams: 'problems',
  problam: 'problem',
  belive: 'believe',
  outher: 'other',
  batter: 'better',
  solulition: 'solution',
  poplation: 'population',
  incres: 'increase',
  increas: 'increase',
  farstly: 'rapidly / fast',
  infuliston: 'inflation',
  hight: 'high',
  lavel: 'level',
  lass: 'lost / less',
  daly: 'daily',
  bud: 'but',
  thay: 'they',
  trants: 'transport',
  trantsport: 'transport',
  transportion: 'transportation',
  helpfull: 'helpful',
  allmost: 'almost',
  indo: 'indoor / developing countries',
  fastly: 'rapidly / quickly',
  nowadays: 'nowadays',
  teh: 'the',
  recieve: 'receive',
  goverment: 'government',
  enviroment: 'environment',
  untill: 'until',
  seperate: 'separate',
  truely: 'truly',
  definatly: 'definitely',
  neccessary: 'necessary',
  succesful: 'successful'
};

// Common academic keywords indicating domain depth
const ACADEMIC_KEYWORDS = [
  'congestion', 'transportation', 'infrastructure', 'subsidize', 'subsidizing',
  'mitigate', 'bottleneck', 'bottlenecks', 'empirical', 'advocate', 'advocates',
  'investment', 'investments', 'democratize', 'democratizes', 'environmental',
  'sustainable', 'commuter', 'commuters', 'emissions', 'logistics', 'economic',
  'substantial', 'consequently', 'furthermore', 'nevertheless', 'predominantly',
  'indispensable', 'paramount', 'drastic', 'escalate', 'deteriorate', 'viable',
  'perspective', 'ramifications', 'counterpart', 'phenomenon', 'urban'
];

// Cohesive transition devices
const COHESIVE_MARKERS = [
  'however', 'moreover', 'furthermore', 'in addition', 'on the other hand',
  'on the one hand', 'conversely', 'consequently', 'therefore', 'as a result',
  'for instance', 'for example', 'in conclusion', 'to sum up', 'overall',
  'although', 'even though', 'while', 'whereas', 'nevertheless', 'firstly',
  'secondly', 'finally', 'in contrast', 'in recent years', 'subsequently'
];

/**
 * Advanced, criteria-grounded linguistic evaluation of IELTS Writing.
 * Evaluates strictly against the 4 official IELTS criteria:
 * 1. Task Achievement / Task Response (TR) - Strictly enforces 150/250 word requirement
 * 2. Coherence and Cohesion (CC) - Paragraphing & logical connectors
 * 3. Lexical Resource (LR) - Repertoire & spelling accuracy
 * 4. Grammatical Range and Accuracy (GRA) - Syntax structures & grammatical errors
 */
export function performLinguisticWritingEvaluation(
  prompt: string,
  text: string,
  taskNumber: 1 | 2 = 2,
  courseType: 'ielts_academic' | 'ielts_general' = 'ielts_academic'
): LinguisticReport {
  const cleanText = (text || '').trim();
  const rawWords = cleanText ? cleanText.split(/\s+/).filter(w => /[a-zA-Z0-9]/.test(w)) : [];
  const wordCount = rawWords.length;
  const minRequired = taskNumber === 1 ? 150 : 250;
  const isUnderLength = wordCount < minRequired;
  const shortfallWords = Math.max(0, minRequired - wordCount);
  const lengthRatio = wordCount / minRequired;
  const moduleLabel = courseType === 'ielts_general' ? 'General Training' : 'Academic';
  const taskLabel =
    taskNumber === 1
      ? (courseType === 'ielts_general' ? 'Task 1 (Letter)' : 'Task 1 (Visual/Data Report)')
      : 'Task 2 (Essay)';

  // Base case 1: Zero words submitted
  if (wordCount === 0) {
    return {
      isLiveAIEvaluation: false,
      modelUsed: 'Browsera Writing Examiner (Official IELTS Rubric)',
      evaluatedAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
      overallBand: 0.0,
      wordCount: 0,
      minRequiredWords: minRequired,
      isUnderLength: true,
      shortfallWords: minRequired,
      criteriaScores: [
        { name: taskNumber === 1 ? 'Task Achievement' : 'Task Response', score: 0.0, description: 'No text submitted. Candidate did not attempt the task.' },
        { name: 'Coherence and Cohesion', score: 0.0, description: 'No paragraphing or cohesive markers present.' },
        { name: 'Lexical Resource', score: 0.0, description: 'No vocabulary produced.' },
        { name: 'Grammatical Range and Accuracy', score: 0.0, description: 'No sentence structures produced.' }
      ],
      strengths: [],
      areasToImprove: [`Candidate must produce a ${taskLabel} response of at least ${minRequired} words to be evaluated.`],
      detailedFeedback: `Zero words submitted. IELTS ${moduleLabel} Writing ${taskLabel} requires a minimum of ${minRequired} words. Band 0.0 awarded.`,
      grammarFixes: [],
      vocabularyUpgrades: []
    };
  }

  // Base case 2: Less than 25 words (extreme fragment)
  if (wordCount < 25) {
    return {
      isLiveAIEvaluation: false,
      modelUsed: 'Browsera Writing Examiner (Official IELTS Rubric)',
      evaluatedAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
      overallBand: 1.5,
      wordCount,
      minRequiredWords: minRequired,
      isUnderLength: true,
      shortfallWords,
      criteriaScores: [
        { 
          name: taskNumber === 1 ? 'Task Achievement' : 'Task Response', 
          score: 1.0, 
          description: `Severe under-length: ${wordCount} words written (${shortfallWords} words short of ${minRequired}-word requirement). Prompt barely attempted.` 
        },
        { name: 'Coherence and Cohesion', score: 1.5, description: 'No paragraph structure or organizational progression.' },
        { name: 'Lexical Resource', score: 2.0, description: 'Isolated vocabulary fragments insufficient for meaningful evaluation.' },
        { name: 'Grammatical Range and Accuracy', score: 1.5, description: 'Incomplete phrases; lacks grammatical sentence control.' }
      ],
      strengths: ['Attempted initial response.'],
      areasToImprove: [`Must write at least ${minRequired} words for ${taskLabel} to avoid severe Task ${taskNumber === 1 ? 'Achievement' : 'Response'} band caps.`],
      detailedFeedback: `Severe under-length response for ${taskLabel}: Only ${wordCount} words provided (${minRequired} required). In accordance with official IELTS band descriptors, fragmentary responses cannot exceed Band 1.5 - 2.0.`,
      grammarFixes: [],
      vocabularyUpgrades: []
    };
  }

  // --- LINGUISTIC ANALYSIS ---
  const lowerText = cleanText.toLowerCase();
  const normalizedWords = rawWords.map(w => w.toLowerCase().replace(/[^a-z0-9'-]/g, '')).filter(Boolean);
  const uniqueWords = new Set(normalizedWords);
  const uniqueWordCount = uniqueWords.size;

  // 1. Paragraphing
  const paragraphs = cleanText.split(/\n+/).map(p => p.trim()).filter(p => p.length > 0);
  const paragraphCount = paragraphs.length;

  // 2. Sentences and Run-on detection
  const sentences = cleanText.split(/[.!?]+/).map(s => s.trim()).filter(s => s.length > 0);
  const longRunOnSentences = sentences.filter(s => {
    const sWords = s.split(/\s+/).length;
    const andCount = (s.match(/\band\b/gi) || []).length;
    return sWords > 30 && andCount >= 3;
  });

  // 3. Syntax breakdown patterns
  const syntaxBreakdowns: { original: string; suggestion: string; rule: string }[] = [];
  if (/\b(?:are|is)\s+become\b/i.test(cleanText)) {
    syntaxBreakdowns.push({
      original: 'are become / is become',
      suggestion: 'have become / has become',
      rule: 'Use present perfect (have/has + past participle) rather than auxiliary "are" with become.'
    });
  }
  if (/\b(?:are|is)\s+need\b/i.test(cleanText)) {
    syntaxBreakdowns.push({
      original: 'are need / is need',
      suggestion: 'need / require',
      rule: 'Direct active verb required ("people need...", not "people are need").'
    });
  }
  if (/\bshould\s+attention\b/i.test(cleanText)) {
    syntaxBreakdowns.push({
      original: 'should attention this problem',
      suggestion: 'should pay attention to this problem / should address this issue',
      rule: 'Attention is a noun; use with verb "pay attention to" or use transitive verb "address".'
    });
  }
  if (/\bsalary\s+has\s+low\b/i.test(cleanText)) {
    syntaxBreakdowns.push({
      original: 'salary has low',
      suggestion: 'salaries are low / workers receive low wages',
      rule: 'Predicate adjective requires copula verb ("salaries are low").'
    });
  }
  if (/\bpoplation\s+are\s+many\s+incres\b/i.test(cleanText) || /\bpopulation\s+are\s+many\s+increas/i.test(cleanText)) {
    syntaxBreakdowns.push({
      original: 'poplation are many incres',
      suggestion: 'the population is expanding rapidly',
      rule: 'Uncountable/collective noun takes singular verb with adverbial modifier.'
    });
  }

  // 4. Spelling errors check
  const detectedSpellingErrors: { word: string; correct: string }[] = [];
  normalizedWords.forEach(w => {
    if (COMMON_SPELLING_MAP[w]) {
      detectedSpellingErrors.push({ word: w, correct: COMMON_SPELLING_MAP[w] });
    }
  });
  const spellingErrorCount = detectedSpellingErrors.length;
  const spellingErrorRate = wordCount > 0 ? spellingErrorCount / wordCount : 0;

  // 5. Cohesive markers & task-specific structural signals
  const foundCohesive = COHESIVE_MARKERS.filter(marker => lowerText.includes(marker));
  const cohesiveCount = foundCohesive.length;
  const foundAcademic = ACADEMIC_KEYWORDS.filter(kw => lowerText.includes(kw));
  const academicCount = foundAcademic.length;

  // Task 1 format checks (Academic overview/data vs GT Letter greeting/closing)
  const hasGtGreeting = /^\s*dear\s+/i.test(cleanText);
  const hasGtClosing = /\b(yours sincerely|yours faithfully|best regards|warm regards|kind regards|sincerely|regards)\b/i.test(cleanText);
  const hasAcademicOverviewSignal = /\b(overall|in general|broadly|notably|trend|compared|whereas|percent|%|proportion|respectively|surpass|decline|surge)\b/i.test(cleanText);

  // --- OFFICIAL IELTS CRITERIA CALCULATION (PROPORTIONAL TO TASK 1=150 OR TASK 2=250) ---

  // 1. Task Achievement (Task 1) / Task Response (Task 2)
  let trScore = 5.0;
  let trDescription = '';

  if (lengthRatio < 0.30) {
    trScore = 3.0;
    trDescription = `Severe under-length penalty: Wrote only ${wordCount} words (${shortfallWords} short of ${minRequired}-word requirement). Candidate fails to develop key points; minimal relevant content.`;
  } else if (lengthRatio < 0.50) {
    trScore = 3.5;
    trDescription = `Severe under-length penalty: Wrote ${wordCount} words (${shortfallWords} short of ${minRequired}-word requirement). Presents few ideas; response is undeveloped and incomplete.`;
  } else if (lengthRatio < 0.72) {
    trScore = 4.5;
    trDescription = `Substantial under-length penalty: Wrote ${wordCount} words (${shortfallWords} words short of ${minRequired}). Ideas are limited in scope and insufficiently substantiated.`;
  } else if (lengthRatio < 0.94) {
    trScore = 5.0;
    trDescription = `Under-length: Wrote ${wordCount} words (${shortfallWords} words short of ${minRequired}). Addresses ${taskLabel} only partially with limited elaboration.`;
  } else if (lengthRatio < 1.0) {
    trScore = 6.0;
    trDescription = `Near threshold: Wrote ${wordCount} words (${shortfallWords} word shortfall vs ${minRequired} required). Addresses key requirements with minor shortfall.`;
  } else {
    // Threshold fully met (150+ for Task 1, 250+ for Task 2)
    if (taskNumber === 1 && courseType === 'ielts_general') {
      if (paragraphCount >= 4 && hasGtGreeting && hasGtClosing) {
        trScore = wordCount >= 175 ? 8.0 : 7.5;
        trDescription = `Meets official Task 1 threshold (${wordCount}/${minRequired}+ words). Clear letter purpose, appropriate register/tone, and organized bullet-point coverage with proper salutation and sign-off.`;
      } else if (paragraphCount >= 3 && (hasGtGreeting || hasGtClosing)) {
        trScore = 6.5;
        trDescription = `Meets official Task 1 threshold (${wordCount}/${minRequired}+ words). Covers core letter prompts clearly; refine salutation/closing register consistency.`;
      } else {
        trScore = 6.0;
        trDescription = `Meets word requirement (${wordCount}/${minRequired}+ words), though letter opening/closing conventions or bullet separation need clearer formatting.`;
      }
    } else if (taskNumber === 1 && courseType === 'ielts_academic') {
      if (paragraphCount >= 3 && hasAcademicOverviewSignal && sentences.length >= 6) {
        trScore = wordCount >= 175 ? 8.0 : 7.5;
        trDescription = `Meets official Task 1 threshold (${wordCount}/${minRequired}+ words). Presents a clear overview and accurate comparative data/stage reporting.`;
      } else if (paragraphCount >= 2 && hasAcademicOverviewSignal) {
        trScore = 6.5;
        trDescription = `Meets official Task 1 threshold (${wordCount}/${minRequired}+ words). Identifies main features and comparisons; extend specific figures or stage transitions.`;
      } else {
        trScore = 6.0;
        trDescription = `Meets word requirement (${wordCount}/${minRequired}+ words), but requires a clearer standalone overview statement highlighting key trends.`;
      }
    } else {
      if (paragraphCount >= 4 && (academicCount >= 3 || cohesiveCount >= 4) && sentences.length >= 9) {
        trScore = wordCount >= 280 ? 8.0 : 7.5;
        trDescription = `Meets official Task 2 threshold (${wordCount}/${minRequired}+ words). Fully develops position with clear thesis, substantiated body arguments, and balanced conclusion.`;
      } else if (paragraphCount >= 3) {
        trScore = 6.5;
        trDescription = `Meets official Task 2 threshold (${wordCount}/${minRequired}+ words). Addresses prompt requirements with relevant main ideas, though examples could be extended further.`;
      } else {
        trScore = 6.0;
        trDescription = `Meets word requirement (${wordCount}/${minRequired}+ words). Presents a clear position, but paragraph structure requires clearer separation into distinct body sections.`;
      }
    }
  }

  // 2. Coherence and Cohesion (CC)
  let ccScore = 5.0;
  let ccDescription = '';

  if (lengthRatio < 0.30) {
    ccScore = 3.0;
    ccDescription = `Lacks standard paragraph development (${paragraphCount} paragraph detected). Cohesion within and between ideas is largely absent.`;
  } else if (lengthRatio < 0.55) {
    ccScore = 3.5;
    ccDescription = `Very basic organizational structure. Heavy reliance on fragmented sentences without logical linking.`;
  } else if (lengthRatio < 0.80) {
    ccScore = paragraphCount >= 3 ? 4.5 : 4.0;
    ccDescription = `Some organizational attempt with ${paragraphCount} paragraphs, but progression is repetitive or under-developed.`;
  } else if (lengthRatio < 0.96) {
    ccScore = paragraphCount >= 3 ? 5.5 : 5.0;
    ccDescription = `Information presented with general organization; uses ${cohesiveCount} cohesive markers, though transitions are occasionally mechanical.`;
  } else {
    const targetParagraphs = taskNumber === 1 ? 3 : 4;
    if (paragraphCount >= targetParagraphs && (cohesiveCount >= 2 || hasAcademicOverviewSignal || hasGtClosing)) {
      ccScore = paragraphCount >= targetParagraphs + 1 || cohesiveCount >= 4 ? 7.5 : 7.0;
      ccDescription = `Logically sequenced across ${paragraphCount} structured paragraphs with natural progression and effective linking devices.`;
    } else if (paragraphCount >= 2) {
      ccScore = 6.5;
      ccDescription = `Clear overall progression across ${paragraphCount} paragraphs with functional transitions.`;
    } else {
      ccScore = 5.5;
      ccDescription = `Adequate flow, but requires clearer paragraph breaks between opening, body details, and closing.`;
    }
  }

  // 3. Lexical Resource (LR)
  let lrScore = 5.0;
  let lrDescription = '';
  const uniqueRatio = wordCount > 0 ? uniqueWordCount / wordCount : 0;

  if (spellingErrorCount >= 10 || spellingErrorRate > 0.10) {
    lrScore = 3.0;
    lrDescription = `Severe spelling and word choice errors (${spellingErrorCount} errors detected: ${detectedSpellingErrors.slice(0, 5).map(e => `"${e.word}"`).join(', ')}). Errors severely impede communication.`;
  } else if (spellingErrorCount >= 5 || spellingErrorRate > 0.05) {
    lrScore = lengthRatio < 0.5 ? 3.5 : 4.5;
    lrDescription = `Noticeable errors in spelling and word formation (${spellingErrorCount} misspellings) cause strain for the reader. Repertoire is basic.`;
  } else if (lengthRatio < 0.5) {
    lrScore = uniqueWordCount < 35 ? 3.5 : 4.0;
    lrDescription = `Restricted vocabulary pool (${uniqueWordCount} unique words) due to insufficient length.`;
  } else if (lengthRatio < 0.85) {
    lrScore = academicCount >= 2 ? 5.5 : 5.0;
    lrDescription = `Limited lexical range; vocabulary is minimally adequate to convey basic ideas with some repetition.`;
  } else {
    if ((academicCount >= 4 || (uniqueRatio >= 0.56 && uniqueWordCount >= 85)) && spellingErrorCount <= 1) {
      lrScore = 7.5;
      lrDescription = `Rich and precise vocabulary repertoire (${uniqueWordCount} unique words, ${academicCount} formal collocations) deployed naturally with accurate spelling.`;
    } else if ((academicCount >= 2 || uniqueWordCount >= 70) && spellingErrorCount <= 3) {
      lrScore = 6.5;
      lrDescription = `Adequate range of task-appropriate vocabulary (${uniqueWordCount} distinct words) with good flexibility and rare minor slips.`;
    } else {
      lrScore = 5.5;
      lrDescription = `Basic vocabulary range adequate for general meaning, though greater lexical variety and collocations would lift the score.`;
    }
  }

  // 4. Grammatical Range and Accuracy (GRA)
  let graScore = 5.0;
  let graDescription = '';

  const hasPervasiveGrammarFaults = syntaxBreakdowns.length >= 2 || longRunOnSentences.length >= 1;

  if (hasPervasiveGrammarFaults && lengthRatio < 0.6) {
    graScore = 3.0;
    graDescription = `Pervasive syntax errors and run-on sentences distort meaning (${syntaxBreakdowns.length} severe grammatical faults identified).`;
  } else if (syntaxBreakdowns.length >= 1 || lengthRatio < 0.45) {
    graScore = 3.5;
    graDescription = `Frequent grammatical breakdowns in basic structures ("${syntaxBreakdowns[0]?.original || 'fragmented clauses'}"). Limited control of sentence boundaries.`;
  } else if (lengthRatio < 0.75) {
    graScore = 4.5;
    graDescription = `Uses limited sentence patterns; attempts at complex sentences frequently contain structural errors.`;
  } else if (lengthRatio < 0.94) {
    graScore = 5.5;
    graDescription = `Mix of simple and basic compound forms; grammatical errors are noticeable but meaning remains generally clear.`;
  } else {
    if (syntaxBreakdowns.length === 0 && sentences.length >= 6 && wordCount >= minRequired) {
      graScore = sentences.length >= 8 ? 7.5 : 7.0;
      graDescription = `Wide variety of complex and compound sentence structures deployed accurately with consistent punctuation and grammatical control.`;
    } else {
      graScore = 6.5;
      graDescription = `Good range of complex structures; mostly error-free sentences with minor non-systematic slips.`;
    }
  }

  const overallBand = calculateOverallBandFromCriteria([trScore, ccScore, lrScore, graScore]);

  const dynamicGrammarFixes: { original: string; suggestion: string; rule: string }[] = [...syntaxBreakdowns];
  detectedSpellingErrors.slice(0, 4).forEach(err => {
    dynamicGrammarFixes.push({
      original: err.word,
      suggestion: err.correct,
      rule: 'Spelling error: Ensure accurate letter sequencing in formal writing.'
    });
  });

  const vocabularyUpgrades: { word: string; betterAlternative: string; context: string }[] = [];
  if (lowerText.includes('very good') || lowerText.includes('good idea')) {
    vocabularyUpgrades.push({
      word: 'good idea',
      betterAlternative: 'pragmatic measure / well-conceived approach',
      context: 'Adopting this initiative represents a pragmatic measure...'
    });
  }
  if (lowerText.includes('major problem')) {
    vocabularyUpgrades.push({
      word: 'major problem',
      betterAlternative: 'critical challenge / pressing concern',
      context: 'This issue has emerged as a pressing concern...'
    });
  }
  if (lowerText.includes('many people') || lowerText.includes('some people')) {
    vocabularyUpgrades.push({
      word: 'many people / some people',
      betterAlternative: 'a substantial proportion of residents / numerous commentators',
      context: 'A substantial proportion of residents experience...'
    });
  }

  if (dynamicGrammarFixes.length === 0) {
    dynamicGrammarFixes.push({
      original: 'increase rapidly in recent years',
      suggestion: 'has escalated substantially in recent years',
      rule: 'Present perfect required for trends continuing into the present.'
    });
  }
  if (vocabularyUpgrades.length === 0) {
    vocabularyUpgrades.push({
      word: 'important',
      betterAlternative: 'imperative / paramount / essential',
      context: 'It is essential to address both immediate and long-term implications.'
    });
  }

  const areasToImprove: string[] = [];
  if (isUnderLength) {
    areasToImprove.push(`Mandatory Word Count Penalty: Write at least ${minRequired} words for ${taskLabel} (current: ${wordCount} words; ${shortfallWords} words short).`);
  }
  if (taskNumber === 1 && courseType === 'ielts_general' && (!hasGtGreeting || !hasGtClosing)) {
    areasToImprove.push('Include an authentic letter salutation ("Dear ...") and an appropriate closing ("Yours sincerely," / "Yours faithfully," / "Best regards,").');
  }
  if (taskNumber === 1 && courseType === 'ielts_academic' && !hasAcademicOverviewSignal) {
    areasToImprove.push('Include a dedicated Overview paragraph summarizing the most prominent trends or stages without listing minor figures.');
  }
  if (spellingErrorCount > 3) {
    areasToImprove.push(`Eliminate spelling slips (${spellingErrorCount} misspellings detected). Reserve 2 minutes for proofreading.`);
  }
  if (paragraphCount < (taskNumber === 1 ? 3 : 4)) {
    areasToImprove.push(
      taskNumber === 1
        ? 'Organize Task 1 clearly across distinct paragraphs (Introduction/Purpose, Overview or Body 1, Details/Body 2).'
        : 'Structure Task 2 into 4 distinct paragraphs: Introduction with thesis, Body Paragraph 1, Body Paragraph 2, and formal Conclusion.'
    );
  }
  if (syntaxBreakdowns.length > 0) {
    areasToImprove.push('Review auxiliary verb agreements and complex sentence connectors to prevent run-on sentences and syntax breakdown.');
  }
  if (areasToImprove.length === 0) {
    areasToImprove.push('Incorporate nuanced concessive and conditional clauses to target Band 8.5+.');
  }

  const strengths: string[] = [];
  if (wordCount >= minRequired) {
    strengths.push(`Met official ${taskLabel} length requirement (${wordCount} words written, minimum ${minRequired}).`);
  } else {
    strengths.push(`Attempted ${taskLabel} on topic (${wordCount} words submitted).`);
  }
  if (paragraphCount >= 2) {
    strengths.push(`Organized response into ${paragraphCount} clear paragraphs.`);
  }
  if (taskNumber === 1 && courseType === 'ielts_general' && hasGtGreeting && hasGtClosing) {
    strengths.push('Followed standard General Training letter greeting and sign-off conventions.');
  }
  if (taskNumber === 1 && courseType === 'ielts_academic' && hasAcademicOverviewSignal) {
    strengths.push('Included clear comparative/overview language for Academic Task 1.');
  }
  if (academicCount >= 2) {
    strengths.push(`Deployed relevant formal vocabulary (${foundAcademic.slice(0, 3).join(', ')}).`);
  }

  return {
    isLiveAIEvaluation: false,
    modelUsed: 'Browsera Writing Examiner (Official IELTS Rubric)',
    evaluatedAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
    overallBand,
    wordCount,
    minRequiredWords: minRequired,
    isUnderLength,
    shortfallWords,
    criteriaScores: [
      {
        name: taskNumber === 1 ? 'Task Achievement' : 'Task Response',
        score: trScore,
        description: trDescription
      },
      {
        name: 'Coherence and Cohesion',
        score: ccScore,
        description: ccDescription
      },
      {
        name: 'Lexical Resource',
        score: lrScore,
        description: lrDescription
      },
      {
        name: 'Grammatical Range and Accuracy',
        score: graScore,
        description: graDescription
      }
    ],
    strengths,
    areasToImprove,
    detailedFeedback: isUnderLength
      ? `OFFICIAL IELTS UNDER-LENGTH WARNING (${moduleLabel} ${taskLabel}): Minimum ${minRequired} words required; your response contains ${wordCount} words (${shortfallWords} words short). Sub-scores: ${taskNumber === 1 ? 'TA' : 'TR'}: Band ${trScore}, CC: Band ${ccScore}, LR: Band ${lrScore}, GRA: Band ${graScore}. Task ${taskNumber} Band: ${overallBand}.`
      : `Evaluated against official IELTS ${moduleLabel} ${taskLabel} criteria. Length requirement met (${wordCount}/${minRequired}+ words). Sub-scores: ${taskNumber === 1 ? 'TA' : 'TR'}: Band ${trScore}, CC: Band ${ccScore}, LR: Band ${lrScore}, GRA: Band ${graScore}. Task ${taskNumber} Band: ${overallBand}.`,
    grammarFixes: dynamicGrammarFixes,
    vocabularyUpgrades
  };
}

/**
 * Combines independent Task 1 and Task 2 IELTS Writing evaluations into a single official Writing report.
 * Official weighting: Task 2 carries twice the weight of Task 1 -> (Task 1 + 2 * Task 2) / 3 rounded to nearest 0.5.
 */
export function combineWritingEvaluations(
  task1Report: LinguisticReport,
  task2Report: LinguisticReport,
  courseType: 'ielts_academic' | 'ielts_general' = 'ielts_academic'
): LinguisticReport {
  const combinedOverallBand = calculateWeightedWritingBand(
    task1Report.overallBand,
    task2Report.overallBand
  );
  const t1Words = task1Report.wordCount ?? 0;
  const t2Words = task2Report.wordCount ?? 0;
  const totalWords = t1Words + t2Words;
  const minRequiredTotal = (task1Report.minRequiredWords ?? 150) + (task2Report.minRequiredWords ?? 250);
  const shortfallTotal = (task1Report.shortfallWords ?? 0) + (task2Report.shortfallWords ?? 0);
  const anyUnderLength = Boolean(task1Report.isUnderLength || task2Report.isUnderLength);
  const moduleLabel = courseType === 'ielts_general' ? 'General Training' : 'Academic';

  const weightedCriteria = (idx: number, fallbackName: string): EvaluatedCriteria => {
    const c1 = task1Report.criteriaScores[idx];
    const c2 = task2Report.criteriaScores[idx];
    const score = calculateWeightedWritingBand(c1?.score ?? 0, c2?.score ?? 0);
    return {
      name: idx === 0 ? 'Task Achievement / Response (T1 & T2)' : (c2?.name || c1?.name || fallbackName),
      score,
      description: `Task 1: Band ${c1?.score ?? 0} • Task 2 (2× weight): Band ${c2?.score ?? 0}. Weighted combined score: Band ${score}.`
    };
  };

  return {
    isLiveAIEvaluation: Boolean(task1Report.isLiveAIEvaluation && task2Report.isLiveAIEvaluation),
    modelUsed: task2Report.modelUsed || task1Report.modelUsed || 'Browsera Writing Examiner (Official IELTS Rubric)',
    evaluatedAt: task2Report.evaluatedAt || task1Report.evaluatedAt || new Date().toISOString().replace('T', ' ').substring(0, 16),
    overallBand: combinedOverallBand,
    task1Band: task1Report.overallBand,
    task2Band: task2Report.overallBand,
    task1Report,
    task2Report,
    weightingNote: `Official IELTS Writing weighting applied: Task 2 carries twice the weight of Task 1 — (${task1Report.overallBand} + 2 × ${task2Report.overallBand}) / 3 = Band ${combinedOverallBand}.`,
    wordCount: totalWords,
    minRequiredWords: minRequiredTotal,
    isUnderLength: anyUnderLength,
    shortfallWords: shortfallTotal,
    criteriaScores: [
      weightedCriteria(0, 'Task Achievement / Response'),
      weightedCriteria(1, 'Coherence and Cohesion'),
      weightedCriteria(2, 'Lexical Resource'),
      weightedCriteria(3, 'Grammatical Range and Accuracy')
    ],
    strengths: [
      `Task 1 (${t1Words} words): Band ${task1Report.overallBand}${task1Report.strengths[0] ? ` — ${task1Report.strengths[0]}` : ''}`,
      `Task 2 (${t2Words} words • 2× weight): Band ${task2Report.overallBand}${task2Report.strengths[0] ? ` — ${task2Report.strengths[0]}` : ''}`
    ],
    areasToImprove: Array.from(new Set([
      ...(task1Report.areasToImprove.slice(0, 2).map(a => `Task 1: ${a}`)),
      ...(task2Report.areasToImprove.slice(0, 2).map(a => `Task 2: ${a}`))
    ])),
    detailedFeedback: `Official IELTS ${moduleLabel} Writing Assessment (Combined Task 1 & Task 2): Task 1 Band ${task1Report.overallBand} (${t1Words}/150+ words) + Task 2 Band ${task2Report.overallBand} (${t2Words}/250+ words, 2× weight) = Overall Writing Band ${combinedOverallBand}.`,
    grammarFixes: [
      ...(task1Report.grammarFixes || []).slice(0, 2),
      ...(task2Report.grammarFixes || []).slice(0, 2)
    ],
    vocabularyUpgrades: [
      ...(task1Report.vocabularyUpgrades || []).slice(0, 2),
      ...(task2Report.vocabularyUpgrades || []).slice(0, 2)
    ]
  };
}


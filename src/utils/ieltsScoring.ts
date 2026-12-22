/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * Official IELTS Academic Reading Band Conversion (out of 40 raw score):
 * 39-40: 9.0 | 37-38: 8.5 | 35-36: 8.0 | 33-34: 7.5 | 30-32: 7.0
 * 27-29: 6.5 | 23-26: 6.0 | 19-22: 5.5 | 15-18: 5.0 | 13-14: 4.5
 * 10-12: 4.0 | 8-9: 3.5   | 6-7: 3.0   | 4-5: 2.5   | 2-3: 2.0
 * 1: 1.0     | 0: 0.0
 */
export function getAcademicReadingBand(rawScore: number, totalQuestions: number = 40): number {
  if (rawScore <= 0 || totalQuestions <= 0) return 0.0;
  
  // Normalize raw score to a 40-question scale if test length differs
  const normalized = totalQuestions === 40 
    ? Math.round(rawScore) 
    : Math.round((rawScore / totalQuestions) * 40);

  if (normalized >= 39) return 9.0;
  if (normalized >= 37) return 8.5;
  if (normalized >= 35) return 8.0;
  if (normalized >= 33) return 7.5;
  if (normalized >= 30) return 7.0;
  if (normalized >= 27) return 6.5;
  if (normalized >= 23) return 6.0;
  if (normalized >= 19) return 5.5;
  if (normalized >= 15) return 5.0;
  if (normalized >= 13) return 4.5;
  if (normalized >= 10) return 4.0;
  if (normalized >= 8) return 3.5;
  if (normalized >= 6) return 3.0;
  if (normalized >= 4) return 2.5;
  if (normalized >= 2) return 2.0;
  if (normalized >= 1) return 1.0;
  return 0.0;
}

/**
 * Official IELTS General Training Reading Band Conversion (out of 40 raw score):
 * 40: 9.0    | 39: 8.5    | 37-38: 8.0 | 36: 7.5    | 34-35: 7.0
 * 32-33: 6.5 | 30-31: 6.0 | 27-29: 5.5 | 23-26: 5.0 | 19-22: 4.5
 * 15-18: 4.0 | 12-14: 3.5 | 8-11: 3.0  | 5-7: 2.5   | 2-4: 2.0
 * 1: 1.0     | 0: 0.0
 */
export function getGeneralReadingBand(rawScore: number, totalQuestions: number = 40): number {
  if (rawScore <= 0 || totalQuestions <= 0) return 0.0;

  const normalized = totalQuestions === 40 
    ? Math.round(rawScore) 
    : Math.round((rawScore / totalQuestions) * 40);

  if (normalized >= 40) return 9.0;
  if (normalized >= 39) return 8.5;
  if (normalized >= 37) return 8.0;
  if (normalized >= 36) return 7.5;
  if (normalized >= 34) return 7.0;
  if (normalized >= 32) return 6.5;
  if (normalized >= 30) return 6.0;
  if (normalized >= 27) return 5.5;
  if (normalized >= 23) return 5.0;
  if (normalized >= 19) return 4.5;
  if (normalized >= 15) return 4.0;
  if (normalized >= 12) return 3.5;
  if (normalized >= 8) return 3.0;
  if (normalized >= 5) return 2.5;
  if (normalized >= 2) return 2.0;
  if (normalized >= 1) return 1.0;
  return 0.0;
}

/**
 * Official IELTS Listening Band Conversion (out of 40 raw score, both Academic & General):
 * 39-40: 9.0 | 37-38: 8.5 | 35-36: 8.0 | 32-34: 7.5 | 30-31: 7.0
 * 26-29: 6.5 | 23-25: 6.0 | 18-22: 5.5 | 16-17: 5.0 | 13-15: 4.5
 * 11-12: 4.0 | 8-10: 3.5  | 6-7: 3.0   | 4-5: 2.5   | 2-3: 2.0
 * 1: 1.0     | 0: 0.0
 *
 * Source: Official IELTS / IDP / British Council Listening Band Score Conversion Table
 */
export function getListeningBand(rawScore: number, totalQuestions: number = 40): number {
  if (rawScore <= 0 || totalQuestions <= 0) return 0.0;

  const normalized = totalQuestions === 40
    ? Math.round(rawScore)
    : Math.round((rawScore / totalQuestions) * 40);

  if (normalized >= 39) return 9.0;
  if (normalized >= 37) return 8.5;
  if (normalized >= 35) return 8.0;
  if (normalized >= 32) return 7.5;
  if (normalized >= 30) return 7.0;
  if (normalized >= 26) return 6.5;
  if (normalized >= 23) return 6.0;
  if (normalized >= 18) return 5.5;
  if (normalized >= 16) return 5.0;
  if (normalized >= 13) return 4.5;
  if (normalized >= 11) return 4.0;
  if (normalized >= 8) return 3.5;
  if (normalized >= 6) return 3.0;
  if (normalized >= 4) return 2.5;
  if (normalized >= 2) return 2.0;
  if (normalized >= 1) return 1.0;
  return 0.0;
}

/**
 * Official IELTS Speaking & Writing Rounding Convention:
 * The average of the four sub-scores is calculated.
 * - If the average ends in .25, it rounds UP to the next half band (e.g., 6.25 -> 6.5).
 * - If the average ends in .75, it rounds UP to the next whole band (e.g., 6.75 -> 7.0).
 * - If the average ends in .125 or .375 etc., it rounds to the closest half or whole band.
 */
export function roundIeltsBand(rawAvg: number): number {
  if (!Number.isFinite(rawAvg) || rawAvg <= 0) return 0.0;
  const clamped = Math.min(9.0, Math.max(0.0, rawAvg));
  // Guard against IEEE-754 precision issues near .25 / .75 boundaries
  const stabilized = Math.round(clamped * 10000) / 10000;
  const intPart = Math.floor(stabilized);
  const frac = stabilized - intPart;

  if (frac < 0.25) {
    return intPart;
  } else if (frac < 0.75) {
    return Math.min(9.0, intPart + 0.5);
  } else {
    return Math.min(9.0, intPart + 1.0);
  }
}

export function calculateOverallBandFromCriteria(
  criteria: [number, number, number, number]
): number {
  const sum = criteria.reduce((a, b) => a + b, 0);
  if (sum === 0) return 0.0;
  return roundIeltsBand(sum / 4);
}

/**
 * Official IELTS Writing Overall Band Calculation:
 * Task 2 carries twice the weight of Task 1:
 *   Overall = (Task 1 + 2 * Task 2) / 3
 * Rounded to the nearest 0.5 band using official IELTS rounding rules.
 */
export function calculateWeightedWritingBand(
  task1Band: number,
  task2Band: number
): number {
  const t1 = Number.isFinite(task1Band) ? Math.max(0, Math.min(9, task1Band)) : 0;
  const t2 = Number.isFinite(task2Band) ? Math.max(0, Math.min(9, task2Band)) : 0;
  if (t1 === 0 && t2 === 0) return 0.0;
  return roundIeltsBand((t1 + 2 * t2) / 3);
}

export interface EvaluateAnswerOptions {
  /** Strict maximum word count allowed (hyphenated words count as 1 word per official IELTS rules). */
  maxWords?: number;
  /** Whether a numeric token/spelled-out number is permitted in addition to the word limit ("AND/OR A NUMBER"). */
  allowNumber?: boolean;
  /** Optional question type for strict TFNG vs YNNG validation. */
  questionType?: string;
}

const NUMBER_WORD_SET = new Set([
  'zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten',
  'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen',
  'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety',
  'hundred', 'thousand', 'million'
]);

/**
 * Counts words according to official IELTS rules:
 * - Hyphenated compounds (e.g., "well-known", "diamond-shaped") count as 1 word.
 * - Articles ("a", "an", "the") DO count as words.
 * - When `allowNumber` is true, pure numeric figures (e.g. "1998", "£70", "40%", "3:30") do not consume word slots.
 */
export function countIeltsAnswerWords(raw: string, allowNumber: boolean = false): number {
  const trimmed = String(raw || '').trim();
  if (!trimmed) return 0;

  if (allowNumber && parseNumberFromText(trimmed) !== null) {
    // Pure number expression (including spelled-out numbers like "one thousand five hundred")
    const stripped = trimmed
      .toLowerCase()
      .replace(/[£$€%,.:;()\-]/g, ' ')
      .split(/\s+/)
      .filter(Boolean);
    const hasNonNumberUnitWord = stripped.some(
      tok => !/^\d+$/.test(tok) && !NUMBER_WORD_SET.has(tok) && tok !== 'and' && tok !== 'a' && tok !== 'half' && tok !== 'p' && tok !== 'am' && tok !== 'pm'
    );
    if (!hasNonNumberUnitWord) return 0;
  }

  const tokens = trimmed.split(/\s+/).filter(Boolean);
  let count = 0;
  for (const token of tokens) {
    const cleaned = token.replace(/^[^\w£$€]+|[^\w%]+$/g, '');
    if (!cleaned) continue;
    if (allowNumber && /^[£$€]?\d+(?:[,.:\/]\d+)*[%p]?$/i.test(cleaned)) {
      continue;
    }
    count++;
  }
  return count;
}

const NUMBER_TO_WORD: Record<number, string> = {
  1: 'ONE',
  2: 'TWO',
  3: 'THREE',
  4: 'FOUR',
  5: 'FIVE',
  6: 'SIX',
  7: 'SEVEN',
  8: 'EIGHT'
};

/**
 * Derives the effective word-limit instruction and enforcement limit for completion/short-answer items
 * so legacy answer keys in the library remain valid while extra words are still strictly penalized.
 */
export function getEffectiveQuestionWordLimit(
  questionType: string,
  correctAnswer: string | string[]
): { maxWords: number; allowNumber: boolean; label: string; exceedsDefaultLabel: boolean } | null {
  if (
    questionType !== 'fill_blank' &&
    questionType !== 'summary_completion' &&
    questionType !== 'short_answer'
  ) {
    return null;
  }
  const defaultLimit = questionType === 'short_answer' ? 3 : 2;
  const allowNumber = questionType !== 'summary_completion';
  const candidates = (Array.isArray(correctAnswer) ? correctAnswer : [correctAnswer]).filter(Boolean);
  const keyWordCounts = candidates.map(c => countIeltsAnswerWords(String(c), allowNumber));
  const minKeyWords = keyWordCounts.length > 0 ? Math.min(...keyWordCounts) : 0;
  const maxWords = Math.max(defaultLimit, minKeyWords);
  const exceedsDefaultLabel = minKeyWords > defaultLimit;
  const wordLabel = NUMBER_TO_WORD[maxWords] || String(maxWords);
  const suffix = allowNumber ? ' AND/OR A NUMBER' : '';
  const verb =
    questionType === 'summary_completion'
      ? 'Complete the summary with'
      : questionType === 'short_answer'
        ? 'Answer using'
        : 'Complete with';
  return {
    maxWords,
    allowNumber,
    exceedsDefaultLabel,
    label: `${verb} NO MORE THAN ${wordLabel} ${maxWords === 1 ? 'WORD' : 'WORDS'}${suffix}:`
  };
}

/**
 * Rigorous answer evaluation matching official IELTS test-checking rules:
 * - Case-insensitive and whitespace-normalized
 * - Zero tolerance for spelling errors (no partial credit)
 * - Strict separation between TRUE/FALSE/NOT GIVEN and YES/NO/NOT GIVEN
 * - Optional strict word-limit enforcement (articles count toward word limit; hyphenated = 1 word)
 * - Numeric equivalence (figures vs words) with conflicting-unit rejection ("2 weeks" != "2 hours")
 * - Time format equivalence (07:00 vs 7:00, 15:30 vs 3:30 pm)
 * - Safe alphanumeric/hyphen code matching (never merges unrelated words like "catdog" == "cat dog")
 */
export function evaluateAnswer(
  userAnswer: string | undefined | null,
  correctAnswer: string | string[],
  options?: EvaluateAnswerOptions
): boolean {
  if (!userAnswer) return false;
  const rawUser = String(userAnswer).trim();
  if (!rawUser) return false;

  const allowNumber = Boolean(options?.allowNumber);
  if (typeof options?.maxWords === 'number' && options.maxWords > 0) {
    const userWordCount = countIeltsAnswerWords(rawUser, allowNumber);
    if (userWordCount > options.maxWords) {
      return false;
    }
  }

  const cleanUser = cleanAnswerString(rawUser);
  if (!cleanUser) return false;

  const validAnswers = Array.isArray(correctAnswer) ? correctAnswer : [correctAnswer];

  for (const target of validAnswers) {
    if (!target) continue;
    const rawTarget = String(target).trim();
    const cleanTarget = cleanAnswerString(rawTarget);
    if (!cleanTarget) continue;

    // 1. Direct match (normalized)
    if (cleanUser === cleanTarget) return true;

    // 2. Leading article flexibility only when no word limit is violated
    if (stripLeadingArticle(cleanUser) === stripLeadingArticle(cleanTarget)) {
      if (typeof options?.maxWords === 'number' && options.maxWords > 0) {
        if (countIeltsAnswerWords(rawUser, allowNumber) <= options.maxWords) {
          return true;
        }
      } else {
        return true;
      }
    }

    // 3. True / False / Not Given strictly separated from Yes / No / Not Given
    if (isTrueFalseMatch(cleanUser, cleanTarget, options?.questionType)) return true;

    // 4. Strict multiple choice letter/option comparison (NEVER matches generic words by first letter)
    if (isMultipleChoiceMatch(rawUser, rawTarget)) return true;

    // 5. Official IELTS Number equivalence with conflicting-unit rejection
    if (isNumericEquivalent(rawUser, rawTarget)) return true;

    // 6. Time format equivalence (e.g. "07:00" vs "7:00", "15:30" vs "3:30 pm")
    if (isTimeMatch(rawUser, rawTarget)) return true;

    // 7. Alphanumeric code or hyphenated compound match (e.g. "ED-4" vs "ED4", "DIAMOND-SHAPED" vs "DIAMOND SHAPED")
    if (isNumericOrCodeMatch(rawUser, rawTarget, cleanUser, cleanTarget)) return true;
  }

  return false;
}

function cleanAnswerString(val: string): string {
  return val
    .trim()
    .toLowerCase()
    .replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?"'\u2018\u2019\u201C\u201D]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function stripLeadingArticle(s: string): string {
  return s.replace(/^(the|a|an)\s+/i, '').trim();
}

const NUMBER_WORDS: Record<string, number> = {
  'zero': 0, 'one': 1, 'two': 2, 'three': 3, 'four': 4, 'five': 5,
  'six': 6, 'seven': 7, 'eight': 8, 'nine': 9, 'ten': 10,
  'eleven': 11, 'twelve': 12, 'thirteen': 13, 'fourteen': 14, 'fifteen': 15,
  'sixteen': 16, 'seventeen': 17, 'eighteen': 18, 'nineteen': 19,
  'twenty': 20, 'thirty': 30, 'forty': 40, 'fifty': 50,
  'sixty': 60, 'seventy': 70, 'eighty': 80, 'ninety': 90,
  'hundred': 100, 'thousand': 1000
};

type UnitCategory =
  | 'currency_major'
  | 'currency_minor'
  | 'percent'
  | 'degrees'
  | 'hour'
  | 'week'
  | 'day'
  | 'month'
  | 'year'
  | 'minute'
  | 'item'
  | 'book';

function extractUnitCategory(text: string): UnitCategory | null {
  const s = text.toLowerCase();
  if (/[£$€]|\b(pounds?|dollars?|euros?)\b/.test(s)) return 'currency_major';
  if (/\b(pence|cents?)\b|\d+\s*p\b/.test(s)) return 'currency_minor';
  if (/%|\bpercent\b|\bper\s+cent\b/.test(s)) return 'percent';
  if (/°|\bdegrees?\b/.test(s)) return 'degrees';
  if (/\bhours?\b/.test(s)) return 'hour';
  if (/\bweeks?\b/.test(s)) return 'week';
  if (/\bdays?\b/.test(s)) return 'day';
  if (/\bmonths?\b/.test(s)) return 'month';
  if (/\byears?\b/.test(s)) return 'year';
  if (/\bminutes?\b/.test(s)) return 'minute';
  if (/\bitems?\b/.test(s)) return 'item';
  if (/\bbooks?\b/.test(s)) return 'book';
  return null;
}

export function parseNumberFromText(text: string): number | null {
  if (!text) return null;
  let s = text.toLowerCase().trim();
  s = s.replace(/,/g, '');
  s = s.replace(/[£$€]/g, ' ');
  s = s.replace(/(\d+)p\b/g, '$1');
  s = s.replace(/\b(pounds|pound|dollars|dollar|euros|euro|pence|cents|cent|p|degrees|degree|hours|hour|weeks|week|days|day|months|month|years|year|percent|per cent|%|items|item|books|book|minutes|minute)\b/g, ' ');
  s = s.replace(/[-]/g, ' ');
  s = s.replace(/\s+/g, ' ').trim();

  // Pure digits or decimal
  if (/^\d+(\.\d+)?$/.test(s)) {
    return parseFloat(s);
  }

  // Fraction like "37 1/2"
  const fracMatch = s.match(/^(\d+)\s+1\/2$/);
  if (fracMatch) {
    return parseInt(fracMatch[1], 10) + 0.5;
  }
  if (s === '1/2' || s === 'half' || s === 'a half') {
    return 0.5;
  }

  // Mixed phrase with "and a half"
  let hasHalf = false;
  if (s.includes('and a half') || s.includes('and half')) {
    hasHalf = true;
    s = s.replace('and a half', '').replace('and half', '').trim();
  }

  const tokens = s.split(/\s+/).filter(Boolean);
  if (tokens.length === 0) return null;

  let total = 0;
  let current = 0;
  let parsedAny = false;

  for (const token of tokens) {
    if (token === 'and' || token === 'a') continue;

    if (/^\d+(\.\d+)?$/.test(token)) {
      current += parseFloat(token);
      parsedAny = true;
    } else if (NUMBER_WORDS[token] !== undefined) {
      const val = NUMBER_WORDS[token];
      parsedAny = true;
      if (val === 1000) {
        current = (current === 0 ? 1 : current) * 1000;
        total += current;
        current = 0;
      } else if (val === 100) {
        current = (current === 0 ? 1 : current) * 100;
      } else {
        current += val;
      }
    } else {
      return null;
    }
  }

  total += current;
  if (!parsedAny) return null;
  if (hasHalf) total += 0.5;
  return total;
}

function isNumericEquivalent(user: string, target: string): boolean {
  const userNum = parseNumberFromText(user);
  const targetNum = parseNumberFromText(target);
  if (userNum === null || targetNum === null) return false;
  if (Math.abs(userNum - targetNum) >= 0.001) return false;

  // Reject conflicting explicit units (e.g., "2 weeks" vs "2 hours", "40p" vs "£40", "50%" vs "50 degrees")
  const userUnit = extractUnitCategory(user);
  const targetUnit = extractUnitCategory(target);
  if (userUnit && targetUnit && userUnit !== targetUnit) {
    return false;
  }
  return true;
}

function isTimeMatch(user: string, target: string): boolean {
  const normalizeTime = (t: string): string | null => {
    const clean = t.toLowerCase().trim().replace(/\./g, ':');
    // Match HH:MM
    const match24 = clean.match(/^0?(\d{1,2}):(\d{2})$/);
    if (match24) {
      const h = parseInt(match24[1], 10);
      const m = parseInt(match24[2], 10);
      if (h > 23 || m > 59) return null;
      return `${h}:${match24[2]}`;
    }
    // Match 12h with am/pm: "7:00 am", "7 am", "7am"
    const match12 = clean.match(/^0?(\d{1,2})(?::(\d{2}))?\s*(am|pm)$/);
    if (match12) {
      let h = parseInt(match12[1], 10);
      const m = match12[2] || '00';
      const period = match12[3];
      if (h < 1 || h > 12 || parseInt(m, 10) > 59) return null;
      if (period === 'pm' && h < 12) h += 12;
      if (period === 'am' && h === 12) h = 0;
      return `${h}:${m}`;
    }
    return null;
  };

  const normUser = normalizeTime(user);
  const normTarget = normalizeTime(target);
  return Boolean(normUser && normTarget && normUser === normTarget);
}

/**
 * Official IELTS Rule: TRUE/FALSE/NOT GIVEN (factual information) and YES/NO/NOT GIVEN (writer's views/claims)
 * are strictly separate question types and are NOT interchangeable.
 */
function isTrueFalseMatch(user: string, target: string, questionType?: string): boolean {
  const tfngMap: Record<string, string> = {
    't': 'true',
    'true': 'true',
    'f': 'false',
    'false': 'false',
    'ng': 'not given',
    'not given': 'not given',
    'notgiven': 'not given'
  };
  const ynngMap: Record<string, string> = {
    'y': 'yes',
    'yes': 'yes',
    'n': 'no',
    'no': 'no',
    'ng': 'not given',
    'not given': 'not given',
    'notgiven': 'not given'
  };

  if (questionType === 'true_false_not_given') {
    const u = tfngMap[user];
    const t = tfngMap[target];
    return Boolean(u && t && u === t);
  }
  if (questionType === 'yes_no_not_given') {
    const u = ynngMap[user];
    const t = ynngMap[target];
    return Boolean(u && t && u === t);
  }

  // Even without explicit questionType, never cross-match YES/NO with TRUE/FALSE
  if (tfngMap[target] && tfngMap[target] !== 'not given') {
    return tfngMap[user] === tfngMap[target];
  }
  if (ynngMap[target] && ynngMap[target] !== 'not given') {
    return ynngMap[user] === ynngMap[target];
  }
  if (tfngMap[target] === 'not given' || ynngMap[target] === 'not given') {
    return tfngMap[user] === 'not given' || ynngMap[user] === 'not given';
  }
  return false;
}

function isMultipleChoiceMatch(user: string, target: string): boolean {
  const validLetters = new Set(['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h']);
  const extractChoice = (s: string): string | null => {
    const trimmed = s.trim().toLowerCase();
    if (trimmed.length === 1 && validLetters.has(trimmed)) return trimmed;
    // Matches option format like "b.", "b)", "b:", "b - option"
    const match = trimmed.match(/^([a-h])[\s\.\:\)\-]+/i);
    if (match) return match[1].toLowerCase();
    return null;
  };

  const userChoice = extractChoice(user);
  const targetChoice = extractChoice(target);

  // Only match when both indicate a multiple-choice option letter,
  // or one is a single-letter option and the other explicitly starts with that option letter.
  if (userChoice && targetChoice) {
    return userChoice === targetChoice;
  }
  return false;
}

/**
 * Only strips spaces/hyphens for genuine alphanumeric codes (e.g., ED-4 vs ED4, H-4 vs H4)
 * or hyphenated compounds (e.g., diamond-shaped vs diamond shaped). Never merges arbitrary words ("catdog" != "cat dog").
 */
function isNumericOrCodeMatch(
  rawUser: string,
  rawTarget: string,
  cleanUser: string,
  cleanTarget: string
): boolean {
  const hasDigit = /\d/.test(rawUser) || /\d/.test(rawTarget);
  const hasHyphen = /-/.test(rawUser) || /-/.test(rawTarget);
  if (!hasDigit && !hasHyphen) return false;

  const userCompact = cleanUser.replace(/[^a-z0-9]/g, '');
  const targetCompact = cleanTarget.replace(/[^a-z0-9]/g, '');
  return Boolean(userCompact.length >= 2 && targetCompact.length >= 2 && userCompact === targetCompact);
}

/**
 * Returns CEFR descriptor and official IELTS user level based on band score.
 */
export function getIeltsBandDescriptor(band: number): { label: string; cefr: string } {
  if (band >= 9.0) return { label: 'Expert User', cefr: 'C2' };
  if (band >= 8.0) return { label: 'Very Good User', cefr: 'C1/C2' };
  if (band >= 7.0) return { label: 'Good User', cefr: 'C1' };
  if (band >= 6.0) return { label: 'Competent User', cefr: 'B2' };
  if (band >= 5.0) return { label: 'Modest User', cefr: 'B1' };
  if (band >= 4.0) return { label: 'Limited User', cefr: 'B1' };
  if (band >= 3.0) return { label: 'Extremely Limited User', cefr: 'A2' };
  if (band >= 2.0) return { label: 'Intermittent User', cefr: 'A1' };
  if (band >= 1.0) return { label: 'Non-User', cefr: 'A0' };
  return { label: 'Did Not Attempt / Zero Score', cefr: 'N/A' };
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ListeningChunk {
  index: number;
  speaker: string;
  text: string;
  pitch: number;
  weight: number;
  cumulativeStartWeight: number;
  questionNumber?: number;
}

export type AudioPlaybackStatus =
  | 'idle'
  | 'playing'
  | 'paused'
  | 'recovering'
  | 'completed'
  | 'error';

const KNOWN_PLACEHOLDER_AUDIO_URLS = [
  'cdn.freesound.org/previews/387/387232_1474204-lq.mp3'
];

export function isRealAudioUrl(url?: string): boolean {
  if (!url || typeof url !== 'string') return false;
  const trimmed = url.trim();
  if (!trimmed) return false;
  return !KNOWN_PLACEHOLDER_AUDIO_URLS.some(placeholder => trimmed.includes(placeholder));
}

export function formatAudioTime(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(Number.isFinite(totalSeconds) ? totalSeconds : 0));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${mins < 10 ? '0' : ''}${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

/**
 * Splits a single long sentence into <= maxLen character segments at natural boundaries
 * to prevent Chrome/Windows SpeechSynthesis from silently freezing on long utterances (~15s limit).
 */
export function splitTextSafely(text: string, maxLen: number = 155): string[] {
  const cleaned = text.replace(/\s+/g, ' ').trim();
  if (!cleaned) return [];
  if (cleaned.length <= maxLen) return [cleaned];

  const segments: string[] = [];
  let remaining = cleaned;

  while (remaining.length > maxLen) {
    const slice = remaining.slice(0, maxLen + 1);
    let splitAt = -1;

    // Prefer sentence punctuation, then clause punctuation, then whitespace
    for (const punct of ['. ', '! ', '? ', '; ', ': ', ', ', '—', ' - ']) {
      const idx = slice.lastIndexOf(punct);
      const endOffset = idx + punct.trimEnd().length;
      if (idx >= Math.floor(maxLen * 0.45) && endOffset <= maxLen) {
        splitAt = endOffset;
        break;
      }
    }

    if (splitAt <= 0 || splitAt > maxLen) {
      const spaceIdx = slice.lastIndexOf(' ');
      splitAt = spaceIdx >= Math.floor(maxLen * 0.4) && spaceIdx <= maxLen ? spaceIdx : maxLen;
    }

    const head = remaining.slice(0, splitAt).trim();
    if (head) segments.push(head);
    remaining = remaining.slice(splitAt).trim();
  }

  if (remaining) segments.push(remaining);
  return segments;
}

/**
 * Splits a spoken dialogue turn into sentences without falsely splitting after
 * titles/honorifics (Dr., Mr., Mrs., Ms., Prof.) or abbreviations.
 */
function splitIntoSentencesSafe(spokenLine: string): string[] {
  const DOT_PLACEHOLDER = '__ABBR_DOT__';
  const protectedLine = spokenLine.replace(
    /\b(Dr|Mr|Mrs|Ms|Prof|Sr|Jr|St|No|Fig|approx|vs|etc|e\.g|i\.e)\./gi,
    (_, abbr) => `${abbr}${DOT_PLACEHOLDER}`
  );

  return protectedLine
    .split(/(?<=[.!?])\s+/)
    .map(s => s.split(DOT_PLACEHOLDER).join('.').trim())
    .filter(Boolean);
}

/**
 * Converts a listening section transcript into speaker-aware short utterances,
 * stripping [[Q#]] question cue markers from spoken text while retaining cue metadata.
 */
export function buildListeningChunks(transcript: string, fallbackText?: string): ListeningChunk[] {
  const rawSource = (transcript || fallbackText || '').trim();
  if (!rawSource) return [];

  const lines = rawSource
    .split(/\r?\n+/)
    .map(l => l.trim())
    .filter(Boolean);

  const speakerPitches = new Map<string, number>();
  const pitchPool = [1.0, 1.07, 0.93, 1.12];

  const rawSegments: { speaker: string; text: string; pitch: number; questionNumber?: number }[] = [];

  for (const line of lines) {
    // Skip bracketed track metadata headers such as "[Audio Track 1 - Section 1: ...]"
    if (/^\[.*\]$/.test(line)) {
      continue;
    }

    let lineQuestionNumber: number | undefined;
    const cueMatch = line.match(/\[\[Q(\d+)\]\]/i);
    if (cueMatch) {
      lineQuestionNumber = parseInt(cueMatch[1], 10);
    }

    // Strip any [[Q#]] markers so TTS never speaks cue metadata aloud
    const cleanedLine = line.replace(/\[\[Q\d+\]\]/gi, '').replace(/\s+/g, ' ').trim();
    if (!cleanedLine) continue;

    const speakerMatch = cleanedLine.match(/^([A-Za-z][A-Za-z0-9.\s'-]{1,30}):\s+(.+)$/);
    let speaker = 'Narrator';
    let spokenLine = cleanedLine;

    if (speakerMatch) {
      speaker = speakerMatch[1].trim();
      spokenLine = speakerMatch[2].trim();
    }

    if (!speakerPitches.has(speaker)) {
      speakerPitches.set(speaker, pitchPool[speakerPitches.size % pitchPool.length]);
    }
    const pitch = speakerPitches.get(speaker) || 1.0;

    // Split on true sentence endings first, then enforce max chunk length <= 155 chars
    const sentences = splitIntoSentencesSafe(spokenLine);

    for (const sentence of sentences) {
      const subParts = splitTextSafely(sentence, 155);
      for (const part of subParts) {
        const prev = rawSegments[rawSegments.length - 1];
        // Merge tiny trailing/orphan fragments with previous chunk of same speaker & same question cue
        if (
          prev &&
          prev.speaker === speaker &&
          prev.questionNumber === lineQuestionNumber &&
          part.length < 24 &&
          prev.text.length + 1 + part.length <= 155
        ) {
          prev.text = `${prev.text} ${part}`;
        } else {
          rawSegments.push({ speaker, text: part, pitch, questionNumber: lineQuestionNumber });
        }
      }
    }
  }

  // Fallback if all lines were bracket headers
  if (rawSegments.length === 0 && fallbackText) {
    for (const part of splitTextSafely(fallbackText, 155)) {
      rawSegments.push({ speaker: 'Narrator', text: part, pitch: 1.0 });
    }
  }

  let cumulative = 0;
  return rawSegments.map((seg, idx) => {
    const weight = Math.max(12, seg.text.length);
    const chunk: ListeningChunk = {
      index: idx,
      speaker: seg.speaker,
      text: seg.text,
      pitch: seg.pitch,
      weight,
      cumulativeStartWeight: cumulative,
      ...(seg.questionNumber !== undefined ? { questionNumber: seg.questionNumber } : {})
    };
    cumulative += weight;
    return chunk;
  });
}

export function getTotalChunkWeight(chunks: ListeningChunk[]): number {
  if (chunks.length === 0) return 0;
  const last = chunks[chunks.length - 1];
  return last.cumulativeStartWeight + last.weight;
}

export const LISTENING_SPEECH_RATE = 0.89;
export const NARRATOR_SPEECH_RATE = 0.91;

/**
 * Returns realistic conversational pause duration (ms) between consecutive speech chunks:
 * - Speaker change: ~580ms natural conversational turn pause
 * - New question cue (same speaker): ~460ms orienting beat
 * - Same speaker sentence continuation: ~260ms natural breath pause
 */
export function getInterChunkPauseMs(currentChunk?: ListeningChunk, nextChunk?: ListeningChunk): number {
  if (!currentChunk || !nextChunk) return 260;
  if (currentChunk.speaker !== nextChunk.speaker) return 580;
  if (
    nextChunk.questionNumber !== undefined &&
    nextChunk.questionNumber !== currentChunk.questionNumber
  ) {
    return 460;
  }
  return 260;
}

/**
 * Estimates realistic playback duration in seconds for chunked speech synthesis
 * including natural inter-turn pauses so elapsedSeconds, totalDurationSeconds,
 * and progressPercent stay synchronized.
 */
export function estimateSpeechDurationSeconds(
  chunks: ListeningChunk[],
  rate: number = LISTENING_SPEECH_RATE
): number {
  if (!Array.isArray(chunks) || chunks.length === 0) return 0;
  const safeRate = Math.max(0.5, Math.min(2.0, rate));
  const totalSec = chunks.reduce((acc, chunk, idx) => {
    const spokenSec = (Math.max(8, chunk.text.length) * 0.072) / safeRate;
    const pauseGapSec =
      idx < chunks.length - 1
        ? getInterChunkPauseMs(chunk, chunks[idx + 1]) / 1000
        : 0.2;
    return acc + spokenSec + pauseGapSec;
  }, 0);
  return Math.max(10, Math.round(totalSec));
}

/**
 * Estimates expected maximum duration (ms) for a speech chunk before the watchdog
 * treats it as frozen/stalled.
 */
export function getChunkStallTimeoutMs(chunkText: string, rate: number = 0.96): number {
  const safeRate = Math.max(0.5, Math.min(2.0, rate));
  const estimatedMs = ((Math.max(15, chunkText.length) * 85) / safeRate) * 2.2 + 6500;
  return Math.max(14000, Math.min(35000, Math.round(estimatedMs)));
}

/**
 * Computes smooth 0-100 progress across chunks without jumping backward.
 */
export function calculateChunkProgressPercent(
  chunks: ListeningChunk[],
  currentIndex: number,
  chunkElapsedMs: number,
  status: AudioPlaybackStatus,
  previousPercent: number = 0
): number {
  if (status === 'completed') return 100;
  if (status === 'idle' && previousPercent === 0) return 0;
  const totalWeight = getTotalChunkWeight(chunks);
  if (totalWeight <= 0) return previousPercent;

  if (currentIndex >= chunks.length) return 100;
  const current = chunks[Math.max(0, currentIndex)];
  if (!current) return previousPercent;

  const estChunkMs = Math.max(1200, current.text.length * 72);
  const intraRatio = Math.min(0.92, Math.max(0, chunkElapsedMs / estChunkMs));
  const coveredWeight = current.cumulativeStartWeight + current.weight * intraRatio;
  const pct = Math.min(99, Math.max(0, Math.round((coveredWeight / totalWeight) * 1000) / 10));

  return Math.max(previousPercent, pct);
}

/**
 * Orders available English speech synthesis voices, prioritizing en-GB/en-AU and local voices
 * for reliable Windows Chrome/Edge playback and clean voice fallback without dropping chunks.
 */
export function buildOrderedEnglishVoicePool(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice[] {
  if (!Array.isArray(voices) || voices.length === 0) return [];

  const englishVoices = voices.filter(v => (v.lang || '').toLowerCase().startsWith('en'));
  const pool = englishVoices.length > 0 ? englishVoices : voices;

  return [...pool].sort((a, b) => {
    const score = (v: SpeechSynthesisVoice) => {
      const lang = (v.lang || '').toLowerCase();
      let s = 0;
      if (lang.includes('gb') || lang.includes('au')) s += 4;
      else if (lang.startsWith('en')) s += 2;
      if (v.localService) s += 1;
      return s;
    };
    return score(b) - score(a);
  });
}

/**
 * Picks preferred English voices for Listening sections (British/Australian preferred).
 */
export function pickPreferredVoices(
  voices: SpeechSynthesisVoice[],
  fallbackOffset: number = 0
): {
  primary?: SpeechSynthesisVoice;
  secondary?: SpeechSynthesisVoice;
} {
  const ordered = buildOrderedEnglishVoicePool(voices);
  if (ordered.length === 0) return {};

  const primaryIdx = Math.abs(fallbackOffset) % ordered.length;
  const primary = ordered[primaryIdx];
  const secondary = ordered[(primaryIdx + 1) % ordered.length] || primary;

  return { primary, secondary };
}

export type ListeningExamStage =
  | 'idle'
  | 'intro'
  | 'reading_prep'
  | 'starting_recording'
  | 'playing_section'
  | 'outro_transition'
  | 'checking_answers'
  | 'final_review';

export const LISTENING_SECTION_PREP_SECONDS = 30;
export const LISTENING_SECTION_CHECK_SECONDS = 30;
export const LISTENING_FINAL_REVIEW_SECONDS = 120;

const KNOWN_FEMALE_VOICE_KEYWORDS = [
  'female',
  'woman',
  'libby',
  'sonia',
  'maisie',
  'hazel',
  'susan',
  'serena',
  'martha',
  'kate',
  'catherine',
  'stephanie',
  'samantha',
  'victoria',
  'karen',
  'zira',
  'aria',
  'jenny',
  'emma',
  'olivia',
  'clara',
  'tessa',
  'moira',
  'fiona',
  'ava',
  'allison',
  'claire',
  'google us english'
];

const KNOWN_MALE_VOICE_KEYWORDS = [
  'male',
  'man',
  'george',
  'ryan',
  'oliver',
  'arthur',
  'thomas',
  'daniel',
  'david',
  'mark',
  'guy',
  'james',
  'william',
  'liam',
  'connor',
  'christopher',
  'eric',
  'steffan',
  'roger',
  'andrew',
  'brian',
  'fred',
  'alex'
];

function containsVoiceKeyword(voiceNameLower: string, keyword: string): boolean {
  if (keyword.includes(' ')) {
    return voiceNameLower.includes(keyword);
  }
  const regex = new RegExp(`(^|[^a-z])${keyword}([^a-z]|$)`, 'i');
  return regex.test(voiceNameLower);
}

/**
 * Selects the clearest female English narrator voice available on the user's OS/browser
 * for official IELTS examiner announcements across sections 1–4.
 */
export function pickFemaleNarratorVoice(voices: SpeechSynthesisVoice[]): {
  voice?: SpeechSynthesisVoice;
  isConfirmedFemale: boolean;
} {
  if (!Array.isArray(voices) || voices.length === 0) {
    return { voice: undefined, isConfirmedFemale: false };
  }

  const ordered = buildOrderedEnglishVoicePool(voices);
  const scored = ordered.map(voice => {
    const nameLower = (voice.name || '').toLowerCase();
    const langLower = (voice.lang || '').toLowerCase();
    const matchesFemale = KNOWN_FEMALE_VOICE_KEYWORDS.some(k => containsVoiceKeyword(nameLower, k));
    const matchesMale =
      !matchesFemale && KNOWN_MALE_VOICE_KEYWORDS.some(k => containsVoiceKeyword(nameLower, k));

    let score = 0;
    if (nameLower.includes('female') || nameLower.includes('woman')) score += 20;
    if (matchesFemale) score += 15;
    if (matchesMale) score -= 25;
    if (langLower.includes('gb') || langLower.includes('au')) score += 4;
    else if (langLower.startsWith('en')) score += 2;
    if (voice.localService) score += 1;

    return { voice, score, isConfirmedFemale: matchesFemale && !matchesMale };
  });

  scored.sort((a, b) => b.score - a.score);
  const best = scored[0];
  return {
    voice: best?.voice,
    isConfirmedFemale: Boolean(best?.isConfirmedFemale)
  };
}

/**
 * Returns the canonical 10-question range (Q1-10, Q11-20, Q21-30, Q31-40) for a 0-based section index.
 */
export function getListeningQuestionRange(sectionIndex: number): { start: number; end: number } {
  const safeIndex = Math.max(0, Math.floor(sectionIndex));
  const start = safeIndex * 10 + 1;
  const end = safeIndex * 10 + 10;
  return { start, end };
}

/**
 * Generates authentic IELTS female narrator opening lines introducing the section,
 * context, question range, and 30-second question reading time.
 */
export function buildSectionIntroNarration(
  sectionNumber: number,
  totalSections: number = 4,
  audioScenario?: string
): string[] {
  const safeSection = Math.max(1, Math.min(totalSections, Math.floor(sectionNumber)));
  const { start, end } = getListeningQuestionRange(safeSection - 1);

  const rawLines: string[] = [];
  if (safeSection === 1) {
    rawLines.push('Welcome to the IELTS Listening test.');
    rawLines.push(
      'You will hear a number of different recordings, and you will have to answer questions on what you hear.'
    );
    rawLines.push(
      'There will be time for you to read the instructions and questions, and you will have a chance to check your work.'
    );
    rawLines.push('All the recordings will be played once only. The test is in four sections.');
    rawLines.push('Now turn to Section 1.');
  } else {
    rawLines.push(`IELTS Listening test. Section ${safeSection}.`);
  }

  const cleanedScenario = (audioScenario || '')
    .replace(/\[.*?\]/g, '')
    .replace(/\s+/g, ' ')
    .trim();

  if (cleanedScenario) {
    const withPeriod = /[.!?]$/.test(cleanedScenario) ? cleanedScenario : `${cleanedScenario}.`;
    rawLines.push(withPeriod);
  }

  rawLines.push(`In this section, answer Questions ${start} to ${end}.`);
  rawLines.push(`First, you have 30 seconds to look at Questions ${start} to ${end} before the recording begins.`);

  return rawLines.flatMap(line => splitTextSafely(line, 155));
}

/**
 * Short female narrator cue spoken right when the 30-second reading countdown reaches zero.
 */
export function buildSectionStartRecordingCue(sectionNumber: number): string[] {
  const safeSection = Math.max(1, Math.floor(sectionNumber));
  const { start, end } = getListeningQuestionRange(safeSection - 1);
  return splitTextSafely(`Now listen carefully and answer Questions ${start} to ${end}.`, 155);
}

/**
 * Generates authentic IELTS female narrator completion announcement at the end of a section
 * (announcing half-minute answer checking for Sections 1–3 before introducing the next section,
 * or final 2-minute review time after Section 4).
 */
export function buildSectionOutroNarration(sectionNumber: number, totalSections: number = 4): string[] {
  const safeSection = Math.max(1, Math.min(totalSections, Math.floor(sectionNumber)));
  const { start, end } = getListeningQuestionRange(safeSection - 1);

  if (safeSection < totalSections) {
    const nextRange = getListeningQuestionRange(safeSection);
    return [
      `That is the end of Section ${safeSection}.`,
      `You now have half a minute to check your answers for Questions ${start} to ${end}.`,
      `After checking your work, we will move to Section ${safeSection + 1}, Questions ${nextRange.start} to ${nextRange.end}.`
    ].flatMap(line => splitTextSafely(line, 155));
  }

  return [
    `That is the end of Section ${safeSection}, and the end of the Listening test.`,
    'You now have two minutes to check all your answers before submitting your test.'
  ].flatMap(line => splitTextSafely(line, 155));
}

/**
 * Estimates total duration in seconds for a full 4-section IELTS Listening examination
 * including section recordings, female examiner announcements, reading preparation,
 * post-section answer checking pauses, and final 2-minute answer review.
 */
export function estimateTotalListeningExamSeconds(
  sections: Array<{ transcript: string; audioScenario?: string }>
): number {
  const totalSections = Math.max(1, sections.length);
  let totalSec = 0;

  for (let i = 0; i < totalSections; i++) {
    const sec = sections[i];
    const chunks = buildListeningChunks(sec.transcript, sec.audioScenario);
    totalSec += estimateSpeechDurationSeconds(chunks, LISTENING_SPEECH_RATE);

    const introLines = buildSectionIntroNarration(i + 1, totalSections, sec.audioScenario);
    const cueLines = buildSectionStartRecordingCue(i + 1);
    const outroLines = buildSectionOutroNarration(i + 1, totalSections);
    for (const line of [...introLines, ...cueLines, ...outroLines]) {
      totalSec += (Math.max(8, line.length) * 0.072) / NARRATOR_SPEECH_RATE + 0.3;
    }

    totalSec += LISTENING_SECTION_PREP_SECONDS;
    if (i < totalSections - 1) {
      totalSec += LISTENING_SECTION_CHECK_SECONDS;
    }
  }

  totalSec += LISTENING_FINAL_REVIEW_SECONDS;
  return totalSections === 4 ? Math.max(30 * 60, Math.round(totalSec)) : Math.round(totalSec);
}

/**
 * Strict guard: listening recording audio may ONLY start once stage is playing_section
 * and the 30-second reading countdown has reached zero.
 */
export function shouldStartListeningRecording(
  stage: ListeningExamStage,
  prepSecondsRemaining: number
): boolean {
  return stage === 'playing_section' && prepSecondsRemaining <= 0;
}


/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SpeakingTest } from '../types';

export type SpeakingStage =
  | 'welcome'
  | 'part1'
  | 'part2_prep'
  | 'part2_speak'
  | 'part3'
  | 'review';

export type SpeakingRecordingStatus =
  | 'idle'
  | 'recording'
  | 'saving'
  | 'saved'
  | 'error';

export interface SpeakingQuestionStep {
  id: string;
  part: 1 | 2 | 3;
  topic: string;
  questionNumberInPart: number;
  totalQuestionsInPart: number;
  overallIndex: number;
  totalSteps: number;
  questionText: string;
  examinerIntro?: string;
  bulletPoints?: string[];
  isFollowUp: boolean;
  prepTimeSeconds?: number;
  speakTimeSeconds?: number;
}

export interface SpeakingResponseItem {
  stepId: string;
  part: 1 | 2 | 3;
  topic: string;
  questionText: string;
  status: SpeakingRecordingStatus;
  audioUrl?: string;
  audioBlob?: Blob;
  mimeType?: string;
  durationSeconds: number;
  transcript: string;
  transcribing?: boolean;
  errorMessage?: string;
}

export const SPEAKING_PART2_PREP_SECONDS = 60;
export const SPEAKING_PART2_MAX_SECONDS = 120;
export const SPEAKING_PART2_MIN_GUIDANCE_SECONDS = 60;

/**
 * Formats seconds as MM:SS using padded two-digit fields.
 */
export function formatSpeakingDuration(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(Number.isFinite(totalSeconds) ? totalSeconds : 0));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${mins < 10 ? '0' : ''}${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

/**
 * Builds the linear official 3-part IELTS Speaking step list from a SpeakingTest object.
 * Part 1 asks one question at a time across warm-up topics with natural follow-up pacing;
 * Part 2 presents the Cue Card with 1 minute prep + 1-2 minutes speaking;
 * Part 3 asks deeper abstract discussion questions one at a time.
 */
export function buildSpeakingSteps(test: SpeakingTest): SpeakingQuestionStep[] {
  const rawPart1: {
    topic: string;
    questionText: string;
    isFollowUp: boolean;
    examinerIntro?: string;
  }[] = [];

  (test.part1Prompts || []).forEach((group, groupIdx) => {
    const topicName = (group.topic || `Topic ${groupIdx + 1}`).trim();
    const qs = Array.isArray(group.questions) ? group.questions.filter(q => String(q || '').trim()) : [];
    qs.forEach((qText, qIdx) => {
      let examinerIntro: string | undefined;
      if (groupIdx === 0 && qIdx === 0) {
        examinerIntro = `Good day. Welcome to the IELTS Speaking test. In Part 1, I will ask you a few questions about yourself and everyday topics. Let us talk about ${topicName}.`;
      } else if (qIdx === 0) {
        examinerIntro = `Now let us move on to talk about ${topicName}.`;
      }
      rawPart1.push({
        topic: topicName,
        questionText: String(qText).trim(),
        isFollowUp: qIdx > 0,
        examinerIntro
      });
    });
  });

  const part2Prep = Math.max(30, Number(test.part2CueCard?.prepTimeSeconds) || SPEAKING_PART2_PREP_SECONDS);
  const part2Speak = Math.max(60, Number(test.part2CueCard?.speakTimeSeconds) || SPEAKING_PART2_MAX_SECONDS);

  const rawPart3Questions = Array.isArray(test.part3Discussion?.questions)
    ? test.part3Discussion.questions.map(q => String(q || '').trim()).filter(Boolean)
    : [];

  const totalSteps = rawPart1.length + 1 + rawPart3Questions.length;
  const steps: SpeakingQuestionStep[] = [];

  rawPart1.forEach((item, idx) => {
    steps.push({
      id: `p1_q${idx + 1}`,
      part: 1,
      topic: item.topic,
      questionNumberInPart: idx + 1,
      totalQuestionsInPart: rawPart1.length,
      overallIndex: steps.length,
      totalSteps,
      questionText: item.questionText,
      examinerIntro: item.examinerIntro,
      isFollowUp: item.isFollowUp
    });
  });

  steps.push({
    id: 'p2_cue_card',
    part: 2,
    topic: test.part2CueCard?.topic || 'Individual Long Turn',
    questionNumberInPart: 1,
    totalQuestionsInPart: 1,
    overallIndex: steps.length,
    totalSteps,
    questionText: test.part2CueCard?.topic || 'Describe the topic on your cue card.',
    bulletPoints: Array.isArray(test.part2CueCard?.bulletPoints)
      ? test.part2CueCard.bulletPoints.map(b => String(b).trim()).filter(Boolean)
      : [],
    examinerIntro:
      'Now we will move on to Part 2. I am going to give you a topic card, and I would like you to talk about it for one to two minutes. Before you speak, you have one minute to prepare.',
    isFollowUp: false,
    prepTimeSeconds: part2Prep,
    speakTimeSeconds: part2Speak
  });

  const part3Topic = (test.part3Discussion?.topic || 'In-Depth Discussion').trim();
  rawPart3Questions.forEach((qText, idx) => {
    steps.push({
      id: `p3_q${idx + 1}`,
      part: 3,
      topic: part3Topic,
      questionNumberInPart: idx + 1,
      totalQuestionsInPart: rawPart3Questions.length,
      overallIndex: steps.length,
      totalSteps,
      questionText: qText,
      examinerIntro:
        idx === 0
          ? `Thank you. Now, in Part 3, let us discuss some broader ideas related to ${part3Topic}.`
          : undefined,
      isFollowUp: idx > 0
    });
  });

  return steps;
}

/**
 * Generates clear, concise student-friendly voice line for the examiner to read for a step.
 */
export function buildExaminerSpokenPrompt(step: SpeakingQuestionStep, includePartIntro: boolean = true): string {
  const parts: string[] = [];
  if (includePartIntro && step.examinerIntro) {
    parts.push(step.examinerIntro);
  }

  if (step.part === 2) {
    parts.push(`Here is your topic: ${step.questionText}.`);
    if (step.bulletPoints && step.bulletPoints.length > 0) {
      parts.push(`Please cover these points: ${step.bulletPoints.join('; ')}.`);
    }
    parts.push('Your one minute preparation time begins now.');
  } else {
    parts.push(step.questionText);
  }

  return parts.join(' ').replace(/\s+/g, ' ').trim();
}

/**
 * Verifies strictly that a response has actually been recorded and saved.
 * Prevents silently skipping or losing student recordings.
 */
export function isResponseSaved(item?: SpeakingResponseItem): boolean {
  if (!item || item.status !== 'saved') return false;
  const hasDuration = Number(item.durationSeconds) > 0;
  const hasAudioArtifact = Boolean(item.audioUrl) || Boolean(item.audioBlob);
  return hasDuration && hasAudioArtifact;
}

/**
 * Guard determining whether the candidate may advance to the next question or finish.
 */
export function canAdvanceSpeakingStep(
  step: SpeakingQuestionStep | undefined,
  item?: SpeakingResponseItem
): { allowed: boolean; reason?: string } {
  if (!step) {
    return { allowed: false, reason: 'No active question selected.' };
  }
  if (!item || item.status === 'idle') {
    return {
      allowed: false,
      reason: 'Please record and save your spoken answer before continuing to the next question.'
    };
  }
  if (item.status === 'recording') {
    return {
      allowed: false,
      reason: 'Stop your active recording first so it can be saved before moving on.'
    };
  }
  if (item.status === 'saving') {
    return {
      allowed: false,
      reason: 'Saving your audio response. Please wait a moment.'
    };
  }
  if (item.status === 'error') {
    return {
      allowed: false,
      reason: item.errorMessage || 'Your recording could not be saved. Please re-record this answer before continuing.'
    };
  }
  if (!isResponseSaved(item)) {
    return {
      allowed: false,
      reason: 'No saved audio response was detected for this question. Please record again.'
    };
  }
  return { allowed: true };
}

/**
 * Formats all Part 1, Part 2, and Part 3 prompts into a single context string for rubric evaluation.
 */
export function formatFullSpeakingPrompt(test: SpeakingTest): string {
  const lines: string[] = [`IELTS Speaking Test: ${test.title}`];
  if (test.part1Prompts?.length) {
    lines.push(
      'Part 1 Topics: ' +
        test.part1Prompts
          .map(p => `${p.topic} (${(p.questions || []).join(' | ')})`)
          .join('; ')
    );
  }
  if (test.part2CueCard?.topic) {
    lines.push(
      `Part 2 Cue Card: ${test.part2CueCard.topic} [${(test.part2CueCard.bulletPoints || []).join('; ')}]`
    );
  }
  if (test.part3Discussion?.topic) {
    lines.push(
      `Part 3 Discussion (${test.part3Discussion.topic}): ${(test.part3Discussion.questions || []).join(' | ')}`
    );
  }
  return lines.join('\n');
}

export interface ConsolidatedSpeakingData {
  part1Transcript: string;
  part2Transcript: string;
  part3Transcript: string;
  combinedTranscript: string;
  totalSpeakingSeconds: number;
  completedStepsCount: number;
  missingStepIds: string[];
  combinedPrompt: string;
}

/**
 * Consolidates per-question saved responses into structured Part 1, 2, 3 evaluation transcripts
 * and real cumulative recorded duration (never hardcoded).
 */
export function consolidateSpeakingSubmissionData(
  test: SpeakingTest,
  steps: SpeakingQuestionStep[],
  responses: Record<string, SpeakingResponseItem>
): ConsolidatedSpeakingData {
  const part1Lines: string[] = [];
  const part2Lines: string[] = [];
  const part3Lines: string[] = [];
  const missingStepIds: string[] = [];
  let totalSpeakingSeconds = 0;
  let completedStepsCount = 0;

  for (const step of steps) {
    const resp = responses[step.id];
    const saved = isResponseSaved(resp);
    if (saved && resp) {
      completedStepsCount += 1;
      totalSpeakingSeconds += Math.max(1, Math.round(resp.durationSeconds || 0));
      const cleanTranscript = (resp.transcript || '').trim();
      const entryText = cleanTranscript
        ? `Q: ${step.questionText}\nA (${resp.durationSeconds}s): ${cleanTranscript}`
        : `Q: ${step.questionText}\nA (${resp.durationSeconds}s audio recorded — pending speech-to-text transcription)`;

      if (step.part === 1) {
        part1Lines.push(entryText);
      } else if (step.part === 2) {
        part2Lines.push(entryText);
      } else {
        part3Lines.push(entryText);
      }
    } else {
      missingStepIds.push(step.id);
    }
  }

  const part1Transcript = part1Lines.join('\n\n');
  const part2Transcript = part2Lines.join('\n\n');
  const part3Transcript = part3Lines.join('\n\n');

  const combinedTranscript = [
    part1Transcript ? `[Part 1 Interview]\n${part1Transcript}` : '',
    part2Transcript ? `[Part 2 Cue Card]\n${part2Transcript}` : '',
    part3Transcript ? `[Part 3 Discussion]\n${part3Transcript}` : ''
  ]
    .filter(Boolean)
    .join('\n\n');

  return {
    part1Transcript,
    part2Transcript,
    part3Transcript,
    combinedTranscript,
    totalSpeakingSeconds,
    completedStepsCount,
    missingStepIds,
    combinedPrompt: formatFullSpeakingPrompt(test)
  };
}

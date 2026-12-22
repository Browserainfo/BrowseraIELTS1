/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AiEvaluationReport } from '../types';
import {
  combineWritingEvaluations,
  performLinguisticSpeakingEvaluation,
  performLinguisticWritingEvaluation,
  LinguisticReport,
  SPEAKING_PRACTICE_DISCLAIMER
} from '../server/linguisticEvaluator';
import { blobToBase64 } from './speechService';

export const BACKEND_INTEGRATION_CONFIG = {
  endpoints: {
    writingEvaluation: '/api/evaluate/writing',
    speakingEvaluation: '/api/evaluate/speaking',
    speechToText: '/api/stt/transcribe',
    databaseSync: '/api/db/sync'
  },
  supportedModels: ['gemini-helium', 'gemini-4-hydrogen', 'gemini-3.5-transcribe'],
  isBackendConnected: true,
  isGeminiConfigured: false // Server determines live GEMINI_API_KEY availability at runtime
};

export async function evaluateWritingSubmission(
  taskPrompt: string,
  userEssay: string,
  taskNumber: 1 | 2 = 2,
  courseType: 'ielts_academic' | 'ielts_general' = 'ielts_academic'
): Promise<AiEvaluationReport> {
  const cleanEssay = (userEssay || '').trim();

  // 1. Try secure backend evaluation endpoint
  try {
    const res = await fetch('/api/evaluate/writing', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        prompt: taskPrompt,
        text: cleanEssay,
        taskNumber,
        courseType
      })
    });

    if (res.ok) {
      const data = await res.json();
      if (data.report && typeof data.report.overallBand === 'number') {
        return data.report;
      }
    }
  } catch (err) {
    console.warn('Backend writing evaluation unreachable, applying local practice rubric fallback:', err);
  }

  // 2. Client-side strict practice rubric fallback (clearly marked non-live)
  return performLinguisticWritingEvaluation(taskPrompt, cleanEssay, taskNumber, courseType);
}

export async function evaluateCombinedWritingSubmission(
  task1Prompt: string,
  task1Response: string,
  task2Prompt: string,
  task2Response: string,
  courseType: 'ielts_academic' | 'ielts_general' = 'ielts_academic'
): Promise<AiEvaluationReport> {
  const [task1Report, task2Report] = await Promise.all([
    evaluateWritingSubmission(task1Prompt, task1Response, 1, courseType),
    evaluateWritingSubmission(task2Prompt, task2Response, 2, courseType)
  ]);

  return combineWritingEvaluations(
    task1Report as LinguisticReport,
    task2Report as LinguisticReport,
    courseType
  );
}

export interface AudioTranscriptionResult {
  transcribed: boolean;
  transcript: string;
  reason?: string;
}

/**
 * Transcribes a recorded candidate audio clip via server-side Gemini Audio Transcription
 * when browser speech-to-text is unavailable or incomplete. Never returns fabricated text.
 */
export async function transcribeSpeakingClip(
  audioBlob: Blob,
  mimeType?: string
): Promise<AudioTranscriptionResult> {
  if (!audioBlob || audioBlob.size === 0) {
    return { transcribed: false, transcript: '', reason: 'Recorded audio clip is empty.' };
  }

  // Guard size (< ~9MB raw blob so base64 fits well inside JSON body limit)
  if (audioBlob.size > 8.5 * 1024 * 1024) {
    return { transcribed: false, transcript: '', reason: 'Audio clip exceeded maximum upload size.' };
  }

  try {
    const audioBase64 = await blobToBase64(audioBlob);
    const res = await fetch('/api/stt/transcribe', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        audioBase64,
        mimeType: mimeType || audioBlob.type || 'audio/webm'
      })
    });

    if (!res.ok) {
      return { transcribed: false, transcript: '', reason: 'Transcription endpoint returned an error.' };
    }

    const data = await res.json();
    if (data?.transcribed && typeof data.transcript === 'string' && data.transcript.trim()) {
      return {
        transcribed: true,
        transcript: data.transcript.trim()
      };
    }

    return {
      transcribed: false,
      transcript: '',
      reason: typeof data?.reason === 'string' ? data.reason : 'Transcription unavailable.'
    };
  } catch (err: any) {
    console.warn('Speaking audio transcription fallback:', err?.message);
    return {
      transcribed: false,
      transcript: '',
      reason: 'Could not reach transcription service.'
    };
  }
}

export async function evaluateSpeakingSubmission(
  partPrompt: string,
  transcript: string,
  audioDurationSeconds: number
): Promise<AiEvaluationReport> {
  const cleanTranscript = (transcript || '').trim();
  const dur = Math.max(0, Math.round(audioDurationSeconds || 0));

  // 1. Try secure backend evaluation endpoint
  try {
    const res = await fetch('/api/evaluate/speaking', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        prompt: partPrompt,
        transcript: cleanTranscript,
        durationSeconds: dur
      })
    });

    if (res.ok) {
      const data = await res.json();
      if (
        data.report &&
        (typeof data.report.overallBand === 'number' || data.report.overallBand === null)
      ) {
        return {
          ...data.report,
          isPracticeEstimate: data.report.isPracticeEstimate ?? true,
          disclaimer: data.report.disclaimer || SPEAKING_PRACTICE_DISCLAIMER
        };
      }
    }
  } catch (err) {
    console.warn('Backend speaking evaluation unreachable, applying linguistic engine:', err);
  }

  // 2. Client-side rule-based practice fallback (not an official IELTS band)
  return performLinguisticSpeakingEvaluation(partPrompt, cleanTranscript, dur);
}

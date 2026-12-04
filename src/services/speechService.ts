/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// Cross-browser Speech Recognition & Audio Recording Service

export interface SpeechRecognitionResultPayload {
  transcript: string;
  finalTranscript: string;
  interimTranscript: string;
  isFinal: boolean;
}

export interface AudioRecordingStartResult {
  ok: boolean;
  mimeType?: string;
  errorCode?: string;
  errorMessage?: string;
}

export interface RecordedAudioResult {
  audioBlob: Blob;
  audioUrl: string;
  mimeType: string;
  sizeBytes: number;
}

const PREFERRED_AUDIO_MIME_TYPES = [
  'audio/webm;codecs=opus',
  'audio/webm',
  'audio/mp4;codecs=mp4a.40.2',
  'audio/mp4',
  'audio/ogg;codecs=opus'
];

export function negotiateSupportedAudioMimeType(): string {
  if (typeof MediaRecorder === 'undefined' || typeof MediaRecorder.isTypeSupported !== 'function') {
    return '';
  }
  for (const mime of PREFERRED_AUDIO_MIME_TYPES) {
    try {
      if (MediaRecorder.isTypeSupported(mime)) {
        return mime;
      }
    } catch {
      // Ignore probe failure on legacy browsers
    }
  }
  return '';
}

export function describeMicrophoneError(err: any): { errorCode: string; errorMessage: string } {
  const name = err?.name || '';
  if (name === 'NotAllowedError' || name === 'PermissionDeniedError') {
    return {
      errorCode: 'NotAllowedError',
      errorMessage: 'Microphone permission was blocked. Allow microphone access in your browser site settings and retry.'
    };
  }
  if (name === 'NotFoundError' || name === 'DevicesNotFoundError') {
    return {
      errorCode: 'NotFoundError',
      errorMessage: 'No microphone device was found. Connect or select a working microphone and retry.'
    };
  }
  if (name === 'NotReadableError' || name === 'TrackStartError') {
    return {
      errorCode: 'NotReadableError',
      errorMessage: 'Your microphone is busy in another app or tab. Close other audio apps and retry.'
    };
  }
  if (name === 'NotSupportedError') {
    return {
      errorCode: 'NotSupportedError',
      errorMessage: 'Audio recording is not supported on this browser or connection.'
    };
  }
  return {
    errorCode: name || 'RecordingError',
    errorMessage: err?.message || 'Unable to access microphone. Check device settings and try again.'
  };
}

export function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      const commaIdx = result.indexOf(',');
      resolve(commaIdx >= 0 ? result.slice(commaIdx + 1) : result);
    };
    reader.onerror = () => reject(new Error('Failed to read recorded audio blob.'));
    reader.readAsDataURL(blob);
  });
}

export class SpeechService {
  private recognition: any = null;
  private mediaRecorder: MediaRecorder | null = null;
  private audioChunks: Blob[] = [];
  private activeMimeType: string = '';
  private isListening: boolean = false;
  private isRecordingAudio: boolean = false;
  private stream: MediaStream | null = null;
  private audioContext: AudioContext | null = null;
  private volumeRafId: number | null = null;
  private lastErrorMessage: string | null = null;

  private getSpeechRecognitionConstructor(): any {
    if (typeof window === 'undefined') return null;
    return (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition || null;
  }

  public isSpeechRecognitionSupported(): boolean {
    return Boolean(this.getSpeechRecognitionConstructor());
  }

  public isAudioRecordingSupported(): boolean {
    return (
      typeof navigator !== 'undefined' &&
      Boolean(navigator.mediaDevices?.getUserMedia) &&
      typeof MediaRecorder !== 'undefined'
    );
  }

  public getLastErrorMessage(): string | null {
    return this.lastErrorMessage;
  }

  public startListening(
    onResult: (payload: SpeechRecognitionResultPayload) => void,
    onError?: (error: any) => void
  ): boolean {
    const SpeechRecognition = this.getSpeechRecognitionConstructor();
    if (!SpeechRecognition) {
      if (onError) onError(new Error('Live speech-to-text is unavailable on this browser.'));
      return false;
    }

    this.stopListening();

    try {
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = 'en-GB';
      this.recognition = recognition;
      this.isListening = true;

      recognition.onresult = (event: any) => {
        let finalTranscript = '';
        let interimTranscript = '';

        // Accumulate across full results array so continuous dictation never loses prior phrases
        // and never duplicates interim hypotheses.
        for (let i = 0; i < event.results.length; ++i) {
          const piece = String(event.results[i]?.[0]?.transcript || '');
          if (event.results[i].isFinal) {
            finalTranscript += (finalTranscript ? ' ' : '') + piece.trim();
          } else {
            interimTranscript += (interimTranscript ? ' ' : '') + piece.trim();
          }
        }

        const combined = [finalTranscript.trim(), interimTranscript.trim()]
          .filter(Boolean)
          .join(' ')
          .trim();

        onResult({
          transcript: combined,
          finalTranscript: finalTranscript.trim(),
          interimTranscript: interimTranscript.trim(),
          isFinal: Boolean(finalTranscript) && !interimTranscript
        });
      };

      recognition.onerror = (event: any) => {
        if (event?.error !== 'aborted' && event?.error !== 'no-speech') {
          console.warn('SpeechRecognition error:', event?.error);
        }
        if (onError) onError(event);
      };

      recognition.onend = () => {
        this.isListening = false;
      };

      recognition.start();
      return true;
    } catch (e) {
      console.warn('Could not start speech recognition:', e);
      this.isListening = false;
      this.recognition = null;
      if (onError) onError(e);
      return false;
    }
  }

  public stopListening(): void {
    if (this.recognition) {
      try {
        if (this.isListening) {
          this.recognition.stop();
        }
      } catch (e) {
        console.warn('Error stopping recognition:', e);
      }
      this.recognition = null;
      this.isListening = false;
    }
  }

  private cleanupVolumeAndStream(): void {
    if (this.volumeRafId !== null && typeof cancelAnimationFrame === 'function') {
      cancelAnimationFrame(this.volumeRafId);
      this.volumeRafId = null;
    }
    if (this.audioContext && this.audioContext.state !== 'closed') {
      try {
        void this.audioContext.close();
      } catch {
        // Ignore close error
      }
    }
    this.audioContext = null;

    if (this.stream) {
      this.stream.getTracks().forEach(track => {
        try {
          track.stop();
        } catch {
          // Ignore track stop error
        }
      });
      this.stream = null;
    }
  }

  public async startAudioRecordingDetailed(
    onVolumeChange?: (volume: number) => void
  ): Promise<AudioRecordingStartResult> {
    this.lastErrorMessage = null;

    if (!this.isAudioRecordingSupported()) {
      const errorMessage = 'Browser audio recording (MediaDevices/MediaRecorder) is not supported here.';
      this.lastErrorMessage = errorMessage;
      return { ok: false, errorCode: 'NotSupportedError', errorMessage };
    }

    if (this.isRecordingAudio) {
      await this.stopAudioRecording();
    }

    try {
      this.audioChunks = [];
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true
        }
      });
      this.stream = stream;

      if (onVolumeChange && typeof window !== 'undefined') {
        const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
        if (AudioCtx) {
          try {
            const audioContext: AudioContext = new AudioCtx();
            if (audioContext.state === 'suspended') {
              await audioContext.resume();
            }
            this.audioContext = audioContext;
            const source = audioContext.createMediaStreamSource(stream);
            const analyser = audioContext.createAnalyser();
            analyser.fftSize = 128;
            analyser.smoothingTimeConstant = 0.35;
            source.connect(analyser);

            const dataArray = new Uint8Array(analyser.frequencyBinCount);
            const checkVolume = () => {
              if (!this.isRecordingAudio) return;
              analyser.getByteFrequencyData(dataArray);
              let sum = 0;
              for (let i = 0; i < dataArray.length; i++) {
                sum += dataArray[i];
              }
              const average = sum / Math.max(1, dataArray.length);
              const normalized = Math.min(100, Math.round((average / 128) * 100));
              onVolumeChange(normalized);
              this.volumeRafId = requestAnimationFrame(checkVolume);
            };
            this.volumeRafId = requestAnimationFrame(checkVolume);
          } catch (e) {
            console.warn('AudioContext volume meter initialization skipped:', e);
          }
        }
      }

      const preferredMime = negotiateSupportedAudioMimeType();
      const recorder = preferredMime
        ? new MediaRecorder(stream, { mimeType: preferredMime })
        : new MediaRecorder(stream);

      this.activeMimeType = recorder.mimeType || preferredMime || 'audio/webm';
      this.mediaRecorder = recorder;
      this.isRecordingAudio = true;

      recorder.ondataavailable = (event: BlobEvent) => {
        if (event.data && event.data.size > 0) {
          this.audioChunks.push(event.data);
        }
      };

      recorder.start(250);
      return { ok: true, mimeType: this.activeMimeType };
    } catch (err: any) {
      this.isRecordingAudio = false;
      this.cleanupVolumeAndStream();
      const info = describeMicrophoneError(err);
      this.lastErrorMessage = info.errorMessage;
      console.warn('Microphone access or recording failure:', info);
      return { ok: false, errorCode: info.errorCode, errorMessage: info.errorMessage };
    }
  }

  public async startAudioRecording(onVolumeChange?: (volume: number) => void): Promise<boolean> {
    const res = await this.startAudioRecordingDetailed(onVolumeChange);
    return res.ok;
  }

  public async stopAudioRecording(): Promise<RecordedAudioResult | null> {
    return new Promise((resolve) => {
      const recorder = this.mediaRecorder;
      if (!recorder || !this.isRecordingAudio) {
        this.isRecordingAudio = false;
        this.cleanupVolumeAndStream();
        resolve(null);
        return;
      }

      const finishStop = () => {
        const chunkType = this.audioChunks.find(c => Boolean(c.type))?.type;
        const mimeType = chunkType || this.activeMimeType || 'audio/webm';
        const audioBlob = new Blob(this.audioChunks, { type: mimeType });
        this.isRecordingAudio = false;
        this.mediaRecorder = null;
        this.cleanupVolumeAndStream();

        if (audioBlob.size === 0) {
          resolve(null);
          return;
        }

        const audioUrl = URL.createObjectURL(audioBlob);
        resolve({
          audioBlob,
          audioUrl,
          mimeType,
          sizeBytes: audioBlob.size
        });
      };

      recorder.onstop = finishStop;
      recorder.onerror = () => {
        this.isRecordingAudio = false;
        this.mediaRecorder = null;
        this.cleanupVolumeAndStream();
        resolve(null);
      };

      try {
        if (recorder.state !== 'inactive') {
          recorder.stop();
        } else {
          finishStop();
        }
      } catch {
        this.isRecordingAudio = false;
        this.mediaRecorder = null;
        this.cleanupVolumeAndStream();
        resolve(null);
      }
    });
  }

  public cancelAll(): void {
    this.stopListening();
    if (this.mediaRecorder && this.isRecordingAudio) {
      try {
        if (this.mediaRecorder.state !== 'inactive') {
          this.mediaRecorder.onstop = null;
          this.mediaRecorder.stop();
        }
      } catch {
        // Ignore cancel errors
      }
    }
    this.mediaRecorder = null;
    this.isRecordingAudio = false;
    this.audioChunks = [];
    this.cleanupVolumeAndStream();
  }

  public isCurrentlyRecording(): boolean {
    return this.isRecordingAudio;
  }
}

export const speechService = new SpeechService();

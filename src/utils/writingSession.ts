/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export const WRITING_TOTAL_SECONDS = 60 * 60; // 3600s (60 minutes total)
export const WRITING_TASK1_SECONDS = 20 * 60; // 1200s (20 minutes for Task 1)
export const WRITING_TASK2_SECONDS = 40 * 60; // 2400s (40 minutes for Task 2)

export interface WritingSessionState {
  activeTask: 1 | 2;
  overallSecondsRemaining: number;
  task1SecondsRemaining: number;
  task2SecondsRemaining: number;
  task1Completed: boolean;
  task2Started: boolean;
  transitionReason: 'timer_expired' | 'completed' | null;
  transitionNotice: string | null;
  shouldSubmit: boolean;
}

export function createInitialWritingSessionState(): WritingSessionState {
  return {
    activeTask: 1,
    overallSecondsRemaining: WRITING_TOTAL_SECONDS,
    task1SecondsRemaining: WRITING_TASK1_SECONDS,
    task2SecondsRemaining: WRITING_TASK2_SECONDS,
    task1Completed: false,
    task2Started: false,
    transitionReason: null,
    transitionNotice: null,
    shouldSubmit: false,
  };
}

export function tickWritingSession(state: WritingSessionState): WritingSessionState {
  if (state.shouldSubmit || state.overallSecondsRemaining <= 0) {
    return state.shouldSubmit
      ? state
      : { ...state, overallSecondsRemaining: 0, shouldSubmit: true };
  }

  const nextOverall = Math.max(0, state.overallSecondsRemaining - 1);

  if (!state.task2Started) {
    const nextTask1 = Math.max(0, state.task1SecondsRemaining - 1);
    if (nextTask1 === 0) {
      return {
        ...state,
        activeTask: 2,
        overallSecondsRemaining: nextOverall,
        task1SecondsRemaining: 0,
        task2SecondsRemaining: Math.min(WRITING_TASK2_SECONDS, nextOverall),
        task1Completed: true,
        task2Started: true,
        transitionReason: 'timer_expired',
        transitionNotice:
          'Task 1 time (20:00) has finished. Task 2 has opened automatically with a 40:00 countdown. You can still review Task 1 while overall time remains.',
        shouldSubmit: nextOverall <= 0,
      };
    }

    return {
      ...state,
      overallSecondsRemaining: nextOverall,
      task1SecondsRemaining: nextTask1,
      shouldSubmit: nextOverall <= 0,
    };
  }

  const nextTask2 = Math.max(0, state.task2SecondsRemaining - 1);
  return {
    ...state,
    overallSecondsRemaining: nextOverall,
    task2SecondsRemaining: nextTask2,
    shouldSubmit: nextOverall <= 0,
  };
}

export function completeTask1AndAdvance(state: WritingSessionState): WritingSessionState {
  if (state.task2Started) {
    return {
      ...state,
      activeTask: 2,
      task1Completed: true,
    };
  }

  return {
    ...state,
    activeTask: 2,
    task1Completed: true,
    task2Started: true,
    task2SecondsRemaining: WRITING_TASK2_SECONDS,
    transitionReason: 'completed',
    transitionNotice:
      'Task 1 marked complete. Task 2 is now active with a 40:00 countdown inside your continuous 60-minute exam session.',
  };
}

export function selectWritingTask(
  state: WritingSessionState,
  targetTask: 1 | 2
): WritingSessionState {
  if (targetTask === 1) {
    return {
      ...state,
      activeTask: 1,
    };
  }

  if (!state.task2Started) {
    return completeTask1AndAdvance(state);
  }

  return {
    ...state,
    activeTask: 2,
  };
}

export function clearWritingTransitionNotice(state: WritingSessionState): WritingSessionState {
  if (!state.transitionNotice) return state;
  return {
    ...state,
    transitionNotice: null,
  };
}

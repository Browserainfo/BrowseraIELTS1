/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useCallback, useRef } from 'react';
import {
  WritingSessionState,
  createInitialWritingSessionState,
  tickWritingSession,
  completeTask1AndAdvance,
  selectWritingTask,
  clearWritingTransitionNotice,
} from '../utils/writingSession';

interface UseIeltsWritingFlowProps {
  sessionKey: string;
  isActive: boolean;
  isTestSubmitted: boolean;
  initialState?: Partial<WritingSessionState>;
  onOverallTimeExpired: () => void;
}

export function buildWritingSessionState(initialState?: Partial<WritingSessionState>): WritingSessionState {
  const base = createInitialWritingSessionState();
  if (!initialState) return base;
  const overall =
    typeof initialState.overallSecondsRemaining === 'number' && initialState.overallSecondsRemaining > 0
      ? Math.min(base.overallSecondsRemaining, Math.max(30, Math.round(initialState.overallSecondsRemaining)))
      : base.overallSecondsRemaining;
  return {
    ...base,
    ...initialState,
    overallSecondsRemaining: overall,
    task1SecondsRemaining:
      typeof initialState.task1SecondsRemaining === 'number' && initialState.task1SecondsRemaining >= 0
        ? Math.min(base.task1SecondsRemaining, Math.round(initialState.task1SecondsRemaining))
        : base.task1SecondsRemaining,
    task2SecondsRemaining:
      typeof initialState.task2SecondsRemaining === 'number' && initialState.task2SecondsRemaining >= 0
        ? Math.min(base.task2SecondsRemaining, Math.round(initialState.task2SecondsRemaining))
        : base.task2SecondsRemaining,
    shouldSubmit: false,
    transitionNotice: null,
  };
}

export function useIeltsWritingFlow({
  sessionKey,
  isActive,
  isTestSubmitted,
  initialState,
  onOverallTimeExpired,
}: UseIeltsWritingFlowProps) {
  const initialStateRef = useRef(initialState);
  initialStateRef.current = initialState;
  const [state, setState] = useState<WritingSessionState>(() => buildWritingSessionState(initialState));
  const expiredFiredRef = useRef(false);
  const onExpiredRef = useRef(onOverallTimeExpired);
  onExpiredRef.current = onOverallTimeExpired;

  // Reset session state cleanly when launching a different test ID
  useEffect(() => {
    setState(buildWritingSessionState(initialStateRef.current));
    expiredFiredRef.current = false;
  }, [sessionKey]);

  // Continuous 1-second tick for both 60-minute overall session and active Task 1 / Task 2 countdown
  useEffect(() => {
    if (!isActive || isTestSubmitted) return;

    const timer = setInterval(() => {
      setState((prev) => tickWritingSession(prev));
    }, 1000);

    return () => clearInterval(timer);
  }, [isActive, isTestSubmitted]);

  // Fire auto-submission callback exactly once when the overall 60-minute timer reaches 0
  useEffect(() => {
    if (state.shouldSubmit && isActive && !isTestSubmitted && !expiredFiredRef.current) {
      expiredFiredRef.current = true;
      onExpiredRef.current();
    }
  }, [state.shouldSubmit, isActive, isTestSubmitted]);

  const completeTask1 = useCallback(() => {
    setState((prev) => completeTask1AndAdvance(prev));
  }, []);

  const selectTask = useCallback((taskNum: 1 | 2) => {
    setState((prev) => selectWritingTask(prev, taskNum));
  }, []);

  const dismissNotice = useCallback(() => {
    setState((prev) => clearWritingTransitionNotice(prev));
  }, []);

  return {
    ...state,
    completeTask1,
    selectTask,
    dismissNotice,
  };
}

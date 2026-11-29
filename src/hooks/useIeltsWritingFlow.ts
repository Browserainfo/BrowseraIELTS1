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
  onOverallTimeExpired: () => void;
}

export function useIeltsWritingFlow({
  sessionKey,
  isActive,
  isTestSubmitted,
  onOverallTimeExpired,
}: UseIeltsWritingFlowProps) {
  const [state, setState] = useState<WritingSessionState>(() => createInitialWritingSessionState());
  const expiredFiredRef = useRef(false);
  const onExpiredRef = useRef(onOverallTimeExpired);
  onExpiredRef.current = onOverallTimeExpired;

  // Reset session state cleanly when launching a different test ID
  useEffect(() => {
    setState(createInitialWritingSessionState());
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

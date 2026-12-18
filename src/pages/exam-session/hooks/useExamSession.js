import { useCallback, useEffect, useRef, useState } from "react";
import {
  selectAnswer,
  submitAttempt,
  toggleFlag,
} from "../../../utils/examEngine";
import {
  loadExam,
  saveAttempt,
  getAttempt,
} from "../../../services/examRepository";

function remainingOf(attempt) {
  return Math.max(
    0,
    Math.floor((new Date(attempt.deadlineAt).getTime() - Date.now()) / 1000),
  );
}

/**
 * Owns the exam session: attempt state, exam loading, timer ticker,
 * persistence, answer/flag actions and submission (manual or on expiry).
 */
export function useExamSession(attemptId) {
  const [attempt, setAttempt] = useState(() => getAttempt(attemptId));
  const [exam, setExam] = useState(null);
  const [remaining, setRemaining] = useState(() => {
    const a = getAttempt(attemptId);
    return a && a.status === "in-progress" ? remainingOf(a) : 0;
  });
  const [loadError, setLoadError] = useState(null);

  const attemptRef = useRef(attempt);
  useEffect(() => {
    attemptRef.current = attempt;
  }, [attempt]);

  const persist = useCallback((next) => {
    setAttempt(next);
    saveAttempt(next);
  }, []);

  const finish = useCallback(
    (mode) => {
      const current = attemptRef.current;
      if (!current || current.status !== "in-progress") return;
      persist(submitAttempt(current, mode));
    },
    [persist],
  );
  const finishRef = useRef(finish);
  useEffect(() => {
    finishRef.current = finish;
  }, [finish]);

  // Load exam content once per attempt.
  const testId = attempt?.testId;
  useEffect(() => {
    if (!testId) return;
    let alive = true;
    loadExam(testId)
      .then(({ exam }) => alive && setExam(exam))
      .catch(() => alive && setLoadError(new Error("load-failed")));
    return () => {
      alive = false;
    };
  }, [testId]);

  // Deadline-based ticker (keeps working after refresh). Auto-submits once.
  const active = attempt?.status === "in-progress";
  const deadline = active ? attempt.deadlineAt : null;
  useEffect(() => {
    if (!deadline) return;
    const deadlineMs = new Date(deadline).getTime();
    const tick = () => {
      setRemaining(Math.max(0, Math.floor((deadlineMs - Date.now()) / 1000)));
      if (Date.now() >= deadlineMs) finishRef.current("expired");
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [deadline]);

  const choose = useCallback(
    (questionId, optionId) => {
      const current = attemptRef.current;
      if (!current) return;
      persist(
        selectAnswer(
          { ...current, responses: [...current.responses] },
          questionId,
          optionId,
        ),
      );
    },
    [persist],
  );

  const flag = useCallback(
    (questionId) => {
      const current = attemptRef.current;
      if (!current) return;
      persist(
        toggleFlag(
          { ...current, responses: [...current.responses] },
          questionId,
        ),
      );
    },
    [persist],
  );

  return { attempt, exam, remaining, loadError, finish, choose, flag };
}

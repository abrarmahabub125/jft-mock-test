import { useEffect, useState } from "react";
import {
  loadExam,
  getAttempt,
  getAllAttempts,
} from "../services/examRepository";
import { scoreAttempt } from "../utils/scoring";

const isSubmitted = (a) => a && a.status !== "in-progress";

/**
 * Load a submitted attempt + its scored result.
 * @returns {{ data: {attempt, exam, result}|null, missing: boolean }}
 */
export function useScoredAttempt(attemptId) {
  const [state, setState] = useState({ data: null, missing: false });

  useEffect(() => {
    const attempt = getAttempt(attemptId);
    if (!isSubmitted(attempt)) {
      const id = requestAnimationFrame(() =>
        setState({ data: null, missing: true }),
      );
      return () => cancelAnimationFrame(id);
    }
    let alive = true;
    loadExam(attempt.testId)
      .then(({ exam, answerKey }) => {
        if (alive)
          setState({
            data: {
              attempt,
              exam,
              result: scoreAttempt(exam, answerKey, attempt),
            },
            missing: false,
          });
      })
      .catch(() => alive && setState({ data: null, missing: true }));
    return () => {
      alive = false;
    };
  }, [attemptId]);

  return state;
}

/**
 * Score all submitted attempts (newest first).
 * @returns {{ rows: Array<{attempt, exam, result}>|null }}
 */
export function useScoredAttempts() {
  const [rows, setRows] = useState(null);

  useEffect(() => {
    let alive = true;
    (async () => {
      const attempts = getAllAttempts().filter(isSubmitted);
      const out = [];
      for (const attempt of attempts) {
        try {
          const { exam, answerKey } = await loadExam(attempt.testId);
          if (alive)
            out.push({
              attempt,
              exam,
              result: scoreAttempt(exam, answerKey, attempt),
            });
        } catch {
          /* skip missing exams */
        }
      }
      if (alive) setRows(out);
    })();
    return () => {
      alive = false;
    };
  }, []);

  return rows;
}

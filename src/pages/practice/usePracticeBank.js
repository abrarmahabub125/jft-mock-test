import { useEffect, useState } from "react";
import { testManifest, loadExam } from "../../services/examRepository";

const MAX_TESTS = 10;

/**
 * Collect questions of every skill category across published tests,
 * each enriched with its answer-key entry. Loaded once per session —
 * both the hub (counts) and category drills (items) share the result.
 *
 * @returns {Array<{test, testId, question, correctOptionIds, explanation}|null>}
 *   `null` while loading.
 */
let bankPromise = null;

function buildBank() {
  return (async () => {
    const bank = [];
    for (const t of testManifest.tests.slice(0, MAX_TESTS)) {
      try {
        const { exam, answerKey } = await loadExam(t.id);
        const keys = new Map(answerKey.answers.map((a) => [a.questionId, a]));
        for (const q of exam.questions) {
          const key = keys.get(q.id);
          bank.push({
            test: exam.title,
            testId: exam.id,
            question: q,
            correctOptionIds: key ? key.correctOptionIds : [],
            explanation: key ? key.explanation : undefined,
          });
        }
      } catch {
        /* skip unreadable tests */
      }
    }
    return bank;
  })();
}

export function usePracticeBank() {
  const [items, setItems] = useState(null);

  useEffect(() => {
    let alive = true;
    if (!bankPromise) bankPromise = buildBank();
    bankPromise.then((bank) => alive && setItems(bank));
    return () => {
      alive = false;
    };
  }, []);

  return items;
}

/** Precomputed per-category counts from the bank. */
export function countByCategory(bank) {
  const counts = {};
  for (const item of bank) {
    counts[item.question.sectionId] =
      (counts[item.question.sectionId] ?? 0) + 1;
  }
  return counts;
}

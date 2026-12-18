/**
 * Pure exam-session domain logic. No React, no storage.
 */

/** @returns {import('./examTypes').ExamAttempt} */
export function startAttempt(testId, durationMinutes, now = Date.now()) {
  return {
    id: `${testId}-${now.toString(36)}-${Math.random().toString(36).slice(2, 8)}`,
    testId,
    status: "in-progress",
    startedAt: new Date(now).toISOString(),
    deadlineAt: new Date(now + durationMinutes * 60_000).toISOString(),
    responses: [],
  };
}

export function findResponse(attempt, questionId) {
  return attempt.responses.find((r) => r.questionId === questionId);
}

/** Select (replace) the answer for single-choice questions. */
export function selectAnswer(attempt, questionId, optionId) {
  if (attempt.status !== "in-progress") return attempt;
  const existing = findResponse(attempt, questionId);
  if (existing) {
    existing.selectedOptionIds = optionId ? [optionId] : [];
  } else {
    attempt.responses.push({
      questionId,
      selectedOptionIds: optionId ? [optionId] : [],
      isFlagged: false,
    });
  }
  return attempt;
}

export function toggleFlag(attempt, questionId) {
  if (attempt.status !== "in-progress") return attempt;
  let r = findResponse(attempt, questionId);
  if (!r) {
    r = { questionId, selectedOptionIds: [], isFlagged: false };
    attempt.responses.push(r);
  }
  r.isFlagged = !r.isFlagged;
  return attempt;
}

export function isAnswered(attempt, questionId) {
  const r = findResponse(attempt, questionId);
  return Boolean(r && r.selectedOptionIds.length > 0);
}

export function isFlagged(attempt, questionId) {
  const r = findResponse(attempt, questionId);
  return Boolean(r && r.isFlagged);
}

export function countAnswered(attempt, questionIds) {
  return questionIds.filter((id) => isAnswered(attempt, id)).length;
}

/** Remaining seconds derived from the stored deadline (survives refresh). */
export function remainingSeconds(attempt, now = Date.now()) {
  return Math.max(
    0,
    Math.floor((new Date(attempt.deadlineAt).getTime() - now) / 1000),
  );
}



export function submitAttempt(attempt, mode = "manual", now = Date.now()) {
  if (attempt.status !== "in-progress") return attempt;
  return {
    ...attempt,
    status:
      mode === "expired" || remainingSeconds(attempt, now) <= 0
        ? "expired"
        : "submitted",
    submittedAt: new Date(now).toISOString(),
  };
}

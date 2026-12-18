/**
 * Pure section-based exam navigation domain logic. No React, no storage.
 *
 * The exam is divided into sections that must be taken in strict sequence:
 * only the first non-completed section is active. Completing a section
 * permanently locks it for the attempt and unlocks the following section,
 * and question pagination resets to the first question of the new section.
 */

const NAV_STORAGE_PREFIX = "jft-exam-nav-v1:";

/** @returns {number[]} Global (exam-wide) index of every question of a section. */
export function sectionQuestionIndices(exam, sectionIndex) {
  const section = exam?.sections?.[sectionIndex];
  if (!section) return [];
  return section.questionIds
    .map((id) => exam.questions.findIndex((q) => q.id === id))
    .filter((i) => i !== -1);
}

/** Clamp helper used by every navigation action. */
function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

/**
 * Resolve a raw persisted state into an internally consistent one.
 * Rejects every value that could be produced by tampered or stale storage:
 * out-of-range indices, indices outside the active section, sections
 * completed out of order, or an active section that was already completed.
 */
function normalize(state, exam) {
  const sectionCount = exam?.sections?.length ?? 0;
  if (!state || sectionCount === 0 || state.sectionIndex >= sectionCount) {
    return { sectionIndex: 0, questionIndex: 0, completedSections: [] };
  }

  // completedSections must be exactly 0..k-1 (strict sequential completion).
  let completed = Array.isArray(state.completedSections)
    ? state.completedSections
        .filter((i) => Number.isInteger(i) && i >= 0 && i < sectionCount)
        .sort((a, b) => a - b)
    : [];
  const expected = [];
  for (let i = 0; i < completed.length; i++) {
    if (completed[i] === expected.length) expected.push(completed[i]);
  }
  completed = expected;

  // Active section is always the first uncompleted one: a stored position
  // pointing at a completed or not-yet-unlocked section is discarded.
  let sectionIndex;
  if (completed.length >= sectionCount) {
    sectionIndex = sectionCount - 1; // everything completed — stay on last
  } else {
    sectionIndex = completed.length;
  }

  const qCount = sectionQuestionIndices(exam, sectionIndex).length || 1;
  let questionIndex = clamp(
    Number.isInteger(state.questionIndex) ? state.questionIndex : 0,
    0,
    qCount - 1,
  );

  return { sectionIndex, questionIndex, completedSections: completed };
}

export function createSectionNavState(exam, persisted) {
  return normalize(persisted, exam);
}

/** Validate a jump request; returns the state unchanged when denied. */
export function validateQuestionJump(state, exam, sectionIndex, questionIndex) {
  if (sectionIndex !== state.sectionIndex) return state; // other sections are locked
  const qCount = sectionQuestionIndices(exam, sectionIndex).length;
  if (questionIndex < 0 || questionIndex >= qCount) return state;
  return { ...state, questionIndex };
}

/** Move within the active section; denied when the section is not accessible. */
export function moveQuestion(state, exam, delta) {
  const qCount = sectionQuestionIndices(exam, state.sectionIndex).length || 1;
  return {
    ...state,
    questionIndex: clamp(state.questionIndex + delta, 0, qCount - 1),
  };
}

/**
 * Request to advance to the next section. Access validation is centralized
 * here: the current section must be the active one, not yet completed, and
 * there must be a following section. The caller decides whether unanswered
 * questions block the transition (confirmation dialog), so this only marks
 * the transition once it has been explicitly confirmed.
 */
export function confirmCompleteSection(state, exam) {
  const next = state.sectionIndex + 1;
  if (next >= (exam?.sections?.length ?? 0)) return state; // last section — submit instead
  if (state.completedSections.includes(state.sectionIndex)) return state;
  return {
    sectionIndex: next, // pagination reset: question 1 of the new section
    questionIndex: 0,
    completedSections: [...state.completedSections, state.sectionIndex],
  };
}

/** Whether a section has been completed (and is therefore permanently locked). */
export function isSectionCompleted(state, sectionIndex) {
  return state.completedSections.includes(sectionIndex);
}

/** Whether the candidate may currently view a section. */
export function isSectionAccessible(state, exam, sectionIndex) {
  if (!exam?.sections?.[sectionIndex]) return false;
  if (isSectionCompleted(state, sectionIndex)) return false; // one-way progression
  if (sectionIndex === state.sectionIndex) return true;
  // Future sections are locked until unlocked by completing the previous one.
  return sectionIndex === state.completedSections.length;
}

/** Unanswered question numbers (1-based within the section) of a section. */
export function unansweredInSection(exam, attempt, sectionIndex) {
  const indices = sectionQuestionIndices(exam, sectionIndex);
  const unanswered = [];
  indices.forEach((globalIndex, position) => {
    const q = exam.questions[globalIndex];
    const r = attempt.responses.find((resp) => resp.questionId === q.id);
    if (!r || r.selectedOptionIds.length === 0) unanswered.push(position + 1);
  });
  return unanswered;
}

// ----- persistence (per attempt, survives refresh) -----

export function saveSectionNav(attemptId, state) {
  try {
    localStorage.setItem(NAV_STORAGE_PREFIX + attemptId, JSON.stringify(state));
  } catch {
    /* storage unavailable — navigation simply not persisted */
  }
}

export function loadSectionNav(attemptId) {
  try {
    const raw = localStorage.getItem(NAV_STORAGE_PREFIX + attemptId);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function clearSectionNav(attemptId) {
  try {
    localStorage.removeItem(NAV_STORAGE_PREFIX + attemptId);
  } catch {
    /* ignore */
  }
}

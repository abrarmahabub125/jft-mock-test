/**
 * Local persistence for exam data and attempts (prototype only).
 * Attempts are versioned and validated on load.
 */
import manifest from "../data/exams/manifest.json";

// Static import map so Vite/Rolldown can resolve every exam bundle.
// _template is documentation-only and must not be discovered as a real exam.
const EXAM_FILES = import.meta.glob("../data/exams/mock-test-*/exam.json");
const KEY_FILES = import.meta.glob("../data/exams/mock-test-*/answer-key.json");

const STORAGE_KEY = "jft-mock-attempts-v1";
const PREFS_KEY = "jft-mock-prefs-v1";

export const testManifest = manifest;

/** Minimal structural validation of an exam JSON document. */
function validateExam(exam, testId) {
  const problems = [];
  if (!exam || typeof exam !== "object") problems.push("exam is not an object");
  if (exam.id !== testId)
    problems.push(`exam.id (${exam.id}) != manifest id (${testId})`);
  if (!Number.isFinite(exam.durationMinutes) || exam.durationMinutes <= 0)
    problems.push("invalid durationMinutes");
  if (!Array.isArray(exam.sections) || exam.sections.length === 0)
    problems.push("missing sections");
  if (!Array.isArray(exam.questions) || exam.questions.length === 0)
    problems.push("missing questions");

  const questionIds = new Set(
    (exam.questions ?? []).map((q) => q.id).filter(Boolean),
  );
  if (questionIds.size !== (exam.questions ?? []).length)
    problems.push("duplicate question ids");

  for (const q of exam.questions ?? []) {
    if (!q.id || !q.sectionId || !q.prompt)
      problems.push(`question ${q.id}: missing required fields`);
    if (!Array.isArray(q.options) || q.options.length < 2)
      problems.push(`question ${q.id}: needs at least 2 options`);
    if (q.points != null && (!Number.isFinite(q.points) || q.points <= 0))
      problems.push(`question ${q.id}: invalid points`);
  }

  for (const s of exam.sections ?? []) {
    if (!s.id || !s.title) problems.push(`section ${s.id}: missing id/title`);
    if (!Array.isArray(s.questionIds))
      problems.push(`section ${s.id}: questionIds is not an array`);
    for (const id of s.questionIds ?? []) {
      if (!questionIds.has(id))
        problems.push(`section ${s.id} references unknown question ${id}`);
    }
  }

  return problems;
}

/** Load an exam definition by manifest entry. Throws with a readable message on invalid data. */
export async function loadExam(testId) {
  const entry = manifest.tests.find((t) => t.id === testId);
  if (!entry) throw new Error(`Unknown test: ${testId}`);
  const examPath = `../data/exams/${entry.examFile}`;
  const keyPath = examPath.replace("exam.json", "answer-key.json");
  const [exam, answerKey] = await Promise.all([
    EXAM_FILES[examPath]().then((m) => m.default),
    KEY_FILES[keyPath]().then((m) => m.default),
  ]);
  const problems = validateExam(exam, testId);
  if (problems.length > 0) {
    throw new Error(
      `Exam ${testId} failed validation:\n- ${problems.join("\n- ")}`,
    );
  }
  return { exam, answerKey };
}

function readStore() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null) return {};
    return parsed;
  } catch {
    return {};
  }
}

function writeStore(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    /* storage unavailable — progress simply not persisted */
  }
}

function isValidAttempt(a) {
  return (
    a &&
    typeof a.id === "string" &&
    typeof a.testId === "string" &&
    typeof a.startedAt === "string" &&
    typeof a.deadlineAt === "string" &&
    Array.isArray(a.responses)
  );
}

/** @returns {import('../utils/examTypes').ExamAttempt|null} */
export function saveAttempt(attempt) {
  const store = readStore();
  store[attempt.id] = attempt;
  writeStore(store);
  return attempt;
}

export function getAttempt(id) {
  const a = readStore()[id];
  return isValidAttempt(a) ? a : null;
}

export function getAttemptsForTest(testId) {
  return Object.values(readStore())
    .filter((a) => isValidAttempt(a) && a.testId === testId)
    .sort((a, b) => b.startedAt.localeCompare(a.startedAt));
}

export function getAllAttempts() {
  return Object.values(readStore())
    .filter(isValidAttempt)
    .sort((a, b) => b.startedAt.localeCompare(a.startedAt));
}

export function getLatestActiveAttempt(testId) {
  return (
    getAttemptsForTest(testId).find(
      (a) =>
        a.status === "in-progress" &&
        new Date(a.deadlineAt).getTime() > Date.now(),
    ) || null
  );
}

export function getLatestSubmittedAttempt(testId) {
  return (
    getAttemptsForTest(testId).find((a) => a.status !== "in-progress") || null
  );
}

/** Delete all attempts (settings data reset). */
export function clearAllAttempts() {
  writeStore({});
}

// ----- preferences -----

export function loadPrefs() {
  try {
    return JSON.parse(localStorage.getItem(PREFS_KEY) || "{}");
  } catch {
    return {};
  }
}

export function savePrefs(prefs) {
  try {
    localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
  } catch {
    /* ignore */
  }
}

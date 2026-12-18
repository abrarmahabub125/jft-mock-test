/**
 * Deterministic scoring. All-or-nothing per question (single choice).
 * Explanations and correct answers only enter results after submission.
 */

/**
 * @param {import('./examTypes').Exam} exam
 * @param {import('./examTypes').AnswerKey} answerKey
 * @param {import('./examTypes').ExamAttempt} attempt
 */
export function scoreAttempt(exam, answerKey, attempt) {
  const keyMap = new Map(answerKey.answers.map((a) => [a.questionId, a]));
  const responseMap = new Map(attempt.responses.map((r) => [r.questionId, r]));

  const questionResults = exam.questions.map((q) => {
    const key = keyMap.get(q.id);
    const resp = responseMap.get(q.id);
    const selected = resp ? resp.selectedOptionIds : [];
    const correctIds = key ? key.correctOptionIds : [];
    const status =
      selected.length === 0
        ? "unanswered"
        : correctIds.length > 0 &&
            selected.length === correctIds.length &&
            correctIds.every((id) => selected.includes(id))
          ? "correct"
          : "incorrect";
    return {
      questionId: q.id,
      sectionId: q.sectionId,
      selectedOptionIds: selected,
      correctOptionIds: correctIds,
      status,
      earnedPoints: status === "correct" ? q.points : 0,
      maximumPoints: q.points,
      explanation: key ? key.explanation : undefined,
    };
  });

  const sections = exam.sections.map((sec) => {
    const rs = questionResults.filter((r) => r.sectionId === sec.id);
    const earned = rs.reduce((n, r) => n + r.earnedPoints, 0);
    const max = rs.reduce((n, r) => n + r.maximumPoints, 0);
    return {
      sectionId: sec.id,
      title: sec.title,
      totalQuestions: rs.length,
      correct: rs.filter((r) => r.status === "correct").length,
      incorrect: rs.filter((r) => r.status === "incorrect").length,
      unanswered: rs.filter((r) => r.status === "unanswered").length,
      earnedPoints: earned,
      maximumPoints: max,
      percentage: max > 0 ? Math.round((earned / max) * 100) : 0,
    };
  });

  const earnedPoints = questionResults.reduce((n, r) => n + r.earnedPoints, 0);
  const maximumPoints = questionResults.reduce(
    (n, r) => n + r.maximumPoints,
    0,
  );
  const timeUsedSeconds = attempt.submittedAt
    ? Math.max(
        0,
        Math.floor(
          (new Date(attempt.submittedAt).getTime() -
            new Date(attempt.startedAt).getTime()) /
            1000,
        ),
      )
    : 0;

  return {
    attemptId: attempt.id,
    testId: attempt.testId,
    submittedAt: attempt.submittedAt ?? "",
    status: attempt.status,
    timeUsedSeconds,
    timeLimitSeconds: exam.durationMinutes * 60,
    totalQuestions: exam.questions.length,
    answered: questionResults.filter((r) => r.selectedOptionIds.length > 0)
      .length,
    correct: questionResults.filter((r) => r.status === "correct").length,
    incorrect: questionResults.filter((r) => r.status === "incorrect").length,
    unanswered: questionResults.filter((r) => r.status === "unanswered").length,
    earnedPoints,
    maximumPoints,
    percentage:
      maximumPoints > 0 ? Math.round((earnedPoints / maximumPoints) * 100) : 0,
    sections,
    questionResults,
  };
}

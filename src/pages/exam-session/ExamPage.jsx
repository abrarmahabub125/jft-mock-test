import { memo, useCallback, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { isAnswered } from "../../utils/examEngine";
import {
  isSectionAccessible,
  isSectionCompleted,
  sectionQuestionIndices,
  unansweredInSection,
} from "../../utils/sectionNavigation";
import { useExamSession } from "./hooks/useExamSession";
import { useSectionNav } from "./hooks/useSectionNav";
import ExamHeader from "./components/ExamHeader";
import QuestionView from "./components/QuestionView";
import ExamControls, { ExamSubmitControls } from "./components/ExamControls";
import QuestionNavigator from "./components/QuestionNavigator";
import SectionProgress from "./components/SectionProgress";
import SectionCompletionDialog from "./components/SectionCompletionDialog";
import SubmitDialog from "./components/SubmitDialog";

const GateScreen = memo(function ExamGateScreen({
  title,
  description,
  to,
  linkLabel,
}) {
  return (
    <div className="grid min-h-svh place-items-center p-6 text-center">
      <div>
        <h1 className="text-section-title font-semibold">{title}</h1>
        {description && (
          <p className="mt-2 text-small text-muted-fg">{description}</p>
        )}
        <Link
          to={to}
          className="mt-4 inline-flex h-11 items-center rounded-control bg-primary px-5 text-small font-semibold text-primary-fg"
        >
          {linkLabel}
        </Link>
      </div>
    </div>
  );
});

export default function ExamPage() {
  const { attemptId } = useParams();
  const navigate = useNavigate();
  const { attempt, exam, remaining, loadError, finish, choose, flag } =
    useExamSession(attemptId);

  // Centralized, validated section/question navigation state.
  const { nav, actions, cleanup } = useSectionNav(exam, attemptId);

  const [navOpen, setNavOpen] = useState(false);
  const [sectionConfirmOpen, setSectionConfirmOpen] = useState(false);
  const [submitOpen, setSubmitOpen] = useState(false);

  const sectionIndex = Math.min(
    nav.sectionIndex,
    Math.max(0, (exam?.sections.length ?? 1) - 1),
  );
  const section = exam?.sections[sectionIndex];
  const sectionIndices = useMemo(
    () => (exam ? sectionQuestionIndices(exam, sectionIndex) : []),
    [exam, sectionIndex],
  );

  const isCompleted = useCallback(
    (i) => (exam ? isSectionCompleted(nav, i) : false),
    [exam, nav],
  );
  const isAccessible = useCallback(
    (i) => (exam ? isSectionAccessible(nav, exam, i) : false),
    [exam, nav],
  );

  // Per-section answered state (section positions 1..12).
  const sectionAnsweredMap = useMemo(
    () =>
      exam && attempt
        ? sectionIndices.map((globalIndex) =>
            isAnswered(attempt, exam.questions[globalIndex].id),
          )
        : [],
    [exam, attempt, sectionIndices],
  );
  const sectionAnsweredCount = sectionAnsweredMap.filter(Boolean).length;
  const unansweredNumbers = useMemo(
    () =>
      exam && attempt ? unansweredInSection(exam, attempt, sectionIndex) : [],
    [exam, attempt, sectionIndex],
  );

  // Defense-in-depth: guard against tampered/restored nav state that
  // normalize() could not yet see (exam still loading) or manipulation.
  const safeSectionIndex = isAccessible(sectionIndex)
    ? sectionIndex
    : Math.min(nav.completedSections.length, (exam?.sections.length ?? 1) - 1);
  const safeQuestionGlobal =
    sectionIndices[nav.questionIndex] ?? sectionIndices[0] ?? 0;

  const submit = useCallback(
    (mode) => {
      finish(mode);
      cleanup();
      navigate(`/results/${attemptId}`, { replace: true });
    },
    [finish, navigate, attemptId, cleanup],
  );

  const onChoose = useCallback(
    (optionId) => {
      if (!exam || !isAccessible(nav.sectionIndex)) return;
      const q = exam.questions[sectionIndices[nav.questionIndex]];
      if (q) choose(q.id, optionId);
    },
    [
      exam,
      choose,
      nav.sectionIndex,
      nav.questionIndex,
      sectionIndices,
      isAccessible,
    ],
  );

  const onToggleFlag = useCallback(() => {
    if (!exam || !isAccessible(nav.sectionIndex)) return;
    const q = exam.questions[sectionIndices[nav.questionIndex]];
    if (q) flag(q.id);
  }, [
    exam,
    flag,
    nav.questionIndex,
    sectionIndices,
    isAccessible,
    nav.sectionIndex,
  ]);

  const onJump = useCallback(
    (sectionPosition) => actions.jump(nav.sectionIndex, sectionPosition),
    [actions, nav.sectionIndex],
  );

  const requestFinishSection = useCallback(() => {
    // Final section: completing it finishes the whole exam → submit dialog.
    if (nav.sectionIndex >= exam.sections.length - 1) {
      setSubmitOpen(true);
      return;
    }
    setSectionConfirmOpen(true);
  }, [nav.sectionIndex, exam]);
  const cancelFinishSection = useCallback(
    () => setSectionConfirmOpen(false),
    [],
  );
  const confirmFinishSection = useCallback(() => {
    setSectionConfirmOpen(false);
    actions.completeSection();
  }, [actions]);

  const openNav = useCallback(() => setNavOpen(true), []);
  const closeNav = useCallback(() => setNavOpen(false), []);
  const openSubmit = useCallback(() => setSubmitOpen(true), []);
  const cancelSubmit = useCallback(() => setSubmitOpen(false), []);
  const confirmSubmit = useCallback(() => {
    setSubmitOpen(false);
    submit("manual");
  }, [submit]);

  if (!attempt) {
    return (
      <GateScreen
        title="Attempt not found"
        description="This exam attempt does not exist or was cleared."
        to="/mock-tests"
        linkLabel="Back to mock tests"
      />
    );
  }

  if (loadError) {
    return (
      <GateScreen
        title="Exam unavailable"
        description="This exam could not be loaded. Please return to the mock-test library and try again."
        to="/mock-tests"
        linkLabel="Back to mock tests"
      />
    );
  }

  if (!exam) {
    return (
      <div className="grid min-h-svh place-items-center p-6">
        <p className="text-small text-muted-fg">Loading exam…</p>
      </div>
    );
  }

  if (attempt.status !== "in-progress") {
    return (
      <GateScreen
        title={
          attempt.status === "expired"
            ? "Time expired — exam submitted"
            : "Exam already submitted"
        }
        description={
          attempt.status === "expired"
            ? "Your answers were saved automatically when the timer ran out."
            : undefined
        }
        to={`/results/${attempt.id}`}
        linkLabel="View result"
      />
    );
  }

  const allSectionsCompleted =
    nav.completedSections.length >= exam.sections.length;
  const currentQuestion = exam.questions[safeQuestionGlobal];
  const response = findResponseOrNull(attempt, currentQuestion.id);

  return (
    <div className="flex min-h-svh flex-col bg-bg text-fg">
      <ExamHeader exam={exam} remaining={remaining} />

      <div className="mx-auto w-full max-w-[55rem] px-4 pt-3 md:px-6">
        <SectionProgress
          exam={exam}
          nav={nav}
          isCompleted={isCompleted}
          isAccessible={isAccessible}
        />
      </div>

      <div className="mx-auto flex w-full max-w-[55rem] flex-1 items-start gap-4 px-4 py-4 md:px-6 md:py-5 lg:grid lg:grid-cols-[16rem_minmax(0,1fr)] lg:items-start lg:gap-4 lg:px-6">
        <aside className="hidden lg:block lg:w-full">
          <div className="max-h-[calc(100svh-15rem)] overflow-y-auto rounded-card">
            <QuestionNavigator
              exam={exam}
              attempt={attempt}
              sectionIndex={safeSectionIndex}
              current={safeQuestionGlobal}
              onJump={onJump}
              onClose={closeNav}
            />
          </div>
        </aside>

        <QuestionView
          question={currentQuestion}
          flagged={response?.isFlagged ?? false}
          selectedOptionIds={response?.selectedOptionIds ?? []}
          onChoose={onChoose}
          onToggleFlag={onToggleFlag}
        />
      </div>

      {allSectionsCompleted ? (
        <ExamSubmitControls onOpenNav={openNav} onSubmit={openSubmit} />
      ) : (
        <ExamControls
          sectionQuestionIndex={nav.questionIndex}
          sectionTotal={sectionIndices.length}
          sectionTitle={section?.title}
          sectionAnsweredCount={sectionAnsweredCount}
          sectionAnsweredMap={sectionAnsweredMap}
          onJump={onJump}
          onPrevious={actions.previous}
          onNext={actions.next}
          onOpenNav={openNav}
          onFinishSection={requestFinishSection}
        />
      )}

      {navOpen && (
        <div className="lg:hidden">
          <button
            type="button"
            aria-label="Close navigator"
            onClick={closeNav}
            className="fixed inset-0 z-30 bg-black/40"
          />
          <QuestionNavigator
            exam={exam}
            attempt={attempt}
            sectionIndex={safeSectionIndex}
            current={safeQuestionGlobal}
            onJump={onJump}
            onClose={closeNav}
            overlay
          />
        </div>
      )}

      <SectionCompletionDialog
        open={sectionConfirmOpen}
        sectionTitle={section?.title}
        nextSectionTitle={exam.sections[sectionIndex + 1]?.title}
        unanswered={unansweredNumbers}
        onCancel={cancelFinishSection}
        onConfirm={confirmFinishSection}
      />

      <SubmitDialog
        open={submitOpen}
        unansweredCount={
          exam.questions.length -
          exam.questions.filter((q) => isAnswered(attempt, q.id)).length
        }
        total={exam.questions.length}
        onCancel={cancelSubmit}
        onConfirm={confirmSubmit}
      />
    </div>
  );
}

function findResponseOrNull(attempt, questionId) {
  return attempt.responses.find((r) => r.questionId === questionId) ?? null;
}

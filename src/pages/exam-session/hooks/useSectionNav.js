import { useCallback, useEffect, useMemo, useReducer, useRef } from "react";
import {
  clearSectionNav,
  confirmCompleteSection,
  createSectionNavState,
  isSectionAccessible,
  loadSectionNav,
  moveQuestion,
  saveSectionNav,
  validateQuestionJump,
} from "../../../utils/sectionNavigation";

/**
 * Centralized, reducer-based navigation state for the section-locked exam.
 *
 * Every navigation request is validated here (never by UI state alone):
 * - jumps into locked/completed/future sections are denied,
 * - state is re-normalized from persisted data on mount and on exam load,
 *   so manipulated localStorage cannot unlock completed sections,
 * - popstate (browser back/forward) is ignored for navigation purposes,
 *   which prevents history from restoring access to a completed section,
 * - each accepted change is persisted so a refresh keeps the current
 *   section, completed-section locks and pagination position.
 */
function navReducer(state, action) {
  const { exam } = action;
  switch (action.type) {
    case "hydrate":
      return createSectionNavState(exam, action.persisted);
    case "jump": {
      // Access validation: only the active section may be viewed.
      if (!isSectionAccessible(state, exam, action.sectionIndex)) return state;
      return validateQuestionJump(
        state,
        exam,
        action.sectionIndex,
        action.questionIndex,
      );
    }
    case "previous":
      return moveQuestion(state, exam, -1);
    case "next":
      return moveQuestion(state, exam, 1);
    case "complete-section":
      return confirmCompleteSection(state, exam);
    default:
      return state;
  }
}

export function useSectionNav(exam, attemptId) {
  const [state, dispatch] = useReducer(navReducer, {
    sectionIndex: 0,
    questionIndex: 0,
    completedSections: [],
  });

  const examRef = useRef(null);
  const attemptIdRef = useRef(attemptId);
  useEffect(() => {
    examRef.current = exam;
  }, [exam]);

  // Hydrate from storage once per attempt, after the exam is known
  // (normalize() immediately discards any tampered/stale values).
  useEffect(() => {
    if (!exam || attemptIdRef.current === attemptId) return;
    attemptIdRef.current = attemptId;
    dispatch({
      type: "hydrate",
      exam,
      persisted: loadSectionNav(attemptId),
    });
  }, [exam, attemptId]);

  // Persist every accepted navigation change.
  useEffect(() => {
    if (exam && attemptIdRef.current === attemptId) {
      saveSectionNav(attemptId, state);
    }
  }, [state, exam, attemptId]);

  // Browser back/forward must never restore access to a completed
  // section: popstate never dispatches navigation, so the current
  // (validated) state always wins over any history entry.
  useEffect(() => {
    const onPopState = () => {
      dispatch({
        type: "hydrate",
        exam: examRef.current,
        persisted: loadSectionNav(attemptIdRef.current),
      });
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const actions = useMemo(
    () => ({
      jump: (sectionIndex, questionIndex) =>
        dispatch({ type: "jump", exam: examRef.current, sectionIndex, questionIndex }),
      previous: () => dispatch({ type: "previous", exam: examRef.current }),
      next: () => dispatch({ type: "next", exam: examRef.current }),
      completeSection: () =>
        dispatch({ type: "complete-section", exam: examRef.current }),
    }),
    [],
  );

  const cleanup = useCallback(() => {
    if (attemptIdRef.current) clearSectionNav(attemptIdRef.current);
  }, []);

  return { nav: state, actions, cleanup };
}

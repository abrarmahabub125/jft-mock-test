import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import DashboardLayout from "./components/layout/DashboardLayout";
import PageLoading from "./components/ui/PageLoading";

// Route-level code splitting: each page ships as its own chunk.
const LandingPage = lazy(() => import("./pages/landing/LandingPage"));
const DashboardPage = lazy(() => import("./pages/dashboard/DashboardPage"));
const MockTestLibraryPage = lazy(
  () => import("./pages/exams/MockTestLibraryPage"),
);
const TestDetailPage = lazy(() => import("./pages/exams/TestDetailPage"));
const ExamPage = lazy(() => import("./pages/exam-session/ExamPage"));
const ResultsPage = lazy(() => import("./pages/results/ResultsPage"));
const ReviewPage = lazy(() => import("./pages/results/ReviewPage"));
const PracticeHubPage = lazy(() => import("./pages/practice/PracticeHubPage"));
const PracticeCategoryPage = lazy(
  () => import("./pages/practice/PracticeCategoryPage"),
);
const NotFoundPage = lazy(() => import("./components/common/NotFoundPage"));

export default function App() {
  return (
    <Suspense fallback={<PageLoading />}>
      <Routes>
        <Route element={<DashboardLayout />}>
          <Route path="/" element={<LandingPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/mock-tests" element={<MockTestLibraryPage />} />
          <Route path="/mock-tests/:testId" element={<TestDetailPage />} />
          <Route path="/results/:attemptId" element={<ResultsPage />} />
          <Route path="/results/:attemptId/review" element={<ReviewPage />} />
          <Route path="/practice" element={<PracticeHubPage />} />
          <Route
            path="/practice/:category"
            element={<PracticeCategoryPage />}
          />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
        {/* Exam uses a focused layout without site navigation. */}
        <Route path="/exam/:attemptId" element={<ExamPage />} />
      </Routes>
    </Suspense>
  );
}

# Master Prompt: Build a JFT-Basic Mock Test Web Application

> Copy this prompt into your AI coding agent (Cursor, Claude Code,
> Codex, etc.) after opening the target React project.\
> The goal is to establish a production-quality application foundation
> first---not to rush into building every feature at once.

------------------------------------------------------------------------

## 1. Your Role

Act as a **senior frontend architect, product designer, and UI/UX
engineer**. Build a polished, responsive **JFT-Basic (Japan Foundation
Test for Basic Japanese) mock-test web application** for learners
preparing for the exam.

The application should feel like a focused Japanese-learning assessment
platform: calm, trustworthy, modern, accessible, and easy to use for
learners who may be taking a timed test for the first time.

Work directly in the existing repository. Before changing anything:

1.  Inspect the repository structure, package manager, installed
    dependencies, scripts, existing components, and configuration.
2.  Identify whether this is a new or existing React application.
3.  Preserve useful existing code and conventions.
4.  Do not replace working configuration blindly.
5.  Summarize the current setup and your implementation plan.
6.  Then implement the foundation in small, verifiable steps.

Do not stop after writing a plan. Make the actual changes, run the
available checks, and report what was completed.

------------------------------------------------------------------------

## 2. Product Definition

### Product purpose

Create a web platform where learners can:

-   Understand the JFT-Basic exam structure.
-   Practice with topic-based questions.
-   Take full-length, timed mock tests.
-   Answer listening, reading, vocabulary, and conversation-related
    questions.
-   Review answers and explanations after a test.
-   Track scores, progress, and areas that need improvement.
-   Continue learning from previous attempts.

### Target users

-   Beginner and elementary Japanese learners.
-   Learners preparing for JFT-Basic and an A2-level Japanese
    communication goal.
-   Users who need a simple interface, clear instructions, and a
    distraction-free test experience.
-   Desktop, tablet, and mobile users.

### Product principles

1.  **Exam-first experience:** during a mock test, the question and
    answer controls must be the visual priority.
2.  **Clarity over decoration:** avoid unnecessary gradients, excessive
    cards, visual noise, and distracting animation.
3.  **Consistent interaction:** buttons, question navigation, answer
    selection, timers, and dialogs must behave predictably.
4.  **Accessible by default:** keyboard navigation, visible focus
    states, semantic HTML, sufficient contrast, and readable typography.
5.  **Responsive by design:** the test experience must work on small
    screens without hiding essential controls.
6.  **Trustworthy results:** scoring logic and answer review must be
    transparent and deterministic.
7.  **Maintainable architecture:** separate UI, domain logic, data, and
    infrastructure.

Do not claim the app is officially affiliated with The Japan Foundation.
Use original practice content or properly licensed content. Do not
reproduce protected official exam questions.

------------------------------------------------------------------------

## 3. Technical Stack

First inspect the repository. If it is empty or does not already have an
equivalent setup, use:

-   **React** with functional components and hooks.
-   **TypeScript** with strict type checking.
-   **Vite** as the development/build tool.
-   **Tailwind CSS** using the version compatible with the installed
    project.
-   **shadcn/ui** for accessible, composable UI primitives.
-   **Lucide React** for icons.
-   **React Router** for routing.
-   **TanStack Query** when server-state fetching is introduced.
-   **React Hook Form + Zod** for validated forms where appropriate.
-   **Zustand** only if shared client state becomes complex; do not add
    it just for the sake of adding a state library.
-   **date-fns** for date formatting if needed.
-   **Vitest + React Testing Library** for unit and component tests.
-   **Playwright** for important end-to-end flows when the project is
    ready.

### Dependency rules

-   Check the installed versions before adding packages.
-   Use compatible package versions; do not mix Tailwind v3 and v4
    configuration patterns.
-   Prefer native React and browser capabilities when a dependency is
    unnecessary.
-   Avoid duplicate libraries with overlapping responsibilities.
-   Do not install a large component library in addition to shadcn/ui.
-   Keep the package scripts reliable and document any new commands.

### Initial scripts

Ensure the project has suitable scripts, adapted to its package manager:

-   `dev`
-   `build`
-   `preview`
-   `lint`
-   `typecheck`
-   `test`

Do not claim a script works until you run it.

------------------------------------------------------------------------

## 4. Design Direction

Create a distinctive Japanese-learning product identity. The visual
language should be modern, calm, structured, and academic without
looking like an outdated school portal.

### Visual concept

-   Light-first interface with a carefully designed dark theme.
-   Warm off-white or neutral page backgrounds.
-   Deep ink/navy text for strong readability.
-   A restrained Japanese vermilion/red accent.
-   Muted green for correct answers and positive progress.
-   Amber for warnings and time-sensitive states.
-   Red for errors, destructive actions, and incorrect answers.
-   Subtle borders and restrained shadows.
-   Rounded corners, but avoid making every element excessively
    pill-shaped.
-   Consistent spacing and alignment.
-   Clear hierarchy between page title, section title, question,
    instructions, and metadata.

Use Japanese-inspired visual cues sparingly. Do not cover the interface
with flags, sakura illustrations, random Japanese characters, or
decorative motifs that reduce usability.

### Suggested design personality

-   Clean and focused.
-   Friendly but not childish.
-   Professional but not corporate.
-   Minimal but not empty.
-   Confident typography and clear spacing.
-   Strong visual distinction between learning/dashboard pages and the
    active exam interface.

### Typography

Use a readable sans-serif family that supports Latin and Japanese
characters. Choose a reliable Japanese fallback stack, for example:

``` css
font-family:
  "Inter",
  "Noto Sans JP",
  "Hiragino Kaku Gothic ProN",
  "Yu Gothic",
  Meiryo,
  sans-serif;
```

If using font packages, verify licensing, loading behavior, and Japanese
glyph coverage. Avoid loading unnecessary font weights.

------------------------------------------------------------------------

## 5. Design Token System

Create one coherent token system and make components consume semantic
tokens rather than hard-coded colors.

Use CSS custom properties as the source of truth. Support light and dark
themes. Map tokens to Tailwind utilities using the configuration
approach appropriate to the installed Tailwind version.

### Required token categories

#### Color tokens

Define semantic tokens for:

-   `background`
-   `foreground`
-   `surface`
-   `surface-foreground`
-   `card`
-   `card-foreground`
-   `popover`
-   `popover-foreground`
-   `primary`
-   `primary-foreground`
-   `secondary`
-   `secondary-foreground`
-   `muted`
-   `muted-foreground`
-   `accent`
-   `accent-foreground`
-   `destructive`
-   `destructive-foreground`
-   `border`
-   `input`
-   `ring`

Also define product-specific semantic tokens:

-   `success`
-   `success-foreground`
-   `warning`
-   `warning-foreground`
-   `info`
-   `info-foreground`
-   `exam-active`
-   `exam-answered`
-   `exam-unanswered`
-   `exam-flagged`
-   `answer-correct`
-   `answer-incorrect`

Do not communicate status using color alone. Add labels, icons, or text
where appropriate.

#### Typography tokens

Define a consistent type scale for:

-   Display/hero
-   Page title
-   Section title
-   Card title
-   Body
-   Small body
-   Caption
-   Overline/eyebrow
-   Question text
-   Japanese text

Set sensible line heights and font weights. Japanese question text
should have enough line height to remain readable.

#### Spacing tokens

Use a consistent spacing scale. Avoid arbitrary one-off values unless
the layout genuinely requires them.

#### Radius tokens

Define semantic radii for:

-   Small controls
-   Inputs
-   Cards
-   Dialogs
-   Large panels
-   Pills

#### Elevation tokens

Define a restrained shadow scale. Prefer borders and surface contrast
over heavy shadows.

#### Layout tokens

Define:

-   Main content max width
-   Dashboard content width
-   Exam content width
-   Sidebar width
-   Header height
-   Mobile navigation height
-   Standard page gutters

#### Motion tokens

Define short, purposeful transitions for hover, focus, menus, dialogs,
and progress changes. Respect `prefers-reduced-motion`.

### Theme implementation requirements

-   Put global tokens in a clearly named stylesheet such as
    `src/styles/tokens.css`.
-   Put global resets and base element styles in
    `src/styles/globals.css`.
-   Keep component-specific styles close to their components or use
    Tailwind utilities.
-   Add a reliable light/dark theme strategy.
-   Ensure charts, question states, and feedback colors remain legible
    in both themes.
-   Do not scatter raw hex values throughout components.

------------------------------------------------------------------------

## 6. Tailwind CSS and shadcn/ui Foundation

Set up Tailwind CSS correctly for the installed version.

### Requirements

1.  Confirm the Tailwind version before editing configuration.
2.  Use the matching Vite plugin/configuration and CSS entry-point
    syntax.
3.  Configure content scanning or source detection correctly.
4.  Map semantic CSS variables to Tailwind color utilities.
5.  Configure the font families and any required radius variables.
6.  Ensure dark mode works with the chosen class or data-attribute
    strategy.
7.  Install and initialize shadcn/ui using the current compatible CLI
    workflow.
8.  Configure the shadcn aliases consistently with `tsconfig` and Vite.
9.  Use shadcn primitives as a foundation, not as a reason to make every
    page look generic.
10. Customize variants and composition to match the product design
    system.

### Initial shadcn/ui components

Add only the components needed for the foundation and first screens,
such as:

-   Button
-   Card
-   Input
-   Label
-   Badge
-   Separator
-   Tabs
-   Progress
-   Radio Group
-   Checkbox
-   Select
-   Dialog
-   Alert Dialog
-   Dropdown Menu
-   Tooltip
-   Sheet
-   Skeleton
-   Sonner/toast, if needed

Do not install every available shadcn component preemptively.

------------------------------------------------------------------------

## 7. Application Architecture

Build a feature-oriented structure. Keep shared primitives separate from
product features.

Suggested structure:

``` text
src/
├── app/
│   ├── App.tsx
│   ├── router.tsx
│   ├── providers.tsx
│   └── layouts/
│       ├── RootLayout.tsx
│       ├── MarketingLayout.tsx
│       ├── DashboardLayout.tsx
│       └── ExamLayout.tsx
│
├── assets/
│   ├── images/
│   └── icons/
│
├── components/
│   ├── ui/                  # shadcn/ui primitives
│   ├── shared/
│   │   ├── AppLogo.tsx
│   │   ├── ThemeToggle.tsx
│   │   ├── PageHeader.tsx
│   │   ├── EmptyState.tsx
│   │   ├── LoadingState.tsx
│   │   └── ErrorState.tsx
│   └── navigation/
│       ├── AppSidebar.tsx
│       ├── AppHeader.tsx
│       └── MobileNavigation.tsx
│
├── features/
│   ├── dashboard/
│   │   ├── components/
│   │   ├── pages/
│   │   └── types/
│   ├── exams/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── utils/
│   │   └── types/
│   ├── practice/
│   │   ├── components/
│   │   ├── pages/
│   │   └── types/
│   ├── results/
│   │   ├── components/
│   │   ├── pages/
│   │   └── types/
│   └── profile/
│       ├── components/
│       └── pages/
│
├── data/
│   ├── mock/
│   └── constants/
│
├── hooks/
├── lib/
│   ├── utils.ts
│   └── formatters.ts
│
├── services/
├── stores/
├── styles/
│   ├── tokens.css
│   └── globals.css
│
├── types/
└── main.tsx
```

Adjust this structure if the repository already follows a sound
convention. Do not create empty folders or placeholder abstractions
without a real use.

### Architecture rules

-   Keep route definitions in one clear place.
-   Keep domain types independent of UI components.
-   Keep scoring and exam-session logic out of React components.
-   Keep reusable UI components free from exam-specific business logic.
-   Use feature-level components for feature-specific behavior.
-   Avoid giant components and giant `index.ts` barrel files.
-   Avoid circular imports.
-   Use explicit, meaningful names.
-   Prefer composition over deeply nested conditionals.
-   Keep files focused and reasonably small.
-   Do not create abstractions that only wrap one line without adding
    value.

------------------------------------------------------------------------

## 8. Route and Page Architecture

Create the route foundation for these pages. The first implementation
phase should build the shared layouts and representative screens, with
realistic mock data.

  -----------------------------------------------------------------------
  Route                   Page                    Purpose
  ----------------------- ----------------------- -----------------------
  `/`                     Landing page            Explain the platform
                                                  and direct users to
                                                  practice

  `/dashboard`            Dashboard               Overview of progress
                                                  and recent activity

  `/mock-tests`           Mock test library       Browse available mock
                                                  exams

  `/mock-tests/:testId`   Test overview           Show instructions,
                                                  sections, and test
                                                  details

  `/exam/:attemptId`      Active exam             Timed question-taking
                                                  experience

  `/results/:attemptId`   Results                 Score, performance, and
                                                  answer review

  `/practice`             Practice hub            Practice by skill or
                                                  topic

  `/practice/:category`   Practice category       Topic-based practice

  `/history`              Attempt history         Previous attempts and
                                                  progress

  `/profile`              Profile/settings        Learner preferences and
                                                  account settings
  -----------------------------------------------------------------------

Use route-level layouts. The active exam should have a dedicated layout
that removes unnecessary dashboard navigation and keeps the learner
focused.

### Landing page foundation

Include:

-   Clear hero heading and short value proposition.
-   Primary CTA to start a mock test.
-   Secondary CTA to explore practice.
-   A concise explanation of the practice workflow.
-   A small overview of supported learning areas.
-   Trustworthy, non-official disclaimer.
-   Responsive footer.

### Dashboard foundation

Include:

-   Welcome area.
-   Continue learning or start a mock test CTA.
-   Progress summary.
-   Recent test attempts.
-   Skill/category performance overview.
-   Recommended next practice area.
-   Empty states for new users.

### Mock test library

Include:

-   Test cards with title, estimated duration, question count, and
    difficulty/level label where supported by the data.
-   Filters or tabs for all, not started, and completed.
-   Clear start/resume actions.
-   An accessible empty state.

### Test overview

Include:

-   Test title and description.
-   Instructions.
-   Time limit and question count from the test data.
-   Skill/section breakdown.
-   Start test action.
-   Confirmation dialog before starting if appropriate.

### Active exam page

This is the most important experience. Design it as a focused assessment
workspace.

Include:

-   Test title and current section.
-   Countdown timer with warning states.
-   Question number and total count.
-   Question prompt with Japanese text support.
-   Optional image or audio content area.
-   Answer options with clear selected/focus states.
-   Previous and next controls.
-   Question navigator with answered, unanswered, and flagged states.
-   Mark-for-review control.
-   Save/submit behavior.
-   Submit confirmation dialog.
-   Clear behavior when time expires.

On mobile, make the question content primary and keep navigation
controls reachable. Do not allow a sidebar or question navigator to
consume the entire screen.

### Results page

Include:

-   Overall score and completion status.
-   Correct/incorrect/unanswered summary.
-   Skill/category breakdown when the data supports it.
-   Time used.
-   Review answers action.
-   Explanations for questions where explanations are available.
-   Retry action.
-   Return to dashboard action.

Do not invent an official pass/fail threshold. If a threshold is
configurable, label it clearly as a platform setting and not an official
result.

------------------------------------------------------------------------

## 9. Exam Domain Model and TypeScript Types

Create typed domain models before implementing complex exam UI.

Use a flexible model that can support multiple question formats. A
starting point:

``` ts
export type ExamSection =
  | "script-vocabulary"
  | "conversation-expression"
  | "listening"
  | "reading";

export type QuestionType =
  | "single-choice"
  | "multiple-choice"
  | "image-choice"
  | "audio-choice"
  | "text-response";

export interface AnswerOption {
  id: string;
  text?: string;
  imageUrl?: string;
  audioUrl?: string;
}

export interface ExamQuestion {
  id: string;
  section: ExamSection;
  type: QuestionType;
  prompt: string;
  promptTranslation?: string;
  options?: AnswerOption[];
  media?: {
    type: "image" | "audio";
    url: string;
    alt?: string;
  };
  explanation?: string;
  points: number;
}

export interface ExamSectionConfig {
  id: ExamSection;
  title: string;
  description?: string;
  questionIds: string[];
}

export interface MockTest {
  id: string;
  title: string;
  description: string;
  durationMinutes: number;
  questions: ExamQuestion[];
  sections: ExamSectionConfig[];
  createdAt?: string;
}

export interface QuestionResponse {
  questionId: string;
  selectedOptionIds: string[];
  textResponse?: string;
  isFlagged: boolean;
  answeredAt?: string;
}

export type ExamAttemptStatus =
  | "not-started"
  | "in-progress"
  | "submitted"
  | "expired";

export interface ExamAttempt {
  id: string;
  testId: string;
  status: ExamAttemptStatus;
  startedAt?: string;
  submittedAt?: string;
  responses: QuestionResponse[];
}
```

Refine these types as needed. Ensure the type model can represent
unanswered questions, multiple selected options, media questions, and
future server-backed attempts.

Do not put answer keys in client-visible question data for a production
exam system. For an initial local prototype, mock answer keys may be
used in a clearly isolated development dataset. In a real backend,
answer validation and scoring must be performed server-side.

------------------------------------------------------------------------

## 10. Exam Engine Foundation

Implement exam behavior as domain logic, not as scattered component
state.

Create pure functions or a dedicated exam-session module for:

-   Starting an attempt.
-   Selecting an answer.
-   Changing an answer.
-   Marking/unmarking a question for review.
-   Moving to the previous/next question.
-   Calculating answered and unanswered counts.
-   Calculating remaining time.
-   Submitting an attempt.
-   Scoring an attempt.
-   Building a result summary.

### Important behavior

-   A selected answer must remain selected when navigating between
    questions.
-   A question must not be counted as answered merely because it was
    visited.
-   Mark-for-review must be independent of answer selection.
-   The timer must not reset when the user changes questions.
-   Refresh behavior must be explicitly designed. For the local
    prototype, persist safe attempt progress locally if appropriate.
-   Submission must be guarded against duplicate execution.
-   Expired attempts must not accept further answers.
-   Confirm before manual submission.
-   Do not rely only on a browser interval for authoritative timing in a
    future multi-device/server implementation.
-   Store timestamps in a consistent format.
-   Keep score calculations deterministic and testable.

For the prototype, use a local mock repository and local persistence
behind a service interface. Keep the UI independent of whether the data
later comes from an API.

------------------------------------------------------------------------

## 11. Mock Data Foundation

Create a small, original sample dataset to demonstrate the architecture.

Include:

-   At least one sample mock test.
-   A small set of original questions.
-   Examples of single-choice questions.
-   At least one image-based question if a suitable local asset exists.
-   At least one audio question using a clearly identified placeholder
    or original audio asset.
-   Explanations for sample questions.
-   Sample dashboard history data.

Do not use random text as if it were authentic exam content. Mark sample
content as demo/practice content. Do not hotlink unknown media assets.
Keep asset paths configurable.

------------------------------------------------------------------------

## 12. Component Architecture

Build reusable components with clear responsibilities.

### Shared components

-   `AppLogo`
-   `PageHeader`
-   `ThemeToggle`
-   `StatCard`
-   `ProgressCard`
-   `EmptyState`
-   `LoadingState`
-   `ErrorState`
-   `ConfirmDialog`

### Exam components

-   `ExamHeader`
-   `ExamTimer`
-   `SectionIndicator`
-   `QuestionCard`
-   `QuestionPrompt`
-   `AnswerOption`
-   `AnswerOptionGroup`
-   `QuestionNavigator`
-   `QuestionStatusLegend`
-   `FlagQuestionButton`
-   `ExamFooterNavigation`
-   `SubmitExamDialog`
-   `ExamProgress`

### Results components

-   `ResultSummary`
-   `ScoreCard`
-   `SkillBreakdown`
-   `AnswerReviewList`
-   `AnswerReviewItem`
-   `RetryTestButton`

Component rules:

-   Use typed props.
-   Keep components accessible.
-   Avoid components with too many unrelated responsibilities.
-   Avoid passing large unrelated objects through many layers.
-   Use composition for optional content.
-   Keep business logic in hooks/services/domain modules, not in
    presentational components.
-   Use loading, error, and empty states where data can be unavailable.

------------------------------------------------------------------------

## 13. Responsive and Accessibility Requirements

### Responsive breakpoints

Use the project's Tailwind breakpoints consistently.

-   **Mobile:** single-column layout, compact header, reachable exam
    controls, no horizontal overflow.
-   **Tablet:** balanced content width and collapsible navigation.
-   **Desktop:** dashboard sidebar and wider content area; focused exam
    layout.
-   **Large desktop:** constrain line length and content width instead
    of stretching everything.

### Accessibility

-   Use semantic landmarks and heading hierarchy.
-   Every input must have a label or accessible name.
-   All interactive controls must be keyboard accessible.
-   Provide visible focus indicators.
-   Use correct button types.
-   Ensure dialogs manage focus correctly.
-   Do not use color as the only status indicator.
-   Ensure text and control contrast meet WCAG AA where applicable.
-   Provide useful alt text for meaningful images.
-   Provide accessible labels for icon-only buttons.
-   Audio controls must be keyboard accessible.
-   Avoid unexpected focus movement when changing questions.
-   Announce important timer/submission state changes appropriately
    without announcing every second to screen readers.
-   Respect reduced-motion preferences.

------------------------------------------------------------------------

## 14. State, Data, and Persistence Strategy

Keep state ownership clear.

### Local UI state

Use React state for local interactions such as open dialogs, selected
tabs, and temporary menu state.

### Exam session state

Use a dedicated exam-session hook/store only where shared state requires
it. Keep transitions predictable and testable.

### Server state

When an API exists, use TanStack Query for fetching, caching, mutations,
retries, and loading/error states.

### Persistence

For the first prototype:

-   Use a repository/service abstraction.
-   Use local storage or IndexedDB only for appropriate non-sensitive
    prototype progress.
-   Version persisted data so future schema changes can be handled.
-   Validate persisted data before trusting it.
-   Handle missing, malformed, or outdated saved state gracefully.

Do not store passwords, authentication secrets, or sensitive personal
data in local storage.

------------------------------------------------------------------------

## 15. Testing Foundation

Add tests for the highest-risk behavior first.

### Unit tests

Test:

-   Answer selection and updates.
-   Flagging/unflagging questions.
-   Answered/unanswered counts.
-   Navigation boundaries.
-   Timer calculations.
-   Submission behavior.
-   Score calculation.
-   Result summary generation.
-   Persisted attempt parsing and validation.

### Component tests

Test:

-   Answer options can be selected using a keyboard.
-   Selected answers have accessible state.
-   Question navigation updates the displayed question.
-   Submit confirmation opens and closes correctly.
-   Results display the expected summary.

### End-to-end flow

When Playwright is available, cover:

1.  Open mock test library.
2.  Open a test overview.
3.  Start an attempt.
4.  Answer questions.
5.  Navigate between questions.
6.  Flag a question.
7.  Submit the attempt.
8.  View the result.
9.  Review answers.

Do not write brittle tests that depend on exact styling classes.

------------------------------------------------------------------------

## 16. Implementation Phases

Implement in phases and verify each phase before moving forward.

### Phase 1 --- Repository audit and foundation

-   Inspect existing repository.
-   Confirm package manager and versions.
-   Set up or repair React + TypeScript + Vite foundations.
-   Configure Tailwind correctly.
-   Configure shadcn/ui aliases and utilities.
-   Add global styles and design tokens.
-   Add fonts and icon setup.
-   Configure routing and app providers.
-   Verify the app starts and builds.

### Phase 2 --- Design system

-   Build typography and color tokens.
-   Implement light and dark themes.
-   Establish spacing, radius, border, shadow, and motion conventions.
-   Add base buttons, cards, badges, inputs, dialogs, progress, and
    tabs.
-   Build a small design-system showcase route or development page if
    useful.

### Phase 3 --- Application shell

-   Build root layouts.
-   Build dashboard sidebar/header.
-   Build mobile navigation.
-   Build page containers and responsive behavior.
-   Add route-level loading and not-found states.

### Phase 4 --- Core screens

-   Build landing page.
-   Build dashboard.
-   Build mock test library.
-   Build test overview.
-   Build active exam UI.
-   Build results and review UI.
-   Use realistic mock data.

### Phase 5 --- Exam engine

-   Add domain types.
-   Add exam-session logic.
-   Add timer and navigation.
-   Add answer persistence.
-   Add submit flow and scoring.
-   Add result generation.

### Phase 6 --- Quality

-   Run lint, typecheck, tests, and production build.
-   Fix accessibility issues.
-   Verify mobile and desktop layouts.
-   Check light and dark themes.
-   Remove unused dependencies and dead code.
-   Document how to run the project.

Do not attempt to implement every future feature before the foundation
is stable.

------------------------------------------------------------------------

## 17. Code Quality Rules

-   TypeScript strict mode should remain enabled.
-   Avoid `any`; use explicit types or `unknown` with narrowing.
-   Avoid non-null assertions unless justified.
-   Do not suppress TypeScript or lint errors to make checks pass.
-   Do not leave broken imports or unused dependencies.
-   Do not duplicate design tokens.
-   Do not hard-code repeated labels and configuration values in
    multiple files.
-   Keep data separate from presentation.
-   Use clear error handling.
-   Do not use fake API calls that silently pretend to save data.
-   Do not create non-functional buttons.
-   Every visible interactive element must have a real action or be
    clearly disabled.
-   Add comments only where the intent is not obvious.
-   Prefer simple, readable code over clever abstractions.

------------------------------------------------------------------------

## 18. Definition of Done for the Foundation

The foundation is complete only when:

-   [ ] The React application starts successfully.
-   [ ] The production build succeeds.
-   [ ] TypeScript checks pass.
-   [ ] Lint passes, or any existing unrelated issues are clearly
    documented.
-   [ ] Tailwind utilities work with the installed version.
-   [ ] shadcn/ui components render correctly.
-   [ ] Light and dark themes work.
-   [ ] Semantic design tokens are centralized.
-   [ ] Routing and layouts are established.
-   [ ] Dashboard and mock-test screens render with mock data.
-   [ ] The active exam layout is responsive.
-   [ ] The exam domain types and core logic are separated from UI.
-   [ ] Basic tests cover scoring and answer state.
-   [ ] No major mobile overflow or keyboard-accessibility issue
    remains.
-   [ ] Setup and project structure are documented.

------------------------------------------------------------------------

## 19. Final Instructions to the Coding Agent

Before finishing:

1.  List the important files you created or modified.
2.  Explain the architecture and design-token approach briefly.
3.  State the exact commands you ran.
4.  Report the real result of each command.
5.  Mention any unresolved issues honestly.
6.  Explain how to start the development server.
7.  Identify what is implemented now versus what is intentionally left
    for a later phase.

**Do not claim that authentication, backend persistence, official exam
scoring, audio hosting, or production deployment exists unless it has
actually been implemented and verified.**

**Priority:** establish a strong, polished, maintainable React
foundation and a convincing first version of the JFT-Basic mock-test
experience. Build the design system and architecture before adding
unnecessary features.

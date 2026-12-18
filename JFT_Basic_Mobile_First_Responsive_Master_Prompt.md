# JFT-Basic Mock Test Platform

# Mobile-First Design, Responsive UI/UX & Full Application Development Master Prompt

**Purpose:** Build a polished, production-minded, mobile-first JFT-Basic
mock examination platform with a complete responsive experience, 20+
original mock tests, JSON-based exam content, timed exam sessions,
automatic scoring, detailed marksheets, and answer review.

**Use this prompt with:** Cursor, Claude Code, Codex, or another
repository-aware coding agent.

------------------------------------------------------------------------

# 0. Core Mission

Act as a senior product designer, mobile-first UX architect,
React/TypeScript engineer, accessibility specialist, and frontend
application architect.

Build a complete JFT-Basic practice and mock-test web application. The
application must be designed for mobile devices first, then
progressively enhanced for tablets, laptops, and large desktop displays.

Do not create a desktop website and simply shrink it for mobile. Start
with the constraints, interactions, content hierarchy, navigation, and
touch behavior of a small phone screen. Then enhance the layout when
more space becomes available.

The result must feel like a carefully designed Japanese-learning
assessment product---not a generic admin dashboard, not a copied LMS
template, and not a collection of unrelated shadcn cards.

## Non-negotiable requirements

1.  Mobile-first responsive design across the entire application.
2.  React + TypeScript + Vite, unless the existing repository already
    has a sound equivalent.
3.  Tailwind CSS configured for the installed version.
4.  shadcn/ui primitives, customized into a consistent product design
    system.
5.  Centralized semantic design tokens with light and dark themes.
6.  At least 20 distinct, original JFT-Basic-style practice mock tests.
7.  Exam content stored as separate, structured JSON files in a
    dedicated data directory.
8.  Correct answers and scoring rules must not be exposed to examinees
    before submission.
9.  Timed examination with answer selection, question navigation,
    flagging, persistence, and submission.
10. Automatic score calculation and a detailed marksheet after
    finishing.
11. Answer review with the examinee's response, correct response, and
    explanation after submission.
12. Accessible controls, keyboard support, reduced-motion support, and
    touch-friendly targets.
13. Meaningful empty, loading, error, offline, and confirmation states.
14. All visible interactive elements must work. No fake buttons or
    decorative controls pretending to be functional.
15. Verify the app with real commands and report results honestly.

------------------------------------------------------------------------

# 1. Start by Auditing the Existing Repository

Before writing or replacing code:

1.  Inspect the complete repository structure.
2.  Identify the package manager and lockfile.
3.  Inspect React, TypeScript, Vite, Tailwind, shadcn/ui, router, and
    test dependencies.
4.  Read existing design tokens, global styles, aliases, and
    configuration.
5.  Identify existing reusable components and useful features.
6.  Check the current application entry point and route setup.
7.  Identify broken or conflicting dependencies.
8.  Preserve working code and conventions wherever practical.

Then provide a short implementation plan and immediately begin
implementation.

Do not blindly overwrite `package.json`, Tailwind configuration,
TypeScript configuration, or existing source files.

If the repository is empty, establish the application foundation from
scratch.

Do not stop after providing a plan. Make the changes, run checks, fix
issues, and document what remains.

------------------------------------------------------------------------

# 2. Product Definition

## Product name

Use a configurable product identity. Do not hard-code a final brand name
across the application.

## Product purpose

Help learners prepare for the Japan Foundation Test for Basic Japanese
(JFT-Basic) through original practice questions, mock examinations,
progress tracking, and detailed post-exam feedback.

The platform should help learners:

-   Understand the exam format.
-   Practice vocabulary and Japanese scripts.
-   Improve conversation expressions.
-   Improve listening comprehension.
-   Improve reading comprehension.
-   Take timed mock tests.
-   Understand mistakes after submission.
-   Review previous attempts.
-   Identify weaker areas.
-   Track progress over time.

## Target audience

-   Beginner and elementary Japanese learners.
-   Learners working toward practical A2-level Japanese communication.
-   Students using Android phones, iPhones, tablets, laptops, and
    desktop computers.
-   Learners who may have limited screen space or inconsistent internet
    access.

## Product principles

-   Mobile-first, not mobile-afterthought.
-   Exam clarity before visual decoration.
-   Simple navigation and low cognitive load.
-   Consistent interaction patterns.
-   Readable Japanese typography.
-   Reliable question and scoring behavior.
-   Honest result reporting.
-   Accessible and inclusive interaction.
-   Fast loading and efficient asset usage.
-   Maintainable feature-oriented architecture.

## Brand and legal honesty

Do not state or imply that this platform is officially affiliated with
the Japan Foundation or that its practice score is an official JFT-Basic
result.

Use original questions or content that is appropriately licensed. Do not
reproduce protected official exam questions or answer keys.

Clearly label practice exams and generated results as unofficial
practice material.

------------------------------------------------------------------------

# 3. Technical Stack and Dependency Rules

Use the following stack unless the repository already has a compatible,
well-maintained alternative:

-   React
-   TypeScript with strict mode
-   Vite
-   Tailwind CSS, matching the installed version
-   shadcn/ui
-   Lucide React
-   React Router
-   React Hook Form and Zod where forms require validation
-   TanStack Query when server state is introduced
-   Zustand only if shared client state genuinely requires it
-   Vitest
-   React Testing Library
-   Playwright for end-to-end testing when available

## Dependency rules

1.  Inspect versions before installing.
2.  Do not mix Tailwind v3 and v4 configuration approaches.
3.  Do not install overlapping component libraries.
4.  Do not add a state-management library just for fashion.
5.  Avoid unnecessary dependencies.
6.  Keep the package manager and lockfile consistent.
7.  Use current compatible shadcn/ui setup conventions.
8.  Use native browser APIs where appropriate.
9.  Verify package scripts instead of assuming they work.

Expected scripts, adapted to the package manager:

-   `dev`
-   `build`
-   `preview`
-   `lint`
-   `typecheck`
-   `test`

------------------------------------------------------------------------

# 4. Mobile-First Design Strategy

## Fundamental rule

Write the default layout and styles for the smallest supported viewport.
Add larger-screen behavior with progressive enhancements.

Use mobile-first Tailwind patterns:

``` tsx
<div className="w-full px-4 sm:px-6 lg:px-8">
```

Avoid starting with desktop-specific widths and then attempting to
override every property for mobile.

## Target viewport coverage

Design and test at least these viewport sizes:

  Device category     Target viewport
  ----------------- -----------------
  Small phone               320 × 568
  Common phone              375 × 812
  Large phone               430 × 932
  Small tablet             768 × 1024
  Large tablet             1024 × 768
  Laptop                   1366 × 768
  Desktop                  1440 × 900
  Large desktop           1920 × 1080

These are test viewports, not rigid device-specific breakpoints.

## Responsive breakpoints

Use the project's configured Tailwind breakpoints consistently. Typical
defaults:

-   Base: below 640px
-   `sm`: 640px and above
-   `md`: 768px and above
-   `lg`: 1024px and above
-   `xl`: 1280px and above
-   `2xl`: 1536px and above

Do not create a new breakpoint for every individual component.

## Mobile layout rules

-   One primary content column by default.
-   Keep page gutters comfortable without wasting narrow screens.
-   Use full-width primary actions where appropriate.
-   Keep body text readable without horizontal scrolling.
-   Avoid fixed-width cards.
-   Avoid dense multi-column statistics.
-   Convert desktop tables into mobile cards or clearly labeled stacked
    rows.
-   Convert sidebars into sheets, drawers, or bottom navigation.
-   Avoid hover-only functionality.
-   Keep essential actions reachable by thumb.
-   Do not place important controls too close to screen edges.
-   Respect device safe areas.
-   Avoid unnecessary sticky elements.
-   Use sticky controls only when they genuinely improve the task.
-   Prevent nested scroll areas where possible.
-   Make dialogs fit short phone screens and allow internal scrolling.
-   Avoid tiny icon-only controls without accessible names.
-   Keep long Japanese text readable and wrap it naturally.
-   Do not truncate exam questions or answer options to fit a card.

## Touch interaction

-   Aim for 44 × 44 CSS px or larger interactive targets.
-   Provide visible pressed/selected states.
-   Leave enough spacing between adjacent controls.
-   Do not require hover to reveal instructions.
-   Use clear labels for important actions.
-   Ensure question options are easy to tap.
-   Do not make an entire complex container clickable if it contains
    other controls.
-   Support touch, mouse, keyboard, and assistive technology.

## Safe areas

Use safe-area-aware padding for sticky mobile navigation and bottom exam
controls where needed:

``` css
padding-bottom: max(1rem, env(safe-area-inset-bottom));
```

Ensure sticky elements do not cover question content, buttons, or
browser controls.

## Overflow rules

-   No horizontal page scrolling at supported widths.
-   Long titles must wrap safely.
-   Japanese text must wrap naturally.
-   Long option labels must remain readable.
-   Charts must fit the available container.
-   Navigation labels must not collide with icons.
-   Use `min-width: 0` for flex/grid children when needed.
-   Do not hide essential content with `overflow: hidden`.

------------------------------------------------------------------------

# 5. Product Visual Identity

Create a distinctive Japanese-learning assessment brand.

## Design personality

-   Modern
-   Calm
-   Focused
-   Trustworthy
-   Academic but friendly
-   Minimal but not empty
-   Clear and confident
-   Premium without excessive decoration

## Color direction

Use a light-first neutral foundation with a restrained Japanese
vermilion accent.

Suggested direction:

-   Warm off-white page background.
-   White or subtly tinted surfaces.
-   Deep ink/navy text.
-   Restrained vermilion primary accent.
-   Muted green for correct answers and success.
-   Amber for warnings and time-sensitive states.
-   Red for incorrect answers and destructive actions.
-   Cool neutral borders and muted text.

Treat these as visual direction, not permission to scatter hard-coded
colors across components.

## Avoid

-   Excessive gradients.
-   Large decorative Japanese flags.
-   Random sakura illustrations.
-   Decorative Japanese characters without purpose.
-   Too many shadows.
-   Overly rounded everything.
-   Every section being placed in a card.
-   Tiny low-contrast text.
-   Generic analytics-dashboard styling on the exam screen.
-   Animation that interferes with concentration.

## Typography

Use a readable font system with Japanese glyph coverage.

Example fallback stack:

``` css
font-family:
  "Inter",
  "Noto Sans JP",
  "Hiragino Kaku Gothic ProN",
  "Yu Gothic",
  Meiryo,
  sans-serif;
```

Verify font loading and Japanese character coverage. Avoid loading
excessive weights.

Use comfortable Japanese line-height, particularly for question prompts
and long reading passages.

------------------------------------------------------------------------

# 6. Design Token Architecture

Create a centralized semantic token system.

Suggested files:

``` text
src/styles/
├── tokens.css
├── globals.css
├── themes.css
└── utilities.css
```

Adapt this structure to the actual project; do not create empty files.

## Required color tokens

Base semantic tokens:

-   background
-   foreground
-   surface
-   surface-foreground
-   card
-   card-foreground
-   popover
-   popover-foreground
-   primary
-   primary-foreground
-   secondary
-   secondary-foreground
-   muted
-   muted-foreground
-   accent
-   accent-foreground
-   destructive
-   destructive-foreground
-   border
-   input
-   ring

Product-specific semantic tokens:

-   success
-   success-foreground
-   warning
-   warning-foreground
-   info
-   info-foreground
-   exam-active
-   exam-answered
-   exam-unanswered
-   exam-flagged
-   answer-correct
-   answer-incorrect
-   answer-selected

## Typography tokens

Define:

-   Display
-   Page title
-   Section title
-   Card title
-   Body
-   Small body
-   Caption
-   Eyebrow
-   Question prompt
-   Japanese reading text
-   Button label

Define sensible font sizes, weights, and line heights.

## Spacing tokens

Use a consistent scale. Avoid arbitrary one-off spacing.

## Radius tokens

Define:

-   Control radius
-   Input radius
-   Card radius
-   Dialog radius
-   Panel radius
-   Pill radius

## Elevation tokens

Keep shadows subtle. Prefer border and surface contrast.

## Layout tokens

Define:

-   Marketing content max width
-   Dashboard max width
-   Exam content max width
-   Sidebar width
-   Header height
-   Mobile bottom navigation height
-   Mobile page gutter
-   Desktop page gutter

## Motion tokens

Define short transitions for:

-   Hover/pressed states
-   Focus states
-   Dialogs
-   Sheets
-   Menus
-   Progress indicators

Respect `prefers-reduced-motion`.

## Theme rules

-   Implement light and dark modes.
-   Persist the user's theme preference when appropriate.
-   Avoid a flash of the wrong theme on page load.
-   Ensure every semantic token has a readable value in both themes.
-   Do not use color as the only indicator of answer or question status.
-   Charts and marksheets must work in both themes.

------------------------------------------------------------------------

# 7. Tailwind CSS and shadcn/ui Setup

1.  Confirm the Tailwind version.
2.  Configure the matching Vite plugin and stylesheet syntax.
3.  Ensure source scanning is correct for the installed version.
4.  Map semantic CSS variables to Tailwind utilities.
5.  Configure font families and radius values.
6.  Configure the dark-mode selector consistently.
7.  Set up shadcn/ui with compatible aliases.
8.  Ensure Vite and TypeScript aliases match.
9.  Customize shadcn components to the product design system.
10. Do not install every available shadcn component in advance.

Initial components, only where needed:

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
-   Sonner/toast

------------------------------------------------------------------------

# 8. Full Application Information Architecture

Create the following route foundation:

  Route                          Screen
  ------------------------------ -------------------------------
  `/`                            Landing page
  `/dashboard`                   Student dashboard
  `/mock-tests`                  Mock test library
  `/mock-tests/:testId`          Test details and instructions
  `/exam/:attemptId`             Active examination
  `/results/:attemptId`          Result and marksheet
  `/results/:attemptId/review`   Detailed answer review
  `/practice`                    Practice hub
  `/practice/:category`          Category practice
  `/history`                     Attempt history
  `/profile`                     Profile and preferences
  `/settings`                    Application settings

Use a dedicated exam layout. Do not show the normal dashboard sidebar
during a focused exam.

## Navigation by viewport

### Mobile

Use a compact header and a bottom navigation bar for the main student
areas.

Suggested destinations:

-   Home
-   Mock Tests
-   Practice
-   History
-   Profile

Use a sheet/drawer for secondary navigation if needed.

Do not put every route into the bottom navigation.

### Tablet

Use a collapsible sidebar or a compact navigation rail where it improves
usability.

### Desktop

Use a persistent sidebar with clear active states and a restrained top
header.

The exam layout must remain focused at every viewport.

------------------------------------------------------------------------

# 9. Page-by-Page Mobile-First UI Requirements

## 9.1 Landing page

### Mobile structure

1.  Compact brand header.
2.  Primary headline and short description.
3.  Primary CTA: Start practicing.
4.  Secondary CTA: Explore mock tests.
5.  Brief exam-preparation benefits.
6.  Four learning skill areas.
7.  How the platform works.
8.  Trust/disclaimer section.
9.  Footer.

### Desktop enhancement

-   Use a balanced hero composition.
-   Avoid oversized empty hero areas.
-   Use a clear content grid.
-   Keep CTA hierarchy consistent.
-   Do not sacrifice readability for decoration.

## 9.2 Student dashboard

### Mobile

-   Greeting and concise page title.
-   Prominent continue/start action.
-   Compact progress summary.
-   Recent attempts in stacked rows/cards.
-   Recommended practice.
-   Skill performance in a readable compact layout.

### Tablet/desktop

-   Sidebar navigation.
-   Wider dashboard grid.
-   Progress and history side by side where appropriate.
-   Charts only when they provide meaningful information.

### New learner state

Show a welcoming empty state, a clear first action, and a short
explanation. Do not display fake historical scores.

## 9.3 Mock test library

### Mobile

-   Page title and test count.
-   Search field if there are enough tests to justify it.
-   Horizontally scrollable or wrapped filters with accessible controls.
-   Test cards in one column.
-   Each card shows title, duration, question count, completion status,
    and action.
-   Keep card actions easy to tap.

### Desktop

-   Responsive two- or three-column grid depending on available width.
-   Filters in a clear toolbar.
-   Avoid excessively wide cards.

### Filters

-   All
-   Not started
-   In progress
-   Completed

Only show filters that have a meaningful behavior.

## 9.4 Test details and instructions

Show:

-   Test title.
-   Short description.
-   Duration.
-   Total questions.
-   Sections.
-   Instructions.
-   Audio/device guidance if needed.
-   Start test action.

On mobile, keep the start action easy to reach, but do not cover content
with a sticky footer.

Show a confirmation dialog only if it adds value. Avoid unnecessary
confirmation before every action.

## 9.5 Active exam interface

This is the highest-priority screen.

### Core layout

1.  Compact exam header.
2.  Test/section label.
3.  Countdown timer.
4.  Progress indicator.
5.  Question number and question prompt.
6.  Media content where applicable.
7.  Answer options.
8.  Flag-for-review action.
9.  Previous/next controls.
10. Question navigator.
11. Submit action and confirmation.

### Mobile exam layout

-   Use a single-column question layout.
-   Put the timer in a compact but visible header.
-   Keep question text readable.
-   Use full-width answer options.
-   Make the selected state unmistakable.
-   Keep previous/next controls near the bottom and reachable.
-   Use a bottom sheet or expandable panel for the question navigator.
-   Do not permanently display a wide question-number sidebar.
-   Show progress without taking excessive vertical space.
-   Ensure the last option is not hidden behind sticky controls.
-   Allow scrolling through long passages.
-   Preserve the current question and answer state when the user
    opens/closes the navigator.
-   Keep submit accessible but visually distinct from ordinary next
    navigation.

### Tablet exam layout

-   Use a wider question panel.
-   The navigator can be a collapsible side panel.
-   Keep timer and progress visible.
-   Avoid compressing the answer area.

### Desktop exam layout

-   Use a centered exam workspace with a reasonable max width.
-   Main question area and navigator may sit side by side.
-   Keep the navigator secondary to the question.
-   Do not stretch long text across the entire monitor.
-   Keep controls consistently positioned.

### Question navigator states

Represent:

-   Current question
-   Answered
-   Unanswered
-   Flagged
-   Answered and flagged

Use text, icons, shape, or labels as well as color.

### Question types

Support:

-   Single choice
-   Multiple choice
-   Image choice
-   Audio choice
-   Reading passage with linked questions
-   Text response only if the scoring model supports it

Do not show unsupported controls for a question type.

## 9.6 Listening questions

-   Provide accessible audio controls.
-   Show clear playback state.
-   Do not autoplay unexpected audio.
-   Make replay behavior explicit and configurable.
-   Keep audio controls touch-friendly.
-   Do not expose transcript or answer before submission unless the
    exercise explicitly requires it.
-   Provide captions/transcripts after submission only when available
    and appropriate.
-   Handle missing audio assets with a useful error state.
-   Never pretend an unavailable audio file played successfully.

## 9.7 Results and marksheet

After submission, show a complete result summary.

### Summary

-   Exam title and attempt identifier.
-   Submission date/time.
-   Completion status.
-   Total questions.
-   Correct answers.
-   Incorrect answers.
-   Unanswered questions.
-   Raw score.
-   Percentage.
-   Time used.
-   Time limit.

### Skill performance

Where section data supports it:

-   Script and Vocabulary.
-   Conversation and Expression.
-   Listening Comprehension.
-   Reading Comprehension.

For each section, show:

-   Number of questions.
-   Correct answers.
-   Incorrect answers.
-   Unanswered.
-   Points earned.
-   Maximum points.
-   Percentage.

Do not display a skill score if the data does not support a reliable
calculation.

### Mobile marksheet design

-   Stack summary cards.
-   Use compact labeled rows.
-   Use progress bars with visible text values.
-   Do not force a wide table.
-   Make answer-review navigation clear.
-   Keep print/download actions accessible.

### Desktop marksheet design

-   Use a balanced summary grid.
-   Display section performance in a clear chart or table.
-   Keep detailed review below the summary.
-   Avoid decorative charts without analytical value.

### Actions

-   Review answers.
-   Retry test.
-   Return to dashboard.
-   Print marksheet.
-   Download marksheet if a real export feature is implemented.

Clearly label the score as an unofficial practice result. Do not invent
an official pass/fail threshold.

## 9.8 Answer review

For each submitted question, show:

-   Question prompt.
-   Examinee's selected answer.
-   Correct answer.
-   Status: correct, incorrect, or unanswered.
-   Explanation.
-   Relevant section.
-   Optional media or reading passage.

Use clear labels. Do not rely on green/red color alone.

Mobile review should use a readable stacked layout and a simple
previous/next question flow.

## 9.9 History

Show previous attempts with:

-   Test name.
-   Attempt date.
-   Score.
-   Percentage.
-   Time used.
-   Status.
-   View result action.

On mobile, use stacked list items rather than a dense data table.

## 9.10 Profile and settings

Include only implemented features:

-   Display name if account support exists.
-   Theme preference.
-   Language preference for interface if implemented.
-   Sound preferences.
-   Accessibility preferences where relevant.
-   Data reset/export controls if supported.

Do not create fake authentication or fake account management.

------------------------------------------------------------------------

# 10. JSON-Based Exam Data Architecture

All exam content must live in a dedicated folder and be separate from UI
components.

Suggested structure:

``` text
src/
├── data/
│   ├── exams/
│   │   ├── manifest.json
│   │   ├── mock-test-01/
│   │   │   ├── exam.json
│   │   │   └── answer-key.json
│   │   ├── mock-test-02/
│   │   │   ├── exam.json
│   │   │   └── answer-key.json
│   │   ├── mock-test-03/
│   │   │   ├── exam.json
│   │   │   └── answer-key.json
│   │   └── ...mock-test-20/
│   │
│   ├── practice/
│   └── demo/
│
├── features/
│   └── exams/
│       ├── services/
│       ├── repositories/
│       ├── schemas/
│       ├── types/
│       └── utils/
```

The exact number of files per test may vary, but question content must
remain independent from React components.

## Manifest

Create a manifest containing the public test metadata:

``` json
{
  "version": 1,
  "tests": [
    {
      "id": "jft-mock-01",
      "title": "JFT-Basic Mock Test 01",
      "description": "Original beginner-level practice test.",
      "durationMinutes": 60,
      "questionCount": 40,
      "difficulty": "beginner",
      "status": "published",
      "examFile": "mock-test-01/exam.json"
    }
  ]
}
```

The manifest must not contain answer keys.

## Exam JSON example

``` json
{
  "schemaVersion": 1,
  "id": "jft-mock-01",
  "title": "JFT-Basic Mock Test 01",
  "description": "Original Japanese practice questions.",
  "durationMinutes": 60,
  "language": "ja",
  "contentType": "practice",
  "sections": [
    {
      "id": "script-vocabulary",
      "title": "Script and Vocabulary",
      "description": "Practice Japanese scripts and vocabulary.",
      "questionIds": ["q001", "q002"]
    },
    {
      "id": "conversation-expression",
      "title": "Conversation and Expression",
      "questionIds": ["q003"]
    },
    {
      "id": "listening",
      "title": "Listening Comprehension",
      "questionIds": ["q004"]
    },
    {
      "id": "reading",
      "title": "Reading Comprehension",
      "questionIds": ["q005"]
    }
  ],
  "questions": [
    {
      "id": "q001",
      "sectionId": "script-vocabulary",
      "type": "single-choice",
      "prompt": "「みず」の意味は何ですか。",
      "options": [
        { "id": "a", "text": "Water" },
        { "id": "b", "text": "Fire" },
        { "id": "c", "text": "Mountain" },
        { "id": "d", "text": "Book" }
      ],
      "points": 1,
      "explanation": "「みず」は英語で water という意味です。"
    }
  ]
}
```

In production, remove answer and explanation fields from the public exam
payload if they could reveal the answer before submission. Explanations
should be returned only after submission or review authorization.

## Answer-key JSON example

``` json
{
  "schemaVersion": 1,
  "testId": "jft-mock-01",
  "answers": [
    {
      "questionId": "q001",
      "correctOptionIds": ["a"],
      "explanation": "「みず」は water を意味します。"
    }
  ]
}
```

This file is only safe if it is stored in a private server location and
never bundled into the public client application.

For a frontend-only prototype, a separate JSON file is organizational
separation, not security. Anyone can inspect downloaded client assets.
Clearly label the prototype as non-secure and do not claim the answer
key is protected.

## JSON validation

Use Zod or an equivalent runtime validator to validate:

-   Schema version.
-   Test ID uniqueness.
-   Question ID uniqueness.
-   Section references.
-   Question references.
-   Option ID uniqueness within a question.
-   Valid question types.
-   Positive duration.
-   Positive points.
-   Answer-key references.
-   Correct answer IDs matching available options.
-   No missing required question fields.

Create a validation script or tests that check every exam dataset.

------------------------------------------------------------------------

# 11. Build 20+ Original Mock Tests

Create at least 20 distinct mock tests, not 20 copies with only the
title changed.

Use a consistent naming convention:

-   JFT Mock Test 01
-   JFT Mock Test 02
-   ...
-   JFT Mock Test 20
-   Add further tests only if content quality can be maintained.

## Content quality

Every test must have:

-   Unique test ID.
-   Unique title.
-   Clear description.
-   Duration.
-   Question count.
-   Four relevant skill sections.
-   Original questions.
-   Valid answer options.
-   Correct answer data.
-   Explanations.
-   Consistent points.
-   Appropriate Japanese language level.
-   Correct references between sections and questions.

Use a practical, configurable question-count and duration model. Do not
claim that the mock-test structure exactly matches the official exam
unless it has been independently verified against current official
documentation.

## Skill distribution

Include questions representing:

1.  Script and Vocabulary.
2.  Conversation and Expression.
3.  Listening Comprehension.
4.  Reading Comprehension.

Use varied question types and realistic everyday scenarios:

-   Greetings and introductions.
-   Shopping.
-   Transportation.
-   Directions.
-   Time and schedules.
-   Workplace communication.
-   Daily routines.
-   Food and restaurants.
-   Health and appointments.
-   Public notices.
-   Short messages.
-   Basic forms and instructions.
-   Requests and permissions.
-   Simple conversations.

## Question quality rules

-   Use natural Japanese.
-   Keep distractors plausible but unambiguous.
-   Avoid multiple correct answers in a single-choice question.
-   Ensure the answer key matches the question.
-   Ensure explanations actually explain the answer.
-   Avoid duplicate questions across tests.
-   Avoid placeholder content presented as finished content.
-   Avoid machine-generated nonsense.
-   Validate Japanese grammar and spelling.
-   Use appropriate kana/kanji for the intended learner level.
-   Do not invent official exam questions or claim official provenance.

If high-quality audio cannot be created, do not label a text-only
question as a listening question. Use original audio assets or clearly
mark the audio content as pending. The app must show a proper
missing-media state rather than a fake player.

## Content integrity

Create a data validation test that checks all 20+ tests.

Produce a content inventory showing:

-   Number of tests.
-   Number of questions per test.
-   Number of questions per section.
-   Question type distribution.
-   Missing media.
-   Duplicate question IDs.
-   Invalid answer references.

Do not mark the content phase complete if the JSON files are incomplete
or invalid.

------------------------------------------------------------------------

# 12. TypeScript Domain Models

Create reusable types independent of UI.

Example:

``` ts
export type ExamSectionId =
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
  alt?: string;
}

export interface ExamQuestion {
  id: string;
  sectionId: ExamSectionId;
  type: QuestionType;
  prompt: string;
  passage?: string;
  media?: {
    type: "image" | "audio";
    url: string;
    alt?: string;
  };
  options?: AnswerOption[];
  points: number;
}

export interface ExamSection {
  id: ExamSectionId;
  title: string;
  description?: string;
  questionIds: string[];
}

export interface MockTest {
  schemaVersion: number;
  id: string;
  title: string;
  description: string;
  durationMinutes: number;
  sections: ExamSection[];
  questions: ExamQuestion[];
}

export interface QuestionResponse {
  questionId: string;
  selectedOptionIds: string[];
  textResponse?: string;
  isFlagged: boolean;
  answeredAt?: string;
}

export type AttemptStatus =
  | "in-progress"
  | "submitted"
  | "expired";

export interface ExamAttempt {
  id: string;
  testId: string;
  status: AttemptStatus;
  startedAt: string;
  deadlineAt: string;
  submittedAt?: string;
  responses: QuestionResponse[];
}
```

Create separate server-only answer-key types. Never import private
answer-key modules into public client UI code in production.

------------------------------------------------------------------------

# 13. Exam Engine and Session Behavior

Implement domain logic outside React components.

Core operations:

-   Start attempt.
-   Load attempt.
-   Select answer.
-   Update answer.
-   Clear answer.
-   Flag question.
-   Unflag question.
-   Navigate question.
-   Calculate answered count.
-   Calculate unanswered count.
-   Calculate remaining time.
-   Submit attempt.
-   Expire attempt.
-   Calculate score.
-   Generate section summary.
-   Generate review data.

## Session rules

1.  Changing questions must not clear selected answers.
2.  Visiting a question does not mean it is answered.
3.  Flagging is independent of answer selection.
4.  The timer must not reset on navigation or refresh.
5.  Use a stored deadline timestamp rather than decrementing a counter
    as the source of truth.
6.  Recalculate remaining time from the deadline.
7.  Handle background-tab throttling.
8.  Guard submission against duplicate execution.
9.  Prevent answering after submission or expiration.
10. Save progress at appropriate intervals and after answer changes.
11. Validate restored attempts.
12. Show a clear recovery state if stored data is invalid.
13. Auto-submit when the deadline expires.
14. Confirm before manual submission.
15. Warn the examinee about unanswered questions before submission.
16. Keep navigation boundaries correct.
17. Do not rely on client-side timing as authoritative for a future
    server-backed exam.

## Persistence

For a prototype:

-   Use a repository interface.
-   Store only safe attempt state.
-   Version persisted data.
-   Validate data when loading.
-   Handle missing or malformed state.
-   Do not store passwords, access tokens, or sensitive account
    information in local storage.

For production:

-   Persist attempts through an authenticated backend.
-   Enforce deadlines server-side.
-   Validate submitted responses server-side.
-   Prevent duplicate submissions.
-   Calculate scores server-side.
-   Authorize result and answer-key access.

------------------------------------------------------------------------

# 14. Answer Key Security

This requirement is critical.

The examinee must not see correct answers or explanations before the
exam is submitted.

## Production architecture

Keep private data on the backend:

``` text
server/
├── exam-content/
│   ├── public/
│   │   └── jft-mock-01.exam.json
│   └── private/
│       └── jft-mock-01.answer-key.json
│
├── modules/
│   ├── attempts/
│   ├── scoring/
│   └── results/
```

The frontend receives:

-   Public question data.
-   Attempt ID.
-   Deadline.
-   Saved response state.

The frontend does not receive:

-   Correct option IDs.
-   Private scoring rules.
-   Answer explanations that reveal the answer.

On submission:

1.  Send the attempt ID and responses to the backend.
2.  Validate the attempt and deadline.
3.  Score using private answer-key data.
4.  Save the result.
5.  Return the authorized marksheet and answer-review data.
6.  Allow review only after successful submission.

## Frontend-only prototype

If no backend exists:

-   Keep public questions and private development answer data in
    separate modules/files.
-   Clearly state that client-bundled JSON is inspectable.
-   Do not call this secure.
-   Keep the scoring interface abstract so it can later be moved to the
    server.
-   Do not claim production answer protection.

------------------------------------------------------------------------

# 15. Score Calculation and Marksheet

Create a deterministic scoring engine.

## Base calculations

For each question:

-   Correct response.
-   Incorrect response.
-   Unanswered response.
-   Earned points.
-   Maximum points.

For single-choice questions, award points only when the selected option
matches the correct option.

For multiple-choice questions, define and document one scoring rule.
Prefer all-or-nothing scoring for the first version unless partial
credit is explicitly required. Never silently use inconsistent scoring
rules.

For text-response questions, define an explicit evaluation strategy. Do
not pretend exact automatic scoring exists without a validated method.

## Score summary

Calculate:

-   Total questions.
-   Answered questions.
-   Unanswered questions.
-   Correct questions.
-   Incorrect questions.
-   Total points.
-   Earned points.
-   Percentage.
-   Time used.
-   Section-level performance.

Formula:

``` text
percentage = (earnedPoints / maximumPoints) * 100
```

Handle a zero maximum score safely.

## Result types

Create typed result models.

``` ts
export interface QuestionResult {
  questionId: string;
  selectedOptionIds: string[];
  correctOptionIds: string[];
  status: "correct" | "incorrect" | "unanswered";
  earnedPoints: number;
  maximumPoints: number;
  explanation?: string;
}

export interface SectionResult {
  sectionId: string;
  totalQuestions: number;
  correct: number;
  incorrect: number;
  unanswered: number;
  earnedPoints: number;
  maximumPoints: number;
  percentage: number;
}

export interface ExamResult {
  attemptId: string;
  testId: string;
  submittedAt: string;
  timeUsedSeconds: number;
  totalQuestions: number;
  answered: number;
  correct: number;
  incorrect: number;
  unanswered: number;
  earnedPoints: number;
  maximumPoints: number;
  percentage: number;
  sections: SectionResult[];
  questionResults: QuestionResult[];
}
```

## Marksheet requirements

The marksheet must contain:

-   Platform name.
-   Unofficial practice-result label.
-   Student name only if available.
-   Exam title and ID.
-   Attempt ID.
-   Submission date.
-   Total duration.
-   Time used.
-   Total questions.
-   Correct.
-   Incorrect.
-   Unanswered.
-   Earned points.
-   Maximum points.
-   Percentage.
-   Section-wise breakdown.

## Print and export

Implement a real print stylesheet.

-   Hide navigation and unnecessary buttons when printing.
-   Use readable typography.
-   Avoid clipping marksheet sections.
-   Keep the result summary together where possible.
-   Include an unofficial practice-result disclaimer.
-   Ensure the printed output is useful in grayscale.

Only add PDF download if a real, tested PDF export implementation
exists. Do not create a button that merely claims to download a PDF.

------------------------------------------------------------------------

# 16. Feature-Oriented Component Architecture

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
├── components/
│   ├── ui/
│   ├── shared/
│   └── navigation/
│
├── data/
│   └── exams/
│
├── features/
│   ├── dashboard/
│   │   ├── components/
│   │   └── pages/
│   ├── exams/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── hooks/
│   │   ├── repositories/
│   │   ├── services/
│   │   ├── schemas/
│   │   └── types/
│   ├── exam-session/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── domain/
│   │   └── services/
│   ├── results/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── types/
│   ├── practice/
│   ├── history/
│   └── profile/
│
├── hooks/
├── lib/
├── services/
├── stores/
├── styles/
└── types/
```

Adapt to the existing project. Do not create empty folders.

## Shared components

-   AppLogo
-   PageHeader
-   ThemeToggle
-   EmptyState
-   LoadingState
-   ErrorState
-   ConfirmDialog
-   ResponsiveContainer
-   MobilePageHeader

## Navigation components

-   AppSidebar
-   AppHeader
-   MobileBottomNavigation
-   MobileNavigationSheet

## Exam components

-   ExamHeader
-   ExamTimer
-   ExamProgress
-   SectionIndicator
-   QuestionCard
-   QuestionPrompt
-   AnswerOption
-   AnswerOptionGroup
-   QuestionNavigator
-   QuestionNavigatorSheet
-   QuestionStatusLegend
-   FlagQuestionButton
-   ExamFooterNavigation
-   SubmitExamDialog
-   UnansweredWarning

## Result components

-   ResultSummary
-   ScoreCard
-   SectionBreakdown
-   PerformanceChart
-   Marksheet
-   AnswerReviewList
-   AnswerReviewItem
-   RetryTestButton
-   PrintResultButton

Components must have typed props and clear responsibilities. Keep
business logic outside presentational components.

------------------------------------------------------------------------

# 17. Mobile Interaction and Navigation Details

## Bottom navigation

-   Use a small number of primary destinations.
-   Show active state clearly.
-   Use icon plus concise label.
-   Respect safe-area insets.
-   Do not show it during an active exam if it distracts or competes
    with exam controls.
-   Do not let it cover scrollable content.

## Sheets and dialogs

Use a bottom sheet for mobile question navigation where appropriate.

Dialogs must:

-   Fit small screens.
-   Have a clear title and description.
-   Provide a visible close/cancel action.
-   Keep primary action clear.
-   Manage keyboard focus.
-   Allow scrolling when content is long.
-   Avoid covering important content with inaccessible controls.

## Forms and inputs

-   Use labels.
-   Use appropriate input types.
-   Show validation close to the relevant field.
-   Avoid placeholder-only labels.
-   Keep touch targets comfortable.
-   Prevent zoom-hostile tiny text on mobile browsers.

## Feedback

-   Use toasts sparingly.
-   Do not rely on transient toast messages for critical submission
    results.
-   Show persistent inline feedback for important errors.
-   Clearly indicate when progress is saved, if that behavior is
    genuinely implemented.

------------------------------------------------------------------------

# 18. Accessibility Requirements

Target WCAG 2.2 AA where practical.

-   Semantic HTML.
-   Correct heading hierarchy.
-   Keyboard-accessible navigation.
-   Visible focus indicators.
-   Accessible names for icon-only controls.
-   Proper labels for inputs.
-   Sufficient text and control contrast.
-   Do not use color alone for statuses.
-   Dialog focus management.
-   Useful image alt text.
-   Accessible audio controls.
-   Reduced-motion support.
-   Screen-reader-friendly question state.
-   Do not announce the timer every second.
-   Announce important state changes, such as time warnings and
    submission.
-   Do not move focus unexpectedly on every question change.
-   Respect browser zoom.
-   Test with keyboard-only navigation.

------------------------------------------------------------------------

# 19. Performance and Network Considerations

Design for learners who may have slow or inconsistent internet.

-   Keep the initial JavaScript bundle reasonable.
-   Lazy-load noncritical routes.
-   Lazy-load large media.
-   Avoid unnecessary font files.
-   Optimize images.
-   Do not autoplay media.
-   Provide loading and retry states.
-   Avoid refetching static exam data unnecessarily.
-   Consider caching public question data.
-   Make saved attempt state resilient.
-   Handle offline transitions honestly.
-   Do not claim an answer was saved to the server when the request
    failed.
-   Show a clear state when the user is offline.
-   Warn before leaving an active test if unsaved progress is at risk.
-   Keep the timer behavior consistent when a tab is backgrounded.

Do not add a service worker or PWA complexity unless the application has
a tested offline strategy.

------------------------------------------------------------------------

# 20. Testing Strategy

## Unit tests

Test:

-   JSON schema validation.
-   Test manifest validation.
-   Unique test IDs.
-   Unique question IDs.
-   Section/question references.
-   Answer-key references.
-   Answer selection.
-   Answer updates.
-   Answer clearing.
-   Flagging/unflagging.
-   Answered/unanswered counts.
-   Navigation boundaries.
-   Deadline calculations.
-   Time expiry.
-   Duplicate submission prevention.
-   Score calculation.
-   Multiple-choice scoring.
-   Section summaries.
-   Result generation.
-   Persistence validation.

## Component tests

Test:

-   Mobile navigation open/close.
-   Theme toggle.
-   Mock test filtering.
-   Start test action.
-   Answer selection.
-   Keyboard selection.
-   Question navigator.
-   Flag question.
-   Submit dialog.
-   Unanswered warning.
-   Results rendering.
-   Answer review.
-   Print action where testable.

## End-to-end tests

Cover the full flow:

1.  Open landing page.
2.  Navigate to mock tests.
3.  Find a mock test.
4.  Open test instructions.
5.  Start test.
6.  Answer multiple questions.
7.  Navigate away and back.
8.  Flag a question.
9.  Verify answers persist.
10. Submit the test.
11. View the result.
12. Verify score calculations.
13. Review correct answers and explanations.
14. Return to dashboard.
15. Verify history entry.

## Responsive tests

Run at:

-   320px
-   375px
-   430px
-   768px
-   1024px
-   1366px
-   1440px

Check:

-   No horizontal overflow.
-   No clipped buttons.
-   No hidden question options.
-   No overlapping sticky controls.
-   No unreadable Japanese text.
-   No broken dialogs.
-   No inaccessible navigation.
-   No accidental tiny touch targets.

------------------------------------------------------------------------

# 21. Implementation Phases

Implement in the following order.

## Phase 1 --- Repository audit

-   Inspect project.
-   Confirm dependencies.
-   Identify existing configuration.
-   Create implementation plan.

## Phase 2 --- Application foundation

-   React/TypeScript/Vite setup or repair.
-   Tailwind setup.
-   shadcn/ui setup.
-   Aliases.
-   Routing.
-   Providers.
-   Base styles.
-   Design tokens.

Verify build and typecheck.

## Phase 3 --- Mobile-first design system

-   Typography.
-   Color themes.
-   Spacing.
-   Radius.
-   Shadows.
-   Responsive containers.
-   Buttons.
-   Cards.
-   Inputs.
-   Dialogs.
-   Sheets.
-   Badges.
-   Progress.
-   Navigation primitives.

Create a development showcase if useful.

## Phase 4 --- Responsive application shell

-   Root layout.
-   Marketing layout.
-   Dashboard layout.
-   Exam layout.
-   Mobile bottom navigation.
-   Desktop sidebar.
-   Responsive headers.
-   Not-found and error states.

## Phase 5 --- JSON data architecture

-   Manifest.
-   Exam schema.
-   Answer-key schema.
-   Repository interface.
-   Data loader.
-   Data validation.
-   Original 20+ mock tests.
-   Content inventory.

Do not proceed while the data is invalid.

## Phase 6 --- Core pages

-   Landing.
-   Dashboard.
-   Mock test library.
-   Test details.
-   Active exam.
-   Results.
-   Answer review.
-   History.
-   Profile/settings where implemented.

Verify each at mobile and desktop widths.

## Phase 7 --- Exam engine

-   Session model.
-   Timer.
-   Deadline.
-   Answers.
-   Navigation.
-   Flagging.
-   Persistence.
-   Submission.
-   Scoring.
-   Result summary.

## Phase 8 --- Marksheet and review

-   Summary.
-   Section breakdown.
-   Answer review.
-   Print stylesheet.
-   Export only if fully implemented.

## Phase 9 --- Quality assurance

-   Unit tests.
-   Component tests.
-   End-to-end tests.
-   Responsive checks.
-   Accessibility checks.
-   Build.
-   Lint.
-   Typecheck.
-   Performance review.

Do not skip earlier phases to build decorative screens first.

------------------------------------------------------------------------

# 22. Code Quality Rules

-   Keep TypeScript strict mode enabled.
-   Avoid `any`.
-   Use `unknown` with proper narrowing where necessary.
-   Do not suppress compiler errors to make the build pass.
-   Avoid giant components.
-   Avoid duplicate design tokens.
-   Avoid repeated hard-coded exam metadata.
-   Avoid circular imports.
-   Keep domain logic independent of React.
-   Keep public question data separate from private answer keys.
-   Validate all JSON at runtime.
-   Do not use fake API calls.
-   Do not show fake saved states.
-   Do not create nonfunctional buttons.
-   Do not invent exam results.
-   Keep error states useful.
-   Add comments only when they clarify non-obvious intent.
-   Prefer readable code and simple abstractions.

------------------------------------------------------------------------

# 23. Definition of Done

The project is not complete until all applicable items are verified.

## Foundation

-   [ ] Existing repository audited.
-   [ ] React application starts.
-   [ ] TypeScript strict mode works.
-   [ ] Tailwind works with the installed version.
-   [ ] shadcn/ui works.
-   [ ] Design tokens are centralized.
-   [ ] Light and dark themes work.
-   [ ] Routing works.
-   [ ] Shared layouts work.

## Mobile-first design

-   [ ] Every page designed from mobile upward.
-   [ ] 320px viewport supported.
-   [ ] 375px viewport supported.
-   [ ] 430px viewport supported.
-   [ ] Tablet layout works.
-   [ ] Desktop layout works.
-   [ ] No horizontal overflow.
-   [ ] Touch targets are comfortable.
-   [ ] Safe areas are respected.
-   [ ] No sticky control hides content.
-   [ ] Japanese text remains readable.

## Exam data

-   [ ] 20+ distinct mock tests exist.
-   [ ] Each test has a valid JSON file.
-   [ ] Manifest references are valid.
-   [ ] Question IDs are unique.
-   [ ] Section references are valid.
-   [ ] Answer keys match their questions.
-   [ ] Questions are original practice content.
-   [ ] Explanations are available where intended.
-   [ ] Data validation passes.
-   [ ] Content inventory is generated.

## Exam experience

-   [ ] Test can be started.
-   [ ] Timer works.
-   [ ] Deadline survives refresh.
-   [ ] Answers persist.
-   [ ] Navigation works.
-   [ ] Flagging works.
-   [ ] Submission works.
-   [ ] Time expiry works.
-   [ ] Duplicate submission is prevented.
-   [ ] Correct answers remain hidden before submission in the
    production architecture.

## Results

-   [ ] Score calculation is tested.
-   [ ] Correct/incorrect/unanswered counts are accurate.
-   [ ] Section scores are accurate.
-   [ ] Percentage is accurate.
-   [ ] Time used is accurate.
-   [ ] Marksheet renders.
-   [ ] Answer review renders.
-   [ ] Explanations appear only after submission.
-   [ ] Print stylesheet works.
-   [ ] Result is labeled as an unofficial practice result.

## Quality

-   [ ] Lint passes or existing issues are documented.
-   [ ] Typecheck passes.
-   [ ] Tests pass.
-   [ ] Production build passes.
-   [ ] Accessibility checks are performed.
-   [ ] Responsive tests are performed.
-   [ ] No fake controls remain.

------------------------------------------------------------------------

# 24. Final Instructions to the Coding Agent

Work directly in the repository.

Do not return only a design proposal, screenshots, or a list of
suggested components. Implement the actual application foundation and
screens.

At the end, report:

1.  What was implemented.
2.  Important files created or modified.
3.  Final folder structure.
4.  Number of mock tests and questions created.
5.  How JSON exam data is loaded and validated.
6.  How answer keys are protected---or clearly state the prototype
    limitation.
7.  How timer, submission, scoring, and marksheet work.
8.  Responsive viewports tested.
9.  Accessibility checks performed.
10. Exact commands executed and their actual results.
11. Known limitations.
12. How to install dependencies and run the app.

Do not claim backend security, authentication, cloud persistence,
official scoring, audio support, or PDF export unless actually
implemented and verified.

## Final priority

**Build a genuinely mobile-first JFT-Basic mock examination product.**

The active exam must be effortless to use on a phone. The question data
must be organized in separate JSON files. There must be 20+ meaningful
original mock tests. Answers must remain unavailable until submission in
the production architecture. After submission, the examinee must receive
a reliable score, a detailed marksheet, section-wise performance, and a
complete answer review.

Design for mobile first. Enhance for larger screens. Verify everything.

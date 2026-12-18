# JFT Mock Test — Practice Platform

A mobile-first web application for practicing the JFT-Basic (Japan Foundation
Test for Basic Japanese) with **20 original timed mock tests**, automatic
scoring, detailed marksheets, and answer review.

> **Disclaimer:** unofficial practice material. Not affiliated with or endorsed
> by The Japan Foundation. Practice scores are not official JFT-Basic results.

## Tech stack

- React 19 + JavaScript (ESM)
- Vite 8 + Tailwind CSS v4
- React Router, Lucide icons
- LocalStorage persistence for attempts (prototype only)

## Getting started

```bash
npm install
npm run dev      # start dev server
npm run build    # production build
npm run preview  # preview the build
npm run lint     # eslint
node scripts/validate.mjs          # validate all exam data + engine logic
node scripts/generate-exams.mjs    # regenerate exam JSON files
```

## Project structure

```
src/
├── App.jsx            # Application routes
├── main.jsx           # React entry point
├── components/
│   ├── common/        # Shared application components
│   ├── layout/        # Shared page layouts
│   └── ui/            # Reusable UI components
├── pages/             # Feature pages and page-specific components/hooks
├── routes/            # Router provider setup
├── hooks/             # Shared stateful logic
├── services/          # Exam loading and localStorage persistence
├── utils/             # Exam engine, scoring, formatters, and skill metadata
├── constants/         # Static configuration
├── data/exams/        # Mock tests as JSON (exam.json + answer-key.json)
└── styles/            # Semantic design tokens and global styles
```

## Design system

Semantic CSS custom properties in `src/styles/tokens.css` — all components
consume tokens through Tailwind's `@theme inline` mapping; no hard-coded
colours in components.

**Palette:** royal-indigo brand (`--primary`) on cool blue-tinted neutrals,
with a four-hue skill palette so each section is instantly recognisable:

| Skill | Hue | Token |
|---|---|---|
| Script & Vocabulary | violet | `--skill-script` |
| Conversation & Expression | ocean blue | `--skill-conversation` |
| Listening | coral | `--skill-listening` |
| Reading | teal-green | `--skill-reading` |

Status tokens (`success`, `warning`, `destructive`, `exam-*`, `answer-*`) are
separate from skill identity, so a low score looks like a warning rather than
borrowing the skill colour. Gradients use fixed dark `--brand-from` /
`--brand-to` stops and `--on-brand` for text on white chips, so white-on-gradient
text keeps AA contrast in both light and dark themes.

Mapping logic lives in `src/utils/skillMeta.js` (`skill()` for identity,
`skillTone(pct)` for score bands).

## Mobile-first layout

- Sticky top header: branded 日 logo + "JFT Mock Test" wordmark on the left,
  pill navigation (Home · Mock Tests · Practice · Dashboard) on the right of
  the brand, theme toggle at the far right.
- Bottom tab bar mirrors the same four tabs (Home · Mock Tests · Practice ·
  Dashboard) with an active pill highlight and safe-area padding.
- Brand-tinted primary scrollbars, themed for light and dark.
- Single-column stacks everywhere below 640px; 2-up grids for cards,
3-up only at `xl` for the library.
- Sticky search/filters inside the library, sticky bottom controls in the exam
(index sheet, Previous / Next / Submit reachable by thumb).
- Every interactive target ≥ 44px; responsive layouts target 320–430px screens.
- Verified viewports: 320×568, 375×812, 430×932.

## Exam data

Each mock test lives in `src/data/exams/mock-test-XX/`:

- `exam.json` — public question data (prompt, options, points, sections)
- `answer-key.json` — correct options + explanations (only read after submission)

Questions are original beginner-level (A2) practice content across four skill
sections: Script & Vocabulary, Conversation & Expression, Listening
(transcript-based in this prototype), and Reading. Each exam presents these as
four sequential 12-question parts; previous/next navigation and the grouped
question navigator allow returning to earlier parts.

**Prototype note:** answer keys ship in the client bundle, so this build is
not secure against inspection. A production system must score server-side.

## Implemented

- 20 unique mock tests with 48 questions each (12 per skill), timed 60-minute
  sessions, and a deadline-based timer
- Answer selection, flagging, question navigator (sheet on mobile, panel on
  desktop), submit confirmation with unanswered warning, auto-submit on expiry
- Attempt persistence and resume across refreshes
- Deterministic scoring, per-skill marksheet, printable results
- Answer review with your choice, the correct choice and explanations
- Dashboard, history, practice hub, profile/theme/data-reset settings
- Empty/loading/error states, keyboard-accessible controls, reduced-motion support
- Mobile-first colour system: indigo brand, per-skill hues, WCAG-AA gradient text

## Not implemented (future phases)

- Real audio assets for listening questions (transcripts used instead)
- Backend scoring / authentication / server persistence
- Official-exam-format verification

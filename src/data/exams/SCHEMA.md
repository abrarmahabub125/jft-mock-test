# Exam data schema

Each mock test lives in its own folder under `src/data/exams/`:

```
src/data/exams/
├── _template/           ← copy this folder to add a new exam
│   ├── exam.json
│   └── answer-key.json
├── mock-test-01/
│   ├── exam.json
│   └── answer-key.json
└── manifest.json        ← one entry per exam
```

## Adding a new exam (no code changes)

1. Copy `_template/` to a new folder, e.g. `mock-test-21/`.
2. Fill in `exam.json` — one entry per section, every question listed.
3. Fill in `answer-key.json` — one entry per question, matching `questionId`.
4. Add an entry to `src/data/exams/manifest.json`:

```json
{
  "id": "jft-mock-21",
  "title": "JFT Mock Test 21",
  "description": "48 original practice questions across four skill sections.",
  "durationMinutes": 60,
  "questionCount": 48,
  "difficulty": "beginner",
  "status": "published",
  "examFile": "mock-test-21/exam.json"
}
```

The exam appears automatically in the library, detail page, exam engine,
results and practice hub. `exam.json` is validated at load time — if
something is malformed the UI shows a clear error instead of crashing.

## exam.json fields

| Field                      | Type     | Required | Notes                                   |
| -------------------------- | -------- | -------- | --------------------------------------- |
| `schemaVersion`            | number   | yes      | currently `1`                           |
| `id`                       | string   | yes      | must match the manifest `id`            |
| `title`                    | string   | yes      | shown in the library and exam header    |
| `description`              | string   | yes      | shown on the detail page                |
| `durationMinutes`          | number   | yes      | drives the countdown timer              |
| `language`                 | string   | no       | e.g. `"ja"`                             |
| `contentType`              | string   | no       | e.g. `"practice"`                       |
| `sections[]`               | array    | yes      | exam sections (parts)                   |
| `sections[].id`            | string   | yes      | one of the four JFT skill ids           |
| `sections[].title`         | string   | yes      | displayed section name                  |
| `sections[].questionIds[]` | string[] | yes      | question ids in this section, in order  |
| `questions[]`              | array    | yes      | the questions themselves                |
| `questions[].id`           | string   | yes      | unique within the exam                  |
| `questions[].sectionId`    | string   | yes      | must match a section id                 |
| `questions[].type`         | string   | yes      | `"single-choice"`                       |
| `questions[].prompt`       | string   | yes      | `\n` splits stimulus from question text |
| `questions[].options[]`    | array    | yes      | 2–4 items `{ id, text }`                |
| `questions[].points`       | number   | no       | defaults to 1 in scoring                |

## answer-key.json fields

| Field                        | Type     | Notes                             |
| ---------------------------- | -------- | --------------------------------- |
| `schemaVersion`              | number   | `1`                               |
| `testId`                     | string   | must match the exam `id`          |
| `answers[]`                  | array    | one per question                  |
| `answers[].questionId`       | string   | matches a question id             |
| `answers[].correctOptionIds` | string[] | option id(s) that earn full marks |
| `answers[].explanation`      | string   | shown in review after submission  |

## Correct-answer secrecy

Answer keys are bundled with the app as code-split chunks so the exam UI
never renders them before submission. They load over the network only when a
result or review page is opened. This is not a secrecy guarantee: anyone
inspecting browser network requests or downloaded assets can read the key.
For real exams the answer key would need to live behind a server API.

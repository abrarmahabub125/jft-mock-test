/**
 * Domain types for the exam engine (documented via JSDoc; the project is JS).
 *
 * @typedef {"script-vocabulary"|"conversation-expression"|"listening"|"reading"} ExamSectionId
 * @typedef {"single-choice"} QuestionType
 *
 * @typedef {Object} AnswerOption
 * @property {string} id
 * @property {string} [text]
 *
 * @typedef {Object} ExamQuestion
 * @property {string} id
 * @property {ExamSectionId} sectionId
 * @property {QuestionType} type
 * @property {string} prompt
 * @property {AnswerOption[]} options
 * @property {number} points
 *
 * @typedef {Object} ExamSection
 * @property {ExamSectionId} id
 * @property {string} title
 * @property {string[]} questionIds
 *
 * @typedef {Object} Exam
 * @property {number} schemaVersion
 * @property {string} id
 * @property {string} title
 * @property {string} description
 * @property {number} durationMinutes
 * @property {ExamSection[]} sections
 * @property {ExamQuestion[]} questions
 *
 * @typedef {Object} QuestionResponse
 * @property {string} questionId
 * @property {string[]} selectedOptionIds
 * @property {boolean} isFlagged
 *
 * @typedef {"in-progress"|"submitted"|"expired"} AttemptStatus
 *
 * @typedef {Object} ExamAttempt
 * @property {string} id
 * @property {string} testId
 * @property {AttemptStatus} status
 * @property {string} startedAt ISO string
 * @property {string} deadlineAt ISO string
 * @property {string} [submittedAt]
 * @property {QuestionResponse[]} responses
 *
 * @typedef {Object} AnswerKeyEntry
 * @property {string} questionId
 * @property {string[]} correctOptionIds
 * @property {string} explanation
 *
 * @typedef {Object} AnswerKey
 * @property {number} schemaVersion
 * @property {string} testId
 * @property {AnswerKeyEntry[]} answers
 */
export {};

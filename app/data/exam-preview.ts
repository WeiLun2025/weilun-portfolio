import type { ExamPreview } from '~/types/portfolio'

export const examPreview: ExamPreview = {
  ariaLabel: '線上模擬考平台的作答介面示意',
  barTitle: 'Reading · Part 1 · 雙欄獨立捲動',
  durationSeconds: 59 * 60 + 59,
  passageTitle: 'Reviving Clearwater Bay',
  questions: [
    { number: 1, kind: 'blank', before: 'The project began in', after: 'Bay.', answer: 'Clearwater' },
    {
      number: 2,
      kind: 'choice',
      prompt: 'Waste was discharged directly into the water.',
      options: ['TRUE', 'FALSE', 'NOT GIVEN'],
      answer: 'TRUE',
    },
    { number: 3, kind: 'choice', prompt: 'Local fishermen supported the plan.', options: ['TRUE', 'FALSE', 'NOT GIVEN'] },
    { number: 4, kind: 'blank', before: 'Funding was cut in', after: '.' },
    { number: 5, kind: 'choice', prompt: 'Choose the correct heading.', options: ['A', 'B', 'C', 'D'] },
  ],
  totalQuestions: 13,
  caption: '重現我開發的雅思閱讀作答介面：左右兩欄各自捲動，填空題直接在題目行內作答',
}

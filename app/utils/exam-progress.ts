import type { ExamPreviewQuestion } from '~/types/portfolio'

/** 作答進度列上的一格 */
export interface AnswerProgressItem {
  number: number
  answered: boolean
}

/** 有非空白的答案才算已作答；進度列與題目畫面都用這個判斷，兩邊才會一致 */
export function isAnswered(question: Pick<ExamPreviewQuestion, 'answer'>): boolean {
  return Boolean(question.answer?.trim())
}

/**
 * 作答介面示意底部的進度列：依題號列出 1 到總題數，標出哪些題目已作答。
 * 題目清單的順序不影響結果；題號超過總題數的題目不顯示。
 * 純函式，不依賴 Vue，方便單獨測試。
 */
export function buildAnswerProgress(
  totalQuestions: number,
  questions: readonly Pick<ExamPreviewQuestion, 'number' | 'answer'>[],
): AnswerProgressItem[] {
  const answeredNumbers = new Set(questions.filter(isAnswered).map(question => question.number))
  return Array.from({ length: totalQuestions }, (_, index) => ({
    number: index + 1,
    answered: answeredNumbers.has(index + 1),
  }))
}

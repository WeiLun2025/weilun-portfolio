import { describe, expect, it } from 'vitest'
import { buildAnswerProgress, isAnswered } from '~/utils/exam-progress'

const answeredNumbers = (items: { number: number; answered: boolean }[]) =>
  items.filter(item => item.answered).map(item => item.number)

describe('作答進度', () => {
  it('沒有任何已作答題目時，每一題都是未作答', () => {
    expect(buildAnswerProgress(4, [])).toEqual([
      { number: 1, answered: false },
      { number: 2, answered: false },
      { number: 3, answered: false },
      { number: 4, answered: false },
    ])
  })

  it('有答案的題目標為已作答，列出但沒有答案的題目仍是未作答', () => {
    const questions = [{ number: 1, answer: 'Clearwater' }, { number: 2, answer: 'TRUE' }, { number: 3 }]
    expect(answeredNumbers(buildAnswerProgress(3, questions))).toEqual([1, 2])
  })

  it('題目少於總題數時，沒列出的題號補成未作答', () => {
    const progress = buildAnswerProgress(13, [{ number: 1, answer: 'Clearwater' }])
    expect(progress).toHaveLength(13)
    expect(progress.at(-1)).toEqual({ number: 13, answered: false })
  })

  it('不論題目清單的順序，進度列都依題號由小到大排列', () => {
    const progress = buildAnswerProgress(3, [{ number: 3, answer: 'C' }, { number: 1, answer: 'A' }])
    expect(progress.map(item => item.number)).toEqual([1, 2, 3])
    expect(answeredNumbers(progress)).toEqual([1, 3])
  })

  it('題號超過總題數的題目不顯示在進度列', () => {
    expect(buildAnswerProgress(2, [{ number: 5, answer: 'A' }])).toEqual([
      { number: 1, answered: false },
      { number: 2, answered: false },
    ])
  })
})

describe('是否已作答', () => {
  it('有答案才算已作答，空字串或沒有答案都算未作答', () => {
    expect(isAnswered({ answer: 'TRUE' })).toBe(true)
    expect(isAnswered({ answer: '' })).toBe(false)
    expect(isAnswered({})).toBe(false)
  })

  it('答案是空字串的題目，進度列也算未作答', () => {
    expect(buildAnswerProgress(1, [{ number: 1, answer: '' }])).toEqual([{ number: 1, answered: false }])
  })
})

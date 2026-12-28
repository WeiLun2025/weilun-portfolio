import { describe, expect, it } from 'vitest'
import { examPreview } from '~/data/exam-preview'
import { profile } from '~/data/profile'
import { works } from '~/data/works'
import { dataStrings } from '../../support/data-modules'

describe('資料完整性（所有資料模組）', () => {
  it('沒有空白的文字欄位', () => {
    const blanks = dataStrings.filter(({ text }) => text.trim() === '').map(({ module }) => module)
    expect(blanks).toEqual([])
  })

  it('所有對外連結都使用 https', () => {
    const insecure = dataStrings
      .filter(({ text }) => /^[a-z][a-z0-9+.-]*:\/\//i.test(text) && !text.startsWith('https://'))
      .map(({ module, text }) => `${module}: ${text}`)
    expect(insecure).toEqual([])
  })
})

describe('作答介面示意', () => {
  it('題號從 1 開始連續，且不超過進度列的總題數', () => {
    const numbers = examPreview.questions.map(question => question.number)
    expect(numbers).toEqual(numbers.map((_, index) => index + 1))
    expect(numbers.length).toBeLessThanOrEqual(examPreview.totalQuestions)
  })

  it('選擇題的答案一定是選項之一', () => {
    for (const question of examPreview.questions) {
      if (question.kind === 'choice' && question.answer !== undefined) {
        expect(question.options, `第 ${question.number} 題`).toContain(question.answer)
      }
    }
  })
})

describe('作品', () => {
  it('恰好一個精選作品（代表作）', () => {
    expect(works.filter(work => work.tier === 'featured')).toHaveLength(1)
  })

  it('每個作品至少有一個技術標籤', () => {
    const untagged = works.filter(work => work.tags.length === 0).map(work => work.title)
    expect(untagged).toEqual([])
  })

  it('大卡作品都列出重點', () => {
    const missing = works
      .filter(work => work.tier !== 'compact' && work.highlights.length === 0)
      .map(work => work.title)
    expect(missing).toEqual([])
  })

  it('作品名稱不重複', () => {
    const titles = works.map(work => work.title)
    expect(new Set(titles).size).toBe(titles.length)
  })
})

describe('個人資料', () => {
  it('Email 格式正確，面試官才聯絡得到', () => {
    expect(profile.contact.email).toMatch(/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i)
  })
})

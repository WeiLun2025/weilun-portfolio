import { describe, expect, it } from 'vitest'
import { certifications } from '~/data/certifications'
import { examPreview } from '~/data/exam-preview'
import { experiences } from '~/data/experience'
import { profile } from '~/data/profile'
import { skillGroups } from '~/data/skills'
import { works } from '~/data/works'
import { isCurrentPeriod } from '~/utils/experience-period'
import { dataStrings } from '../../support/data-modules'

/** time 元素可讀的日期：YYYY 或 YYYY-MM */
const YEAR_MONTH = /^\d{4}(-(0[1-9]|1[0-2]))?$/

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

describe('技術能力', () => {
  it('每個群組都有名稱，且至少列出一個技能', () => {
    for (const group of skillGroups) {
      expect(group.title.trim(), '群組名稱').not.toBe('')
      expect(group.skills.length, group.title).toBeGreaterThan(0)
    }
  })

  it('群組名稱不重複，同一群組內的技能也不重複', () => {
    const titles = skillGroups.map(group => group.title)
    expect(new Set(titles).size).toBe(titles.length)
    for (const group of skillGroups) {
      expect(new Set(group.skills).size, group.title).toBe(group.skills.length)
    }
  })
})

describe('經歷', () => {
  it('恰好一段目前經歷', () => {
    expect(experiences.filter(item => isCurrentPeriod(item.period))).toHaveLength(1)
  })

  it('日期是 time 元素可讀的格式（YYYY 或 YYYY-MM），且結束不早於開始', () => {
    for (const { title, period } of experiences) {
      expect(period.start, title).toMatch(YEAR_MONTH)
      if (period.end && period.end !== 'present') {
        expect(period.end, title).toMatch(YEAR_MONTH)
        expect(period.end >= period.start, title).toBe(true)
      }
    }
  })

  it('由新到舊排列', () => {
    const starts = experiences.map(item => item.period.start)
    expect(starts).toEqual([...starts].sort().reverse())
  })
})

describe('證照與語言', () => {
  it('每張證照都有發證單位', () => {
    for (const certification of certifications.items) {
      expect(certification.issuer.trim(), certification.name).not.toBe('')
    }
  })
})

describe('個人資料', () => {
  it('Email 格式正確，面試官才聯絡得到', () => {
    expect(profile.contact.email).toMatch(/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i)
  })
})

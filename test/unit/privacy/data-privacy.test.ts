import { describe, expect, it } from 'vitest'
import { profile } from '~/data/profile'
import { siteMeta } from '~/data/site'
import { dataModules, dataStrings } from '../../support/data-modules'
import { findPrivacyViolations } from '../../support/privacy-rules'

describe('網站資料的隱私規則', () => {
  it('掃描範圍涵蓋 app/data 的每個資料模組', () => {
    expect(Object.keys(dataModules)).toEqual(expect.arrayContaining(['site', 'profile', 'exam-preview', 'works', 'skills', 'experience', 'certifications']))
    const texts = dataStrings.map(entry => entry.text)
    expect(texts).toContain(profile.intro)
    expect(texts).toContain(siteMeta.copyright)
  })

  it('所有資料都不含手機、市話、地址、年齡、薪資或禁用名單上的名稱', () => {
    const violations = dataStrings.flatMap(({ module, text }) =>
      // 只回報模組與類別，不印出原文：CI 紀錄是公開的
      findPrivacyViolations(text).map(({ category }) => `${module}: ${category}`),
    )
    expect(violations).toEqual([])
  })
})

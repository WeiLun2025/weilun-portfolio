import { describe, expect, it } from 'vitest'
import { profile } from '~/data/profile'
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

describe('個人資料', () => {
  it('Email 格式正確，面試官才聯絡得到', () => {
    expect(profile.contact.email).toMatch(/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i)
  })
})

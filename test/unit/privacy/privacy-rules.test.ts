import { describe, expect, it } from 'vitest'
import { findPrivacyViolations } from '../../support/privacy-rules'

const categoriesIn = (text: string) => findPrivacyViolations(text).map(v => v.category)

describe('隱私規則偵測器', () => {
  it('抓到各種寫法的台灣手機號碼', () => {
    for (const text of ['0912345678', '請撥 0912-345-678', '0912 345 678', '+886 912 345 678', '+886-912-345-678']) {
      expect(categoriesIn(text), text).toContain('mobile')
    }
  })

  it('抓到市話號碼（含區碼括號寫法）', () => {
    for (const text of ['02-2345-6789', '(02)23456789', '(02) 2345 6789', '04-23456789', '037-123456']) {
      expect(categoriesIn(text), text).toContain('landline')
    }
  })

  it('抓到門牌地址', () => {
    for (const text of ['中山路 12 號', '重慶南路一段122號3樓', '民生東路三段5巷2弄', '住在和平街 8 之 1', '公司在中山北路二段附近']) {
      expect(categoriesIn(text), text).toContain('address')
    }
  })

  it('抓到年齡', () => {
    for (const text of ['今年 28 歲', '二十八歲轉職', '年齡：28']) {
      expect(categoriesIn(text), text).toContain('age')
    }
  })

  it('抓到薪資資訊', () => {
    for (const text of ['期望薪資面議', '月薪 5 萬', '年薪 80 萬', '希望 60k/月', '待遇 55K / 月']) {
      expect(categoriesIn(text), text).toContain('salary')
    }
  })

  it('作品集常見的日期、數字與技術名稱不會被誤判', () => {
    const ordinaryTexts = [
      '工作專案 · 2026/8 – 進行中 · 獨立開發前後台',
      '108 個重構的 Vue 元件、33 個還原重建的 API',
      '購課平台重構：Nuxt 2 → Nuxt 4',
      'JLPT N2 · 丙級網頁設計技術士',
      'owen051202@gmail.com',
      '共 13 題，已作答 2 題，剩餘 59:59',
      '正在尋找台北、新北的前端工程師職缺，也可以遠端工作。',
      'https://heli-coffee.vercel.app/',
    ]
    for (const text of ordinaryTexts) {
      expect(categoriesIn(text), text).toEqual([])
    }
  })

  describe('禁用名單', () => {
    // 「假客戶補習班」的 SHA-256；測試只用假名稱，repo 裡不出現真實客戶名稱
    const fakeList = [{ length: 6, sha256: 'c5907a23511bb6e785bc7b3835c38ada502c114b8301e8ad05b90facc9f93fcb' }]
    const categoriesWithFakeList = (text: string) =>
      findPrivacyViolations(text, { forbiddenNames: fakeList }).map(v => v.category)

    it('文字中出現名單上的名稱時抓得到', () => {
      expect(categoriesWithFakeList('為假客戶補習班打造的系統')).toContain('forbidden-name')
    })

    it('沒有出現名單上的名稱時不會誤判', () => {
      expect(categoriesWithFakeList('為美語補習班打造的系統')).not.toContain('forbidden-name')
    })

    it('回報結果不包含被抓到的原文，避免在 CI 紀錄中洩漏', () => {
      const [violation] = findPrivacyViolations('假客戶補習班', { forbiddenNames: fakeList })
      expect(JSON.stringify(violation)).not.toContain('假客戶補習班')
    })
  })
})

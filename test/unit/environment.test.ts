import { describe, expect, it } from 'vitest'

// 確認 unit 專案（純 Node 環境）可以執行；之後的純函式與資料規則測試都放在 test/unit/
describe('unit 測試環境', () => {
  it('可以執行 TypeScript 測試', () => {
    const sum = (a: number, b: number): number => a + b
    expect(sum(1, 2)).toBe(3)
  })
})

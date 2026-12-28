import { describe, expect, it } from 'vitest'
import { formatYearMonth, isCurrentPeriod } from '~/utils/experience-period'

describe('目前職位', () => {
  it('持續到現在的期間是目前職位，有結束時間或單一時間點的不是', () => {
    expect(isCurrentPeriod({ start: '2025-08', end: 'present' })).toBe(true)
    expect(isCurrentPeriod({ start: '2018', end: '2025' })).toBe(false)
    expect(isCurrentPeriod({ start: '2025-07' })).toBe(false)
  })
})

describe('經歷日期顯示格式', () => {
  it('年月顯示成「年/月」，月份不補 0', () => {
    expect(formatYearMonth('2025-08')).toBe('2025/8')
    expect(formatYearMonth('2025-12')).toBe('2025/12')
  })

  it('只有年份時原樣顯示', () => {
    expect(formatYearMonth('2023')).toBe('2023')
  })
})

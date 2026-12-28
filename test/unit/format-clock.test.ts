import { describe, expect, it } from 'vitest'
import { formatClock } from '~/utils/format-clock'

describe('計時器時間格式', () => {
  it('以 mm:ss 顯示，不足兩位補 0', () => {
    expect(formatClock(59 * 60 + 59)).toBe('59:59')
    expect(formatClock(65)).toBe('01:05')
    expect(formatClock(0)).toBe('00:00')
  })
})

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { defineComponent, h } from 'vue'
import { mount } from '@vue/test-utils'
import { useCountdown } from '~/composables/useCountdown'

/** 把 composable 掛在一個最小元件上，才能觸發 onMounted / onUnmounted */
function mountCountdown(startSeconds: number) {
  let countdown!: ReturnType<typeof useCountdown>
  const wrapper = mount(defineComponent({
    setup() {
      countdown = useCountdown(startSeconds)
      return () => h('span', countdown.formatted.value)
    },
  }))
  return { wrapper, countdown }
}

describe('useCountdown', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
    vi.restoreAllMocks()
  })

  it('一開始顯示起始時間', () => {
    const { countdown } = mountCountdown(59 * 60 + 59)
    expect(countdown.remaining.value).toBe(3599)
    expect(countdown.formatted.value).toBe('59:59')
  })

  it('每過一秒減少一秒', () => {
    const { countdown } = mountCountdown(3599)
    vi.advanceTimersByTime(1000)
    expect(countdown.formatted.value).toBe('59:58')
    vi.advanceTimersByTime(60_000)
    expect(countdown.formatted.value).toBe('58:58')
  })

  it('倒數到 0 後停止，不再排程', () => {
    const { countdown } = mountCountdown(2)
    vi.advanceTimersByTime(5000)
    expect(countdown.formatted.value).toBe('00:00')
    expect(vi.getTimerCount()).toBe(0)
  })

  it('元件卸載時清除計時器，不再遞減', () => {
    const { wrapper, countdown } = mountCountdown(3599)
    vi.advanceTimersByTime(1000)
    wrapper.unmount()
    vi.advanceTimersByTime(5000)
    expect(countdown.formatted.value).toBe('59:58')
    expect(vi.getTimerCount()).toBe(0)
  })

  it('使用者開啟「減少動態效果」時不倒數，停在起始時間', () => {
    vi.spyOn(window, 'matchMedia').mockImplementation(query => ({
      matches: query === '(prefers-reduced-motion: reduce)',
      media: query,
    }) as MediaQueryList)
    const { countdown } = mountCountdown(3599)
    vi.advanceTimersByTime(5000)
    expect(countdown.formatted.value).toBe('59:59')
    expect(vi.getTimerCount()).toBe(0)
  })
})

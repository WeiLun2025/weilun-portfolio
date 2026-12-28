import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { defineComponent, h } from 'vue'
import { enableAutoUnmount, mount } from '@vue/test-utils'
import { useActiveSection } from '~/composables/useActiveSection'

const SECTION_IDS = ['work', 'skills', 'contact']

/** 假的 IntersectionObserver：記下被觀察的元素，測試可以手動觸發「進入畫面」 */
class FakeIntersectionObserver {
  static instances: FakeIntersectionObserver[] = []
  observed: Element[] = []
  disconnect = vi.fn()

  constructor(private readonly callback: IntersectionObserverCallback) {
    FakeIntersectionObserver.instances.push(this)
  }

  observe(element: Element) {
    this.observed.push(element)
  }

  /** 模擬某個區塊進入或離開畫面中段 */
  trigger(id: string, isIntersecting: boolean) {
    const target = this.observed.find(element => element.id === id)!
    this.callback([{ target, isIntersecting } as IntersectionObserverEntry], this as unknown as IntersectionObserver)
  }
}

/** 掛一個有這些區塊的最小元件到 document 上，composable 才找得到元素 */
function mountSections() {
  let active!: ReturnType<typeof useActiveSection>
  const wrapper = mount(defineComponent({
    setup() {
      active = useActiveSection(SECTION_IDS)
      return () => h('div', SECTION_IDS.map(id => h('section', { id })))
    },
  }), { attachTo: document.body })
  const observer = FakeIntersectionObserver.instances.at(-1)!
  return { wrapper, active, observer }
}

// 每個測試結束後卸載元件（attachTo 掛在 document 上，需要清乾淨）
enableAutoUnmount(afterEach)

describe('useActiveSection', () => {
  beforeEach(() => {
    FakeIntersectionObserver.instances = []
    vi.stubGlobal('IntersectionObserver', FakeIntersectionObserver)
  })

  afterEach(() => {
    vi.unstubAllGlobals()
    document.body.innerHTML = ''
  })

  it('還沒有區塊進入畫面中段時，沒有目前區塊', () => {
    const { active } = mountSections()
    expect(active.activeId.value).toBeUndefined()
  })

  it('觀察清單上的每個區塊', () => {
    const { observer } = mountSections()
    expect(observer.observed.map(element => element.id)).toEqual(SECTION_IDS)
  })

  it('進入畫面中段的區塊成為目前區塊', () => {
    const { active, observer } = mountSections()
    observer.trigger('skills', true)
    expect(active.activeId.value).toBe('skills')
  })

  it('往下捲到下一個區塊時，目前區塊跟著換', () => {
    const { active, observer } = mountSections()
    observer.trigger('skills', true)
    observer.trigger('contact', true)
    expect(active.activeId.value).toBe('contact')
  })

  it('區塊離開畫面中段後，在下一個區塊進來之前仍是目前區塊', () => {
    const { active, observer } = mountSections()
    observer.trigger('skills', true)
    observer.trigger('skills', false)
    expect(active.activeId.value).toBe('skills')
  })

  it('元件卸載時解除觀察', () => {
    const { wrapper, observer } = mountSections()
    wrapper.unmount()
    expect(observer.disconnect).toHaveBeenCalled()
  })
})

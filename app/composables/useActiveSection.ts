/**
 * 觀察範圍只留畫面中段一條窄帶（上方 45%、下方 50% 不算），與原型相同：
 * 區塊捲到畫面中間才算「目前區塊」。
 */
const MIDDLE_BAND_ROOT_MARGIN = '-45% 0px -50% 0px'

/** 回傳目前位於畫面中段的區塊 id；還沒有區塊進入中段時是 undefined */
export function useActiveSection(sectionIds: readonly string[]) {
  const activeId = ref<string>()
  let observer: IntersectionObserver | undefined

  onMounted(() => {
    observer = new IntersectionObserver((entries) => {
      // 只在進入中段時更新；離開的通知不清空，捲到兩區塊之間時仍標示上一個
      for (const entry of entries) {
        if (entry.isIntersecting) activeId.value = entry.target.id
      }
    }, { rootMargin: MIDDLE_BAND_ROOT_MARGIN })

    for (const id of sectionIds) {
      const element = document.getElementById(id)
      if (element) observer.observe(element)
    }
  })

  onUnmounted(() => observer?.disconnect())

  return { activeId: readonly(activeId) }
}

/**
 * 作答介面示意的倒數計時器。
 * 在元件掛載後才開始倒數，伺服器端與首次渲染都顯示起始時間；
 * 每秒減一，到 0 停止；元件卸載時清除計時器。
 */
export function useCountdown(startSeconds: number) {
  const remaining = ref(startSeconds)
  const formatted = computed(() => formatClock(remaining.value))

  let timer: ReturnType<typeof setInterval> | undefined

  function stop() {
    clearInterval(timer)
    timer = undefined
  }

  onMounted(() => {
    // 設計系統 §8：使用者要求減少動態效果時不倒數，停在起始時間
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (remaining.value <= 0) return
    timer = setInterval(() => {
      remaining.value -= 1
      if (remaining.value <= 0) stop()
    }, 1000)
  })

  onUnmounted(stop)

  return { remaining: readonly(remaining), formatted }
}

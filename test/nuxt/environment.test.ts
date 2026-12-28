import { describe, expect, it } from 'vitest'

// 確認 nuxt 專案（@nuxt/test-utils 環境）可以執行；需要 Nuxt auto-import 的 composable 測試放在 test/nuxt/
describe('nuxt 測試環境', () => {
  it('可以使用 Nuxt 與 Vue 的 auto-import', () => {
    const count = ref(1)
    expect(count.value).toBe(1)
    expect(useRuntimeConfig()).toBeDefined()
  })
})

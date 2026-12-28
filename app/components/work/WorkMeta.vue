<script setup lang="ts">
import type { Work } from '~/types/portfolio'

const props = defineProps<{
  work: Work
  /** 有上線網址時附在最後的狀態文字（例如「已上線」）；小卡作品沒有上線網址，不用傳 */
  liveStatus?: string
}>()

/** 類型 · 期間 · 角色 · 已上線，缺的項目直接略過 */
const parts = computed(() => {
  const { work } = props
  if (work.tier === 'compact') return [work.category, work.period].filter(Boolean)
  return [work.category, work.period, work.role, work.liveUrl && props.liveStatus].filter(Boolean)
})
</script>

<template>
  <p class="mb-3.5 text-meta text-muted">
    {{ parts.join(' · ') }}
  </p>
</template>

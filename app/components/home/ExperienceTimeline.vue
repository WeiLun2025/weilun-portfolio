<script setup lang="ts">
import type { Experience } from '~/types/portfolio'

defineProps<{
  experiences: Experience[]
  /** 目前職位的結束時間文字，例如「現在」 */
  presentLabel: string
}>()
</script>

<template>
  <ol class="timeline relative m-0 list-none p-0">
    <li
      v-for="item in experiences"
      :key="item.title"
      class="timeline-item relative pb-9 pl-10 last:pb-0"
      :class="{ 'is-current': isCurrentPeriod(item.period) }"
    >
      <p class="m-0 font-heading text-meta font-semibold text-accent">
        <time :datetime="item.period.start">{{ formatYearMonth(item.period.start) }}</time>
        <template v-if="item.period.end">
          –
          <template v-if="item.period.end === 'present'">
            {{ presentLabel }}
          </template>
          <time
            v-else
            :datetime="item.period.end"
          >{{ formatYearMonth(item.period.end) }}</time>
        </template>
      </p>
      <h3 class="mt-1 mb-1.5 text-h4">
        {{ item.title }}
      </h3>
      <p class="m-0 max-w-measure text-muted">
        {{ item.description }}
      </p>
    </li>
  </ol>
</template>

<style scoped>
/* 設計系統 §7 時間軸：一條直線串起圓形節點；目前經歷的節點填滿強調色 */
.timeline::before {
  content: "";
  position: absolute;
  left: calc((var(--timeline-node-size) - var(--timeline-line-width)) / 2);
  top: calc(var(--spacing) * 2);
  bottom: calc(var(--spacing) * 2);
  width: var(--timeline-line-width);
  background: var(--timeline-line);
}

.timeline-item::before {
  content: "";
  position: absolute;
  left: 0;
  top: calc(var(--spacing) * 1.5);
  width: var(--timeline-node-size);
  height: var(--timeline-node-size);
  border: var(--timeline-node-border) solid var(--timeline-line);
  border-radius: var(--radius-full);
  background: var(--color-background);
}

.timeline-item.is-current::before {
  border-color: var(--timeline-node-current);
  background: var(--timeline-node-current);
  box-shadow: var(--timeline-node-current-ring);
}
</style>

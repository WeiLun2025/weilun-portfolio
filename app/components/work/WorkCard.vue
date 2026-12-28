<script setup lang="ts">
import type { FullWork, WorksCopy } from '~/types/portfolio'

const props = defineProps<{
  work: FullWork
  copy: WorksCopy
  newTabHint: string
}>()

/** 連結文字後面顯示網址主機名稱，例如 heli-coffee.vercel.app */
const liveHost = computed(() => props.work.liveUrl && new URL(props.work.liveUrl).host)
</script>

<template>
  <article
    class="grid gap-5 rounded-(--card-radius) border bg-(--card-bg) p-(--spacing-card-pad-sm) md:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] md:gap-8 md:p-(--spacing-card-pad)"
    :class="work.tier === 'featured'
      ? 'border-(--card-featured-border) bg-(image:--card-featured-glow)'
      : 'border-(--card-border)'"
  >
    <div>
      <h3 class="mb-2 text-h3">
        {{ work.title }}
      </h3>
      <WorkMeta
        :work="work"
        :live-status="copy.liveStatus"
      />
      <p class="mb-4">
        {{ work.summary }}
      </p>
      <UiTagList
        :tags="work.tags"
        class="mb-4.5"
      />
      <dl
        v-if="work.metrics"
        class="m-0 flex flex-wrap gap-7"
      >
        <div
          v-for="metric in work.metrics"
          :key="metric.label"
          class="flex flex-col-reverse"
        >
          <dt class="text-caption text-muted">
            {{ metric.label }}
          </dt>
          <dd class="m-0 font-heading text-(length:--card-metric-size) leading-tight font-bold text-accent tabular-nums">
            {{ metric.value }}
          </dd>
        </div>
      </dl>
      <UiTextLink
        v-if="work.liveUrl"
        :href="work.liveUrl"
        :new-tab="{ hint: newTabHint }"
        class="mt-1"
      >
        <span
          aria-hidden="true"
          class="size-(--card-live-dot-size) rounded-full bg-live shadow-(--card-live-dot-ring)"
        />
        {{ copy.liveLinkLabel }} {{ liveHost }}
      </UiTextLink>
    </div>

    <ul class="m-0 grid list-none gap-3.5 p-0">
      <li
        v-for="highlight in work.highlights"
        :key="highlight.title"
        class="work-highlight relative pl-4.5"
      >
        <strong class="text-ink">{{ highlight.title }}：</strong>
        <span class="text-muted">{{ highlight.detail }}</span>
      </li>
    </ul>
  </article>
</template>

<style scoped>
/* 設計系統 §7 卡片：清單符號是旋轉 45° 的小菱形框 */
.work-highlight::before {
  content: "";
  position: absolute;
  left: 0;
  /* 以 em 計算，讓菱形對齊第一行文字的中線（與原型相同），字級改變時跟著縮放 */
  top: 0.72em;
  width: var(--card-bullet-size);
  height: var(--card-bullet-size);
  border: var(--card-bullet-border) solid var(--color-accent);
  transform: rotate(45deg);
}
</style>

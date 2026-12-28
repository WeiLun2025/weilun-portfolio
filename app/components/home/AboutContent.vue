<script setup lang="ts">
import type { Certifications } from '~/types/portfolio'

const props = defineProps<{
  paragraphs: string[]
  certifications: Certifications
}>()

/** 證照（名稱 / 發證單位）在前，語言放最後一列 */
const rows = computed(() => [
  ...props.certifications.items.map(item => ({ label: item.name, value: item.issuer })),
  props.certifications.languages,
])
</script>

<template>
  <div class="grid gap-(--spacing-column-gap) md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
    <div>
      <p
        v-for="paragraph in paragraphs"
        :key="paragraph"
        class="mt-0 mb-4 max-w-measure"
      >
        {{ paragraph }}
      </p>
    </div>

    <!-- 設計系統 §7 群組框：1px 的 gap 透出 line 色當分隔線 -->
    <div class="grid content-start gap-px overflow-hidden rounded-lg border border-line bg-line">
      <h3 class="m-0 bg-background px-5 py-3.5 text-h4 text-accent">
        {{ certifications.title }}
      </h3>
      <dl class="m-0 grid gap-px">
        <div
          v-for="row in rows"
          :key="row.label"
          class="flex flex-wrap justify-between gap-4 bg-panel px-5 py-4"
        >
          <dt class="font-medium">
            {{ row.label }}
          </dt>
          <dd class="m-0 text-meta text-muted">
            {{ row.value }}
          </dd>
        </div>
      </dl>
    </div>
  </div>
</template>

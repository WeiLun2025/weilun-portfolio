<script setup lang="ts">
import type { CompactWork, FullWork, Work, WorksCopy } from '~/types/portfolio'

const props = defineProps<{
  works: Work[]
  copy: WorksCopy
  newTabHint: string
}>()

/** 大卡（代表作與其他作品）在上，次要作品以小卡並排在最後 */
const fullWorks = computed(() => props.works.filter((work): work is FullWork => work.tier !== 'compact'))
const compactWorks = computed(() => props.works.filter((work): work is CompactWork => work.tier === 'compact'))
</script>

<template>
  <div class="grid gap-(--spacing-card-gap)">
    <WorkCard
      v-for="work in fullWorks"
      :key="work.title"
      :work="work"
      :copy="copy"
      :new-tab-hint="newTabHint"
    />
    <div
      v-if="compactWorks.length"
      class="grid gap-(--spacing-card-gap) sm:grid-cols-2 lg:grid-cols-3"
    >
      <WorkCompactCard
        v-for="work in compactWorks"
        :key="work.title"
        :work="work"
      />
    </div>
  </div>
</template>

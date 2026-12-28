<script setup lang="ts">
import type { CompactWork } from '~/types/portfolio'

defineProps<{ work: CompactWork }>()
</script>

<template>
  <article class="rounded-(--card-radius) border border-(--card-border) bg-(--card-bg) p-(--spacing-card-pad-sm) md:p-(--spacing-card-pad)">
    <h3 class="mb-2 text-h4">
      {{ work.title }}
    </h3>
    <WorkMeta :work="work" />
    <p class="mb-4">
      {{ work.summary }}
    </p>
    <UiTagList :tags="work.tags" />
  </article>
</template>

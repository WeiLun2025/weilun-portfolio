<script setup lang="ts">
import type { CalloutContent } from '~/types/portfolio'

defineProps<CalloutContent>()
</script>

<template>
  <div class="rounded-r-lg border-l-(length:--callout-border-width) border-(--callout-border) bg-(--callout-bg) p-(--spacing-card-pad-sm) md:p-(--spacing-card-pad)">
    <h3 class="mb-2 text-h4">
      {{ title }}
    </h3>
    <p class="m-0 max-w-measure text-muted">
      {{ body }}
    </p>
  </div>
</template>

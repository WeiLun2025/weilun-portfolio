<script setup lang="ts">
import type { NavSection } from '~/types/portfolio'

const props = defineProps<{
  section: NavSection
  /** 標題下的區塊說明 */
  lead?: string
}>()
const headingId = computed(() => `${props.section.id}-title`)
</script>

<template>
  <section
    :id="section.id"
    :aria-labelledby="headingId"
    class="border-t border-line py-(--spacing-section-sm) md:py-(--spacing-section)"
  >
    <div class="mx-auto max-w-page px-(--spacing-gutter)">
      <h2
        :id="headingId"
        class="mb-3 text-h2"
      >
        {{ section.title }}
      </h2>
      <p
        v-if="lead"
        class="mb-(--spacing-lead-gap) max-w-measure text-muted"
      >
        {{ lead }}
      </p>
      <slot />
    </div>
  </section>
</template>

<script setup lang="ts">
import type { SkillGroup } from '~/types/portfolio'

defineProps<{ groups: SkillGroup[] }>()
</script>

<template>
  <!-- 設計系統 §7 群組框：外框底色是 line，格子之間 1px 的 gap 透出 line 色當分隔線 -->
  <div class="grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
    <div
      v-for="group in groups"
      :key="group.title"
      class="bg-background p-(--spacing-card-pad-sm) md:p-(--spacing-card-pad)"
    >
      <h3 class="mb-4 text-h4 text-accent">
        {{ group.title }}
      </h3>
      <ul class="m-0 flex list-none flex-wrap gap-2 p-0">
        <li
          v-for="skill in group.skills"
          :key="skill"
          class="rounded-sm border border-(--chip-border) bg-(--chip-bg) px-3 py-1 text-ui"
        >
          {{ skill }}
        </li>
      </ul>
    </div>
  </div>
</template>

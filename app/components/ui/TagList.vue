<script setup lang="ts">
defineProps<{ tags: string[] }>()
</script>

<template>
  <ul class="m-0 flex list-none flex-wrap gap-1.5 p-0">
    <li
      v-for="tag in tags"
      :key="tag"
      class="rounded-(--tag-radius) border border-(--tag-border) px-2.5 py-0.5 text-caption text-(--tag-fg)"
    >
      {{ tag }}
    </li>
  </ul>
</template>

<script setup lang="ts">
defineProps<{
  /** 主要內容的 id（不含 #） */
  target: string
  label: string
}>()
</script>

<template>
  <a
    :href="`#${target}`"
    class="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-20 focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-on-accent"
  >
    {{ label }}
  </a>
</template>

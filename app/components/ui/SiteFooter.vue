<script setup lang="ts">
defineProps<{ copyright: string }>()
</script>

<template>
  <footer class="border-t border-line py-6 text-center text-meta text-muted">
    {{ copyright }}
  </footer>
</template>

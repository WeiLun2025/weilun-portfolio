<script setup lang="ts">
defineProps<{ id: string }>()
</script>

<template>
  <!-- 頁首：自我介紹與作答介面示意於 ticket 03、04 加入 -->
  <section
    :id="id"
    class="hero relative py-(--spacing-section-sm) md:py-(--spacing-section)"
  />
</template>

<style scoped>
/* HUD 格線背景，往外淡出到頁面底色 */
.hero {
  background:
    linear-gradient(var(--color-line) var(--hero-grid-line), transparent var(--hero-grid-line)) 0 0 / var(--hero-grid-size) var(--hero-grid-size),
    linear-gradient(90deg, var(--color-line) var(--hero-grid-line), transparent var(--hero-grid-line)) 0 0 / var(--hero-grid-size) var(--hero-grid-size);
}

.hero::before {
  content: "";
  position: absolute;
  inset: 0;
  background: radial-gradient(ellipse at 70% 40%, transparent 0, var(--color-background) 70%);
  pointer-events: none;
}
</style>

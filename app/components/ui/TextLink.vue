<script setup lang="ts">
defineProps<{
  href: string
  /** 提供時連結會開新分頁，hint 是給螢幕閱讀器的提示（設計系統 §7 文字連結） */
  newTab?: { hint: string }
}>()
</script>

<template>
  <a
    :href="href"
    :target="newTab ? '_blank' : undefined"
    :rel="newTab ? 'noopener' : undefined"
    class="inline-flex min-h-(--layout-tap-min) items-center gap-2 font-medium text-(--link-fg) no-underline transition-state hover:text-(--link-hover-fg) hover:underline"
  >
    <slot />
    <span
      v-if="newTab"
      class="sr-only"
    >{{ newTab.hint }}</span>
  </a>
</template>

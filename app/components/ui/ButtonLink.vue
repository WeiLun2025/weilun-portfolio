<script setup lang="ts">
const props = withDefaults(defineProps<{
  href: string
  variant?: 'primary' | 'ghost'
  /** 提供時連結會開新分頁，hint 是給螢幕閱讀器的提示（設計系統 §7 文字連結） */
  newTab?: { hint: string }
}>(), { variant: 'primary', newTab: undefined })

const variantClass = computed(() => props.variant === 'primary'
  ? 'border-(--button-primary-bg) bg-(--button-primary-bg) text-(--button-primary-fg) hover:border-(--button-primary-hover-bg) hover:bg-(--button-primary-hover-bg) active:border-(--button-primary-active-bg) active:bg-(--button-primary-active-bg)'
  : 'border-(--button-ghost-border) bg-transparent text-(--button-ghost-fg) hover:border-(--button-ghost-hover-border) active:border-(--button-ghost-hover-border) active:bg-(--button-ghost-active-bg)')
</script>

<template>
  <a
    :href="href"
    :target="newTab ? '_blank' : undefined"
    :rel="newTab ? 'noopener' : undefined"
    class="inline-flex min-h-(--button-height) items-center gap-2 rounded-(--button-radius) border px-(--button-padding-x) text-body font-medium no-underline transition-state"
    :class="variantClass"
  >
    <slot />
    <span
      v-if="newTab"
      class="sr-only"
    >{{ newTab.hint }}</span>
  </a>
</template>

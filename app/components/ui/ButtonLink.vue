<script setup lang="ts">
import type { ButtonVariant } from '~/utils/button-class'

withDefaults(defineProps<{
  href: string
  variant?: ButtonVariant
  /** 提供時連結會開新分頁，hint 是給螢幕閱讀器的提示（設計系統 §7 文字連結） */
  newTab?: { hint: string }
}>(), { variant: 'primary', newTab: undefined })
</script>

<template>
  <a
    :href="href"
    :target="newTab ? '_blank' : undefined"
    :rel="newTab ? 'noopener' : undefined"
    :class="buttonClass(variant)"
  >
    <slot />
    <span
      v-if="newTab"
      class="sr-only"
    >{{ newTab.hint }}</span>
  </a>
</template>

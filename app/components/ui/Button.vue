<script setup lang="ts">
import type { ButtonVariant } from '~/utils/button-class'

withDefaults(defineProps<{ variant?: ButtonVariant }>(), { variant: 'primary' })
</script>

<template>
  <button
    type="button"
    :class="buttonClass(variant)"
  >
    <slot />
  </button>
</template>

<script setup lang="ts">
import type { Profile } from '~/types/portfolio'

const props = defineProps<{
  profile: Profile
  newTabHint: string
}>()

const { status, copy } = useCopyToClipboard()

/** 複製結果的提示；閒置時是空字串，aria-live 區域保持在畫面上才能被讀出 */
const statusMessage = computed(() => {
  if (status.value === 'copied') return props.profile.contact.copyMessages.copied
  if (status.value === 'failed') return props.profile.contact.copyMessages.failed
  return ''
})
</script>

<template>
  <div>
    <p class="mx-auto mt-0 mb-8 max-w-measure text-muted">
      {{ profile.contact.seeking }}
    </p>
    <p class="mt-0 mb-6 font-heading text-(length:--contact-email-size) font-semibold break-all text-ink">
      {{ profile.contact.email }}
    </p>
    <div class="flex flex-wrap justify-center gap-3">
      <UiButton @click="copy(profile.contact.email)">
        {{ profile.ctaLabels.copyEmail }}
      </UiButton>
      <UiButtonLink
        :href="`mailto:${profile.contact.email}`"
        variant="ghost"
      >
        {{ profile.ctaLabels.mail }}
      </UiButtonLink>
      <UiButtonLink
        :href="profile.links.github"
        variant="ghost"
        :new-tab="{ hint: newTabHint }"
      >
        <UiIconGithub />
        {{ profile.ctaLabels.github }}
      </UiButtonLink>
    </div>
    <p
      aria-live="polite"
      class="mt-3.5 mb-0 min-h-6 text-meta text-accent"
    >
      {{ statusMessage }}
    </p>
  </div>
</template>

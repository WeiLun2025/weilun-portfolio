<script setup lang="ts">
import type { ExamPreview, Profile } from '~/types/portfolio'

defineProps<{
  id: string
  profile: Profile
  examPreview: ExamPreview
  /** 「看作品」按鈕跳到的區塊 id */
  worksId: string
  newTabHint: string
}>()
</script>

<template>
  <section
    :id="id"
    aria-labelledby="hero-title"
    class="hero relative py-(--spacing-section-sm) md:py-(--spacing-section)"
  >
    <div class="relative mx-auto grid max-w-page items-center gap-(--spacing-column-gap) px-(--spacing-gutter) lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
      <div>
        <p class="mb-5 inline-block rounded-sm border border-accent-strong bg-accent-glow px-3 py-1 text-ui text-accent">
          {{ profile.role }}
        </p>
        <h1
          id="hero-title"
          class="text-h1"
        >
          {{ profile.name.zh }}
        </h1>
        <p
          lang="en"
          class="mt-2.5 mb-5 font-heading text-lead text-muted"
        >
          {{ profile.name.en }}
        </p>
        <p class="mb-7 max-w-measure text-lead">
          {{ profile.intro }}
        </p>
        <div class="flex flex-wrap gap-3">
          <UiButtonLink :href="`#${worksId}`">
            {{ profile.ctaLabels.works }}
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
        <dl class="mt-10 flex flex-wrap gap-x-9 gap-y-3 border-t border-line pt-6">
          <div
            v-for="stat in profile.stats"
            :key="stat.label"
            class="flex flex-col-reverse"
          >
            <dt class="text-meta text-muted">
              {{ stat.label }}
            </dt>
            <dd class="mb-1.5 font-heading text-stat leading-none font-bold text-ink tabular-nums">
              {{ stat.value }}
            </dd>
          </div>
        </dl>
      </div>
      <HomeExamPreview :preview="examPreview" />
    </div>
  </section>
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

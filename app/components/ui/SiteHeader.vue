<script setup lang="ts">
import type { NavSection, SiteLogo } from '~/types/portfolio'

const props = defineProps<{
  sections: readonly NavSection[]
  logo: SiteLogo
  /** Logo 連回的錨點 id */
  homeId: string
  navLabel: string
}>()

// 區塊清單是靜態資料，掛載時取一次 id 就好
const { activeId } = useActiveSection(props.sections.map(section => section.id))
</script>

<template>
  <header class="sticky top-0 z-10 border-b border-line bg-(--nav-bg) backdrop-blur-(--nav-blur)">
    <nav
      :aria-label="navLabel"
      class="mx-auto flex h-(--layout-nav-height) max-w-page items-center gap-6 px-(--spacing-gutter)"
    >
      <a
        :href="`#${homeId}`"
        class="hidden font-heading text-lead font-bold tracking-(--nav-logo-tracking) text-ink no-underline sm:inline-block"
      >{{ logo.text }}<b class="text-accent">{{ logo.accent }}</b>{{ logo.suffix }}</a>
      <ul class="no-scrollbar flex list-none gap-1 overflow-x-auto p-0 sm:ml-auto">
        <li
          v-for="section in sections"
          :key="section.id"
        >
          <a
            :href="`#${section.id}`"
            :aria-current="section.id === activeId ? 'true' : undefined"
            class="block rounded-md px-3 py-2.5 text-ui whitespace-nowrap text-(--nav-link-fg) no-underline transition-state hover:bg-(--nav-link-hover-bg) hover:text-(--nav-link-hover-fg) aria-[current]:bg-(--nav-link-current-bg) aria-[current]:text-(--nav-link-current-fg)"
          >{{ section.navLabel }}</a>
        </li>
      </ul>
    </nav>
  </header>
</template>

<style scoped>
.no-scrollbar {
  scrollbar-width: none;
}
</style>

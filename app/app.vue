<script setup lang="ts">
import { examPreview } from '~/data/exam-preview'
import { profile } from '~/data/profile'
import { heroSectionId, mainContentId, navSections, siteMeta, worksSectionId } from '~/data/site'
</script>

<template>
  <div>
    <NuxtRouteAnnouncer />
    <UiSkipLink
      :target="mainContentId"
      :label="siteMeta.skipLinkLabel"
    />
    <UiSiteHeader
      :sections="navSections"
      :logo="siteMeta.logo"
      :home-id="heroSectionId"
      :nav-label="siteMeta.navAriaLabel"
    />
    <main
      :id="mainContentId"
      tabindex="-1"
      class="focus:outline-none"
    >
      <HomeHeroSection
        :id="heroSectionId"
        :profile="profile"
        :exam-preview="examPreview"
        :works-id="worksSectionId"
        :new-tab-hint="siteMeta.newTabHint"
      />
      <UiPageSection
        v-for="section in navSections"
        :key="section.id"
        :section="section"
      />
    </main>
    <UiSiteFooter :copyright="siteMeta.copyright" />
  </div>
</template>

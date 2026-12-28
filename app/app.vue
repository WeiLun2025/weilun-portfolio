<script setup lang="ts">
import { examPreview } from '~/data/exam-preview'
import { profile } from '~/data/profile'
import { heroSectionId, mainContentId, navSections, siteMeta, worksSection, worksSectionId } from '~/data/site'
import { works, worksCopy } from '~/data/works'

const placeholderSections = navSections.filter(section => section !== worksSection)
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
        :section="worksSection"
        :lead="worksCopy.lead"
      >
        <WorkList
          :works="works"
          :copy="worksCopy"
          :new-tab-hint="siteMeta.newTabHint"
        />
      </UiPageSection>
      <!-- 還沒實作的區塊先放空的外框，讓導覽連結有地方跳；之後的 ticket 逐一改成上面的寫法 -->
      <UiPageSection
        v-for="section in placeholderSections"
        :key="section.id"
        :section="section"
      />
    </main>
    <UiSiteFooter :copyright="siteMeta.copyright" />
  </div>
</template>

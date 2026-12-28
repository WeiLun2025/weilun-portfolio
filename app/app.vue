<script setup lang="ts">
import type { NavSection } from '~/types/portfolio'
import { examPreview } from '~/data/exam-preview'
import { certifications } from '~/data/certifications'
import { experienceCopy, experiences } from '~/data/experience'
import { profile } from '~/data/profile'
import { skillGroups, skillsCopy } from '~/data/skills'
import { aboutSection, experienceSection, heroSectionId, mainContentId, navSections, siteMeta, skillsSection, worksSection, worksSectionId } from '~/data/site'
import { works, worksCopy } from '~/data/works'

/** 下面模板裡已經直接寫出來的區塊 */
const builtSections: readonly NavSection[] = [worksSection, skillsSection, experienceSection, aboutSection]
const placeholderSections = navSections.filter(section => !builtSections.includes(section))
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
      <UiPageSection
        :section="skillsSection"
        :lead="skillsCopy.lead"
      >
        <HomeSkillGroups :groups="skillGroups" />
        <UiCallout
          v-bind="skillsCopy.aiNote"
          class="mt-5"
        />
      </UiPageSection>
      <UiPageSection
        :section="experienceSection"
        :lead="experienceCopy.lead"
      >
        <HomeExperienceTimeline
          :experiences="experiences"
          :present-label="experienceCopy.presentLabel"
        />
      </UiPageSection>
      <UiPageSection :section="aboutSection">
        <HomeAboutContent
          :paragraphs="profile.about"
          :certifications="certifications"
          class="mt-7"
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

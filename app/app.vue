<script setup lang="ts">
import { examPreview } from '~/data/exam-preview'
import { certifications } from '~/data/certifications'
import { experienceCopy, experiences } from '~/data/experience'
import { profile } from '~/data/profile'
import { skillGroups, skillsCopy } from '~/data/skills'
import { aboutSection, contactSection, experienceSection, heroSectionId, mainContentId, navSections, seoMeta, siteMeta, skillsSection, worksSection, worksSectionId } from '~/data/site'
import { works, worksCopy } from '~/data/works'

// 搜尋引擎與社群分享（LINE、Facebook、LinkedIn）的標題、描述與預覽圖
const { siteUrl } = useRuntimeConfig().public
const { title, image } = seoMeta
const description = profile.intro
const imageUrl = absoluteUrl(siteUrl, image.path)
useSeoMeta({
  title,
  description,
  ogType: 'website',
  ogLocale: 'zh_TW',
  ogSiteName: title,
  ogTitle: title,
  ogDescription: description,
  ogUrl: absoluteUrl(siteUrl, '/'),
  ogImage: imageUrl,
  ogImageWidth: image.width,
  ogImageHeight: image.height,
  ogImageAlt: image.alt,
  twitterCard: 'summary_large_image',
  twitterTitle: title,
  twitterDescription: description,
  twitterImage: imageUrl,
  twitterImageAlt: image.alt,
})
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
      <UiPageSection
        :section="contactSection"
        class="bg-(image:--contact-glow) text-center"
      >
        <HomeContactContent
          :profile="profile"
          :new-tab-hint="siteMeta.newTabHint"
        />
      </UiPageSection>
    </main>
    <UiSiteFooter :copyright="siteMeta.copyright" />
  </div>
</template>

import type { NavSection, SeoMeta, SiteMeta } from '~/types/portfolio'

/** 頁首的錨點 id；Logo 連結回到這裡 */
export const heroSectionId = 'top'

/** 主要內容的錨點 id；「跳到主要內容」連結跳到這裡 */
export const mainContentId = 'main'

/** 精選作品的錨點 id；頁首「看作品」按鈕跳到這裡 */
export const worksSectionId = 'work'

export const worksSection: NavSection = { id: worksSectionId, navLabel: '作品', title: '精選作品' }
export const skillsSection: NavSection = { id: 'skills', navLabel: '技術', title: '技術能力' }
export const experienceSection: NavSection = { id: 'path', navLabel: '經歷', title: '經歷' }
export const aboutSection: NavSection = { id: 'about', navLabel: '關於我', title: '關於我' }
export const contactSection: NavSection = { id: 'contact', navLabel: '聯絡', title: '一起合作' }

/** 依頁面由上到下的順序排列；導覽列與各區塊都從這裡取 id 與標題 */
export const navSections: readonly NavSection[] = [
  worksSection,
  skillsSection,
  experienceSection,
  aboutSection,
  contactSection,
]

const siteTitle = '翁偉倫 前端工程師作品集'

export const seoMeta: SeoMeta = {
  title: siteTitle,
  // 原稿在 design-system/weilun-dev/og-image.html；圖上就是標題文字，替代文字沿用標題
  image: { path: '/og-image.png', width: 1200, height: 630, alt: siteTitle },
}

export const siteMeta: SiteMeta = {
  logo: { text: 'WEILUN', accent: '.', suffix: 'DEV' },
  skipLinkLabel: '跳到主要內容',
  navAriaLabel: '主要導覽',
  newTabHint: '（在新分頁開啟）',
  copyright: '© 2026 翁偉倫',
}

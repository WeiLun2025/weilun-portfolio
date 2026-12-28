/** 對外連結一律使用 https */
export type HttpsUrl = `https://${string}`

/** 頁首的一個統計數字，例如「108 重構的 Vue 元件」 */
export interface ProfileStat {
  value: number
  label: string
}

/** 頁首與聯絡區使用的個人資料 */
export interface Profile {
  name: { zh: string; en: string }
  /** 職稱徽章，例如「前端工程師 · Vue 3 / Nuxt 4」 */
  role: string
  intro: string
  stats: ProfileStat[]
  ctaLabels: { works: string; github: string }
  links: { github: HttpsUrl }
  contact: {
    /** 求職地區與遠端意願 */
    seeking: string
    email: string
  }
}

/** 導覽列可跳轉的頁面區塊 */
export interface NavSection {
  /** 錨點 id，也是導覽連結的 hash */
  id: string
  /** 導覽列上的短名稱 */
  navLabel: string
  /** 區塊的 h2 標題 */
  title: string
}

/** 導覽列 Logo：text + accent（強調色）+ suffix，例如 WEILUN . DEV */
export interface SiteLogo {
  text: string
  accent: string
  suffix: string
}

/** 全站共用、不屬於任何區塊的文字 */
export interface SiteMeta {
  logo: SiteLogo
  skipLinkLabel: string
  navAriaLabel: string
  /** 開新分頁的連結後面，給螢幕閱讀器的提示 */
  newTabHint: string
  copyright: string
}

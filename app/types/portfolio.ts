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
  copyright: string
}

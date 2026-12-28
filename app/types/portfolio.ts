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

interface ExamPreviewQuestionBase {
  number: number
  /** 已作答時的答案；沒有就是未作答 */
  answer?: string
}

/** 行內填空題：題目在空格前後各一段 */
export interface ExamPreviewBlankQuestion extends ExamPreviewQuestionBase {
  kind: 'blank'
  before: string
  after: string
}

/** 選擇題（是非、標題配對等） */
export interface ExamPreviewChoiceQuestion extends ExamPreviewQuestionBase {
  kind: 'choice'
  prompt: string
  options: string[]
}

export type ExamPreviewQuestion = ExamPreviewBlankQuestion | ExamPreviewChoiceQuestion

/** 作答介面示意（見 CONTEXT.md）的內容 */
export interface ExamPreview {
  /** 給螢幕閱讀器的說明：這是示意圖，不是可操作的表單 */
  ariaLabel: string
  /** 標題列文字 */
  barTitle: string
  /** 計時器起始秒數 */
  durationSeconds: number
  passageTitle: string
  questions: ExamPreviewQuestion[]
  /** 進度列的總題數（可多於畫面上列出的題目） */
  totalQuestions: number
  caption: string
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

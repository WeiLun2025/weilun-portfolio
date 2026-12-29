/** 對外連結一律使用 https */
export type HttpsUrl = `https://${string}`

/** 一個統計數字與說明，例如「108 重構的 Vue 元件」、「24 頁面」 */
export interface Stat {
  value: number
  label: string
}

/** 頁首與聯絡區使用的個人資料 */
export interface Profile {
  name: { zh: string; en: string }
  /** 職稱徽章，例如「前端工程師 · Vue 3 / Nuxt 4」 */
  role: string
  intro: string
  /** 關於我區塊的自述，每個元素是一段 */
  about: string[]
  stats: Stat[]
  /** 按鈕文字：頁首的看作品、GitHub，聯絡區的複製 Email、寄信 */
  ctaLabels: { works: string; github: string; copyEmail: string; mail: string }
  links: { github: HttpsUrl }
  contact: {
    /** 求職地區與遠端意願 */
    seeking: string
    email: string
    /** 複製 Email 的結果提示，會被螢幕閱讀器讀出 */
    copyMessages: { copied: string; failed: string }
  }
}

/** 作品類型，文字與原型的 meta 一致；「個人專案」是原型之後新增的作品所用 */
export type WorkCategory = '工作專案' | '接案作品' | '個人專案' | '個人練習' | '產業新尖兵課程'

/** 作品的一個重點：粗體標題 + 說明 */
export interface WorkHighlight {
  title: string
  detail: string
}

interface WorkBase {
  title: string
  category: WorkCategory
  /** 例如「2026/8 – 進行中」；個人練習可以沒有 */
  period?: string
  summary: string
  tags: string[]
}

/**
 * 大卡作品：左欄介紹、右欄重點清單。
 * featured 是代表作（恰好一個），用醒目的精選卡呈現。
 */
export interface FullWork extends WorkBase {
  tier: 'featured' | 'standard'
  /** 例如「獨立開發前後台」 */
  role?: string
  highlights: WorkHighlight[]
  metrics?: Stat[]
  /** 已上線作品的網址 */
  liveUrl?: HttpsUrl
}

/** 次要作品：小卡並排，只有介紹與標籤 */
export interface CompactWork extends WorkBase {
  tier: 'compact'
}

export type Work = FullWork | CompactWork

/** 精選作品區塊中，不屬於單一作品的文字 */
export interface WorksCopy {
  /** 區塊標題下的說明 */
  lead: string
  /** 有上線網址的作品，meta 會加上這個狀態文字 */
  liveStatus: string
  /** 上線連結的文字，後面接網址 */
  liveLinkLabel: string
}

/** 一個技能群組，例如「前端開發」與其下的技能 */
export interface SkillGroup {
  title: string
  skills: string[]
}

/** 說明框的內容（UiCallout） */
export interface CalloutContent {
  title: string
  body: string
}

/** 技術能力區塊中，不屬於單一群組的文字 */
export interface SkillsCopy {
  /** 區塊標題下的說明 */
  lead: string
  /** 「我怎麼和 AI 一起寫程式」說明框 */
  aiNote: CalloutContent
}

/** time 元素的 datetime 寫法：YYYY 或 YYYY-MM */
export type YearMonth = `${number}` | `${number}-${number}`

/** 經歷期間；end 為 'present' 表示目前的職位，沒有 end 表示單一時間點 */
export interface ExperiencePeriod {
  start: YearMonth
  end?: YearMonth | 'present'
}

/** 時間軸上的一段經歷 */
export interface Experience {
  period: ExperiencePeriod
  title: string
  description: string
}

/** 經歷區塊中，不屬於單一經歷的文字 */
export interface ExperienceCopy {
  lead: string
  /** 目前職位的結束時間顯示成這個字，例如「現在」；也讓「目前」不只靠實心節點表達 */
  presentLabel: string
}

/** 一張證照 */
export interface Certification {
  name: string
  /** 發證單位 */
  issuer: string
}

/** 關於我區塊右側的證照與語言清單 */
export interface Certifications {
  title: string
  items: Certification[]
  /** 最後一列：語言能力 */
  languages: { label: string; value: string }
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

/** 分享預覽圖，放在 public */
export interface SeoImage {
  path: `/${string}`
  width: number
  height: number
  alt: string
}

/** 瀏覽器分頁、搜尋引擎與社群分享（LINE、Facebook、LinkedIn）用的資訊；描述文字取自 profile.intro */
export interface SeoMeta {
  /** 瀏覽器分頁標題，也是分享時的標題 */
  title: string
  image: SeoImage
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

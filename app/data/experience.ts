import type { Experience, ExperienceCopy } from '~/types/portfolio'

export const experienceCopy: ExperienceCopy = {
  lead: '從資訊科畢業、念語文、在日本和保險業工作，最後回到寫程式。',
  presentLabel: '現在',
}

/** 由新到舊排列 */
export const experiences: Experience[] = [
  {
    period: { start: '2025-08', end: 'present' },
    title: '前端工程師 · 台灣知識庫股份有限公司',
    description: '開發企業內部系統與網站前端，包含 CRM 核心模組、購課平台 Nuxt 4 重構，以及線上模擬考平台。',
  },
  {
    period: { start: '2025-07' },
    title: '完成緯育 TibaMe 前端工程師專業培訓',
    description: '系統學習前端開發，正式轉職成為前端工程師。',
  },
  {
    period: { start: '2023' },
    title: '產業新尖兵 · 嵌入式機器學習課程',
    description: '學習 Python 與 C 語言，用 MicroPython 做出微控制器警示燈，確定自己想往技術領域發展。',
  },
  {
    period: { start: '2018', end: '2025' },
    title: '行政、保險與日本服務業',
    description: '在南山產險、富邦人壽處理文件審核與客戶規劃，也在日本滑雪場和京都民宿用中、英、日文接待旅客。這些經驗讓我習慣和不同的人溝通，把模糊的需求問清楚。',
  },
  {
    period: { start: '2009', end: '2016' },
    title: '淡水商工資訊科 → 慈濟大學東方語文學系',
    description: '高職打下資訊基礎，大學主修語文。',
  },
]

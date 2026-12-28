import type { Profile } from '~/types/portfolio'

export const profile: Profile = {
  name: { zh: '翁偉倫', en: 'Weng Wei Lun' },
  role: '前端工程師 · Vue 3 / Nuxt 4',
  intro: '我負責從需求釐清、介面實作到 API 串接，把複雜的流程做成順手的介面。最近一年，我獨立完成一套線上模擬考平台，也重構了一個沒有文件的舊系統。',
  about: [
    '我的轉職路線不算直線，但每一段都留下了有用的東西。保險和行政工作讓我習慣仔細核對每個細節，在日本工作則讓我學會在陌生環境裡快速適應、主動溝通。',
    '寫程式之後，我最在意的是「理解使用情境再選技術」。像 Heli Coffee 不串金流、改用 Google Sheets 管理商品，就是因為那最適合一間小咖啡店。',
    '接下來我想繼續深化元件設計、狀態管理、SSR 和效能優化，也希望加入重視程式碼品質和團隊協作的開發團隊。',
  ],
  stats: [
    { value: 24, label: '模擬考平台頁面' },
    { value: 108, label: '重構的 Vue 元件' },
    { value: 33, label: '還原重建的 API' },
  ],
  ctaLabels: { works: '看作品', github: 'GitHub', copyEmail: '複製 Email', mail: '寄信' },
  links: { github: 'https://github.com/WeiLun2025' },
  contact: {
    seeking: '正在尋找台北、新北的前端工程師職缺，也可以遠端工作。歡迎來信聊聊。',
    email: 'owen051202@gmail.com',
    copyMessages: {
      copied: '已複製 Email',
      failed: '無法自動複製，請手動選取上方的 Email',
    },
  },
}

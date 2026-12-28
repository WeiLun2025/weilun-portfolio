import type { Profile } from '~/types/portfolio'

export const profile: Profile = {
  name: { zh: '翁偉倫', en: 'Weng Wei Lun' },
  role: '前端工程師 · Vue 3 / Nuxt 4',
  intro: '我負責從需求釐清、介面實作到 API 串接，把複雜的流程做成順手的介面。最近一年，我獨立完成一套線上模擬考平台，也重構了一個沒有文件的舊系統。',
  stats: [
    { value: 24, label: '模擬考平台頁面' },
    { value: 108, label: '重構的 Vue 元件' },
    { value: 33, label: '還原重建的 API' },
  ],
  ctaLabels: { works: '看作品', github: 'GitHub' },
  links: { github: 'https://github.com/WeiLun2025' },
  contact: {
    seeking: '正在尋找台北、新北的前端工程師職缺，也可以遠端工作。歡迎來信聊聊。',
    email: 'owen051202@gmail.com',
  },
}

import type { SkillGroup, SkillsCopy } from '~/types/portfolio'

export const skillsCopy: SkillsCopy = {
  lead: '以 Vue 3 和 Nuxt 為核心，也能處理資料庫權限、API 串接和本地開發環境。',
  aiNote: {
    title: '我怎麼和 AI 一起寫程式',
    body: '我用 Claude Code 理解既有程式碼、討論實作方案和產生初稿，再自己檢視、調整並測試整合。AI 幫我加快速度，但需求理解、程式碼品質和功能驗證仍然由我負責。',
  },
}

export const skillGroups: SkillGroup[] = [
  {
    title: '前端開發',
    skills: ['JavaScript ES6+', 'HTML5', 'CSS3', 'Vue 3', 'Nuxt 4', 'Pinia', 'VueUse', 'Tailwind CSS', 'RWD', 'Figma 實作'],
  },
  {
    title: '資料與後端協作',
    skills: ['Supabase SDK', 'Supabase Auth', 'RLS 權限', 'PostgreSQL', 'RESTful API', 'Google Apps Script', 'PHP 基礎'],
  },
  {
    title: '開發工具',
    skills: ['Git', 'GitHub', 'NVM', 'Docker', 'Chrome DevTools', 'SonarQube', 'Vercel'],
  },
  {
    title: 'AI 協作開發',
    skills: ['Claude Code CLI', 'Skills 知識庫', 'ChatGPT', 'Gemini'],
  },
]

import type { Certifications } from '~/types/portfolio'

export const certifications: Certifications = {
  title: '證照與語言',
  items: [
    { name: 'JLPT N2', issuer: '日本國際交流基金' },
    { name: 'BJT 商務日語 J3', issuer: '日本漢字能力檢定協會' },
    { name: '丙級網頁設計技術士', issuer: '勞動部' },
    { name: '丙級電腦軟體應用技術士', issuer: '勞動部' },
  ],
  languages: { label: '語言', value: '中文 · 日文（中等）· 台語（略懂）' },
}

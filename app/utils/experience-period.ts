import type { ExperiencePeriod, YearMonth } from '~/types/portfolio'

/** 期間持續到現在，就是目前的職位 */
export function isCurrentPeriod(period: ExperiencePeriod): boolean {
  return period.end === 'present'
}

/** 把 time 元素用的日期（2025-08 或 2023）轉成畫面上的寫法（2025/8 或 2023） */
export function formatYearMonth(value: YearMonth): string {
  const [year, month] = value.split('-')
  return month ? `${year}/${Number(month)}` : `${year}`
}

/**
 * 載入 app/data/ 底下的所有資料模組。新增的資料檔會自動被納入檢查，不需要另外登記。
 */
const modules = import.meta.glob<Record<string, unknown>>('../../app/data/*.ts', { eager: true })

/** 依檔名（不含副檔名）列出每個資料模組的所有匯出 */
export const dataModules: Record<string, Record<string, unknown>> = Object.fromEntries(
  Object.entries(modules).map(([path, exports]) => [path.replace(/^.*\/|\.ts$/g, ''), exports]),
)

/** 遞迴取出一個值裡所有的字串 */
export function collectStrings(value: unknown): string[] {
  if (typeof value === 'string') return [value]
  if (Array.isArray(value)) return value.flatMap(collectStrings)
  if (value !== null && typeof value === 'object') return Object.values(value).flatMap(collectStrings)
  return []
}

/** 每個資料模組裡的所有字串，附上來源模組名稱，失敗時才知道要改哪個檔案 */
export const dataStrings: { module: string; text: string }[] = Object.entries(dataModules).flatMap(
  ([module, exports]) => collectStrings(exports).map(text => ({ module, text })),
)

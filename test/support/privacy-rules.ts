/**
 * 隱私規則偵測器：找出網站文字中不可公開的資料（見 CONTEXT.md「隱私規則」）。
 * 只供測試使用，不會打包進網站。
 */
import { createHash } from 'node:crypto'

export type PrivacyCategory = 'mobile' | 'landline' | 'address' | 'age' | 'salary' | 'forbidden-name'

/** 只回報類別，不回報命中的原文：CI 紀錄是公開的，不能在失敗訊息裡洩漏名稱 */
export interface PrivacyViolation {
  category: PrivacyCategory
}

/** 禁用名單的一筆：名稱的字數與 SHA-256（UTF-8）。repo 只存雜湊，不存原文 */
export interface ForbiddenName {
  length: number
  sha256: string
}

/** 禁用名單（見 CONTEXT.md）。新增名稱時只寫入字數與雜湊值 */
export const FORBIDDEN_NAMES: readonly ForbiddenName[] = [
  { length: 4, sha256: '31971c51ec117d9339bb1a3f959bf8eded877e1077cf56437b8746a57d7aac01' },
]

const SEP = '[\\s-]?'

/** 09 開頭共 10 碼，或 +886 9 開頭；數字間可有空白或 - */
const MOBILE = new RegExp(`(?:\\+886${SEP}|(?<!\\d)0)9\\d{2}${SEP}\\d{3}${SEP}\\d{3}(?!\\d)`)

/** 區碼 02–08（可加括號）＋ 6–8 碼號碼；數字間可有空白或 - */
const LANDLINE = new RegExp(`(?<!\\d)\\(?0[2-8]\\d?\\)?${SEP}\\d{3,4}${SEP}\\d{3,4}(?!\\d)`)

const NUMBER = '[0-9０-９一二三四五六七八九十百]+'

/** 數字接巷／弄／號／樓；或路／街後面接數字，或接「N 段」 */
const ADDRESS = new RegExp(`${NUMBER}\\s*(?:巷|弄|號|樓)|(?:路|街)\\s*(?:[0-9０-９]|${NUMBER}\\s*段)`)

/** 數字接「歲」，或直接出現「年齡」 */
const AGE = new RegExp(`${NUMBER}\\s*歲|年齡`)

/** 薪資相關字詞，或「數字 k / 月」 */
const SALARY = /薪資|月薪|年薪|待遇|\d+\s*k\s*\/\s*月/i

const sha256 = (value: string) => createHash('sha256').update(value, 'utf8').digest('hex')

/** 對每個名稱，用同字數的滑動視窗逐段計算雜湊並比對 */
function containsForbiddenName(text: string, names: readonly ForbiddenName[]): boolean {
  const chars = [...text]
  return names.some(({ length, sha256: target }) => {
    for (let start = 0; start + length <= chars.length; start++) {
      if (sha256(chars.slice(start, start + length).join('')) === target) return true
    }
    return false
  })
}

export interface PrivacyCheckOptions {
  /** 預設使用 FORBIDDEN_NAMES；測試偵測器本身時可換成假名單 */
  forbiddenNames?: readonly ForbiddenName[]
}

export function findPrivacyViolations(
  text: string,
  { forbiddenNames = FORBIDDEN_NAMES }: PrivacyCheckOptions = {},
): PrivacyViolation[] {
  const rules: { category: PrivacyCategory; matches: boolean }[] = [
    { category: 'mobile', matches: MOBILE.test(text) },
    { category: 'landline', matches: LANDLINE.test(text) },
    { category: 'address', matches: ADDRESS.test(text) },
    { category: 'age', matches: AGE.test(text) },
    { category: 'salary', matches: SALARY.test(text) },
    { category: 'forbidden-name', matches: containsForbiddenName(text, forbiddenNames) },
  ]
  return rules.filter(rule => rule.matches).map(({ category }) => ({ category }))
}

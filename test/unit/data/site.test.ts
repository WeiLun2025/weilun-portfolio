import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { heroSectionId, mainContentId, navSections, seoMeta, siteMeta } from '~/data/site'

const allAnchorIds = [heroSectionId, mainContentId, ...navSections.map(section => section.id)]

describe('頁面錨點', () => {
  it('所有錨點 id 都不重複，導覽連結才不會跳錯地方', () => {
    expect(new Set(allAnchorIds).size).toBe(allAnchorIds.length)
  })

  it('錨點 id 可直接當作網址 hash 使用', () => {
    for (const id of allAnchorIds) {
      expect(id).toMatch(/^[a-z][a-z0-9-]*$/)
    }
  })

  it('每個導覽區塊都有導覽名稱與標題', () => {
    for (const section of navSections) {
      expect(section.navLabel.trim()).not.toBe('')
      expect(section.title.trim()).not.toBe('')
    }
  })
})

describe('分享預覽', () => {
  it('預覽圖檔案存在於 public，尺寸與資料一致（1200×630）', () => {
    const png = readFileSync(new URL(`../../../public${seoMeta.image.path}`, import.meta.url))
    // PNG 的寬高記錄在 IHDR 區塊：第 16–23 個 byte
    expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([seoMeta.image.width, seoMeta.image.height])
    expect([seoMeta.image.width, seoMeta.image.height]).toEqual([1200, 630])
  })
})

describe('全站文字', () => {
  it('必填文字都不是空字串', () => {
    const { logo, ...texts } = siteMeta
    for (const value of [...Object.values(texts), logo.text, logo.suffix]) {
      expect(value.trim()).not.toBe('')
    }
  })
})

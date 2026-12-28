import { describe, expect, it } from 'vitest'
import { absoluteUrl } from '~/utils/absolute-url'

describe('分享用的完整網址', () => {
  it('網站網址加上路徑，中間只有一個斜線', () => {
    expect(absoluteUrl('https://weilun.dev', '/og-image.png')).toBe('https://weilun.dev/og-image.png')
    expect(absoluteUrl('https://weilun.dev/', '/og-image.png')).toBe('https://weilun.dev/og-image.png')
  })

  it('還不知道網站網址時（本機開發），只回傳路徑', () => {
    expect(absoluteUrl('', '/og-image.png')).toBe('/og-image.png')
  })
})

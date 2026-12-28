import { afterEach, describe, expect, it, vi } from 'vitest'
import { useCopyToClipboard } from '~/composables/useCopyToClipboard'

const EMAIL = 'owen051202@gmail.com'

/** 換掉瀏覽器的剪貼簿；傳 undefined 代表瀏覽器沒有剪貼簿 API */
function stubClipboard(clipboard: Pick<Clipboard, 'writeText'> | undefined) {
  vi.stubGlobal('navigator', { ...navigator, clipboard })
}

describe('useCopyToClipboard', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('還沒複製時是閒置狀態', () => {
    const { status } = useCopyToClipboard()
    expect(status.value).toBe('idle')
  })

  it('複製成功時寫入剪貼簿，狀態變成成功', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    stubClipboard({ writeText })
    const { status, copy } = useCopyToClipboard()

    await copy(EMAIL)

    expect(writeText).toHaveBeenCalledWith(EMAIL)
    expect(status.value).toBe('copied')
  })

  it('瀏覽器拒絕寫入剪貼簿時，狀態變成失敗', async () => {
    stubClipboard({ writeText: vi.fn().mockRejectedValue(new DOMException('denied', 'NotAllowedError')) })
    const { status, copy } = useCopyToClipboard()

    await copy(EMAIL)

    expect(status.value).toBe('failed')
  })

  it('瀏覽器沒有剪貼簿 API 時，狀態變成失敗', async () => {
    stubClipboard(undefined)
    const { status, copy } = useCopyToClipboard()

    await copy(EMAIL)

    expect(status.value).toBe('failed')
  })
})

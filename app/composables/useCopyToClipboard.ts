/** idle：還沒複製；copied：已寫入剪貼簿；failed：瀏覽器不允許或沒有剪貼簿 API */
export type CopyStatus = 'idle' | 'copied' | 'failed'

/**
 * 把文字複製到剪貼簿，並記錄結果。
 * 提示文字由呈現元件依 status 決定（例如放進 aria-live 區域）。
 */
export function useCopyToClipboard() {
  const status = ref<CopyStatus>('idle')

  async function copy(text: string) {
    try {
      // 沒有剪貼簿 API（例如非 https 環境）時 navigator.clipboard 是 undefined，會落到 catch
      await navigator.clipboard.writeText(text)
      status.value = 'copied'
    }
    catch {
      status.value = 'failed'
    }
  }

  return { status: readonly(status), copy }
}

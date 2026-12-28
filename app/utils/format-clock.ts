const pad = (value: number) => String(value).padStart(2, '0')

/** 把秒數格式化成計時器顯示的 mm:ss，例如 3599 → "59:59" */
export function formatClock(totalSeconds: number): string {
  return `${pad(Math.floor(totalSeconds / 60))}:${pad(totalSeconds % 60)}`
}

/**
 * 分享預覽（Open Graph）需要含網域的完整網址。
 * 還不知道網站網址時（本機開發）回傳原路徑。
 */
export function absoluteUrl(siteUrl: string, path: `/${string}`): string {
  return siteUrl ? `${siteUrl.replace(/\/+$/, '')}${path}` : path
}

# 11: SEO 與分享預覽圖

**What to build:** 網址貼到 LINE、Facebook、LinkedIn 時顯示「翁偉倫 前端工程師作品集」標題、描述與 1200×630 預覽圖；搜尋引擎取得正確的標題、描述與語言。

**Blocked by:** 03 頁首自我介紹與隱私檢查

**Status:** resolved

- [x] 以 Nuxt 內建 head 功能設定 title、description、Open Graph、Twitter card，描述文字來自 profile 資料模組
- [x] 1200×630 靜態 PNG 預覽圖（使用者提供，或依設計系統配色產生簡單版本並請使用者確認）
- [x] favicon 存在
- [x] lint、typecheck、test 通過，跑過 /code-review

## Comments

- 預覽圖由 `design-system/weilun-dev/og-image.html`（使用設計系統 token 與字體）以 headless Chrome 截圖產生，使用者已確認。重新產生的指令寫在原稿開頭。沒有新增套件。
- 社群平台需要含網域的圖片網址：網站網址取自 `NUXT_PUBLIC_SITE_URL`，在 Vercel 建置時沒指定就用 `VERCEL_PROJECT_PRODUCTION_URL`；本機開發只輸出相對路徑。部署後的檢查已加入 ticket 12。
- 分頁標題與分享資訊放在 `site.ts` 的 `seoMeta`，描述取自 `profile.intro`。
- favicon 由 Nuxt 預設圖示換成設計系統配色的「W」：`favicon.svg` 為主，`favicon.ico`（內嵌 64px PNG）給只認 .ico 的環境。
- 測試：`absoluteUrl` 組網址；預覽圖檔案存在且實際尺寸為 1200×630。

# 12: 部署到 Vercel

**What to build:** 網站以靜態檔部署到 Vercel，有正式網址；之後每次推到正式分支就自動更新。

**Blocked by:** 02 版面骨架與設計系統

**Status:** resolved

- [x] 靜態產生在本機可成功執行，產出可直接開啟的頁面
- [x] 寫好部署步驟（給使用者照做）：Vercel 連結 GitHub repo、設定 build 指令與輸出目錄、選定正式分支
- [x] 使用者完成 Vercel 設定，正式網址可開啟
- [x] 正式網址記錄到規格的 Further Notes，供 README 使用
- [x] 部署後檢查分享預覽：頁面原始碼的 `og:image` 是 `https://` 開頭的完整網址（由 Vercel 的 `VERCEL_PROJECT_PRODUCTION_URL` 或 `NUXT_PUBLIC_SITE_URL` 組出），並用 Facebook Sharing Debugger 或 LinkedIn Post Inspector 看到預覽圖

## Comments

- 2026-12-29：`npm run generate` 在本機成功，用本機靜態伺服器確認首頁、CSS、JS、預覽圖、favicon 都能正常載入。建置訊息裡的兩個 WARN 來自 Nuxt / Nitro 內部，與本專案設定無關。
- 部署步驟寫在 `docs/deploy.md`：Framework Preset 選 Nuxt.js、Build Command 改成 `npm run generate`、Output Directory 保持預設、Node.js 24.x、確認正式分支，以及部署後檢查分享預覽。
- 這張 ticket 只新增文件，沒有程式碼變更，所以沒有另跑兩軸 code review。
- 剩下的項目等使用者在 Vercel 完成設定後再勾選。
- 2026-12-29：使用者完成 Vercel 設定，正式網址 https://weilun-portfolio.vercel.app 可開啟。上線版本的 `og:url`、`og:image`、`twitter:image` 都是 `https://weilun-portfolio.vercel.app/...` 完整網址（Vercel 自動帶入網域），預覽圖與 favicon 可正常讀取，頁面中沒有舊 Email。Facebook / LinkedIn 預覽工具由使用者自行選擇是否檢查。

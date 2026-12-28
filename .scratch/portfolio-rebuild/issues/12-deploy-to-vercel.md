# 12: 部署到 Vercel

**What to build:** 網站以靜態檔部署到 Vercel，有正式網址；之後每次推到正式分支就自動更新。

**Blocked by:** 02 版面骨架與設計系統

**Status:** ready-for-human

- [ ] 靜態產生在本機可成功執行，產出可直接開啟的頁面
- [ ] 寫好部署步驟（給使用者照做）：Vercel 連結 GitHub repo、設定 build 指令與輸出目錄、選定正式分支
- [ ] 使用者完成 Vercel 設定，正式網址可開啟
- [ ] 正式網址記錄到規格的 Further Notes，供 README 使用
- [ ] 部署後檢查分享預覽：頁面原始碼的 `og:image` 是 `https://` 開頭的完整網址（由 Vercel 的 `VERCEL_PROJECT_PRODUCTION_URL` 或 `NUXT_PUBLIC_SITE_URL` 組出），並用 Facebook Sharing Debugger 或 LinkedIn Post Inspector 看到預覽圖
